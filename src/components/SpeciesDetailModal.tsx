import { Check, ExternalLink, X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  ALL_SPECIES,
  ANATOMY_BY_FAMILY_ID,
  BIOMES,
  CONSERVATION_LABELS,
  COUNTRIES,
  FAMILIES_BY_ID,
  getEvolutionTimeline,
  getMediaForSpecies,
} from "../data";
import type { SpeciesEntry } from "../types";
import { formatCoordinates } from "../utils/geo";
import { evaluateLivingPower } from "../utils/powerRanking";
import {
  AdaptationMeters,
  LeafShapeGlyph,
  TreeCanopySilhouette,
} from "./BotanicalVisuals";
import { PopCulturePanel } from "./PopCultureCast";
import { WorldMap } from "./WorldMap";

interface SpeciesDetailModalProps {
  species: SpeciesEntry | null;
  isCompared: boolean;
  onClose: () => void;
  onSelectSpecies: (species: SpeciesEntry) => void;
  onToggleCompare: (speciesId: string) => void;
  onOpenCountryInAtlas: (isoNumeric: string) => void;
  onOpenParts?: (familyId: string, partId?: string | null) => void;
  onOpenRankings?: (familyId: string) => void;
  onOpenTimeline?: (familyId: string) => void;
}

type SeasonKey = "spring" | "summer" | "autumn" | "winter";

