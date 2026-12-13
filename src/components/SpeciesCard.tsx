import { Check, Plus, Scale } from "lucide-react";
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
  isDiscovered,
  onSelect,
  onToggleCompare,
}: SpeciesCardProps) {
  const media = getMediaForSpecies(species.id);
  const country = COUNTRIES[species.primaryCountry];
  const biome = BIOMES[species.biome];
  const isTree = species.domain === "tree";

  const swatches = isTree
    ? [
        species.treeVisuals!.seasonalPalette.spring,
        species.treeVisuals!.seasonalPalette.summer,
        species.treeVisuals!.seasonalPalette.autumn,
        species.treeVisuals!.barkColors[0],
      ]
    : species.animalVisuals!.coatColors;

  const headlineMetric = isTree
    ? `Up to ${species.treeVisuals!.maxHeightMeters} m · ${species.treeVisuals!.maxAgeYears.toLocaleString("en-CA")} yr`
    : `${species.animalVisuals!.weightKg} kg · ${species.animalVisuals!.bodyLengthCm} cm`;

  return (
    <article
      onClick={() => onSelect(species)}
      className="group surface-card flex cursor-pointer flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-lg"
    >
      {/* Photo Header */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-muted)]">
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

        {/* Subtle bottom scrim for readability */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

        {/* Country Badge */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
          <span>{country?.flag}</span>
          <span>{country?.name}</span>
          {species.nativeCountries.length > 1 && (
            <span className="text-[10px] text-white/75">
              +{species.nativeCountries.length - 1}
            </span>
          )}
        </div>

        {/* Compare Toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleCompare(species.id);
          }}
          aria-label={isCompared ? `Remove ${species.name} from compare` : `Add ${species.name} to compare`}
          title={isCompared ? "Pinned to Compare Lab" : "Add to Compare Lab"}
          className={`absolute top-2.5 right-2.5 flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm transition-colors ${
            isCompared
              ? "bg-[var(--accent-forest)] text-white"
              : "bg-black/55 text-white/95 hover:bg-black/80"
          }`}
        >
          {isCompared ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
          <Scale className="h-3 w-3" />
        </button>

        {/* Bottom Biome + Metric */}
        <div className="absolute right-2.5 bottom-2.5 left-2.5 flex items-center justify-between gap-2">
          <span
            className="rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white uppercase"
            style={{ backgroundColor: `${biome.color}dd` }}
          >
            {biome.shortLabel}
          </span>
          <span className="font-mono-data text-[11px] font-medium text-white/95 drop-shadow">
            {headlineMetric}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-lg leading-tight font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-forest)]">
              {species.name}
            </h3>
            <p className="font-mono-data mt-0.5 text-[11px] italic text-[var(--text-muted)]">
              {species.scientificName}
            </p>
          </div>
          {isDiscovered && (
            <span
              title="Logged in your Field Journal"
              className="mt-0.5 shrink-0 rounded-full bg-[var(--accent-forest-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-forest)]"
            >
              Logged
            </span>
          )}
        </div>

        <p className="mt-2.5 line-clamp-2 text-sm leading-snug text-[var(--text-secondary)]">
          {species.variationTagline}
        </p>

        {/* Palette Swatches + Domain Footer */}
        <div className="mt-auto flex items-center justify-between pt-3.5">
          <div className="flex items-center gap-1" title={isTree ? "Seasonal & bark palette" : "Coat / plumage palette"}>
            {swatches.map((hex, i) => (
              <span
                key={`${hex}-${i}`}
                className="h-3.5 w-3.5 rounded-full border border-black/15"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
          <span className="text-[11px] font-medium text-[var(--text-muted)]">
            {isTree ? species.treeVisuals!.foliageType : species.animalVisuals!.distinctiveFeature.split("&")[0].trim()}
          </span>
        </div>
      </div>
    </article>
  );
}
