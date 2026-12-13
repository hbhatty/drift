import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  Shuffle,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  BIOMES,
  COUNTRIES,
  EVOLUTION_BY_FAMILY_ID,
  EXTINCT_SPECIES,
  FAMILIES_BY_ID,
  getMediaForSpecies,
  getSpeciesByFamily,
} from "../data";
import { getLineageTheme } from "../data/lineageThemes";
import type { ExtinctSpeciesEntry, SpeciesEntry } from "../types";
import { getExtinctMedia } from "../utils/powerRanking";

interface TimeMachineViewProps {
  initialFamilyId?: string | null;
  onSelectLivingSpecies: (species: SpeciesEntry) => void;
  onSelectExtinctSpecies: (extinct: ExtinctSpeciesEntry) => void;
  onOpenRankings?: (familyId: string) => void;
  onOpenParts?: (familyId: string) => void;
}

const ORDERED_FAMILY_IDS = [
  "elephants",
  "foxes",
  "bears",
  "wolves",
  "cats",
  "sharks",
  "crocodilians",
  "owls",
  "snakes",
  "eagles",
  "primates",
  "deer",
  "penguins",
  "cherries",
  "baobabs",
  "pines",
  "eucalyptus",
  "oaks",
  "maples",
];

const STAGE_ACCENTS = [
  { bg: "#8b5cf6", soft: "#ede9fe", label: "Deep Past" },
  { bg: "#ff5c28", soft: "#ffedd5", label: "The Split" },
  { bg: "#f59e0b", soft: "#fef3c7", label: "100–200 Yrs Ago" },
  { bg: "#10b981", soft: "#d1fae5", label: "Today & Live" },
];

