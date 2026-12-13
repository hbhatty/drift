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
import { TimeMachineView } from "./views/TimeMachineView";

export function App() {
  const [view, setView] = useState<AppView>("rankings");
  // Default to BRIGHT bubbly mode!
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem("wildbranch_bubbly_theme") === "dark";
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
  }>({ familyId: "sharks", partId: null });
  const [rankingsFamilyId, setRankingsFamilyId] = useState<string | null>("bears");
  const [timelineFamilyId, setTimelineFamilyId] = useState<string | null>("elephants");
  const [progress, setProgress] = useState<JournalProgress>(() => loadProgress());

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      window.localStorage.setItem("wildbranch_bubbly_theme", "dark");
    } else {
      root.classList.remove("dark");
      window.localStorage.setItem("wildbranch_bubbly_theme", "light");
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

  function handleOpenTimeline(familyId?: string | null) {
    if (familyId) setTimelineFamilyId(familyId);
    setView("timeline");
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
    emoji: string;
    activeBg: string;
    count?: number;
  }> = [
    { id: "rankings", label: "Strongest", emoji: "🏆", activeBg: "#ff5c28" },
    { id: "timeline", label: "Time Machine", emoji: "🕰️", activeBg: "#10b981" },
    { id: "parts", label: "Tap Parts", emoji: "🔍", activeBg: "#0077ff" },
    { id: "atlas", label: "World Map", emoji: "🗺️", activeBg: "#0ea5e9" },
    { id: "explore", label: "All 103", emoji: "🦁", activeBg: "#f59e0b" },
    { id: "compare", label: "VS Lab", emoji: "⚡", activeBg: "#8b5cf6", count: comparedIds.length },
    { id: "play", label: "Play", emoji: "🎮", activeBg: "#ec4899" },
  ];

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Playful Bubbly Header */}
      <header className="sticky top-0 z-40 border-b-[2.5px] border-[var(--border-strong)] bg-[var(--bg-surface)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
          {/* Playful Wordmark */}
          <button
            type="button"
            onClick={() => setView("rankings")}
            className="flex shrink-0 items-center gap-2 text-left transition-transform hover:scale-[1.02]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-[var(--border-strong)] bg-[#ff5c28] text-xl shadow-[0_3px_0_var(--border-strong)]">
              🐾
            </span>
            <div className="hidden sm:block">
              <div className="font-display text-xl leading-none font-bold text-[var(--text-primary)]">
                WildBranch
              </div>
              <div className="text-[11px] font-bold text-[var(--text-muted)]">
                Alive vs. Extinct
              </div>
            </div>
          </button>

          {/* Tactile Push-Button Nav */}
          <nav
            aria-label="Main navigation"
            className="flex items-center gap-1.5 overflow-x-auto py-1"
          >
            {navItems.map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setView(item.id)}
                  aria-label={item.label}
                  style={active ? { backgroundColor: item.activeBg } : undefined}
                  className={`flex shrink-0 items-center gap-1.5 rounded-2xl border-2 px-3 py-1.5 text-xs font-extrabold transition-all sm:px-3.5 sm:text-[13px] ${
                    active
                      ? "border-[var(--border-strong)] text-white shadow-[0_3px_0_var(--border-strong)]"
                      : "border-transparent text-[var(--text-secondary)] hover:border-[var(--border-subtle)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className="text-sm">{item.emoji}</span>
                  <span className="hidden md:inline">{item.label}</span>
                  {item.count !== undefined && item.count > 0 && (
                    <span
                      className={`rounded-full px-1.5 py-0.2 font-mono-data text-[10px] ${
                        active
                          ? "bg-black/20 text-white"
                          : "bg-[var(--bg-muted)] text-[var(--text-primary)]"
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            aria-label={darkMode ? "Switch to bright mode" : "Switch to dark mode"}
            title={darkMode ? "Bright Mode" : "Night Mode"}
            className="btn-push flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-muted)] text-[var(--text-primary)]"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {view === "rankings" && (
          <RankingsView
            initialFamilyId={rankingsFamilyId}
            onSelectLivingSpecies={handleSelectSpecies}
            onSelectExtinctSpecies={(ext) => setSelectedExtinct(ext)}
            onOpenParts={handleOpenParts}
            onOpenTimeline={handleOpenTimeline}
          />
        )}

        {view === "timeline" && (
          <TimeMachineView
            initialFamilyId={timelineFamilyId}
            onSelectLivingSpecies={handleSelectSpecies}
            onSelectExtinctSpecies={(ext) => setSelectedExtinct(ext)}
            onOpenRankings={handleOpenRankings}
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

      {/* Playful Footer */}
      <footer className="mt-14 border-t-[2.5px] border-[var(--border-strong)] bg-[var(--bg-surface)] py-6 text-center text-xs font-semibold text-[var(--text-muted)]">
        <div className="mx-auto max-w-6xl px-4">
          🐾 WildBranch — {ALL_SPECIES.length + EXTINCT_SPECIES.length} living &amp; extinct species across {FAMILIES.length} lineages · Photos from Wikimedia Commons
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
        onOpenTimeline={(familyId) => {
          setSelectedSpecies(null);
          handleOpenTimeline(familyId);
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
