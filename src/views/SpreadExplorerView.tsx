import {
  CheckCircle2,
  ExternalLink,
  Search,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { AnatomyExplorer } from "../components/AnatomyExplorer";
import { PopCultureStrip } from "../components/PopCultureCast";
import { SpreadTimelineView } from "../components/SpreadTimelineView";
import { WorldMap } from "../components/WorldMap";
import {
  ALL_SPECIES,
  ANATOMY_BY_FAMILY_ID,
  BIOMES,
  COUNTRIES,
  EXTINCT_SPECIES,
  FAMILIES,
  FAMILIES_BY_ID,
  getEvolutionTimeline,
  getLineageAudit,
  getMediaForSpecies,
  getPopCultureForSpecies,
  getSpeciesByFamily,
  getSpreadTimeline,
} from "../data";
import { getLineageTheme } from "../data/lineageThemes";
import type { Domain, ExtinctSpeciesEntry, SpeciesEntry } from "../types";
import { getExtinctMedia } from "../utils/powerRanking";

interface SpreadExplorerViewProps {
  onSelectSpecies: (species: SpeciesEntry) => void;
  onSelectExtinct: (extinct: ExtinctSpeciesEntry) => void;
}

type SubMode = "all" | "timeline" | "parts" | "past";
type DomainFilter = "all" | Domain;

const ORDERED_FAMILY_IDS = [
  "otters",
  "bears",
  "elephants",
  "baobabs",
  "penguins",
  "foxes",
  "wolves",
  "cats",
  "crocodilians",
  "sharks",
  "eagles",
  "snakes",
  "primates",
  "deer",
  "owls",
  "maples",
  "oaks",
  "pines",
  "eucalyptus",
  "cherries",
];

function getLargestSpeciesId(list: SpeciesEntry[]): string | null {
  if (list.length === 0) return null;
  let best = list[0];
  let bestScore =
    best.domain === "tree"
      ? best.treeVisuals?.maxHeightMeters ?? 0
      : best.animalVisuals?.weightKg ?? 0;

  for (const sp of list.slice(1)) {
    const score =
      sp.domain === "tree"
        ? sp.treeVisuals?.maxHeightMeters ?? 0
        : sp.animalVisuals?.weightKg ?? 0;
    if (score > bestScore) {
      best = sp;
      bestScore = score;
    }
  }
  return best.id;
}

export function SpreadExplorerView({
  onSelectSpecies,
  onSelectExtinct,
}: SpreadExplorerViewProps) {
  const [domainFilter, setDomainFilter] = useState<DomainFilter>("all");
  const [familyId, setFamilyId] = useState<string>("otters");
  const [subMode, setSubMode] = useState<SubMode>("all");
  const [hoveredSpeciesId, setHoveredSpeciesId] = useState<string | null>(null);
  const [biomeFilter, setBiomeFilter] = useState<string>("all");
  const [eraIndex, setEraIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const visibleFamilyIds = useMemo(() => {
    return ORDERED_FAMILY_IDS.filter((id) => {
      const f = FAMILIES_BY_ID[id];
      if (!f) return false;
      if (domainFilter === "all") return true;
      return f.domain === domainFilter;
    });
  }, [domainFilter]);

  const family = FAMILIES_BY_ID[familyId] ?? FAMILIES[0];
  const theme = getLineageTheme(family.id);
  const audit = getLineageAudit(family.id);
  const familySpecies = useMemo(
    () => getSpeciesByFamily(family.id),
    [family.id]
  );
  const familyExtinct = useMemo(
    () => EXTINCT_SPECIES.filter((e) => e.familyId === family.id),
    [family.id]
  );
  const anatomySpec = ANATOMY_BY_FAMILY_ID[family.id];
  const timeline = getEvolutionTimeline(family.id);
  const spreadTimeline = getSpreadTimeline(family.id);
  const largestId = useMemo(
    () => getLargestSpeciesId(familySpecies),
    [familySpecies]
  );

  // Distinct biomes present in this lineage for clean filtering
  const availableBiomes = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const sp of familySpecies) {
      if (!seen.has(sp.biome)) {
        seen.add(sp.biome);
        list.push(sp.biome);
      }
    }
    return list;
  }, [familySpecies]);

  const filteredFamilySpecies = useMemo(() => {
    if (biomeFilter === "all") return familySpecies;
    return familySpecies.filter((s) => s.biome === biomeFilter);
  }, [familySpecies, biomeFilter]);

  useEffect(() => {
    setBiomeFilter("all");
    setHoveredSpeciesId(null);
    setEraIndex(0);
    if (!getSpreadTimeline(family.id)) {
      setSubMode((prev) => (prev === "timeline" ? "all" : prev));
    }
  }, [family.id]);

  const hoveredSpecies = useMemo(
    () => familySpecies.find((s) => s.id === hoveredSpeciesId) ?? null,
    [familySpecies, hoveredSpeciesId]
  );

  // Quick global search across species, countries, and characters
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_SPECIES.filter((sp) => {
      const country = COUNTRIES[sp.primaryCountry]?.name.toLowerCase() ?? "";
      const fam = FAMILIES_BY_ID[sp.familyId]?.name.toLowerCase() ?? "";
      const castText = getPopCultureForSpecies(sp.id)
        .map((c) => `${c.character} ${c.work}`.toLowerCase())
        .join(" ");
      return (
        sp.name.toLowerCase().includes(q) ||
        sp.scientificName.toLowerCase().includes(q) ||
        country.includes(q) ||
        fam.includes(q) ||
        castText.includes(q)
      );
    }).slice(0, 8);
  }, [searchQuery]);

  function jumpToSearchResult(sp: SpeciesEntry) {
    setDomainFilter("all");
    setFamilyId(sp.familyId);
    setSubMode("all");
    setSearchQuery("");
    onSelectSpecies(sp);
  }

  return (
    <div className="space-y-8">
      {/* 1. Open, Breathable Lineage Selector */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: "All (20)" },
                { id: "animal", label: "🐾 Animals (14)" },
                { id: "tree", label: "🌳 Trees (6)" },
              ] as const
            ).map((opt) => {
              const on = domainFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setDomainFilter(opt.id);
                    const nextList = ORDERED_FAMILY_IDS.filter((id) =>
                      opt.id === "all"
                        ? true
                        : FAMILIES_BY_ID[id]?.domain === opt.id
                    );
                    if (!nextList.includes(familyId) && nextList[0]) {
                      setFamilyId(nextList[0]);
                    }
                  }}
                  style={
                    on
                      ? {
                          backgroundColor: "var(--accent-primary)",
                          color: "var(--accent-primary-text)",
                        }
                      : undefined
                  }
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    on
                      ? ""
                      : "bg-[var(--bg-surface)] text-[var(--text-secondary)] ring-1 ring-[var(--border-subtle)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Clean Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search species, country, or character..."
              aria-label="Search species, country, or character"
              className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2 pr-9 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            {searchResults.length > 0 && (
              <div className="absolute right-0 left-0 z-30 mt-2 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xl">
                {searchResults.map((sp) => {
                  const famTheme = getLineageTheme(sp.familyId);
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => jumpToSearchResult(sp)}
                      className="flex w-full items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-4 py-2.5 text-left text-sm last:border-b-0 hover:bg-[var(--bg-muted)]"
                    >
                      <span className="font-medium text-[var(--text-primary)]">
                        {famTheme.emoji} {sp.name}
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">
                        {COUNTRIES[sp.primaryCountry]?.flag}{" "}
                        {COUNTRIES[sp.primaryCountry]?.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Clean Family Pills */}
        <div className="flex flex-wrap gap-2">
          {visibleFamilyIds.map((id) => {
            const t = getLineageTheme(id);
            const a = getLineageAudit(id);
            const active = id === family.id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setFamilyId(id)}
                style={
                  active
                    ? {
                        backgroundColor: "var(--accent-primary)",
                        color: "var(--accent-primary-text)",
                      }
                    : undefined
                }
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                  active
                    ? "shadow-xs"
                    : "bg-[var(--bg-surface)] text-[var(--text-secondary)] ring-1 ring-[var(--border-subtle)] hover:ring-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span>{t.emoji}</span>
                <span>{t.shortName}</span>
                {a?.isComplete && (
                  <span
                    title="All living species included"
                    className={`text-xs ${
                      active ? "opacity-90" : "text-[var(--accent-primary)]"
                    }`}
                  >
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Open Lineage Header (+ Compact Spread Map on All Species mode) */}
      <section
        className={`grid items-center gap-6 border-b border-[var(--border-subtle)] pb-7 ${
          subMode === "timeline" ? "" : "lg:grid-cols-[1fr_1.15fr]"
        }`}
      >
        <div className="space-y-4">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display flex items-center gap-2.5 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
                <span>{theme.emoji}</span>
                <span>{family.name}</span>
              </h1>
              <span className="text-sm text-[var(--text-muted)]">
                {family.scientificGroup}
              </span>
            </div>

            {audit && (
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={audit.taxonomySourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  title={audit.taxonomyNote}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-opacity hover:opacity-80 ${
                    audit.isComplete
                      ? "bg-[var(--accent-soft)] text-[var(--accent-soft-text)]"
                      : "bg-[var(--bg-muted)] text-[var(--text-secondary)]"
                  }`}
                >
                  {audit.isComplete && <CheckCircle2 className="h-3.5 w-3.5" />}
                  <span>{audit.completenessLabel}</span>
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </a>
              </div>
            )}

            {audit && (
              <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                <span className="font-semibold text-[var(--text-primary)]">
                  Origin: {audit.originRegion}.{" "}
                </span>
                {audit.ancestorSummary}
              </p>
            )}
          </div>

          {/* Clean Mode Switch */}
          <div className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[var(--bg-muted)] p-1 ring-1 ring-[var(--border-subtle)]">
            {(
              [
                { id: "all", label: `All Species (${familySpecies.length})`, emoji: "🗺️" },
                ...(spreadTimeline
                  ? [{ id: "timeline" as const, label: "Spread Timeline", emoji: "⏳" }]
                  : []),
                { id: "parts", label: "Body Parts", emoji: "🔍" },
                { id: "past", label: "Past & Extinct", emoji: "🕰️" },
              ] as Array<{ id: SubMode; label: string; emoji: string }>
            ).map((tab) => {
              const on = subMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSubMode(tab.id)}
                  style={
                    on
                      ? {
                          backgroundColor: "var(--accent-primary)",
                          color: "var(--accent-primary-text)",
                        }
                      : undefined
                  }
                  className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    on
                      ? "shadow-xs"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{tab.emoji}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Origin -> Spread World Map (shown when not in full Spread Timeline view) */}
        {subMode !== "timeline" && (
          <div className="space-y-1.5">
            <WorldMap
              mode="family"
              compact
              species={filteredFamilySpecies}
              activeSpeciesId={hoveredSpeciesId}
              originCoords={audit?.originCoords ?? null}
              originLabel={audit?.originRegion.split(" (")[0] ?? null}
              highlightedCountries={hoveredSpecies?.nativeCountries}
              onSelectSpecies={(sp) => onSelectSpecies(sp)}
            />
            <p className="text-right text-[11px] text-[var(--text-muted)]">
              Hover any species card to highlight its homeland, or click any card or map pin.
            </p>
          </div>
        )}
      </section>

      {/* ==================== MODE: INTERACTIVE SPREAD TIMELINE ==================== */}
      {subMode === "timeline" && spreadTimeline && (
        <SpreadTimelineView
          timeline={spreadTimeline}
          onSelectSpecies={onSelectSpecies}
        />
      )}

      {/* ==================== MODE 1: ALL SPECIES GRID AT ONCE ==================== */}
      {subMode === "all" && (
        <div className="animate-pop space-y-5">
          {/* All Species Grid Header + Environment Filter */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                All {family.name} ({filteredFamilySpecies.length})
              </h2>

              {availableBiomes.length > 1 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setBiomeFilter("all")}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      biomeFilter === "all"
                        ? "bg-[var(--text-primary)] text-[var(--bg-page)]"
                        : "bg-[var(--bg-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    All habitats
                  </button>
                  {availableBiomes.map((bId) => {
                    const b = BIOMES[bId as keyof typeof BIOMES];
                    if (!b) return null;
                    const on = biomeFilter === bId;
                    return (
                      <button
                        key={bId}
                        type="button"
                        onClick={() => setBiomeFilter(bId)}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                          on
                            ? "bg-[var(--text-primary)] text-[var(--bg-page)]"
                            : "bg-[var(--bg-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {b.shortLabel}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Spacious 3-Column Visual Grid of ALL Species in This Lineage */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredFamilySpecies.map((sp) => {
                const media = getMediaForSpecies(sp.id);
                const country = COUNTRIES[sp.primaryCountry];
                const biome = BIOMES[sp.biome];
                const isLargest = sp.id === largestId;
                const cast = getPopCultureForSpecies(sp.id);

                return (
                  <article
                    key={sp.id}
                    onClick={() => onSelectSpecies(sp)}
                    onMouseEnter={() => setHoveredSpeciesId(sp.id)}
                    onMouseLeave={() => setHoveredSpeciesId(null)}
                    className="bubbly-card group flex cursor-pointer flex-col overflow-hidden transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
                  >
                    {/* Clean Photo */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-muted)]">
                      <img
                        src={media.imagePath}
                        alt={sp.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        style={
                          sp.imageObjectPosition || media.objectPosition
                            ? {
                                objectPosition:
                                  sp.imageObjectPosition || media.objectPosition,
                              }
                            : undefined
                        }
                      />

                      <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-[var(--bg-surface)]/92 px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] shadow-xs backdrop-blur-sm">
                        <span>{country?.flag}</span>
                        <span>{country?.name}</span>
                      </div>

                      {sp.taxonomicRank === "subspecies" ? (
                        <div className="absolute top-3 right-3 rounded-full bg-[var(--accent-warm-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-warm-text)]">
                          Subspecies
                        </div>
                      ) : isLargest ? (
                        <div className="absolute top-3 right-3 rounded-full bg-[var(--accent-warm-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-warm-text)]">
                          👑 Largest
                        </div>
                      ) : null}
                    </div>

                    {/* Generous Whitespace Card Body */}
                    <div className="flex flex-1 flex-col gap-3 p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                          <span className="font-medium text-[var(--accent-primary)]">
                            {biome?.label}
                          </span>
                          <span className="font-mono-data">
                            {sp.domain === "tree"
                              ? `${sp.treeVisuals?.maxHeightMeters} m`
                              : `${sp.animalVisuals?.weightKg} kg`}
                          </span>
                        </div>

                        <h3 className="font-display mt-1 text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                          {sp.name}
                        </h3>
                        <p className="text-xs italic text-[var(--text-muted)]">
                          {sp.scientificName}
                        </p>
                      </div>

                      <p className="line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {sp.whyItDiverged}
                      </p>

                      {cast.length > 0 && (
                        <div className="mt-auto pt-1">
                          <PopCultureStrip speciesId={sp.id} maxItems={1} />
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODE 2: BODY PARTS ==================== */}
      {subMode === "parts" && anatomySpec && (
        <section className="animate-pop">
          <AnatomyExplorer
            spec={anatomySpec}
            onSelectSpecies={onSelectSpecies}
          />
        </section>
      )}

      {/* ==================== MODE 3: PAST & EXTINCT ==================== */}
      {subMode === "past" && timeline && (
        <section className="animate-pop grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="bubbly-card space-y-5 p-6">
            <div className="flex flex-wrap items-center gap-2">
              {timeline.stages.map((st, idx) => {
                const on = idx === eraIndex;
                return (
                  <button
                    key={st.key}
                    type="button"
                    onClick={() => setEraIndex(idx)}
                    style={
                      on
                        ? {
                            backgroundColor: "var(--accent-primary)",
                            color: "var(--accent-primary-text)",
                          }
                        : undefined
                    }
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      on
                        ? ""
                        : "bg-[var(--bg-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {st.emoji} {st.label}
                  </button>
                );
              })}
            </div>

            {(() => {
              const st = timeline.stages[eraIndex];
              return (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono-data font-medium text-[var(--accent-soft-text)]">
                      {st.timeBadge}
                    </span>
                    <span className="text-[var(--text-muted)]">
                      {st.sizeOrFormBadge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                      {st.headline}
                    </h3>
                    <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                      {st.subjectName}
                    </p>
                  </div>

                  <p className="text-[15px] leading-7 text-[var(--text-primary)]">
                    {st.whatItLookedLike}
                  </p>
                  <p className="rounded-2xl bg-[var(--bg-muted)] p-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    <span className="font-semibold text-[var(--text-primary)]">
                      Why it changed:{" "}
                    </span>
                    {st.whyItChanged}
                  </p>

                  {st.highlightCallout && (
                    <div className="rounded-2xl bg-[var(--accent-warm-soft)] p-4 text-sm text-[var(--accent-warm-text)]">
                      <span className="font-semibold">
                        {st.highlightCallout.label}:{" "}
                      </span>
                      {st.highlightCallout.text}
                    </div>
                  )}
                </div>
              );
            })()}
          </div>

          <div className="bubbly-card space-y-4 p-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                Prehistoric &amp; Extinct Cousins
              </p>
              <h3 className="font-display mt-1 text-xl font-bold text-[var(--text-primary)]">
                Lost {family.name} Relatives
              </h3>
            </div>

            {familyExtinct.length === 0 ? (
              <p className="text-sm text-[var(--text-muted)]">
                No extinct relatives recorded for this lineage yet.
              </p>
            ) : (
              <div className="space-y-3">
                {familyExtinct.map((ext) => {
                  const extMedia = getExtinctMedia(ext.id);
                  return (
                    <button
                      key={ext.id}
                      type="button"
                      onClick={() => onSelectExtinct(ext)}
                      className="group flex w-full items-center gap-3.5 rounded-2xl bg-[var(--bg-muted)] p-3 text-left transition-colors hover:ring-1 hover:ring-[var(--accent-primary)]"
                    >
                      <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-[var(--bg-surface)]">
                        {extMedia ? (
                          <img
                            src={extMedia.imagePath}
                            alt={ext.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-2xl">
                            🦴
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-mono-data text-[11px] font-medium text-[var(--accent-primary)]">
                          {ext.eraLabel}
                        </div>
                        <div className="font-display truncate text-base font-bold text-[var(--text-primary)]">
                          {ext.name}
                        </div>
                        <div className="truncate text-xs text-[var(--text-muted)]">
                          {ext.sizeHeadline}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {audit && (
              <div className="border-t border-[var(--border-subtle)] pt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                <div className="font-semibold text-[var(--text-primary)]">
                  Taxonomy Audit Note
                </div>
                <p className="mt-1">{audit.taxonomyNote}</p>
                <a
                  href={audit.taxonomySourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  Verify on {audit.taxonomySourceLabel}{" "}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
