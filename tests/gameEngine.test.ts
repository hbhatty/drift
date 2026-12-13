import { describe, expect, it } from "vitest";
import { ALL_SPECIES, ANIMAL_SPECIES, SPECIES_BY_ID, TREE_SPECIES } from "../src/data";
import {
  generateBiomeDetectiveQuestions,
  generateVariationShowdownQuestions,
  generateWhereInWorldQuestions,
  scoreWhereInWorldGuess,
} from "../src/utils/gameEngine";
import { haversineKm } from "../src/utils/geo";
import {
  DEFAULT_PROGRESS,
  getNaturalistRank,
  recordDiscovery,
  recordGameResult,
} from "../src/utils/storage";

function makeSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

describe("Geo utilities", () => {
  it("computes accurate Haversine distances", () => {
    expect(haversineKm([0, 0], [0, 0])).toBe(0);
    const fennec = SPECIES_BY_ID["fennec-fox"];
    const arctic = SPECIES_BY_ID["arctic-fox"];
    const dist = haversineKm(fennec.coordinates, arctic.coordinates);
    expect(dist).toBeGreaterThan(5500);
    expect(dist).toBeLessThan(8500);
  });
});

describe("Game engine generators and scoring", () => {
  it("generates unambiguous Where-in-the-World questions", () => {
    const rng = makeSeededRng(42);
    const qs = generateWhereInWorldQuestions(ALL_SPECIES, 10, rng);
    expect(qs).toHaveLength(10);

    for (const q of qs) {
      expect(q.countryChoices).toHaveLength(4);
      expect(q.countryChoices).toContain(q.species.primaryCountry);
      const wrongChoices = q.countryChoices.filter(
        (c) => c !== q.species.primaryCountry
      );
      for (const wrong of wrongChoices) {
        expect(q.species.nativeCountries).not.toContain(wrong);
      }
    }
  });

  it("scores primary, secondary native, and wrong guesses accurately", () => {
    const arctic = SPECIES_BY_ID["arctic-fox"]; // primary CA (124), also NO (578)
    const primaryRes = scoreWhereInWorldGuess(arctic, "124", 0, 2);
    expect(primaryRes.correct).toBe(true);
    expect(primaryRes.exactPrimary).toBe(true);
    expect(primaryRes.points).toBe(150);

    const secondaryRes = scoreWhereInWorldGuess(arctic, "578", 1, 0);
    expect(secondaryRes.correct).toBe(true);
    expect(secondaryRes.exactPrimary).toBe(false);
    expect(secondaryRes.nativeMatch).toBe(true);
    expect(secondaryRes.points).toBe(85);

    const wrongRes = scoreWhereInWorldGuess(arctic, "036", 0, 3);
    expect(wrongRes.correct).toBe(false);
    expect(wrongRes.points).toBe(0);
    expect(wrongRes.distanceKm).toBeGreaterThan(10000);
  });

  it("generates same-family Variation Showdown questions for both animals and trees", () => {
    const animalQs = generateVariationShowdownQuestions(
      ANIMAL_SPECIES,
      8,
      makeSeededRng(7)
    );
    const treeQs = generateVariationShowdownQuestions(
      TREE_SPECIES,
      8,
      makeSeededRng(11)
    );

    expect(animalQs).toHaveLength(8);
    expect(treeQs).toHaveLength(8);

    for (const q of [...animalQs, ...treeQs]) {
      expect(q.options.length).toBeGreaterThanOrEqual(3);
      const families = new Set(q.options.map((o) => o.familyId));
      expect(families.size).toBe(1);
      expect(q.options.some((o) => o.id === q.correctSpeciesId)).toBe(true);
    }
  });

  it("generates cross-domain Homeland Pair Detective questions", () => {
    const qs = generateBiomeDetectiveQuestions(ALL_SPECIES, 10, makeSeededRng(99));
    expect(qs).toHaveLength(10);

    for (const q of qs) {
      expect(q.options).toHaveLength(4);
      const correct = q.options.find((o) => o.id === q.correctSpeciesId)!;
      expect(correct).toBeDefined();
      expect(correct.domain).not.toBe(q.anchorSpecies.domain);
      expect(correct.nativeCountries).toContain(q.targetCountryIso);

      for (const other of q.options) {
        if (other.id !== correct.id) {
          expect(other.nativeCountries).not.toContain(q.targetCountryIso);
        }
      }
    }
  });
});

describe("Journal storage helpers", () => {
  it("tracks discoveries, streaks, and naturalist rank progression", () => {
    let p = { ...DEFAULT_PROGRESS, bestScores: { ...DEFAULT_PROGRESS.bestScores } };
    p = recordDiscovery(p, "fennec-fox");
    p = recordDiscovery(p, "fennec-fox");
    expect(p.discoveredIds).toEqual(["fennec-fox"]);

    p = recordGameResult(
      p,
      "where-in-world",
      420,
      4,
      5,
      3,
      ["fennec-fox", "sugar-maple", "rainbow-eucalyptus"]
    );
    expect(p.discoveredIds).toHaveLength(3);
    expect(p.bestScores["where-in-world"]).toBe(420);
    expect(p.bestStreak).toBe(3);

    expect(getNaturalistRank(0).title).toBe("Seedling Scout");
    expect(getNaturalistRank(28).title).toBe("Field Botanist");
    expect(getNaturalistRank(61).title).toBe("Master Naturalist");
  });
});