export function TimeMachineView({
  initialFamilyId,
  onSelectLivingSpecies,
  onSelectExtinctSpecies,
  onOpenRankings,
  onOpenParts,
}: TimeMachineViewProps) {
  const [familyId, setFamilyId] = useState<string>(
    initialFamilyId && EVOLUTION_BY_FAMILY_ID[initialFamilyId]
      ? initialFamilyId
      : "elephants"
  );
  const [stageIndex, setStageIndex] = useState<number>(0);
  const [autoPlay, setAutoPlay] = useState<boolean>(false);
  const [focusedSpeciesId, setFocusedSpeciesId] = useState<string>("");

  useEffect(() => {
    if (initialFamilyId && EVOLUTION_BY_FAMILY_ID[initialFamilyId]) {
      setFamilyId(initialFamilyId);
      setStageIndex(0);
      setAutoPlay(false);
    }
  }, [initialFamilyId]);

  const timeline = EVOLUTION_BY_FAMILY_ID[familyId] ?? EVOLUTION_BY_FAMILY_ID.elephants;
  const family = FAMILIES_BY_ID[familyId];
  const theme = getLineageTheme(familyId);

  const familyLiving = useMemo(() => getSpeciesByFamily(familyId), [familyId]);
  const familyExtinct = useMemo(
    () => EXTINCT_SPECIES.filter((e) => e.familyId === familyId),
    [familyId]
  );

  useEffect(() => {
    if (familyLiving.length > 0) {
      setFocusedSpeciesId(familyLiving[0].id);
    }
  }, [familyLiving]);

  // Keyboard navigation between eras
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        setAutoPlay(false);
        setStageIndex((prev) => (prev + 1) % 4);
      } else if (e.key === "ArrowLeft") {
        setAutoPlay(false);
        setStageIndex((prev) => (prev + 3) % 4);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Optional auto-play stepper
  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setStageIndex((prev) => {
        if (prev >= 3) {
          setAutoPlay(false);
          return 3;
        }
        return prev + 1;
      });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const activeStage = timeline.stages[stageIndex];
  const stageAccent = STAGE_ACCENTS[stageIndex];
  const focusedSpecies =
    familyLiving.find((s) => s.id === focusedSpeciesId) ?? familyLiving[0];
  const focusedMedia = focusedSpecies
    ? getMediaForSpecies(focusedSpecies.id)
    : null;

  const currentIdx = ORDERED_FAMILY_IDS.indexOf(familyId);

  function goFamily(offset: number) {
    const nextIdx =
      (currentIdx + offset + ORDERED_FAMILY_IDS.length) %
      ORDERED_FAMILY_IDS.length;
    setFamilyId(ORDERED_FAMILY_IDS[nextIdx]);
    setStageIndex(0);
    setAutoPlay(false);
  }

  function surpriseMe() {
    const pool = ORDERED_FAMILY_IDS.filter((id) => id !== familyId);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setFamilyId(pick);
    setStageIndex(Math.floor(Math.random() * 4));
    setAutoPlay(false);
  }

  return (
    <div className="space-y-6">
      {/* Top Lineage Picker Strip */}
      <section className="bubbly-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--border-strong)] bg-[#d1fae5] px-3 py-0.5 text-[11px] font-extrabold text-[#065f46]">
              🕰️ EVOLUTION TIME MACHINE · ALL 19 LINEAGES
            </div>
            <h1 className="font-display mt-1.5 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              How They Looked Then vs. Why They Evolved Now
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => goFamily(-1)}
              className="btn-push flex items-center gap-1 rounded-xl bg-[var(--bg-muted)] px-3 py-2 text-xs font-extrabold text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Prev
            </button>
            <button
              type="button"
              onClick={() => goFamily(1)}
              className="btn-push flex items-center gap-1 rounded-xl bg-[var(--bg-muted)] px-3 py-2 text-xs font-extrabold text-[var(--text-primary)]"
            >
              Next <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={surpriseMe}
              style={{ backgroundColor: "#ec4899" }}
              className="btn-push flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold text-white"
            >
              <Shuffle className="h-3.5 w-3.5" /> Surprise Era
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {ORDERED_FAMILY_IDS.map((id) => {
            const t = getLineageTheme(id);
            const active = id === familyId;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setFamilyId(id);
                  setStageIndex(0);
                  setAutoPlay(false);
                }}
                style={active ? { backgroundColor: t.color } : undefined}
                className={`flex items-center gap-1 rounded-xl border-2 px-2.5 py-1 text-xs font-extrabold transition-all ${
                  active
                    ? "border-[var(--border-strong)] text-white shadow-[0_3px_0_var(--border-strong)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span>{t.emoji}</span>
                <span>{t.shortName}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Colored Lineage Hook Banner */}
      <section
        className="bubbly-card p-5 text-white sm:p-6"
        style={{ backgroundColor: theme.color }}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#1b1826] bg-white/95 px-3 py-0.5 text-xs font-extrabold text-[#1b1826]">
              <span>{theme.emoji}</span>
              <span>
                {family?.name} ({family?.scientificGroup})
              </span>
            </div>
            <h2 className="font-display mt-2.5 text-2xl leading-tight font-bold text-white drop-shadow-[0_2px_0_rgba(27,24,38,0.35)] sm:text-3xl">
              {timeline.hookQuestion}
            </h2>
            <div className="mt-3 inline-flex flex-wrap items-center gap-2 rounded-2xl border-2 border-[#1b1826] bg-[#1b1826]/85 px-3.5 py-2 text-xs leading-relaxed font-semibold text-white">
              <span className="rounded-md bg-[#facc15] px-1.5 py-0.5 text-[10px] font-black text-[#1b1826] uppercase">
                📜 100–200 Yrs Ago
              </span>
              <span>{timeline.hundredYearReality}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (autoPlay) {
                  setAutoPlay(false);
                } else {
                  if (stageIndex >= 3) setStageIndex(0);
                  setAutoPlay(true);
                }
              }}
              className="btn-push flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-extrabold text-[#1b1826]"
            >
              {autoPlay ? (
                <>
                  <Pause className="h-3.5 w-3.5" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" /> Auto-Play Eras
                </>
              )}
            </button>
            {onOpenRankings && (
              <button
                type="button"
                onClick={() => onOpenRankings(familyId)}
                className="btn-push rounded-xl bg-[#1b1826] px-3 py-2 text-xs font-extrabold text-white"
              >
                🏆 Strongest
              </button>
            )}
            {onOpenParts && (
              <button
                type="button"
                onClick={() => onOpenParts(familyId)}
                className="btn-push rounded-xl bg-[#1b1826] px-3 py-2 text-xs font-extrabold text-white"
              >
                🔍 Tap Parts
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 4-Stage Interactive Scrubber */}
      <section className="bubbly-card p-4 sm:p-5">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {timeline.stages.map((stage, idx) => {
            const active = idx === stageIndex;
            const accent = STAGE_ACCENTS[idx];
            return (
              <button
                key={stage.key}
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setStageIndex(idx);
                }}
                style={
                  active
                    ? { backgroundColor: accent.bg }
                    : undefined
                }
                className={`rounded-2xl border-[2.5px] p-3 text-left transition-all ${
                  active
                    ? "border-[var(--border-strong)] text-white shadow-[0_4px_0_var(--border-strong)] -translate-y-0.5"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-lg px-2 py-0.5 font-mono-data text-[10px] font-bold uppercase ${
                      active
                        ? "bg-black/25 text-white"
                        : "bg-[var(--bg-muted)] text-[var(--text-muted)]"
                    }`}
                  >
                    ERA {stage.stepNumber}/4
                  </span>
                  <span className="text-lg">{stage.emoji}</span>
                </div>
                <div className="font-display mt-1.5 text-sm font-bold">
                  {stage.label}
                </div>
                <div
                  className={`mt-0.5 text-[11px] font-bold ${
                    active ? "text-white/90" : "text-[var(--text-muted)]"
                  }`}
                >
                  {stage.timeBadge}
                </div>
              </button>
            );
          })}
        </div>

        {/* Range Slider Scrubber */}
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setAutoPlay(false);
              setStageIndex((prev) => Math.max(0, prev - 1));
            }}
            disabled={stageIndex === 0}
            aria-label="Previous era"
            className="btn-push rounded-xl bg-[var(--bg-muted)] px-2.5 py-1.5 text-xs font-extrabold text-[var(--text-primary)] disabled:opacity-40"
          >
            ←
          </button>
          <input
            type="range"
            min={0}
            max={3}
            step={1}
            value={stageIndex}
            aria-label="Scrub evolution timeline era"
            onChange={(e) => {
              setAutoPlay(false);
              setStageIndex(Number(e.target.value));
            }}
            className="h-3 w-full cursor-pointer accent-[#ff5c28]"
          />
          <button
            type="button"
            onClick={() => {
              setAutoPlay(false);
              setStageIndex((prev) => Math.min(3, prev + 1));
            }}
            disabled={stageIndex === 3}
            aria-label="Next era"
            className="btn-push rounded-xl bg-[var(--bg-muted)] px-2.5 py-1.5 text-xs font-extrabold text-[var(--text-primary)] disabled:opacity-40"
          >
            →
          </button>
        </div>
      </section>

      {/* Main Active Era Showcase */}
      <section className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        {/* Left: Evolution Story Card */}
        <div className="bubbly-card flex flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                style={{ backgroundColor: stageAccent.bg }}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--border-strong)] px-3 py-1 text-xs font-extrabold text-white"
              >
                <span>{activeStage.emoji}</span>
                <span>
                  STEP {activeStage.stepNumber}: {activeStage.label.toUpperCase()}
                </span>
              </span>
              <span className="rounded-full border-2 border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3 py-1 font-mono-data text-xs font-bold text-[var(--text-primary)]">
                {activeStage.timeBadge}
              </span>
            </div>

            <h3 className="font-display mt-3.5 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              {activeStage.headline}
            </h3>

            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="text-[var(--text-secondary)]">
                Spotlight: <strong className="text-[var(--text-primary)]">{activeStage.subjectName}</strong>
              </span>
              <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2 py-0.5 font-mono-data text-[11px] text-[var(--text-primary)]">
                📏 {activeStage.sizeOrFormBadge}
              </span>
            </div>

            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-2xl border-2 border-[var(--border-subtle)] bg-[var(--bg-muted)] p-4">
                <div className="text-[11px] font-extrabold tracking-wide text-[var(--text-muted)] uppercase">
                  👀 What It Looked Like
                </div>
                <p className="mt-1.5 text-sm leading-relaxed font-semibold text-[var(--text-primary)]">
                  {activeStage.whatItLookedLike}
                </p>
              </div>

              <div className="rounded-2xl border-2 border-[var(--border-subtle)] bg-[var(--bg-muted)] p-4">
                <div className="text-[11px] font-extrabold tracking-wide text-[var(--text-muted)] uppercase">
                  🧬 Why It Evolved / Changed
                </div>
                <p className="mt-1.5 text-sm leading-relaxed font-semibold text-[var(--text-primary)]">
                  {activeStage.whyItChanged}
                </p>
              </div>
            </div>

            {/* Key Trait Pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {activeStage.traits.map((trait) => (
                <span
                  key={trait}
                  className="inline-flex items-center gap-1 rounded-xl border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-extrabold text-[var(--text-primary)] shadow-[0_2px_0_var(--border-strong)]"
                >
                  <Sparkles className="h-3 w-3 text-[#ff5c28]" />
                  {trait}
                </span>
              ))}
            </div>

            {/* Highlight Callout (when available) */}
            {activeStage.highlightCallout && (
              <div
                className="mt-4 rounded-2xl border-2 border-[var(--border-strong)] p-3.5 text-sm font-bold text-[#1b1826]"
                style={{ backgroundColor: "#fef08a" }}
              >
                <span className="mr-2 rounded-md bg-[#1b1826] px-2 py-0.5 text-[10px] font-black text-white uppercase">
                  💡 {activeStage.highlightCallout.label}
                </span>
                <span>{activeStage.highlightCallout.text}</span>
              </div>
            )}
          </div>

          <div className="mt-5 flex items-center justify-between border-t-2 border-[var(--border-subtle)] pt-4">
            <span className="text-xs font-bold text-[var(--text-muted)]">
              Tip: Press ← or → keys to time-travel
            </span>
            <button
              type="button"
              onClick={() => {
                setAutoPlay(false);
                setStageIndex((prev) => (prev + 1) % 4);
              }}
              style={{ backgroundColor: stageAccent.bg }}
              className="btn-push flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-white"
            >
              {stageIndex < 3
                ? `Jump to Era ${stageIndex + 2} →`
                : "↺ Replay From Deep Past"}
            </button>
          </div>
        </div>

        {/* Right: Real Extinct / Living Specimens for This Era */}
        <div className="bubbly-card flex flex-col gap-3 p-5">
          <div>
            <div className="text-[11px] font-extrabold tracking-wide text-[var(--text-muted)] uppercase">
              {stageIndex <= 1
                ? "💀 Ancient Relatives From This Lineage"
                : "🌍 Living Branches Today"}
            </div>
            <h4 className="font-display mt-0.5 text-lg font-bold text-[var(--text-primary)]">
              {stageIndex <= 1
                ? "Meet the Prehistoric Cousins"
                : `Click Any ${family?.name} Branch`}
            </h4>
          </div>

          {stageIndex <= 1 && familyExtinct.length > 0 ? (
            <div className="space-y-3">
              {familyExtinct.map((ext) => {
                const extMedia = getExtinctMedia(ext.id);
                return (
                  <button
                    key={ext.id}
                    type="button"
                    onClick={() => onSelectExtinctSpecies(ext)}
                    className="group flex w-full items-center gap-3 rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] p-2.5 text-left shadow-[0_3px_0_var(--border-strong)] transition-transform hover:-translate-y-0.5"
                  >
                    <div className="h-18 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-[var(--border-strong)] bg-[var(--bg-muted)]">
                      {extMedia ? (
                        <img
                          src={extMedia.imagePath}
                          alt={ext.name}
                          className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-2xl">
                          🦴
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-mono-data text-[10px] font-bold text-[#ff5c28] uppercase">
                        {ext.eraLabel}
                      </div>
                      <div className="font-display truncate text-base font-bold text-[var(--text-primary)]">
                        {ext.name}
                      </div>
                      <div className="truncate text-xs font-semibold text-[var(--text-muted)]">
                        {ext.sizeHeadline}
                      </div>
                    </div>
                  </button>
                );
              })}

              <div className="rounded-2xl border-2 border-dashed border-[var(--border-subtle)] bg-[var(--bg-muted)] p-3 text-xs font-semibold text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">
                  Evolution takeaway:
                </strong>{" "}
                {family?.evolutionaryStory}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5">
              {familyLiving.slice(0, 6).map((sp) => {
                const m = getMediaForSpecies(sp.id);
                const country = COUNTRIES[sp.primaryCountry];
                return (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => onSelectLivingSpecies(sp)}
                    className="group overflow-hidden rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] text-left shadow-[0_3px_0_var(--border-strong)] transition-transform hover:-translate-y-0.5"
                  >
                    <div className="h-24 w-full overflow-hidden bg-[var(--bg-muted)]">
                      <img
                        src={m.imagePath}
                        alt={sp.name}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        style={
                          sp.imageObjectPosition || m.objectPosition
                            ? {
                                objectPosition:
                                  sp.imageObjectPosition || m.objectPosition,
                              }
                            : undefined
                        }
                      />
                    </div>
                    <div className="p-2">
                      <div className="font-display truncate text-xs font-bold text-[var(--text-primary)]">
                        {sp.name}
                      </div>
                      <div className="truncate text-[10px] font-bold text-[var(--text-muted)]">
                        {country?.flag} {country?.name}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Per-Species "Why THIS Exact Species Evolved" Interactive Explorer */}
      {focusedSpecies && focusedMedia && (
        <section className="bubbly-card p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-extrabold tracking-wide text-[#0077ff] uppercase">
                🌿 SPECIES-BY-SPECIES EVOLUTION BREAKDOWN
              </div>
              <h3 className="font-display mt-0.5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                Why Did Each {family?.name} Species Evolve Into Its Exact Form?
              </h3>
            </div>
            <span className="rounded-full border-2 border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3 py-1 text-xs font-extrabold text-[var(--text-secondary)]">
              Tap a species below ({familyLiving.length})
            </span>
          </div>

          {/* Species selector pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            {familyLiving.map((sp) => {
              const active = sp.id === focusedSpecies.id;
              const country = COUNTRIES[sp.primaryCountry];
              return (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => setFocusedSpeciesId(sp.id)}
                  style={active ? { backgroundColor: theme.color } : undefined}
                  className={`flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition-all ${
                    active
                      ? "border-[var(--border-strong)] text-white shadow-[0_3px_0_var(--border-strong)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{country?.flag}</span>
                  <span>{sp.name}</span>
                </button>
              );
            })}
          </div>

          {/* Selected species evolution deep-dive */}
          <div className="mt-5 grid items-center gap-5 rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-muted)] p-4 sm:grid-cols-[220px_1fr] sm:p-5">
            <div
              onClick={() => onSelectLivingSpecies(focusedSpecies)}
              className="group h-48 w-full cursor-pointer overflow-hidden rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[0_3px_0_var(--border-strong)]"
            >
              <img
                src={focusedMedia.imagePath}
                alt={focusedSpecies.name}
                className="h-full w-full object-cover transition-transform group-hover:scale-105"
                style={
                  focusedSpecies.imageObjectPosition || focusedMedia.objectPosition
                    ? {
                        objectPosition:
                          focusedSpecies.imageObjectPosition ||
                          focusedMedia.objectPosition,
                      }
                    : undefined
                }
              />
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-extrabold text-[var(--text-muted)]">
                    {COUNTRIES[focusedSpecies.primaryCountry]?.flag}{" "}
                    {COUNTRIES[focusedSpecies.primaryCountry]?.name} ·{" "}
                    {BIOMES[focusedSpecies.biome]?.label}
                  </div>
                  <h4 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    {focusedSpecies.name}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectLivingSpecies(focusedSpecies)}
                  style={{ backgroundColor: "#0077ff" }}
                  className="btn-push rounded-xl px-3.5 py-2 text-xs font-extrabold text-white"
                >
                  Open Full Sheet →
                </button>
              </div>

              <p className="text-sm leading-relaxed font-semibold text-[var(--text-primary)]">
                {focusedSpecies.whyItDiverged}
              </p>

              <div className="flex flex-wrap gap-2">
                {focusedSpecies.visualClues.map((clue) => (
                  <span
                    key={clue}
                    className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-bold text-[var(--text-primary)]"
                  >
                    ✓ {clue}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
