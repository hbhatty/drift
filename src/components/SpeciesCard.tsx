import { Check, Plus } from "lucide-react";
import { BIOMES, COUNTRIES, getMediaForSpecies } from "../data";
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
  const isTree = species.domain === "tree";

  const metric = isTree
    ? `${species.treeVisuals!.maxHeightMeters} m · ${species.treeVisuals!.maxAgeYears.toLocaleString("en-CA")} yr`
    : `${species.animalVisuals!.weightKg} kg · ${species.animalVisuals!.bodyLengthCm} cm`;

  return (
    <article
      onClick={() => onSelect(species)}
      className="group flex cursor-pointer flex-col"
    >
      {/* Pure unobstructed photograph */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-muted)]">
        <img
          src={media.imagePath}
          alt={`${species.name} (${species.scientificName})`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          style={
            species.imageObjectPosition || media.objectPosition
              ? { objectPosition: species.imageObjectPosition || media.objectPosition }
              : undefined
          }
        />
      </div>

      {/* Calm editorial caption below */}
      <div className="mt-3 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
          <span>
            {country?.name}
            {species.nativeCountries.length > 1
              ? ` +${species.nativeCountries.length - 1}`
              : ""}{" "}
            · {biome.shortLabel}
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
            className={`inline-flex items-center gap-1 transition-colors ${
              isCompared
                ? "font-medium text-[var(--accent-warm)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            {isCompared ? (
              <>
                <Check className="h-3 w-3" />
                Comparing
              </>
            ) : (
              <>
                <Plus className="h-3 w-3" />
                Compare
              </>
            )}
          </button>
        </div>

        <h3 className="font-display mt-1 text-xl leading-snug font-medium text-[var(--text-primary)] group-hover:underline">
          {species.name}
        </h3>

        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
          {species.variationTagline}
        </p>

        <div className="font-mono-data mt-2 text-[11px] text-[var(--text-muted)]">
          {metric}
        </div>
      </div>
    </article>
  );
}
