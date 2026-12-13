import {
  Check,
  Crosshair,
  ExternalLink,
  MapPin,
  Scale,
  Sparkles,
  Trees,
  Trophy,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  ALL_SPECIES,
  ANATOMY_BY_FAMILY_ID,
  BIOMES,
  CONSERVATION_LABELS,
  COUNTRIES,
  FAMILIES_BY_ID,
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

  // Other species native to the same primary country (especially opposite domain!)
  const countryNeighbors = ALL_SPECIES.filter(
    (s) =>
      s.id !== species.id && s.nativeCountries.includes(species.primaryCountry)
  )
    .sort((a, b) => {
      // Surface opposite domain first to emphasize Animals + Trees sharing a country!
      const aDiff = a.domain !== species.domain ? 0 : 1;
      const bDiff = b.domain !== species.domain ? 0 : 1;
      return aDiff - bDiff;
    })
    .slice(0, 6);

  const activeTreeColor = isTree
    ? species.treeVisuals!.seasonalPalette[season]
    : "#2d6a4f";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${species.name} field sheet`}
    >
      <div
        className="surface-elevated relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Hero Image & Header */}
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
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/20" />

          {/* Top Controls */}
          <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-black/65 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                {family?.name}
              </span>
              <span
                className="rounded-full px-3 py-1 text-xs font-semibold text-white"
                style={{ backgroundColor: biome.color }}
              >
                {biome.label}
              </span>
              <span
                className="rounded-full px-2.5 py-1 text-[11px] font-semibold text-white"
                style={{ backgroundColor: conservation.color }}
                title={`IUCN status: ${conservation.label}`}
              >
                {species.conservationStatus} · {conservation.label}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close species detail"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm hover:bg-black/85"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Title Overlay */}
          <div className="absolute right-5 bottom-4 left-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-white/85">
                <span>
                  {primaryCountry?.flag} {primaryCountry?.name}
                </span>
                <span>·</span>
                <span className="font-mono-data">{formatCoordinates(species.coordinates)}</span>
              </div>
              <h2 className="font-display mt-0.5 text-2xl font-semibold text-white sm:text-3xl">
                {species.name}
              </h2>
              <p className="font-mono-data text-xs italic text-white/80">
                {species.scientificName}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {onOpenRankings && (
                <button
                  type="button"
                  onClick={() => onOpenRankings(species.familyId)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-2 text-xs font-bold text-white backdrop-blur-sm hover:bg-black/90"
                  title="Open Power Rankings for this lineage"
                >
                  <Trophy className="h-3.5 w-3.5 text-amber-400" />
                  <span className="font-mono-data">{power.tier}</span>
                  <span className="font-mono-data text-zinc-300">· {power.overall}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onToggleCompare(species.id)}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isCompared
                    ? "bg-[var(--accent-sky)] text-zinc-950"
                    : "bg-white/95 text-zinc-950 hover:bg-white"
                }`}
              >
                {isCompared ? <Check className="h-3.5 w-3.5" /> : <Scale className="h-3.5 w-3.5" />}
                {isCompared ? "In Compare Lab" : "Add to Compare"}
              </button>
            </div>
          </div>
        </div>

        {/* Attribution Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-muted)]/50 px-5 py-2 text-[11px] text-[var(--text-muted)]">
          <span>
            Photo: <strong className="text-[var(--text-secondary)]">{media.author}</strong> ({media.license})
          </span>
          <a
            href={media.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[var(--accent-sky)] hover:underline"
          >
            Wikimedia / Wikipedia Source <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* Content Body */}
        <div className="space-y-6 p-5 sm:p-6">
          {/* Evolutionary Divergence Callout */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <div className="text-xs font-semibold tracking-wide text-[var(--accent-sky)] uppercase">
              Why This Variation Looks Like This
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
              {species.whyItDiverged}
            </p>
          </div>

          {/* Clickable Parts Evolution Breakdown for This Species */}
          {(() => {
            const anatomySpec = ANATOMY_BY_FAMILY_ID[species.familyId];
            if (!anatomySpec) return null;
            const activePart =
              anatomySpec.parts.find((p) => p.id === selectedPartId) ??
              anatomySpec.parts[0];
            const myNote = activePart?.variations.find(
              (v) => v.speciesId === species.id
            );
            return (
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
                    <Crosshair className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
                    Click Parts to See Why Each Evolved
                  </span>
                  {onOpenParts && activePart && (
                    <button
                      type="button"
                      onClick={() => onOpenParts(species.familyId, activePart.id)}
                      className="text-xs font-semibold text-[var(--accent-sky)] hover:underline"
                    >
                      Compare {activePart.label} across all {family?.name} →
                    </button>
                  )}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {anatomySpec.parts.map((part) => {
                    const active = part.id === activePart?.id;
                    return (
                      <button
                        key={part.id}
                        type="button"
                        onClick={() => setSelectedPartId(part.id)}
                        className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                          active
                            ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-page)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {part.label}
                      </button>
                    );
                  })}
                </div>
                {myNote && (
                  <div className="mt-3 rounded-xl bg-[var(--bg-muted)]/60 p-3">
                    <div className="text-xs font-semibold text-[var(--text-primary)]">
                      {myNote.headline}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {myNote.whyEvolved}
                    </p>
                  </div>
                )}
              </div>
            );
          })()}

          {/* Domain-Specific Visual Panel */}
          {isTree && species.treeVisuals ? (
            <div className="grid gap-4 md:grid-cols-2">
              {/* Interactive Seasonal Canopy & Leaf Visualizer */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
                    Canopy & Seasonal Morph
                  </span>
                  <span className="rounded-full bg-[var(--bg-muted)] px-2 py-0.5 text-[10px] font-semibold capitalize text-[var(--text-secondary)]">
                    {species.treeVisuals.foliageType}
                  </span>
                </div>

                {/* Season Toggle Pills */}
                <div className="mt-3 flex gap-1.5">
                  {(["spring", "summer", "autumn", "winter"] as SeasonKey[]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSeason(s)}
                      className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium capitalize transition-colors ${
                        season === s
                          ? "bg-[var(--text-primary)] text-[var(--bg-page)]"
                          : "bg-[var(--bg-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-white/40"
                        style={{ backgroundColor: species.treeVisuals!.seasonalPalette[s] }}
                      />
                      {s}
                    </button>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-around gap-4">
                  <div className="flex flex-col items-center">
                    <TreeCanopySilhouette
                      shape={species.treeVisuals.canopyShape}
                      foliageColor={activeTreeColor}
                      trunkColor={species.treeVisuals.barkColors[0]}
                      size={122}
                    />
                    <span className="mt-1 text-[11px] font-medium capitalize text-[var(--text-muted)]">
                      {species.treeVisuals.canopyShape.replace("-", " ")} crown
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <LeafShapeGlyph
                      shape={species.treeVisuals.leafShape}
                      color={activeTreeColor}
                      size={56}
                    />
                    <span className="mt-2 max-w-[155px] text-center text-[11px] leading-snug text-[var(--text-secondary)]">
                      {species.treeVisuals.leafDetail}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bark, Height, Age & Climate */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-xl bg-[var(--bg-muted)]/60 p-2.5 text-center">
                    <div className="font-mono-data text-base font-bold text-[var(--text-primary)]">
                      {species.treeVisuals.maxHeightMeters} m
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)]">Max Height</div>
                  </div>
                  <div className="rounded-xl bg-[var(--bg-muted)]/60 p-2.5 text-center">
                    <div className="font-mono-data text-base font-bold text-[var(--text-primary)]">
                      {species.treeVisuals.maxAgeYears.toLocaleString("en-CA")}
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)]">Max Age (yrs)</div>
                  </div>
                  <div className="rounded-xl bg-[var(--bg-muted)]/60 p-2.5 text-center">
                    <div className="font-mono-data text-base font-bold text-[var(--text-primary)]">
                      {Math.round(species.treeVisuals.maxHeightMeters / 1.8)}×
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)]">Human Height</div>
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[var(--text-secondary)]">
                    <span>Bark Texture & Palette</span>
                    <div className="flex gap-1">
                      {species.treeVisuals.barkColors.map((hex, i) => (
                        <span
                          key={`${hex}-${i}`}
                          className="h-4 w-4 rounded-full border border-black/20"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {species.treeVisuals.barkDescription}
                  </p>
                </div>

                <AdaptationMeters scores={species.adaptations} />
              </div>
            </div>
          ) : species.animalVisuals ? (
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-xl bg-[var(--bg-muted)]/60 p-2.5 text-center">
                    <div className="font-mono-data text-base font-bold text-[var(--text-primary)]">
                      {species.animalVisuals.weightKg} kg
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)]">Avg Weight</div>
                  </div>
                  <div className="rounded-xl bg-[var(--bg-muted)]/60 p-2.5 text-center">
                    <div className="font-mono-data text-base font-bold text-[var(--text-primary)]">
                      {species.animalVisuals.bodyLengthCm} cm
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)]">Body Length</div>
                  </div>
                  <div className="rounded-xl bg-[var(--bg-muted)]/60 p-2.5 text-center">
                    <div className="font-mono-data text-base font-bold text-[var(--text-primary)]">
                      {species.animalVisuals.lifespanYears} yrs
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)]">Wild Lifespan</div>
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[var(--text-secondary)]">
                    <span>Coat / Plumage Palette</span>
                    <div className="flex gap-1.5">
                      {species.animalVisuals.coatColors.map((hex, i) => (
                        <span
                          key={`${hex}-${i}`}
                          className="h-4 w-4 rounded-full border border-black/20"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-[var(--text-primary)]">
                    <strong>Signature Trait:</strong> {species.animalVisuals.distinctiveFeature}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    <strong>Diet:</strong> {species.animalVisuals.diet}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <div className="mb-3 text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
                  Climate Adaptation Profile
                </div>
                <AdaptationMeters scores={species.adaptations} />
              </div>
            </div>
          ) : null}

          {/* Visual Clues & Fun Fact */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <div className="mb-2 text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
                How to Spot This Variation
              </div>
              <ul className="space-y-2 text-sm text-[var(--text-primary)]">
                {species.visualClues.map((clue) => (
                  <li key={clue} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-sky)]" />
                    <span>{clue}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--accent-amber-soft)] p-4">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--accent-amber)] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Field Note
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                  {species.funFact}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {species.nativeCountries.map((iso) => {
                  const c = COUNTRIES[iso];
                  if (!c) return null;
                  return (
                    <button
                      key={iso}
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenCountryInAtlas(iso);
                      }}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                    >
                      <span>{c.flag}</span>
                      <span>{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mini Distribution Map */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-sky)]" />
                Native Distribution
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCountryInAtlas(species.primaryCountry);
                }}
                className="text-xs font-semibold text-[var(--accent-sky)] hover:underline"
              >
                Open {primaryCountry?.name} in World Atlas →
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

          {/* Also Native Here Cross-links */}
          {countryNeighbors.length > 0 && (
            <div>
              <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
                <Trees className="h-3.5 w-3.5 text-[var(--accent-sky)]" />
                Also Native to {primaryCountry?.flag} {primaryCountry?.name}
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {countryNeighbors.map((other) => {
                  const otherMedia = getMediaForSpecies(other.id);
                  return (
                    <button
                      key={other.id}
                      type="button"
                      onClick={() => onSelectSpecies(other)}
                      className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-left transition-colors hover:border-[var(--border-strong)]"
                    >
                      <img
                        src={otherMedia.imagePath}
                        alt={other.name}
                        className="h-11 w-11 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold text-[var(--text-primary)]">
                          {other.name}
                        </div>
                        <div className="truncate text-[10px] capitalize text-[var(--text-muted)]">
                          {other.domain} · {FAMILIES_BY_ID[other.familyId]?.name}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
