import {
  Crown,
  Flame,
  Layers,
  ListOrdered,
  PawPrint,
  Skull,
  Trees,
  Trophy,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ALL_SPECIES, FAMILIES, FAMILIES_BY_ID, getMediaForSpecies } from "../data";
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
}

type RankingsLayout = "lineage" | "tierlist";
type EraFilter = "all" | "living" | "extinct";

const TIERS: Array<{
  tier: PowerTier;
  label: string;
  badgeClass: string;
  borderClass: string;
  desc: string;
}> = [
  {
    tier: "S+",
    label: "APEX TITAN",
    badgeClass: "bg-amber-400 text-zinc-950",
    borderClass: "border-amber-400/35",
    desc: "92–100 · All-time giants & immortal legends",
  },
  {
    tier: "S",
    label: "DOMINANT",
    badgeClass: "bg-rose-500 text-white",
    borderClass: "border-rose-500/35",
    desc: "85–91 · Peak living & ancient heavyweights",
  },
  {
    tier: "A",
    label: "ELITE",
    badgeClass: "bg-sky-400 text-zinc-950",
    borderClass: "border-sky-400/35",
    desc: "74–84 · High-power regional specialists",
  },
  {
    tier: "B",
    label: "FORMIDABLE",
    badgeClass: "bg-zinc-300 text-zinc-950",
    borderClass: "border-zinc-500/30",
    desc: "60–73 · Balanced mid-tier survivors",
  },
  {
    tier: "C",
    label: "SPECIALIST",
    badgeClass: "bg-zinc-700 text-zinc-100",
    borderClass: "border-zinc-700/40",
    desc: "<60 · Agile, compact, or niche-adapted",
  },
];

const TIER_BADGE_MAP: Record<PowerTier, string> = {
  "S+": "bg-amber-400 text-zinc-950",
  S: "bg-rose-500 text-white",
  A: "bg-sky-400 text-zinc-950",
  B: "bg-zinc-300 text-zinc-950",
  C: "bg-zinc-700 text-zinc-100",
};

