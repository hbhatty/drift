import { BIOMES, COUNTRIES, FAMILIES_BY_ID } from "../data";
import type { SpeciesEntry } from "../types";
import { haversineKm } from "./geo";

export type Rng = () => number;

export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ======================== MODE 1: WHERE IN THE WORLD? ========================
export interface WhereInWorldQuestion {
  kind: "where-in-world";
  id: string;
  species: SpeciesEntry;
  countryChoices: string[]; // 4 ISO numeric codes including primaryCountry
}

export function generateWhereInWorldQuestions(
  pool: SpeciesEntry[],
  count: number,
  rng: Rng = Math.random
): WhereInWorldQuestion[] {
  const availableCountries = Array.from(new Set(pool.map((s) => s.primaryCountry)));
  const selected = shuffle(pool, rng).slice(0, Math.min(count, pool.length));

  return selected.map((species, idx) => {
    // Exclude any country where the species is native so distractors are unambiguously wrong
    const nonNative = availableCountries.filter(
      (iso) => !species.nativeCountries.includes(iso)
    );
    const distractors = shuffle(nonNative, rng).slice(0, 3);
    const countryChoices = shuffle([species.primaryCountry, ...distractors], rng);
    return {
      kind: "where-in-world",
      id: `wiw-${idx}-${species.id}`,
      species,
      countryChoices,
    };
  });
}

export interface MapGuessResult {
  correct: boolean;
  exactPrimary: boolean;
  nativeMatch: boolean;
  points: number;
  distanceKm: number;
  guessedCountryName: string;
}

export function scoreWhereInWorldGuess(
  species: SpeciesEntry,
  guessedIso: string,
  cluesRevealed: number,
  streak: number
): MapGuessResult {
  const exactPrimary = guessedIso === species.primaryCountry;
  const nativeMatch = species.nativeCountries.includes(guessedIso);
  const guessedCountry = COUNTRIES[guessedIso];
  const distanceKm = guessedCountry
    ? haversineKm(guessedCountry.center, species.coordinates)
    : 9999;

  const cluePenalty = cluesRevealed * 15;
  const streakBonus = Math.min(streak * 15, 75);

  if (exactPrimary || nativeMatch) {
    const base = exactPrimary ? 120 : 100;
    return {
      correct: true,
      exactPrimary,
      nativeMatch,
      points: Math.max(40, base - cluePenalty + streakBonus),
      distanceKm: exactPrimary ? 0 : distanceKm,
      guessedCountryName: guessedCountry?.name ?? "Unknown region",
    };
  }

  return {
    correct: false,
    exactPrimary: false,
    nativeMatch: false,
    points: 0,
    distanceKm,
    guessedCountryName: guessedCountry?.name ?? "Unknown region",
  };
}

// ======================== MODE 2: VARIATION SHOWDOWN ========================
export type ShowdownSubType = "visual-trait" | "country-origin" | "scale-extreme";

export interface VariationShowdownQuestion {
  kind: "variation-showdown";
  id: string;
  subType: ShowdownSubType;
  familyId: string;
  familyName: string;
  prompt: string;
  subPrompt: string;
  options: SpeciesEntry[]; // 3 or 4 siblings from the SAME family
  correctSpeciesId: string;
  explanation: string;
}

