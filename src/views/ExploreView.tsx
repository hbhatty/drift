import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { SpeciesCard } from "../components/SpeciesCard";
import { WorldMap } from "../components/WorldMap";
import {
  ALL_SPECIES,
  BIOMES,
  COUNTRIES,
  FAMILIES,
  FAMILIES_BY_ID,
  getPopCultureForSpecies,
} from "../data";
import { getLineageTheme } from "../data/lineageThemes";
import type { Biome, Domain, SpeciesEntry } from "../types";

interface ExploreViewProps {
  comparedIds: string[];
  discoveredIds: string[];
  onSelectSpecies: (species: SpeciesEntry) => void;
  onToggleCompare: (speciesId: string) => void;
  onCompareBatch: (speciesIds: string[]) => void;
  onOpenParts: (familyId: string) => void;
  onOpenRankings: (familyId?: string) => void;
  onJumpToPlay: () => void;
}

type SortKey = "default" | "north-south" | "size-desc" | "age-desc";

export function ExploreView({
  comparedIds,
  discoveredIds,
  onSelectSpecies,
  onToggleCompare,
  onCompareBatch,
  onOpenParts,
  onOpenRankings,
}: ExploreViewProps) {
  const [domainFilter, setDomainFilter] = useState<"all" | Domain>("all");
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>("all");
  const [biomeFilter, setBiomeFilter] = useState<"all" | Biome>("all");
  const [famousOnly, setFamousOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortKey>("default");
  const [query, setQuery] = useState("");

  const discoveredSet = useMemo(() => new Set(discoveredIds), [discoveredIds]);

  const visibleFamilies = useMemo(() => {
    if (domainFilter === "all") return FAMILIES;
    return FAMILIES.filter((f) => f.domain === domainFilter);
  }, [domainFilter]);

  const filteredSpecies = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ALL_SPECIES.filter((s) => {
      if (domainFilter !== "all" && s.domain !== domainFilter) return false;
      if (selectedFamilyId !== "all" && s.familyId !== selectedFamilyId) return false;
      if (biomeFilter !== "all" && s.biome !== biomeFilter) return false;
      const cast = getPopCultureForSpecies(s.id);
      if (famousOnly && cast.length === 0) return false;
      if (!q) return true;
      const countryNames = s.nativeCountries
        .map((iso) => COUNTRIES[iso]?.name.toLowerCase() ?? "")
        .join(" ");
      const familyName = FAMILIES_BY_ID[s.familyId]?.name.toLowerCase() ?? "";
      const castText = cast
        .map((c) => `${c.character} ${c.work} ${c.medium}`.toLowerCase())
        .join(" ");
      return (
        s.name.toLowerCase().includes(q) ||
        s.scientificName.toLowerCase().includes(q) ||
        s.variationTagline.toLowerCase().includes(q) ||
        countryNames.includes(q) ||
        familyName.includes(q) ||
        castText.includes(q) ||
        BIOMES[s.biome].label.toLowerCase().includes(q)
      );
    });

    if (sortBy === "north-south") {
      return [...list].sort((a, b) => b.coordinates[1] - a.coordinates[1]);
    }
    if (sortBy === "size-desc") {
      return [...list].sort((a, b) => {
        const aVal = a.treeVisuals
          ? a.treeVisuals.maxHeightMeters * 100
          : a.animalVisuals?.bodyLengthCm ?? 0;
        const bVal = b.treeVisuals
          ? b.treeVisuals.maxHeightMeters * 100
          : b.animalVisuals?.bodyLengthCm ?? 0;
        return bVal - aVal;
      });
    }
    if (sortBy === "age-desc") {
      return [...list].sort((a, b) => {
        const aVal = a.treeVisuals?.maxAgeYears ?? a.animalVisuals?.lifespanYears ?? 0;
        const bVal = b.treeVisuals?.maxAgeYears ?? b.animalVisuals?.lifespanYears ?? 0;
        return bVal - aVal;
      });
    }
    return list;
  }, [domainFilter, selectedFamilyId, biomeFilter, famousOnly, sortBy, query]);

  const activeFamily =
    selectedFamilyId !== "all" ? FAMILIES_BY_ID[selectedFamilyId] : null;

  function handleDomainChange(next: "all" | Domain) {
    setDomainFilter(next);
    if (
      next !== "all" &&
      selectedFamilyId !== "all" &&
      FAMILIES_BY_ID[selectedFamilyId]?.domain !== next
    ) {
      setSelectedFamilyId("all");
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            🦁 All {ALL_SPECIES.length} Living Species &amp; Trees
          </h1>
          <p className="mt-1 max-w-xl text-sm font-semibold text-[var(--text-secondary)]">
            {ALL_SPECIES.length} present-day animal species and tree variations across {Object.keys(COUNTRIES).length} countries.
          </p>
        </div>

        {/* Quiet Filter Controls */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search species, anime, movie..."
              aria-label="Search species, country, or trait"
              className="w-48 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-1.5 pr-7 pl-8 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none sm:w-56"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <select
            value={biomeFilter}
            onChange={(e) => setBiomeFilter(e.target.value as "all" | Biome)}
            aria-label="Filter by biome"
            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
          >
            <option value="all">All biomes</option>
            {Object.values(BIOMES).map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            aria-label="Sort species"
            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
          >
            <option value="default">Sort: Lineage</option>
            <option value="north-south">North to South</option>
            <option value="size-desc">Largest / Tallest</option>
            <option value="age-desc">Longest-lived</option>
          </select>
        </div>
      </div>

      {/* Domain & Lineage Text Index */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          {(
            [
              { id: "all", label: `All (${ALL_SPECIES.length})` },
              {
                id: "animal",
                label: `Animals (${ALL_SPECIES.filter((s) => s.domain === "animal").length})`,
              },
              {
                id: "tree",
                label: `Trees (${ALL_SPECIES.filter((s) => s.domain === "tree").length})`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleDomainChange(tab.id)}
              className={`btn-push rounded-2xl px-3.5 py-1.5 font-extrabold transition-colors ${
                domainFilter === tab.id
                  ? "bg-[#1b1826] text-white dark:bg-white dark:text-[#1b1826]"
                  : "bg-[var(--bg-surface)] text-[var(--text-primary)]"
              }`}
            >
              {tab.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setFamousOnly((f) => !f)}
            className={`btn-push rounded-2xl px-3.5 py-1.5 font-extrabold transition-colors ${
              famousOnly
                ? "bg-[#ec4899] text-white"
                : "bg-[#fff7ed] text-[#1b1826] dark:bg-[#2a243d] dark:text-white"
            }`}
          >
            🎬 Anime &amp; Movie Stars
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs">
          <button
            type="button"
            onClick={() => setSelectedFamilyId("all")}
            className={`shrink-0 rounded-2xl border-2 px-3 py-1.5 font-extrabold transition-all ${
              selectedFamilyId === "all"
                ? "border-[var(--border-strong)] bg-[#1b1826] text-white shadow-[0_3px_0_var(--border-strong)] dark:bg-white dark:text-[#1b1826]"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
            }`}
          >
            All 19
          </button>
          {visibleFamilies.map((fam) => {
            const t = getLineageTheme(fam.id);
            const active = selectedFamilyId === fam.id;
            return (
              <button
                key={fam.id}
                type="button"
                onClick={() => setSelectedFamilyId(active ? "all" : fam.id)}
                style={active ? { backgroundColor: t.color } : undefined}
                className={`flex shrink-0 items-center gap-1.5 rounded-2xl border-2 px-3 py-1.5 font-extrabold whitespace-nowrap transition-all ${
                  active
                    ? "border-[var(--border-strong)] text-white shadow-[0_3px_0_var(--border-strong)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                <span>{t.emoji}</span>
                <span>{t.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Family Inline Distribution Spread */}
      {activeFamily && (
        <section className="grid items-center gap-6 border-y border-[var(--border-subtle)] py-6 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <div className="font-mono-data text-xs text-[var(--text-muted)]">
              {activeFamily.scientificGroup}
            </div>
            <h2 className="font-display mt-1 text-3xl font-normal text-[var(--text-primary)]">
              {activeFamily.name}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {activeFamily.evolutionaryStory}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium">
              <button
                type="button"
                onClick={() => onOpenRankings(activeFamily.id)}
                className="text-[var(--accent-warm)] hover:underline"
              >
                See strongest {activeFamily.name} →
              </button>
              <button
                type="button"
                onClick={() => onOpenParts(activeFamily.id)}
                className="text-[var(--text-primary)] hover:underline"
              >
                Inspect parts →
              </button>
              {filteredSpecies.length >= 2 && (
                <button
                  type="button"
                  onClick={() =>
                    onCompareBatch(filteredSpecies.slice(0, 3).map((s) => s.id))
                  }
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline"
                >
                  Compare top {Math.min(3, filteredSpecies.length)} →
                </button>
              )}
            </div>
          </div>
          <WorldMap
            mode="family"
            species={filteredSpecies}
            onSelectSpecies={onSelectSpecies}
            compact
          />
        </section>
      )}

      {/* Clean Photo Gallery */}
      {filteredSpecies.length === 0 ? (
        <div className="border-y border-[var(--border-subtle)] py-16 text-center">
          <p className="font-display text-2xl text-[var(--text-primary)]">
            No species match your search
          </p>
          <button
            type="button"
            onClick={() => {
              setDomainFilter("all");
              setSelectedFamilyId("all");
              setBiomeFilter("all");
              setQuery("");
            }}
            className="mt-3 text-xs font-medium text-[var(--accent-warm)] hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSpecies.map((sp) => (
            <SpeciesCard
              key={sp.id}
              species={sp}
              isCompared={comparedIds.includes(sp.id)}
              isDiscovered={discoveredSet.has(sp.id)}
              onSelect={onSelectSpecies}
              onToggleCompare={onToggleCompare}
            />
          ))}
        </div>
      )}
    </div>
  );
}
