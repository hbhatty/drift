import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Search,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { AnatomyExplorer } from "../components/AnatomyExplorer";
import { PopCultureStrip } from "../components/PopCultureCast";
import { WorldMap } from "../components/WorldMap";
import {
  ALL_SPECIES,
  ANATOMY_BY_FAMILY_ID,
  BIOMES,
  CONSERVATION_LABELS,
  COUNTRIES,
  EXTINCT_SPECIES,
  FAMILIES,
  FAMILIES_BY_ID,
  getEvolutionTimeline,
  getLineageAudit,
  getMediaForSpecies,
  getPopCultureForSpecies,
  getSpeciesByFamily,
} from "../data";
import { getLineageTheme } from "../data/lineageThemes";
import type { Domain, ExtinctSpeciesEntry, SpeciesEntry } from "../types";
import { getExtinctMedia } from "../utils/powerRanking";

interface SpreadExplorerViewProps {
  onSelectSpecies: (species: SpeciesEntry) => void;
  onSelectExtinct: (extinct: ExtinctSpeciesEntry) => void;
}

type SubMode = "spread" | "parts" | "past";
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
  const [subMode, setSubMode] = useState<SubMode>("spread");
  const [activeSpeciesId, setActiveSpeciesId] = useState<string>("sea-otter");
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

  const largestId = useMemo(
    () => getLargestSpeciesId(familySpecies),
    [familySpecies]
  );

  // Keep active species valid when switching families
  useEffect(() => {
    if (!familySpecies.some((s) => s.id === activeSpeciesId)) {
      setActiveSpeciesId(familySpecies[0]?.id ?? "");
    }
    setEraIndex(0);
  }, [familySpecies, activeSpeciesId]);

  const activeSpecies =
    familySpecies.find((s) => s.id === activeSpeciesId) ?? familySpecies[0];
  const activeMedia = activeSpecies
    ? getMediaForSpecies(activeSpecies.id)
    : null;
  const activeCountry = activeSpecies
    ? COUNTRIES[activeSpecies.primaryCountry]
    : null;
  const activeBiome = activeSpecies ? BIOMES[activeSpecies.biome] : null;
  const activeConservation = activeSpecies
    ? CONSERVATION_LABELS[activeSpecies.conservationStatus]
    : null;

  // Quick search results across all species, countries & famous characters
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

  const currentSpeciesIdx = familySpecies.findIndex(
    (s) => s.id === activeSpecies?.id
  );

  function stepSpecies(delta: number) {
    if (familySpecies.length === 0) return;
    const next =
      (currentSpeciesIdx + delta + familySpecies.length) % familySpecies.length;
    setActiveSpeciesId(familySpecies[next].id);
  }

  function jumpToSearchResult(sp: SpeciesEntry) {
    setDomainFilter("all");
    setFamilyId(sp.familyId);
    setActiveSpeciesId(sp.id);
    setSubMode("spread");
    setSearchQuery("");
  }

  return (
    <div className="space-y-5">
      {/* 1. Clean Lineage Selector & Search Bar */}
      <section className="bubbly-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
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
                  className={`rounded-xl border px-3 py-1 text-xs font-extrabold transition-colors ${
                    on
                      ? "border-[var(--border-strong)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Search any species, country, or character */}
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search species, country, or anime..."
              aria-label="Search species, country, or character"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] py-1.5 pr-8 pl-8 text-xs font-bold text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            {searchResults.length > 0 && (
              <div className="absolute right-0 left-0 z-30 mt-1.5 overflow-hidden rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-xl">
                {searchResults.map((sp) => {
                  const famTheme = getLineageTheme(sp.familyId);
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => jumpToSearchResult(sp)}
                      className="flex w-full items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-3 py-2 text-left text-xs last:border-b-0 hover:bg-[var(--bg-muted)]"
                    >
                      <span className="font-extrabold text-[var(--text-primary)]">
                        {famTheme.emoji} {sp.name}
                      </span>
                      <span className="text-[11px] font-semibold text-[var(--text-muted)]">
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

        {/* Clean Bubbly Family Pills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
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
                className={`flex items-center gap-1.5 rounded-xl border-2 px-2.5 py-1 text-xs font-extrabold transition-all ${
                  active
                    ? "border-[var(--border-strong)] shadow-[0_2px_0_var(--shadow-strong)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span>{t.emoji}</span>
                <span>{t.shortName}</span>
                {a?.isComplete && (
                  <span
                    title="100% of real living species included"
                    className={`text-[10px] ${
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

      {/* 2. Calm Lineage Origin & Audit Bar + 3-Pill Focus Switcher */}
      <section className="bubbly-card p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display flex items-center gap-2 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                <span>{theme.emoji}</span>
                <span>{family.name}</span>
              </h1>
              <span className="font-mono-data text-xs font-semibold text-[var(--text-muted)]">
                {family.scientificGroup}
              </span>
              {audit && (
                <a
                  href={audit.taxonomySourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  title={audit.taxonomyNote}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold transition-opacity hover:opacity-85 ${
                    audit.isComplete
                      ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-soft-text)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-muted)] text-[var(--text-secondary)]"
                  }`}
                >
                  {audit.isComplete && <CheckCircle2 className="h-3 w-3" />}
                  <span>{audit.completenessLabel}</span>
                  <ExternalLink className="h-2.5 w-2.5 opacity-70" />
                </a>
              )}
            </div>

            {audit && (
              <p className="text-sm leading-relaxed font-semibold text-[var(--text-secondary)]">
                <span className="mr-1.5 inline-block rounded-md bg-[var(--accent-warm-soft)] px-1.5 py-0.5 text-[11px] font-extrabold text-[var(--accent-warm-text)]">
                  🦴 Origin: {audit.originRegion}
                </span>
                {audit.ancestorSummary}
              </p>
            )}
          </div>

          {/* Progressive Disclosure Sub-Mode Pills */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-1">
            {(
              [
                { id: "spread", label: "World Spread", emoji: "🗺️" },
                { id: "parts", label: "Inspect Parts", emoji: "🔍" },
                { id: "past", label: "Past & Extinct", emoji: "🕰️" },
              ] as const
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
                  className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition-all ${
                    on
                      ? "border border-[var(--border-strong)] shadow-[0_2px_0_var(--shadow-strong)]"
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
      </section>

      {/* ==================== MODE 1: WORLD SPREAD (HERO) ==================== */}
      {subMode === "spread" && activeSpecies && activeMedia && (
        <section className="animate-pop grid items-start gap-5 lg:grid-cols-[1.35fr_1fr]">
          {/* LEFT: Origin -> Spread World Map + Species Stepper */}
          <div className="space-y-3">
            <WorldMap
              mode="family"
              species={familySpecies}
              activeSpeciesId={activeSpecies.id}
              originCoords={audit?.originCoords ?? null}
              originLabel={audit?.originRegion.split(" (")[0] ?? null}
              highlightedCountries={activeSpecies.nativeCountries}
              onSelectSpecies={(sp) => setActiveSpeciesId(sp.id)}
            />

            {/* Calm Species Chip Strip + Prev/Next */}
            <div className="bubbly-card p-3.5">
              <div className="flex items-center justify-between gap-2 pb-2.5">
                <span className="text-xs font-extrabold text-[var(--text-secondary)]">
                  Tap any {family.name.toLowerCase()} species ({currentSpeciesIdx + 1} /{" "}
                  {familySpecies.length}):
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepSpecies(-1)}
                    aria-label="Previous species"
                    className="btn-push flex items-center gap-1 rounded-xl bg-[var(--bg-muted)] px-2.5 py-1 text-xs font-extrabold text-[var(--text-primary)]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSpecies(1)}
                    aria-label="Next species"
                    style={{
                      backgroundColor: "var(--accent-primary)",
                      color: "var(--accent-primary-text)",
                    }}
                    className="btn-push flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-extrabold"
                  >
                    Next <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {familySpecies.map((sp) => {
                  const isSel = sp.id === activeSpecies.id;
                  const c = COUNTRIES[sp.primaryCountry];
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => setActiveSpeciesId(sp.id)}
                      style={
                        isSel
                          ? {
                              backgroundColor: "var(--accent-primary)",
                              color: "var(--accent-primary-text)",
                            }
                          : undefined
                      }
                      className={`flex items-center gap-1 rounded-xl border px-2.5 py-1 text-xs font-bold transition-all ${
                        isSel
                          ? "border-[var(--border-strong)] shadow-[0_2px_0_var(--shadow-strong)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-muted)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span>{c?.flag}</span>
                      <span>{sp.name}</span>
                      {sp.id === largestId && <span title="Largest living species in this lineage">👑</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Clean, Breathable Selected Species Card */}
          <article className="bubbly-card overflow-hidden">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-muted)]">
              <img
                src={activeMedia.imagePath}
                alt={activeSpecies.name}
                className="h-full w-full object-cover"
                style={
                  activeSpecies.imageObjectPosition || activeMedia.objectPosition
                    ? {
                        objectPosition:
                          activeSpecies.imageObjectPosition ||
                          activeMedia.objectPosition,
                      }
                    : undefined
                }
              />

              {/* Country badge */}
              <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 px-2.5 py-1 text-xs font-extrabold text-[var(--text-primary)] backdrop-blur">
                <span>{activeCountry?.flag}</span>
                <span>{activeCountry?.name}</span>
              </div>

              {/* Quiet Largest Living OR Subspecies Badge */}
              {activeSpecies.taxonomicRank === "subspecies" ? (
                <div className="absolute top-3 right-3 rounded-full border border-[var(--border-strong)] bg-[var(--accent-warm-soft)] px-2.5 py-1 text-[11px] font-extrabold text-[var(--accent-warm-text)]">
                  Subspecies
                </div>
              ) : activeSpecies.id === largestId ? (
                <div className="absolute top-3 right-3 rounded-full border border-[var(--border-strong)] bg-[var(--accent-warm-soft)] px-2.5 py-1 text-[11px] font-extrabold text-[var(--accent-warm-text)]">
                  👑 Largest Living
                </div>
              ) : null}
            </div>

            <div className="space-y-4 p-5">
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {activeBiome && (
                    <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--accent-soft-text)]">
                      {activeBiome.label}
                    </span>
                  )}
                  {activeConservation && (
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--text-secondary)]">
                      IUCN: {activeConservation.label}
                    </span>
                  )}
                  <span className="font-mono-data text-[11px] font-bold text-[var(--text-muted)]">
                    {activeSpecies.domain === "tree"
                      ? `Up to ${activeSpecies.treeVisuals?.maxHeightMeters} m`
                      : `${activeSpecies.animalVisuals?.weightKg} kg · ${activeSpecies.animalVisuals?.bodyLengthCm} cm`}
                  </span>
                </div>

                <h2 className="font-display mt-2 text-2xl font-bold text-[var(--text-primary)]">
                  {activeSpecies.name}
                </h2>
                <p className="text-xs italic text-[var(--text-muted)]">
                  {activeSpecies.scientificName}
                  {activeSpecies.parentSpeciesNote
                    ? ` · ${activeSpecies.parentSpeciesNote}`
                    : ""}
                </p>
              </div>

              {/* Why This Environment Shaped It */}
              <div>
                <div className="text-[11px] font-extrabold tracking-wide text-[var(--text-muted)] uppercase">
                  Why this environment changed it
                </div>
                <p className="mt-1 text-sm leading-relaxed font-semibold text-[var(--text-primary)]">
                  {activeSpecies.whyItDiverged}
                </p>
              </div>

              {/* Visual Changes */}
              <div className="flex flex-wrap gap-1.5">
                {activeSpecies.visualClues.map((clue) => (
                  <span
                    key={clue}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    • {clue}
                  </span>
                ))}
              </div>

              {/* Famous Characters (if any) */}
              <PopCultureStrip speciesId={activeSpecies.id} maxItems={3} />

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3.5">
                <button
                  type="button"
                  onClick={() => setSubMode("parts")}
                  className="text-xs font-extrabold text-[var(--accent-primary)] hover:underline"
                >
                  🔍 Compare body parts →
                </button>
                <button
                  type="button"
                  onClick={() => onSelectSpecies(activeSpecies)}
                  style={{
                    backgroundColor: "var(--accent-primary)",
                    color: "var(--accent-primary-text)",
                  }}
                  className="btn-push rounded-xl px-3.5 py-1.5 text-xs font-extrabold"
                >
                  Full Details &amp; Sources →
                </button>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* ==================== MODE 2: INSPECT PARTS ==================== */}
      {subMode === "parts" && anatomySpec && (
        <section className="animate-pop">
          <AnatomyExplorer
            spec={anatomySpec}
            onSelectSpecies={onSelectSpecies}
          />
        </section>
      )}

      {/* ==================== MODE 3: CALM PAST & EXTINCT ==================== */}
      {subMode === "past" && timeline && (
        <section className="animate-pop grid gap-5 lg:grid-cols-[1.3fr_1fr]">
          {/* Left: Calm 4-Era Stepper (1 era at a time — zero clutter) */}
          <div className="bubbly-card space-y-4 p-5">
            <div className="flex flex-wrap items-center gap-1.5">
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
                    className={`rounded-xl border px-3 py-1.5 text-xs font-extrabold transition-all ${
                      on
                        ? "border-[var(--border-strong)] shadow-[0_2px_0_var(--shadow-strong)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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
                <div className="space-y-3.5 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-data text-[11px] font-bold text-[var(--accent-soft-text)]">
                      {st.timeBadge}
                    </span>
                    <span className="rounded-full bg-[var(--bg-muted)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--text-secondary)]">
                      {st.sizeOrFormBadge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                      {st.headline}
                    </h3>
                    <div className="text-xs font-bold text-[var(--text-muted)]">
                      {st.subjectName}
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed font-semibold text-[var(--text-primary)]">
                    {st.whatItLookedLike}
                  </p>
                  <p className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-3.5 text-sm leading-relaxed font-semibold text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">
                      Why it changed:{" "}
                    </strong>
                    {st.whyItChanged}
                  </p>

                  {st.highlightCallout && (
                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--accent-warm-soft)] p-3 text-xs font-bold text-[var(--accent-warm-text)]">
                      <strong>💡 {st.highlightCallout.label}: </strong>
                      {st.highlightCallout.text}
                    </div>
                  )}
                </div>
              );
            })()}
          </div>

          {/* Right: Prehistoric & Recently Extinct Cousins */}
          <div className="bubbly-card space-y-3 p-5">
            <div>
              <div className="text-[11px] font-extrabold tracking-wide text-[var(--text-muted)] uppercase">
                Prehistoric &amp; Extinct Cousins
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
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
                      className="group flex w-full items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-3 text-left transition-colors hover:border-[var(--accent-primary)]"
                    >
                      <div className="h-18 w-20 shrink-0 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)]">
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
                        <div className="font-mono-data text-[10px] font-bold text-[var(--accent-primary)] uppercase">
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
              </div>
            )}

            {audit && (
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-3 text-xs text-[var(--text-secondary)]">
                <div className="font-extrabold text-[var(--text-primary)]">
                  🔎 Taxonomy Audit Note
                </div>
                <p className="mt-1 leading-relaxed">{audit.taxonomyNote}</p>
                <a
                  href={audit.taxonomySourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1 font-extrabold text-[var(--accent-primary)] hover:underline"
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
