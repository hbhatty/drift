import { describe, expect, it } from "vitest";
import { EXTINCT_SPECIES, FAMILIES, SPECIES_BY_ID } from "../src/data";
import { evaluateExtinctPower, scoreToTier } from "../src/utils/powerRanking";

describe("Extinct species data & power helpers", () => {
  it("maps scores cleanly to S+, S, A, B, and C tiers", () => {
    expect(scoreToTier(96)).toBe("S+");
    expect(scoreToTier(92)).toBe("S+");
    expect(scoreToTier(88)).toBe("S");
    expect(scoreToTier(78)).toBe("A");
    expect(scoreToTier(65)).toBe("B");
    expect(scoreToTier(45)).toBe("C");
  });

  it("validates every extinct species references a valid family, living relative, and bounded stats", () => {
    expect(EXTINCT_SPECIES.length).toBeGreaterThanOrEqual(18);
    for (const ext of EXTINCT_SPECIES) {
      expect(FAMILIES.some((f) => f.id === ext.familyId)).toBe(true);
      expect(SPECIES_BY_ID[ext.closestLivingId]).toBeDefined();
      for (const s of ext.powerStats) {
        expect(s).toBeGreaterThanOrEqual(0);
        expect(s).toBeLessThanOrEqual(100);
      }
      const breakdown = evaluateExtinctPower(ext);
      expect(breakdown.overall).toBeGreaterThanOrEqual(0);
      expect(breakdown.overall).toBeLessThanOrEqual(100);
      expect(breakdown.statLabels).toHaveLength(4);
    }
  });
});
