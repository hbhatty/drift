export type Domain = "animal" | "tree";

export type Biome =
  | "arctic-tundra"
  | "boreal-taiga"
  | "temperate-forest"
  | "tropical-rainforest"
  | "desert-arid"
  | "savanna-grassland"
  | "alpine-montane"
  | "mediterranean"
  | "coastal-island";

export type CanopyShape =
  | "dome"
  | "umbrella"
  | "weeping"
  | "bottle"
  | "columnar"
  | "sculpted-bonsai"
  | "gnarled-ancient"
  | "vase-spreading";

export type LeafShape =
  | "palmate-maple"
  | "lobed-oak"
  | "needle-cluster"
  | "lanceolate-gum"
  | "compound-baobab"
  | "serrated-blossom"
  | "spiny-evergreen";

export type SilhouetteGroup =
  | "fox"
  | "bear"
  | "cat"
  | "owl"
  | "deer"
  | "penguin"
  | "wolf"
  | "croc"
  | "shark"
  | "eagle"
  | "snake"
  | "elephant"
  | "primate"
  | "otter";

export type ConservationStatus = "LC" | "NT" | "VU" | "EN" | "CR";

export interface CountryInfo {
  isoNumeric: string;
  code: string;
  name: string;
  flag: string;
  region: string;
  center: [number, number]; // [lng, lat]
}

export interface MediaCredit {
  imagePath: string;
  sourceTitle: string;
  sourceUrl: string;
  author: string;
  license: string;
  width?: number;
  height?: number;
  objectPosition?: string;
}

export interface AdaptationScores {
  cold: number;
  heat: number;
  altitudeOrWind: number;
  droughtOrScarcity: number;
}

export interface TreeVisuals {
  canopyShape: CanopyShape;
  leafShape: LeafShape;
  foliageType: "deciduous" | "evergreen" | "semi-evergreen";
  maxHeightMeters: number;
  typicalHeightMeters: number;
  maxAgeYears: number;
  barkDescription: string;
  barkColors: [string, string, string];
  seasonalPalette: {
    spring: string;
    summer: string;
    autumn: string;
    winter: string;
  };
  leafDetail: string;
}

export interface AnimalVisuals {
  silhouetteGroup: SilhouetteGroup;
  bodyLengthCm: number;
  heightCm: number;
  weightKg: number;
  lifespanYears: number;
  coatColors: [string, string, string];
  distinctiveFeature: string;
  diet: string;
}

export interface SpeciesEntry {
  id: string;
  name: string;
  scientificName: string;
  domain: Domain;
  familyId: string;
  primaryCountry: string;
  nativeCountries: string[];
  coordinates: [number, number]; // [lng, lat]
  biome: Biome;
  conservationStatus: ConservationStatus;
  variationTagline: string;
  whyItDiverged: string;
  visualClues: [string, string, string];
  funFact: string;
  adaptations: AdaptationScores;
  treeVisuals?: TreeVisuals;
  animalVisuals?: AnimalVisuals;
  wikiTitle: string;
  imageObjectPosition?: string;
  taxonomicRank?: "species" | "subspecies";
  parentSpeciesNote?: string;
}

export interface LineageAuditInfo {
  familyId: string;
  originCoords: [number, number]; // [lng, lat]
  originRegion: string;
  ancestorName: string;
  ancestorEra: string;
  ancestorSummary: string;
  realSpeciesTotal: number;
  isComplete: boolean;
  completenessLabel: string;
  taxonomyNote: string;
  taxonomySourceLabel: string;
  taxonomySourceUrl: string;
}

export interface FamilyGroup {
  id: string;
  name: string;
  scientificGroup: string;
  domain: Domain;
  tagline: string;
  evolutionaryStory: string;
  accentColor: string;
}

export interface ComparisonPreset {
  id: string;
  title: string;
  subtitle: string;
  speciesIds: string[];
}

export type AppView =
  | "explore"
  | "parts"
  | "rankings"
  | "timeline"
  | "atlas"
  | "compare"
  | "play";

export type EvolutionStageKey =
  | "deep-past"
  | "big-split"
  | "recent-past"
  | "today-live";

export interface EvolutionStage {
  key: EvolutionStageKey;
  stepNumber: 1 | 2 | 3 | 4;
  label: string;
  timeBadge: string;
  emoji: string;
  headline: string;
  subjectName: string;
  sizeOrFormBadge: string;
  whatItLookedLike: string;
  whyItChanged: string;
  traits: [string, string, string];
  highlightCallout?: {
    label: string;
    text: string;
  };
}

export interface LineageEvolutionTimeline {
  familyId: string;
  hookQuestion: string;
  hundredYearReality: string;
  stages: [EvolutionStage, EvolutionStage, EvolutionStage, EvolutionStage];
}

export type PowerTier = "S+" | "S" | "A" | "B" | "C";

export interface PowerBreakdown {
  overall: number; // 0-100
  tier: PowerTier;
  statLabels: [string, string, string, string];
  stats: [number, number, number, number]; // each 0-100
  signatureEdge: string;
}

export interface ExtinctSpeciesEntry {
  id: string;
  name: string;
  scientificName: string;
  domain: Domain;
  familyId: string;
  eraLabel: string;         // e.g. "Pleistocene · Extinct ~11,500 yrs ago"
  epoch: string;            // e.g. "Pleistocene" | "Eocene" | "Early Cretaceous"
  regionLabel: string;      // e.g. "North America (Canada & USA)"
  sizeHeadline: string;     // e.g. "900 kg · 3.4 m standing"
  whyItDominated: string;
  whyItVanished: string;
  closestLivingId: string;
  powerStats: [number, number, number, number]; // aligned with domain statLabels
  signatureEdge: string;
  wikiTitle: string;
}

export interface RankedSpeciesCard {
  id: string;
  name: string;
  scientificName: string;
  domain: Domain;
  familyId: string;
  isExtinct: boolean;
  eraBadge: string;
  locationLabel: string;
  sizeLabel: string;
  imagePath: string | null;
  imageObjectPosition?: string;
  power: PowerBreakdown;
  livingSpecies?: SpeciesEntry;
  extinctSpecies?: ExtinctSpeciesEntry;
}

export interface PartVariationNote {
  speciesId: string;
  headline: string;   // crisp 3-6 word trait e.g. "15 cm heat-radiating radar ears"
  whyEvolved: string; // concise explanation of evolutionary reason
}

export interface AnatomyPartHotspot {
  id: string;
  label: string;
  x: number; // 0-100 percentage on SVG diagram
  y: number; // 0-100 percentage on SVG diagram
  principleTitle: string;
  principleSummary: string;
  variations: PartVariationNote[];
}

export interface FamilyAnatomySpec {
  familyId: string;
  diagramType:
    | "fox"
    | "bear"
    | "cat"
    | "owl"
    | "deer"
    | "penguin"
    | "wolf"
    | "croc"
    | "shark"
    | "eagle"
    | "snake"
    | "elephant"
    | "primate"
    | "otter"
    | "maple"
    | "oak"
    | "pine"
    | "eucalyptus"
    | "baobab"
    | "cherry";
  subtitle: string;
  parts: AnatomyPartHotspot[];
}

export type GameMode = "where-in-world" | "variation-showdown" | "biome-detective";

export interface JournalProgress {
  discoveredIds: string[];
  bestScores: Record<GameMode, number>;
  gamesPlayed: number;
  totalCorrect: number;
  totalAnswered: number;
  bestStreak: number;
}
