import type {
  ExtinctSpeciesEntry,
  FamilyAnatomySpec,
  LineageAuditInfo,
  LineageEvolutionTimeline,
  SpeciesEntry,
} from "../types";

// ============================================================================
// ALL 13 LIVING OTTER SPECIES (Lutrinae), 100% COMPLETE PER IUCN OSG
// + 2 MISSING LIVING BEARS (Ursidae -> 8/8 100% COMPLETE)
// ============================================================================
export const OTTER_AND_MISSING_BEAR_SPECIES: SpeciesEntry[] = [
  // ======================== OTTERS (13 / 13) ========================
  {
    id: "sea-otter",
    name: "Sea Otter",
    scientificName: "Enhydra lutris",
    domain: "animal",
    familyId: "otters",
    primaryCountry: "840",
    nativeCountries: ["840", "124", "643", "392"],
    coordinates: [-122.0, 36.8],
    biome: "coastal-island",
    conservationStatus: "EN",
    variationTagline:
      "Ocean-bound tool user with the densest fur on Earth (~1 million hairs/sq in)",
    whyItDiverged:
      "Leaving freshwater rivers for freezing North Pacific kelp beds pushed it to trade blubber for the densest waterproof fur of any mammal, evolve flipper-like hind feet, and crack urchins with stones on its chest.",
    visualClues: [
      "Floats on its back wrapping in kelp beds with broad flipper-like hind paws",
      "Thick velvety fur trapping an insulating air layer, up to 1M hairs per sq in",
      "Loose skin pouches under its forelegs used to carry favorite rock tools",
    ],
    funFact:
      "Sea otters hold paws while sleeping so ocean currents don't drift them apart overnight.",
    adaptations: { cold: 98, heat: 20, altitudeOrWind: 88, droughtOrScarcity: 64 },
    animalVisuals: {
      silhouetteGroup: "otter",
      bodyLengthCm: 125,
      heightCm: 35,
      weightKg: 30,
      lifespanYears: 18,
      coatColors: ["#4a3728", "#8b7355", "#d9cbb8"],
      distinctiveFeature: "Densest mammal fur & stone-anvil tool use",
      diet: "Sea urchins, abalone, clams, mussels, and crabs",
    },
    wikiTitle: "Sea_otter",
  },
  {
    id: "giant-otter",
    name: "Giant Otter",
    scientificName: "Pteronura brasiliensis",
    domain: "animal",
    familyId: "otters",
    primaryCountry: "076",
    nativeCountries: ["076", "604", "170", "068", "862", "600"],
    coordinates: [-62.5, -5.2],
    biome: "tropical-rainforest",
    conservationStatus: "EN",
    variationTagline:
      "1.8-meter Amazon 'river wolf' that hunts in loud coordinated family packs",
    whyItDiverged:
      "Sharing vast muddy Amazon rivers with black caimans, jaguars, and giant catfish drove it to grow nearly 2 meters long, flatten its tail into a winged rudder, and form loud cooperative packs that even chase off caimans.",
    visualClues: [
      "Up to 1.8 m long, longest member of the entire weasel family",
      "Unique cream-white throat patch acting like a fingerprint for each otter",
      "Broad wing-edged flattened tail built for explosive river acceleration",
    ],
    funFact:
      "Locals call it 'lobo de río' (river wolf) because packs coordinate hunts using over 20 distinct vocalizations.",
    adaptations: { cold: 22, heat: 94, altitudeOrWind: 40, droughtOrScarcity: 56 },
    animalVisuals: {
      silhouetteGroup: "otter",
      bodyLengthCm: 170,
      heightCm: 42,
      weightKg: 32,
      lifespanYears: 12,
      coatColors: ["#3c2a1e", "#5b4232", "#f0e3ce"],
      distinctiveFeature: "1.8 m apex river build & unique cream throat markings",
      diet: "Catfish, characins, piranhas, crabs, and small caimans",
    },
    wikiTitle: "Giant_otter",
  },
  {
    id: "eurasian-otter",
    name: "Eurasian Otter",
    scientificName: "Lutra lutra",
    domain: "animal",
    familyId: "otters",
    primaryCountry: "826",
    nativeCountries: [
      "826",
      "578",
      "276",
      "250",
      "724",
      "616",
      "643",
      "356",
      "156",
    ],
    coordinates: [-4.5, 56.8],
    biome: "temperate-forest",
    conservationStatus: "NT",
    variationTagline:
      "Earth's widest-ranging otter, spanning Atlantic rocky coasts to Himalayan streams",
    whyItDiverged:
      "Keeping the versatile ancestral river-otter blueprint (sleek waterproof pelt, closing ear/nose valves, and flexible fish diet) let it colonize rivers, peat bogs, and icy fjords across three continents.",
    visualClues: [
      "Long slender body with a thick muscular tapering tail and pale throat",
      "Distinct W-shaped bare dark nose pad separating it from other species",
      "Fully webbed feet built for silent cruising in clear rivers and sea lochs",
    ],
    funFact:
      "Coastal Scottish otters hunt in saltwater lochs but must wash salt out of their fur in freshwater pools every day to stay insulated.",
    adaptations: { cold: 82, heat: 58, altitudeOrWind: 78, droughtOrScarcity: 66 },
    animalVisuals: {
      silhouetteGroup: "otter",
      bodyLengthCm: 105,
      heightCm: 30,
      weightKg: 9.5,
      lifespanYears: 10,
      coatColors: ["#5e493a", "#856c58", "#d7cfc2"],
      distinctiveFeature: "Widest geographic range of any otter species",
      diet: "Eels, trout, salmon, frogs, crayfish, and coastal crabs",
    },
    wikiTitle: "Eurasian_otter",
  },
  {
    id: "north-american-river-otter",
    name: "North American River Otter",
    scientificName: "Lontra canadensis",
    domain: "animal",
    familyId: "otters",
    primaryCountry: "124",
    nativeCountries: ["124", "840"],
    coordinates: [-79.2, 46.4],
    biome: "boreal-taiga",
    conservationStatus: "LC",
    variationTagline:
      "Snow-sliding boreal swimmer built for frozen lakes and beaver ponds",
    whyItDiverged:
      "Crossing into North America's freezing rivers and snowy winters selected for a thick grease-proof undercoat, sensitive whiskers that detect fish in pitch-dark ice water, and a habit of belly-sliding up to 25 km/h across snow.",
    visualClues: [
      "Thick, conical tail making up nearly 40% of its total body length",
      "Broad whiskered snout with a large spade-shaped dark nose",
      "Dense dark-chocolate coat that sheds freezing water instantly",
    ],
    funFact:
      "It can hold its breath for up to 8 minutes under frozen lake ice and drops its heart rate dramatically while diving.",
    adaptations: { cold: 92, heat: 48, altitudeOrWind: 72, droughtOrScarcity: 68 },
    animalVisuals: {
      silhouetteGroup: "otter",
      bodyLengthCm: 112,
      heightCm: 30,
      weightKg: 10.5,
      lifespanYears: 13,
      coatColors: ["#3e2f24", "#6e5642", "#c8bca9"],
      distinctiveFeature: "Snow-sliding travel & 8-minute under-ice dives",
      diet: "Fish, crayfish, frogs, turtles, and aquatic insects",
    },
    wikiTitle: "North_American_river_otter",
  },
  {
    id: "asian-small-clawed-otter",
    name: "Asian Small-Clawed Otter",
    scientificName: "Aonyx cinereus",
    domain: "animal",
    familyId: "otters",
    primaryCountry: "360",
    nativeCountries: ["360", "458", "764", "356", "156", "050", "608"],
    coordinates: [103.8, 1.8],
    biome: "tropical-rainforest",
    conservationStatus: "VU",
    variationTagline:
      "World's smallest otter, trading webbed claws for nimble crab-digging fingers",
    whyItDiverged:
      "Hunting crabs and snails in shallow muddy Asian mangroves and rice paddies favored shrinking its claws and webbing so its forepaws work like sensitive human hands to feel under rocks and mud.",
    visualClues: [
      "Tiny compact frame (~3.5 kg) with almost no visible claws on its finger tips",
      "Partially webbed dextrous front paws used to juggle pebbles and pry shells",
      "Creamy pale cheeks and throat contrasting with warm brown fur",
    ],
    funFact:
      "Lives in bustling extended family clans of up to 12–15 otters where older siblings help babysit newborn pups.",
    adaptations: { cold: 28, heat: 92, altitudeOrWind: 45, droughtOrScarcity: 60 },
    animalVisuals: {
      silhouetteGroup: "otter",
      bodyLengthCm: 75,
      heightCm: 22,
      weightKg: 3.5,
      lifespanYears: 14,
      coatColors: ["#685343", "#8d7562", "#e8dfd2"],
      distinctiveFeature: "Hand-like dextrous paws & smallest otter size",
      diet: "Crabs, snails, mollusks, mudskippers, and frogs",
    },
    wikiTitle: "Asian_small-clawed_otter",
  },
  {
    id: "african-clawless-otter",
    name: "African Clawless Otter",
    scientificName: "Aonyx capensis",
    domain: "animal",
    familyId: "otters",
    primaryCountry: "710",
    nativeCountries: ["710", "404", "834", "072", "516", "894", "231"],
    coordinates: [22.8, -33.6],
    biome: "savanna-grassland",
    conservationStatus: "NT",
    variationTagline:
      "Large clawless crab-crusher with unwebbed finger-paws and massive flat molars",
    whyItDiverged:
      "Foraging in rocky African streams and coastal kelp pools where crabs hide in tight crevices favored totally unwebbed, clawless front fingers paired with broad skull-crushing molars instead of sharp fish teeth.",
    visualClues: [
      "Striking crisp white cheeks, chin, and chest bib against chestnut-brown fur",
      "Unwebbed front hands completely lacking claws for probing under rocks",
      "Heavy stocky build, second-heaviest freshwater otter after the Giant Otter",
    ],
    funFact:
      "Despite living near Cape coastlines in South Africa, it hunts mostly at twilight and walks surprisingly long distances overland between rivers.",
    adaptations: { cold: 38, heat: 86, altitudeOrWind: 55, droughtOrScarcity: 78 },
    animalVisuals: {
      silhouetteGroup: "otter",
      bodyLengthCm: 130,
      heightCm: 34,
      weightKg: 16,
      lifespanYears: 14,
      coatColors: ["#4f3a2c", "#7c624d", "#f4f0e6"],
      distinctiveFeature: "Totally clawless tactile hands & white facial bib",
      diet: "Freshwater and marine crabs, frogs, lobsters, and fish",
    },
    wikiTitle: "African_clawless_otter",
  },
  {
    id: "congo-clawless-otter",
    name: "Congo Clawless Otter",
    scientificName: "Aonyx congicus",
    domain: "animal",
    familyId: "otters",
    primaryCountry: "180",
    nativeCountries: ["180", "178", "120", "266", "800", "646"],
    coordinates: [19.4, -0.8],
    biome: "tropical-rainforest",
    conservationStatus: "NT",
    variationTagline:
      "Elusive Congo rainforest specialist that digs earthworms and swamp frogs from mud",
    whyItDiverged:
      "Isolated inside dense, swampy Congo Basin rainforests where clear fast rivers are rare, it evolved slender probing fingers, softer earthworm-eating teeth, and distinctive dark mask marks between its eyes and nose.",
    visualClues: [
      "Silvery-frosted guard hairs giving a subtly speckled sheen in jungle shade",
      "Dark patch between each eye and nostril framing pale cheeks",
      "Long slender clawless front digits built for rooting in soft swamp mud",
    ],
    funFact:
      "One of the least-studied carnivores on Earth, so secretive in Congo swamp forests that wild photos are extraordinarily rare.",
    adaptations: { cold: 18, heat: 95, altitudeOrWind: 35, droughtOrScarcity: 52 },
    animalVisuals: {
      silhouetteGroup: "otter",
      bodyLengthCm: 122,
      heightCm: 32,
      weightKg: 15,
      lifespanYears: 12,
      coatColors: ["#4a3c32", "#7e7167", "#dad5cc"],
      distinctiveFeature: "Swamp-mud foraging fingers & elusive Congo range",
      diet: "Earthworms, swamp frogs, crabs, and small wetland fish",
    },
    wikiTitle: "Congo_clawless_otter",
  },
  {
    id: "smooth-coated-otter",
    name: "Smooth-Coated Otter",
    scientificName: "Lutrogale perspicillata",
    domain: "animal",
    familyId: "otters",
    primaryCountry: "356",
    nativeCountries: ["356", "050", "524", "764", "458", "360"],
    coordinates: [78.4, 25.5],
    biome: "tropical-rainforest",
    conservationStatus: "VU",
    variationTagline:
      "Sleek cooperative river fisher, famous for Singapore's thriving city otter families",
    whyItDiverged:
      "Chasing schooling fish in broad warm Asian rivers and coastal mangroves favored ultra-short velvety fur, a flattened rudder tail, and tight V-shaped pack-herding tactics to drive fish into shallows.",
    visualClues: [
      "Remarkably sleek, short velvety coat that looks almost glossy when wet",
      "Slightly flattened, broad paddle-like tail rather than a round cylinder",
      "Large rounded head with a clean pale cream underside",
    ],
    funFact:
      "In Bangladesh, traditional fishermen have trained Smooth-Coated Otters for centuries to herd wild fish straight into their nets.",
    adaptations: { cold: 28, heat: 92, altitudeOrWind: 45, droughtOrScarcity: 64 },
    animalVisuals: {
      silhouetteGroup: "otter",
      bodyLengthCm: 118,
      heightCm: 32,
      weightKg: 11,
      lifespanYears: 14,
      coatColors: ["#594638", "#856d5a", "#e4dacb"],
      distinctiveFeature: "Sleek short coat & cooperative fish-herding packs",
      diet: "Large river fish, crabs, frogs, and waterbirds",
    },
    wikiTitle: "Smooth-coated_otter",
  },
  {
    id: "hairy-nosed-otter",
    name: "Hairy-Nosed Otter",
    scientificName: "Lutra sumatrana",
    domain: "animal",
    familyId: "otters",
    primaryCountry: "458",
    nativeCountries: ["458", "360", "764"],
    coordinates: [101.8, 3.1],
    biome: "tropical-rainforest",
    conservationStatus: "EN",
    variationTagline:
      "Asia's rarest otter, thought extinct until rediscovered in 1998 with a fur-covered nose",
    whyItDiverged:
      "Tucked inside acidic peat-swamp forests of Southeast Asia, it retained a completely furred nose pad (the only otter with hair across its rhinarium!) and a crisp pale lip marking.",
    visualClues: [
      "Nose pad covered in fine short dark hairs instead of bare rubbery skin",
      "Rich dark-chocolate coat paired with a sharp white upper lip and chin",
      "Long slender body and fully webbed clawed feet for tangled swamp roots",
    ],
    funFact:
      "Declared likely extinct in the late 1990s until field biologists rediscovered surviving pockets in Thailand, Malaysia, and Sumatra.",
    adaptations: { cold: 18, heat: 94, altitudeOrWind: 40, droughtOrScarcity: 48 },
    animalVisuals: {
      silhouetteGroup: "otter",
      bodyLengthCm: 108,
      heightCm: 28,
      weightKg: 7.5,
      lifespanYears: 10,
      coatColors: ["#33251c", "#584234", "#f1ebe0"],
      distinctiveFeature: "Fur-covered nose pad & peat-swamp rarity",
      diet: "Swamp fish, water snakes, frogs, and freshwater crabs",
    },
    wikiTitle: "Hairy-nosed_otter",
  },
  {
    id: "spotted-necked-otter",
    name: "Spotted-Necked Otter",
    scientificName: "Hydrictis maculicollis",
    domain: "animal",
    familyId: "otters",
    primaryCountry: "404",
    nativeCountries: ["404", "834", "800", "710", "894", "180", "120"],
    coordinates: [33.4, -1.2],
    biome: "savanna-grassland",
    conservationStatus: "NT",
    variationTagline:
      "Clear-water sight hunter of Africa's Great Lakes with cream throat blotches",
    whyItDiverged:
      "Unlike its crab-feeling African Clawless neighbor, it specialized on fast fish in clear lakes like Lake Victoria and Lake Tanganyika, keeping sharp claws, full webbing, and keen underwater vision.",
    visualClues: [
      "Creamy irregular spots and blotches scattered across the throat and neck",
      "Fully webbed clawed feet built for high-speed chases after cichlid fish",
      "Slender streamlined body, about half the weight of the African Clawless Otter",
    ],
    funFact:
      "Because it hunts primarily by sight in clear water, muddy river runoff from deforestation hits this species much harder than clawless otters.",
    adaptations: { cold: 32, heat: 86, altitudeOrWind: 55, droughtOrScarcity: 66 },
    animalVisuals: {
      silhouetteGroup: "otter",
      bodyLengthCm: 98,
      heightCm: 27,
      weightKg: 5.5,
      lifespanYears: 11,
      coatColors: ["#49382c", "#745d4c", "#efe4cf"],
      distinctiveFeature: "Spotted neck pattern & clear-lake sight hunting",
      diet: "Cichlids, small lake fish, frogs, and freshwater crustaceans",
    },
    wikiTitle: "Spotted-necked_otter",
  },
  {
    id: "neotropical-otter",
    name: "Neotropical Otter",
    scientificName: "Lontra longicaudis",
    domain: "animal",
    familyId: "otters",
    primaryCountry: "484",
    nativeCountries: ["484", "188", "170", "604", "076", "068", "032"],
    coordinates: [-92.5, 16.8],
    biome: "tropical-rainforest",
    conservationStatus: "NT",
    variationTagline:
      "Agile Central & South American generalist navigating mountain creeks to mangrove lagoons",
    whyItDiverged:
      "Spreading south from North American Lontra ancestors into warm neotropical rivers from Mexico to Argentina, it stayed medium-sized and solitary to slip cleanly into smaller creeks untouched by Giant Otters.",
    visualClues: [
      "Smooth cinnamon-to-grayish brown coat with a silvery-buff throat",
      "Long tapering tail and rounded ears set low on a flat hydrodynamic skull",
      "Strong clawed fully webbed paws gripping slippery waterfall boulders",
    ],
    funFact:
      "Where its range overlaps with Giant Otters in South America, it avoids conflict by hunting smaller tributaries and moving at different hours.",
    adaptations: { cold: 34, heat: 88, altitudeOrWind: 64, droughtOrScarcity: 68 },
    animalVisuals: {
      silhouetteGroup: "otter",
      bodyLengthCm: 110,
      heightCm: 29,
      weightKg: 9,
      lifespanYears: 12,
      coatColors: ["#5f4a3a", "#89725f", "#dcd2c3"],
      distinctiveFeature: "Versatile solitary creek specialist across Latin America",
      diet: "Fish, freshwater prawns, crabs, and small reptiles",
    },
    wikiTitle: "Neotropical_otter",
  },
  {
    id: "marine-otter",
    name: "Marine Otter",
    scientificName: "Lontra felina",
    domain: "animal",
    familyId: "otters",
    primaryCountry: "604",
    nativeCountries: ["604", "152", "032"],
    coordinates: [-71.6, -29.8],
    biome: "coastal-island",
    conservationStatus: "EN",
    variationTagline:
      "South America's tiny 'sea cat', built to surf crashing Pacific boulder waves",
    whyItDiverged:
      "Taking a completely separate evolutionary leap into the ocean from the Sea Otter, this tiny coastal river-otter cousin stayed under 5 kg so it could dart into wave-battered sea caves along Peru and Chile's desert coast.",
    visualClues: [
      "Compact coarse dark-brown coat built to shrug off sharp barnacles and surf",
      "Smallest fully marine mammal in the entire world (~4.5 kg)",
      "Hunts crashing rocky surf zones rather than calm kelp beds",
    ],
    funFact:
      "Known locally as 'chungungo' or 'gato marino' (sea cat), unlike Sea Otters, it rarely sleeps in water and retreats into wave-cut cliff caves.",
    adaptations: { cold: 72, heat: 54, altitudeOrWind: 92, droughtOrScarcity: 70 },
    animalVisuals: {
      silhouetteGroup: "otter",
      bodyLengthCm: 92,
      heightCm: 24,
      weightKg: 4.5,
      lifespanYears: 10,
      coatColors: ["#3e3127", "#695647", "#bfb3a3"],
      distinctiveFeature: "Smallest marine mammal & crashing-surf cave specialist",
      diet: "Rock crabs, shrimp, coastal mollusks, and rocky-shore fish",
    },
    wikiTitle: "Marine_otter",
  },
  {
    id: "southern-river-otter",
    name: "Southern River Otter",
    scientificName: "Lontra provocax",
    domain: "animal",
    familyId: "otters",
    primaryCountry: "152",
    nativeCountries: ["152", "032"],
    coordinates: [-72.8, -42.5],
    biome: "alpine-montane",
    conservationStatus: "EN",
    variationTagline:
      "Patagonian glacial-fjord hunter clinging to cold southern beech rivers and icy inlets",
    whyItDiverged:
      "Pushed to the southern tip of South America in icy Andean meltwater rivers and windswept Patagonian fjords, it thickened its velvety dark coat and specialized on cold-water crustaceans and coastal fish.",
    visualClues: [
      "Velvety dark-brown back contrasting with a silvery-white underside",
      "Stocky insulated body adapted to frigid Patagonian glacial rivers and fjords",
      "Dense root-bank dens hidden beneath southern beech overhangs",
    ],
    funFact:
      "Called 'huillín' in Mapudungun, it has the smallest remaining range of any South American river otter.",
    adaptations: { cold: 88, heat: 32, altitudeOrWind: 86, droughtOrScarcity: 58 },
    animalVisuals: {
      silhouetteGroup: "otter",
      bodyLengthCm: 106,
      heightCm: 28,
      weightKg: 8.5,
      lifespanYears: 11,
      coatColors: ["#3d2f26", "#665246", "#d8d5cf"],
      distinctiveFeature: "Glacial Patagonian fjord & southern-beech river build",
      diet: "Patagonian crayfish, crabs, mussels, and cold-water fish",
    },
    wikiTitle: "Southern_river_otter",
  },

  // ======================== 2 MISSING BEARS (Ursidae -> 8 / 8) ========================
  {
    id: "american-black-bear",
    name: "American Black Bear",
    scientificName: "Ursus americanus",
    domain: "animal",
    familyId: "bears",
    primaryCountry: "124",
    nativeCountries: ["124", "840", "484"],
    coordinates: [-78.5, 45.8],
    biome: "temperate-forest",
    conservationStatus: "LC",
    variationTagline:
      "Agile tree-climbing woodland generalist, ranging from jet-black to cinnamon and rare white Spirit Bears",
    whyItDiverged:
      "Sharing North America with larger grizzlies pushed it to stay smaller, keep short sharply curved tree-climbing claws so cubs can escape up trunks, and diversify into black, cinnamon, glacier-blue, and white Kermode coats.",
    visualClues: [
      "Straight facial profile with taller pointed ears and no grizzly shoulder hump",
      "Short, tightly curved claws built for sprinting straight up pine trunks",
      "Color varies by region, black in eastern woods, cinnamon in dry western slopes",
    ],
    funFact:
      "Along British Columbia's Great Bear Rainforest, a recessive gene produces snow-white 'Spirit Bears' that catch salmon better in bright daylight.",
    adaptations: { cold: 84, heat: 68, altitudeOrWind: 74, droughtOrScarcity: 82 },
    animalVisuals: {
      silhouetteGroup: "bear",
      bodyLengthCm: 165,
      heightCm: 90,
      weightKg: 135,
      lifespanYears: 25,
      coatColors: ["#1b1b1d", "#4a3728", "#9c7c5c"],
      distinctiveFeature: "Curved tree-climbing claws & Spirit Bear coat morphs",
      diet: "Berries, acorns, insects, salmon, shoots, and carrion",
    },
    wikiTitle: "American_black_bear",
  },
  {
    id: "asiatic-black-bear",
    name: "Asiatic Black Bear",
    scientificName: "Ursus thibetanus",
    domain: "animal",
    familyId: "bears",
    primaryCountry: "392",
    nativeCountries: ["392", "156", "356", "524", "643", "764"],
    coordinates: [137.8, 36.4],
    biome: "alpine-montane",
    conservationStatus: "VU",
    variationTagline:
      "Crescent-chested 'Moon Bear' nesting high in Himalayan and Japanese mountain trees",
    whyItDiverged:
      "Living across steep monsoon mountains from the Himalayas to Japan's Honshū Alps favored huge round satellite ears, a thick neck ruff, strong upper-body climbing muscles, and a bright white V-shaped chest crescent.",
    visualClues: [
      "Distinctive bright white V- or crescent-shaped 'moon' blaze across its chest",
      "Extra-large rounded Mickey-Mouse-like ears and fluffy neck ruff",
      "Builds leafy branch platforms high in oak canopies to feast on acorns",
    ],
    funFact:
      "Often walks upright on its hind legs for over a quarter-mile while carrying armfuls of acorns or checking mountain trails.",
    adaptations: { cold: 76, heat: 64, altitudeOrWind: 88, droughtOrScarcity: 72 },
    animalVisuals: {
      silhouetteGroup: "bear",
      bodyLengthCm: 155,
      heightCm: 85,
      weightKg: 120,
      lifespanYears: 25,
      coatColors: ["#18181b", "#3a393c", "#f3efe6"],
      distinctiveFeature: "White chest moon crescent & canopy acorn nests",
      diet: "Acorns, beechnuts, cherries, bamboo shoots, honey, and insects",
    },
    wikiTitle: "Asian_black_bear",
  },
];

