import { geoGraticule10, geoNaturalEarth1, geoPath } from "d3-geo";
import { Minus, Plus, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import worldAtlasRaw from "world-atlas/countries-110m.json";
import { COUNTRIES } from "../data";
import type { SpeciesEntry } from "../types";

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
const MAP_HEIGHT = 490;

export interface WorldMapProps {
  mode: "atlas" | "family" | "game";
  species: SpeciesEntry[];
  activeSpeciesId?: string | null;
  originCoords?: [number, number] | null;
  originLabel?: string | null;
  selectedCountryIso?: string | null;
  highlightedCountries?: string[];
  correctCountryIsos?: string[];
  wrongCountryIso?: string | null;
  guessArc?: { from: [number, number]; to: [number, number] } | null;
  onSelectCountry?: (isoNumeric: string, countryName: string) => void;
  onSelectSpecies?: (species: SpeciesEntry) => void;
  interactive?: boolean;
  compact?: boolean;
}

function normalizeIso(id: string | number | undefined): string {
  if (id === undefined || id === null) return "";
  return String(id).padStart(3, "0");
}

function makeCurve(p1: [number, number], p2: [number, number]): string {
  const midX = (p1[0] + p2[0]) / 2;
  const dist = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
  const lift = Math.min(82, dist * 0.22);
  const midY = (p1[1] + p2[1]) / 2 - lift;
  return `M ${p1[0]} ${p1[1]} Q ${midX} ${midY} ${p2[0]} ${p2[1]}`;
}

export function WorldMap({
  mode,
  species,
  activeSpeciesId,
  originCoords,
  originLabel,
  selectedCountryIso,
  highlightedCountries,
  correctCountryIsos,
  wrongCountryIso,
  guessArc,
  onSelectCountry,
  onSelectSpecies,
  interactive = true,
  compact = false,
}: WorldMapProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState<[number, number]>([0, 0]);
  const [hoveredCountry, setHoveredCountry] = useState<{
    iso: string;
    name: string;
    count: number;
  } | null>(null);
  const [hoveredPin, setHoveredPin] = useState<SpeciesEntry | null>(null);

  const projection = useMemo(() => {
    return geoNaturalEarth1()
      .scale(178)
      .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2 + 18]);
  }, []);

  const pathGenerator = useMemo(() => geoPath(projection), [projection]);
  const graticulePath = useMemo(
    () => pathGenerator(geoGraticule10()) ?? "",
    [pathGenerator]
  );

  const countryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of species) {
      for (const iso of s.nativeCountries) {
        counts.set(iso, (counts.get(iso) ?? 0) + 1);
      }
    }
    return counts;
  }, [species]);

  const highlightedSet = useMemo(
    () => new Set(highlightedCountries ?? []),
    [highlightedCountries]
  );
  const correctSet = useMemo(
    () => new Set(correctCountryIsos ?? []),
    [correctCountryIsos]
  );

  const projectedOrigin = useMemo(() => {
    if (!originCoords) return null;
    const pt = projection(originCoords);
    return pt ? ([pt[0], pt[1]] as [number, number]) : null;
  }, [originCoords, projection]);

  const projectedPins = useMemo(() => {
    if (mode === "game" && !correctCountryIsos?.length) return [];
    return species
      .map((s) => {
        const pt = projection(s.coordinates);
        if (!pt) return null;
        return { species: s, x: pt[0], y: pt[1] };
      })
      .filter(
        (p): p is { species: SpeciesEntry; x: number; y: number } => p !== null
      );
  }, [species, projection, mode, correctCountryIsos]);

  const arcPath = useMemo(() => {
    if (!guessArc) return null;
    const p1 = projection(guessArc.from);
    const p2 = projection(guessArc.to);
    if (!p1 || !p2) return null;
    return {
      d: makeCurve([p1[0], p1[1]], [p2[0], p2[1]]),
      p1,
      p2,
    };
  }, [guessArc, projection]);

  const handleZoomIn = () =>
    setZoom((z) => Math.min(2.6, Number((z + 0.4).toFixed(2))));
  const handleZoomOut = () => {
    setZoom((z) => {
      const next = Math.max(1, Number((z - 0.4).toFixed(2)));
      if (next === 1) setPan([0, 0]);
      return next;
    });
  };
  const handleReset = () => {
    setZoom(1);
    setPan([0, 0]);
  };

  function getCountryFill(iso: string): string {
    if (mode === "game") {
      if (correctSet.has(iso)) return "var(--accent-primary)";
      if (wrongCountryIso && iso === wrongCountryIso) return "#e11d48";
      if (selectedCountryIso === iso) return "var(--accent-warm)";
      if (hoveredCountry?.iso === iso && interactive)
        return "var(--bg-map-land-active)";
      return "var(--bg-map-land)";
    }

    if (selectedCountryIso === iso) {
      return "var(--accent-warm)";
    }

    if (highlightedSet.has(iso)) {
      return "var(--bg-map-land-active)";
    }

    const count = countryCounts.get(iso) ?? 0;
    if (count === 0) return "var(--bg-map-land)";
    if (mode === "family") return "var(--bg-map-land-active)";
    return "var(--bg-map-land-active)";
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-3xl border-2 border-[var(--border-strong)] bg-[var(--bg-map-ocean)] shadow-[0_4px_0_var(--shadow-strong)] select-none ${
        compact ? "aspect-[2.15/1]" : "aspect-[1.88/1]"
      }`}
    >
      <svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className="h-full w-full"
        role="img"
        aria-label="Interactive world spread map"
      >
        <g
          transform={`translate(${MAP_WIDTH / 2 + pan[0]}, ${MAP_HEIGHT / 2 + pan[1]}) scale(${zoom}) translate(${-MAP_WIDTH / 2}, ${-MAP_HEIGHT / 2})`}
          style={{ transition: "transform 220ms ease-out" }}
        >
          {/* Subtle Graticule */}
          <path
            d={graticulePath}
            fill="none"
            stroke="var(--bg-map-stroke)"
            strokeOpacity={0.28}
            strokeWidth={0.55}
            strokeDasharray="2 3"
          />

          {/* Countries */}
          {ALL_COUNTRY_FEATURES.map((feat, idx) => {
            const iso = normalizeIso(feat.id);
            const knownName =
              COUNTRIES[iso]?.name ?? feat.properties?.name ?? "Region";
            const count = countryCounts.get(iso) ?? 0;
            const d = pathGenerator(feat as any);
            if (!d) return null;

            const isHighlighted = highlightedSet.has(iso);
            const isClickable =
              interactive &&
              (mode === "game" || count > 0 || isHighlighted);

            return (
              <path
                key={iso || `c-${idx}`}
                d={d}
                fill={getCountryFill(iso)}
                fillOpacity={
                  mode === "family" && highlightedSet.size > 0 && !isHighlighted
                    ? count > 0
                      ? 0.55
                      : 0.9
                    : hoveredCountry?.iso === iso && isClickable
                    ? 0.85
                    : 0.95
                }
                stroke="var(--bg-map-stroke)"
                strokeWidth={
                  selectedCountryIso === iso || correctSet.has(iso)
                    ? 1.25
                    : 0.55
                }
                className={
                  isClickable
                    ? "cursor-pointer transition-colors duration-150"
                    : "transition-colors duration-150"
                }
                onMouseEnter={() =>
                  setHoveredCountry({ iso, name: knownName, count })
                }
                onMouseLeave={() => setHoveredCountry(null)}
                onClick={() => {
                  if (isClickable && onSelectCountry && iso) {
                    onSelectCountry(iso, knownName);
                  }
                }}
              />
            );
          })}

          {/* Origin -> Species Spread Arcs */}
          {projectedOrigin && mode === "family" && (
            <g className="pointer-events-none">
              {projectedPins.map(({ species: sp, x, y }) => {
                const isActive = sp.id === activeSpeciesId;
                return (
                  <path
                    key={`arc-${sp.id}`}
                    d={makeCurve(projectedOrigin, [x, y])}
                    fill="none"
                    stroke={
                      isActive
                        ? "var(--accent-primary)"
                        : "var(--bg-map-stroke)"
                    }
                    strokeWidth={(isActive ? 2.6 : 1.2) / Math.sqrt(zoom)}
                    strokeOpacity={isActive ? 0.95 : 0.45}
                    strokeDasharray={isActive ? "6 4" : "3 4"}
                  />
                );
              })}

              {/* Origin Marker */}
              <g transform={`translate(${projectedOrigin[0]}, ${projectedOrigin[1]})`}>
                <circle
                  r={11 / Math.sqrt(zoom)}
                  fill="var(--accent-warm)"
                  fillOpacity={0.28}
                />
                <circle
                  r={6.5 / Math.sqrt(zoom)}
                  fill="var(--accent-warm)"
                  stroke="var(--border-strong)"
                  strokeWidth={1.8 / Math.sqrt(zoom)}
                />
                <text
                  y={-12 / Math.sqrt(zoom)}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize={11 / Math.sqrt(zoom)}
                  fontWeight="800"
                >
                  🦴 Origin
                </text>
              </g>
            </g>
          )}

          {/* Geodesic flight arc in game reveal */}
          {arcPath && (
            <g>
              <path
                d={arcPath.d}
                fill="none"
                stroke="var(--accent-warm)"
                strokeWidth={2.4 / zoom}
                strokeDasharray="6 4"
              />
              <circle
                cx={arcPath.p1[0]}
                cy={arcPath.p1[1]}
                r={5 / zoom}
                fill="#e11d48"
                stroke="#fff"
                strokeWidth={1.5 / zoom}
              />
              <circle
                cx={arcPath.p2[0]}
                cy={arcPath.p2[1]}
                r={6 / zoom}
                fill="var(--accent-primary)"
                stroke="#fff"
                strokeWidth={1.8 / zoom}
              />
            </g>
          )}

          {/* Species pins */}
          {projectedPins.map(({ species: sp, x, y }) => {
            const isActive =
              activeSpeciesId === sp.id ||
              (!activeSpeciesId && selectedCountryIso === sp.primaryCountry);
            const isHovered = hoveredPin?.id === sp.id;
            const r =
              (compact ? 5.2 : isActive ? 7.4 : isHovered ? 6.4 : 5.2) /
              Math.sqrt(zoom);
            return (
              <g
                key={sp.id}
                transform={`translate(${x}, ${y})`}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredPin(sp)}
                onMouseLeave={() => setHoveredPin(null)}
                onClick={(e) => {
                  e.stopPropagation();
                  if (onSelectSpecies) {
                    onSelectSpecies(sp);
                  } else if (onSelectCountry) {
                    onSelectCountry(
                      sp.primaryCountry,
                      COUNTRIES[sp.primaryCountry]?.name ?? ""
                    );
                  }
                }}
              >
                <circle
                  r={r + (isActive ? 5 : 2.5) / Math.sqrt(zoom)}
                  fill="var(--accent-primary)"
                  fillOpacity={isActive ? 0.35 : isHovered ? 0.3 : 0.16}
                />
                <circle
                  r={r}
                  fill={
                    isActive
                      ? "var(--accent-primary)"
                      : "var(--bg-surface)"
                  }
                  stroke={
                    isActive
                      ? "var(--border-strong)"
                      : "var(--accent-primary)"
                  }
                  strokeWidth={(isActive ? 2.2 : 2) / Math.sqrt(zoom)}
                />
              </g>
            );
          })}
        </g>
      </svg>

      {/* Hover Tooltip Pill */}
      {(hoveredPin || hoveredCountry) && (
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 flex max-w-[82%] items-center gap-2 rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-surface)]/95 px-3 py-2 text-xs shadow-md backdrop-blur">
          {hoveredPin ? (
            <>
              <span
                className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: "var(--accent-primary)" }}
              />
              <div className="min-w-0">
                <div className="truncate font-extrabold text-[var(--text-primary)]">
                  {COUNTRIES[hoveredPin.primaryCountry]?.flag} {hoveredPin.name}
                </div>
                <div className="truncate text-[11px] font-semibold text-[var(--text-secondary)]">
                  {COUNTRIES[hoveredPin.primaryCountry]?.name} ·{" "}
                  {hoveredPin.variationTagline}
                </div>
              </div>
            </>
          ) : hoveredCountry ? (
            <>
              <span className="text-sm">
                {COUNTRIES[hoveredCountry.iso]?.flag ?? "🗺️"}
              </span>
              <div>
                <div className="font-extrabold text-[var(--text-primary)]">
                  {hoveredCountry.name}
                </div>
                {mode !== "game" ? (
                  <div className="text-[11px] font-semibold text-[var(--text-secondary)]">
                    {hoveredCountry.count > 0
                      ? `${hoveredCountry.count} ${hoveredCountry.count === 1 ? "species" : "species"} here`
                      : "Outside this lineage's native range"}
                  </div>
                ) : (
                  <div className="text-[11px] font-semibold text-[var(--text-secondary)]">
                    {interactive ? "Click to lock in this country" : "Revealed"}
                  </div>
                )}
              </div>
            </>
          ) : null}
        </div>
      )}

      {/* Clean Legend */}
      {!compact && mode !== "game" && (
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-3 rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-surface)]/95 px-3 py-1 text-[11px] font-extrabold text-[var(--text-primary)] shadow-[0_2px_0_var(--shadow-strong)] backdrop-blur">
          {originCoords && (
            <span className="flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full border border-[var(--border-strong)]"
                style={{ backgroundColor: "var(--accent-warm)" }}
              />
              {originLabel ? `Origin: ${originLabel}` : "Origin Ancestor"}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full border border-[var(--border-strong)]"
              style={{ backgroundColor: "var(--accent-primary)" }}
            />
            Living Species (tap pin)
          </span>
        </div>
      )}

      {/* Zoom Controls */}
      {!compact && (
        <div className="absolute right-3 bottom-3 flex flex-col gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 p-1 backdrop-blur">
          <button
            type="button"
            onClick={handleZoomIn}
            title="Zoom in"
            aria-label="Zoom in map"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            title="Zoom out"
            aria-label="Zoom out map"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              onClick={handleReset}
              title="Reset view"
              aria-label="Reset map zoom"
              className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
