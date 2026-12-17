import { geoGraticule10, geoNaturalEarth1, geoPath } from "d3-geo";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import worldAtlasRaw from "world-atlas/countries-110m.json";
import {
  BIOMES,
  COUNTRIES,
  SPECIES_BY_ID,
  getMediaForSpecies,
} from "../data";
import type { LineageSpreadTimeline } from "../data/spreadTimelines";
import type { ExtinctSpeciesEntry, SpeciesEntry } from "../types";
import { getExtinctMedia } from "../utils/powerRanking";

interface CountryFeature {
  type: "Feature";
  id?: string | number;
  properties: { name?: string };
  geometry: any;
}

const topology = worldAtlasRaw as unknown as Topology<{
  countries: GeometryCollection<{ name: string }>;
}>;

const ALL_COUNTRY_FEATURES = (
  feature(topology, topology.objects.countries) as unknown as {
    features: CountryFeature[];
  }
).features;

const MAP_WIDTH = 960;
const MAP_HEIGHT = 445;

function normalizeIso(id: string | number | undefined): string {
  if (id === undefined || id === null) return "";
  return String(id).padStart(3, "0");
}

function makeCurve(p1: [number, number], p2: [number, number]): string {
  const midX = (p1[0] + p2[0]) / 2;
  const dist = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
  const lift = Math.min(76, dist * 0.22);
  const midY = (p1[1] + p2[1]) / 2 - lift;
  return `M ${p1[0]} ${p1[1]} Q ${midX} ${midY} ${p2[0]} ${p2[1]}`;
}

interface SpreadTimelineViewProps {
  timeline: LineageSpreadTimeline;
  extinctRelatives?: ExtinctSpeciesEntry[];
  onSelectSpecies: (species: SpeciesEntry) => void;
  onSelectExtinct?: (extinct: ExtinctSpeciesEntry) => void;
}

