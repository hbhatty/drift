import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import worldAtlasRaw from "world-atlas/countries-110m.json";
import {
  ALL_ANATOMY,
  ALL_SPECIES,
  ANATOMY_BY_FAMILY_ID,
  ANIMAL_SPECIES,
  BIOMES,
  CHARACTER_MEDIA_MANIFEST,
  COMPARISON_PRESETS,
  COUNTRIES,
  EVOLUTION_BY_FAMILY_ID,
  EVOLUTION_TIMELINES,
  EXTINCT_SPECIES,
  FAMILIES,
  FAMILIES_BY_ID,
  LINEAGE_AUDIT_BY_FAMILY_ID,
  LINEAGE_AUDIT_LIST,
  MEDIA_MANIFEST,
  OTTER_SPREAD_TIMELINE,
  POP_CULTURE_BY_SPECIES,
  SPECIES_BY_ID,
  TREE_SPECIES,
} from "../src/data";

describe("WildBranch dataset integrity", () => {
  it("contains rich animal and tree variations across 20 lineages", () => {
    expect(FAMILIES.length).toBe(20);
    expect(ANIMAL_SPECIES.length).toBeGreaterThanOrEqual(85);
    expect(TREE_SPECIES.length).toBeGreaterThanOrEqual(25);
    expect(ALL_SPECIES.length).toBe(ANIMAL_SPECIES.length + TREE_SPECIES.length);
    expect(LINEAGE_AUDIT_LIST).toHaveLength(FAMILIES.length);
    for (const f of FAMILIES) {
      expect(LINEAGE_AUDIT_BY_FAMILY_ID[f.id], `Missing audit metadata for ${f.id}`).toBeDefined();
    }
  });

  it("has unique IDs, matching family domains, and valid world-atlas ISO country codes", () => {
    const atlasIds = new Set(
      (worldAtlasRaw as any).objects.countries.geometries.map((g: any) =>
        String(g.id).padStart(3, "0")
      )
    );
    const seenIds = new Set<string>();

    for (const sp of ALL_SPECIES) {
      expect(seenIds.has(sp.id), `Duplicate species ID: ${sp.id}`).toBe(false);
      seenIds.add(sp.id);

      const family = FAMILIES_BY_ID[sp.familyId];
      expect(family, `Missing family ${sp.familyId}`).toBeDefined();
      expect(family.domain).toBe(sp.domain);

      expect(COUNTRIES[sp.primaryCountry], `Missing primary country ${sp.primaryCountry}`).toBeDefined();
      expect(sp.nativeCountries).toContain(sp.primaryCountry);
      expect(BIOMES[sp.biome]).toBeDefined();
      expect(sp.visualClues).toHaveLength(3);

      for (const iso of sp.nativeCountries) {
        expect(COUNTRIES[iso], `Unknown country ${iso} on ${sp.id}`).toBeDefined();
        expect(atlasIds.has(iso), `Country ${iso} missing from world-atlas`).toBe(true);
      }

      if (sp.domain === "tree") {
        expect(sp.treeVisuals, `Tree visuals missing on ${sp.id}`).toBeDefined();
        expect(sp.treeVisuals!.maxHeightMeters).toBeGreaterThan(0);
        expect(sp.treeVisuals!.maxAgeYears).toBeGreaterThan(0);
      } else {
        expect(sp.animalVisuals, `Animal visuals missing on ${sp.id}`).toBeDefined();
        expect(sp.animalVisuals!.weightKg).toBeGreaterThan(0);
        expect(sp.animalVisuals!.bodyLengthCm).toBeGreaterThan(0);
      }
    }
  });

  it("has a verified local image file and attribution credit for every species", () => {
    for (const sp of ALL_SPECIES) {
      const credit = MEDIA_MANIFEST[sp.id];
      expect(credit, `Missing media manifest entry for ${sp.id}`).toBeDefined();
      expect(credit.author.length).toBeGreaterThan(0);
      expect(credit.license.length).toBeGreaterThan(0);

      const absPath = path.resolve("public", credit.imagePath.replace(/^\//, ""));
      expect(existsSync(absPath), `Missing image file ${absPath}`).toBe(true);
      const size = statSync(absPath).size;
      expect(size, `Image too small for ${sp.id}`).toBeGreaterThan(10_000);

      // Verify JPEG/PNG/WebP magic bytes
      const header = readFileSync(absPath).subarray(0, 12);
      const isJpeg = header[0] === 0xff && header[1] === 0xd8;
      const isPng = header[0] === 0x89 && header[1] === 0x50;
      const isWebp =
        header.subarray(0, 4).toString("ascii") === "RIFF" &&
        header.subarray(8, 12).toString("ascii") === "WEBP";
      expect(isJpeg || isPng || isWebp, `Invalid image format for ${sp.id}`).toBe(true);
    }
  });

  it("has valid comparison presets", () => {
    expect(COMPARISON_PRESETS.length).toBeGreaterThanOrEqual(6);
    for (const preset of COMPARISON_PRESETS) {
      expect(preset.speciesIds.length).toBeGreaterThanOrEqual(2);
      for (const id of preset.speciesIds) {
        expect(SPECIES_BY_ID[id], `Invalid preset species ${id}`).toBeDefined();
      }
    }
  });

  it("has complete clickable anatomy parts covering every family and species", () => {
    expect(ALL_ANATOMY).toHaveLength(FAMILIES.length);
    for (const family of FAMILIES) {
      const spec = ANATOMY_BY_FAMILY_ID[family.id];
      expect(spec, `Missing anatomy spec for ${family.id}`).toBeDefined();
      expect(spec.parts.length).toBeGreaterThanOrEqual(4);

      const familySpeciesIds = ALL_SPECIES.filter((s) => s.familyId === family.id).map(
        (s) => s.id
      );

      for (const part of spec.parts) {
        expect(part.x).toBeGreaterThanOrEqual(5);
        expect(part.x).toBeLessThanOrEqual(95);
        expect(part.y).toBeGreaterThanOrEqual(5);
        expect(part.y).toBeLessThanOrEqual(95);
        const covered = new Set(part.variations.map((v) => v.speciesId));
        for (const spId of familySpeciesIds) {
          expect(
            covered.has(spId),
            `Species ${spId} missing from ${family.id}.${part.id}`
          ).toBe(true);
        }
      }
    }
  });

  it("maps every pop-culture character entry to a valid living or extinct species ID", () => {
    const validIds = new Set([
      ...ALL_SPECIES.map((s) => s.id),
      ...EXTINCT_SPECIES.map((e) => e.id),
    ]);
    const keys = Object.keys(POP_CULTURE_BY_SPECIES);
    expect(keys.length).toBeGreaterThanOrEqual(35);
    for (const id of keys) {
      expect(validIds.has(id), `Invalid pop-culture species ID: ${id}`).toBe(true);
      expect(POP_CULTURE_BY_SPECIES[id].length).toBeGreaterThan(0);
      for (const char of POP_CULTURE_BY_SPECIES[id]) {
        const imgPath = CHARACTER_MEDIA_MANIFEST[char.id];
        expect(imgPath, `Missing portrait manifest for character ${char.id}`).toBeDefined();
        const abs = path.resolve("public", imgPath.replace(/^\//, ""));
        expect(existsSync(abs), `Missing character portrait file ${abs}`).toBe(true);
        expect(statSync(abs).size, `Character portrait too small: ${char.id}`).toBeGreaterThan(1500);
      }
    }
  });

  it("provides a complete 4-stage evolution timeline for every family", () => {
    expect(EVOLUTION_TIMELINES).toHaveLength(FAMILIES.length);
    for (const family of FAMILIES) {
      const tl = EVOLUTION_BY_FAMILY_ID[family.id];
      expect(tl, `Missing evolution timeline for ${family.id}`).toBeDefined();
      expect(tl.hookQuestion.length).toBeGreaterThan(15);
      expect(tl.hundredYearReality.length).toBeGreaterThan(15);
      expect(tl.stages).toHaveLength(4);
      tl.stages.forEach((stage, idx) => {
        expect(stage.stepNumber).toBe(idx + 1);
        expect(stage.headline.length).toBeGreaterThan(4);
        expect(stage.whatItLookedLike.length).toBeGreaterThan(20);
        expect(stage.whyItChanged.length).toBeGreaterThan(20);
        expect(stage.traits).toHaveLength(3);
      });
    }
  });

  it("contains zero em dashes across all species and lineage copy", () => {
    for (const sp of ALL_SPECIES) {
      expect(sp.variationTagline).not.toContain("\u2014");
      expect(sp.whyItDiverged).not.toContain("\u2014");
      expect(sp.funFact).not.toContain("\u2014");
      for (const clue of sp.visualClues) {
        expect(clue).not.toContain("\u2014");
      }
    }
    for (const f of FAMILIES) {
      expect(f.tagline).not.toContain("\u2014");
      expect(f.evolutionaryStory).not.toContain("\u2014");
    }
  });

  it("maps every living otter species exactly once in the Otter Spread Timeline with zero em dashes", () => {
    const otterIds = ALL_SPECIES.filter((s) => s.familyId === "otters").map((s) => s.id);
    const seen = new Set<string>();
    expect(OTTER_SPREAD_TIMELINE.note).not.toContain("\u2014");
    for (const step of OTTER_SPREAD_TIMELINE.steps) {
      expect(step.headline).not.toContain("\u2014");
      expect(step.summary).not.toContain("\u2014");
      for (const m of step.movements) {
        expect(seen.has(m.speciesId), `Duplicate otter in spread timeline: ${m.speciesId}`).toBe(false);
        expect(SPECIES_BY_ID[m.speciesId], `Unknown species ${m.speciesId}`).toBeDefined();
        expect(m.trigger).not.toContain("\u2014");
        seen.add(m.speciesId);
      }
    }
    expect(seen.size).toBe(otterIds.length);
    for (const id of otterIds) {
      expect(seen.has(id), `Otter ${id} missing from spread timeline`).toBe(true);
    }
  });
});