// ============================================================================
// OTTER CLICKABLE ANATOMY PARTS (all 13 living species covered)
// ============================================================================
export const OTTER_ANATOMY: FamilyAnatomySpec = {
  familyId: "otters",
  diagramType: "otter",
  subtitle:
    "How one ancestral river swimmer reshaped its fur, paws, tail, and teeth across oceans, jungles, and glacial fjords.",
  parts: [
    {
      id: "fur",
      label: "Fur & Insulation",
      x: 48,
      y: 36,
      principleTitle: "Water temperature dictates hair density",
      principleSummary:
        "Otters have almost no blubber, instead they trap microscopic air bubbles inside specialized underfur, ranging from sleek short tropical coats to the densest fur on Earth.",
      variations: [
        {
          speciesId: "sea-otter",
          headline: "1 million hairs/sq in, densest fur on Earth",
          whyEvolved:
            "Living full-time in 4 °C Pacific ocean water without blubber required an airtight microscopic air-blanket coat.",
        },
        {
          speciesId: "giant-otter",
          headline: "Short velvety water-shedding coat + throat ID",
          whyEvolved:
            "Warm Amazon water needs fast-drying sleek fur rather than heavy winter loft, plus bright cream throat badges for pack recognition.",
        },
        {
          speciesId: "eurasian-otter",
          headline: "Dual-layer river & coastal sea-loch coat",
          whyEvolved:
            "Interlocking guard hairs shield dense underfur from freezing northern streams and salty Atlantic coves.",
        },
        {
          speciesId: "north-american-river-otter",
          headline: "Ice-shedding grease-proof boreal coat",
          whyEvolved:
            "Dense oiled guard hairs let it climb out of freezing Canadian lakes without ice freezing solid onto its skin.",
        },
        {
          speciesId: "asian-small-clawed-otter",
          headline: "Lightweight tropical mud-shedding fur",
          whyEvolved:
            "Warm humid Asian wetlands prevent overheating when fur stays short, soft, and quick to rinse clean.",
        },
        {
          speciesId: "african-clawless-otter",
          headline: "Thick chestnut coat with bright white bib",
          whyEvolved:
            "Handles cool Cape coastal currents and warm inland rivers alike while breaking up its silhouette.",
        },
        {
          speciesId: "congo-clawless-otter",
          headline: "Silvery-frosted jungle shade camouflage",
          whyEvolved:
            "Pale-tipped guard hairs blend into dappled rainforest swamp light.",
        },
        {
          speciesId: "smooth-coated-otter",
          headline: "Ultra-short hydrodynamic glossy pelt",
          whyEvolved:
            "Minimizes drag when chasing fast schooling fish in warm Asian rivers.",
        },
        {
          speciesId: "hairy-nosed-otter",
          headline: "Unique furred nose pad + dark swamp coat",
          whyEvolved:
            "The only otter whose nose pad itself grows protective hair, suited to dark acidic peat swamps.",
        },
        {
          speciesId: "spotted-necked-otter",
          headline: "Spotted cream neck & sleek lake fur",
          whyEvolved:
            "Streamlined coat reduces water drag during fast visual fish chases in Africa's Great Lakes.",
        },
        {
          speciesId: "neotropical-otter",
          headline: "Medium cinnamon coat for warm creeks",
          whyEvolved:
            "Balances mountain-stream chill and tropical lowland heat across Central and South America.",
        },
        {
          speciesId: "marine-otter",
          headline: "Coarse barnacle-proof surf armor",
          whyEvolved:
            "Tough outer guard hairs resist scraping against sharp rocky Pacific wave caves.",
        },
        {
          speciesId: "southern-river-otter",
          headline: "Thick velvety Patagonian fjord coat",
          whyEvolved:
            "Insulates against icy Andean meltwater and sub-Antarctic winds at South America's tip.",
        },
      ],
    },
    {
      id: "paws",
      label: "Paws & Claws",
      x: 34,
      y: 74,
      principleTitle: "Swimming paddles vs. crab-feeling fingers",
      principleSummary:
        "Fast fish hunters evolve full webbing and claws, ocean swimmers grow hind flippers, and crab-foragers lose webbing and claws altogether so their paws act like hands!",
      variations: [
        {
          speciesId: "sea-otter",
          headline: "Flipper-like hind feet + tool-holding forepaws",
          whyEvolved:
            "Oversized hind flippers propel it on its back while padded forepaws grip rocks to smash urchins.",
        },
        {
          speciesId: "giant-otter",
          headline: "Huge fully webbed river paddles",
          whyEvolved:
            "Wide webbing powers explosive lunges against fast Amazon catfish.",
        },
        {
          speciesId: "eurasian-otter",
          headline: "Balanced webbed claws for bank & river",
          whyEvolved:
            "Combines strong swimming thrust with digging grip for riverbank holts.",
        },
        {
          speciesId: "north-american-river-otter",
          headline: "Snow-gripping webbed pads",
          whyEvolved:
            "Full webbing swims under ice while sturdy claws dig snow tunnels and grip icy banks.",
        },
        {
          speciesId: "asian-small-clawed-otter",
          headline: "Hand-like fingers with tiny vestigial claws",
          whyEvolved:
            "Reduced webbing lets nimble fingertips feel under muddy mangrove rocks for crabs and snails.",
        },
        {
          speciesId: "african-clawless-otter",
          headline: "Completely unwebbed, clawless front hands",
          whyEvolved:
            "Sensitive human-like fingers probe dark rocky crevices for crabs without needing clear water.",
        },
        {
          speciesId: "congo-clawless-otter",
          headline: "Slender mud-probing swamp fingers",
          whyEvolved:
            "Elongated clawless digits dig earthworms and frogs straight out of soft Congo peat mud.",
        },
        {
          speciesId: "smooth-coated-otter",
          headline: "Large webbed high-speed fish paddles",
          whyEvolved:
            "Built for cooperative open-river sprints herding fish schools.",
        },
        {
          speciesId: "hairy-nosed-otter",
          headline: "Strongly clawed webbed swamp feet",
          whyEvolved:
            "Grips submerged tree roots and slippery peat banks in dense forests.",
        },
        {
          speciesId: "spotted-necked-otter",
          headline: "Full webbing + sharp fish-grabbing claws",
          whyEvolved:
            "Unlike clawless African neighbors, it chases slippery cichlids in open clear lakes.",
        },
        {
          speciesId: "neotropical-otter",
          headline: "Sturdy webbed boulder-gripping paws",
          whyEvolved:
            "Navigates rushing rocky creeks and mossy waterfalls across Latin America.",
        },
        {
          speciesId: "marine-otter",
          headline: "Strong clawed surf-climbing feet",
          whyEvolved:
            "Clings tightly to slick wave-pounded coastal rocks and sea-cave ledges.",
        },
        {
          speciesId: "southern-river-otter",
          headline: "Cold-water webbed fjord paddles",
          whyEvolved:
            "Powers through icy river currents while gripping wet southern-beech roots.",
        },
      ],
    },
    {
      id: "tail",
      label: "Tail & Rudder",
      x: 82,
      y: 58,
      principleTitle: "Propeller shape tracks swimming style",
      principleSummary:
        "River sprinters evolve thick muscular or wing-flattened tails as underwater engines, while floating Sea Otters flatten theirs into a compact sculling rudder.",
      variations: [
        {
          speciesId: "sea-otter",
          headline: "Short horizontally flattened sculling rudder",
          whyEvolved:
            "Steers gently while floating belly-up, avoiding extra surface area that would lose ocean heat.",
        },
        {
          speciesId: "giant-otter",
          headline: "Broad wing-edged hydrofoil tail",
          whyEvolved:
            "Wide lateral ridges act like twin blades powering 1.8 m sprints in deep Amazon channels.",
        },
        {
          speciesId: "eurasian-otter",
          headline: "Long muscular tapering propeller",
          whyEvolved:
            "Drives agile S-curve turns around river boulders and underwater reeds.",
        },
        {
          speciesId: "north-american-river-otter",
          headline: "Thick conical tail (40% of length)",
          whyEvolved:
            "Acts as both an underwater propeller and a rudder during high-speed snow slides.",
        },
        {
          speciesId: "asian-small-clawed-otter",
          headline: "Compact tapered balance tail",
          whyEvolved:
            "Lighter and shorter because it spends more time wading and foraging in shallow mud.",
        },
        {
          speciesId: "african-clawless-otter",
          headline: "Heavy muscular counterbalance tail",
          whyEvolved:
            "Steadies its bulky 16 kg body while diving into rocky pools and walking overland.",
        },
        {
          speciesId: "congo-clawless-otter",
          headline: "Stout low-drag swamp tail",
          whyEvolved:
            "Threads cleanly through tangled rainforest floodplains and muddy pools.",
        },
        {
          speciesId: "smooth-coated-otter",
          headline: "Flattened paddle-shaped tail",
          whyEvolved:
            "Produces extra thrust during coordinated pack-herding chases in wide rivers.",
        },
        {
          speciesId: "hairy-nosed-otter",
          headline: "Slender flattened peat-stream tail",
          whyEvolved:
            "Steers tightly through narrow flooded forest channels.",
        },
        {
          speciesId: "spotted-necked-otter",
          headline: "Whip-like agile lake rudder",
          whyEvolved:
            "Enables sharp banking turns when chasing darting cichlids in Lake Victoria.",
        },
        {
          speciesId: "neotropical-otter",
          headline: "Long tapered creek stabilizer",
          whyEvolved:
            "Balances fast climbs over waterfalls and tight turns in jungle streams.",
        },
        {
          speciesId: "marine-otter",
          headline: "Compact wave-cutting rudder",
          whyEvolved:
            "Keeps its small body agile inside turbulent crashing coastal surf.",
        },
        {
          speciesId: "southern-river-otter",
          headline: "Thick insulated fjord propeller",
          whyEvolved:
            "Drives dives through strong Patagonian tidal currents.",
        },
      ],
    },
    {
      id: "teeth",
      label: "Teeth & Whiskers",
      x: 18,
      y: 34,
      principleTitle: "Shell-crushing molars vs. fish-slicing fangs",
      principleSummary:
        "You can tell what any otter eats from its mouth alone: sharp gripping premolars for slippery fish, or broad flat nutcracker molars for crabs, clams, and urchins.",
      variations: [
        {
          speciesId: "sea-otter",
          headline: "Broad flat pebble-crushing molars",
          whyEvolved:
            "Even after smashing shells with rocks, rounded blunt molars crush spiky urchin tests and tough clams.",
        },
        {
          speciesId: "giant-otter",
          headline: "Massive fish-shearing apex jaws",
          whyEvolved:
            "Long sharp canines grip armored Amazon catfish and even subdue small caimans.",
        },
        {
          speciesId: "eurasian-otter",
          headline: "Sharp fish-slicing carnassials + vibration whiskers",
          whyEvolved:
            "Built to snap fast trout and eels even in murky twilight rivers.",
        },
        {
          speciesId: "north-american-river-otter",
          headline: "Ice-water sonar whiskers + fish fangs",
          whyEvolved:
            "Ultra-sensitive vibrissae detect tiny fish wakes in dark water under frozen ice.",
        },
        {
          speciesId: "asian-small-clawed-otter",
          headline: "Wide flat crab-cracking back teeth",
          whyEvolved:
            "Specialized for crunching hard mangrove crab shells and freshwater snails.",
        },
        {
          speciesId: "african-clawless-otter",
          headline: "Huge nutcracker molars",
          whyEvolved:
            "Massive cheek teeth pulverize thick freshwater and coastal crab carapaces.",
        },
        {
          speciesId: "congo-clawless-otter",
          headline: "Lighter narrow teeth for soft prey",
          whyEvolved:
            "Earthworms and soft swamp frogs don't need giant bone-crushing crab molars.",
        },
        {
          speciesId: "smooth-coated-otter",
          headline: "Sturdy large-fish gripping jaws",
          whyEvolved:
            "Locks onto big slippery Asian river carp and catfish during pack hunts.",
        },
        {
          speciesId: "hairy-nosed-otter",
          headline: "Long slender fish-and-snake jaws",
          whyEvolved:
            "Snatches darting peat-swamp fish and water snakes in dark tannin water.",
        },
        {
          speciesId: "spotted-necked-otter",
          headline: "Razor-sharp piscivore teeth",
          whyEvolved:
            "Classic fish-specialist dentition evolved for chasing fast lake cichlids.",
        },
        {
          speciesId: "neotropical-otter",
          headline: "All-purpose fish & prawn jaws",
          whyEvolved:
            "Handles both slippery creek fish and hard-shelled river crustaceans.",
        },
        {
          speciesId: "marine-otter",
          headline: "High-crowned rock-crab shearing teeth",
          whyEvolved:
            "Crunches hard intertidal crabs and coastal shellfish pulled from surf rocks.",
        },
        {
          speciesId: "southern-river-otter",
          headline: "Crustacean-crushing fjord jaws",
          whyEvolved:
            "Specializes on cold-water Patagonian crayfish and coastal crabs.",
        },
      ],
    },
  ],
};

