import type { SpeciesEntry } from "../types";

const EARTH_RADIUS_KM = 6371;

export function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

/**
 * Great-circle Haversine distance in kilometers between two [lng, lat] points.
 */
export function haversineKm(a: [number, number], b: [number, number]): number {
  const [lng1, lat1] = a;
  const [lng2, lat2] = b;
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * sinLng * sinLng;
  return Math.round(2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h))));
}

export function formatDistanceKm(km: number): string {
  if (km < 1000) return `${km} km`;
  return `${km.toLocaleString("en-CA")} km`;
}

export function formatLatitude(lat: number): string {
  const abs = Math.abs(lat).toFixed(1);
  if (Math.abs(lat) < 0.05) return "0.0° Eq";
  return `${abs}° ${lat >= 0 ? "N" : "S"}`;
}

export function formatCoordinates([lng, lat]: [number, number]): string {
  const latStr = `${Math.abs(lat).toFixed(1)}°${lat >= 0 ? "N" : "S"}`;
  const lngStr = `${Math.abs(lng).toFixed(1)}°${lng >= 0 ? "E" : "W"}`;
  return `${latStr}, ${lngStr}`;
}

export function getSpeciesForCountry(
  species: SpeciesEntry[],
  isoNumeric: string
): { primary: SpeciesEntry[]; all: SpeciesEntry[] } {
  const primary = species.filter((s) => s.primaryCountry === isoNumeric);
  const all = species.filter((s) => s.nativeCountries.includes(isoNumeric));
  return { primary, all };
}

export function buildCountrySpeciesIndex(
  species: SpeciesEntry[]
): Map<string, SpeciesEntry[]> {
  const map = new Map<string, SpeciesEntry[]>();
  for (const entry of species) {
    for (const iso of entry.nativeCountries) {
      const list = map.get(iso);
      if (list) {
        list.push(entry);
      } else {
        map.set(iso, [entry]);
      }
    }
  }
  return map;
}
