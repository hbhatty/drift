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
  "124",
  "392",
  "036",
  "840",
  "450",
  "356",
  "156",
  "826",
  "380",
  "076",
  "404",
  "578",
  "524",
  "620",
  "608",
  "152",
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
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            🗺️ World Species Map
          </h1>
          <p className="mt-1 text-sm font-semibold text-[var(--text-secondary)]">
            Tap any blue country on the map to see its native animals and regional trees!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-3">
            {(["all", "animal", "tree"] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDomainFilter(d)}
                className={`capitalize transition-colors ${
                  domainFilter === d
                    ? "font-semibold text-[var(--text-primary)] underline underline-offset-4"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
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
            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
          >
            <option value="all">All lineages</option>
            {FAMILIES.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>

          <select
            value={biomeFilter}
            onChange={(e) => setBiomeFilter(e.target.value as "all" | Biome)}
            aria-label="Filter map by biome"
            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
          >
            <option value="all">All biomes</option>
            {Object.values(BIOMES).map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Map */}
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

      <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs">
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
              className={`shrink-0 rounded-2xl border-2 px-3 py-1.5 font-extrabold whitespace-nowrap transition-all ${
                active
                  ? "border-[var(--border-strong)] bg-[#facc15] text-[#1b1826] shadow-[0_3px_0_var(--border-strong)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
              }`}
            >
              {c.name}{" "}
              <span className="font-mono-data text-[10px] opacity-75">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Country Dossier */}
      <section className="space-y-6 border-t border-[var(--border-strong)] pt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-3xl font-normal text-[var(--text-primary)]">
              {selectedCountry?.name ?? "Selected Region"}
            </h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {selectedCountry?.region} · {countryAnimals.length} animals,{" "}
              {countryTrees.length} trees
            </p>
          </div>
        </div>

        {countryEntries.length === 0 ? (
          <p className="py-8 text-sm text-[var(--text-secondary)]">
            No species in the active filter are native to {selectedCountry?.name}.
          </p>
        ) : (
          <div className="space-y-8">
            {countryAnimals.length > 0 && (
              <div>
                <h3 className="mb-4 text-xs font-medium text-[var(--text-muted)]">
                  Native animals
                </h3>
                <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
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
                <h3 className="mb-4 text-xs font-medium text-[var(--text-muted)]">
                  Native trees
                </h3>
                <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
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