// ============================================================================
// OTTER EXTINCT RELATIVES
// ============================================================================
export const OTTER_EXTINCT_SPECIES: ExtinctSpeciesEntry[] = [
  {
    id: "ext-siamogale",
    name: "Wolf-Sized Giant Otter",
    scientificName: "Siamogale melilutra",
    domain: "animal",
    familyId: "otters",
    eraLabel: "Late Miocene · ~6.2 Million Years Ago",
    epoch: "Miocene",
    regionLabel: "Yunnan, China (Ancient Wetlands)",
    sizeHeadline: "~50 kg · size of a full-grown Gray Wolf",
    whyItDominated:
      "Weighed nearly double today's largest otters with a bizarre badger-like skull and colossal shell-crushing bite, built to smash giant Miocene river clams and turtles.",
    whyItVanished:
      "Swamp drying and cooling climate shifts in East Asia eliminated the huge warm-water mollusk wetlands it depended on.",
    closestLivingId: "giant-otter",
    powerStats: [82, 84, 72, 78],
    signatureEdge: "50 kg wolf-sized swamp frame & massive mollusk-crushing skull",
    wikiTitle: "Siamogale",
  },
  {
    id: "ext-japanese-river-otter",
    name: "Japanese River Otter",
    scientificName: "Lutra nippon",
    domain: "animal",
    familyId: "otters",
    eraLabel: "Modern · Declared Extinct 2012",
    epoch: "Holocene",
    regionLabel: "Japan (Honshū, Shikoku & Kyūshū)",
    sizeHeadline: "~1 m · once lived even inside Tokyo rivers",
    whyItDominated:
      "Once abundant across Japan's clear mountain streams and coastal bays, inspiring centuries of Japanese folklore (kawauso).",
    whyItVanished:
      "Relentless 19th–20th century fur hunting followed by post-war river pollution wiped it out, last confirmed sighting was in 1979.",
    closestLivingId: "eurasian-otter",
    powerStats: [48, 52, 74, 58],
    signatureEdge: "Island-evolved river cousin lost in our lifetime (2012)",
    wikiTitle: "Japanese_river_otter",
  },
];

