import type { FamilyGroup, MediaCredit, SpeciesEntry } from "../types";
import { ALL_ANATOMY, ANATOMY_BY_FAMILY_ID } from "./anatomy";
import { ANIMAL_SPECIES } from "./animals";
import { BIOMES, CONSERVATION_LABELS, COUNTRIES } from "./countries";
import {
  EVOLUTION_BY_FAMILY_ID,
  EVOLUTION_TIMELINES,
  getEvolutionTimeline,
} from "./evolutionTimelines";
import { EXTINCT_SPECIES } from "./extinct";
import { FAMILIES } from "./families";
import mediaManifestJson from "./media-manifest.json";
import {
  CHARACTER_MEDIA_MANIFEST,
  POP_CULTURE_BY_SPECIES,
  getCharacterImagePath,
  getPopCultureForSpecies,
} from "./popCulture";
import {
  LINEAGE_AUDIT_BY_FAMILY_ID,
  LINEAGE_AUDIT_LIST,
  getLineageAudit,
} from "./ottersAndAudit";
import { COMPARISON_PRESETS } from "./presets";
import {
  OTTER_SPREAD_TIMELINE,
  SPREAD_TIMELINES_BY_FAMILY,
  getSpreadTimeline,
} from "./spreadTimelines";
import { TREE_SPECIES } from "./trees";

export const MEDIA_MANIFEST = mediaManifestJson as Record<string, MediaCredit>;

export const ALL_SPECIES: SpeciesEntry[] = [...ANIMAL_SPECIES, ...TREE_SPECIES];

export const SPECIES_BY_ID: Record<string, SpeciesEntry> = Object.fromEntries(
  ALL_SPECIES.map((s) => [s.id, s])
);

export const FAMILIES_BY_ID: Record<string, FamilyGroup> = Object.fromEntries(
  FAMILIES.map((f) => [f.id, f])
);

export function getMediaForSpecies(speciesId: string): MediaCredit {
  return (
    MEDIA_MANIFEST[speciesId] ?? {
      imagePath: `/images/species/${speciesId}.jpg`,
      sourceTitle: speciesId,
      sourceUrl: "https://commons.wikimedia.org",
      author: "Wikimedia Commons",
      license: "CC",
    }
  );
}

export function getSpeciesByFamily(familyId: string): SpeciesEntry[] {
  return ALL_SPECIES.filter((s) => s.familyId === familyId);
}

export {
  ALL_ANATOMY,
  ANATOMY_BY_FAMILY_ID,
  ANIMAL_SPECIES,
  BIOMES,
  CHARACTER_MEDIA_MANIFEST,
  COMPARISON_PRESETS,
  CONSERVATION_LABELS,
  COUNTRIES,
  EVOLUTION_BY_FAMILY_ID,
  EVOLUTION_TIMELINES,
  EXTINCT_SPECIES,
  FAMILIES,
  LINEAGE_AUDIT_BY_FAMILY_ID,
  LINEAGE_AUDIT_LIST,
  OTTER_SPREAD_TIMELINE,
  POP_CULTURE_BY_SPECIES,
  SPREAD_TIMELINES_BY_FAMILY,
  TREE_SPECIES,
  getCharacterImagePath,
  getEvolutionTimeline,
  getLineageAudit,
  getPopCultureForSpecies,
  getSpreadTimeline,
};