export function SpreadTimelineView({
  timeline,
  extinctRelatives = [],
  onSelectSpecies,
  onSelectExtinct,
}: SpreadTimelineViewProps) {
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(false);
  const [hoveredSpeciesId, setHoveredSpeciesId] = useState<string | null>(null);

  const totalSteps = timeline.steps.length;
  const activeStep = timeline.steps[stepIndex] ?? timeline.steps[0];

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= totalSteps - 1) {
          setPlaying(false);
          return totalSteps - 1;
        }
        return prev + 1;
      });
    }, 2800);
    return () => window.clearInterval(id);
  }, [playing, totalSteps]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        setPlaying(false);
        setStepIndex((prev) => Math.min(totalSteps - 1, prev + 1));
      } else if (e.key === "ArrowLeft") {
        setPlaying(false);
        setStepIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [totalSteps]);

  const projection = useMemo(() => {
    return geoNaturalEarth1()
      .scale(172)
      .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2 + 16]);
  }, []);

  const pathGenerator = useMemo(() => geoPath(projection), [projection]);
  const graticulePath = useMemo(
    () => pathGenerator(geoGraticule10()) ?? "",
    [pathGenerator]
  );

  const projectedOrigin = useMemo(() => {
    const pt = projection(timeline.originCoords);
    return pt ? ([pt[0], pt[1]] as [number, number]) : null;
  }, [timeline.originCoords, projection]);

  const { pastMovements, currentMovements, totalSpeciesCount, emergedCount } =
    useMemo(() => {
      let total = 0;
      for (const s of timeline.steps) total += s.movements.length;

      const past: Array<{
        species: SpeciesEntry;
        from: [number, number];
        to: [number, number];
      }> = [];
      const current: Array<{
        species: SpeciesEntry;
        from: [number, number];
        to: [number, number];
        movementLabel: string;
        trigger: string;
      }> = [];

      timeline.steps.forEach((step, idx) => {
        if (idx > stepIndex) return;
        for (const m of step.movements) {
          const sp = SPECIES_BY_ID[m.speciesId];
          if (!sp) continue;
          const pFrom = projection(m.fromCoords);
          const pTo = projection(sp.coordinates);
          if (!pFrom || !pTo) continue;
          if (idx < stepIndex) {
            past.push({
              species: sp,
              from: [pFrom[0], pFrom[1]],
              to: [pTo[0], pTo[1]],
            });
          } else {
            current.push({
              species: sp,
              from: [pFrom[0], pFrom[1]],
              to: [pTo[0], pTo[1]],
              movementLabel: m.movementLabel,
              trigger: m.trigger,
            });
          }
        }
      });

      return {
        pastMovements: past,
        currentMovements: current,
        totalSpeciesCount: total,
        emergedCount: past.length + current.length,
      };
    }, [timeline.steps, stepIndex, projection]);

  const activeCountries = useMemo(() => {
    const set = new Set<string>();
    const targetList = hoveredSpeciesId
      ? [SPECIES_BY_ID[hoveredSpeciesId]].filter(Boolean)
      : currentMovements.map((c) => c.species);
    for (const sp of targetList) {
      if (!sp) continue;
      for (const iso of sp.nativeCountries) set.add(iso);
    }
    return set;
  }, [currentMovements, hoveredSpeciesId]);

  const pastCountries = useMemo(() => {
    const set = new Set<string>();
    for (const p of pastMovements) {
      for (const iso of p.species.nativeCountries) set.add(iso);
    }
    return set;
  }, [pastMovements]);

  return (
    <div className="animate-pop space-y-8">
      {/* UNIFIED MAP + PLAYER INSTRUMENT (One seamless frame!) */}
      <div className="bubbly-card overflow-hidden">
        {/* Map Canvas */}
        <div className="relative bg-[var(--bg-map-ocean)]">
          <svg
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            className="aspect-[2.25/1] w-full"
            role="img"
            aria-label="Species spread timeline world map"
          >
            <path
              d={graticulePath}
              fill="none"
              stroke="var(--bg-map-stroke)"
              strokeOpacity={0.2}
              strokeWidth={0.5}
              strokeDasharray="2 3"
            />

            {ALL_COUNTRY_FEATURES.map((feat, idx) => {
              const iso = normalizeIso(feat.id);
              const d = pathGenerator(feat as any);
              if (!d) return null;
              const isActive = activeCountries.has(iso);
              const isPast = pastCountries.has(iso);
              return (
                <path
                  key={iso || `c-${idx}`}
                  d={d}
                  fill={
                    isActive || isPast
                      ? "var(--bg-map-land-active)"
                      : "var(--bg-map-land)"
                  }
                  fillOpacity={isActive ? 0.95 : isPast ? 0.4 : 0.92}
                  stroke="var(--bg-map-stroke)"
                  strokeWidth={0.5}
                  className="transition-all duration-300"
                />
              );
            })}

            {pastMovements.map((p) => (
              <path
                key={`past-arc-${p.species.id}`}
                d={makeCurve(p.from, p.to)}
                fill="none"
                stroke="var(--accent-primary)"
                strokeWidth={1.25}
                strokeOpacity={0.28}
                strokeDasharray="3 4"
              />
            ))}

            {currentMovements.map((c) => (
              <path
                key={`cur-arc-${c.species.id}`}
                d={makeCurve(c.from, c.to)}
                fill="none"
                stroke="var(--accent-primary)"
                strokeWidth={2.5}
                strokeOpacity={0.95}
                strokeDasharray="6 4"
              />
            ))}

            {projectedOrigin && (
              <g transform={`translate(${projectedOrigin[0]}, ${projectedOrigin[1]})`}>
                <circle
                  r={stepIndex === 0 ? 15 : 10}
                  fill="var(--accent-warm)"
                  fillOpacity={stepIndex === 0 ? 0.35 : 0.22}
                />
                <circle
                  r={6.5}
                  fill="var(--accent-warm)"
                  stroke="var(--bg-surface)"
                  strokeWidth={2}
                />
                <text
                  y={-13}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize={12}
                  fontWeight="700"
                >
                  Origin ({timeline.originName})
                </text>
              </g>
            )}

            {pastMovements.map((p) => (
              <g
                key={`past-pin-${p.species.id}`}
                transform={`translate(${p.to[0]}, ${p.to[1]})`}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredSpeciesId(p.species.id)}
                onMouseLeave={() => setHoveredSpeciesId(null)}
                onClick={() => onSelectSpecies(p.species)}
              >
                <circle
                  r={4.8}
                  fill="var(--bg-surface)"
                  stroke="var(--accent-primary)"
                  strokeWidth={2}
                />
              </g>
            ))}

            {currentMovements.map((c) => (
              <g
                key={`cur-pin-${c.species.id}`}
                transform={`translate(${c.to[0]}, ${c.to[1]})`}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredSpeciesId(c.species.id)}
                onMouseLeave={() => setHoveredSpeciesId(null)}
                onClick={() => onSelectSpecies(c.species)}
              >
                <circle
                  r={13}
                  fill="var(--accent-primary)"
                  fillOpacity={0.28}
                />
                <circle
                  r={7}
                  fill="var(--accent-primary)"
                  stroke="var(--bg-surface)"
                  strokeWidth={2.2}
                />
                <text
                  y={-13}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize={11.5}
                  fontWeight="700"
                >
                  {c.species.name}
                </text>
              </g>
            ))}
          </svg>

          {/* Subtle Top-Left Floating Status Pill */}
          <div className="absolute top-3.5 left-3.5 flex items-center gap-2 rounded-full bg-[var(--bg-surface)]/92 px-3.5 py-1.5 text-xs shadow-xs backdrop-blur-sm">
            <span className="font-mono-data font-semibold text-[var(--accent-primary)]">
              {activeStep.timeLabel}
            </span>
            <span className="text-[var(--text-muted)]">·</span>
            <span className="text-[var(--text-secondary)]">
              {emergedCount} / {totalSpeciesCount} species
            </span>
          </div>
        </div>

        {/* Docked Video-Player Style Controls & Timeline Scrubber */}
        <div className="space-y-3 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  if (playing) {
                    setPlaying(false);
                  } else {
                    if (stepIndex >= totalSteps - 1) setStepIndex(0);
                    setPlaying(true);
                  }
                }}
                style={{
                  backgroundColor: "var(--accent-primary)",
                  color: "var(--accent-primary-text)",
                }}
                className="flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90"
              >
                {playing ? (
                  <>
                    <Pause className="h-3.5 w-3.5" /> Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" /> Play
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStepIndex((p) => Math.max(0, p - 1));
                }}
                disabled={stepIndex === 0}
                aria-label="Previous time step"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)] disabled:opacity-35"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStepIndex((p) => Math.min(totalSteps - 1, p + 1));
                }}
                disabled={stepIndex === totalSteps - 1}
                aria-label="Next time step"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)] disabled:opacity-35"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              {stepIndex > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setStepIndex(0);
                  }}
                  aria-label="Restart timeline"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex-1 min-w-[200px]">
              <input
                type="range"
                min={0}
                max={totalSteps - 1}
                step={1}
                value={stepIndex}
                aria-label="Scrub species spread timeline"
                onChange={(e) => {
                  setPlaying(false);
                  setStepIndex(Number(e.target.value));
                }}
                className="h-1.5 w-full cursor-pointer accent-[var(--accent-primary)]"
              />
            </div>

            <span className="hidden text-xs text-[var(--text-muted)] md:inline">
              {activeStep.epoch}
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {timeline.steps.map((s, idx) => {
              const active = idx === stepIndex;
              const reached = idx <= stepIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setStepIndex(idx);
                  }}
                  className={`rounded-lg px-1 py-1 font-mono-data text-[11px] transition-colors ${
                    active
                      ? "bg-[var(--accent-soft)] font-semibold text-[var(--accent-soft-text)]"
                      : reached
                      ? "font-medium text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
                      : "text-[var(--text-muted)] hover:bg-[var(--bg-muted)]"
                  }`}
                >
                  {s.shortTick}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Story + Newly Emerged Species for Active Step */}
      <div className="space-y-5">
        <div className="max-w-3xl space-y-2">
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            {activeStep.headline}
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {activeStep.summary}
          </p>
        </div>

        {currentMovements.length === 0 ? (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <p className="text-sm text-[var(--text-secondary)]">
              Starting point in {timeline.originName}. Press{" "}
              <strong className="text-[var(--text-primary)]">Play</strong> or
              step forward to watch each otter branch spread across continents.
            </p>
            <button
              type="button"
              onClick={() => setStepIndex(1)}
              style={{
                backgroundColor: "var(--accent-primary)",
                color: "var(--accent-primary-text)",
              }}
              className="rounded-full px-4 py-2 text-xs font-semibold"
            >
              First Split (~7-8M yrs ago) →
            </button>
          </div>
        ) : (
          <div
            className={`grid gap-6 ${
              currentMovements.length === 1
                ? "max-w-xl"
                : currentMovements.length === 2
                ? "sm:grid-cols-2"
                : "sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {currentMovements.map((item) => {
              const sp = item.species;
              const media = getMediaForSpecies(sp.id);
              const country = COUNTRIES[sp.primaryCountry];
              const biome = BIOMES[sp.biome];
              return (
                <article
                  key={sp.id}
                  onClick={() => onSelectSpecies(sp)}
                  onMouseEnter={() => setHoveredSpeciesId(sp.id)}
                  onMouseLeave={() => setHoveredSpeciesId(null)}
                  className="bubbly-card group flex cursor-pointer flex-col overflow-hidden transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-muted)]">
                    <img
                      src={media.imagePath}
                      alt={sp.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-3 left-3 rounded-full bg-[var(--bg-surface)]/92 px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] backdrop-blur-sm">
                      {country?.flag} {country?.name}
                    </div>
                  </div>
                  <div className="space-y-2.5 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-medium text-[var(--accent-soft-text)]">
                        {item.movementLabel}
                      </span>
                      <span className="text-[var(--text-muted)]">
                        {biome?.shortLabel}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                        {sp.name}
                      </h3>
                      <p className="text-xs italic text-[var(--text-muted)]">
                        {sp.scientificName}
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.trigger}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Quiet Lost Relatives Row (folded cleanly here so no duplicate tab needed) */}
      {extinctRelatives.length > 0 && onSelectExtinct && (
        <div className="space-y-3 border-t border-[var(--border-subtle)] pt-6">
          <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
            Extinct relatives along the way
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {extinctRelatives.map((ext) => {
              const extMedia = getExtinctMedia(ext.id);
              return (
                <button
                  key={ext.id}
                  type="button"
                  onClick={() => onSelectExtinct(ext)}
                  className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-left transition-colors hover:border-[var(--accent-primary)]"
                >
                  <div className="h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-[var(--bg-muted)]">
                    {extMedia ? (
                      <img
                        src={extMedia.imagePath}
                        alt={ext.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xl">
                        🦴
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-mono-data text-[11px] text-[var(--accent-primary)]">
                      {ext.eraLabel}
                    </div>
                    <div className="font-display truncate text-sm font-bold text-[var(--text-primary)]">
                      {ext.name}
                    </div>
                    <div className="truncate text-xs text-[var(--text-muted)]">
                      {ext.sizeHeadline}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Auditable Science Sources Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
        <p className="max-w-2xl leading-relaxed">{timeline.note}</p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={timeline.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[var(--accent-primary)] hover:underline"
          >
            {timeline.sourceLabel} <ExternalLink className="h-3 w-3" />
          </a>
          {timeline.secondarySourceUrl && timeline.secondarySourceLabel && (
            <a
              href={timeline.secondarySourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[var(--accent-primary)] hover:underline"
            >
              {timeline.secondarySourceLabel} <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