// ============================================================================
// OTTER 4-STAGE EVOLUTION TIMELINE
// ============================================================================
export const OTTER_EVOLUTION_TIMELINE: LineageEvolutionTimeline = {
  familyId: "otters",
  hookQuestion:
    "How did one Eurasian river weasel split into 13 species, from 1.8 m Amazon pack hunters to rock-using Pacific divers?",
  hundredYearReality:
    "Otters looked the same 150 years ago, except the 1800s fur trade wiped Sea Otters down to ~1,000 survivors and completely erased the Japanese River Otter.",
  stages: [
    {
      key: "deep-past",
      stepNumber: 1,
      label: "Deep Ancestor",
      timeBadge: "~11.4 Million Years Ago",
      emoji: "🦴",
      headline: "Weasels Stepping Into the Water",
      subjectName: "Potamotherium & Early Lutrinae",
      sizeOrFormBadge: "~1.5 m · slender freshwater diver",
      whatItLookedLike:
        "Otters branched off the weasel family (Mustelidae) in ancient Eurasia, elongating their spines, sealing their ears underwater, and turning whiskers into motion-sensing sonar.",
      whyItChanged:
        "Freshwater rivers offered year-round fish and crabs with fewer land predators if a weasel could master underwater agility.",
      traits: ["Weasel family roots", "Water-sealing ears", "Sonar whiskers"],
    },
    {
      key: "big-split",
      stepNumber: 2,
      label: "The Big Split",
      timeBadge: "7M → 2M Years Ago",
      emoji: "🧬",
      headline: "Rivers, Swamps & Two Separate Leaps to Sea",
      subjectName: "13 Living Specialists Across 5 Continents",
      sizeOrFormBadge: "3.5 kg Small-Clawed → 32 kg Giant Otter",
      whatItLookedLike:
        "Otters crossed land bridges into Africa and the Americas, splitting by habitat: clawless hand-paws for muddy Asian/African crab flats, huge pack-hunting Giant Otters in the Amazon, and TWO independent ocean leaps (North Pacific Sea Otter & South American Marine Otter)!",
      whyItChanged:
        "Every waterway demanded a different tool, densest fur on Earth for 4 °C Pacific kelp, unwebbed fingers for mangrove mud, and hydrofoil tails for Amazon rivers.",
      traits: ["2 separate sea leaps", "Clawless hand-paws", "Amazon pack giants"],
    },
    {
      key: "recent-past",
      stepNumber: 3,
      label: "100–200 Years Ago",
      timeBadge: "1820s – 1970s",
      emoji: "📜",
      headline: "The Fur Trade Crash & Lost Japanese Otter",
      subjectName: "Sea Otter Near-Extinction & Lutra nippon",
      sizeOrFormBadge: "~300,000 Sea Otters → <2,000 by 1911",
      whatItLookedLike:
        "Wild otters looked identical in 1826, but maritime fur hunters nearly wiped out Sea Otters across the entire Pacific Rim by 1911, and fur hunting plus river pollution erased Japan's native river otter (last seen 1979).",
      whyItChanged:
        "Having the densest fur on Earth made Sea Otters the #1 fur-trade target until the 1911 International Fur Seal Treaty saved them at the buzzer.",
      traits: ["1911 treaty rescue", "Japanese Otter lost", "Hairy-Nosed 'vanished'"],
    },
    {
      key: "today-live",
      stepNumber: 4,
      label: "Today & Live Evolution",
      timeBadge: "Right Now (2020s)",
      emoji: "⚡",
      headline: "Urban Comebacks & Kelp-Forest Heroes",
      subjectName: "Singapore City Otters & Pacific Rebound",
      sizeOrFormBadge: "Sea Otters back to ~125,000+",
      whatItLookedLike:
        "Smooth-Coated Otters moved straight into downtown Singapore's skyscrapers and marinas, while returning Sea Otters are restoring entire Pacific kelp forests by keeping spiky sea urchins in check!",
      whyItChanged:
        "Cleaner urban rivers and coastal protections show how fast smart, social otters adapt, even learning to cross city crosswalks together.",
      traits: ["Singapore city clans", "Kelp forest guardians", "Hairy-Nosed rediscovered"],
    },
  ],
};

