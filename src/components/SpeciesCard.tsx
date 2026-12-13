import { Check, Plus } from "lucide-react";
import {
  BIOMES,
  COUNTRIES,
  getCharacterImagePath,
  getMediaForSpecies,
  getPopCultureForSpecies,
} from "../data";
import { getLineageTheme } from "../data/lineageThemes";
import type { SpeciesEntry } from "../types";

interface SpeciesCardProps {
  species: SpeciesEntry;
  isCompared: boolean;
  isDiscovered?: boolean;
  onSelect: (species: SpeciesEntry) => void;
  onToggleCompare: (speciesId: string) => void;
}

export function SpeciesCard({
  species,
  isCompared,
  onSelect,
  onToggleCompare,
}: SpeciesCardProps) {
  const media = getMediaForSpecies(species.id);
  const country = COUNTRIES[species.primaryCountry];
  const biome = BIOMES[species.biome];
  const theme = getLineageTheme(species.familyId);
  const cast = getPopCultureForSpecies(species.id);
  const isTree = species.domain === "tree";

  const metric = isTree
    ? `${species.treeVisuals!.maxHeightMeters}m · ${species.treeVisuals!.maxAgeYears.toLocaleString("en-CA")}yr`
    : `${species.animalVisuals!.weightKg}kg · ${species.animalVisuals!.bodyLengthCm}cm`;

  return (
    <article
      onClick={() => onSelect(species)}
      className="bubbly-card group flex cursor-pointer flex-col overflow-hidden transition-transform duration-150 hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b-[2.5px] border-[var(--border-strong)] bg-[var(--bg-muted)]">
        <img
          src={media.imagePath}
          alt={`${species.name} (${species.scientificName})`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          style={
            species.imageObjectPosition || media.objectPosition
              ? { objectPosition: species.imageObjectPosition || media.objectPosition }
              : undefined
          }
        />

        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-xl border-2 border-[#1b1826] bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#1b1826] shadow-[0_2px_0_#1b1826]">
          <span>{theme.emoji}</span>
          <span>{country?.name}</span>
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleCompare(species.id);
          }}
          aria-label={
            isCompared
              ? `Remove ${species.name} from compare`
              : `Add ${species.name} to compare`
          }
          className={`absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-xl border-2 border-[#1b1826] px-2.5 py-0.5 text-[11px] font-extrabold shadow-[0_2px_0_#1b1826] transition-colors ${
            isCompared
              ? "bg-[#facc15] text-[#1b1826]"
              : "bg-white text-[#1b1826] hover:bg-[#ffedd5]"
          }`}
        >
          {isCompared ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
          <span>VS</span>
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-xl leading-tight font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-warm)]">
          {species.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-xs leading-snug font-semibold text-[var(--text-secondary)]">
          {species.variationTagline}
        </p>

        {cast.length > 0 && (
          <div className="mt-2.5 flex items-center gap-2 rounded-xl border-2 border-[#1b1826]/25 bg-[#fff7ed] px-2 py-1 text-[11px] font-extrabold text-[#1b1826] dark:bg-[#2a243d] dark:text-white">
            <div className="flex shrink-0 -space-x-1.5">
              {cast.slice(0, 2).map((c) => {
                const img = getCharacterImagePath(c.id);
                return img ? (
                  <img
                    key={c.id}
                    src={img}
                    alt={c.character}
                    loading="lazy"
                    className="h-6 w-6 rounded-full border-[1.5px] border-[#1b1826] bg-white object-cover object-top"
                  />
                ) : null;
              })}
            </div>
            <span className="truncate">
              {cast[0].character} ({cast[0].work})
              {cast.length > 1 ? ` +${cast.length - 1}` : ""}
            </span>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <span
            className="rounded-lg border border-[#1b1826] px-2 py-0.5 text-[10px] font-extrabold text-white"
            style={{ backgroundColor: biome.color }}
          >
            {biome.shortLabel}
          </span>
          <span className="font-mono-data text-[11px] font-bold text-[var(--text-muted)]">
            {metric}
          </span>
        </div>
      </div>
    </article>
  );
}
