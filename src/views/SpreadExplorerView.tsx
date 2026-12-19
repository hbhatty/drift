import {
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Search,
  X,
} from "lucide-react";
import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { PopCultureStrip } from "../components/PopCultureCast";
import { WorldMap } from "../components/WorldMap";

const AnatomyExplorer = lazy(() =>
  import("../components/AnatomyExplorer").then((m) => ({
    default: m.AnatomyExplorer,
  }))
);
const SpreadTimelineView = lazy(() =>
  import("../components/SpreadTimelineView").then((m) => ({
    default: m.SpreadTimelineView,
  }))
);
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

type SubMode = "species" | "timeline" | "anatomy";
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
  const [familyId, setFamilyId] = useState<string>("otters");
  const [subMode, setSubMode] = useState<SubMode>("species");
  const [pickerOpen, setPickerOpen] = useState<boolean>(false);
  const [pickerDomain, setPickerDomain] = useState<DomainFilter>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [hoveredSpeciesId, setHoveredSpeciesId] = useState<string | null>(null);
  const [biomeFilter, setBiomeFilter] = useState<string>("all");
  const [eraIndex, setEraIndex] = useState<number>(0);

  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pickerOpen) return;
    const onDown = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setPickerOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPickerOpen(false);
    };
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [pickerOpen]);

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
  const fallbackTimeline = getEvolutionTimeline(family.id);
  const spreadTimeline = getSpreadTimeline(family.id);
  const largestId = useMemo(
    () => getLargestSpeciesId(familySpecies),
    [familySpecies]
  );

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
  }, [family.id]);

  const hoveredSpecies = useMemo(
    () => familySpecies.find((s) => s.id === hoveredSpeciesId) ?? null,
    [familySpecies, hoveredSpeciesId]
  );

  // Picker lineages filtered by domain + query
  const filteredLineages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ORDERED_FAMILY_IDS.filter((id) => {
      const f = FAMILIES_BY_ID[id];
      if (!f) return false;
      if (pickerDomain !== "all" && f.domain !== pickerDomain) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.scientificGroup.toLowerCase().includes(q)
      );
    });
  }, [pickerDomain, searchQuery]);

  // Direct species / character search inside picker
  const matchedSpecies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_SPECIES.filter((sp) => {
      const country = COUNTRIES[sp.primaryCountry]?.name.toLowerCase() ?? "";
      const castText = getPopCultureForSpecies(sp.id)
        .map((c) => `${c.character} ${c.work}`.toLowerCase())
        .join(" ");
      return (
        sp.name.toLowerCase().includes(q) ||
        sp.scientificName.toLowerCase().includes(q) ||
        country.includes(q) ||
        castText.includes(q)
      );
    }).slice(0, 6);
  }, [searchQuery]);

  function selectFamily(id: string) {
    setFamilyId(id);
    setPickerOpen(false);
    setSearchQuery("");
  }

  return (
    <div className="space-y-8">
      {/* SINGLE HARMONIOUS TITLE & NAVIGATION ROW (Zero 20-pill stack!) */}
      <section className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--border-subtle)] pb-5">
        <div className="space-y-2.5">
          {/* Interactive Lineage Switcher Title */}
          <div className="relative inline-block" ref={pickerRef}>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setPickerOpen((o) => !o)}
                aria-expanded={pickerOpen}
                aria-label="Switch animal or tree lineage"
                className="group inline-flex items-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-left shadow-xs transition-all hover:border-[var(--accent-primary)]"
              >
                <span className="text-2xl sm:text-3xl">{theme.emoji}</span>
                <span className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  {family.name}
                </span>
                <ChevronDown
                  className={`ml-0.5 h-5 w-5 text-[var(--text-muted)] transition-transform ${
                    pickerOpen ? "rotate-180 text-[var(--accent-primary)]" : ""
                  }`}
                />
              </button>

              {audit && (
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
              )}
            </div>

            {/* Clean Popover Picker for all 20 Lineages + Search */}
            {pickerOpen && (
              <div className="animate-pop absolute top-full left-0 z-40 mt-2.5 w-[min(92vw,540px)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 shadow-2xl">
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search lineage, species, country, or character..."
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] py-2 pr-9 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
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
                </div>

                {/* Domain Filter inside Popover */}
                <div className="mt-3 flex items-center gap-1.5">
                  {(
                    [
                      { id: "all", label: "All (20)" },
                      { id: "animal", label: "Animals (14)" },
                      { id: "tree", label: "Trees (6)" },
                    ] as const
                  ).map((opt) => {
                    const on = pickerDomain === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPickerDomain(opt.id)}
                        style={
                          on
                            ? {
                                backgroundColor: "var(--accent-primary)",
                                color: "var(--accent-primary-text)",
                              }
                            : undefined
                        }
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                          on
                            ? ""
                            : "bg-[var(--bg-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {/* Direct Species Matches when Searching */}
                {matchedSpecies.length > 0 && (
                  <div className="mt-3 border-b border-[var(--border-subtle)] pb-3">
                    <div className="mb-1.5 text-[11px] font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                      Matching species
                    </div>
                    <div className="space-y-1">
                      {matchedSpecies.map((sp) => {
                        const t = getLineageTheme(sp.familyId);
                        return (
                          <button
                            key={sp.id}
                            type="button"
                            onClick={() => {
                              setFamilyId(sp.familyId);
                              setPickerOpen(false);
                              setSearchQuery("");
                              onSelectSpecies(sp);
                            }}
                            className="flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-sm hover:bg-[var(--bg-muted)]"
                          >
                            <span className="font-medium text-[var(--text-primary)]">
                              {t.emoji} {sp.name}
                            </span>
                            <span className="text-xs text-[var(--text-muted)]">
                              {COUNTRIES[sp.primaryCountry]?.flag}{" "}
                              {COUNTRIES[sp.primaryCountry]?.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Clean 2-Column Lineage List */}
                <div className="mt-3 max-h-72 overflow-y-auto pr-1">
                  <div className="grid gap-1 sm:grid-cols-2">
                    {filteredLineages.map((id) => {
                      const f = FAMILIES_BY_ID[id];
                      const t = getLineageTheme(id);
                      const a = getLineageAudit(id);
                      const on = id === family.id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => selectFamily(id)}
                          className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                            on
                              ? "bg-[var(--accent-soft)] font-semibold text-[var(--accent-soft-text)]"
                              : "text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
                          }`}
                        >
                          <span className="flex items-center gap-2 truncate">
                            <span>{t.emoji}</span>
                            <span className="truncate">{f.name}</span>
                          </span>
                          {a?.isComplete && (
                            <span
                              title={a.completenessLabel}
                              className="shrink-0 text-xs font-semibold text-[var(--accent-primary)]"
                            >
                              ✓
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {audit && (
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--text-primary)]">
                Origin: {audit.originRegion}.{" "}
              </span>
              {audit.ancestorSummary}
            </p>
          )}
        </div>

        {/* QUIET UNDERLINE SUB-NAV (3 clean tabs, zero heavy pills) */}
        <div className="flex items-center gap-6 text-sm">
          {(
            [
              { id: "species", label: `Species (${familySpecies.length})` },
              { id: "timeline", label: "Timeline" },
              { id: "anatomy", label: "Anatomy" },
            ] as Array<{ id: SubMode; label: string }>
          ).map((item) => {
            const on = subMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSubMode(item.id)}
                className={`relative pb-2 font-semibold transition-colors ${
                  on
                    ? "text-[var(--accent-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
                {on && (
                  <span
                    className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full"
                    style={{ backgroundColor: "var(--accent-primary)" }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* ==================== VIEW 1: SPECIES (MAP + ALL SPECIES AT ONCE) ==================== */}
      {subMode === "species" && (
        <div className="animate-pop space-y-8">
          {/* Calm Map Canvas */}
          <div className="space-y-2">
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
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs text-[var(--text-muted)]">
                Hover a card to locate it on the map. Click any card or pin for full details.
              </p>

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

                      <h2 className="font-display mt-1 text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                        {sp.name}
                      </h2>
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
      )}

      {/* ==================== VIEW 2: UNIFIED TIMELINE ==================== */}
      {subMode === "timeline" &&
        (spreadTimeline ? (
          <Suspense
            fallback={
              <div className="py-12 text-center text-sm text-[var(--text-muted)]">
                Loading timeline...
              </div>
            }
          >
            <SpreadTimelineView
              timeline={spreadTimeline}
              extinctRelatives={familyExtinct}
              onSelectSpecies={onSelectSpecies}
              onSelectExtinct={onSelectExtinct}
            />
          </Suspense>
        ) : fallbackTimeline ? (
          <section className="animate-pop grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <div className="bubbly-card space-y-5 p-6">
              <div className="flex flex-wrap items-center gap-2">
                {fallbackTimeline.stages.map((st, idx) => {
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
                const st = fallbackTimeline.stages[eraIndex];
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
                      <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                        {st.headline}
                      </h2>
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
            </div>
          </section>
        ) : null)}

      {/* ==================== VIEW 3: ANATOMY ==================== */}
      {subMode === "anatomy" && anatomySpec && (
        <section className="animate-pop">
          <Suspense
            fallback={
              <div className="py-12 text-center text-sm text-[var(--text-muted)]">
                Loading anatomy explorer...
              </div>
            }
          >
            <AnatomyExplorer
              spec={anatomySpec}
              onSelectSpecies={onSelectSpecies}
            />
          </Suspense>
        </section>
      )}
    </div>
  );
}
