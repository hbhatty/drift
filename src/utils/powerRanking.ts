import extinctMediaJson from "../data/extinct-media-manifest.json";
import type {
  Domain,
  ExtinctSpeciesEntry,
  PowerBreakdown,
  PowerTier,
} from "../types";

const EXTINCT_MEDIA = extinctMediaJson as Record<
  string,
  { imagePath: string; author: string; license: string; sourceUrl: string }
>;

export const ANIMAL_STAT_LABELS: [string, string, string, string] = [
  "Size & Mass",
  "Lethality & Weapons",
  "Agility & Speed",
  "Extreme Survival",
];

export const TREE_STAT_LABELS: [string, string, string, string] = [
  "Scale & Height",
  "Longevity",
  "Armor & Resilience",
  "Ecological Power",
];

export function scoreToTier(score: number): PowerTier {
  if (score >= 92) return "S+";
  if (score >= 85) return "S";
  if (score >= 74) return "A";
  if (score >= 60) return "B";
  return "C";
}

export function computeWeightedScore(
  domain: Domain,
  stats: [number, number, number, number]
): number {
  const [s1, s2, s3, s4] = stats;
  if (domain === "animal") {
    return Math.round(s1 * 0.32 + s2 * 0.28 + s3 * 0.2 + s4 * 0.2);
  }
  return Math.round(s1 * 0.26 + s2 * 0.32 + s3 * 0.26 + s4 * 0.16);
}

export function evaluateExtinctPower(ext: ExtinctSpeciesEntry): PowerBreakdown {
  const overall = computeWeightedScore(ext.domain, ext.powerStats);
  return {
    overall,
    tier: scoreToTier(overall),
    statLabels: ext.domain === "animal" ? ANIMAL_STAT_LABELS : TREE_STAT_LABELS,
    stats: ext.powerStats,
    signatureEdge: ext.signatureEdge,
  };
}

export function getExtinctMedia(extId: string) {
  return EXTINCT_MEDIA[extId] ?? null;
}
