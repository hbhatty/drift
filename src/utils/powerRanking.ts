import {
  ALL_SPECIES,
  COUNTRIES,
  getMediaForSpecies,
} from "../data";
import { EXTINCT_SPECIES } from "../data/extinct";
import extinctMediaJson from "../data/extinct-media-manifest.json";
import type {
  Domain,
  ExtinctSpeciesEntry,
  PowerBreakdown,
  PowerTier,
  RankedSpeciesCard,
  SpeciesEntry,
} from "../types";

const EXTINCT_MEDIA = extinctMediaJson as Record<
  string,
  { imagePath: string; author: string; license: string; sourceUrl: string }
>;

export const ANIMAL_STAT_LABELS: [string, string, string, string] = [
  "Size & Mass",
  "Lethality & Weapons",
  "Agility & Speed",
  "Extreme Survival",
];

export const TREE_STAT_LABELS: [string, string, string, string] = [
  "Scale & Height",
  "Longevity",
  "Armor & Resilience",
  "Ecological Power",
];

export function scoreToTier(score: number): PowerTier {
  if (score >= 92) return "S+";
  if (score >= 85) return "S";
  if (score >= 74) return "A";
  if (score >= 60) return "B";
  return "C";
}

export function computeWeightedScore(
  domain: Domain,
  stats: [number, number, number, number]
): number {
  const [s1, s2, s3, s4] = stats;
  if (domain === "animal") {
    return Math.round(s1 * 0.32 + s2 * 0.28 + s3 * 0.2 + s4 * 0.2);
  }
  return Math.round(s1 * 0.26 + s2 * 0.32 + s3 * 0.26 + s4 * 0.16);
}

// Curated, biologically grounded 4-stat ratings for every living species
// Animals: [Size & Mass, Lethality & Weapons, Agility & Speed, Extreme Survival]
// Trees:   [Scale & Height, Longevity, Armor & Resilience, Ecological Power]
const LIVING_STAT_OVERRIDES: Record<
  string,
  { stats: [number, number, number, number]; edge: string }
