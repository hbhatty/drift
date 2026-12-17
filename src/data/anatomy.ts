import type { FamilyAnatomySpec } from "../types";
import { ANIMAL_ANATOMY } from "./anatomyAnimals";
import { EXTRA_ANIMAL_ANATOMY } from "./anatomyAnimalsExtra";
import { TREE_ANATOMY } from "./anatomyTrees";
import { OTTER_ANATOMY } from "./ottersAndAudit";

export const ALL_ANATOMY: FamilyAnatomySpec[] = [
  OTTER_ANATOMY,
  ...ANIMAL_ANATOMY,
  ...EXTRA_ANIMAL_ANATOMY,
  ...TREE_ANATOMY,
];

export const ANATOMY_BY_FAMILY_ID: Record<string, FamilyAnatomySpec> =
  Object.fromEntries(ALL_ANATOMY.map((spec) => [spec.familyId, spec]));