export function generateVariationShowdownQuestions(
  pool: SpeciesEntry[],
  count: number,
  rng: Rng = Math.random
): VariationShowdownQuestion[] {
  const byFamily = new Map<string, SpeciesEntry[]>();
  for (const s of pool) {
    const list = byFamily.get(s.familyId);
    if (list) list.push(s);
    else byFamily.set(s.familyId, [s]);
  }

  const eligibleFamilies = Array.from(byFamily.entries()).filter(
    ([, members]) => members.length >= 3
  );
  if (eligibleFamilies.length === 0) return [];

  const questions: VariationShowdownQuestion[] = [];
  const usedPairs = new Set<string>();
  const maxAttempts = count * 8;

  for (let attempt = 0; attempt < maxAttempts && questions.length < count; attempt++) {
    const [familyId, members] =
      eligibleFamilies[Math.floor(rng() * eligibleFamilies.length)];
    const family = FAMILIES_BY_ID[familyId];
    const options = shuffle(members, rng).slice(0, Math.min(4, members.length));
    const roll = rng();

    if (roll < 0.42) {
      // Visual trait clue showdown
      const target = options[Math.floor(rng() * options.length)];
      const key = `trait-${target.id}`;
      if (usedPairs.has(key)) continue;
      usedPairs.add(key);

      const clue = target.visualClues[Math.floor(rng() * target.visualClues.length)];
      questions.push({
        kind: "variation-showdown",
        id: `vs-${questions.length}-${target.id}`,
        subType: "visual-trait",
        familyId,
        familyName: family?.name ?? familyId,
        prompt: `Spot the ${family?.name.replace(/s$/, "") ?? "species"} variation with this trait:`,
        subPrompt: `"${clue}"`,
        options,
        correctSpeciesId: target.id,
        explanation: `${target.name} (${COUNTRIES[target.primaryCountry]?.name ?? ""}): ${target.variationTagline}.`,
      });
    } else if (roll < 0.74) {
      // Country & biome origin showdown (only if target's primaryCountry is unique among options)
      const uniqueTargets = options.filter(
        (opt) =>
          options.filter((o) => o.nativeCountries.includes(opt.primaryCountry)).length === 1
      );
      if (uniqueTargets.length === 0) continue;
      const target = uniqueTargets[Math.floor(rng() * uniqueTargets.length)];
      const key = `country-${target.id}`;
      if (usedPairs.has(key)) continue;
      usedPairs.add(key);

      const country = COUNTRIES[target.primaryCountry];
      const biome = BIOMES[target.biome];
      questions.push({
        kind: "variation-showdown",
        id: `vs-${questions.length}-${target.id}`,
        subType: "country-origin",
        familyId,
        familyName: family?.name ?? familyId,
        prompt: `Which ${family?.name ?? "family"} variation is native to ${country?.flag ?? ""} ${country?.name ?? "this country"}?`,
        subPrompt: `Climate clue: ${biome.label}`,
        options,
        correctSpeciesId: target.id,
        explanation: `${target.name} evolved in ${country?.name}'s ${biome.label.toLowerCase()}: ${target.whyItDiverged}`,
      });
    } else {
      // Scale / extreme comparison (tallest/oldest tree or heaviest/lightest animal)
      const isTree = options[0].domain === "tree";
      if (isTree) {
        const checkOldest = rng() < 0.4;
        const sorted = [...options].sort((a, b) =>
          checkOldest
            ? (b.treeVisuals?.maxAgeYears ?? 0) - (a.treeVisuals?.maxAgeYears ?? 0)
            : (b.treeVisuals?.maxHeightMeters ?? 0) - (a.treeVisuals?.maxHeightMeters ?? 0)
        );
        const top = sorted[0];
        const second = sorted[1];
        const topVal = checkOldest
          ? top.treeVisuals?.maxAgeYears ?? 0
          : top.treeVisuals?.maxHeightMeters ?? 0;
        const secondVal = checkOldest
          ? second.treeVisuals?.maxAgeYears ?? 0
          : second.treeVisuals?.maxHeightMeters ?? 0;
        if (topVal <= secondVal) continue;

        const key = `scale-${checkOldest ? "age" : "height"}-${top.id}`;
        if (usedPairs.has(key)) continue;
        usedPairs.add(key);

        questions.push({
          kind: "variation-showdown",
          id: `vs-${questions.length}-${top.id}`,
          subType: "scale-extreme",
          familyId,
          familyName: family?.name ?? familyId,
          prompt: checkOldest
            ? `Which of these ${family?.name} variations lives the longest?`
            : `Which of these ${family?.name} variations grows the tallest?`,
          subPrompt: "Compare canopy shapes, bark, and regional climate adaptations.",
          options,
          correctSpeciesId: top.id,
          explanation: checkOldest
            ? `${top.name} can live up to ${topVal.toLocaleString("en-CA")} years—compared to ${second.name}'s ~${secondVal.toLocaleString("en-CA")} years.`
            : `${top.name} towers up to ${topVal} m tall—compared to ${second.name}'s max ${secondVal} m.`,
        });
      } else {
        const checkSmallest = rng() < 0.45;
        const sorted = [...options].sort((a, b) =>
          checkSmallest
            ? (a.animalVisuals?.weightKg ?? 0) - (b.animalVisuals?.weightKg ?? 0)
            : (b.animalVisuals?.weightKg ?? 0) - (a.animalVisuals?.weightKg ?? 0)
        );
        const top = sorted[0];
        const second = sorted[1];
        const topVal = top.animalVisuals?.weightKg ?? 0;
        const secondVal = second.animalVisuals?.weightKg ?? 0;
        if (topVal === secondVal) continue;

        const key = `scale-${checkSmallest ? "light" : "heavy"}-${top.id}`;
        if (usedPairs.has(key)) continue;
        usedPairs.add(key);

        questions.push({
          kind: "variation-showdown",
          id: `vs-${questions.length}-${top.id}`,
          subType: "scale-extreme",
          familyId,
          familyName: family?.name ?? familyId,
          prompt: checkSmallest
            ? `Which of these ${family?.name} species is the lightest in weight?`
            : `Which of these ${family?.name} species grows the heaviest?`,
          subPrompt: "Remember Bergmann's Rule: colder climates often drive larger body mass.",
          options,
          correctSpeciesId: top.id,
          explanation: `${top.name} averages ~${topVal} kg (vs. ${second.name} at ~${secondVal} kg). ${top.variationTagline}.`,
        });
      }
    }
  }

  return questions;
}

