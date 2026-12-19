import { geoGraticule10, geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import worldAtlasRaw from "world-atlas/countries-110m.json";

export interface CountryFeature {
  type: "Feature";
  id?: string | number;
  properties: { name?: string };
  geometry: any;
}

const topology = worldAtlasRaw as unknown as Topology<{
  countries: GeometryCollection<{ name: string }>;
}>;

export const ALL_COUNTRY_FEATURES: CountryFeature[] = (
  feature(topology, topology.objects.countries) as unknown as {
    features: CountryFeature[];
  }
).features;

export function normalizeIso(id: string | number | undefined): string {
  if (id === undefined || id === null) return "";
  return String(id).padStart(3, "0");
}

export function makeCurve(
  p1: [number, number],
  p2: [number, number],
  maxLift = 82
): string {
  const midX = (p1[0] + p2[0]) / 2;
  const dist = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
  const lift = Math.min(maxLift, dist * 0.22);
  const midY = (p1[1] + p2[1]) / 2 - lift;
  return `M ${p1[0]} ${p1[1]} Q ${midX} ${midY} ${p2[0]} ${p2[1]}`;
}

export function createAtlasProjection(
  width: number,
  height: number,
  scale: number,
  yOffset: number
) {
  const projection = geoNaturalEarth1()
    .scale(scale)
    .translate([width / 2, height / 2 + yOffset]);
  const pathGenerator = geoPath(projection);
  const graticulePath = pathGenerator(geoGraticule10()) ?? "";
  return { projection, pathGenerator, graticulePath };
}