> = {
  // FOXES
  "red-fox": { stats: [64, 66, 82, 74], edge: "Most adaptable global woodland predator" },
  "arctic-fox": { stats: [54, 58, 76, 98], edge: "Survives -70 °C Arctic blizzards without shivering" },
  "tibetan-sand-fox": { stats: [58, 62, 70, 88], edge: "High-altitude 5,000 m Himalayan plateau specialist" },
  "bat-eared-fox": { stats: [52, 50, 74, 72], edge: "50 insect-crushing teeth & acoustic termite radar" },
  "island-fox": { stats: [40, 46, 68, 66], edge: "Tree-climbing island dwarf survivor" },
  "fennec-fox": { stats: [34, 42, 72, 86], edge: "Extreme Sahara heat-shedding radar ears" },

  // BEARS
  "polar-bear": { stats: [94, 92, 76, 98], edge: "Largest living land carnivore & Arctic sea swimmer" },
  "grizzly-bear": { stats: [86, 88, 78, 86], edge: "Muscular shoulder hump & 10 cm bone-breaking swipe" },
  "sloth-bear": { stats: [66, 72, 64, 72], edge: "Fierce tiger-deterring mane & curved mound claws" },
  "spectacled-bear": { stats: [68, 64, 70, 74], edge: "Agile Andean cliff & cloud-forest canopy climber" },
  "giant-panda": { stats: [68, 64, 52, 66], edge: "Crushing bamboo jaw strength & mountain winter fur" },
  "sun-bear": { stats: [52, 64, 72, 62], edge: "Loose tiger-defying skin & sickle tree claws" },

  // BIG & WILD CATS
  "bengal-tiger": { stats: [92, 95, 88, 80], edge: "215 kg ambush apex predator with crushing forelimbs" },
  "african-lion": { stats: [90, 92, 86, 80], edge: "Coordinated pride tactics & protective combat mane" },
  jaguar: { stats: [80, 94, 82, 78], edge: "Strongest relative bite force—pierces caiman skulls" },
  "snow-leopard": { stats: [66, 76, 90, 96], edge: "15 m Himalayan cliff leaps at 5,000 m altitude" },
  "eurasian-lynx": { stats: [56, 68, 84, 86], edge: "Snowshoe-pawed boreal ambush hunter" },
  "clouded-leopard": { stats: [54, 76, 88, 66], edge: "Mini saber-tooth canines & headfirst tree descents" },

  // OWLS
  "blakistons-fish-owl": { stats: [82, 84, 72, 86], edge: "Heaviest living owl (4.1 kg) snatching icy river salmon" },
  "eurasian-eagle-owl": { stats: [78, 86, 78, 80], edge: "1.8 m cliff apex raptor capable of taking foxes" },
  "snowy-owl": { stats: [68, 74, 80, 94], edge: "Feathered snow-boot talons & 24-hour Arctic hunting" },
  "spectacled-owl": { stats: [58, 66, 74, 62], edge: "Silent dark-canopy jungle ambush hunter" },
  "barn-owl": { stats: [46, 64, 82, 60], edge: "Pitch-black acoustic pinpoint strike accuracy" },
  "burrowing-owl": { stats: [34, 48, 72, 74], edge: "Long-legged prairie runner & underground bunker" },

  // DEER
  moose: { stats: [92, 86, 76, 92], edge: "520 kg wetland titan with 2 m palmate antlers" },
  "red-deer": { stats: [76, 76, 80, 74], edge: "16+ point royal antler crown & Highland endurance" },
  reindeer: { stats: [70, 70, 78, 96], edge: "Antlers on both sexes, UV snow vision & ice-cleat hooves" },
  chital: { stats: [58, 56, 82, 62], edge: "Explosive tiger-evading sprints & langur lookouts" },
  "sika-deer": { stats: [54, 54, 78, 66], edge: "Nimble Japanese mountain woodland agility" },
  "southern-pudu": { stats: [24, 30, 68, 60], edge: "Knee-high 38 cm zig-zag escape through bamboo" },

  // PENGUINS
  "emperor-penguin": { stats: [78, 64, 74, 99], edge: "Survives -60 °C polar night & dives 500+ meters deep" },
  "african-penguin": { stats: [50, 50, 70, 66], edge: "Built-in pink eye-gland heat radiators on sunny coasts" },
  "galapagos-penguin": { stats: [44, 46, 72, 74], edge: "Only penguin thriving directly on the Equator" },
  "little-penguin": { stats: [34, 38, 74, 60], edge: "Indigo-blue nocturnal coastal stealth swimmer" },

  // WOLVES & WILD DOGS
  "gray-wolf": { stats: [78, 82, 84, 90], edge: "65 kg boreal apex pack hunter bringing down bison & moose" },
  "arctic-wolf": { stats: [72, 78, 80, 99], edge: "Pure white High-Arctic survivor enduring -50 °C polar nights" },
  "african-wild-dog": { stats: [58, 74, 94, 82], edge: "80% pack hunt success — highest of any land predator" },
  "maned-wolf": { stats: [60, 56, 78, 72], edge: "92 cm stilt-legged South American tallgrass runner" },
  "dingo": { stats: [52, 64, 82, 86], edge: "Flexible climbing wrists & arid Outback survival" },
  "ethiopian-wolf": { stats: [48, 56, 80, 86], edge: "High-altitude 3,500 m Afro-alpine sky-island hunter" },

  // CROCODILIANS
  "saltwater-crocodile": { stats: [92, 94, 66, 94], edge: "3,700 PSI strongest living bite & 900 km ocean crossings" },
  "nile-crocodile": { stats: [92, 94, 64, 90], edge: "Mara River giant dragging crossing wildebeest under" },
  "black-caiman": { stats: [86, 88, 64, 80], edge: "5 m obsidian-black apex ruler of the Amazon Basin" },
  "american-alligator": { stats: [82, 86, 60, 88], edge: "Turtle-crushing U-snout & frozen-pond ice snorkeling" },
  gharial: { stats: [74, 68, 70, 58], edge: "110-tooth needle fish forceps built for swift rivers" },
  "dwarf-caiman": { stats: [38, 52, 64, 88], edge: "Full-body bony plate armor resisting jaguar bites" },

  // SHARKS
  "great-white-shark": { stats: [94, 96, 90, 88], edge: "Warm-blooded 56 km/h breaching apex predator" },
  "whale-shark": { stats: [99, 52, 64, 90], edge: "15-ton world's largest fish & 10 cm world's thickest skin" },
  "tiger-shark": { stats: [88, 92, 80, 86], edge: "Double-serrated can-opener teeth sawing sea turtle shells" },
  "greenland-shark": { stats: [86, 76, 48, 100], edge: "400-year lifespan — Earth's longest-lived vertebrate" },
  "great-hammerhead": { stats: [82, 86, 92, 76], edge: "360° vision & T-bar electro-radar pinning stingrays" },
  "goblin-shark": { stats: [70, 80, 62, 92], edge: "3.1 m/s spring-loaded slingshot jaw in 1,000 m canyons" },

  // EAGLES & RAPTORS
  "harpy-eagle": { stats: [86, 94, 86, 78], edge: "13 cm grizzly-sized talons (530+ PSI) plucking sloths" },
  "stellers-sea-eagle": { stats: [88, 88, 82, 92], edge: "Heaviest living eagle with a massive golden cleaver beak" },
  "philippine-eagle": { stats: [84, 88, 84, 76], edge: "Tallest living eagle (1 m) with lion-mane feather crown" },
  "golden-eagle": { stats: [76, 86, 96, 90], edge: "300 km/h mountain dive knocking ibex off cliff ledges" },
  "martial-eagle": { stats: [76, 86, 88, 84], edge: "5 km savanna vision & antelope-lifting talon grip" },
  "bald-eagle": { stats: [74, 80, 84, 84], edge: "Spiky salmon-clamping talons & 1-ton stick fortresses" },

  // SNAKES
  "green-anaconda": { stats: [94, 92, 64, 84], edge: "Heaviest snake alive — 100 kg swamp constrictor taking caiman" },
  "reticulated-python": { stats: [92, 88, 72, 82], edge: "Longest snake alive (7+ m) swimming across open sea straits" },
  "king-cobra": { stats: [80, 96, 80, 78], edge: "5 m hooded snake-eater rearing eye-level with humans" },
  "black-mamba": { stats: [68, 96, 96, 80], edge: "20 km/h savanna rocket with lightning neurotoxin" },
  "inland-taipan": { stats: [58, 100, 82, 92], edge: "Most toxic terrestrial snake venom on planet Earth" },
  sidewinder: { stats: [34, 76, 88, 96], edge: "29 km/h dune sidewinding & horned sand-visor eyes" },

  // ELEPHANTS
  "african-bush-elephant": { stats: [94, 90, 62, 92], edge: "6-ton largest living land animal with seismic foot-hearing" },
  "asian-elephant": { stats: [90, 84, 64, 84], edge: "4.2-ton twin-domed woodland titan & Mammoth's closest cousin" },
  "african-forest-elephant": { stats: [82, 80, 66, 78], edge: "Straight downward jungle tusks & Congo seed-disperser" },
  "borneo-elephant": { stats: [76, 72, 68, 76], edge: "Compact 2.3 m island dwarf elephant with ground-brushing tail" },

  // APES & PRIMATES
  "eastern-gorilla": { stats: [90, 88, 72, 86], edge: "200 kg silverback packing ~6× human upper-body strength" },
  "bornean-orangutan": { stats: [78, 74, 82, 78], edge: "2.2 m armspan canopy giant weaving nightly tree nests" },
  chimpanzee: { stats: [68, 82, 90, 84], edge: "Fast-twitch muscle power & coordinated tool-using hunts" },
  mandrill: { stats: [64, 78, 82, 74], edge: "World's largest monkey with 5 cm leopard-deterring fangs" },
  gelada: { stats: [52, 62, 82, 88], edge: "Sheer cliff-sleeping 4,000 m Ethiopian grass specialist" },
  "japanese-macaque": { stats: [46, 54, 80, 92], edge: "Sub-zero snow fleece & learned volcanic hot-spring bathing" },

  // MAPLES
  "sugar-maple": { stats: [86, 82, 84, 90], edge: "35 m hardwood titan with freeze-proof sugar sap" },
  "sycamore-maple": { stats: [86, 82, 88, 82], edge: "400-year coastal gale & salt-spray survivor" },
  "bigleaf-maple": { stats: [88, 76, 74, 88], edge: "36 m rainforest giant with 30 cm leaves & moss roots" },
  "paperbark-maple": { stats: [58, 66, 78, 68], edge: "Exfoliating copper bark defense in alpine China" },
  "japanese-maple": { stats: [50, 66, 68, 74], edge: "1,000+ sculptural cultivars & understory shade mastery" },

  // OAKS
  "english-oak": { stats: [90, 94, 86, 100], edge: "1,000-year fortress hosting 2,300+ wildlife species" },
  "southern-live-oak": { stats: [80, 88, 96, 88], edge: "Hurricane-proof interlocking wood & evergreen limbs" },
  "cork-oak": { stats: [72, 78, 98, 84], edge: "Self-regenerating wildfire-proof cork armor" },
  "holm-oak": { stats: [76, 86, 90, 82], edge: "500-year Mediterranean drought & truffle powerhouse" },
  "konara-oak": { stats: [68, 70, 70, 76], edge: "Resilient coppicing keystone of Japanese satoyama woods" },

  // PINES
  "bristlecone-pine": { stats: [74, 100, 100, 92], edge: "4,850+ years old — Earth's oldest living individual trees" },
  "eastern-white-pine": { stats: [92, 84, 82, 86], edge: "50 m towering Ontario mast-timber conifer" },
  "scots-pine": { stats: [82, 86, 90, 88], edge: "Widest pine range on Earth—Scotland to Siberia" },
  "japanese-black-pine": { stats: [72, 82, 92, 76], edge: "Typhoon-proof salt-armored coastal sentinel" },
  "italian-stone-pine": { stats: [78, 74, 86, 80], edge: "Fire-elevated parasol crown & Mediterranean pine nuts" },

  // EUCALYPTUS
  "mountain-ash": { stats: [100, 88, 84, 96], edge: "100.5 m — tallest flowering tree on planet Earth" },
  "rainbow-eucalyptus": { stats: [94, 68, 72, 84], edge: "75 m rapid tropical giant with living rainbow bark" },
  "river-red-gum": { stats: [86, 86, 88, 86], edge: "500-year flood-synced Outback survivor" },
  "snow-gum": { stats: [60, 76, 94, 74], edge: "Antifreeze leaves & underground fire/frost backup burls" },
  "silver-dollar-gum": { stats: [58, 60, 82, 68], edge: "Reflective silver-wax sunscreen foliage" },

  // BAOBABS
  "african-baobab": { stats: [92, 98, 98, 96], edge: "2,000-year elephant-proof 100,000 L water fortress" },
  "australian-boab": { stats: [76, 94, 94, 84], edge: "1,500-year Outback survivor that crossed an ocean" },
  "grandidiers-baobab": { stats: [88, 88, 90, 82], edge: "30 m smooth water-tower monolith of Madagascar" },
  "fony-baobab": { stats: [62, 82, 92, 70], edge: "Compact desert bottle-belly thriving in spiny drought" },

  // CHERRIES
  "weeping-higan-cherry": { stats: [72, 96, 82, 82], edge: "1,000+ year ancient waterfall sakura monolith" },
  "black-cherry": { stats: [86, 78, 82, 86], edge: "32 m hardwood forest giant & wildlife berry anchor" },
  "himalayan-wild-cherry": { stats: [82, 66, 82, 80], edge: "28 m mountain cherry blooming in autumn & winter" },
  "yoshino-cherry": { stats: [64, 54, 64, 78], edge: "Synchronized nationwide Japanese sakura icon" },
  "kwanzan-cherry": { stats: [58, 50, 62, 70], edge: "35-petal double-blossom horticultural showpiece" },
};

