import { X } from "lucide-react";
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
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            ⚡ Side-by-Side VS Lab
          </h1>
          <p className="mt-1 text-sm font-semibold text-[var(--text-secondary)]">
            Put 2 or 3 species head-to-head on size, lifespan, distance apart, and climate stats!
          </p>
        </div>

        <select
          value={pickerValue}
          onChange={(e) => handleAdd(e.target.value)}
          aria-label="Add a species to compare"
          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
        >
          <option value="">+ Add species ({activeSpecies.length}/3)</option>
          {FAMILIES.map((fam) => (
            <optgroup key={fam.id} label={fam.name}>
              {ALL_SPECIES.filter(
                (s) => s.familyId === fam.id && !comparedIds.includes(s.id)
              ).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} — {COUNTRIES[s.primaryCountry]?.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs">
        {COMPARISON_PRESETS.map((preset) => {
          const isActive =
            preset.speciesIds.length === comparedIds.length &&
            preset.speciesIds.every((id) => comparedIds.includes(id));
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSetComparedIds(preset.speciesIds)}
              className={`shrink-0 rounded-2xl border-2 px-3.5 py-1.5 font-extrabold whitespace-nowrap transition-all ${
                isActive
                  ? "border-[var(--border-strong)] bg-[#8b5cf6] text-white shadow-[0_3px_0_var(--border-strong)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
              }`}
            >
              {preset.title}
            </button>
          );
        })}
      </div>

      {distanceInfo && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-y border-[var(--border-subtle)] py-2.5 text-xs">
          <span className="text-[var(--text-secondary)]">
            {activeSpecies[0].name} ({formatLatitude(activeSpecies[0].coordinates[1])}) ↔{" "}
            {activeSpecies[1].name} ({formatLatitude(activeSpecies[1].coordinates[1])})
          </span>
          <span className="font-mono-data text-[var(--text-primary)]">
            {formatDistanceKm(distanceInfo.km)} apart · {distanceInfo.latDiff}° latitude difference
          </span>
        </div>
      )}

      {activeSpecies.length >= 2 && (
        <ScaleComparisonStrip species={activeSpecies} />
      )}

      {activeSpecies.length === 0 ? (
        <p className="py-12 text-center text-sm text-[var(--text-secondary)]">
          Choose a preset above or add species from the menu to compare them.
        </p>
      ) : (
        <div
          className={`grid gap-8 ${
            activeSpecies.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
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
                className="flex flex-col border-t border-[var(--border-strong)] pt-4"
              >
                <div className="mb-2 flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span>
                    {country?.name} · {biome.shortLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemove(sp.id)}
                    aria-label={`Remove ${sp.name}`}
                    className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="aspect-[4/3] overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-muted)]">
                  <img
                    src={media.imagePath}
                    alt={sp.name}
                    onClick={() => onSelectSpecies(sp)}
                    className="h-full w-full cursor-pointer object-cover"
                    style={
                      sp.imageObjectPosition
                        ? { objectPosition: sp.imageObjectPosition }
                        : undefined
                    }
                  />
                </div>

                <div className="mt-4 space-y-5">
                  <div>
                    <div className="text-xs text-[var(--text-muted)]">{family?.name}</div>
                    <button
                      type="button"
                      onClick={() => onSelectSpecies(sp)}
                      className="font-display mt-0.5 text-left text-2xl font-medium text-[var(--text-primary)] hover:underline"
                    >
                      {sp.name}
                    </button>
                    <p className="font-display text-xs italic text-[var(--text-muted)]">
                      {sp.scientificName}
                    </p>
                  </div>

                  {isTree && sp.treeVisuals ? (
                    <div className="space-y-3 border-y border-[var(--border-subtle)] py-4">
                      <div className="flex items-center justify-around">
                        <TreeCanopySilhouette
                          shape={sp.treeVisuals.canopyShape}
                          foliageColor={sp.treeVisuals.seasonalPalette.autumn}
                          trunkColor={sp.treeVisuals.barkColors[0]}
                          size={76}
                        />
                        <LeafShapeGlyph
                          shape={sp.treeVisuals.leafShape}
                          color={sp.treeVisuals.seasonalPalette.summer}
                          size={40}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <div className="text-[var(--text-muted)]">Max height</div>
                          <div className="font-mono-data text-sm text-[var(--text-primary)]">
                            {sp.treeVisuals.maxHeightMeters} m
                          </div>
                        </div>
                        <div>
                          <div className="text-[var(--text-muted)]">Lifespan</div>
                          <div className="font-mono-data text-sm text-[var(--text-primary)]">
                            {sp.treeVisuals.maxAgeYears.toLocaleString("en-CA")} yr
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="mb-1 text-[10px] text-[var(--text-muted)]">
                          Spring · Summer · Autumn · Winter
                        </div>
                        <div className="grid grid-cols-4 gap-1">
                          {(["spring", "summer", "autumn", "winter"] as const).map(
                            (season) => (
                              <div
                                key={season}
                                className="h-3 rounded-xs"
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
                        {sp.treeVisuals.barkDescription}
                      </p>
                    </div>
                  ) : sp.animalVisuals ? (
                    <div className="space-y-3 border-y border-[var(--border-subtle)] py-4">
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <div className="text-[var(--text-muted)]">Weight</div>
                          <div className="font-mono-data text-sm text-[var(--text-primary)]">
                            {sp.animalVisuals.weightKg} kg
                          </div>
                        </div>
                        <div>
                          <div className="text-[var(--text-muted)]">Length</div>
                          <div className="font-mono-data text-sm text-[var(--text-primary)]">
                            {sp.animalVisuals.bodyLengthCm} cm
                          </div>
                        </div>
                        <div>
                          <div className="text-[var(--text-muted)]">Lifespan</div>
                          <div className="font-mono-data text-sm text-[var(--text-primary)]">
                            {sp.animalVisuals.lifespanYears} yr
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {sp.animalVisuals.distinctiveFeature}
                      </p>
                    </div>
                  ) : null}

                  <AdaptationMeters scores={sp.adaptations} />

                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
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
