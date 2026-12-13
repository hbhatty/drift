import { describe, expect, it } from "vitest";
import { ALL_SPECIES, EXTINCT_SPECIES, FAMILIES, SPECIES_BY_ID } from "../src/data";
import {
  buildAllRankedSpecies,
  getFamilyLeaderboard,
  scoreToTier,
} from "../src/utils/powerRanking";

describe("Power Level & Extinct Ranking system", () => {
  it("maps scores cleanly to S+, S, A, B, and C tiers", () => {
    expect(scoreToTier(96)).toBe("S+");
    expect(scoreToTier(92)).toBe("S+");
    expect(scoreToTier(88)).toBe("S");
    expect(scoreToTier(78)).toBe("A");
    expect(scoreToTier(65)).toBe("B");
    expect(scoreToTier(45)).toBe("C");
  });

  it("validates every extinct species references a valid family and living counterpart", () => {
    expect(EXTINCT_SPECIES.length).toBeGreaterThanOrEqual(18);
    for (const ext of EXTINCT_SPECIES) {
      expect(FAMILIES.some((f) => f.id === ext.familyId)).toBe(true);
      expect(SPECIES_BY_ID[ext.closestLivingId]).toBeDefined();
      for (const s of ext.powerStats) {
        expect(s).toBeGreaterThanOrEqual(0);
        expect(s).toBeLessThanOrEqual(100);
      }
    }
  });

  it("ranks all living and extinct species across all 12 lineages in descending power order", () => {
    const all = buildAllRankedSpecies();
    expect(all).toHaveLength(ALL_SPECIES.length + EXTINCT_SPECIES.length);

    for (let i = 1; i < all.length; i++) {
      expect(all[i - 1].power.overall).toBeGreaterThanOrEqual(
        all[i].power.overall
      );
    }

    for (const fam of FAMILIES) {
      const board = getFamilyLeaderboard(fam.id);
      expect(board.strongestEver).not.toBeNull();
      expect(board.strongestAlive).not.toBeNull();
      expect(board.ranked.some((r) => r.isExtinct)).toBe(true);
      expect(board.ranked.some((r) => !r.isExtinct)).toBe(true);
    }
  });

  it("places iconic prehistoric titans and botanical legends at the top", () => {
    const bears = getFamilyLeaderboard("bears");
    expect(bears.strongestEver?.id).toBe("ext-short-faced-bear");
    expect(bears.strongestAlive?.id).toBe("polar-bear");
    expect(bears.strongestEver!.power.overall).toBeGreaterThan(
      bears.strongestAlive!.power.overall
    );

    const deer = getFamilyLeaderboard("deer");
    expect(deer.strongestEver?.id).toBe("ext-irish-elk");
    expect(deer.strongestAlive?.id).toBe("moose");

    const penguins = getFamilyLeaderboard("penguins");
    expect(penguins.strongestEver?.id).toBe("ext-kumimanu");
    expect(penguins.strongestAlive?.id).toBe("emperor-penguin");

    const pines = getFamilyLeaderboard("pines");
    expect(pines.strongestEver?.id).toBe("bristlecone-pine");
    expect(pines.strongestEver?.power.tier).toBe("S+");

    const sharks = getFamilyLeaderboard("sharks");
    expect(sharks.strongestEver?.id).toBe("ext-megalodon");
    expect(sharks.strongestAlive?.id).toBe("great-white-shark");

    const crocs = getFamilyLeaderboard("crocodilians");
    expect(crocs.strongestEver?.id).toBe("ext-purussaurus");
    expect(crocs.strongestAlive?.id).toBe("saltwater-crocodile");

    const snakes = getFamilyLeaderboard("snakes");
    expect(snakes.strongestEver?.id).toBe("ext-titanoboa");

    const elephants = getFamilyLeaderboard("elephants");
    expect(elephants.strongestEver?.id).toBe("ext-palaeoloxodon");
    expect(elephants.strongestAlive?.id).toBe("african-bush-elephant");
  });
});