export function evaluateLivingPower(species: SpeciesEntry): PowerBreakdown {
  const override = LIVING_STAT_OVERRIDES[species.id];
  const stats: [number, number, number, number] = override?.stats ?? [60, 60, 60, 60];
  const overall = computeWeightedScore(species.domain, stats);
  return {
    overall,
    tier: scoreToTier(overall),
    statLabels: species.domain === "animal" ? ANIMAL_STAT_LABELS : TREE_STAT_LABELS,
    stats,
    signatureEdge: override?.edge ?? species.variationTagline,
  };
}

export function evaluateExtinctPower(ext: ExtinctSpeciesEntry): PowerBreakdown {
  const overall = computeWeightedScore(ext.domain, ext.powerStats);
  return {
    overall,
    tier: scoreToTier(overall),
    statLabels: ext.domain === "animal" ? ANIMAL_STAT_LABELS : TREE_STAT_LABELS,
    stats: ext.powerStats,
    signatureEdge: ext.signatureEdge,
  };
}

export function getExtinctMedia(extId: string) {
  return EXTINCT_MEDIA[extId] ?? null;
}

export function buildAllRankedSpecies(): RankedSpeciesCard[] {
  const livingCards: RankedSpeciesCard[] = ALL_SPECIES.map((sp) => {
    const media = getMediaForSpecies(sp.id);
    const country = COUNTRIES[sp.primaryCountry];
    const sizeLabel =
      sp.domain === "tree" && sp.treeVisuals
        ? `Up to ${sp.treeVisuals.maxHeightMeters} m · ${sp.treeVisuals.maxAgeYears.toLocaleString("en-CA")} yr`
        : sp.animalVisuals
          ? `${sp.animalVisuals.weightKg} kg · ${sp.animalVisuals.bodyLengthCm} cm`
          : "";
    return {
      id: sp.id,
      name: sp.name,
      scientificName: sp.scientificName,
      domain: sp.domain,
      familyId: sp.familyId,
      isExtinct: false,
      eraBadge: "ALIVE TODAY",
      locationLabel: `${country?.code ?? ""} ${country?.name ?? ""}`.trim(),
      sizeLabel,
      imagePath: media.imagePath,
      imageObjectPosition: sp.imageObjectPosition || media.objectPosition,
      power: evaluateLivingPower(sp),
      livingSpecies: sp,
    };
  });

  const extinctCards: RankedSpeciesCard[] = EXTINCT_SPECIES.map((ext) => {
    const extMedia = EXTINCT_MEDIA[ext.id];
    return {
      id: ext.id,
      name: ext.name,
      scientificName: ext.scientificName,
      domain: ext.domain,
      familyId: ext.familyId,
      isExtinct: true,
      eraBadge: `EXTINCT · ${ext.epoch}`,
      locationLabel: ext.regionLabel,
      sizeLabel: ext.sizeHeadline,
      imagePath: extMedia?.imagePath ?? null,
      power: evaluateExtinctPower(ext),
      extinctSpecies: ext,
    };
  });

  return [...livingCards, ...extinctCards].sort(
    (a, b) => b.power.overall - a.power.overall || a.name.localeCompare(b.name)
  );
}

export function getFamilyLeaderboard(familyId: string): {
  ranked: RankedSpeciesCard[];
  strongestEver: RankedSpeciesCard | null;
  strongestAlive: RankedSpeciesCard | null;
} {
  const ranked = buildAllRankedSpecies().filter((c) => c.familyId === familyId);
  const strongestEver = ranked[0] ?? null;
  const strongestAlive = ranked.find((c) => !c.isExtinct) ?? null;
  return { ranked, strongestEver, strongestAlive };
}
