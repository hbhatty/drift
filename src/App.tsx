import { Moon, Sun } from "lucide-react";
import { Suspense, lazy, useEffect, useState } from "react";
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
import { SpreadExplorerView } from "./views/SpreadExplorerView";

const PlayView = lazy(() =>
  import("./views/PlayView").then((m) => ({ default: m.PlayView }))
);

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
      {/* Clean, Airy 2-Tab Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={() => setTab("explore")}
            className="flex shrink-0 items-center gap-3 text-left transition-opacity hover:opacity-90"
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl text-lg"
              style={{ backgroundColor: "var(--accent-soft)" }}
            >
              🦦
            </span>
            <div>
              <div className="font-display text-lg leading-none font-bold text-[var(--text-primary)]">
                {APP_NAME}
              </div>
              <div className="hidden text-xs text-[var(--text-muted)] sm:block">
                {APP_TAGLINE}
              </div>
            </div>
          </button>

          <div className="flex items-center gap-2.5">
            <nav aria-label="Main navigation" className="flex items-center gap-1">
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
                    className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                      active
                        ? ""
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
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
              className="flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-muted)]"
            >
              {darkMode ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[var(--accent-warm)]" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        {tab === "explore" && (
          <SpreadExplorerView
            onSelectSpecies={handleSelectSpecies}
            onSelectExtinct={(ext) => setSelectedExtinct(ext)}
          />
        )}

        {tab === "play" && (
          <Suspense
            fallback={
              <div className="py-16 text-center text-sm text-[var(--text-muted)]">
                Loading games...
              </div>
            }
          >
            <PlayView
              progress={progress}
              onFinishGame={handleFinishGame}
              onSelectSpecies={handleSelectSpecies}
            />
          </Suspense>
        )}
      </main>

      {/* Clean Footer */}
      <footer className="mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-6 text-center text-xs text-[var(--text-muted)]">
        <div className="mx-auto max-w-6xl px-5">
          🦦 {APP_NAME}: {ALL_SPECIES.length} species &amp; variations across{" "}
          {FAMILIES.length} animal &amp; tree lineages · Photos from Wikimedia
          Commons · Taxonomy links to IUCN &amp; GBIF
        </div>
      </footer>

      {/* Living Species Modal */}
      <SpeciesDetailModal
        species={selectedSpecies}
        onClose={() => setSelectedSpecies(null)}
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
