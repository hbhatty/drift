export interface SpreadMovement {
  speciesId: string;
  fromCoords: [number, number]; // [lng, lat] where this branch moved from
  movementLabel: string;        // e.g. "Eurasia -> Amazon Basin"
  trigger: string;              // short 1-line environmental reason
}

export interface SpreadTimelineStep {
  id: string;
  timeLabel: string;     // e.g. "~11.4M yrs ago"
  shortTick: string;     // e.g. "11.4 Ma"
  epoch: string;         // e.g. "Late Miocene"
  headline: string;
  summary: string;
  movements: SpreadMovement[];
}

export interface LineageSpreadTimeline {
  familyId: string;
  originCoords: [number, number];
  originName: string;
  sourceLabel: string;
  sourceUrl: string;
  secondarySourceLabel?: string;
  secondarySourceUrl?: string;
  note: string;
  steps: SpreadTimelineStep[];
}

const EURASIA_ORIGIN: [number, number] = [65, 48];
const NORTH_AMERICA_HUB: [number, number] = [-92, 48];
const EAST_ASIA_HUB: [number, number] = [104, 24];
const AFRICA_HUB: [number, number] = [28, -4];

export const OTTER_SPREAD_TIMELINE: LineageSpreadTimeline = {
  familyId: "otters",
  originCoords: EURASIA_ORIGIN,
  originName: "Eurasia",
  sourceLabel: "de Ferran et al. (2022), Current Biology",
  sourceUrl: "https://doi.org/10.1016/j.cub.2022.06.036",
  secondarySourceLabel: "TimeTree.org",
  secondarySourceUrl: "https://timetree.org/",
  note: "Divergence dates are approximate molecular-clock ranges from whole-genome sequencing of all 13 living otter species (de Ferran et al. 2022) and Koepfli et al. (2008).",
  steps: [
    {
      id: "origin",
      timeLabel: "~11.4M yrs ago",
      shortTick: "11.4 Ma",
      epoch: "Late Miocene",
      headline: "Otters split from the weasel family in Eurasia",
      summary:
        "Before any modern otter species existed, an ancestral freshwater mustelid in Eurasia adapted to hunting in rivers with a streamlined spine, water-sealing ears, and sensitive whiskers.",
      movements: [],
    },
    {
      id: "giant-split",
      timeLabel: "~7-8M yrs ago",
      shortTick: "7-8 Ma",
      epoch: "Late Miocene",
      headline: "The Giant Otter branch breaks off first",
      summary:
        "Whole-genome data shows the Giant Otter lineage was the earliest branch to separate from all other living otters, eventually radiating into South America's vast river systems.",
      movements: [
        {
          speciesId: "giant-otter",
          fromCoords: EURASIA_ORIGIN,
          movementLabel: "Eurasia -> Amazon Basin",
          trigger:
            "Giant muddy rivers shared with caimans selected for 1.8 m size, a winged rudder tail, and pack hunting.",
        },
      ],
    },
    {
      id: "lontra-crossing",
      timeLabel: "~6-7M yrs ago",
      shortTick: "6-7 Ma",
      epoch: "Late Miocene",
      headline: "New World river otters cross into North America",
      summary:
        "The ancestral Lontra lineage crossed northern land bridges into North America, founding the New World otter clade that would later spread all the way to Patagonia.",
      movements: [
        {
          speciesId: "north-american-river-otter",
          fromCoords: EURASIA_ORIGIN,
          movementLabel: "Eurasia -> North America",
          trigger:
            "Frozen boreal lakes and snowy winters favored grease-proof winter underfur and under-ice diving.",
        },
      ],
    },
    {
      id: "sea-and-africa",
      timeLabel: "~5-6M yrs ago",
      shortTick: "5-6 Ma",
      epoch: "Miocene / Pliocene",
      headline: "First leap to the ocean and first entry into Africa",
      summary:
        "On the Old World side, one bold branch abandoned rivers for icy North Pacific kelp forests (Sea Otter), while another independently colonized Africa's clear Great Lakes (Spotted-Necked Otter).",
      movements: [
        {
          speciesId: "sea-otter",
          fromCoords: EURASIA_ORIGIN,
          movementLabel: "Eurasia -> North Pacific Ocean",
          trigger:
            "Freezing ocean water without blubber drove the densest fur on Earth (~1M hairs/sq in) and rock tool use.",
        },
        {
          speciesId: "spotted-necked-otter",
          fromCoords: EURASIA_ORIGIN,
          movementLabel: "Eurasia -> East African Great Lakes",
          trigger:
            "Clear cichlid-rich lakes kept full webbing, sharp claws, and fast sight-based pursuit.",
        },
      ],
    },
    {
      id: "eurasia-asia-radiation",
      timeLabel: "~3-4M yrs ago",
      shortTick: "3-4 Ma",
      epoch: "Pliocene",
      headline: "Four Old World river and swamp specialists split",
      summary:
        "Across Europe and tropical Asia, habitats divided otters sharply: wide temperate rivers, dark acidic peat swamps, broad fish-filled rivers, and muddy crab flats.",
      movements: [
        {
          speciesId: "eurasian-otter",
          fromCoords: EURASIA_ORIGIN,
          movementLabel: "Eurasia -> Europe & Temperate Asia",
          trigger:
            "Retained a versatile river and coastal body plan that conquered three continents.",
        },
        {
          speciesId: "hairy-nosed-otter",
          fromCoords: EAST_ASIA_HUB,
          movementLabel: "East Asia -> SE Asian Peat Swamps",
          trigger:
            "Dense acidic peat-swamp forests isolated a dark-coated specialist with a furred nose pad.",
        },
        {
          speciesId: "smooth-coated-otter",
          fromCoords: EAST_ASIA_HUB,
          movementLabel: "South & SE Asia -> Broad Warm Rivers",
          trigger:
            "Warm open rivers favored sleek short fur, flattened rudder tails, and cooperative fish herding.",
        },
        {
          speciesId: "asian-small-clawed-otter",
          fromCoords: EAST_ASIA_HUB,
          movementLabel: "SE Asia -> Muddy Mangroves & Shallows",
          trigger:
            "Probing mud for crabs and snails shrank claws and webbing into nimble, hand-like fingers.",
        },
      ],
    },
    {
      id: "south-america-radiation",
      timeLabel: "~2-3M yrs ago",
      shortTick: "2-3 Ma",
      epoch: "Late Pliocene / Pleistocene",
      headline: "New World otters push south across Panama",
      summary:
        "Moving south from North America into Central and South America, Lontra split into three very different niches, including a completely separate second move into the ocean.",
      movements: [
        {
          speciesId: "neotropical-otter",
          fromCoords: NORTH_AMERICA_HUB,
          movementLabel: "North America -> Central & South America",
          trigger:
            "Warm jungle creeks favored a nimble solitary generalist able to avoid Giant Otter territories.",
        },
        {
          speciesId: "marine-otter",
          fromCoords: [-82, 8],
          movementLabel: "Pacific Coast -> Peru & Chile Surf Zones",
          trigger:
            "A second independent leap to the sea: tiny 4.5 kg build made for rocky desert surf caves.",
        },
        {
          speciesId: "southern-river-otter",
          fromCoords: [-74, -18],
          movementLabel: "Andes -> Patagonian Glacial Fjords",
          trigger:
            "Frigid southern meltwater rivers thickened its velvety dark coat for sub-Antarctic chills.",
        },
      ],
    },
    {
      id: "africa-recent-split",
      timeLabel: "~440K yrs ago -> Today",
      shortTick: "440 Ka - Now",
      epoch: "Pleistocene -> Present",
      headline: "Africa's clawless otters split into savanna vs. rainforest",
      summary:
        "In the youngest species split among all living otters (~440,000 years ago), African clawless otters diverged into open-country rocky stream hunters and deep Congo swamp specialists.",
      movements: [
        {
          speciesId: "african-clawless-otter",
          fromCoords: AFRICA_HUB,
          movementLabel: "East/Central Africa -> Sub-Saharan & Cape Streams",
          trigger:
            "Rocky crab-rich rivers selected for totally unwebbed, clawless hands and crushing molars.",
        },
        {
          speciesId: "congo-clawless-otter",
          fromCoords: AFRICA_HUB,
          movementLabel: "Central Africa -> Congo Basin Swamp Forests",
          trigger:
            "Dense swampy rainforests selected for slender mud-probing fingers and softer worm-eating teeth.",
        },
      ],
    },
  ],
};

export const SPREAD_TIMELINES_BY_FAMILY: Record<string, LineageSpreadTimeline> = {
  otters: OTTER_SPREAD_TIMELINE,
};

export function getSpreadTimeline(
  familyId: string
): LineageSpreadTimeline | undefined {
  return SPREAD_TIMELINES_BY_FAMILY[familyId];
}
