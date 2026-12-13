import { MapPin, Plus, Scale, Sparkles, X } from "lucide-react";
import { useState } from "react";
import {
  AdaptationMeters,
  LeafShapeGlyph,
  ScaleComparisonStrip,
  TreeCanopySilhouette,
} from "../components/BotanicalVisuals";
import {
  ALL_SPECIES,
  BIOMES,
  COMPARISON_PRESETS,
  COUNTRIES,
  FAMILIES,
  FAMILIES_BY_ID,
  SPECIES_BY_ID,
  getMediaForSpecies,
} from "../data";
import type { SpeciesEntry } from "../types";
import { formatDistanceKm, formatLatitude, haversineKm } from "../utils/geo";

interface CompareViewProps {
  comparedIds: string[];
  onSetComparedIds: (ids: string[]) => void;
  onSelectSpecies: (species: SpeciesEntry) => void;
}

export function CompareView({
  comparedIds,
  onSetComparedIds,
  onSelectSpecies,
}: CompareViewProps) {
  const [pickerValue, setPickerValue] = useState("");

  const activeSpecies = comparedIds
    .map((id) => SPECIES_BY_ID[id])
    .filter((s): s is SpeciesEntry => Boolean(s));

  function handleAdd(id: string) {
    if (!id || comparedIds.includes(id)) return;
    if (comparedIds.length >= 3) {
      onSetComparedIds([...comparedIds.slice(1), id]);
    } else {
      onSetComparedIds([...comparedIds, id]);
    }
    setPickerValue("");
  }

  function handleRemove(id: string) {
    onSetComparedIds(comparedIds.filter((item) => item !== id));
  }

  // Pairwise geographic distance between first two species
  const distanceInfo =
    activeSpecies.length >= 2
      ? {
          km: haversineKm(
            activeSpecies[0].coordinates,
            activeSpecies[1].coordinates
          ),
          latDiff: Math.abs(
            activeSpecies[0].coordinates[1] - activeSpecies[1].coordinates[1]
          ).toFixed(1),
        }
      : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
            <Scale className="h-3.5 w-3.5 text-[var(--accent-sky)]" />
            Side-by-Side Variation Lab
          </div>
          <h1 className="font-display mt-1 text-3xl font-semibold text-[var(--text-primary)]">
            Compare Species &amp; Tree Variations
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Line up 2 or 3 variations to compare scale, canopy silhouettes, seasonal colors, and climate adaptations.
          </p>
        </div>

        {/* Add Species Dropdown */}
        <div className="flex items-center gap-2">
          <select
            value={pickerValue}
            onChange={(e) => handleAdd(e.target.value)}
            aria-label="Add a species to compare"
            className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] focus:border-[var(--text-primary)] focus:outline-none"
          >
            <option value="">+ Add species to compare ({activeSpecies.length}/3)</option>
            {FAMILIES.map((fam) => (
              <optgroup key={fam.id} label={`${fam.name} (${fam.domain})`}>
                {ALL_SPECIES.filter(
                  (s) => s.familyId === fam.id && !comparedIds.includes(s.id)
                ).map((s) => (
                  <option key={s.id} value={s.id}>
                    {COUNTRIES[s.primaryCountry]?.flag} {s.name} ({COUNTRIES[s.primaryCountry]?.name})
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      {/* Preset Comparisons Strip */}
      <div className="space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
          <Sparkles className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
          Curated Variation Matchups
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {COMPARISON_PRESETS.map((preset) => {
            const isActive =
              preset.speciesIds.length === comparedIds.length &&
              preset.speciesIds.every((id) => comparedIds.includes(id));
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSetComparedIds(preset.speciesIds)}
                className={`shrink-0 rounded-2xl border px-3.5 py-2 text-left transition-all ${
                  isActive
                    ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-page)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="text-xs font-semibold">{preset.title}</div>
                <div className="max-w-[230px] truncate text-[10px] opacity-80">
                  {preset.subtitle}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Geographic Separation Callout */}
      {distanceInfo && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs">
          <span className="flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent-sky)]" />
            <strong>{activeSpecies[0].name}</strong> ({formatLatitude(activeSpecies[0].coordinates[1])}) ↔{" "}
            <strong>{activeSpecies[1].name}</strong> ({formatLatitude(activeSpecies[1].coordinates[1])})
          </span>
          <span className="font-mono-data font-semibold text-[var(--accent-sky)]">
            {formatDistanceKm(distanceInfo.km)} apart · Δ {distanceInfo.latDiff}° latitude
          </span>
        </div>
      )}

      {/* True-to-Scale Visual Diagram */}
      {activeSpecies.length >= 2 && (
        <ScaleComparisonStrip species={activeSpecies} />
      )}

      {/* Side-by-Side Cards */}
      {activeSpecies.length === 0 ? (
        <div className="surface-card rounded-3xl p-12 text-center">
          <Plus className="mx-auto h-8 w-8 text-[var(--text-muted)]" />
          <p className="font-display mt-2 text-xl font-semibold">
            Pick a preset above or add 2–3 species to compare
          </p>
        </div>
      ) : (
        <div
          className={`grid gap-4 ${
            activeSpecies.length === 3
              ? "md:grid-cols-3"
              : "md:grid-cols-2"
          }`}
        >
          {activeSpecies.map((sp) => {
            const media = getMediaForSpecies(sp.id);
            const country = COUNTRIES[sp.primaryCountry];
            const biome = BIOMES[sp.biome];
            const family = FAMILIES_BY_ID[sp.familyId];
            const isTree = sp.domain === "tree";

            return (
              <div
                key={sp.id}
                className="surface-card flex flex-col overflow-hidden rounded-3xl"
              >
                {/* Photo */}
                <div className="relative aspect-[4/3] bg-[var(--bg-muted)]">
                  <img
                    src={media.imagePath}
                    alt={sp.name}
                    onClick={() => onSelectSpecies(sp)}
                    className="h-full w-full cursor-pointer object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemove(sp.id)}
                    aria-label={`Remove ${sp.name} from comparison`}
                    className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/65 text-white hover:bg-black/85"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                  <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    <span>{country?.flag}</span>
                    <span>{country?.name}</span>
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col space-y-4 p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                        {family?.name}
                      </span>
                      <span
                        className="rounded-full px-2 py-0.5 text-[10px] font-semibold text-white"
                        style={{ backgroundColor: biome.color }}
                      >
                        {biome.shortLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectSpecies(sp)}
                      className="font-display mt-1 text-left text-xl font-semibold text-[var(--text-primary)] hover:text-[var(--accent-sky)]"
                    >
                      {sp.name}
                    </button>
                    <p className="font-mono-data text-[11px] italic text-[var(--text-muted)]">
                      {sp.scientificName}
                    </p>
                  </div>

                  {/* Tree or Animal Specific Structural Block */}
                  {isTree && sp.treeVisuals ? (
                    <div className="space-y-3 rounded-2xl bg-[var(--bg-muted)]/45 p-3">
                      <div className="flex items-center justify-around">
                        <TreeCanopySilhouette
                          shape={sp.treeVisuals.canopyShape}
                          foliageColor={sp.treeVisuals.seasonalPalette.autumn}
                          trunkColor={sp.treeVisuals.barkColors[0]}
                          size={82}
                        />
                        <LeafShapeGlyph
                          shape={sp.treeVisuals.leafShape}
                          color={sp.treeVisuals.seasonalPalette.summer}
                          size={44}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-center">
                        <div className="rounded-xl bg-[var(--bg-surface)] p-2">
                          <div className="font-mono-data text-sm font-bold">
                            {sp.treeVisuals.maxHeightMeters} m
                          </div>
                          <div className="text-[10px] text-[var(--text-muted)]">Max Height</div>
                        </div>
                        <div className="rounded-xl bg-[var(--bg-surface)] p-2">
                          <div className="font-mono-data text-sm font-bold">
                            {sp.treeVisuals.maxAgeYears.toLocaleString("en-CA")} yr
                          </div>
                          <div className="text-[10px] text-[var(--text-muted)]">Lifespan</div>
                        </div>
                      </div>

                      {/* Seasonal Strip */}
                      <div>
                        <div className="mb-1 text-[10px] font-semibold text-[var(--text-muted)] uppercase">
                          Spring → Summer → Autumn → Winter
                        </div>
                        <div className="grid grid-cols-4 gap-1 overflow-hidden rounded-lg">
                          {(["spring", "summer", "autumn", "winter"] as const).map(
                            (season) => (
                              <div
                                key={season}
                                className="h-4"
                                title={season}
                                style={{
                                  backgroundColor:
                                    sp.treeVisuals!.seasonalPalette[season],
                                }}
                              />
                            )
                          )}
                        </div>
                      </div>

                      <p className="text-xs text-[var(--text-secondary)]">
                        <strong>Bark:</strong> {sp.treeVisuals.barkDescription}
                      </p>
                    </div>
                  ) : sp.animalVisuals ? (
                    <div className="space-y-3 rounded-2xl bg-[var(--bg-muted)]/45 p-3">
                      <div className="grid grid-cols-3 gap-1.5 text-center">
                        <div className="rounded-xl bg-[var(--bg-surface)] p-2">
                          <div className="font-mono-data text-sm font-bold">
                            {sp.animalVisuals.weightKg} kg
                          </div>
                          <div className="text-[10px] text-[var(--text-muted)]">Weight</div>
                        </div>
                        <div className="rounded-xl bg-[var(--bg-surface)] p-2">
                          <div className="font-mono-data text-sm font-bold">
                            {sp.animalVisuals.bodyLengthCm} cm
                          </div>
                          <div className="text-[10px] text-[var(--text-muted)]">Length</div>
                        </div>
                        <div className="rounded-xl bg-[var(--bg-surface)] p-2">
                          <div className="font-mono-data text-sm font-bold">
                            {sp.animalVisuals.lifespanYears} yr
                          </div>
                          <div className="text-[10px] text-[var(--text-muted)]">Lifespan</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[var(--text-secondary)]">
                          Coat Palette
                        </span>
                        <div className="flex gap-1.5">
                          {sp.animalVisuals.coatColors.map((hex, i) => (
                            <span
                              key={`${hex}-${i}`}
                              className="h-4 w-4 rounded-full border border-black/20"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)]">
                        <strong>Signature:</strong> {sp.animalVisuals.distinctiveFeature}
                      </p>
                    </div>
                  ) : null}

                  <AdaptationMeters scores={sp.adaptations} />

                  <p className="mt-auto border-t border-[var(--border-subtle)] pt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {sp.whyItDiverged}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
