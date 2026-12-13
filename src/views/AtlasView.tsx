import { Compass, PawPrint, Trees } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SpeciesCard } from "../components/SpeciesCard";
import { WorldMap } from "../components/WorldMap";
import { ALL_SPECIES, BIOMES, COUNTRIES, FAMILIES } from "../data";
import type { Biome, Domain, SpeciesEntry } from "../types";
import { buildCountrySpeciesIndex } from "../utils/geo";

interface AtlasViewProps {
  initialCountryIso?: string | null;
  comparedIds: string[];
  discoveredIds: string[];
  onSelectSpecies: (species: SpeciesEntry) => void;
  onToggleCompare: (speciesId: string) => void;
}

const FEATURED_COUNTRIES = [
  "124", // Canada
  "392", // Japan
  "036", // Australia
  "840", // USA
  "450", // Madagascar
  "356", // India
  "156", // China
  "826", // UK
  "380", // Italy
  "076", // Brazil
  "404", // Kenya
  "578", // Norway
  "524", // Nepal
  "620", // Portugal
  "608", // Philippines
  "152", // Chile
];

export function AtlasView({
  initialCountryIso,
  comparedIds,
  discoveredIds,
  onSelectSpecies,
  onToggleCompare,
}: AtlasViewProps) {
  const [domainFilter, setDomainFilter] = useState<"all" | Domain>("all");
  const [biomeFilter, setBiomeFilter] = useState<"all" | Biome>("all");
  const [familyFilter, setFamilyFilter] = useState<string>("all");
  const [selectedCountryIso, setSelectedCountryIso] = useState<string>(
    initialCountryIso || "392"
  );

  useEffect(() => {
    if (initialCountryIso) {
      setSelectedCountryIso(initialCountryIso);
    }
  }, [initialCountryIso]);

  const discoveredSet = useMemo(() => new Set(discoveredIds), [discoveredIds]);

  const mapSpecies = useMemo(() => {
    return ALL_SPECIES.filter((s) => {
      if (domainFilter !== "all" && s.domain !== domainFilter) return false;
      if (biomeFilter !== "all" && s.biome !== biomeFilter) return false;
      if (familyFilter !== "all" && s.familyId !== familyFilter) return false;
      return true;
    });
  }, [domainFilter, biomeFilter, familyFilter]);

  const countryIndex = useMemo(
    () => buildCountrySpeciesIndex(mapSpecies),
    [mapSpecies]
  );

  const selectedCountry = COUNTRIES[selectedCountryIso];
  const countryEntries = countryIndex.get(selectedCountryIso) ?? [];
  const countryAnimals = countryEntries.filter((s) => s.domain === "animal");
  const countryTrees = countryEntries.filter((s) => s.domain === "tree");

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
            <Compass className="h-3.5 w-3.5 text-[var(--accent-sky)]" />
            Interactive Global Distribution
          </div>
          <h1 className="font-display mt-1 text-3xl font-semibold text-[var(--text-primary)]">
            World Flora &amp; Fauna Atlas
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Click any shaded country to open its combined animal species and regional tree dossier.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
            {(["all", "animal", "tree"] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDomainFilter(d)}
                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize transition-colors ${
                  domainFilter === d
                    ? "bg-[var(--text-primary)] text-[var(--bg-page)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {d === "all" ? "Both" : `${d}s`}
              </button>
            ))}
          </div>

          <select
            value={familyFilter}
            onChange={(e) => setFamilyFilter(e.target.value)}
            aria-label="Filter map by family"
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
          >
            <option value="all">All 12 Families</option>
            {FAMILIES.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name} ({f.domain})
              </option>
            ))}
          </select>

          <select
            value={biomeFilter}
            onChange={(e) => setBiomeFilter(e.target.value as "all" | Biome)}
            aria-label="Filter map by biome"
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
          >
            <option value="all">All Biomes</option>
            {Object.values(BIOMES).map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main World Map */}
      <WorldMap
        mode="atlas"
        species={mapSpecies}
        selectedCountryIso={selectedCountryIso}
        onSelectCountry={(iso) => setSelectedCountryIso(iso)}
        onSelectSpecies={(sp) => {
          setSelectedCountryIso(sp.primaryCountry);
          onSelectSpecies(sp);
        }}
      />

      {/* Quick Country Chips */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {FEATURED_COUNTRIES.map((iso) => {
          const c = COUNTRIES[iso];
          if (!c) return null;
          const count = countryIndex.get(iso)?.length ?? 0;
          const active = selectedCountryIso === iso;
          return (
            <button
              key={iso}
              type="button"
              onClick={() => setSelectedCountryIso(iso)}
              className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-page)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              }`}
            >
              <span>{c.flag}</span>
              <span>{c.name}</span>
              <span className={`font-mono-data text-[10px] ${active ? "text-white/85" : "text-[var(--text-muted)]"}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Country Dossier */}
      <section className="surface-card rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] font-mono-data text-base font-bold text-[var(--text-primary)]">
              {selectedCountry?.code ?? "GL"}
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                {selectedCountry?.name ?? "Selected Region"}
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                {selectedCountry?.region ?? "Global"} · {countryAnimals.length} native animal{" "}
                {countryAnimals.length === 1 ? "species" : "species"} &amp; {countryTrees.length}{" "}
                native tree {countryTrees.length === 1 ? "variation" : "variations"} in current filter
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-amber-soft)] px-3 py-1 font-semibold text-[var(--accent-amber)]">
              <PawPrint className="h-3.5 w-3.5" />
              {countryAnimals.length} Animals
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-sky-soft)] px-3 py-1 font-semibold text-[var(--accent-sky)]">
              <Trees className="h-3.5 w-3.5" />
              {countryTrees.length} Trees
            </span>
          </div>
        </div>

        {countryEntries.length === 0 ? (
          <div className="py-10 text-center text-sm text-[var(--text-secondary)]">
            No species in the active filter are native to {selectedCountry?.name ?? "this country"}. Try resetting the biome/family filter or clicking a green-shaded country on the map.
          </div>
        ) : (
          <div className="mt-5 space-y-6">
            {countryAnimals.length > 0 && (
              <div>
                <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
                  <PawPrint className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
                  Native Animal Variations in {selectedCountry?.name}
                </h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {countryAnimals.map((sp) => (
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

            {countryTrees.length > 0 && (
              <div>
                <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
                  <Trees className="h-3.5 w-3.5 text-[var(--accent-sky)]" />
                  Native Tree Variations in {selectedCountry?.name}
                </h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {countryTrees.map((sp) => (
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
        )}
      </section>
    </div>
  );
}
