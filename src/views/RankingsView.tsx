import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { FAMILIES, FAMILIES_BY_ID } from "../data";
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
}

type Mode = "walkthrough" | "tierlist";
type EraFilter = "all" | "living" | "extinct";

// Ordered naturally: iconic animals first (13), then iconic trees (6)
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

const TIER_TONE: Record<PowerTier, string> = {
  "S+": "text-[var(--accent-warm)] border-[var(--accent-warm)]/40 bg-[var(--accent-warm-soft)]",
  S: "text-[var(--accent-fossil)] border-[var(--accent-fossil)]/40 bg-[var(--accent-fossil-soft)]",
  A: "text-[var(--text-primary)] border-[var(--border-strong)] bg-[var(--bg-muted)]",
  B: "text-[var(--text-secondary)] border-[var(--border-subtle)] bg-transparent",
  C: "text-[var(--text-muted)] border-[var(--border-subtle)] bg-transparent",
};

const TIERS: Array<{ tier: PowerTier; title: string; range: string }> = [
  { tier: "S+", title: "Apex", range: "92 – 100" },
  { tier: "S", title: "Dominant", range: "85 – 91" },
  { tier: "A", title: "Strong", range: "74 – 84" },
  { tier: "B", title: "Mid-tier", range: "60 – 73" },
  { tier: "C", title: "Compact / Niche", range: "Under 60" },
];

