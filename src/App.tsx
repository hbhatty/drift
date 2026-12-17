import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { ExtinctDetailModal } from "./components/ExtinctDetailModal";
import { SpeciesDetailModal } from "./components/SpeciesDetailModal";
import { APP_NAME, APP_TAGLINE } from "./config";
import { ALL_SPECIES, FAMILIES } from "./data";
import type {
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
import { PlayView } from "./views/PlayView";
import { SpreadExplorerView } from "./views/SpreadExplorerView";

type CleanTab = "explore" | "play";

export function App() {
  const [tab, setTab] = useState<CleanTab>("explore");
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem("atlas_teal_theme") === "dark";
  });
  const [selectedSpecies, setSelectedSpecies] = useState<SpeciesEntry | null>(
    null
  );
  const [selectedExtinct, setSelectedExtinct] =
    useState<ExtinctSpeciesEntry | null>(null);
  const [progress, setProgress] = useState<JournalProgress>(() =>
    loadProgress()
  );

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      window.localStorage.setItem("atlas_teal_theme", "dark");
    } else {
      root.classList.remove("dark");
      window.localStorage.setItem("atlas_teal_theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [tab]);

  function handleSelectSpecies(species: SpeciesEntry) {
    setSelectedSpecies(species);
    setProgress((prev) => recordDiscovery(prev, species.id));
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

  const navItems: Array<{ id: CleanTab; label: string; emoji: string }> = [
    { id: "explore", label: "Explore", emoji: "🌍" },
    { id: "play", label: "Play", emoji: "🎮" },
  ];

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Calm, Bubbly 2-Tab Header */}
      <header className="sticky top-0 z-40 border-b-2 border-[var(--border-strong)] bg-[var(--bg-surface)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <button
            type="button"
            onClick={() => setTab("explore")}
            className="flex shrink-0 items-center gap-2.5 text-left transition-transform hover:scale-[1.01]"
          >
            <span
              className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-[var(--border-strong)] text-xl shadow-[0_3px_0_var(--shadow-strong)]"
              style={{ backgroundColor: "var(--accent-primary)" }}
            >
              🦦
            </span>
            <div>
              <div className="font-display text-xl leading-none font-bold text-[var(--text-primary)]">
                {APP_NAME}
              </div>
              <div className="hidden text-[11px] font-bold text-[var(--text-muted)] sm:block">
                {APP_TAGLINE}
              </div>
            </div>
          </button>

          <div className="flex items-center gap-2">
            <nav aria-label="Main navigation" className="flex items-center gap-1.5">
              {navItems.map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    aria-label={item.label}
                    style={
                      active
                        ? {
                            backgroundColor: "var(--accent-primary)",
                            color: "var(--accent-primary-text)",
                          }
                        : undefined
                    }
                    className={`flex items-center gap-1.5 rounded-2xl border-2 px-4 py-1.5 text-xs font-extrabold transition-all sm:text-sm ${
                      active
                        ? "border-[var(--border-strong)] shadow-[0_3px_0_var(--shadow-strong)]"
                        : "border-transparent text-[var(--text-secondary)] hover:border-[var(--border-subtle)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span>{item.emoji}</span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Light / Dark Mode Toggle */}
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={
                darkMode ? "Switch to light mode" : "Switch to dark mode"
              }
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="btn-push flex h-9 items-center gap-1.5 rounded-xl bg-[var(--bg-muted)] px-2.5 text-xs font-extrabold text-[var(--text-primary)]"
            >
              {darkMode ? (
                <>
                  <Sun className="h-4 w-4 text-[var(--accent-warm)]" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-7">
        {tab === "explore" && (
          <SpreadExplorerView
            onSelectSpecies={handleSelectSpecies}
            onSelectExtinct={(ext) => setSelectedExtinct(ext)}
          />
        )}

        {tab === "play" && (
          <PlayView
            progress={progress}
            onFinishGame={handleFinishGame}
            onSelectSpecies={handleSelectSpecies}
          />
        )}
      </main>

      {/* Clean Footer */}
      <footer className="mt-12 border-t-2 border-[var(--border-strong)] bg-[var(--bg-surface)] py-5 text-center text-xs font-semibold text-[var(--text-muted)]">
        <div className="mx-auto max-w-6xl px-4">
          🦦 {APP_NAME} — {ALL_SPECIES.length} species &amp; variations across{" "}
          {FAMILIES.length} animal &amp; tree lineages · Photos from Wikimedia
          Commons · Taxonomy links to IUCN &amp; GBIF
        </div>
      </footer>

      {/* Living Species Modal */}
      <SpeciesDetailModal
        species={selectedSpecies}
        isCompared={false}
        onClose={() => setSelectedSpecies(null)}
        onSelectSpecies={handleSelectSpecies}
        onToggleCompare={() => {}}
        onOpenCountryInAtlas={() => setSelectedSpecies(null)}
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
