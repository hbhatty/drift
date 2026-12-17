import { ExternalLink, X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  ANATOMY_BY_FAMILY_ID,
  BIOMES,
  CONSERVATION_LABELS,
  COUNTRIES,
  FAMILIES_BY_ID,
  getEvolutionTimeline,
  getMediaForSpecies,
} from "../data";
import type { SpeciesEntry } from "../types";
import { PopCulturePanel } from "./PopCultureCast";
import { WorldMap } from "./WorldMap";

interface SpeciesDetailModalProps {
  species: SpeciesEntry | null;
  isCompared?: boolean;
  onClose: () => void;
  onSelectSpecies: (species: SpeciesEntry) => void;
  onToggleCompare?: (speciesId: string) => void;
  onOpenCountryInAtlas?: (isoNumeric: string) => void;
  onOpenParts?: (familyId: string, partId?: string | null) => void;
}

export function SpeciesDetailModal({
  species,
  onClose,
}: SpeciesDetailModalProps) {
  const [selectedPartId, setSelectedPartId] = useState<string>("");

  useEffect(() => {
    if (!species) return;
    const spec = ANATOMY_BY_FAMILY_ID[species.familyId];
    setSelectedPartId(spec?.parts[0]?.id ?? "");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [species, onClose]);

  if (!species) return null;

  const media = getMediaForSpecies(species.id);
  const family = FAMILIES_BY_ID[species.familyId];
  const primaryCountry = COUNTRIES[species.primaryCountry];
  const biome = BIOMES[species.biome];
  const conservation = CONSERVATION_LABELS[species.conservationStatus];
  const isTree = species.domain === "tree";
  const evolutionTimeline = getEvolutionTimeline(species.familyId);

  const anatomySpec = ANATOMY_BY_FAMILY_ID[species.familyId];
  const activePart =
    anatomySpec?.parts.find((p) => p.id === selectedPartId) ??
    anatomySpec?.parts[0];
  const myPartNote = activePart?.variations.find(
    (v) => v.speciesId === species.id
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${species.name} details`}
    >
      <div
        className="editorial-modal relative max-h-[90vh] w-full max-w-3xl overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean Hero Photo */}
        <div className="relative h-64 w-full overflow-hidden bg-[var(--bg-muted)] sm:h-80">
          <img
            src={media.imagePath}
            alt={species.name}
            className="h-full w-full object-cover"
            style={
              species.imageObjectPosition || media.objectPosition
                ? {
                    objectPosition:
                      species.imageObjectPosition || media.objectPosition,
                  }
                : undefined
            }
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close species detail"
            className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quiet Photo Credit */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-6 py-2.5 text-xs text-[var(--text-muted)] sm:px-8">
          <span>
            Photo: {media.author} ({media.license})
          </span>
          <a
            href={media.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] hover:underline"
          >
            Wikimedia source <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* Airy, Generous-Whitespace Content */}
        <div className="space-y-8 p-6 sm:p-8">
          {/* Header & Primary Audit Links */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
              <span>{family?.name}</span>
              <span>·</span>
              <span>
                {primaryCountry?.flag} {primaryCountry?.name}
              </span>
              <span>·</span>
              <span className="text-[var(--accent-primary)]">{biome.label}</span>
              <span>·</span>
              <span>IUCN: {conservation.label}</span>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-bold text-[var(--text-primary)]">
                  {species.name}
                </h2>
                <p className="mt-1 text-sm italic text-[var(--text-muted)]">
                  {species.scientificName}
                  {species.parentSpeciesNote
                    ? ` (${species.parentSpeciesNote})`
                    : ""}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`https://www.iucnredlist.org/search?query=${encodeURIComponent(species.scientificName)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-muted)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  IUCN <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={`https://www.gbif.org/species/search?q=${encodeURIComponent(species.scientificName)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-muted)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  GBIF <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={`https://en.wikipedia.org/wiki/${encodeURIComponent(species.wikiTitle)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-muted)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  Wikipedia <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Why It Evolved This Way */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
              Why this environment shaped it
            </h3>
            <p className="text-[15px] leading-7 text-[var(--text-primary)]">
              {species.whyItDiverged}
            </p>
          </div>

          {/* Key Visual Adaptations (Clean Open List) */}
          <div className="space-y-3 border-t border-[var(--border-subtle)] pt-6">
            <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
              Key traits to spot
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {species.visualClues.map((clue) => (
                <li key={clue} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                  <span>{clue}</span>
                </li>
              ))}
            </ul>
            <p className="pt-1 text-sm text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--text-primary)]">
                Fun fact:{" "}
              </span>
              {species.funFact}
            </p>
          </div>

          {/* Clean 3-Stat Strip */}
          <div className="grid grid-cols-3 gap-4 border-y border-[var(--border-subtle)] py-5">
            {isTree && species.treeVisuals ? (
              <>
                <div>
                  <div className="text-xs text-[var(--text-muted)]">Max height</div>
                  <div className="font-display mt-1 text-xl font-bold text-[var(--text-primary)]">
                    {species.treeVisuals.maxHeightMeters} m
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)]">Max lifespan</div>
                  <div className="font-display mt-1 text-xl font-bold text-[var(--text-primary)]">
                    {species.treeVisuals.maxAgeYears.toLocaleString()} yrs
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)]">Foliage</div>
                  <div className="font-display mt-1 text-xl font-bold capitalize text-[var(--text-primary)]">
                    {species.treeVisuals.foliageType}
                  </div>
                </div>
              </>
            ) : species.animalVisuals ? (
              <>
                <div>
                  <div className="text-xs text-[var(--text-muted)]">Avg weight</div>
                  <div className="font-display mt-1 text-xl font-bold text-[var(--text-primary)]">
                    {species.animalVisuals.weightKg} kg
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)]">Body length</div>
                  <div className="font-display mt-1 text-xl font-bold text-[var(--text-primary)]">
                    {species.animalVisuals.bodyLengthCm} cm
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)]">Lifespan</div>
                  <div className="font-display mt-1 text-xl font-bold text-[var(--text-primary)]">
                    {species.animalVisuals.lifespanYears} yrs
                  </div>
                </div>
              </>
            ) : null}
          </div>

          {/* Famous Characters (if any) */}
          <PopCulturePanel speciesId={species.id} />

          {/* Clean Inline Body Parts Peek */}
          {anatomySpec && activePart && (
            <div className="space-y-3 border-t border-[var(--border-subtle)] pt-6">
              <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                Body part adaptations
              </h3>
              <div className="flex flex-wrap gap-2">
                {anatomySpec.parts.map((part) => {
                  const active = part.id === activePart.id;
                  return (
                    <button
                      key={part.id}
                      type="button"
                      onClick={() => setSelectedPartId(part.id)}
                      style={
                        active
                          ? {
                              backgroundColor: "var(--accent-primary)",
                              color: "var(--accent-primary-text)",
                            }
                          : undefined
                      }
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                        active
                          ? ""
                          : "bg-[var(--bg-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {part.label}
                    </button>
                  );
                })}
              </div>

              {myPartNote && (
                <div className="pt-1">
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {myPartNote.headline}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {myPartNote.whyEvolved}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Clean Evolution Snapshot (Open 3-Column Layout) */}
          {evolutionTimeline && (
            <div className="space-y-3 border-t border-[var(--border-subtle)] pt-6">
              <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                {family?.name} timeline
              </h3>
              <div className="grid gap-4 text-sm sm:grid-cols-3">
                <div className="space-y-1">
                  <div className="font-mono-data text-[11px] font-medium text-[var(--accent-primary)]">
                    {evolutionTimeline.stages[0].timeBadge}
                  </div>
                  <div className="font-semibold text-[var(--text-primary)]">
                    {evolutionTimeline.stages[0].headline}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {evolutionTimeline.stages[0].subjectName}
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="font-mono-data text-[11px] font-medium text-[var(--accent-warm)]">
                    100-200 years ago
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {evolutionTimeline.hundredYearReality}
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="font-mono-data text-[11px] font-medium text-[var(--accent-primary)]">
                    Today
                  </div>
                  <div className="font-semibold text-[var(--text-primary)]">
                    {evolutionTimeline.stages[3].headline}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {evolutionTimeline.stages[3].sizeOrFormBadge}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Native Range Mini Map */}
          <div className="space-y-3 border-t border-[var(--border-subtle)] pt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                Native range
              </h3>
              <span className="text-xs text-[var(--text-muted)]">
                {species.nativeCountries
                  .map((iso) => COUNTRIES[iso]?.name)
                  .filter(Boolean)
                  .join(", ")}
              </span>
            </div>
            <WorldMap
              mode="family"
              compact
              interactive={false}
              species={[species]}
              activeSpeciesId={species.id}
              highlightedCountries={species.nativeCountries}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
