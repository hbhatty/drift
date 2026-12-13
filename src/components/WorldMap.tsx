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

export function WorldMap({
  mode,
  species,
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
  const graticulePath = useMemo(() => pathGenerator(geoGraticule10()) ?? "", [pathGenerator]);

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
  const correctSet = useMemo(() => new Set(correctCountryIsos ?? []), [correctCountryIsos]);

  const projectedPins = useMemo(() => {
    if (mode === "game" && !correctCountryIsos?.length) return [];
    return species
      .map((s) => {
        const pt = projection(s.coordinates);
        if (!pt) return null;
        return { species: s, x: pt[0], y: pt[1] };
      })
      .filter((p): p is { species: SpeciesEntry; x: number; y: number } => p !== null);
  }, [species, projection, mode, correctCountryIsos]);

  const arcPath = useMemo(() => {
    if (!guessArc) return null;
    const p1 = projection(guessArc.from);
    const p2 = projection(guessArc.to);
    if (!p1 || !p2) return null;
    const midX = (p1[0] + p2[0]) / 2;
    const midY = (p1[1] + p2[1]) / 2 - Math.min(90, Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) * 0.25);
    return {
      d: `M ${p1[0]} ${p1[1]} Q ${midX} ${midY} ${p2[0]} ${p2[1]}`,
      p1,
      p2,
    };
  }, [guessArc, projection]);

  const handleZoomIn = () => setZoom((z) => Math.min(2.6, Number((z + 0.4).toFixed(2))));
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
      if (correctSet.has(iso)) return "#10b981";
      if (wrongCountryIso && iso === wrongCountryIso) return "#f43f5e";
      if (selectedCountryIso === iso) return "#facc15";
      if (hoveredCountry?.iso === iso && interactive) return "#93c5fd";
      return "var(--bg-map-land)";
    }

    if (selectedCountryIso === iso) {
      return "#facc15";
    }

    if (highlightedSet.has(iso)) {
      return "#60a5fa";
    }

    const count = countryCounts.get(iso) ?? 0;
    if (count === 0) return "var(--bg-map-land)";
    if (mode === "family") return "#93c5fd";
    if (count >= 8) return "#38bdf8";
    if (count >= 4) return "#7dd3fc";
    return "#bae6fd";
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-3xl border-[2.5px] border-[var(--border-strong)] bg-[var(--bg-map-ocean)] shadow-[0_5px_0_var(--border-strong)] select-none ${
        compact ? "aspect-[2.15/1]" : "aspect-[1.95/1]"
      }`}
    >
      <svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className="h-full w-full"
        role="img"
        aria-label="Interactive world distribution map"
      >
        <g
          transform={`translate(${MAP_WIDTH / 2 + pan[0]}, ${MAP_HEIGHT / 2 + pan[1]}) scale(${zoom}) translate(${-MAP_WIDTH / 2}, ${-MAP_HEIGHT / 2})`}
          style={{ transition: "transform 220ms ease-out" }}
        >
          {/* Graticule grid */}
          <path
            d={graticulePath}
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth={0.55}
            strokeDasharray="2 3"
          />

          {/* Countries */}
          {ALL_COUNTRY_FEATURES.map((feat, idx) => {
            const iso = normalizeIso(feat.id);
            const knownName = COUNTRIES[iso]?.name ?? feat.properties?.name ?? "Region";
            const count = countryCounts.get(iso) ?? 0;
            const d = pathGenerator(feat as any);
            if (!d) return null;

            const isClickable =
              interactive &&
              (mode === "game" || count > 0 || highlightedSet.has(iso));

            return (
              <path
                key={iso || `c-${idx}`}
                d={d}
                fill={getCountryFill(iso)}
                fillOpacity={
                  hoveredCountry?.iso === iso && isClickable ? 0.92 : 0.95
                }
                stroke="var(--bg-map-stroke)"
                strokeWidth={selectedCountryIso === iso || correctSet.has(iso) ? 1.25 : 0.55}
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

          {/* Geodesic flight arc in game reveal */}
          {arcPath && (
            <g>
              <path
                d={arcPath.d}
                fill="none"
                stroke="#f59e0b"
                strokeWidth={2.4 / zoom}
                strokeDasharray="6 4"
              />
              <circle
                cx={arcPath.p1[0]}
                cy={arcPath.p1[1]}
                r={5 / zoom}
                fill="#dc4c3e"
                stroke="#fff"
                strokeWidth={1.5 / zoom}
              />
              <circle
                cx={arcPath.p2[0]}
                cy={arcPath.p2[1]}
                r={6 / zoom}
                fill="#16a34a"
                stroke="#fff"
                strokeWidth={1.8 / zoom}
              />
            </g>
          )}

          {/* Species pins in atlas / family mode */}
          {projectedPins.map(({ species: sp, x, y }) => {
            const isTree = sp.domain === "tree";
            const isSelected = selectedCountryIso === sp.primaryCountry;
            const r = (compact ? 5.2 : isSelected ? 6.2 : 4.5) / Math.sqrt(zoom);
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
                  r={r + 2.5 / Math.sqrt(zoom)}
                  fill={isTree ? "#10b981" : "#ff5c28"}
                  fillOpacity={hoveredPin?.id === sp.id ? 0.45 : 0.25}
                />
                <circle
                  r={r}
                  fill={isTree ? "#10b981" : "#ff5c28"}
                  stroke="#1b1826"
                  strokeWidth={1.5 / Math.sqrt(zoom)}
                />
              </g>
            );
          })}
        </g>
      </svg>

      {/* Hover Tooltip Pill */}
      {(hoveredPin || hoveredCountry) && (
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/95 px-3 py-2 text-xs shadow-md backdrop-blur">
          {hoveredPin ? (
            <>
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: hoveredPin.domain === "tree" ? "#10b981" : "#ff5c28",
                }}
              />
              <div>
                <div className="font-semibold text-[var(--text-primary)]">
                  {COUNTRIES[hoveredPin.primaryCountry]?.flag} {hoveredPin.name}
                </div>
                <div className="text-[11px] text-[var(--text-secondary)]">
                  {COUNTRIES[hoveredPin.primaryCountry]?.name} · {hoveredPin.variationTagline}
                </div>
              </div>
            </>
          ) : hoveredCountry ? (
            <>
              <span className="text-sm">{COUNTRIES[hoveredCountry.iso]?.flag ?? "🗺️"}</span>
              <div>
                <div className="font-semibold text-[var(--text-primary)]">
                  {hoveredCountry.name}
                </div>
                {mode !== "game" ? (
                  <div className="text-[11px] text-[var(--text-secondary)]">
                    {hoveredCountry.count > 0
                      ? `${hoveredCountry.count} tracked ${hoveredCountry.count === 1 ? "variation" : "variations"} — click to explore`
                      : "No tracked variations in this filter"}
                  </div>
                ) : (
                  <div className="text-[11px] text-[var(--text-secondary)]">
                    {interactive ? "Click to lock in this country" : "Country revealed"}
                  </div>
                )}
              </div>
            </>
          ) : null}
        </div>
      )}

      {/* Legend */}
      {!compact && mode !== "game" && (
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-3 rounded-2xl border-2 border-[#1b1826] bg-white px-3 py-1 text-[11px] font-extrabold text-[#1b1826] shadow-[0_2px_0_#1b1826]">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border border-[#1b1826] bg-[#ff5c28]" />
            Animal
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border border-[#1b1826] bg-[#10b981]" />
            Tree
          </span>
        </div>
      )}

      {/* Zoom Controls */}
      {!compact && (
        <div className="absolute right-3 bottom-3 flex flex-col gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 p-1 backdrop-blur">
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