// ============================================================================
// AUDITABLE ORIGIN + COMPLETENESS METADATA FOR ALL 20 LINEAGES
// ============================================================================
export const LINEAGE_AUDIT_LIST: LineageAuditInfo[] = [
  {
    familyId: "otters",
    originCoords: [65, 48],
    originRegion: "Eurasia (~11.4M yrs ago)",
    ancestorName: "Early Lutrinae (River Weasels)",
    ancestorEra: "Late Miocene",
    ancestorSummary:
      "Slender freshwater mustelids in Eurasia spread across 5 continents, splitting into river hunters, mud-probing crab specialists, and two separate ocean-going lineages.",
    realSpeciesTotal: 13,
    isComplete: true,
    completenessLabel: "13 / 13 Real Living Species",
    taxonomyNote:
      "Complete subfamily Lutrinae per IUCN/SSC Otter Specialist Group (including Congo Clawless Otter, Aonyx congicus).",
    taxonomySourceLabel: "IUCN Otter Specialist Group",
    taxonomySourceUrl: "https://www.otterspecialistgroup.org/osg-newsite/species/",
  },
  {
    familyId: "bears",
    originCoords: [42, 46],
    originRegion: "Eurasia (~38M yrs ago)",
    ancestorName: "Parictis & Early Ursidae",
    ancestorEra: "Late Eocene",
    ancestorSummary:
      "Raccoon-sized woodland climbers diversified across Eurasia, the Americas, and Arctic sea ice into all 8 modern bear species.",
    realSpeciesTotal: 8,
    isComplete: true,
    completenessLabel: "8 / 8 Real Living Species",
    taxonomyNote:
      "Complete family Ursidae per IUCN Red List (Grizzly listed as representative of Brown Bear, Ursus arctos).",
    taxonomySourceLabel: "IUCN Bear Specialist Group",
    taxonomySourceUrl: "https://www.iucnredlist.org/search?query=Ursidae",
  },
  {
    familyId: "elephants",
    originCoords: [18, 22],
    originRegion: "North Africa (~55M yrs ago)",
    ancestorName: "Phosphatherium & Early Proboscidea",
    ancestorEra: "Late Paleocene",
    ancestorSummary:
      "Pig-sized trunkless swamp browsers in North Africa grew trunks and tusks, spreading into African savannas, Congo forests, and Asian jungles.",
    realSpeciesTotal: 3,
    isComplete: true,
    completenessLabel: "3 / 3 Living Species (+1 Island Subspecies)",
    taxonomyNote:
      "All 3 living Elephantidae species included (African Bush, African Forest, Asian), plus Borneo Pygmy Elephant clearly labeled as a subspecies (Elephas maximus borneensis).",
    taxonomySourceLabel: "IUCN Elephant Taxonomy",
    taxonomySourceUrl: "https://www.iucnredlist.org/search?query=Elephantidae",
  },
  {
    familyId: "baobabs",
    originCoords: [46.8, -19.2],
    originRegion: "Madagascar (~21M yrs ago)",
    ancestorName: "Ancestral Adansonia",
    ancestorEra: "Early Miocene",
    ancestorSummary:
      "2024 genomics proved all baobabs originated on Madagascar before ocean-floating seed pods carried lineages to mainland Africa and Australia.",
    realSpeciesTotal: 8,
    isComplete: false,
    completenessLabel: "4 of 8 Living Species (Curated Sample)",
    taxonomyNote:
      "Shows mainland Africa, Australia, and 2 of Madagascar's 6 endemic species (4 rare Madagascar species not yet added).",
    taxonomySourceLabel: "Catalogue of Life · Adansonia",
    taxonomySourceUrl: "https://www.catalogueoflife.org/data/search?q=Adansonia",
  },
  {
    familyId: "penguins",
    originCoords: [172, -42],
    originRegion: "New Zealand (~62M yrs ago)",
    ancestorName: "Waimanu (Dawn Penguin)",
    ancestorEra: "Paleocene",
    ancestorSummary:
      "Flightless divers born in New Zealand rode cold Southern Ocean currents to Antarctica, South Africa, Australia, and the Galápagos Equator.",
    realSpeciesTotal: 18,
    isComplete: false,
    completenessLabel: "4 of 18 Living Species (Curated Sample)",
    taxonomyNote:
      "Highlights extreme temperature range from Antarctica to the Equator across 4 representative species of the 18 living Spheniscidae.",
    taxonomySourceLabel: "IUCN Spheniscidae",
    taxonomySourceUrl: "https://www.iucnredlist.org/search?query=Spheniscidae",
  },
  {
    familyId: "foxes",
    originCoords: [35, 34],
    originRegion: "Eurasia / North Africa (~10M yrs ago)",
    ancestorName: "Vulpes riffautae & Early Vulpini",
    ancestorEra: "Late Miocene",
    ancestorSummary:
      "Agile solo canids spread from deserts to frozen polar tundra, reshaping ear size and fur thickness to match climate physics.",
    realSpeciesTotal: 12,
    isComplete: false,
    completenessLabel: "6 Curated Fox Species (of 12 Vulpes + kin)",
    taxonomyNote:
      "Includes 4 true Vulpes foxes plus Island Fox (Urocyon) and Bat-Eared Fox (Otocyon) to showcase extreme biome contrast.",
    taxonomySourceLabel: "IUCN Canidae",
    taxonomySourceUrl: "https://www.iucnredlist.org/search?query=Vulpes",
  },
  {
    familyId: "cats",
    originCoords: [78, 38],
    originRegion: "Central Asia (~11M yrs ago)",
    ancestorName: "Proailurus & Early Felidae",
    ancestorEra: "Late Miocene",
    ancestorSummary:
      "Asian forest ambush hunters spread across every continent except Australia and Antarctica, tuning coat patterns to jungles, snow cliffs, and savannas.",
    realSpeciesTotal: 41,
    isComplete: false,
    completenessLabel: "6 of 41 Living Wild Cats (Curated Sample)",
    taxonomyNote:
      "Curated highlights across Panthera big cats plus Eurasian Lynx and Clouded Leopard.",
    taxonomySourceLabel: "IUCN Cat Specialist Group",
    taxonomySourceUrl: "https://www.iucnredlist.org/search?query=Felidae",
  },
  {
    familyId: "wolves",
    originCoords: [-102, 44],
    originRegion: "North America (~40M yrs ago)",
    ancestorName: "Hesperocyon (Early Canidae)",
    ancestorEra: "Late Eocene",
    ancestorSummary:
      "Born exclusively in North America, running canids crossed Beringia and Panama to diversify into Arctic packs, Painted Dogs, and South American Maned Wolves.",
    realSpeciesTotal: 36,
    isComplete: false,
    completenessLabel: "6 Curated Wild Canids (of ~36 Canidae)",
    taxonomyNote:
      "Highlights Gray Wolf subspecies (Northwestern & Arctic) alongside distinct wild dog genera (Lycaon, Chrysocyon, Cuon, Canis simensis).",
    taxonomySourceLabel: "IUCN Canid Specialist Group",
    taxonomySourceUrl: "https://www.iucnredlist.org/search?query=Canidae",
  },
  {
    familyId: "crocodilians",
    originCoords: [10, 20],
    originRegion: "Pangaea / Ancient Tropics (~80M yrs ago)",
    ancestorName: "Cretaceous Eusuchians",
    ancestorEra: "Late Cretaceous",
    ancestorSummary:
      "Armored ambush survivors from the dinosaur era split into salt-gland ocean crocs, broad-jawed alligators, and needle-snouted river gharials.",
    realSpeciesTotal: 28,
    isComplete: false,
    completenessLabel: "6 of ~28 Living Species (Curated Sample)",
    taxonomyNote:
      "Covers all three major crocodilian branches: true crocodiles, alligators/caimans, and gharials.",
    taxonomySourceLabel: "IUCN Crocodile Specialist Group",
    taxonomySourceUrl: "https://www.iucnredlist.org/search?query=Crocodilia",
  },
  {
    familyId: "sharks",
    originCoords: [-30, 15],
    originRegion: "Ancient Global Oceans (~420M yrs ago)",
    ancestorName: "Early Chondrichthyes",
    ancestorEra: "Silurian / Devonian",
    ancestorSummary:
      "Older than trees, cartilage-skeleton sharks radiated into over 500 ocean specialists, from 400-year Arctic sleepers to bus-sized filter feeders.",
    realSpeciesTotal: 536,
    isComplete: false,
    completenessLabel: "6 of 500+ Living Species (Curated Sample)",
    taxonomyNote:
      "Representative sample of extreme ocean body plans across Selachimorpha.",
    taxonomySourceLabel: "IUCN Shark Specialist Group",
    taxonomySourceUrl: "https://www.iucnredlist.org/search?query=Selachimorpha",
  },
  {
    familyId: "eagles",
    originCoords: [50, 35],
    originRegion: "Eurasia / Africa (~35M yrs ago)",
    ancestorName: "Early Accipitridae Raptors",
    ancestorEra: "Oligocene",
    ancestorSummary:
      "Daytime aerial hunters traded soaring wingspan for forest agility across Amazon canopies, alpine ridges, and frozen coasts.",
    realSpeciesTotal: 68,
    isComplete: false,
    completenessLabel: "6 of ~68 Eagle Species (Curated Sample)",
    taxonomyNote:
      "Covers sea eagles, booted alpine eagles, and rainforest harpy/crown specialists.",
    taxonomySourceLabel: "IUCN Accipitridae",
    taxonomySourceUrl: "https://www.iucnredlist.org/search?query=Accipitridae",
  },
  {
    familyId: "snakes",
    originCoords: [-20, -15],
    originRegion: "Gondwana (~130M yrs ago)",
    ancestorName: "Legged Burrowing Lizards (Najash)",
    ancestorEra: "Early Cretaceous",
    ancestorSummary:
      "Limbless burrowers radiated into over 4,000 species using two rival strategies: giant river constriction and precision neurotoxic venom.",
    realSpeciesTotal: 4000,
    isComplete: false,
    completenessLabel: "6 of 4,000+ Living Species (Curated Sample)",
    taxonomyNote:
      "Highlights extreme constrictors and venomous apex hunters across continents.",
    taxonomySourceLabel: "The Reptile Database",
    taxonomySourceUrl: "https://reptile-database.reptarium.cz/",
  },
  {
    familyId: "primates",
    originCoords: [25, 5],
    originRegion: "Old World Tropics (~65M yrs ago)",
    ancestorName: "Early Canopy Primates",
    ancestorEra: "Paleocene",
    ancestorSummary:
      "Tree-leaping pioneers evolved grasping hands and 3D vision, radiating into volcanic silverbacks, snow-bathing macaques, and cliff-dwelling geladas.",
    realSpeciesTotal: 520,
    isComplete: false,
    completenessLabel: "6 of 500+ Living Primates (Curated Sample)",
    taxonomyNote:
      "Highlights great apes alongside distinctive Old World monkeys.",
    taxonomySourceLabel: "IUCN Primate Specialist Group",
    taxonomySourceUrl: "https://www.iucnredlist.org/search?query=Primates",
  },
  {
    familyId: "deer",
    originCoords: [92, 42],
    originRegion: "Central Asia (~25M yrs ago)",
    ancestorName: "Antlerless Fanged Cervids",
    ancestorEra: "Late Oligocene",
    ancestorSummary:
      "Tiny tusked woodland runners traded fangs for regrowing bone antlers, scaling from knee-high Chilean pudús to two-meter Canadian moose.",
    realSpeciesTotal: 55,
    isComplete: false,
    completenessLabel: "6 of ~55 Living Deer (Curated Sample)",
    taxonomyNote:
      "Spans the full size and habitat range of Cervidae across 4 continents.",
    taxonomySourceLabel: "IUCN Cervidae",
    taxonomySourceUrl: "https://www.iucnredlist.org/search?query=Cervidae",
  },
  {
    familyId: "owls",
    originCoords: [15, 45],
    originRegion: "Northern Hemisphere (~60M yrs ago)",
    ancestorName: "Paleocene Night Raptors",
    ancestorEra: "Paleocene",
    ancestorSummary:
      "Silent-feathered night hunters spread across nearly every landmass, from snowy Arctic plains to underground grassland burrows.",
    realSpeciesTotal: 250,
    isComplete: false,
    completenessLabel: "6 of ~250 Living Owls (Curated Sample)",
    taxonomyNote:
      "Represents both owl families (Strigidae true owls and Tytonidae barn owls).",
    taxonomySourceLabel: "IUCN Strigiformes",
    taxonomySourceUrl: "https://www.iucnredlist.org/search?query=Strigiformes",
  },
  {
    familyId: "maples",
    originCoords: [110, 34],
    originRegion: "East Asia (~60M yrs ago)",
    ancestorName: "Paleocene Acer",
    ancestorEra: "Paleocene",
    ancestorSummary:
      "East Asian trees with helicopter-winged seeds spread across the Northern Hemisphere into sugar giants, lacy bonsai maples, and peeling cinnamon bark.",
    realSpeciesTotal: 132,
    isComplete: false,
    completenessLabel: "5 of ~132 Maple Species (Curated Sample)",
    taxonomyNote:
      "Representative regional forms across Canada, Japan, China, Europe, and Pacific Northwest.",
    taxonomySourceLabel: "Catalogue of Life · Acer",
    taxonomySourceUrl: "https://www.catalogueoflife.org/data/search?q=Acer",
  },
  {
    familyId: "oaks",
    originCoords: [-95, 55],
    originRegion: "Northern North America (~56M yrs ago)",
    ancestorName: "Eocene High-Latitude Quercus",
    ancestorEra: "Early Eocene",
    ancestorSummary:
      "Acorn-bearing trees spread across Arctic land bridges, adapting into fireproof Portuguese cork, hurricane-proof Live Oaks, and spiny Mediterranean evergreens.",
    realSpeciesTotal: 450,
    isComplete: false,
    completenessLabel: "5 of ~450 Oak Species (Curated Sample)",
    taxonomyNote:
      "Highlights bark, leaf, and canopy adaptations across North America, Europe, and Japan.",
    taxonomySourceLabel: "Catalogue of Life · Quercus",
    taxonomySourceUrl: "https://www.catalogueoflife.org/data/search?q=Quercus",
  },
  {
    familyId: "pines",
    originCoords: [20, 52],
    originRegion: "Northern Laurasia (~140M yrs ago)",
    ancestorName: "Cretaceous Pinus",
    ancestorEra: "Early Cretaceous",
    ancestorSummary:
      "Dinosaur-era needle conifers mastered extreme wind, fire, and altitude, from Roman parasols to 4,800-year-old Nevada Bristlecones.",
    realSpeciesTotal: 115,
    isComplete: false,
    completenessLabel: "5 of ~115 Pine Species (Curated Sample)",
    taxonomyNote:
      "Showcases iconic regional crown silhouettes and longevity extremes.",
    taxonomySourceLabel: "Catalogue of Life · Pinus",
    taxonomySourceUrl: "https://www.catalogueoflife.org/data/search?q=Pinus",
  },
  {
    familyId: "eucalyptus",
    originCoords: [135, -32],
    originRegion: "Gondwana / Australia (~52M yrs ago)",
    ancestorName: "Eocene Gondwanan Eucalypts",
    ancestorEra: "Early Eocene",
    ancestorSummary:
      "Ancient Gondwanan trees harnessed wildfire as Australia dried, evolving 100 m giants, alpine frost-twists, and tropical neon peeling bark.",
    realSpeciesTotal: 700,
    isComplete: false,
    completenessLabel: "5 of 700+ Eucalyptus Species (Curated Sample)",
    taxonomyNote:
      "Highlights extreme height, altitude, and bark divergence across Australia and Philippines.",
    taxonomySourceLabel: "Catalogue of Life · Eucalyptus",
    taxonomySourceUrl: "https://www.catalogueoflife.org/data/search?q=Eucalyptus",
  },
  {
    familyId: "cherries",
    originCoords: [95, 30],
    originRegion: "Himalayas & East Asia (~45M yrs ago)",
    ancestorName: "Ancestral Prunus",
    ancestorEra: "Eocene",
    ancestorSummary:
      "Mountain stone-fruit trees spread across Eurasia, evolving UV-reflecting Tibetan copper bark, European timber giants, and Japan's spring sakura.",
    realSpeciesTotal: 430,
    isComplete: false,
    completenessLabel: "5 of ~430 Prunus Species (Curated Sample)",
    taxonomyNote:
      "Covers wild Eurasian/Himalayan species alongside Japan's iconic cultivated Yoshino Cherry.",
    taxonomySourceLabel: "Catalogue of Life · Prunus",
    taxonomySourceUrl: "https://www.catalogueoflife.org/data/search?q=Prunus",
  },
];

export const LINEAGE_AUDIT_BY_FAMILY_ID: Record<string, LineageAuditInfo> =
  Object.fromEntries(LINEAGE_AUDIT_LIST.map((a) => [a.familyId, a]));

export function getLineageAudit(familyId: string): LineageAuditInfo | undefined {
  return LINEAGE_AUDIT_BY_FAMILY_ID[familyId];
}