// ======================== MODE 3: BIOME & HOMELAND PAIRS ========================
export interface BiomeDetectiveQuestion {
  kind: "biome-detective";
  id: string;
  anchorSpecies: SpeciesEntry;
  targetCountryIso: string;
  prompt: string;
  subPrompt: string;
  options: SpeciesEntry[]; // 4 species of the OPPOSITE domain (or same biome), 1 native to targetCountryIso
  correctSpeciesId: string;
  explanation: string;
}

export function generateBiomeDetectiveQuestions(
  allSpecies: SpeciesEntry[],
  count: number,
  rng: Rng = Math.random
): BiomeDetectiveQuestion[] {
  const animals = allSpecies.filter((s) => s.domain === "animal");
  const trees = allSpecies.filter((s) => s.domain === "tree");

  // Find countries that have at least 1 animal AND at least 1 tree in the dataset
  const sharedPairs: Array<{
    iso: string;
    animal: SpeciesEntry;
    tree: SpeciesEntry;
  }> = [];

  for (const animal of animals) {
    for (const tree of trees) {
      if (animal.primaryCountry === tree.primaryCountry) {
        sharedPairs.push({ iso: animal.primaryCountry, animal, tree });
      }
    }
  }

  const shuffledPairs = shuffle(sharedPairs, rng);
  const questions: BiomeDetectiveQuestion[] = [];
  const usedAnchors = new Set<string>();

  for (const pair of shuffledPairs) {
    if (questions.length >= count) break;
    const anchorIsAnimal = rng() < 0.5;
    const anchor = anchorIsAnimal ? pair.animal : pair.tree;
    const target = anchorIsAnimal ? pair.tree : pair.animal;
    if (usedAnchors.has(`${anchor.id}-${target.id}`)) continue;

    const oppositePool = anchorIsAnimal ? trees : animals;
    const distractors = shuffle(
      oppositePool.filter((s) => !s.nativeCountries.includes(pair.iso)),
      rng
    ).slice(0, 3);
    if (distractors.length < 3) continue;

    usedAnchors.add(`${anchor.id}-${target.id}`);
    const country = COUNTRIES[pair.iso];
    const options = shuffle([target, ...distractors], rng);

    questions.push({
      kind: "biome-detective",
      id: `bd-${questions.length}-${anchor.id}`,
      anchorSpecies: anchor,
      targetCountryIso: pair.iso,
      prompt: anchorIsAnimal
        ? `Which native tree shares ${country?.flag ?? ""} ${country?.name ?? "this homeland"} with the ${anchor.name}?`
        : `Which native animal shares ${country?.flag ?? ""} ${country?.name ?? "this homeland"} with the ${anchor.name}?`,
      subPrompt: `Match flora and fauna from ${country?.name ?? "the same country"} (${BIOMES[target.biome].label}).`,
      options,
      correctSpeciesId: target.id,
      explanation: `Both ${anchor.name} and ${target.name} are native to ${country?.name}! ${target.variationTagline}.`,
    });
  }

  return questions;
}
