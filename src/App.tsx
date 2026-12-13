import {
  Compass,
  Crosshair,
  Gamepad2,
  Globe2,
  Moon,
  Scale,
  Sprout,
  Sun,
  Trophy,
} from "lucide-react";
import { useEffect, useState } from "react";
import { ExtinctDetailModal } from "./components/ExtinctDetailModal";
import { SpeciesDetailModal } from "./components/SpeciesDetailModal";
import { ALL_SPECIES, COMPARISON_PRESETS } from "./data";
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
  const [view, setView] = useState<AppView>("explore");
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    return window.localStorage.getItem("wildbranch_theme") !== "light";
  });
  const [selectedSpecies, setSelectedSpecies] = useState<SpeciesEntry | null>(null);
  const [selectedExtinct, setSelectedExtinct] =
    useState<ExtinctSpeciesEntry | null>(null);
  const [rankingsFamilyId, setRankingsFamilyId] = useState<string | null>("bears");
  const [comparedIds, setComparedIds] = useState<string[]>(
    COMPARISON_PRESETS[0].speciesIds
  );
  const [atlasCountryIso, setAtlasCountryIso] = useState<string | null>("392");
  const [partsTarget, setPartsTarget] = useState<{
    familyId: string;
    partId?: string | null;
  }>({ familyId: "foxes", partId: null });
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

  const navItems: Array<{
    id: AppView;
    label: string;
    icon: typeof Compass;
    badge?: string;
  }> = [
    { id: "explore", label: "Explore", icon: Sprout },
    { id: "parts", label: "Parts Lab", icon: Crosshair },
    { id: "rankings", label: "Rankings", icon: Trophy },
    { id: "atlas", label: "World Atlas", icon: Globe2 },
    {
      id: "compare",
      label: "Compare",
      icon: Scale,
      badge: comparedIds.length > 0 ? String(comparedIds.length) : undefined,
    },
    { id: "play", label: "Play", icon: Gamepad2 },
  ];

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/88 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
          {/* Brand */}
          <button
            type="button"
            onClick={() => setView("explore")}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-base leading-none font-bold tracking-tight sm:text-lg">
                WildBranch
              </div>
              <div className="hidden text-[10px] font-medium text-[var(--text-muted)] md:block">
                World Species &amp; Tree Variations
              </div>
            </div>
          </button>

          {/* Navigation Tabs */}
          <nav
            aria-label="Main navigation"
            className="flex items-center gap-0.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 sm:gap-1"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setView(item.id)}
                  aria-label={item.label}
                  className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3.5 ${
                    active
                      ? "bg-[var(--text-primary)] text-[var(--bg-page)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{item.label}</span>
                  {item.badge && (
                    <span
                      className={`rounded-full px-1.5 font-mono-data text-[10px] ${
                        active
                          ? "bg-black/15 text-[var(--bg-page)]"
                          : "bg-[var(--bg-muted)] text-[var(--text-primary)]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2">
            <div
              title="Field Journal species discovered"
              className="hidden items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono-data text-[11px] font-semibold text-[var(--text-primary)] lg:flex"
            >
              <span>{progress.discoveredIds.length}</span>
              <span className="text-[var(--text-muted)]">/ {ALL_SPECIES.length}</span>
            </div>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? "Switch to light neutral theme" : "Switch to dark neutral theme"}
              title={darkMode ? "Light Neutral Mode" : "Dark Neutral Mode"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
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

        {view === "parts" && (
          <PartsView
            initialFamilyId={partsTarget.familyId}
            initialPartId={partsTarget.partId}
            onSelectSpecies={handleSelectSpecies}
          />
        )}

        {view === "rankings" && (
          <RankingsView
            initialFamilyId={rankingsFamilyId}
            onSelectLivingSpecies={handleSelectSpecies}
            onSelectExtinctSpecies={(ext) => setSelectedExtinct(ext)}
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

      {/* Footer */}
      <footer className="mt-12 border-t border-[var(--border-subtle)] py-6 text-center text-xs text-[var(--text-muted)]">
        <div className="mx-auto max-w-7xl px-4">
          WildBranch · 63 real animal species &amp; tree variations across 45 countries ·
          Photographs sourced from Wikimedia Commons under open Creative Commons / Public Domain licenses (credited on each field sheet).
        </div>
      </footer>

      {/* Species Detail Modal */}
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

      {/* Extinct Specimen Detail Modal */}
      <ExtinctDetailModal
        extinct={selectedExtinct}
        onClose={() => setSelectedExtinct(null)}
        onSelectLivingSpecies={handleSelectSpecies}
      />
    </div>
  );
}

export default App;
