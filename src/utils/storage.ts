import type { GameMode, JournalProgress } from "../types";

const STORAGE_KEY = "wildbranch_journal_v1";

export const DEFAULT_PROGRESS: JournalProgress = {
  discoveredIds: [],
  bestScores: {
    "where-in-world": 0,
    "variation-showdown": 0,
    "biome-detective": 0,
  },
  gamesPlayed: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  bestStreak: 0,
};

export function loadProgress(): JournalProgress {
  if (typeof window === "undefined") return { ...DEFAULT_PROGRESS, bestScores: { ...DEFAULT_PROGRESS.bestScores } };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS, bestScores: { ...DEFAULT_PROGRESS.bestScores } };
    const parsed = JSON.parse(raw) as Partial<JournalProgress>;
    return {
      discoveredIds: Array.isArray(parsed.discoveredIds) ? parsed.discoveredIds : [],
      bestScores: {
        "where-in-world": parsed.bestScores?.["where-in-world"] ?? 0,
        "variation-showdown": parsed.bestScores?.["variation-showdown"] ?? 0,
        "biome-detective": parsed.bestScores?.["biome-detective"] ?? 0,
      },
      gamesPlayed: parsed.gamesPlayed ?? 0,
      totalCorrect: parsed.totalCorrect ?? 0,
      totalAnswered: parsed.totalAnswered ?? 0,
      bestStreak: parsed.bestStreak ?? 0,
    };
  } catch {
    return { ...DEFAULT_PROGRESS, bestScores: { ...DEFAULT_PROGRESS.bestScores } };
  }
}

export function saveProgress(progress: JournalProgress): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota/private-mode storage errors
  }
}

export function recordDiscovery(progress: JournalProgress, speciesId: string): JournalProgress {
  if (progress.discoveredIds.includes(speciesId)) return progress;
  return {
    ...progress,
    discoveredIds: [...progress.discoveredIds, speciesId],
  };
}

export function recordGameResult(
  progress: JournalProgress,
  mode: GameMode,
  score: number,
  correct: number,
  answered: number,
  maxStreak: number,
  seenSpeciesIds: string[]
): JournalProgress {
  const discovered = new Set(progress.discoveredIds);
  for (const id of seenSpeciesIds) discovered.add(id);
  return {
    discoveredIds: Array.from(discovered),
    bestScores: {
      ...progress.bestScores,
      [mode]: Math.max(progress.bestScores[mode] ?? 0, score),
    },
    gamesPlayed: progress.gamesPlayed + 1,
    totalCorrect: progress.totalCorrect + correct,
    totalAnswered: progress.totalAnswered + answered,
    bestStreak: Math.max(progress.bestStreak, maxStreak),
  };
}

export interface NaturalistRank {
  title: string;
  minDiscovered: number;
  nextThreshold: number | null;
}

const RANKS: NaturalistRank[] = [
  { title: "Seedling Scout", minDiscovered: 0, nextThreshold: 10 },
  { title: "Trail Tracker", minDiscovered: 10, nextThreshold: 25 },
  { title: "Field Botanist", minDiscovered: 25, nextThreshold: 45 },
  { title: "Biome Cartographer", minDiscovered: 45, nextThreshold: 60 },
  { title: "Master Naturalist", minDiscovered: 60, nextThreshold: null },
];

export function getNaturalistRank(discoveredCount: number): NaturalistRank {
  let current = RANKS[0];
  for (const rank of RANKS) {
    if (discoveredCount >= rank.minDiscovered) {
      current = rank;
    }
  }
  return current;
}