export function RankingsView({
  initialFamilyId,
  onSelectLivingSpecies,
  onSelectExtinctSpecies,
}: RankingsViewProps) {
  const [layout, setLayout] = useState<RankingsLayout>("lineage");
  const [domainFilter, setDomainFilter] = useState<"all" | Domain>("all");
  const [eraFilter, setEraFilter] = useState<EraFilter>("all");
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>(
    initialFamilyId && FAMILIES_BY_ID[initialFamilyId] ? initialFamilyId : "bears"
  );

  useEffect(() => {
    if (initialFamilyId && FAMILIES_BY_ID[initialFamilyId]) {
      setSelectedFamilyId(initialFamilyId);
      setLayout("lineage");
    }
  }, [initialFamilyId]);

  const allRanked = useMemo(() => buildAllRankedSpecies(), []);

  const visibleFamilies = useMemo(() => {
    if (domainFilter === "all") return FAMILIES;
    return FAMILIES.filter((f) => f.domain === domainFilter);
  }, [domainFilter]);

  const familyBoard = useMemo(
    () => getFamilyLeaderboard(selectedFamilyId),
    [selectedFamilyId]
  );

  const filteredFamilyList = useMemo(() => {
    return familyBoard.ranked.filter((item) => {
      if (eraFilter === "living") return !item.isExtinct;
      if (eraFilter === "extinct") return item.isExtinct;
      return true;
    });
  }, [familyBoard.ranked, eraFilter]);

  const filteredGlobalList = useMemo(() => {
    return allRanked.filter((item) => {
      if (domainFilter !== "all" && item.domain !== domainFilter) return false;
      if (eraFilter === "living" && item.isExtinct) return false;
      if (eraFilter === "extinct" && !item.isExtinct) return false;
      return true;
    });
  }, [allRanked, domainFilter, eraFilter]);

  function openCard(card: RankedSpeciesCard) {
    if (card.isExtinct && card.extinctSpecies) {
      onSelectExtinctSpecies(card.extinctSpecies);
    } else if (card.livingSpecies) {
      onSelectLivingSpecies(card.livingSpecies);
    }
  }

  const activeFamily = FAMILIES_BY_ID[selectedFamilyId];
  const powerGap =
    familyBoard.strongestEver &&
    familyBoard.strongestAlive &&
    familyBoard.strongestEver.id !== familyBoard.strongestAlive.id
      ? familyBoard.strongestEver.power.overall -
        familyBoard.strongestAlive.power.overall
      : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
            <Trophy className="h-3.5 w-3.5 text-amber-400" />
            Living vs. Extinct Power Rankings
          </div>
          <h1 className="font-display mt-1 text-3xl font-bold text-[var(--text-primary)]">
            Strongest Versions of Every Species
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[var(--text-secondary)]">
            Compare present-day champions directly against ancient &amp; extinct titans—ranked by size, weapons/resilience, agility/longevity, and survival power.
          </p>
        </div>

        {/* Layout Switcher */}
        <div className="flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
          <button
            type="button"
            onClick={() => setLayout("lineage")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              layout === "lineage"
                ? "bg-[var(--text-primary)] text-[var(--bg-page)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <ListOrdered className="h-3.5 w-3.5" />
            By Lineage
          </button>
          <button
            type="button"
            onClick={() => setLayout("tierlist")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              layout === "tierlist"
                ? "bg-[var(--text-primary)] text-[var(--bg-page)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Global Tier List
          </button>
        </div>
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
          {(
            [
              { id: "all", label: "All (81)" },
              { id: "animal", label: "Animals", icon: PawPrint },
              { id: "tree", label: "Trees", icon: Trees },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setDomainFilter(tab.id);
                if (
                  tab.id !== "all" &&
                  FAMILIES_BY_ID[selectedFamilyId]?.domain !== tab.id
                ) {
                  const first = FAMILIES.find((f) => f.domain === tab.id);
                  if (first) setSelectedFamilyId(first.id);
                }
              }}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                domainFilter === tab.id
                  ? "bg-[var(--text-primary)] text-[var(--bg-page)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
          {(
            [
              { id: "all", label: "Living + Extinct" },
              { id: "living", label: "Alive Today" },
              { id: "extinct", label: "Ancient / Extinct Only" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setEraFilter(opt.id)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                eraFilter === opt.id
                  ? opt.id === "extinct"
                    ? "bg-violet-500 text-white"
                    : "bg-[var(--text-primary)] text-[var(--bg-page)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* ======================== BY LINEAGE LEADERBOARD ======================== */}
      {layout === "lineage" && (
        <div className="space-y-6">
          {/* Family Picker Strip */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {visibleFamilies.map((fam) => {
              const firstMember = ALL_SPECIES.find((s) => s.familyId === fam.id);
              const cover = firstMember ? getMediaForSpecies(firstMember.id) : null;
              const board = getFamilyLeaderboard(fam.id);
              const active = selectedFamilyId === fam.id;
              return (
                <button
                  key={fam.id}
                  type="button"
                  onClick={() => setSelectedFamilyId(fam.id)}
                  className={`flex shrink-0 items-center gap-2.5 rounded-2xl border p-1.5 pr-3.5 text-left transition-all ${
                    active
                      ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-page)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {cover && (
                    <img
                      src={cover.imagePath}
                      alt=""
                      className="h-9 w-9 shrink-0 rounded-xl object-cover"
                    />
                  )}
                  <div>
                    <div className="text-xs font-semibold">{fam.name}</div>
                    <div className="font-mono-data text-[10px] opacity-75">
                      Top: {board.strongestEver?.power.overall} ({board.strongestEver?.power.tier})
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* All-Time #1 vs Strongest Alive Matchup Cards */}
          {familyBoard.strongestEver && familyBoard.strongestAlive && (
            <div className="grid gap-4 lg:grid-cols-2">
              {/* All-Time #1 */}
              <button
                type="button"
                onClick={() => openCard(familyBoard.strongestEver!)}
                className={`surface-card group relative flex items-center gap-4 overflow-hidden rounded-3xl border p-5 text-left transition-all hover:border-[var(--border-strong)] ${
                  familyBoard.strongestEver.isExtinct
                    ? "border-violet-500/35"
                    : "border-amber-400/35"
                }`}
              >
                <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-2xl bg-[#14131c]">
                  {familyBoard.strongestEver.imagePath ? (
                    <img
                      src={familyBoard.strongestEver.imagePath}
                      alt={familyBoard.strongestEver.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      style={
                        familyBoard.strongestEver.imageObjectPosition
                          ? { objectPosition: familyBoard.strongestEver.imageObjectPosition }
                          : undefined
                      }
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-violet-950/50">
                      <Skull className="h-8 w-8 text-violet-300" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-400 uppercase">
                      <Crown className="h-3 w-3" />
                      Strongest {activeFamily?.name} Ever
                    </span>
                    {familyBoard.strongestEver.isExtinct && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/20 px-2 py-0.5 text-[10px] font-bold text-violet-300 uppercase">
                        <Skull className="h-3 w-3" />
                        {familyBoard.strongestEver.eraBadge}
                      </span>
                    )}
                  </div>

                  <div className="mt-1.5 flex items-baseline justify-between gap-2">
                    <h2 className="font-display truncate text-xl font-bold text-[var(--text-primary)]">
                      {familyBoard.strongestEver.name}
                    </h2>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span
                        className={`rounded-md px-1.5 py-0.5 font-mono-data text-xs font-extrabold ${TIER_BADGE_MAP[familyBoard.strongestEver.power.tier]}`}
                      >
                        {familyBoard.strongestEver.power.tier}
                      </span>
                      <span className="font-mono-data text-xl font-extrabold text-[var(--text-primary)]">
                        {familyBoard.strongestEver.power.overall}
                      </span>
                    </div>
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {familyBoard.strongestEver.power.signatureEdge}
                  </p>
                  <div className="font-mono-data mt-1.5 text-[11px] text-[var(--text-muted)]">
                    {familyBoard.strongestEver.sizeLabel}
                  </div>
                </div>
              </button>

              {/* Strongest Alive Today */}
              <button
                type="button"
                onClick={() => openCard(familyBoard.strongestAlive!)}
                className="surface-card group flex items-center gap-4 overflow-hidden rounded-3xl p-5 text-left transition-all hover:border-[var(--border-strong)]"
              >
                <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-2xl bg-[var(--bg-muted)]">
                  {familyBoard.strongestAlive.imagePath && (
                    <img
                      src={familyBoard.strongestAlive.imagePath}
                      alt={familyBoard.strongestAlive.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      style={
                        familyBoard.strongestAlive.imageObjectPosition
                          ? { objectPosition: familyBoard.strongestAlive.imageObjectPosition }
                          : undefined
                      }
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-sky-soft)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--accent-sky)] uppercase">
                      <Zap className="h-3 w-3" />
                      {powerGap === 0
                        ? "Undisputed Living Champion"
                        : "Strongest Alive Today"}
                    </span>
                    {powerGap > 0 && (
                      <span className="font-mono-data rounded-full bg-[var(--bg-muted)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
                        -{powerGap} pts vs. ancient #1
                      </span>
                    )}
                  </div>

                  <div className="mt-1.5 flex items-baseline justify-between gap-2">
                    <h2 className="font-display truncate text-xl font-bold text-[var(--text-primary)]">
                      {familyBoard.strongestAlive.name}
                    </h2>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span
                        className={`rounded-md px-1.5 py-0.5 font-mono-data text-xs font-extrabold ${TIER_BADGE_MAP[familyBoard.strongestAlive.power.tier]}`}
                      >
                        {familyBoard.strongestAlive.power.tier}
                      </span>
                      <span className="font-mono-data text-xl font-extrabold text-[var(--text-primary)]">
                        {familyBoard.strongestAlive.power.overall}
                      </span>
                    </div>
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {familyBoard.strongestAlive.power.signatureEdge}
                  </p>
                  <div className="font-mono-data mt-1.5 text-[11px] text-[var(--text-muted)]">
                    {familyBoard.strongestAlive.locationLabel} · {familyBoard.strongestAlive.sizeLabel}
                  </div>
                </div>
              </button>
            </div>
          )}

          {/* Full Power Ladder */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span>
                <strong className="text-[var(--text-primary)]">{activeFamily?.name}</strong>{" "}
                Power Ladder ({filteredFamilyList.length} ranked) — click any row to open full sheet
              </span>
              <span className="hidden sm:inline">
                {activeFamily?.domain === "animal"
                  ? "Scored on Size · Lethality · Agility · Extreme Survival"
                  : "Scored on Scale · Longevity · Resilience · Ecological Power"}
              </span>
            </div>

            {filteredFamilyList.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                onClick={() => openCard(card)}
                className={`surface-card group flex w-full flex-col gap-4 rounded-2xl p-4 text-left transition-all hover:border-[var(--border-strong)] md:flex-row md:items-center ${
                  card.isExtinct ? "border-violet-500/25" : ""
                }`}
              >
                {/* Rank + Photo + Identity */}
                <div className="flex min-w-0 flex-1 items-center gap-3.5">
                  <div className="flex w-9 shrink-0 flex-col items-center">
                    <span className="font-mono-data text-base font-extrabold text-[var(--text-primary)]">
                      #{idx + 1}
                    </span>
                    <span
                      className={`mt-1 rounded px-1.5 py-0.5 font-mono-data text-[10px] font-extrabold ${TIER_BADGE_MAP[card.power.tier]}`}
                    >
                      {card.power.tier}
                    </span>
                  </div>

                  <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-[#14131c]">
                    {card.imagePath ? (
                      <img
                        src={card.imagePath}
                        alt={card.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        style={
                          card.imageObjectPosition
                            ? { objectPosition: card.imageObjectPosition }
                            : undefined
                        }
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-violet-950/50">
                        <Skull className="h-5 w-5 text-violet-300" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display truncate text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-sky)]">
                        {card.name}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          card.isExtinct
                            ? "bg-violet-500/20 text-violet-300"
                            : "bg-[var(--bg-muted)] text-[var(--text-secondary)]"
                        }`}
                      >
                        {card.isExtinct && <Skull className="h-2.5 w-2.5" />}
                        {card.eraBadge}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
                      {card.power.signatureEdge}
                    </p>
                    <div className="font-mono-data mt-1 text-[11px] text-[var(--text-muted)]">
                      {card.locationLabel} · {card.sizeLabel}
                    </div>
                  </div>
                </div>

                {/* 4-Stat Mini Bars + Overall Power Level */}
                <div className="flex items-center gap-4 md:w-[360px] md:shrink-0">
                  <div className="grid flex-1 grid-cols-2 gap-x-3 gap-y-1.5">
                    {card.power.statLabels.map((label, sIdx) => (
                      <div key={label}>
                        <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)]">
                          <span className="truncate">{label.split(" ")[0]}</span>
                          <span className="font-mono-data font-semibold text-[var(--text-secondary)]">
                            {card.power.stats[sIdx]}
                          </span>
                        </div>
                        <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-[var(--bg-muted)]">
                          <div
                            className={`h-full rounded-full ${
                              card.isExtinct ? "bg-violet-400" : "bg-[var(--text-primary)]"
                            }`}
                            style={{ width: `${card.power.stats[sIdx]}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex w-16 shrink-0 flex-col items-end">
                    <div className="flex items-center gap-1 font-mono-data text-2xl leading-none font-extrabold text-[var(--text-primary)]">
                      <Flame
                        className={`h-4 w-4 ${
                          card.power.overall >= 92
                            ? "text-amber-400"
                            : card.isExtinct
                              ? "text-violet-400"
                              : "text-[var(--accent-sky)]"
                        }`}
                      />
                      {card.power.overall}
                    </div>
                    <span className="mt-0.5 text-[9px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      PWR LVL
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ======================== GLOBAL TIER LIST ======================== */}
      {layout === "tierlist" && (
        <div className="space-y-4">
          {TIERS.map((t) => {
            const members = filteredGlobalList.filter(
              (c) => c.power.tier === t.tier
            );
            if (members.length === 0) return null;

            return (
              <section
                key={t.tier}
                className={`surface-card overflow-hidden rounded-3xl border ${t.borderClass}`}
              >
                <div className="flex flex-col md:flex-row">
                  {/* Tier Block */}
                  <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 md:w-44 md:flex-col md:justify-center md:border-r md:border-b-0 md:text-center">
                    <span
                      className={`inline-flex h-12 w-16 items-center justify-center rounded-2xl font-mono-data text-2xl font-black shadow-sm ${t.badgeClass}`}
                    >
                      {t.tier}
                    </span>
                    <div>
                      <div className="font-mono-data text-xs font-bold tracking-wider text-[var(--text-primary)]">
                        {t.label}
                      </div>
                      <div className="mt-0.5 text-[10px] text-[var(--text-muted)]">
                        {t.desc}
                      </div>
                    </div>
                  </div>

                  {/* Species Tiles */}
                  <div className="grid flex-1 gap-2.5 p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {members.map((card) => (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => openCard(card)}
                        className={`group flex items-center gap-2.5 rounded-2xl border bg-[var(--bg-elevated)] p-2 text-left transition-all hover:border-[var(--border-strong)] ${
                          card.isExtinct
                            ? "border-violet-500/30"
                            : "border-[var(--border-subtle)]"
                        }`}
                      >
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#14131c]">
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
                            <div className="flex h-full w-full items-center justify-center bg-violet-950/50">
                              <Skull className="h-4 w-4 text-violet-300" />
                            </div>
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate text-xs font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-sky)]">
                              {card.name}
                            </span>
                            <span className="font-mono-data shrink-0 text-xs font-extrabold text-[var(--text-primary)]">
                              {card.power.overall}
                            </span>
                          </div>
                          <div className="mt-0.5 flex items-center gap-1.5 text-[10px]">
                            <span className="truncate text-[var(--text-muted)]">
                              {FAMILIES_BY_ID[card.familyId]?.name}
                            </span>
                            {card.isExtinct && (
                              <span className="shrink-0 rounded bg-violet-500/20 px-1 py-0.2 font-bold text-violet-300">
                                EXTINCT
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