function SpecimenSpreadCard({
  eyebrow,
  card,
  note,
  onOpen,
}: {
  eyebrow: string;
  card: RankedSpeciesCard;
  note: string;
  onOpen: () => void;
}) {
  return (
    <article
      onClick={onOpen}
      className="group flex cursor-pointer flex-col border-t border-[var(--border-strong)] pt-5"
    >
      <div className="mb-3 flex items-center justify-between gap-3 text-xs">
        <span
          className={`truncate font-medium ${
            card.isExtinct ? "text-[var(--accent-fossil)]" : "text-[var(--text-secondary)]"
          }`}
        >
          {eyebrow}
        </span>
        <span className="font-mono-data shrink-0 text-[var(--text-muted)]">
          {card.isExtinct ? card.extinctSpecies?.epoch : card.locationLabel}
        </span>
      </div>

      {/* Large Clean Photograph */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-muted)]">
        {card.imagePath ? (
          <img
            src={card.imagePath}
            alt={card.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            style={
              card.imageObjectPosition
                ? { objectPosition: card.imageObjectPosition }
                : undefined
            }
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <span className="font-mono-data text-[11px] tracking-widest text-[var(--accent-fossil)] uppercase">
              Fossil Specimen · {card.extinctSpecies?.epoch}
            </span>
            <span className="font-display mt-2 text-lg italic text-[var(--text-secondary)]">
              {card.scientificName}
            </span>
          </div>
        )}
      </div>

      {/* Title & Clean Score */}
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-medium text-[var(--text-primary)] group-hover:underline">
            {card.name}
          </h3>
          <p className="font-display text-sm italic text-[var(--text-muted)]">
            {card.scientificName}
          </p>
        </div>
        <div className="flex shrink-0 items-baseline gap-2">
          <span
            className={`rounded border px-1.5 py-0.5 font-mono-data text-xs font-medium ${TIER_TONE[card.power.tier]}`}
          >
            {card.power.tier}
          </span>
          <span className="font-mono-data text-2xl font-medium text-[var(--text-primary)]">
            {card.power.overall}
          </span>
          <span className="font-mono-data text-xs text-[var(--text-muted)]">/100</span>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
        {note}
      </p>

      <div className="font-mono-data mt-2 text-xs text-[var(--text-muted)]">
        {card.sizeLabel}
      </div>

      {/* Quiet Hairline Stat Breakdown */}
      <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-2.5 border-t border-[var(--border-subtle)] pt-4">
        {card.power.statLabels.map((label, i) => (
          <div key={label}>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[var(--text-muted)]">{label}</span>
              <span className="font-mono-data text-[var(--text-secondary)]">
                {card.power.stats[i]}
              </span>
            </div>
            <div className="mt-1 h-[3px] w-full bg-[var(--bg-muted)]">
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${card.power.stats[i]}%`,
                  backgroundColor: card.isExtinct
                    ? "var(--accent-fossil)"
                    : "var(--text-primary)",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

export function RankingsView({
  initialFamilyId,
  onSelectLivingSpecies,
  onSelectExtinctSpecies,
  onOpenParts,
}: RankingsViewProps) {
  const [mode, setMode] = useState<Mode>("walkthrough");
  const [stepIndex, setStepIndex] = useState<number>(() => {
    if (initialFamilyId) {
      const idx = ORDERED_FAMILY_IDS.indexOf(initialFamilyId);
      if (idx >= 0) return idx;
    }
    return 0;
  });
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

  // Arrow-key navigation when stepping through species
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
  const prevFamily =
    FAMILIES_BY_ID[
      ORDERED_FAMILY_IDS[
        (stepIndex - 1 + ORDERED_FAMILY_IDS.length) % ORDERED_FAMILY_IDS.length
      ]
    ];
  const nextFamily =
    FAMILIES_BY_ID[
      ORDERED_FAMILY_IDS[(stepIndex + 1) % ORDERED_FAMILY_IDS.length]
    ];

  const board = useMemo(
    () => getFamilyLeaderboard(currentFamilyId),
    [currentFamilyId]
  );

  // Pair up the two featured cards for this lineage:
  // If an extinct species is #1, compare Strongest Ever (Extinct) vs Strongest Alive.
  // If a living species is #1 (e.g. Bristlecone Pine, Mountain Ash, African Baobab), compare Living Champion (#1 Ever) vs Strongest Ancient/Extinct Fossil!
  const strongestExtinct = board.ranked.find((c) => c.isExtinct) ?? null;
  const leftCard = board.strongestEver;
  const rightCard =
    board.strongestEver && !board.strongestEver.isExtinct
      ? strongestExtinct ?? board.ranked[1] ?? null
      : board.strongestAlive;

  const filteredLadder = useMemo(() => {
    return board.ranked.filter((c) => {
      if (eraFilter === "living") return !c.isExtinct;
      if (eraFilter === "extinct") return c.isExtinct;
      return true;
    });
  }, [board.ranked, eraFilter]);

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

  return (
    <div className="space-y-8">
      {/* Top Bar: Mode Switch & Step Counter */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div className="flex items-center gap-5 text-sm">
          <button
            type="button"
            onClick={() => setMode("walkthrough")}
            className={`font-medium transition-colors ${
              mode === "walkthrough"
                ? "text-[var(--text-primary)] underline decoration-2 underline-offset-8"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            One by One ({stepIndex + 1} of {ORDERED_FAMILY_IDS.length})
          </button>
          <button
            type="button"
            onClick={() => setMode("tierlist")}
            className={`font-medium transition-colors ${
              mode === "tierlist"
                ? "text-[var(--text-primary)] underline decoration-2 underline-offset-8"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            Full Tier List
          </button>
        </div>

        {mode === "walkthrough" ? (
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
              aria-label="Previous species lineage"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Prev
            </button>
            <span className="font-mono-data px-2 text-xs text-[var(--text-muted)]">
              {String(stepIndex + 1).padStart(2, "0")} / {ORDERED_FAMILY_IDS.length}
            </span>
            <button
              type="button"
              onClick={() =>
                setStepIndex((i) => (i + 1) % ORDERED_FAMILY_IDS.length)
              }
              aria-label="Next species lineage"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--text-primary)] px-3 py-1.5 text-xs font-medium text-[var(--bg-page)] transition-opacity hover:opacity-90"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="flex items-center gap-2">
              {(["all", "animal", "tree"] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setTierDomain(d)}
                  className={`rounded-md px-2.5 py-1 font-medium capitalize ${
                    tierDomain === d
                      ? "bg-[var(--bg-muted)] text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {d === "all" ? "All" : `${d}s`}
                </button>
              ))}
            </div>
            <div className="h-3.5 w-px bg-[var(--border-subtle)]" />
            <div className="flex items-center gap-2">
              {(
                [
                  { id: "all", label: "Living & Extinct" },
                  { id: "living", label: "Alive" },
                  { id: "extinct", label: "Extinct" },
                ] as const
              ).map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setEraFilter(e.id)}
                  className={`rounded-md px-2.5 py-1 font-medium ${
                    eraFilter === e.id
                      ? "bg-[var(--bg-muted)] text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {e.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ======================== ONE-BY-ONE WALKTHROUGH ======================== */}
      {mode === "walkthrough" && currentFamily && (
        <div className="space-y-10">
          {/* Quiet Chapter Index Strip */}
          <div className="flex items-center gap-x-5 gap-y-2 overflow-x-auto pb-1 text-xs">
            {ORDERED_FAMILY_IDS.map((famId, idx) => {
              const fam = FAMILIES_BY_ID[famId];
              if (!fam) return null;
              const active = idx === stepIndex;
              return (
                <button
                  key={famId}
                  type="button"
                  onClick={() => setStepIndex(idx)}
                  className={`shrink-0 whitespace-nowrap transition-colors ${
                    active
                      ? "font-semibold text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                  }`}
                >
                  <span className="font-mono-data mr-1 text-[10px] opacity-60">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {fam.name}
                </button>
              );
            })}
          </div>

          {/* Lineage Editorial Header */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="font-mono-data text-xs text-[var(--text-muted)]">
                {currentFamily.domain === "tree" ? "Tree Lineage" : "Animal Lineage"} ·{" "}
                <span className="italic">{currentFamily.scientificGroup}</span>
              </div>
              <h1 className="font-display mt-1.5 text-4xl font-normal tracking-tight text-[var(--text-primary)] sm:text-5xl">
                {currentFamily.name}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {currentFamily.evolutionaryStory}
              </p>
            </div>

            {onOpenParts && (
              <button
                type="button"
                onClick={() => onOpenParts(currentFamily.id)}
                className="text-xs font-medium text-[var(--accent-warm)] underline-offset-4 hover:underline"
              >
                Inspect {currentFamily.name} anatomy &amp; parts →
              </button>
            )}
          </div>

          {/* Side-by-Side Feature Spread: Strongest Ever vs. Strongest Alive */}
          {leftCard && rightCard && (
            <div className="grid gap-8 lg:grid-cols-2">
              <SpecimenSpreadCard
                eyebrow={
                  leftCard.isExtinct
                    ? `Strongest ${currentFamily.name} ever · Extinct`
                    : `Strongest ${currentFamily.name} ever · Still alive`
                }
                card={leftCard}
                note={
                  leftCard.isExtinct
                    ? leftCard.extinctSpecies!.whyItDominated
                    : leftCard.livingSpecies!.whyItDiverged
                }
                onOpen={() => openCard(leftCard)}
              />

              <SpecimenSpreadCard
                eyebrow={
                  rightCard.isExtinct
                    ? `Ancient extinct relative · ${rightCard.extinctSpecies?.epoch}`
                    : `Strongest alive today (${leftCard.power.overall - rightCard.power.overall} pts behind ancient #1)`
                }
                card={rightCard}
                note={
                  rightCard.isExtinct
                    ? rightCard.extinctSpecies!.whyItDominated
                    : rightCard.livingSpecies!.whyItDiverged
                }
                onOpen={() => openCard(rightCard)}
              />
            </div>
          )}

          {/* Complete Ranked Table for This Species */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
              <h2 className="font-display text-2xl font-normal text-[var(--text-primary)]">
                Every {currentFamily.name} variation, ranked
              </h2>
              <div className="flex items-center gap-3 text-xs">
                {(
                  [
                    { id: "all", label: `All (${board.ranked.length})` },
                    { id: "living", label: "Alive" },
                    { id: "extinct", label: "Extinct" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEraFilter(opt.id)}
                    className={`transition-colors ${
                      eraFilter === opt.id
                        ? "font-semibold text-[var(--text-primary)] underline underline-offset-4"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-[var(--border-subtle)]">
              {filteredLadder.map((card, idx) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => openCard(card)}
                  className="group flex w-full items-center gap-4 py-3.5 text-left transition-colors hover:bg-[var(--bg-surface)] sm:px-2"
                >
                  <span className="font-mono-data w-7 shrink-0 text-sm text-[var(--text-muted)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  <div className="h-12 w-16 shrink-0 overflow-hidden rounded bg-[var(--bg-muted)]">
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
                      <div className="flex h-full w-full items-center justify-center font-mono-data text-[9px] text-[var(--accent-fossil)] uppercase">
                        Fossil
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-lg font-medium text-[var(--text-primary)] group-hover:underline">
                        {card.name}
                      </span>
                      <span
                        className={`font-mono-data text-[11px] ${
                          card.isExtinct
                            ? "text-[var(--accent-fossil)]"
                            : "text-[var(--text-muted)]"
                        }`}
                      >
                        {card.isExtinct
                          ? `Extinct · ${card.extinctSpecies?.epoch}`
                          : card.locationLabel}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
                      {card.power.signatureEdge} —{" "}
                      <span className="font-mono-data text-[var(--text-muted)]">
                        {card.sizeLabel}
                      </span>
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono-data text-[11px] ${TIER_TONE[card.power.tier]}`}
                    >
                      {card.power.tier}
                    </span>
                    <span className="font-mono-data w-8 text-right text-base font-medium text-[var(--text-primary)]">
                      {card.power.overall}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Bottom Next / Previous Species Chapter Links */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6">
            <button
              type="button"
              onClick={() => {
                setStepIndex(
                  (i) =>
                    (i - 1 + ORDERED_FAMILY_IDS.length) %
                    ORDERED_FAMILY_IDS.length
                );
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group flex items-center gap-3 text-left"
            >
              <ArrowLeft className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:-translate-x-1 group-hover:text-[var(--text-primary)]" />
              <div>
                <div className="text-[11px] text-[var(--text-muted)]">Previous species</div>
                <div className="font-display text-lg text-[var(--text-primary)]">
                  {prevFamily?.name}
                </div>
              </div>
            </button>

            <span className="hidden text-xs text-[var(--text-muted)] sm:inline">
              Tip: use ← and → arrow keys
            </span>

            <button
              type="button"
              onClick={() => {
                setStepIndex((i) => (i + 1) % ORDERED_FAMILY_IDS.length);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group flex items-center gap-3 text-right"
            >
              <div>
                <div className="text-[11px] text-[var(--text-muted)]">Next species</div>
                <div className="font-display text-lg text-[var(--text-primary)]">
                  {nextFamily?.name}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--text-primary)]" />
            </button>
          </div>
        </div>
      )}

      {/* ======================== FULL TIER LIST ======================== */}
      {mode === "tierlist" && (
        <div className="space-y-8">
          <div>
            <h1 className="font-display text-4xl font-normal text-[var(--text-primary)]">
              All-Time Power Tier List
            </h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              All {FAMILIES.length} lineages ({filteredGlobal.length} living and extinct species) grouped by overall power score.
            </p>
          </div>

          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {TIERS.map((t) => {
              const members = filteredGlobal.filter(
                (c) => c.power.tier === t.tier
              );
              if (members.length === 0) return null;

              return (
                <div
                  key={t.tier}
                  className="grid gap-4 py-6 md:grid-cols-[150px_1fr]"
                >
                  <div className="flex items-baseline gap-3 md:flex-col md:gap-1">
                    <span
                      className={`inline-block rounded border px-2 py-0.5 font-mono-data text-lg font-medium ${TIER_TONE[t.tier]}`}
                    >
                      {t.tier}
                    </span>
                    <div className="text-sm font-medium text-[var(--text-primary)]">
                      {t.title}
                    </div>
                    <div className="font-mono-data text-[11px] text-[var(--text-muted)]">
                      {t.range}
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {members.map((card) => (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => openCard(card)}
                        className="group flex items-center gap-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-left transition-colors hover:border-[var(--border-strong)]"
                      >
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded bg-[var(--bg-muted)]">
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
                            <div className="flex h-full w-full items-center justify-center font-mono-data text-[8px] text-[var(--accent-fossil)] uppercase">
                              Fossil
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="truncate text-sm font-medium text-[var(--text-primary)] group-hover:underline">
                              {card.name}
                            </span>
                            <span className="font-mono-data shrink-0 text-xs text-[var(--text-secondary)]">
                              {card.power.overall}
                            </span>
                          </div>
                          <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                            <span className="truncate">
                              {FAMILIES_BY_ID[card.familyId]?.name}
                            </span>
                            {card.isExtinct && (
                              <span className="text-[var(--accent-fossil)]">
                                · Extinct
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
