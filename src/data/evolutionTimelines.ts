import type { LineageEvolutionTimeline } from "../types";
import { OTTER_EVOLUTION_TIMELINE } from "./ottersAndAudit";

export const EVOLUTION_TIMELINES: LineageEvolutionTimeline[] = [
  OTTER_EVOLUTION_TIMELINE,
  // ======================== 1. BEARS ========================
  {
    familyId: "bears",
    hookQuestion:
      "How did a raccoon-sized tree climber become a 500 kg Arctic ice swimmer?",
    hundredYearReality:
      "Wild bears in 1826 looked almost identical to today, except massive populations like the Atlas Bear and California Grizzly still roamed before disappearing in the 1870s–1920s.",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~38 Million Years Ago",
        emoji: "🦴",
        headline: "Raccoon-Sized Tree Climbers",
        subjectName: "Parictis (Proto-Bear)",
        sizeOrFormBadge: "~4 kg · house-cat size",
        whatItLookedLike:
          "The earliest bears didn't look like bears at all, they were small, slender, long-tailed forest hunters with flexible wrists built for scrambling up branches and snapping at insects and rodents.",
        whyItChanged:
          "As dense jungles cooled into open woodlands and seasonal forests, bigger bodies won, storing fat for harsh winters and bullying rivals off carcasses and berry patches.",
        traits: ["Long balancing tail", "Tree-climbing paws", "Omnivore molars"],
        highlightCallout: {
          label: "Wild twist",
          text: "Bears, seals, and walruses all share the same dog-like ancestor group (Caniformia) from ~45M years ago.",
        },
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "19M → 400K Years Ago",
        emoji: "🧬",
        headline: "Bamboo, Ice & Jungle Specialists",
        subjectName: "Giant Panda, Ice Age Giants & Polar Split",
        sizeOrFormBadge: "45 kg Sun Bear → 1,000 kg Short-Faced Bear",
        whatItLookedLike:
          "One early branch stayed in Chinese bamboo forests and grew a 'false thumb' (Giant Panda). Later, Pleistocene brown bears stranded on Arctic sea ice turned white-furred, streamlined, and seal-hunting (Polar Bear) in under 500,000 years.",
        whyItChanged:
          "Extreme climates split one blueprint into eight specialists: webbed paws and hollow fur for sea ice, curved hook claws for rainforest honey trees, and flat crushing teeth for bamboo.",
        traits: ["Panda pseudo-thumb", "Hollow Polar fur", "1-ton Ice Age giants"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1820s – 1920s",
        emoji: "📜",
        headline: "Same Body, Way Bigger Kingdom",
        subjectName: "Atlas Bear & California Grizzly Era",
        sizeOrFormBadge: "Same body plan · 2x+ wider wild range",
        whatItLookedLike:
          "A grizzly or polar bear in 1826 looked practically identical to one today. The shock was where they lived: grizzlies patrolled California beaches and Mexican mountains, and Africa even had its own native bear in Morocco's Atlas Mountains.",
        whyItChanged:
          "Bounty hunting, railways, and ranch expansion wiped out entire regional bear subspecies within a single human lifetime.",
        traits: ["Grizzlies on CA coast", "Africa's Atlas Bear", "Unbroken sea ice"],
        highlightCallout: {
          label: "Lost in the last 160 years",
          text: "Africa's Atlas Bear (~1870s), the California Grizzly (1924, still on California's flag), and the Mexican Grizzly (~1964) all vanished.",
        },
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "Pizzly Bears & Shorter Winter Naps",
        subjectName: "Melting Ice Hybrids & Urban Adapters",
        sizeOrFormBadge: "Active hybridization & behavioral shifts",
        whatItLookedLike:
          "As Arctic sea ice retreats and grizzlies move north, the two species are mating in the wild again, producing creamy-brown 'Pizzly / Grolar' hybrids with mixed claws and coats.",
        whyItChanged:
          "Warmer winters and human food waste are reshaping behavior fast: urban black bears hibernate weeks less, and polar bears are spending far more summer days on land.",
        traits: ["Wild Pizzly hybrids", "Shorter hibernation", "Land-foraging Polars"],
        highlightCallout: {
          label: "Happening right now",
          text: "DNA studies confirmed multiple wild Polar × Grizzly hybrids in Arctic Canada since 2006.",
        },
      },
    ],
  },

  // ======================== 2. BIG & WILD CATS ========================
  {
    familyId: "cats",
    hookQuestion:
      "How did one sleek forest ambusher split into snow ghosts, swamp swimmers, and 400 kg saber-tooths?",
    hundredYearReality:
      "Big cats looked the same 150 years ago, but lions still roamed Iran and Greece's edge, and three entire tiger subspecies (Bali, Caspian, Javan) were still alive.",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~25 Million Years Ago",
        emoji: "🦴",
        headline: "The First True Cat Blueprint",
        subjectName: "Proailurus ('First Cat')",
        sizeOrFormBadge: "~9 kg · bobcat-sized climber",
        whatItLookedLike:
          "Proailurus looked like a sleek, long-tailed cross between a civet and a wildcat, already sporting semi-retractable claws and keen stereo eyes for ambushing prey from ancient Eurasian trees.",
        whyItChanged:
          "Unlike dogs that evolved for marathon chasing, early cats perfected silent stalking, spring-loaded spines, and razor-shearing carnassial teeth.",
        traits: ["Retractable claws", "Forward binocular eyes", "Meat-only teeth"],
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "11M → 10K Years Ago",
        emoji: "🧬",
        headline: "Roarers, Purrers & Saber-Tooths",
        subjectName: "Panthera Lineage vs. Smilodon",
        sizeOrFormBadge: "2 kg desert cats → 430 kg American Lion",
        whatItLookedLike:
          "Big cats (Panthera) evolved stretchy voice-box ligaments to roar across huge territories, while snow leopards thickened their tails into alpine balance rudders and jaguars supercharged their bite to crack turtle shells.",
        whyItChanged:
          "Ice Age grasslands produced colossal prey, and colossal cats like Smilodon and the American Lion. When giant prey died out ~10,000 years ago, faster, more versatile modern cats won.",
        traits: ["Roaring vocal cords", "Biome-matched coats", "28 cm saber rival branch"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1820s – 1970s",
        emoji: "📜",
        headline: "100,000 Tigers & Lions Beyond Africa",
        subjectName: "Barbary Lion & Caspian Tiger Era",
        sizeOrFormBadge: "Same fierce build · ~100,000 wild tigers",
        whatItLookedLike:
          "In 1850, wild lions had thick dark manes stretching across North Africa and Persia, and roughly 100,000 tigers prowled from Turkey's Caspian reeds all the way to Bali.",
        whyItChanged:
          "Colonial trophy hunting, farmland clearing, and river irrigation shattered continuous habitats in just a century.",
        traits: ["Dark-maned Barbary Lions", "9 tiger subspecies alive", "Tigers in Central Asia"],
        highlightCallout: {
          label: "Lost in the last 100 years",
          text: "Wild Barbary Lions (~1922), Bali Tigers (1937), Caspian Tigers (~1970), and Javan Tigers (~1976) all disappeared.",
        },
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "Night-Shift Hunters & Coat Mutations",
        subjectName: "Nocturnal Shift & Fragmented Genes",
        sizeOrFormBadge: "Rapid behavioral & coat-gene shifts",
        whatItLookedLike:
          "Leopards in Mumbai and pumas in Los Angeles have turned heavily nocturnal, slipping quietly through city edges at night while rare black-stripe 'pseudo-melanistic' tigers are spiking in isolated Indian reserves.",
        whyItChanged:
          "Highways and fenced parks isolate cat populations, speeding up genetic drift (like rare dark tiger coats in Similipal) while favoring stealthier, human-avoiding individuals.",
        traits: ["Pseudo-melanistic tigers", "Night-shift urban leopards", "Wildlife highway bridges"],
      },
    ],
  },

  // ======================== 3. SHARKS ========================
  {
    familyId: "sharks",
    hookQuestion:
      "How did an ocean design older than trees and Saturn's rings survive 5 mass extinctions?",
    hundredYearReality:
      "Sharks looked identical 200 years ago, except giant adults were far more common before industrial fishing cut average sizes and numbers by over 70%.",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~420 Million Years Ago",
        emoji: "🦴",
        headline: "Older Than Trees & Dinosaurs",
        subjectName: "Cladoselache & Early Sharks",
        sizeOrFormBadge: "~1.8 m · torpedo-bodied pioneer",
        whatItLookedLike:
          "Early sharks were sleek, eel-like or torpedo-shaped swimmers with lightweight cartilage skeletons and smooth tooth-like scales, cruising ancient oceans 50 million years before the first trees grew on land.",
        whyItChanged:
          "Cartilage never weighed them down like heavy bone, and conveyor-belt teeth meant a broken tooth was replaced in days, an unbeatable survival kit.",
        traits: ["Cartilage skeleton", "Conveyor-belt teeth", "Electro-sensing pores"],
        highlightCallout: {
          label: "Mind-blowing fact",
          text: "Sharks are ~420 million years old, meaning they swam Earth's seas before trees (~385M) and even before Saturn's rings formed (~100M).",
        },
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "150M → 3.6M Years Ago",
        emoji: "🧬",
        headline: "Hammerheads, Filter Giants & Megalodon",
        subjectName: "Megalodon & Modern Shark Explosion",
        sizeOrFormBadge: "20 cm Lanternshark → 20 m Megalodon",
        whatItLookedLike:
          "Sharks split into wild specialist tools: Whale Sharks abandoned biting to vacuum plankton, Hammerheads stretched their skulls into 360° metal-detector wings, and Megalodon grew bus-sized to hunt prehistoric whales.",
        whyItChanged:
          "When oceans cooled 3.6M years ago and whales migrated to icy poles, giant Megalodon starved, leaving faster, warm-blooded Great Whites to take the throne.",
        traits: ["360° hammer radar", "Warm-blooded Great Whites", "400-yr Arctic sleepers"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1820s – 1950s",
        emoji: "📜",
        headline: "Oceans Packed With Monster Adults",
        subjectName: "Pre-Industrial Apex Seas",
        sizeOrFormBadge: "Same species · way bigger old adults",
        whatItLookedLike:
          "Sharks in 1826 looked the exact same anatomically, and some Greenland Sharks alive today were ALREADY swimming back in the 1600s! What changed was abundance: huge 5–6 m Great Whites and massive hammerhead schools were routine.",
        whyItChanged:
          "Longline fleets, finning, and coastal nets stripped out the largest, oldest breeding sharks across every ocean in under 70 years.",
        traits: ["Greenland sharks alive since 1600s", "Huge schools of Hammerheads", "Bigger average adults"],
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "Shrinking Sizes & Shifting Oceans",
        subjectName: "Fishing-Driven Size & Range Shifts",
        sizeOrFormBadge: "Smaller average size · northward migration",
        whatItLookedLike:
          "Heavily fished shark species are maturing younger and at smaller body sizes, while warming waters are pushing juvenile Great Whites and Bull Sharks hundreds of kilometers closer to the poles.",
        whyItChanged:
          "When nets catch the biggest individuals first, sharks that breed smaller and earlier pass on more genes, a classic form of rapid human-driven evolution.",
        traits: ["Earlier maturity", "Great Whites moving north", "Reef protection rebounds"],
      },
    ],
  },

  // ======================== 4. CROCODILIANS ========================
  {
    familyId: "crocodilians",
    hookQuestion:
      "How did galloping land predators from the Triassic lock into Earth's most indestructible ambush tank?",
    hundredYearReality:
      "Crocs looked identical 200 years ago (and in fact have barely changed in 80 million years) though 1800s rivers held far more massive 6-meter elders before hide hunting.",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~230 Million Years Ago",
        emoji: "🦴",
        headline: "Fast, Long-Legged Land Runners",
        subjectName: "Sphenosuchians & Early Crocodylomorphs",
        sizeOrFormBadge: "~1–2 m · greyhound-legged runners",
        whatItLookedLike:
          "Shockingly, the ancestors of crocodiles weren't lazy swamp reptiles, they were nimble, upright, long-legged land predators built like armored greyhounds, and some ancient relatives even ate plants!",
        whyItChanged:
          "When dinosaurs took over the land, croc ancestors pivoted to the water's edge, flattening their skulls, moving eyes to the top, and turning their tails into boat propellers.",
        traits: ["Long running legs", "Upright land stance", "Early armor plates"],
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "80M → 8M Years Ago",
        emoji: "🧬",
        headline: "Dino-Eaters & Custom Snout Shapes",
        subjectName: "Deinosuchus, Purussaurus & Modern Split",
        sizeOrFormBadge: "1.5 m Dwarf Caiman → 12 m Purussaurus",
        whatItLookedLike:
          "Three families locked in distinct snout tools: broad bone-crushing alligators, saltwater-gland ocean-crossing crocodiles, and needle-snouted fish-catching gharials, plus 11–12 m giants that ambushed dinosaurs and giant sloths.",
        whyItChanged:
          "Their slow metabolism let them starve for months and survive the asteroid that wiped out non-bird dinosaurs 66M years ago.",
        traits: ["Salt-excreting glands", "4-chambered diving heart", "Asteroid survivors"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1820s – 1960s",
        emoji: "📜",
        headline: "6-Meter River Kings Before Hide Hunting",
        subjectName: "Pre-Leather Boom Giants",
        sizeOrFormBadge: "Same dinosaur armor · more 6 m elders",
        whatItLookedLike:
          "A crocodile in 1826 looked identical to today's, same osteoderm armor, same death-roll jaws. The biggest difference was age and size: huge century-old 6+ meter giants were common across northern Australia, India, and the Everglades.",
        whyItChanged:
          "19th- and 20th-century leather hunting wiped out >90% of wild Saltwater Crocs and Alligators until 1970s legal protections triggered one of conservation's greatest comebacks.",
        traits: ["6 m elders common", "Gharials across all India", "1970s legal rescue"],
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "Warmer Nests & Canal Cruisers",
        subjectName: "Temperature-Skewed Nests & Urban Crocs",
        sizeOrFormBadge: "Sex-ratio shifts & urban adaptation",
        whatItLookedLike:
          "Crocodilians have no sex chromosomes, nest temperature decides whether hatchlings are male or female! Hotter summers are nudging nest ratios, while American Crocodiles are thriving in warm power-plant cooling canals.",
        whyItChanged:
          "Mothers are actively shifting nesting dates and choosing shadier riverbanks to keep egg temperatures balanced as climates warm.",
        traits: ["Temp-controlled sex", "Canal & golf-course gators", "Strong population rebound"],
      },
    ],
  },

  // ======================== 5. ELEPHANTS ========================
  {
    familyId: "elephants",
    hookQuestion:
      "How did a pig-sized, trunkless swamp browser become Earth's heaviest land animal?",
    hundredYearReality:
      "Elephants in 1826 looked mostly the same, except huge 'super-tuskers' with 100 lb ivory tusks were far more common before poaching started actively evolving tuskless elephants.",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~55 Million Years Ago",
        emoji: "🦴",
        headline: "Pig-Sized Swamp Browsers (No Trunk!)",
        subjectName: "Phosphatherium & Moeritherium",
        sizeOrFormBadge: "~15–200 kg · pig-to-tapir size",
        whatItLookedLike:
          "Early proto-elephants had zero tusks, tiny ears, and just a flexible upper lip like a tapir, wading through ancient North African swamps munching soft water plants.",
        whyItChanged:
          "Growing taller to outgrow predators meant their heads got too far from the ground. Instead of growing a giraffe neck, their nose and upper lip fused into a 40,000-muscle snorkel-hand: the trunk!",
        traits: ["No trunk yet", "Swamp-wading build", "Enlarged front incisors"],
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "7M → 4K Years Ago",
        emoji: "🧬",
        headline: "Shaggy Ice Mammoths vs. Heat-Shedding Giants",
        subjectName: "Mammoths, Straight-Tusked Giants & Modern Trio",
        sizeOrFormBadge: "2.5 t Borneo Pygmy → 14 t Palaeoloxodon",
        whatItLookedLike:
          "Africa's savanna elephants grew massive radiator-fan ears to dump heat; Asian elephants kept smaller ears for shade; and northern mammoths shrank their ears and grew 1-meter shaggy wool coats for Ice Age blizzards.",
        whyItChanged:
          "Climate dictated everything: tiny ears + fur for Arctic tundras, giant blood-vessel ears for hot savannas, and compact dwarf bodies on food-limited islands like Borneo.",
        traits: ["Radiator-dish ears", "1-meter mammoth fur", "Island dwarfism"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1820s – 1920s",
        emoji: "📜",
        headline: "The Era of Giant 'Hundred-Pounder' Tuskers",
        subjectName: "Super-Tuskers & 10 Million Elephants",
        sizeOrFormBadge: "Ground-scraping 2.5 m tusks common",
        whatItLookedLike:
          "In the 1800s, millions of elephants roamed Africa and Asia, and towering bulls carrying tusks so long they literally dragged on the ground (100+ lbs per tusk) were a common sight.",
        whyItChanged:
          "Global ivory demand for piano keys and billiard balls specifically targeted the biggest-tusked bulls first, wiping out big-tusk genes across entire regions.",
        traits: ["Ground-dragging tusks", "~10M African elephants", "Wide savanna corridors"],
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "Evolving Tuskless in Real Time!",
        subjectName: "Rapid Poaching-Driven Tusklessness",
        sizeOrFormBadge: "Tuskless females jumped from ~18% → >50%",
        whatItLookedLike:
          "This is one of the fastest, clearest cases of real evolution in the last 100 years: in Mozambique's Gorongosa National Park, female elephants born completely WITHOUT tusks surged from 18.5% to over 50% in just two decades!",
        whyItChanged:
          "Poachers shot tusked elephants and spared tuskless ones, giving a normally rare X-chromosome tuskless gene a massive survival advantage.",
        traits: ["Rapid tuskless evolution", "Smaller average tusks", "Few super-tuskers left"],
        highlightCallout: {
          label: "Real evolution in <50 years",
          text: "A landmark 2021 Science study proved ivory poaching directly rewrote elephant genetics in Mozambique within a single generation.",
        },
      },
    ],
  },

  // ======================== 6. SNAKES ========================
  {
    familyId: "snakes",
    hookQuestion:
      "How did four-legged burrowing lizards ditch their legs and invent biological syringes?",
    hundredYearReality:
      "Wild snakes looked the same 150 years ago, today's twist is invasive Burmese Pythons rapidly adapting to Florida cold snaps and urban vipers changing defensive behavior.",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~130 Million Years Ago",
        emoji: "🦴",
        headline: "Burrowing Lizards With Tiny Back Legs",
        subjectName: "Najash & Pachyrhachis",
        sizeOrFormBadge: "~1 m · slender lizard with stubby hind legs",
        whatItLookedLike:
          "Early snakes still had little clawed back legs (and pythons & boas STILL have tiny vestigial hip bones and 'spurs' today!). They were stealthy Cretaceous burrowers and swimmers.",
        whyItChanged:
          "Squeezing into tight tunnels and ambush burrows favored longer, limbless tubes that could glide silently without legs getting snagged.",
        traits: ["Tiny vestigial hind legs", "Elastic unhinging jaws", "Heat-sensing origins"],
        highlightCallout: {
          label: "Hidden proof today",
          text: "Green Anacondas and Reticulated Pythons still carry two tiny claw-like 'pelvic spurs', leftover back legs from their lizard ancestors!",
        },
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "60M → 25M Years Ago",
        emoji: "🧬",
        headline: "13-Meter Titans vs. Venom Syringes",
        subjectName: "Titanoboa vs. Elapids & Vipers",
        sizeOrFormBadge: "10 cm threadsnake → 13 m Titanoboa",
        whatItLookedLike:
          "After the dinosaurs vanished, hot tropical swamps birthed 13-meter Titanoboa constrictors. Later, smaller agile snakes evolved hollow front fangs and fast-acting venom, ditching brute muscle for biochemical speed.",
        whyItChanged:
          "Warming and cooling cycles split snakes into two winning playbooks: heavy ambush crushers in rivers, or lightweight venomous strikers in savannas and deserts.",
        traits: ["Hollow venom fangs", "13 m swamp giants", "Infrared heat pits"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1820s – 1950s",
        emoji: "📜",
        headline: "Same Coils, Wild Undisturbed Swamps",
        subjectName: "Pre-Antivenom & Untamed Jungle Era",
        sizeOrFormBadge: "Same body plans · fewer road barriers",
        whatItLookedLike:
          "King Cobras, Black Mambas, and Anacondas looked identical 150 years ago, though giant 8+ meter reticulated pythons were easier to find before Southeast Asian deforestation and skin trade.",
        whyItChanged:
          "Medical antivenoms invented in the 1890s–1950s transformed snake encounters for humans, while farms and roads began fragmenting wild snake ranges.",
        traits: ["First antivenoms (1890s)", "Larger old pythons", "Intact wetland corridors"],
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "Cold-Tolerant Invaders & Quiet Rattlers",
        subjectName: "Rapid Selection in Modern Landscapes",
        sizeOrFormBadge: "Fast freeze-tolerance & behavioral shifts",
        whatItLookedLike:
          "Invasive Burmese Pythons in Florida survived a deadly 2010 freeze, and genomic studies found the survivors quickly passed on cold-tolerance genes! Meanwhile, urban snakes are evolving bolder road-avoidance and altered venom mixes.",
        whyItChanged:
          "Extreme weather events and new invasive habitats create intense natural selection over just a handful of generations.",
        traits: ["Rapid cold tolerance", "Urban edge adaptation", "Venom diet tuning"],
      },
    ],
  },

  // ======================== 7. EAGLES & RAPTORS ========================
  {
    familyId: "eagles",
    hookQuestion:
      "How did feathered dinosaurs become sky monarchs with bear-sized talons and 8x human vision?",
    hundredYearReality:
      "Eagles looked the same 150 years ago, but Bald Eagles nearly vanished in the 1960s from DDT pesticide, then staged one of the fastest recoveries in wildlife history.",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~50 Million Years Ago",
        emoji: "🦴",
        headline: "Early Forest Hawks After the Asteroid",
        subjectName: "Early Accipitrids (Eocene Raptors)",
        sizeOrFormBadge: "~1 kg · agile woodland hunters",
        whatItLookedLike:
          "Just 15 million years after the dinosaur asteroid, early hawk-like raptors were already ruling Eocene forests with hooked meat-tearing beaks and locking grip talons.",
        whyItChanged:
          "Mammals exploded into every habitat after dinosaurs vanished, giving daytime aerial hunters an endless buffet if they evolved sharper eyesight and stronger feet.",
        traits: ["Locking ratchet talons", "Dual-fovea zoom eyes", "Hooked tearing beak"],
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "20M → 600 Years Ago",
        emoji: "🧬",
        headline: "Jungle Bear-Claws & Island Giants",
        subjectName: "Harpy, Sea Eagles & Giant Haast's Eagle",
        sizeOrFormBadge: "1.5 kg → 15 kg Haast's Eagle (NZ)",
        whatItLookedLike:
          "Rainforest eagles (Harpy, Philippine) evolved shorter broad wings to weave between trees and 13 cm grizzly-sized talons. On isolated New Zealand, a tiny eagle exploded to 15 kg (Haast's Eagle) to hunt 230 kg flightless Moas!",
        whyItChanged:
          "Wing shape tracks habitat directly: stubby maneuverable wings for jungles, huge soaring planks for mountain updrafts and frozen coasts.",
        traits: ["Grizzly-sized talons", "2.5 m sea wingspans", "15 kg island apex"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1820s – 1960s",
        emoji: "📜",
        headline: "Bounties, DDT & The Near-Collapse",
        subjectName: "Pre-DDT Skies → 417 Bald Eagle Pairs",
        sizeOrFormBadge: "Same fierce form · brushed extinction in 1963",
        whatItLookedLike:
          "In 1826, Bald Eagles and Golden Eagles looked the exact same and filled North American coasts. By 1963, DDT pesticide made eagle eggshells paper-thin, crashing lower-48 Bald Eagles to just 417 nesting pairs.",
        whyItChanged:
          "Bounties (Alaska alone paid for >128,000 Bald Eagles) plus chemical bioaccumulation pushed apex raptors to the edge.",
        traits: ["1963 crash: 417 pairs", "Paper-thin DDT shells", "Philippine rainforest loss"],
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "The Great Sky Comeback & City Cliff-Nesters",
        subjectName: "300,000+ Bald Eagles & Urban Raptors",
        sizeOrFormBadge: "70x Bald Eagle rebound since 1972",
        whatItLookedLike:
          "After the 1972 DDT ban, Bald Eagles exploded back to >316,000 birds, and raptors like Peregrines and Red-tailed Hawks now treat glass skyscrapers as artificial mountain cliffs!",
        whyItChanged:
          "Stronger nests, cleaner rivers, and bold raptors adapting to cities show how fast apex birds rebound when poison is removed.",
        traits: ["70x Bald Eagle comeback", "Skyscraper cliff-nesting", "Power-line avoidance"],
      },
    ],
  },

  // ======================== 8. WOLVES & WILD DOGS ========================
  {
    familyId: "wolves",
    hookQuestion:
      "How did North American forest runners evolve into Arctic packs, stilt-legged fruit eaters, and your pet dog?",
    hundredYearReality:
      "Wild wolves looked the same 150 years ago, EXCEPT two distinct island/regional wolves (the Japanese Wolf and Falkland Islands Wolf) were wiped out in 1876–1905, while domestic dog breeds exploded into extreme shapes!",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~40 Million Years Ago",
        emoji: "🦴",
        headline: "Mongoose-Sized Forest Dashers",
        subjectName: "Hesperocyon ('Western Dog')",
        sizeOrFormBadge: "~2 kg · mongoose-sized",
        whatItLookedLike:
          "The entire dog family started strictly in North America with Hesperocyon, a nimble, long-bodied, fox-like forest creature that still walked partly flat-footed instead of up on its toes.",
        whyItChanged:
          "As North American forests dried into wide open prairies, canids evolved up onto their toes for marathon speed and endurance running.",
        traits: ["Born in North America", "Semi-arboreal joints", "Small shearing jaws"],
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "8M → 15K Years Ago",
        emoji: "🧬",
        headline: "Pack Runners, Dire Wolves & First Dogs",
        subjectName: "Gray Wolf, Dire Wolf & African Wild Dog",
        sizeOrFormBadge: "15 kg Dhole → 75 kg Dire Wolf",
        whatItLookedLike:
          "Once canids crossed land bridges into Eurasia, Africa, and South America, they diversified wildly: stilt-legged Maned Wolves for tall grass, 80%-success Painted Dogs in Africa, and bone-crushing Dire Wolves in Ice Age America.",
        whyItChanged:
          "Cooperative pack hunting let 45 kg wolves bring down 800 kg bison, and friendlier wolves scavenging Ice Age human camps became the very first domestic dogs ~15,000–30,000 years ago!",
        traits: ["Pack endurance hunting", "4-toed Painted Dogs", "Wolf → Dog partnership"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1820s – 1930s",
        emoji: "📜",
        headline: "Lost Island Wolves & Victorian Dog Boom",
        subjectName: "Japanese Wolf (1905) & Yellowstone Wipeout",
        sizeOrFormBadge: "Same wild wolves · 2 island wolves lost",
        whatItLookedLike:
          "Wild Gray Wolves in 1826 looked the same, but Japan had its own compact Honshū Wolf (last seen 1905) and the Falklands had a tame native wolf (1876). Meanwhile, humans bred domestic dogs into wild extremes (pugs, bulldogs, dachshunds) mostly in the last 150–200 years!",
        whyItChanged:
          "Poison campaigns erased wolves from Yellowstone by 1926, while Victorian kennel clubs supercharged selective breeding in domestic dogs.",
        traits: ["Japanese Wolf (ext. 1905)", "Yellowstone emptied 1926", "Victorian dog breeds"],
        highlightCallout: {
          label: "100–200 yr contrast!",
          text: "Wild wolves barely changed in 200 years, while human breeding reshaped domestic dogs (like Bulldogs and Pugs) dramatically in the exact same 150 years!",
        },
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "Black-Coat Immunity & Chernobyl Wolves",
        subjectName: "Disease-Resistant Black Wolves & Rewilding",
        sizeOrFormBadge: "Active genetic adaptation in wild packs",
        whatItLookedLike:
          "Black-furred Gray Wolves in North America got their dark coat gene from ancient dog interbreeding, and scientists discovered it ALSO protects them against deadly canine distemper outbreaks!",
        whyItChanged:
          "Reintroduced Yellowstone wolves literally reshaped rivers by keeping elk moving, while Chernobyl's exclusion-zone wolves show altered immune genetics after decades of radiation.",
        traits: ["Black-coat virus defense", "Chernobyl immune shifts", "Yellowstone river revival"],
      },
    ],
  },

  // ======================== 9. APES & PRIMATES ========================
  {
    familyId: "primates",
    hookQuestion:
      "How did squirrel-sized tree-leapers evolve grasping hands, giant brains, and mountain silverbacks?",
    hundredYearReality:
      "Great apes looked the same 150 years ago, in fact Western science didn't even officially know Mountain Gorillas existed until 1902!",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~65 Million Years Ago",
        emoji: "🦴",
        headline: "Squirrel-Sized Canopy Pioneers",
        subjectName: "Purgatorius (Earliest Proto-Primate)",
        sizeOrFormBadge: "~100 g · mouse-to-squirrel size",
        whatItLookedLike:
          "Right after the dinosaurs died out, tiny bug- and fruit-eating Purgatorius scrambled through blooming tree canopies with flexible ankle joints and the very first grasping digits.",
        whyItChanged:
          "Living high in fruiting branches rewarded forward-facing 3D vision (to judge leaps), flat fingernails instead of claws, and bigger brains for mapping ripe fruit trees.",
        traits: ["Grasping fingers & toes", "3D depth-perception eyes", "Flat fingernails"],
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "25M → 200K Years Ago",
        emoji: "🧬",
        headline: "Tail-Free Great Apes & 3-Meter Giants",
        subjectName: "Gigantopithecus, Gorillas, Chimps & Humans",
        sizeOrFormBadge: "12 kg Snow Monkey → 300 kg Gigantopithecus",
        whatItLookedLike:
          "Great apes ditched their tails for rotating ball-and-socket shoulders to hang beneath branches. Orangutans mastered Borneo canopies, Gorillas bulked up into ground-living leaf tanks, and 3-meter Gigantopithecus towered in Chinese bamboo forests.",
        whyItChanged:
          "Around 6–8 million years ago, shifting African forests split the chimp/bonobo lineage from early bipedal hominins, us!",
        traits: ["Rotating ape shoulders", "Zero tail, huge brain", "3 m bamboo giant"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1820s – 1920s",
        emoji: "📜",
        headline: "Hidden in Misty Volcanoes Until 1902",
        subjectName: "First Mountain Gorilla & Bonobo Discoveries",
        sizeOrFormBadge: "Same builds · vast unbroken rainforests",
        whatItLookedLike:
          "Gorillas, chimps, and orangutans looked identical in 1826, yet they were so deeply hidden in dense African and Bornean forests that Mountain Gorillas weren't even cataloged by outside scientists until 1902 (and Bonobos not until 1929!).",
        whyItChanged:
          "20th-century logging, mining, and palm oil plantations fractured vast continuous jungle corridors into tiny mountain and forest islands.",
        traits: ["Mountain Gorilla found 1902", "Intact Congo & Borneo canopy", "Wild troops 10x larger"],
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "Hot-Spring Culture & New Tool Traditions",
        subjectName: "Cultural Evolution in Real Time",
        sizeOrFormBadge: "Fast-spreading learned behaviors",
        whatItLookedLike:
          "In 1963, a single young female Japanese Macaque discovered soaking in a warm Jigokudani hot spring, and passed the tradition to her whole troop! Meanwhile, West African chimps invented wooden hunting spears and stone nut-cracking anvils.",
        whyItChanged:
          "Big primate brains don't wait for DNA mutations, they evolve culturally in a single decade by copying clever innovations.",
        traits: ["Hot-spring snow monkeys", "Chimp spear-hunting", "Sweet-potato washing"],
      },
    ],
  },

  // ======================== 10. DEER ========================
  {
    familyId: "deer",
    hookQuestion:
      "How did tiny fanged forest mouse-deer evolve the fastest-growing bone structure on Earth?",
    hundredYearReality:
      "Wild deer looked the same 150 years ago, though trophy hunting has measurably shrunk average antlers in some herds, and Père David's Deer only survived in a Chinese emperor's walled park!",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~25 Million Years Ago",
        emoji: "🦴",
        headline: "Antlerless 'Vampire' Forest Sprinters",
        subjectName: "Dremotherium & Early Cervids",
        sizeOrFormBadge: "~10 kg · fanged miniature deer",
        whatItLookedLike:
          "The first deer had NO antlers at all, instead, males grew long saber-like upper canine tusks for sparring in dense Oligocene woodlands (just like modern Musk Deer and Water Deer still do!).",
        whyItChanged:
          "As open grasslands replaced dense forests, visual display won over close-quarters biting: males traded tusks for branching bone crowns they regrow fresh every single spring.",
        traits: ["Saber tusks, zero antlers", "Tiny woodland body", "Fast-escape hooves"],
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "5M → 7,700 Years Ago",
        emoji: "🧬",
        headline: "3.6-Meter Crowns vs. Knee-High Pudús",
        subjectName: "Irish Elk, Moose, Reindeer & Pudú",
        sizeOrFormBadge: "9 kg Pudú → 700 kg Irish Elk",
        whatItLookedLike:
          "Cold northern lakes produced giant wading Moose and Arctic Reindeer (the only deer where FEMALES grow antlers too!), while Ice Age Europe birthed the Irish Elk with a jaw-dropping 3.6-meter antler rack.",
        whyItChanged:
          "Size tracked open space and snow depth: giant stilts for boreal snowdrifts, miniature knee-high frames to duck under dense Chilean bamboo.",
        traits: ["Fastest-growing bone", "Female reindeer antlers", "3.6 m Ice Age crown"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1820s – 1930s",
        emoji: "📜",
        headline: "The Royal Park Rescue & Lost Marsh Deer",
        subjectName: "Schomburgk's Deer (1938) & Père David's Deer",
        sizeOrFormBadge: "Same body plan · extinct Asian marsh species",
        whatItLookedLike:
          "Moose, Elk, and Reindeer looked identical in 1826, while Thailand's basket-antlered Schomburgk's Deer still grazed floodplains until rice farming wiped it out by 1938.",
        whyItChanged:
          "Overhunting cleared eastern North American deer almost to zero by 1900, until modern game laws and fewer predators sent populations booming back.",
        traits: ["Schomburgk's Deer (1938)", "US deer rebound from 1900", "Sika Deer park icons"],
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "Shrinking Trophy Antlers & Suburban Herds",
        subjectName: "Selection Against Giant Racks",
        sizeOrFormBadge: "Smaller antlers in heavily hunted zones",
        whatItLookedLike:
          "In heavily trophy-hunted populations of deer and bighorn sheep, removing the biggest-antlered males before they breed has caused measurable drops in average antler size over decades!",
        whyItChanged:
          "Meanwhile, Japanese Sika Deer in Nara learned to bow to tourists for crackers, and North American urban deer adapted to midnight road-crossing schedules.",
        traits: ["Trophy-driven antler shift", "Bowing Nara Sika Deer", "Urban night-foragers"],
      },
    ],
  },

  // ======================== 11. OWLS ========================
  {
    familyId: "owls",
    hookQuestion:
      "How did daytime woodland birds engineer stealth-bomber feathers and asymmetric 3D sound-radar ears?",
    hundredYearReality:
      "Owls looked the same 150 years ago, except Finland's Tawny Owls are literally changing color from gray to brown right now as snowy winters vanish!",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~60 Million Years Ago",
        emoji: "🦴",
        headline: "Early Night-Shift Pioneers",
        subjectName: "Berruornis & Ogygoptynx",
        sizeOrFormBadge: "~30–60 cm · early broad-winged owls",
        whatItLookedLike:
          "Just a few million years after the dinosaurs disappeared, early Paleocene owls already sported sharp curved talons and enlarged eyes to claim the empty night sky.",
        whyItChanged:
          "Hawks owned the daytime, so owls took the night, developing comb-like feather edges that break air turbulence into total silence.",
        traits: ["Comb-edged stealth wings", "Tube-shaped giant eyes", "270° swivel neck"],
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "20M → 10K Years Ago",
        emoji: "🧬",
        headline: "1-Meter Island Runners & Snow-White Hunters",
        subjectName: "Ornimegalonyx, Snowy & Burrowing Owls",
        sizeOrFormBadge: "40 g Elf Owl → 1.1 m Cuban Giant Owl",
        whatItLookedLike:
          "Owls conquered nearly every biome: Snowy Owls turned bright white and hunted in 24-hour Arctic daylight, Burrowing Owls grew long stilt legs to run across Argentine pampas, and Cuba bred a 1.1-meter nearly flightless giant owl!",
        whyItChanged:
          "Offset ear openings (one higher than the other) let forest owls pinpoint a mouse moving under 40 cm of solid snow by sound alone.",
        traits: ["Offset 3D-radar ears", "Day-hunting Snowy Owl", "1.1 m Cuban Giant Owl"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1820s – 1920s",
        emoji: "📜",
        headline: "Lost Island Owls & Old-Growth Forests",
        subjectName: "New Zealand Laughing Owl (1914)",
        sizeOrFormBadge: "Same stealth design · island losses",
        whatItLookedLike:
          "Great Horned, Barn, and Snowy Owls looked identical in 1826, while New Zealand's eerie Laughing Owl still echoed across rocky valleys until introduced stoats and cats erased it by 1914.",
        whyItChanged:
          "Old-growth logging removed giant hollow nesting trees, while island predators hit ground-nesting owls hardest.",
        traits: ["Laughing Owl (ext. 1914)", "Old-growth hollow nests", "Barn Owls in farm lofts"],
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "Owls Changing Color With Melting Snow!",
        subjectName: "Finnish Tawny Owl Color Shift",
        sizeOrFormBadge: "Brown morphs jumped from ~12% → >50%!",
        whatItLookedLike:
          "In Finland, Tawny Owls come in two inherited colors: pale gray (great camouflage in snow) and warm brown (great in snowless woods). As winters warmed over the last 30–50 years, brown owls surged dramatically!",
        whyItChanged:
          "Less winter snow made pale gray owls stick out to predators, proving climate-driven natural selection happens right before our eyes.",
        traits: ["Gray → Brown rapid shift", "Documented DNA change", "Urban park roosting"],
        highlightCallout: {
          label: "Real evolution in 30 years",
          text: "A 2011 Nature Communications study tracked Finnish Tawny Owls over 28 years and watched natural selection turn the population brown.",
        },
      },
    ],
  },

  // ======================== 12. FOXES ========================
  {
    familyId: "foxes",
    hookQuestion:
      "How did one clever canid stretch into giant-eared Sahara desert sprites and snow-ball Arctic runners?",
    hundredYearReality:
      "Wild rural foxes looked the same 150 years ago, but London's urban Red Foxes are ALREADY evolving shorter, wider, dog-like skulls in less than 100 years!",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~10 Million Years Ago",
        emoji: "🦴",
        headline: "Agile Desert & Steppe Generalists",
        subjectName: "Vulpes riffautae & Early True Foxes",
        sizeOrFormBadge: "~3–4 kg · nimble solo hunter",
        whatItLookedLike:
          "While wolves went all-in on giant packs, early foxes stayed compact, solo, and cat-like, evolving vertical slit pupils, semi-retractable claws, and magnetic-field pouncing!",
        whyItChanged:
          "Staying light let foxes thrive on mice, beetles, fruit, and scraps anywhere, from boiling dunes to frozen sea ice.",
        traits: ["Cat-like slit pupils", "Solo pouncing agility", "Bushy thermal tail"],
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "5M → 100K Years Ago",
        emoji: "🧬",
        headline: "Allen's Rule in Extreme Action",
        subjectName: "Tibetan Proto-Arctic Fox vs. Fennec Fox",
        sizeOrFormBadge: "1 kg Fennec → 15 kg Patagonian Giant Fox",
        whatItLookedLike:
          "Fossil Vulpes qiuzhudingi evolved cold-hardy traits high in the snowy Himalayas 5M years ago and spread to the Arctic, shrinking its ears into heat-saving nubs. Meanwhile, Sahara Fennec Foxes ballooned their ears to 15 cm cooling radiators!",
        whyItChanged:
          "Physics rules body shape: long ears dump desert heat; tiny rounded ears lock in warmth at −50°C.",
        traits: ["15 cm desert radar ears", "White seasonal camouflage", "Furry snowshoe paws"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1820s – 1930s",
        emoji: "📜",
        headline: "Before Cities & Australia's Invasion",
        subjectName: "Rural Foxes & 1850s Australian Introduction",
        sizeOrFormBadge: "Classic long snouts · rural-only habitats",
        whatItLookedLike:
          "In 1826, Red Foxes lived almost exclusively in countryside woods and farms (almost zero lived inside cities!). In the 1850s–70s, British settlers shipped Red Foxes to Australia, where they exploded across a whole new continent.",
        whyItChanged:
          "Suburban sprawl in the 1930s–50s created rich city-garden habitats that invited bold foxes into London, Toronto, and Tokyo.",
        traits: ["Zero city foxes in 1826", "Shipped to Australia 1855", "Silver-fox fur farms"],
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "City Foxes Self-Domesticating Like Dogs!",
        subjectName: "London Urban Red Fox Skull Shift",
        sizeOrFormBadge: "Shorter, wider snouts in <100 years!",
        whatItLookedLike:
          "Scientists measured hundreds of London fox skulls and found urban foxes are evolving shorter, wider snouts and smaller braincases compared to rural foxes, the EXACT same 'domestication syndrome' seen in early dogs!",
        whyItChanged:
          "City foxes don't chase fast rabbits, they chew human trash and stay calmer around people, selecting for stronger bite-leverage snouts and lower stress hormones.",
        traits: ["Dog-like urban snouts", "Less fear of humans", "Live self-domestication"],
        highlightCallout: {
          label: "Real 100-year evolution!",
          text: "A 2020 Royal Society study proved London city foxes are physically reshaping their skulls compared to countryside foxes in under a century.",
        },
      },
    ],
  },

  // ======================== 13. PENGUINS ========================
  {
    familyId: "penguins",
    hookQuestion:
      "How did flying seabirds trade the sky for underwater 'flight', and why did some reach the Equator?",
    hundredYearReality:
      "Penguins looked identical 150 years ago, though historic whaling, guano mining, and warming ocean currents have slashed warm-water colonies like African and Galapagos Penguins.",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~62 Million Years Ago",
        emoji: "🦴",
        headline: "Flightless Divers Right After the Dinosaurs",
        subjectName: "Waimanu (New Zealand Dawn Penguin)",
        sizeOrFormBadge: "~1 m · loon-like early diver",
        whatItLookedLike:
          "Just 4 million years after the dinosaur asteroid, Waimanu had already ditched flying, flattening its wing bones into stiff paddles and filling hollow bird bones with solid bone ballast to sink like a submarine!",
        whyItChanged:
          "Without marine reptiles like mosasaurs left in the seas, ancient Southern Ocean fish stocks were wide open for fast wing-propelled divers.",
        traits: ["Solid diving bones", "Wings → stiff flippers", "Born in New Zealand"],
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "37M → 4M Years Ago",
        emoji: "🧬",
        headline: "Human-Sized Giants & Equatorial Explorers",
        subjectName: "Colossus Penguin vs. Emperor & Galapagos",
        sizeOrFormBadge: "1 kg Little Blue → 115 kg Palaeeudyptes",
        whatItLookedLike:
          "Before seals and toothed whales evolved, human-sized 2-meter penguins ruled Antarctica! Later, cold Humboldt currents carried compact penguins all the way north to South Africa, Australia, and the sunny Equator in Galapagos.",
        whyItChanged:
          "Marine mammals outcompeted 2-meter mega-penguins, while modern penguins shrank in warmer oceans to dump heat and bulked up in Antarctica to survive −60°C.",
        traits: ["2-meter ancient giants", "Cold-current spread", "Warm-water miniaturization"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1820s – 1930s",
        emoji: "📜",
        headline: "Millions on African Beaches Before Guano Mining",
        subjectName: "Pre-Mining Coastal Colonies",
        sizeOrFormBadge: "Same tuxedos · ~1M+ African Penguins",
        whatItLookedLike:
          "Penguins in 1826 looked the exact same, except over 1 MILLION African Penguins packed South African islands (today under 10,000 breeding pairs!), and whalers harvested penguin oil on sub-Antarctic islands.",
        whyItChanged:
          "Industrial guano scraping destroyed their nesting burrows, and commercial sardine fishing emptied their coastal pantry.",
        traits: ["1M+ African Penguins", "Deep guano burrows", "Pre-ice-melt Antarctica"],
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "Shifting Ice Shelves & Breeding Timing",
        subjectName: "Climate-Driven Colony Relocations",
        sizeOrFormBadge: "Earlier breeding & poleward shifts",
        whatItLookedLike:
          "Emperor Penguins rely on stable sea ice to raise chicks, when ice breaks up early, whole colonies relocate to ice shelves! Meanwhile, warmer-water Gentoo Penguins are booming and moving farther south into Adélie territory.",
        whyItChanged:
          "Rapid Southern Ocean warming is redrawing the penguin map in real time, favoring flexible fish-eaters over sea-ice specialists.",
        traits: ["Gentoos moving south", "Ice-shelf relocations", "El Niño Galapagos stress"],
      },
    ],
  },

  // ======================== 14. PINES ========================
  {
    familyId: "pines",
    hookQuestion:
      "How did dinosaur-era conifers survive 140 million years, and produce single trees alive for 4,800 years?",
    hundredYearReality:
      "Bristlecone Pines alive today were ALREADY 4,600 years old in 1826, yet the last 50 years have produced their fastest tree-ring growth in 3,700 years!",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~140 Million Years Ago",
        emoji: "🦴",
        headline: "Fire-Forged Dinosaur-Age Conifers",
        subjectName: "Eathiestrobus & Cretaceous Pines",
        sizeOrFormBadge: "Needle bundles + woody armored cones",
        whatItLookedLike:
          "True pines appeared right alongside Early Cretaceous dinosaurs, wrapping their seeds inside armored wooden cones and bundling waxy needles to survive droughts and blazing wildfires.",
        whyItChanged:
          "Broadleaf flowering trees took over lush wet valleys, pushing pines to master tough places: rocky cliffs, sandy soils, fire-prone hills, and freezing mountain peaks.",
        traits: ["Waxy anti-freeze needles", "Fire-triggered cones", "Antifreeze resin sap"],
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "50M → 5K Years Ago",
        emoji: "🧬",
        headline: "Roman Umbrellas vs. 4,800-Year Alpine Survivors",
        subjectName: "Stone Pine, Scots Pine & Bristlecone",
        sizeOrFormBadge: "Twisted 5 m alpine → 50 m forest spires",
        whatItLookedLike:
          "Pines sculpted themselves to wind and fire: Mediterranean Stone Pines lifted flat sun-umbrella canopies above ground fires, while Nevada's Bristlecone Pines slowed their growth so tightly their wood practically refuses to rot!",
        whyItChanged:
          "Extreme altitude and nutrient-poor dolomite rock meant growing millimeter-by-millimeter beat growing fast, unlocking nearly 5,000-year lifespans.",
        traits: ["Rot-proof dense resin", "Parasol fire-canopies", "5,000-year lifespans"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1820s – 1950s",
        emoji: "📜",
        headline: "Same Ancient Trees, Before Fire Suppression",
        subjectName: "Methuselah at Age 4,650 (1826)",
        sizeOrFormBadge: "Exact same living trees · open parklike floors",
        whatItLookedLike:
          "In 1826, Methuselah the Bristlecone Pine was already over 4,600 years old! Across North America, wild pine forests had far wider spacing and open grassy floors kept tidy by frequent low natural fires.",
        whyItChanged:
          "A century of total wildfire suppression let dense underbrush pile up, turning mild historical ground fires into modern crown megafires.",
        traits: ["Methuselah already 4,650 yrs", "Open fire-cleared floors", "Ship-mast logging boom"],
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "Fastest Growth Rings in 3,700 Years",
        subjectName: "Warming Treelines & Bark-Beetle Pressure",
        sizeOrFormBadge: "Record ring width + uphill migration",
        whatItLookedLike:
          "Tree-ring scientists found high-altitude Bristlecone Pines grew faster in the late 20th century than in any 50-year stretch over the past 3,700 years, while warmer winters let bark beetles climb higher up mountains.",
        whyItChanged:
          "Higher temperatures lengthen mountain growing seasons, shifting pine treelines uphill while testing resin defenses against surging beetles.",
        traits: ["3,700-yr growth spike", "Treelines climbing uphill", "Resin vs. beetle race"],
      },
    ],
  },

  // ======================== 15. EUCALYPTUS ========================
  {
    familyId: "eucalyptus",
    hookQuestion:
      "How did Gondwana rainforest trees hijack wildfire and grow into Earth's tallest flowering giants?",
    hundredYearReality:
      "In 1826, Victoria's Mountain Ash forests held colossal 110–130+ meter giants that rivaled California's Coast Redwoods before 1800s timber felling.",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~52 Million Years Ago",
        emoji: "🦴",
        headline: "Ancient Gondwana Rainforest Trees",
        subjectName: "Eocene Patagonian & Australian Eucalypts",
        sizeOrFormBadge: "Fossils found in South America & Australia!",
        whatItLookedLike:
          "Before Australia broke free and drifted north, early Eucalyptus actually grew in lush, damp Gondwana rainforests stretching all the way to Patagonia (Argentina)!",
        whyItChanged:
          "As Australia drifted into dry, sunny latitudes and soils lost nutrients, eucalypts turned fiery, packing leaves with flammable oils and evolving fire-activated seed pods.",
        traits: ["Born in Gondwana", "Flammable oil leaves", "Hidden epicormic buds"],
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "20M → 1M Years Ago",
        emoji: "🧬",
        headline: "100-Meter Cloud Piercers & Painted Bark",
        subjectName: "Mountain Ash, Snow Gum & Rainbow Eucalyptus",
        sizeOrFormBadge: "6 m twisted alpine → 100 m Mountain Ash",
        whatItLookedLike:
          "One wet-valley branch raced 100 meters skyward (Mountain Ash, tallest flowering plant on Earth), tropical island cousins peeled bark in neon green-orange-purple stripes (Rainbow Eucalyptus), and alpine Snow Gums twisted into frost-proof bonsai.",
        whyItChanged:
          "Vertical hanging leaves dodge harsh noon sun, while fire clears out rival trees so eucalypt seedlings inherit bright ash-fertilized soil.",
        traits: ["Vertical sun-dodging leaves", "Neon peeling bark", "100 m flowering record"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1820s – 1900s",
        emoji: "📜",
        headline: "The Lost 130-Meter Titans & Global Export",
        subjectName: "Ferguson Tree (~132 m?) & California Plantings",
        sizeOrFormBadge: "Possible 120 m+ fallen giants in 1870s",
        whatItLookedLike:
          "In the 1870s, surveyors in Victoria measured fallen Mountain Ash titans reportedly reaching 114–132 meters, taller than today's tallest Redwood, before axes and clearing fires felled the oldest groves. Meanwhile, 1850s gold-rush settlers planted eucalypts across California, Portugal, and India.",
        whyItChanged:
          "Fast straight timber made eucalypts a global forestry export, transforming landscapes far outside Australia.",
        traits: ["114 m+ 1870s giants", "Exported worldwide 1850s", "Koala habitat intact"],
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "Fire-Lovers Tested by Too-Frequent Megafires",
        subjectName: "Black Summer & Resprouting Shifts",
        sizeOrFormBadge: "Resprouters outlasting single-burn giants",
        whatItLookedLike:
          "Mountain Ash needs fire to release seeds, but takes ~20 years to grow new seeds. When megafires hit twice in 15 years, non-resprouting giants can't recover, favoring hardy resprouting eucalypt species instead.",
        whyItChanged:
          "Even fire-adapted trees have a frequency limit, hotter, faster fire cycles are actively shifting which eucalypt species dominate Australian hills.",
        traits: ["20-yr seed-gap risk", "Resprouters winning", "Fast post-fire greening"],
      },
    ],
  },

  // ======================== 16. BAOBABS ========================
  {
    familyId: "baobabs",
    hookQuestion:
      "How did a Madagascar island tree float across oceans and turn its trunk into a 120,000-liter water tower?",
    hundredYearReality:
      "Many African Baobabs standing today were already 1,000–2,000 years old in 1826, yet in the last 15 years, 9 of the 13 oldest giant Baobabs on Earth suddenly died!",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~21 Million Years Ago",
        emoji: "🦴",
        headline: "Born on Madagascar, Then Ocean-Rafted!",
        subjectName: "Ancestral Adansonia (Madagascar Origin)",
        sizeOrFormBadge: "2024 DNA solved the mystery!",
        whatItLookedLike:
          "A landmark 2024 Nature genomics study finally cracked the Baobab puzzle: ALL baobabs originated on Madagascar ~21M years ago! Their tough, buoyant seed pods then drifted across the Indian Ocean to BOTH Africa and Australia!",
        whyItChanged:
          "Surviving brutal 9-month dry seasons meant turning the trunk itself into a giant spongy water bottle, swelling in rain and shrinking in drought.",
        traits: ["Madagascar birthplace", "Ocean-floating seed pods", "Spongy water-tank wood"],
        highlightCallout: {
          label: "2024 DNA breakthrough",
          text: "Genomes of all 8 living baobab species proved they started on Madagascar and rode ocean currents to Africa and Australia.",
        },
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "12M → 1M Years Ago",
        emoji: "🧬",
        headline: "Bottle Trunks, Night-Blooming Bats & Hollow Castles",
        subjectName: "Grandidier's Skyscrapers vs. African Multi-Stems",
        sizeOrFormBadge: "Up to 120,000 liters stored inside one trunk",
        whatItLookedLike:
          "African Baobabs evolved a weird trick: multiple ring-shaped stems fuse around an empty center, creating cavernous 2,000-year-old living castles! Madagascar's Grandidier's Baobab shot up into smooth 30 m pillars.",
        whyItChanged:
          "Large white flowers open strictly at sunset for hawkmoths and fruit bats, turning baobabs into nocturnal savanna oasis hubs.",
        traits: ["Fused multi-stem rings", "Sunset bat pollination", "2,000-year lifespans"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1820s – 1950s",
        emoji: "📜",
        headline: "Living Landmarks Older Than Empires",
        subjectName: "Panke, Chapman's & Sunland Baobabs",
        sizeOrFormBadge: "Same 1,500–2,400 yr living giants",
        whatItLookedLike:
          "In 1826, southern Africa's monumental Baobabs looked virtually identical, hollow trunks so huge that explorers carved dates into them and communities used them as water cisterns, shelters, and meeting halls.",
        whyItChanged:
          "Across Madagascar, 20th-century farming began clearing the dry forests around baobabs, leaving iconic lone giants standing in open fields (like the famous Avenue of the Baobabs).",
        traits: ["Living 2,000-yr shrines", "Hollow shelter trunks", "Avenue cleared by farming"],
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "Sudden Collapse of the Oldest Giants",
        subjectName: "Southern Africa's Millennial Die-Off",
        sizeOrFormBadge: "9 of 13 oldest Baobabs collapsed since 2005",
        whatItLookedLike:
          "Shockingly, since 2005, 9 of the 13 oldest Baobabs on Earth (trees that survived 1,100 to 2,500 years) suddenly split apart and died, with zero signs of disease!",
        whyItChanged:
          "Scientists link the collapse to unprecedented southern African heat and drought draining their internal spongy water reserves below structural collapse point.",
        traits: ["9/13 oldest collapsed", "Extreme drought stress", "Urgent seed banking"],
      },
    ],
  },

  // ======================== 17. OAKS ========================
  {
    familyId: "oaks",
    hookQuestion:
      "How did one Northern Hemisphere genus evolve fireproof cork armor, hurricane arms, and squirrel-powered forests?",
    hundredYearReality:
      "Oaks looked the same 150 years ago, though 1800s Europe & North America had far larger ancient oak pastures, and today Sudden Oak Death & drought are testing which oaks survive.",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~56 Million Years Ago",
        emoji: "🦴",
        headline: "Arctic-Born Acorn Pioneers",
        subjectName: "Eocene High-Latitude Oaks",
        sizeOrFormBadge: "Born when the Arctic was warm & forested!",
        whatItLookedLike:
          "Early oaks evolved during a warm hothouse Earth in northern North America and spread across Arctic land bridges, packing energy-rich acorns that bribed squirrels and jays into planting whole oak forests for them.",
        whyItChanged:
          "Burying acorns underground gave oaks a built-in rodent delivery service, letting them conquer mountains, swamps, and dry Mediterranean hills.",
        traits: ["Squirrel-planted acorns", "Boom-bust 'mast' years", "Deep taproots"],
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "40M → 5M Years Ago",
        emoji: "🧬",
        headline: "Cork Armor, Hurricane Arms & Spiny Evergreens",
        subjectName: "Cork Oak, Southern Live Oak & Holm Oak",
        sizeOrFormBadge: "Fireproof sponge bark ↔ 40 m sprawling arms",
        whatItLookedLike:
          "Oaks became climate shape-shifters: Portugal's Cork Oak wrapped itself in 10 cm fireproof cork insulation, US Southern Live Oaks grew low horizontal arms to hug the ground during hurricanes, and English Oaks mastered rainy northern pastures.",
        whyItChanged:
          "Oaks freely hybridize with nearby oak species, trading useful drought or cold genes like biological software updates!",
        traits: ["Fireproof cork bark", "Hurricane-proof sprawl", "Gene-swapping hybrids"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1820s – 1920s",
        emoji: "📜",
        headline: "Wooden Navies & Centuries-Old Oak Pastures",
        subjectName: "Age of Sail & Cork Groves",
        sizeOrFormBadge: "Exact same trees · peak wooden-ship demand",
        whatItLookedLike:
          "Many iconic English and Live Oaks standing today were already centuries old in 1826, when a single British warship took ~2,000 mature oak trees to build, shaping Europe's famous managed oak woods and Portugal's cork montados.",
        whyItChanged:
          "Switching from wooden ships to steel saved Europe's remaining ancient oaks, while cork harvesting became a rare sustainable tradition that never cuts the tree down.",
        traits: ["2,000 oaks per warship", "Zero-cut cork harvests", "Ancient park veterans"],
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "Gene-Swapping Against Drought & Blight",
        subjectName: "Hybrid Resilience & Shifting Mast Years",
        sizeOrFormBadge: "Drought-tolerant oaks edging northward",
        whatItLookedLike:
          "Because oaks easily trade DNA across species boundaries, drought-hardy southern oak genes are flowing northward into temperate oak forests, while California oaks battle introduced Sudden Oak Death.",
        whyItChanged:
          "Natural hybridization gives oaks a built-in evolutionary shortcut to adapt faster to hotter summers than isolated tree species can.",
        traits: ["Cross-species DNA rescue", "Shifting acorn masts", "Drought selection"],
      },
    ],
  },

  // ======================== 18. MAPLES ========================
  {
    familyId: "maples",
    hookQuestion:
      "How did winged 'helicopter' seeds and autumn crimson armor turn maples into fall's brightest superstars?",
    hundredYearReality:
      "Maples looked identical 150 years ago, except Ontario & Quebec maple-syrup sap runs now start 1–2 weeks earlier than in the 1800s as winters warm!",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~60 Million Years Ago",
        emoji: "🦴",
        headline: "Inventors of the Botanical Helicopter",
        subjectName: "Paleocene Acer (East Asian Origin)",
        sizeOrFormBadge: "Winged samara spinning seeds",
        whatItLookedLike:
          "Early maples evolved in ancient East Asia and engineered one of nature's slickest flying machines: paired winged seeds (samaras) that auto-rotate like miniature helicopter blades to ride autumn winds far from the parent tree.",
        whyItChanged:
          "Wind-powered seed flight let maples march rapidly across Asia, Europe, and North America whenever climates opened new temperate woods.",
        traits: ["Helicopter samara seeds", "Opposite paired buds", "Shade-tolerant seedlings"],
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "30M → 2M Years Ago",
        emoji: "🧬",
        headline: "Sugar Giants, Bonsai Lace & Cinnamon Bark",
        subjectName: "Sugar Maple, Japanese Maple & Paperbark",
        sizeOrFormBadge: "6 m sculpted lace → 35 m Sugar & Bigleaf",
        whatItLookedLike:
          "Canada's Sugar Maple packed sweet antifreeze sap to survive −40°C winters and explode crimson in fall; Japan's Acer palmatum finely carved lacy wind-shedding leaves; and China's Paperbark Maple curled off cinnamon-colored papery sheets.",
        whyItChanged:
          "Why the fiery red autumn leaves? Scientists believe red anthocyanin pigments act like sunscreen, protecting leaves long enough to suck precious nutrients back into the trunk before winter!",
        traits: ["Sweet antifreeze sap", "Red 'sunscreen' leaves", "Peeling cinnamon bark"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1820s – 1920s",
        emoji: "📜",
        headline: "March Sap Buckets & Edo Bonsai Masters",
        subjectName: "1800s Sugarbushes & Japanese Cultivars",
        sizeOrFormBadge: "Same trees · 100s of human-bred Japanese forms",
        whatItLookedLike:
          "Wild Sugar Maples in 1826 looked the same, fueling Indigenous and early Canadian maple-sugar camps with predictable March freezes. Meanwhile, Edo-era Japanese gardeners bred over 250 stunning dwarf, weeping, and deep-purple Japanese Maple cultivars!",
        whyItChanged:
          "Human horticulture created dramatic dwarf & colored garden maples in just 200–300 years, while wild maples remained forest canopy giants.",
        traits: ["250+ Edo maple varieties", "Predictable March sap", "Canada's iconic leaf"],
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "Earlier Syrup Seasons & Northward March",
        subjectName: "Shifting Sugarbush Climate",
        sizeOrFormBadge: "Sap flows 1–2 weeks earlier than 1800s",
        whatItLookedLike:
          "Sugar Maple sap needs freezing nights and sunny above-freezing days, a rhythm now arriving ~1–2 weeks earlier across Ontario, Quebec, and Vermont than in 19th-century farm logs, while peak fall colors arrive slightly later.",
        whyItChanged:
          "Over coming decades, Sugar Maples are projected to thrive best farther north into boreal Canada as southern edges warm.",
        traits: ["Earlier sap season", "Later peak fall color", "Northward range shift"],
      },
    ],
  },

  // ======================== 19. CHERRIES ========================
  {
    familyId: "cherries",
    hookQuestion:
      "How did wild Himalayan mountain fruit trees become Japan's cloned spring snowstorm?",
    hundredYearReality:
      "Kyoto's 1,200-year cherry-blossom diaries prove peak bloom now hits ~11 days earlier than in the 1800s, and Japan's iconic Yoshino Cherry was actually born by grafting right around 1800–1860!",
    stages: [
      {
        key: "deep-past",
        stepNumber: 1,
        label: "Deep Ancestor",
        timeBadge: "~45 Million Years Ago",
        emoji: "🦴",
        headline: "Wild Stone-Fruit Pioneers of Ancient Asia",
        subjectName: "Ancestral Prunus (Rose Family)",
        sizeOrFormBadge: "Wild mountain cherry-plum ancestor",
        whatItLookedLike:
          "Long before pink park avenues existed, wild cherry ancestors grew on sunny Asian mountain slopes, packing sweet fleshy fruit around rock-hard pits so birds and bears would swallow and scatter their seeds miles away.",
        whyItChanged:
          "Bursting into synchronized flowers BEFORE leaves appear created an unmissable billboard for early-spring bees waking from winter.",
        traits: ["Bird-dispersed stone pits", "Flowers before leaves", "Horizontal bark pores"],
      },
      {
        key: "big-split",
        stepNumber: 2,
        label: "The Big Split",
        timeBadge: "15M → 10K Years Ago",
        emoji: "🧬",
        headline: "Mountain Blossoms, Giant Timber & Tibetan Copper",
        subjectName: "Wild Cherry, Himalayan & Tibetan Cherry",
        sizeOrFormBadge: "Mirror-copper bark ↔ 30 m woodland timber",
        whatItLookedLike:
          "Wild cherries branched into distinct regional specialists: towering European Wild Cherries for timber and birds, polished copper-barked Tibetan Cherries reflecting high-altitude UV light, and graceful cascading Weeping Cherries in Japanese hills.",
        whyItChanged:
          "Altitude and cold winters shaped bark sheen, bloom timing, and flower density across Eurasia.",
        traits: ["UV-reflecting copper bark", "Synchronized spring burst", "Wild mountain diversity"],
      },
      {
        key: "recent-past",
        stepNumber: 3,
        label: "100–200 Years Ago",
        timeBadge: "1800s – 1912",
        emoji: "📜",
        headline: "The Birth of the Yoshino Clone!",
        subjectName: "Somei-Yoshino Bred ~1800s & Gifted to DC (1912)",
        sizeOrFormBadge: "Born right ~150–200 years ago!",
        whatItLookedLike:
          "Here's a huge 200-year twist: Japan's most famous cherry blossom (the pale-pink Yoshino Cherry) DIDN'T EVEN EXIST 300 years ago! Edo gardeners in Somei village hybridized two wild Japanese cherries around the late 1700s–1800s, and almost every Yoshino tree today is a grafted clone of that single original tree!",
        whyItChanged:
          "Because every Yoshino is genetically identical, whole avenues burst open on the EXACT same week, making hanami viewing explode worldwide (including Tokyo's 1912 gift to Washington, D.C.).",
        traits: ["Hybridized ~1800s", "Single-tree clone army", "1912 DC tidal basin gift"],
        highlightCallout: {
          label: "Literally created ~200 yrs ago!",
          text: "Unlike wild animals, Japan's iconic Yoshino Cherry was created by human hybridization ~200 years ago, and millions of trees are exact genetic clones!",
        },
      },
      {
        key: "today-live",
        stepNumber: 4,
        label: "Today & Live Evolution",
        timeBadge: "Right Now (2020s)",
        emoji: "⚡",
        headline: "Earliest Kyoto Blooms in 1,200 Years!",
        subjectName: "1,200-Year Imperial Blossom Record",
        sizeOrFormBadge: "Peak bloom ~11 days earlier than 1800s",
        whatItLookedLike:
          "Emperors, monks, and diaries have logged Kyoto's cherry-blossom peak date since 812 AD, the longest climate record in human history! In 2021, Kyoto hit its earliest peak bloom (March 26) in over 1,200 years.",
        whyItChanged:
          "Urban heat islands plus warmer springs wake cherry buds nearly two weeks ahead of their 1800s schedule, and breeders are now crafting heat-tolerant new hybrids.",
        traits: ["1,200-yr diary proof", "11 days earlier bloom", "Heat-resilient new hybrids"],
      },
    ],
  },
];

export const EVOLUTION_BY_FAMILY_ID: Record<string, LineageEvolutionTimeline> =
  Object.fromEntries(EVOLUTION_TIMELINES.map((t) => [t.familyId, t]));

export function getEvolutionTimeline(familyId: string): LineageEvolutionTimeline | undefined {
  return EVOLUTION_BY_FAMILY_ID[familyId];
}
