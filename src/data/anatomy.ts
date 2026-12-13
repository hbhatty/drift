import type { FamilyAnatomySpec } from "../types";
import { ANIMAL_ANATOMY } from "./anatomyAnimals";
import { TREE_ANATOMY } from "./anatomyTrees";

export const ALL_ANATOMY: FamilyAnatomySpec[] = [...ANIMAL_ANATOMY, ...TREE_ANATOMY];

export const ANATOMY_BY_FAMILY_ID: Record<string, FamilyAnatomySpec> =
  Object.fromEntries(ALL_ANATOMY.map((spec) => [spec.familyId, spec]));