export function SpeciesDetailModal({
  species,
  isCompared,
  onClose,
  onSelectSpecies,
  onToggleCompare,
  onOpenCountryInAtlas,
  onOpenParts,
  onOpenRankings,
  onOpenTimeline,
}: SpeciesDetailModalProps) {
  const [season, setSeason] = useState<SeasonKey>("autumn");
  const [selectedPartId, setSelectedPartId] = useState<string>("");

  useEffect(() => {
    if (!species) return;
    setSeason(species.treeVisuals?.foliageType === "evergreen" ? "summer" : "autumn");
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
  const power = evaluateLivingPower(species);
  const evolutionTimeline = getEvolutionTimeline(species.familyId);

  const countryNeighbors = ALL_SPECIES.filter(
    (s) => s.id !== species.id && s.nativeCountries.includes(species.primaryCountry)
  )
    .sort((a, b) => (a.domain !== species.domain ? -1 : b.domain !== species.domain ? 1 : 0))
    .slice(0, 6);

  const activeTreeColor = isTree
    ? species.treeVisuals!.seasonalPalette[season]
    : "#8ea896";

  const anatomySpec = ANATOMY_BY_FAMILY_ID[species.familyId];
  const activePart =
    anatomySpec?.parts.find((p) => p.id === selectedPartId) ??
    anatomySpec?.parts[0];
  const myPartNote = activePart?.variations.find(
    (v) => v.speciesId === species.id
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${species.name} field sheet`}
    >
      <div
        className="editorial-modal relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean Full-Bleed Photo */}
        <div className="relative h-64 w-full overflow-hidden bg-[var(--bg-muted)] sm:h-80">
          <img
            src={media.imagePath}
            alt={species.name}
            className="h-full w-full object-cover"
            style={
              species.imageObjectPosition || media.objectPosition
                ? { objectPosition: species.imageObjectPosition || media.objectPosition }
                : undefined
            }
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close species detail"
            className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-md bg-black/70 text-white hover:bg-black"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quiet Photo Credit */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-6 py-2 text-[11px] text-[var(--text-muted)]">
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

        <div className="space-y-7 p-6">
          {/* Header Row */}
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
            <div>
              <div className="font-mono-data text-xs text-[var(--text-muted)]">
                {family?.name} · {primaryCountry?.name} ({formatCoordinates(species.coordinates)}) ·{" "}
                {biome.label} · {conservation.label}
              </div>
              <h2 className="font-display mt-1 text-3xl font-normal text-[var(--text-primary)] sm:text-4xl">
                {species.name}
              </h2>
              <p className="font-display text-sm italic text-[var(--text-muted)]">
                {species.scientificName}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {onOpenRankings && (
                <button
                  type="button"
                  onClick={() => onOpenRankings(species.familyId)}
                  className="rounded-md border border-[var(--border-subtle)] px-3 py-1.5 font-mono-data text-xs text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                >
                  Power {power.overall} ({power.tier}) →
                </button>
              )}
              <button
                type="button"
                onClick={() => onToggleCompare(species.id)}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  isCompared
                    ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-page)]"
                    : "border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                }`}
              >
                {isCompared && <Check className="h-3.5 w-3.5" />}
                {isCompared ? "Comparing" : "+ Compare"}
              </button>
            </div>
          </div>

          {/* Why It Evolved */}
          <div className="space-y-3">
            <div>
              <div className="text-xs font-medium text-[var(--text-muted)]">
                Why it evolved into this species
              </div>
              <p className="mt-1.5 text-base leading-relaxed text-[var(--text-primary)]">
                {species.whyItDiverged}
              </p>
            </div>

            {evolutionTimeline && (
              <div className="rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-muted)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[#d1fae5] px-2.5 py-0.5 text-[11px] font-extrabold text-[#065f46]">
                    🕰️ {family?.name} Evolution &amp; 100–200 Years Ago
                  </span>
                  {onOpenTimeline && (
                    <button
                      type="button"
                      onClick={() => onOpenTimeline(species.familyId)}
                      className="text-xs font-extrabold text-[#059669] hover:underline"
                    >
                      Open 4-Era Time Machine →
                    </button>
                  )}
                </div>

                <div className="mt-3 grid gap-2.5 text-xs sm:grid-cols-3">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
                    <div className="font-mono-data text-[10px] font-bold text-[#8b5cf6] uppercase">
                      🦴 {evolutionTimeline.stages[0].timeBadge}
                    </div>
                    <div className="mt-0.5 font-extrabold text-[var(--text-primary)]">
                      {evolutionTimeline.stages[0].headline}
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)]">
                      {evolutionTimeline.stages[0].subjectName} ({evolutionTimeline.stages[0].sizeOrFormBadge})
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
                    <div className="font-mono-data text-[10px] font-bold text-[#d97706] uppercase">
                      📜 100–200 Years Ago
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[var(--text-primary)]">
                      {evolutionTimeline.hundredYearReality}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
                    <div className="font-mono-data text-[10px] font-bold text-[#059669] uppercase">
                      ⚡ Live Evolution Today
                    </div>
                    <div className="mt-0.5 font-extrabold text-[var(--text-primary)]">
                      {evolutionTimeline.stages[3].headline}
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)]">
                      {evolutionTimeline.stages[3].sizeOrFormBadge}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Famous Anime, Movie & Series Characters */}
          <PopCulturePanel speciesId={species.id} />

          {/* Interactive Parts Breakdown */}
          {anatomySpec && activePart && (
            <div className="border-y border-[var(--border-subtle)] py-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-[var(--text-muted)]">
                  Inspect parts of {species.name}
                </span>
                {onOpenParts && (
                  <button
                    type="button"
                    onClick={() => onOpenParts(species.familyId, activePart.id)}
                    className="text-xs font-medium text-[var(--accent-warm)] hover:underline"
                  >
                    Compare {activePart.label} across all {family?.name} →
                  </button>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-4 text-sm">
                {anatomySpec.parts.map((part) => {
                  const active = part.id === activePart.id;
                  return (
                    <button
                      key={part.id}
                      type="button"
                      onClick={() => setSelectedPartId(part.id)}
                      className={`transition-colors ${
                        active
                          ? "font-medium text-[var(--text-primary)] underline decoration-2 underline-offset-4"
                          : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {part.label}
                    </button>
                  );
                })}
              </div>

              {myPartNote && (
                <div className="mt-4">
                  <div className="text-sm font-medium text-[var(--text-primary)]">
                    {myPartNote.headline}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {myPartNote.whyEvolved}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Tree or Animal Specific Details */}
          {isTree && species.treeVisuals ? (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-muted)]">Seasonal foliage</span>
                  <div className="flex gap-3">
                    {(["spring", "summer", "autumn", "winter"] as SeasonKey[]).map(
                      (s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSeason(s)}
                          className={`capitalize ${
                            season === s
                              ? "font-semibold text-[var(--text-primary)] underline underline-offset-4"
                              : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {s}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-around rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5">
                  <div className="flex flex-col items-center">
                    <TreeCanopySilhouette
                      shape={species.treeVisuals.canopyShape}
                      foliageColor={activeTreeColor}
                      trunkColor={species.treeVisuals.barkColors[0]}
                      size={112}
                    />
                    <span className="mt-1 text-[11px] capitalize text-[var(--text-muted)]">
                      {species.treeVisuals.canopyShape.replace("-", " ")} crown
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <LeafShapeGlyph
                      shape={species.treeVisuals.leafShape}
                      color={activeTreeColor}
                      size={52}
                    />
                    <span className="mt-2 max-w-[155px] text-center text-[11px] leading-snug text-[var(--text-secondary)]">
                      {species.treeVisuals.leafDetail}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4 border-b border-[var(--border-subtle)] pb-4">
                  <div>
                    <div className="font-mono-data text-lg text-[var(--text-primary)]">
                      {species.treeVisuals.maxHeightMeters} m
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">Max height</div>
                  </div>
                  <div>
                    <div className="font-mono-data text-lg text-[var(--text-primary)]">
                      {species.treeVisuals.maxAgeYears.toLocaleString("en-CA")}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">Max years</div>
                  </div>
                  <div>
                    <div className="text-lg capitalize text-[var(--text-primary)]">
                      {species.treeVisuals.foliageType}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">Foliage</div>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  <span className="text-[var(--text-muted)]">Bark: </span>
                  {species.treeVisuals.barkDescription}
                </p>

                <AdaptationMeters scores={species.adaptations} />
              </div>
            </div>
          ) : species.animalVisuals ? (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4 border-b border-[var(--border-subtle)] pb-4">
                  <div>
                    <div className="font-mono-data text-lg text-[var(--text-primary)]">
                      {species.animalVisuals.weightKg} kg
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">Avg weight</div>
                  </div>
                  <div>
                    <div className="font-mono-data text-lg text-[var(--text-primary)]">
                      {species.animalVisuals.bodyLengthCm} cm
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">Length</div>
                  </div>
                  <div>
                    <div className="font-mono-data text-lg text-[var(--text-primary)]">
                      {species.animalVisuals.lifespanYears} yr
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">Lifespan</div>
                  </div>
                </div>

                <p className="text-sm text-[var(--text-secondary)]">
                  <span className="text-[var(--text-muted)]">Diet: </span>
                  {species.animalVisuals.diet}
                </p>
                <p className="text-sm text-[var(--text-secondary)]">
                  <span className="text-[var(--text-muted)]">Note: </span>
                  {species.funFact}
                </p>
              </div>

              <AdaptationMeters scores={species.adaptations} />
            </div>
          ) : null}

          {/* Distribution Map */}
          <div>
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="text-[var(--text-muted)]">Native distribution</span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCountryInAtlas(species.primaryCountry);
                }}
                className="font-medium text-[var(--accent-warm)] hover:underline"
              >
                Open {primaryCountry?.name} in Atlas →
              </button>
            </div>
            <WorldMap
              mode="family"
              species={[species]}
              highlightedCountries={species.nativeCountries}
              compact
              interactive={false}
            />
          </div>

          {/* Also Native Here */}
          {countryNeighbors.length > 0 && (
            <div>
              <div className="mb-3 text-xs text-[var(--text-muted)]">
                Also native to {primaryCountry?.name}
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {countryNeighbors.map((other) => (
                  <button
                    key={other.id}
                    type="button"
                    onClick={() => onSelectSpecies(other)}
                    className="flex items-center gap-2.5 rounded-md border border-[var(--border-subtle)] p-2 text-left transition-colors hover:border-[var(--border-strong)]"
                  >
                    <img
                      src={getMediaForSpecies(other.id).imagePath}
                      alt={other.name}
                      className="h-10 w-12 shrink-0 rounded object-cover"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-medium text-[var(--text-primary)]">
                        {other.name}
                      </div>
                      <div className="truncate text-[10px] capitalize text-[var(--text-muted)]">
                        {other.domain}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
