import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { ExtinctDetailModal } from "./components/ExtinctDetailModal";
import { SpeciesDetailModal } from "./components/SpeciesDetailModal";
import { ALL_SPECIES, COMPARISON_PRESETS, EXTINCT_SPECIES, FAMILIES } from "./data";
import type {
  AppView,
  ExtinctSpeciesEntry,
  GameMode,
  JournalProgress,
  SpeciesEntry,
} from "./types";
import {
  loadProgress,
  recordDiscovery,
  recordGameResult,
  saveProgress,
} from "./utils/storage";
import { AtlasView } from "./views/AtlasView";
import { CompareView } from "./views/CompareView";
import { ExploreView } from "./views/ExploreView";
import { PartsView } from "./views/PartsView";
import { PlayView } from "./views/PlayView";
import { RankingsView } from "./views/RankingsView";

export function App() {
  // Default straight to the 1-by-1 Strongest Species walkthrough!
  const [view, setView] = useState<AppView>("rankings");
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    return window.localStorage.getItem("wildbranch_theme") !== "light";
  });
  const [selectedSpecies, setSelectedSpecies] = useState<SpeciesEntry | null>(null);
  const [selectedExtinct, setSelectedExtinct] =
    useState<ExtinctSpeciesEntry | null>(null);
  const [comparedIds, setComparedIds] = useState<string[]>(
    COMPARISON_PRESETS[0].speciesIds
  );
  const [atlasCountryIso, setAtlasCountryIso] = useState<string | null>("392");
  const [partsTarget, setPartsTarget] = useState<{
    familyId: string;
    partId?: string | null;
  }>({ familyId: "foxes", partId: null });
  const [rankingsFamilyId, setRankingsFamilyId] = useState<string | null>("bears");
  const [progress, setProgress] = useState<JournalProgress>(() => loadProgress());

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      window.localStorage.setItem("wildbranch_theme", "dark");
    } else {
      root.classList.remove("dark");
      window.localStorage.setItem("wildbranch_theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [view]);

  function handleSelectSpecies(species: SpeciesEntry) {
    setSelectedSpecies(species);
    setProgress((prev) => recordDiscovery(prev, species.id));
  }

  function handleToggleCompare(speciesId: string) {
    setComparedIds((prev) => {
      if (prev.includes(speciesId)) {
        return prev.filter((id) => id !== speciesId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), speciesId];
      }
      return [...prev, speciesId];
    });
  }

  function handleCompareBatch(speciesIds: string[]) {
    setComparedIds(speciesIds.slice(0, 3));
    setView("compare");
  }

  function handleOpenCountryInAtlas(isoNumeric: string) {
    setAtlasCountryIso(isoNumeric);
    setView("atlas");
  }

  function handleOpenParts(familyId: string, partId?: string | null) {
    setPartsTarget({ familyId, partId: partId ?? null });
    setView("parts");
  }

  function handleOpenRankings(familyId?: string | null) {
    if (familyId) setRankingsFamilyId(familyId);
    setView("rankings");
  }

  function handleFinishGame(
    mode: GameMode,
    score: number,
    correct: number,
    answered: number,
    maxStreak: number,
    seenSpeciesIds: string[]
  ) {
    setProgress((prev) =>
      recordGameResult(
        prev,
        mode,
        score,
        correct,
        answered,
        maxStreak,
        seenSpeciesIds
      )
    );
  }

  const navItems: Array<{ id: AppView; label: string; count?: number }> = [
    { id: "rankings", label: "Strongest" },
    { id: "parts", label: "Parts" },
    { id: "atlas", label: "Atlas" },
    { id: "explore", label: "All Species" },
    { id: "compare", label: "Compare", count: comparedIds.length },
    { id: "play", label: "Quiz" },
  ];

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Minimal Human-Centered Editorial Navigation */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/92 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Wordmark */}
          <button
            type="button"
            onClick={() => setView("rankings")}
            className="py-3.5 text-left"
          >
            <span className="font-display text-xl font-medium tracking-tight text-[var(--text-primary)]">
              WildBranch
            </span>
          </button>

          {/* Clean Underlined Navigation Links */}
          <nav
            aria-label="Main navigation"
            className="flex items-center gap-4 overflow-x-auto sm:gap-6"
          >
            {navItems.map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setView(item.id)}
                  className={`relative shrink-0 py-4 text-xs font-medium transition-colors sm:text-[13px] ${
                    active
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.count !== undefined && item.count > 0 && (
                    <span className="font-mono-data ml-1 text-[10px] text-[var(--text-muted)]">
                      ({item.count})
                    </span>
                  )}
                  {active && (
                    <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[var(--text-primary)]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Quiet Theme Toggle */}
          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            aria-label={darkMode ? "Switch to light paper mode" : "Switch to dark ink mode"}
            title={darkMode ? "Light Paper" : "Dark Ink"}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {view === "rankings" && (
          <RankingsView
            initialFamilyId={rankingsFamilyId}
            onSelectLivingSpecies={handleSelectSpecies}
            onSelectExtinctSpecies={(ext) => setSelectedExtinct(ext)}
            onOpenParts={handleOpenParts}
          />
        )}

        {view === "parts" && (
          <PartsView
            initialFamilyId={partsTarget.familyId}
            initialPartId={partsTarget.partId}
            onSelectSpecies={handleSelectSpecies}
          />
        )}

        {view === "atlas" && (
          <AtlasView
            initialCountryIso={atlasCountryIso}
            comparedIds={comparedIds}
            discoveredIds={progress.discoveredIds}
            onSelectSpecies={handleSelectSpecies}
            onToggleCompare={handleToggleCompare}
          />
        )}

        {view === "explore" && (
          <ExploreView
            comparedIds={comparedIds}
            discoveredIds={progress.discoveredIds}
            onSelectSpecies={handleSelectSpecies}
            onToggleCompare={handleToggleCompare}
            onCompareBatch={handleCompareBatch}
            onOpenParts={handleOpenParts}
            onOpenRankings={handleOpenRankings}
            onJumpToPlay={() => setView("play")}
          />
        )}

        {view === "compare" && (
          <CompareView
            comparedIds={comparedIds}
            onSetComparedIds={setComparedIds}
            onSelectSpecies={handleSelectSpecies}
          />
        )}

        {view === "play" && (
          <PlayView
            progress={progress}
            onFinishGame={handleFinishGame}
            onSelectSpecies={handleSelectSpecies}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="mt-16 border-t border-[var(--border-subtle)] py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-xs text-[var(--text-muted)] sm:px-6">
          <span>
            WildBranch — {ALL_SPECIES.length + EXTINCT_SPECIES.length} living &amp; extinct species across {FAMILIES.length} lineages
          </span>
          <span>Photos sourced from Wikimedia Commons (credited on each entry)</span>
        </div>
      </footer>

      {/* Living Species Modal */}
      <SpeciesDetailModal
        species={selectedSpecies}
        isCompared={
          selectedSpecies ? comparedIds.includes(selectedSpecies.id) : false
        }
        onClose={() => setSelectedSpecies(null)}
        onSelectSpecies={handleSelectSpecies}
        onToggleCompare={handleToggleCompare}
        onOpenCountryInAtlas={handleOpenCountryInAtlas}
        onOpenParts={(familyId, partId) => {
          setSelectedSpecies(null);
          handleOpenParts(familyId, partId);
        }}
        onOpenRankings={(familyId) => {
          setSelectedSpecies(null);
          handleOpenRankings(familyId);
        }}
      />

      {/* Extinct Specimen Modal */}
      <ExtinctDetailModal
        extinct={selectedExtinct}
        onClose={() => setSelectedExtinct(null)}
        onSelectLivingSpecies={handleSelectSpecies}
      />
    </div>
  );
}

export default App;
