import {
  ArrowRight,
  Crosshair,
  Globe2,
  PawPrint,
  Scale,
  Search,
  Sparkles,
  Trees,
  Trophy,
  X,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { SpeciesCard } from "../components/SpeciesCard";
import { WorldMap } from "../components/WorldMap";
import {
  ALL_SPECIES,
  BIOMES,
  COUNTRIES,
  FAMILIES,
  FAMILIES_BY_ID,
  getMediaForSpecies,
} from "../data";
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
  onJumpToPlay,
}: ExploreViewProps) {
  const [domainFilter, setDomainFilter] = useState<"all" | Domain>("all");
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>("all");
  const [biomeFilter, setBiomeFilter] = useState<"all" | Biome>("all");
  const [sortBy, setSortBy] = useState<SortKey>("default");
  const [query, setQuery] = useState("");
  const familySectionRef = useRef<HTMLDivElement>(null);

  function jumpToFamily(domain: Domain, familyId: string) {
    setDomainFilter(domain);
    setSelectedFamilyId(familyId);
    setTimeout(() => {
      familySectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }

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
      if (!q) return true;
      const countryNames = s.nativeCountries
        .map((iso) => COUNTRIES[iso]?.name.toLowerCase() ?? "")
        .join(" ");
      const familyName = FAMILIES_BY_ID[s.familyId]?.name.toLowerCase() ?? "";
      return (
        s.name.toLowerCase().includes(q) ||
        s.scientificName.toLowerCase().includes(q) ||
        s.variationTagline.toLowerCase().includes(q) ||
        countryNames.includes(q) ||
        familyName.includes(q) ||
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
  }, [domainFilter, selectedFamilyId, biomeFilter, sortBy, query]);

  const activeFamily =
    selectedFamilyId !== "all" ? FAMILIES_BY_ID[selectedFamilyId] : null;

  const isDefaultOverview =
    domainFilter === "all" &&
    selectedFamilyId === "all" &&
    biomeFilter === "all" &&
    sortBy === "default" &&
    query.trim() === "";

  const animalCount = ALL_SPECIES.filter((s) => s.domain === "animal").length;
  const treeCount = ALL_SPECIES.filter((s) => s.domain === "tree").length;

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
      {/* Editorial Hero */}
      <section className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]">
              <Globe2 className="h-3.5 w-3.5 text-[var(--accent-sky)]" />
              63 Real Variations · 12 Lineages · 45 Countries
            </div>
            <h1 className="font-display mt-3 text-3xl leading-tight font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              How one animal or tree transforms across countries
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Pick a family to see how climate reshapes the same blueprint—Sahara vs.
              Arctic foxes, towering Canadian maples vs. ruby Japanese maples, painted
              tropical eucalypts, and fireproof Portuguese oaks.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenParts("foxes")}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg-page)] transition-opacity hover:opacity-90"
              >
                <Crosshair className="h-3.5 w-3.5" />
                Click Body &amp; Tree Parts
              </button>
              <button
                type="button"
                onClick={() => jumpToFamily("animal", "foxes")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-muted)]"
              >
                <PawPrint className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
                Explore Foxes
              </button>
              <button
                type="button"
                onClick={() => onOpenRankings("bears")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-muted)]"
              >
                <Trophy className="h-3.5 w-3.5 text-amber-400" />
                Power Rankings (Living + Extinct)
              </button>
              <button
                type="button"
                onClick={() => jumpToFamily("tree", "maples")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-muted)]"
              >
                <Trees className="h-3.5 w-3.5 text-[var(--accent-sky)]" />
                Explore Maple Variations
              </button>
              <button
                type="button"
                onClick={onJumpToPlay}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
                Play Games
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* 4-Photo Visual Teaser Mosaic */}
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { id: "fennec-fox", label: "Fennec Fox · 🇲🇦" },
              { id: "rainbow-eucalyptus", label: "Rainbow Eucalyptus · 🇵🇭" },
              { id: "japanese-maple", label: "Japanese Maple · 🇯🇵" },
              { id: "snow-leopard", label: "Snow Leopard · 🇳🇵" },
            ].map((item) => {
              const sp = ALL_SPECIES.find((s) => s.id === item.id);
              if (!sp) return null;
              const media = getMediaForSpecies(sp.id);
              return (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => onSelectSpecies(sp)}
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-left"
                >
                  <img
                    src={media.imagePath}
                    alt={sp.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-2.5">
                    <span className="text-[11px] font-semibold text-white">
                      {item.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Family Selector Strip */}
      <section ref={familySectionRef} className="scroll-mt-20 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
            {(
              [
                { id: "all", label: `All (${ALL_SPECIES.length})` },
                { id: "animal", label: `Animals (${animalCount})` },
                { id: "tree", label: `Trees (${treeCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleDomainChange(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  domainFilter === tab.id
                    ? "bg-[var(--text-primary)] text-[var(--bg-page)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search species, country, trait..."
                aria-label="Search species, country, or trait"
                className="w-56 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-1.5 pr-8 pl-8 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none sm:w-64"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <select
              value={biomeFilter}
              onChange={(e) => setBiomeFilter(e.target.value as "all" | Biome)}
              aria-label="Filter by biome"
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
            >
              <option value="all">All Biomes</option>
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
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
            >
              <option value="default">Sort: Family Group</option>
              <option value="north-south">Latitude: North → South</option>
              <option value="size-desc">Largest / Tallest First</option>
              <option value="age-desc">Longest-Lived First</option>
            </select>
          </div>
        </div>

        {/* Visual Family Pills */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => setSelectedFamilyId("all")}
            className={`flex shrink-0 items-center gap-2 rounded-2xl border px-3.5 py-2 text-left transition-all ${
              selectedFamilyId === "all"
                ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-page)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
            }`}
          >
            <div>
              <div className="text-xs font-semibold">All Lineages</div>
              <div className="text-[10px] opacity-75">
                {visibleFamilies.length} families
              </div>
            </div>
          </button>

          {visibleFamilies.map((fam) => {
            const members = ALL_SPECIES.filter((s) => s.familyId === fam.id);
            const cover = members[0] ? getMediaForSpecies(members[0].id) : null;
            const active = selectedFamilyId === fam.id;
            return (
              <button
                key={fam.id}
                type="button"
                onClick={() =>
                  setSelectedFamilyId(active ? "all" : fam.id)
                }
                className={`flex shrink-0 items-center gap-2.5 rounded-2xl border p-1.5 pr-3.5 text-left transition-all ${
                  active
                    ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-page)] shadow-sm"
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
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <span>{fam.name}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[9px] uppercase ${
                        active
                          ? "bg-black/15 text-[var(--bg-page)]"
                          : fam.domain === "tree"
                            ? "bg-[var(--accent-sky-soft)] text-[var(--accent-sky)]"
                            : "bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]"
                      }`}
                    >
                      {fam.domain}
                    </span>
                  </div>
                  <div className="text-[10px] opacity-75">
                    {members.length} variations
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Family Deep-Dive Spotlight + Inline Map */}
      {activeFamily && (
        <section className="surface-card overflow-hidden rounded-3xl p-5 sm:p-6">
          <div className="grid items-center gap-5 lg:grid-cols-[1.05fr_1.15fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white uppercase"
                  style={{ backgroundColor: activeFamily.accentColor }}
                >
                  {activeFamily.domain === "tree" ? "Tree Lineage" : "Animal Lineage"}
                </span>
                <span className="font-mono-data text-xs italic text-[var(--text-muted)]">
                  {activeFamily.scientificGroup}
                </span>
              </div>
              <h2 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                {activeFamily.name} Across the World
              </h2>
              <p className="mt-1 text-sm font-medium text-[var(--accent-sky)]">
                {activeFamily.tagline}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {activeFamily.evolutionaryStory}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenParts(activeFamily.id)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg-page)] hover:opacity-90"
                >
                  <Crosshair className="h-3.5 w-3.5" />
                  Click {activeFamily.domain === "tree" ? "Tree Parts" : "Body Parts"} &amp; Evolution
                </button>
                <button
                  type="button"
                  onClick={() => onOpenRankings(activeFamily.id)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
                >
                  <Trophy className="h-3.5 w-3.5 text-amber-400" />
                  Power Rankings
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onCompareBatch(filteredSpecies.slice(0, 3).map((s) => s.id))
                  }
                  disabled={filteredSpecies.length < 2}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-muted)] disabled:opacity-40"
                >
                  <Scale className="h-3.5 w-3.5" />
                  Compare Top {Math.min(3, filteredSpecies.length)}
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy("north-south")}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  Order North → South
                </button>
              </div>
            </div>

            <div>
              <WorldMap
                mode="family"
                species={filteredSpecies}
                onSelectSpecies={onSelectSpecies}
                compact
              />
              <p className="mt-1.5 text-center text-[11px] text-[var(--text-muted)]">
                Click any glowing pin on the map to inspect that country&apos;s variation
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Results Grid */}
      {filteredSpecies.length === 0 ? (
        <div className="surface-card rounded-3xl p-12 text-center">
          <p className="font-display text-xl font-semibold text-[var(--text-primary)]">
            No species match your current filters
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Try clearing your search or switching back to all biomes.
          </p>
          <button
            type="button"
            onClick={() => {
              setDomainFilter("all");
              setSelectedFamilyId("all");
              setBiomeFilter("all");
              setQuery("");
            }}
            className="mt-4 rounded-full bg-[var(--text-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg-page)]"
          >
            Reset All Filters
          </button>
        </div>
      ) : isDefaultOverview ? (
        <div className="space-y-10">
          {/* Show Animals & Trees cleanly in two balanced showcases when viewing default overview */}
          <div className="space-y-4">
            <div className="flex items-end justify-between gap-2">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  Animal Species by Country
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Click any family pill above to isolate its global distribution map, or tap a card to inspect adaptations.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDomainChange("animal")}
                className="text-xs font-semibold text-[var(--accent-sky)] hover:underline"
              >
                Filter Animals ({animalCount}) →
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredSpecies
                .filter((s) => s.domain === "animal")
                .map((sp) => (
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
          </div>

          <div className="space-y-4">
            <div className="flex items-end justify-between gap-2">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  Tree Species &amp; Regional Variations
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Explore how maples, oaks, pines, eucalypts, baobabs, and cherries change bark, leaves, and silhouettes worldwide.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDomainChange("tree")}
                className="text-xs font-semibold text-[var(--accent-sky)] hover:underline"
              >
                Filter Trees ({treeCount}) →
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredSpecies
                .filter((s) => s.domain === "tree")
                .map((sp) => (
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
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>
              Showing <strong className="text-[var(--text-primary)]">{filteredSpecies.length}</strong>{" "}
              {filteredSpecies.length === 1 ? "variation" : "variations"}
            </span>
            {sortBy === "north-south" && (
              <span>Ordered from Arctic North to Antarctic South</span>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
        </div>
      )}
    </div>
  );
}
