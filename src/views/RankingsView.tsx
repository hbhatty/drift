import {
  ArrowLeft,
  ArrowRight,
  Check,
  Shuffle,
  Share2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { PopCultureStrip } from "../components/PopCultureCast";
import { FAMILIES_BY_ID, getPopCultureForSpecies } from "../data";
import { getLineageTheme } from "../data/lineageThemes";
import type {
  Domain,
  ExtinctSpeciesEntry,
  PowerTier,
  RankedSpeciesCard,
  SpeciesEntry,
} from "../types";
import { buildAllRankedSpecies, getFamilyLeaderboard } from "../utils/powerRanking";

interface RankingsViewProps {
  initialFamilyId?: string | null;
  onSelectLivingSpecies: (species: SpeciesEntry) => void;
  onSelectExtinctSpecies: (extinct: ExtinctSpeciesEntry) => void;
  onOpenParts?: (familyId: string) => void;
  onOpenTimeline?: (familyId: string) => void;
}

type Mode = "walkthrough" | "tierlist";
type EraFilter = "all" | "living" | "extinct";

const ORDERED_FAMILY_IDS = [
  "bears",
  "cats",
  "sharks",
  "crocodilians",
  "elephants",
  "snakes",
  "eagles",
  "wolves",
  "primates",
  "deer",
  "owls",
  "foxes",
  "penguins",
  "pines",
  "eucalyptus",
  "baobabs",
  "oaks",
  "maples",
  "cherries",
];

const TIER_PILL: Record<PowerTier, { bg: string; text: string; label: string }> = {
  "S+": { bg: "#facc15", text: "#1b1826", label: "S+ GOD TIER" },
  S: { bg: "#ff5c28", text: "#ffffff", label: "S APEX" },
  A: { bg: "#0077ff", text: "#ffffff", label: "A ELITE" },
  B: { bg: "#10b981", text: "#ffffff", label: "B SOLID" },
  C: { bg: "#8b5cf6", text: "#ffffff", label: "C COMPACT" },
};

const STAT_BAR_COLORS = ["#ff5c28", "#f59e0b", "#0077ff", "#10b981"];

function ShowdownCard({
  tag,
  tagBg,
  card,
  blurb,
  onClick,
}: {
  tag: string;
  tagBg: string;
  card: RankedSpeciesCard;
  blurb: string;
  onClick: () => void;
}) {
  const tierMeta = TIER_PILL[card.power.tier];

  return (
    <div
      onClick={onClick}
      className="bubbly-card group flex cursor-pointer flex-col overflow-hidden transition-transform duration-150 hover:-translate-y-1"
    >
      {/* Top Color Strip */}
      <div
        className="flex items-center justify-between gap-2 border-b-[2.5px] border-[var(--border-strong)] px-4 py-2 text-xs font-extrabold text-white"
        style={{ backgroundColor: tagBg }}
      >
        <span className="truncate">{tag}</span>
        <span className="shrink-0 rounded-full bg-black/20 px-2 py-0.5 font-mono-data text-[11px]">
          {card.isExtinct ? card.extinctSpecies?.epoch : card.locationLabel}
        </span>
      </div>

      {/* Big Crisp Photo with Floating Power Stamp */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b-[2.5px] border-[var(--border-strong)] bg-[var(--bg-muted)]">
        {card.imagePath ? (
          <img
            src={card.imagePath}
            alt={card.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            style={
              card.imageObjectPosition
                ? { objectPosition: card.imageObjectPosition }
                : undefined
            }
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#f3e8ff] p-6 text-center dark:bg-[#2a2142]">
            <span className="text-4xl">🦴</span>
            <span className="font-display mt-2 text-base font-bold text-[#7c3aed] dark:text-[#c4b5fd]">
              Fossil Legend · {card.extinctSpecies?.epoch}
            </span>
          </div>
        )}

        {/* Bouncy Power Bubble */}
        <div className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-2xl border-2 border-[#1b1826] bg-white px-3 py-1.5 text-[#1b1826] shadow-[0_3px_0_#1b1826]">
          <span
            className="rounded-lg border border-[#1b1826] px-1.5 py-0.5 font-display text-xs font-bold"
            style={{ backgroundColor: tierMeta.bg, color: tierMeta.text }}
          >
            {card.power.tier}
          </span>
          <span className="font-display text-xl leading-none font-bold">
            {card.power.overall}
          </span>
          <span className="text-[10px] font-extrabold text-[#7a778f]">PWR</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-2xl leading-tight font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-warm)]">
          {card.name}
        </h3>
        <div className="mt-1 inline-flex w-fit items-center rounded-xl bg-[var(--bg-muted)] px-2.5 py-1 font-mono-data text-[11px] font-bold text-[var(--text-secondary)]">
          📏 {card.sizeLabel}
        </div>
        <PopCultureStrip speciesId={card.id} maxItems={2} />
        <p className="mt-3 line-clamp-3 text-sm leading-snug font-semibold text-[var(--text-secondary)]">
          {blurb}
        </p>

        {/* Chunky Bubbly Stat Bars */}
        <div className="mt-auto grid grid-cols-2 gap-x-4 gap-y-2.5 pt-5">
          {card.power.statLabels.map((label, i) => (
            <div key={label}>
              <div className="mb-1 flex items-center justify-between text-[11px] font-extrabold">
                <span className="truncate text-[var(--text-secondary)]">
                  {label.split(" ")[0]}
                </span>
                <span className="font-mono-data text-[var(--text-primary)]">
                  {card.power.stats[i]}
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full border-[1.5px] border-[var(--border-strong)] bg-[var(--bg-muted)]">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${card.power.stats[i]}%`,
                    backgroundColor: STAT_BAR_COLORS[i],
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function RankingsView({
  initialFamilyId,
  onSelectLivingSpecies,
  onSelectExtinctSpecies,
  onOpenParts,
  onOpenTimeline,
}: RankingsViewProps) {
  const [mode, setMode] = useState<Mode>("walkthrough");
  const [stepIndex, setStepIndex] = useState<number>(() => {
    if (initialFamilyId) {
      const idx = ORDERED_FAMILY_IDS.indexOf(initialFamilyId);
      if (idx >= 0) return idx;
    }
    return 0;
  });
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [eraFilter, setEraFilter] = useState<EraFilter>("all");
  const [tierDomain, setTierDomain] = useState<"all" | Domain>("all");

  useEffect(() => {
    if (initialFamilyId) {
      const idx = ORDERED_FAMILY_IDS.indexOf(initialFamilyId);
      if (idx >= 0) {
        setStepIndex(idx);
        setMode("walkthrough");
      }
    }
  }, [initialFamilyId]);

  useEffect(() => {
    setSelectedVariantId(null);
    setCopied(false);
  }, [stepIndex]);

  useEffect(() => {
    if (mode !== "walkthrough") return;
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLSelectElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        setStepIndex((i) => (i + 1) % ORDERED_FAMILY_IDS.length);
      } else if (e.key === "ArrowLeft") {
        setStepIndex(
          (i) => (i - 1 + ORDERED_FAMILY_IDS.length) % ORDERED_FAMILY_IDS.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode]);

  const currentFamilyId = ORDERED_FAMILY_IDS[stepIndex];
  const currentFamily = FAMILIES_BY_ID[currentFamilyId];
  const theme = getLineageTheme(currentFamilyId);
  const nextFamilyId =
    ORDERED_FAMILY_IDS[(stepIndex + 1) % ORDERED_FAMILY_IDS.length];
  const nextTheme = getLineageTheme(nextFamilyId);

  const board = useMemo(
    () => getFamilyLeaderboard(currentFamilyId),
    [currentFamilyId]
  );

  // Evolution rail goes weakest -> strongest -> EXTINCT BOSS!
  const powerUpRail = useMemo(() => [...board.ranked].reverse(), [board.ranked]);

  const strongestExtinct = board.ranked.find((c) => c.isExtinct) ?? null;
  const leftCard = board.strongestEver;
  const rightCard =
    board.strongestEver && !board.strongestEver.isExtinct
      ? strongestExtinct ?? board.ranked[1] ?? null
      : board.strongestAlive;

  const spotlightCard =
    board.ranked.find((c) => c.id === selectedVariantId) ?? null;

  const allRanked = useMemo(() => buildAllRankedSpecies(), []);
  const filteredGlobal = useMemo(() => {
    return allRanked.filter((c) => {
      if (tierDomain !== "all" && c.domain !== tierDomain) return false;
      if (eraFilter === "living" && c.isExtinct) return false;
      if (eraFilter === "extinct" && !c.isExtinct) return false;
      return true;
    });
  }, [allRanked, tierDomain, eraFilter]);

  function openCard(card: RankedSpeciesCard) {
    if (card.isExtinct && card.extinctSpecies) {
      onSelectExtinctSpecies(card.extinctSpecies);
    } else if (card.livingSpecies) {
      onSelectLivingSpecies(card.livingSpecies);
    }
  }

  function handleRandom() {
    let next = Math.floor(Math.random() * ORDERED_FAMILY_IDS.length);
    if (next === stepIndex) next = (next + 1) % ORDERED_FAMILY_IDS.length;
    setStepIndex(next);
  }

  async function handleShare() {
    if (!leftCard || !rightCard) return;
    const text = `${theme.emoji} ${currentFamily?.name.toUpperCase()} SHOWDOWN:\n🏆 #1 Ever: ${leftCard.name} (${leftCard.power.overall} PWR · ${leftCard.power.tier}${leftCard.isExtinct ? " · EXTINCT" : ""}) — ${leftCard.power.signatureEdge}\n⚡ vs ${rightCard.name} (${rightCard.power.overall} PWR · ${rightCard.power.tier})\nExplore all 19 species on WildBranch!`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  }

  return (
    <div className="space-y-6">
      {/* Top Mode & Progress Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode("walkthrough")}
            className={`btn-push rounded-2xl px-4 py-2 font-display text-sm font-bold ${
              mode === "walkthrough"
                ? "bg-[#1b1826] text-white dark:bg-white dark:text-[#1b1826]"
                : "bg-[var(--bg-surface)] text-[var(--text-primary)]"
            }`}
          >
            🔥 1-by-1 Showdown ({stepIndex + 1}/{ORDERED_FAMILY_IDS.length})
          </button>
          <button
            type="button"
            onClick={() => setMode("tierlist")}
            className={`btn-push rounded-2xl px-4 py-2 font-display text-sm font-bold ${
              mode === "tierlist"
                ? "bg-[#facc15] text-[#1b1826]"
                : "bg-[var(--bg-surface)] text-[var(--text-primary)]"
            }`}
          >
            🏆 Full Tier List
          </button>
        </div>

        {mode === "walkthrough" && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setStepIndex(
                  (i) =>
                    (i - 1 + ORDERED_FAMILY_IDS.length) %
                    ORDERED_FAMILY_IDS.length
                )
              }
              aria-label="Previous species"
              className="btn-push inline-flex items-center gap-1 rounded-2xl bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-extrabold text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
            <button
              type="button"
              onClick={handleRandom}
              aria-label="Random species"
              className="btn-push inline-flex items-center gap-1 rounded-2xl bg-[#facc15] px-3.5 py-2 text-xs font-extrabold text-[#1b1826]"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Surprise Me
            </button>
            <button
              type="button"
              onClick={() =>
                setStepIndex((i) => (i + 1) % ORDERED_FAMILY_IDS.length)
              }
              aria-label="Next species"
              style={{ backgroundColor: theme.color }}
              className="btn-push inline-flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-extrabold text-white"
            >
              Next: {nextTheme.emoji} {nextTheme.shortName}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* ======================== VIRAL 1-BY-1 SHOWDOWN ======================== */}
      {mode === "walkthrough" && currentFamily && (
        <div key={currentFamily.id} className="animate-pop space-y-6">
          {/* Bubbly Scrollable Emoji Jump Bar */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {ORDERED_FAMILY_IDS.map((famId, idx) => {
              const t = getLineageTheme(famId);
              const active = idx === stepIndex;
              return (
                <button
                  key={famId}
                  type="button"
                  onClick={() => setStepIndex(idx)}
                  style={active ? { backgroundColor: t.color } : undefined}
                  className={`flex shrink-0 items-center gap-1.5 rounded-2xl border-2 px-3 py-1.5 text-xs font-extrabold transition-all ${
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

          {/* Vivid Colored Species Stage Header */}
          <section
            className="bubbly-card relative overflow-hidden p-5 text-white sm:p-7"
            style={{ backgroundColor: theme.color }}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#1b1826] bg-white px-3 py-0.5 text-xs font-extrabold text-[#1b1826] shadow-[0_2px_0_#1b1826]">
                  <span>
                    #{stepIndex + 1} of {ORDERED_FAMILY_IDS.length}
                  </span>
                  <span>·</span>
                  <span>
                    {currentFamily.domain === "tree"
                      ? "Tree Lineage"
                      : "Animal Lineage"}
                  </span>
                </div>
                <h1 className="font-display mt-3 flex items-center gap-3 text-4xl font-bold drop-shadow-[0_2px_0_rgba(27,24,38,0.35)] sm:text-5xl">
                  <span>{theme.emoji}</span>
                  <span>Strongest {currentFamily.name}</span>
                </h1>
                <p className="mt-2 text-sm leading-snug font-bold text-white/95 sm:text-base">
                  {currentFamily.tagline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {onOpenTimeline && (
                  <button
                    type="button"
                    onClick={() => onOpenTimeline(currentFamily.id)}
                    className="btn-push rounded-2xl bg-[#fef08a] px-4 py-2.5 text-xs font-extrabold text-[#1b1826]"
                  >
                    🕰️ {theme.shortName} Time Machine
                  </button>
                )}
                {onOpenParts && (
                  <button
                    type="button"
                    onClick={() => onOpenParts(currentFamily.id)}
                    className="btn-push rounded-2xl bg-white px-4 py-2.5 text-xs font-extrabold text-[#1b1826]"
                  >
                    🔍 Tap {theme.shortName} Parts!
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleShare}
                  className="btn-push inline-flex items-center gap-1.5 rounded-2xl bg-[#1b1826] px-4 py-2.5 text-xs font-extrabold text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#4ade80]" />
                      Copied Matchup!
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5" />
                      Share Matchup
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>

          {/* ALIVE CHAMP  VS  EXTINCT FINAL BOSS */}
          {leftCard && rightCard && (
            <div className="relative grid gap-6 lg:grid-cols-2">
              <ShowdownCard
                tag={
                  leftCard.isExtinct
                    ? `💀 FINAL BOSS (STRONGEST EVER)`
                    : `👑 UNDISPUTED #1 (STILL ALIVE!)`
                }
                tagBg={leftCard.isExtinct ? "#7c3aed" : "#f59e0b"}
                card={leftCard}
                blurb={
                  leftCard.isExtinct
                    ? leftCard.extinctSpecies!.whyItDominated
                    : leftCard.livingSpecies!.whyItDiverged
                }
                onClick={() => openCard(leftCard)}
              />

              {/* Floating Center VS Badge on Desktop */}
              <div className="pointer-events-none hidden lg:flex lg:items-center lg:justify-center lg:absolute lg:top-1/2 lg:left-1/2 lg:z-10 lg:-translate-x-1/2 lg:-translate-y-1/2">
                <div className="animate-float flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-[#1b1826] bg-[#facc15] font-display text-2xl font-bold text-[#1b1826] shadow-[0_5px_0_#1b1826]">
                  VS
                </div>
              </div>

              <ShowdownCard
                tag={
                  rightCard.isExtinct
                    ? `🦴 ANCIENT FOSSIL ANCESTOR`
                    : `⚡ STRONGEST ALIVE TODAY`
                }
                tagBg={rightCard.isExtinct ? "#6366f1" : "#0077ff"}
                card={rightCard}
                blurb={
                  rightCard.isExtinct
                    ? rightCard.extinctSpecies!.whyItDominated
                    : rightCard.livingSpecies!.whyItDiverged
                }
                onClick={() => openCard(rightCard)}
              />
            </div>
          )}

          {/* Interactive Weakest -> Strongest Power-Up Evolution Rail */}
          <section className="bubbly-card p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  📈 Power-Up Ladder: Weakest → Boss
                </h2>
                <p className="text-xs font-bold text-[var(--text-muted)]">
                  Tap any {theme.shortName.toLowerCase()} variation to see how it ranks (click again for full profile)
                </p>
              </div>
              <span className="rounded-full border-2 border-[var(--border-strong)] bg-[var(--bg-muted)] px-3 py-1 font-mono-data text-xs font-bold text-[var(--text-primary)]">
                {board.ranked.length} variations
              </span>
            </div>

            <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
              {powerUpRail.map((card, i) => {
                const isSelected = spotlightCard?.id === card.id;
                const rankNum = board.ranked.length - i;
                const tierMeta = TIER_PILL[card.power.tier];
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => {
                      if (isSelected) {
                        openCard(card);
                      } else {
                        setSelectedVariantId(card.id);
                      }
                    }}
                    className={`group flex w-40 shrink-0 flex-col overflow-hidden rounded-2xl border-2 text-left transition-all ${
                      isSelected
                        ? "border-[var(--border-strong)] bg-[var(--accent-warm-soft)] shadow-[0_4px_0_var(--border-strong)] -translate-y-1"
                        : "border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[0_3px_0_var(--border-strong)] hover:-translate-y-0.5"
                    }`}
                  >
                    <div className="relative h-24 w-full overflow-hidden border-b-2 border-[var(--border-strong)] bg-[var(--bg-muted)]">
                      {card.imagePath ? (
                        <img
                          src={card.imagePath}
                          alt={card.name}
                          className="h-full w-full object-cover"
                          style={
                            card.imageObjectPosition
                              ? { objectPosition: card.imageObjectPosition }
                              : undefined
                          }
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#f3e8ff] text-2xl dark:bg-[#2a2142]">
                          🦴
                        </div>
                      )}
                      <span className="absolute top-1.5 left-1.5 rounded-lg border border-[#1b1826] bg-white px-1.5 py-0.5 font-mono-data text-[10px] font-extrabold text-[#1b1826]">
                        #{rankNum}
                      </span>
                      {card.isExtinct && (
                        <span className="absolute top-1.5 right-1.5 rounded-lg border border-[#1b1826] bg-[#7c3aed] px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                          💀 EXTINCT
                        </span>
                      )}
                      {getPopCultureForSpecies(card.id).length > 0 && (
                        <span
                          title="Has famous Anime/Movie characters!"
                          className="absolute right-1.5 bottom-1.5 rounded-lg border border-[#1b1826] bg-[#facc15] px-1.5 py-0.2 text-[10px] font-extrabold text-[#1b1826]"
                        >
                          🎬
                        </span>
                      )}
                    </div>

                    <div className="p-2.5">
                      <div className="truncate font-display text-sm font-bold text-[var(--text-primary)]">
                        {card.name}
                      </div>
                      <div className="mt-1 flex items-center justify-between">
                        <span
                          className="rounded-md border border-[#1b1826] px-1.5 py-0.2 font-display text-[10px] font-bold"
                          style={{ backgroundColor: tierMeta.bg, color: tierMeta.text }}
                        >
                          {card.power.tier}
                        </span>
                        <span className="font-mono-data text-sm font-extrabold text-[var(--text-primary)]">
                          {card.power.overall}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Instant Preview Bar when user taps a card on the ladder */}
            {spotlightCard && (
              <div className="animate-pop mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-muted)] p-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {spotlightCard.name}
                    </span>
                    <span className="rounded-full bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono-data text-xs font-bold text-[var(--text-secondary)]">
                      {spotlightCard.sizeLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[var(--text-secondary)]">
                    {spotlightCard.power.signatureEdge}
                  </p>
                  <PopCultureStrip speciesId={spotlightCard.id} maxItems={3} />
                </div>
                <button
                  type="button"
                  onClick={() => openCard(spotlightCard)}
                  className="btn-push rounded-2xl bg-[#1b1826] px-4 py-2 text-xs font-extrabold text-white dark:bg-white dark:text-[#1b1826]"
                >
                  Open Full Card →
                </button>
              </div>
            )}
          </section>

          {/* Giant Addictive Next-Species Push Button */}
          <div className="flex flex-col items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setStepIndex((i) => (i + 1) % ORDERED_FAMILY_IDS.length);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              style={{ backgroundColor: nextTheme.color }}
              className="btn-push inline-flex items-center gap-3 rounded-3xl px-8 py-4 font-display text-xl font-bold text-white sm:text-2xl"
            >
              <span>
                Next: {nextTheme.emoji} Strongest {nextTheme.shortName}
              </span>
              <ArrowRight className="h-6 w-6" />
            </button>
            <span className="text-xs font-bold text-[var(--text-muted)]">
              Pro tip: tap ← and → arrow keys to zip through all 19!
            </span>
          </div>
        </div>
      )}

      {/* ======================== COLORFUL VIRAL TIER LIST ======================== */}
      {mode === "tierlist" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">
              🏆 All-Time Species Tier List ({filteredGlobal.length})
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              {(["all", "animal", "tree"] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setTierDomain(d)}
                  className={`btn-push rounded-xl px-3 py-1.5 text-xs font-extrabold capitalize ${
                    tierDomain === d
                      ? "bg-[#1b1826] text-white dark:bg-white dark:text-[#1b1826]"
                      : "bg-[var(--bg-surface)] text-[var(--text-primary)]"
                  }`}
                >
                  {d === "all" ? "All" : `${d}s`}
                </button>
              ))}
              {(
                [
                  { id: "all", label: "Alive + Extinct" },
                  { id: "living", label: "Alive Only" },
                  { id: "extinct", label: "💀 Extinct Only" },
                ] as const
              ).map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setEraFilter(e.id)}
                  className={`btn-push rounded-xl px-3 py-1.5 text-xs font-extrabold ${
                    eraFilter === e.id
                      ? e.id === "extinct"
                        ? "bg-[#7c3aed] text-white"
                        : "bg-[#ff5c28] text-white"
                      : "bg-[var(--bg-surface)] text-[var(--text-primary)]"
                  }`}
                >
                  {e.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {(["S+", "S", "A", "B", "C"] as PowerTier[]).map((tier) => {
              const members = filteredGlobal.filter(
                (c) => c.power.tier === tier
              );
              if (members.length === 0) return null;
              const meta = TIER_PILL[tier];

              return (
                <div
                  key={tier}
                  className="bubbly-card flex flex-col overflow-hidden md:flex-row"
                >
                  <div
                    className="flex shrink-0 items-center justify-between border-b-[2.5px] border-[var(--border-strong)] p-4 md:w-36 md:flex-col md:justify-center md:border-r-[2.5px] md:border-b-0 md:text-center"
                    style={{ backgroundColor: meta.bg, color: meta.text }}
                  >
                    <span className="font-display text-4xl font-bold">
                      {tier}
                    </span>
                    <span className="text-[11px] font-extrabold tracking-wide uppercase">
                      {meta.label.replace(`${tier} `, "")}
                    </span>
                  </div>

                  <div className="grid flex-1 gap-2.5 p-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {members.map((card) => (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => openCard(card)}
                        className="flex items-center gap-2.5 rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] p-2 text-left shadow-[0_2px_0_var(--border-strong)] transition-transform hover:-translate-y-0.5"
                      >
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-muted)]">
                          {card.imagePath ? (
                            <img
                              src={card.imagePath}
                              alt={card.name}
                              className="h-full w-full object-cover"
                              style={
                                card.imageObjectPosition
                                  ? { objectPosition: card.imageObjectPosition }
                                  : undefined
                              }
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-[#f3e8ff] text-lg">
                              🦴
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate font-display text-sm font-bold text-[var(--text-primary)]">
                              {card.name}
                            </span>
                            <span className="font-mono-data shrink-0 text-xs font-extrabold text-[var(--accent-warm)]">
                              {card.power.overall}
                            </span>
                          </div>
                          <div className="mt-0.5 flex items-center gap-1 text-[10px] font-bold text-[var(--text-muted)]">
                            <span>{getLineageTheme(card.familyId).emoji}</span>
                            <span className="truncate">
                              {getLineageTheme(card.familyId).shortName}
                            </span>
                            {card.isExtinct && (
                              <span className="ml-auto rounded bg-[#7c3aed] px-1 text-[9px] text-white">
                                💀
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
