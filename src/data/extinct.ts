import type { ExtinctSpeciesEntry } from "../types";
import { OTTER_EXTINCT_SPECIES } from "./ottersAndAudit";

export const EXTINCT_SPECIES: ExtinctSpeciesEntry[] = [
  ...OTTER_EXTINCT_SPECIES,
  // ======================== FOXES ========================
  {
    id: "ext-tibetan-hyper-fox",
    name: "Pliocene Tibetan Apex Fox",
    scientificName: "Vulpes qiuzhudingi",
    domain: "animal",
    familyId: "foxes",
    eraLabel: "Early Pliocene · ~5.0–3.6 Ma",
    epoch: "Pliocene",
    regionLabel: "Tibetan Plateau (Himalayas)",
    sizeHeadline: "~9 kg · 20% larger than Red Fox",
    whyItDominated:
      "The oldest known ancestor of the Arctic Fox, armed with sharper, hypercarnivorous shearing teeth built to slice flesh rather than omnivore fruit, ruling high Himalayan cold steppes before the Ice Age even began.",
    whyItVanished:
      "Evolved and diversified into modern cold-adapted descendants (including the Arctic Fox) as Pleistocene ice sheets reshaped Eurasia.",
    closestLivingId: "arctic-fox",
    powerStats: [72, 84, 82, 92],
    signatureEdge: "Hypercarnivorous slicing molars & proto-Arctic cold armor",
    wikiTitle: "Vulpes_qiuzhudingi",
  },
  {
    id: "ext-patagonian-giant-fox",
    name: "Patagonian Giant Fox",
    scientificName: "Dusicyon avus",
    domain: "animal",
    familyId: "foxes",
    eraLabel: "Holocene · Extinct ~400–500 yrs ago",
    epoch: "Holocene",
    regionLabel: "Patagonia (Argentina & Chile)",
    sizeHeadline: "~15 kg · Stocky wolf-sized fox",
    whyItDominated:
      "Weighed more than double a modern Red Fox with robust jaws capable of hunting guanacos and rheas across windswept South American grasslands, even buried alongside humans as a revered companion.",
    whyItVanished:
      "Climate shifts, competition with newly arrived pampas foxes, and human hunting pushed it to extinction shortly before European contact.",
    closestLivingId: "red-fox",
    powerStats: [80, 82, 78, 76],
    signatureEdge: "15 kg wolf-fox build & bone-cracking carnassials",
    wikiTitle: "Dusicyon_avus",
  },

  // ======================== BEARS ========================
  {
    id: "ext-short-faced-bear",
    name: "Giant Short-Faced Bear",
    scientificName: "Arctodus simus",
    domain: "animal",
    familyId: "bears",
    eraLabel: "Pleistocene · Extinct ~11,500 yrs ago",
    epoch: "Pleistocene",
    regionLabel: "North America (Canada, USA & Mexico)",
    sizeHeadline: "900–1,000 kg · 3.4 m standing tall",
    whyItDominated:
      "One of the largest mammalian land predators ever to walk Earth, built on long marathon-runner legs with a broad bone-crushing skull capable of bullying saber-toothed cats and dire wolves straight off their kills.",
    whyItVanished:
      "Disappeared alongside North America's Ice Age megafauna (mammoths, giant ground sloths, and Pleistocene horses) at the end of the last glaciation.",
    closestLivingId: "spectacled-bear",
    powerStats: [100, 97, 86, 92],
    signatureEdge: "1-ton bone-crushing powerhouse standing 3.4 m tall",
    wikiTitle: "Arctodus_simus",
  },
  {
    id: "ext-cave-bear",
    name: "Eurasian Cave Bear",
    scientificName: "Ursus spelaeus",
    domain: "animal",
    familyId: "bears",
    eraLabel: "Pleistocene · Extinct ~24,000 yrs ago",
    epoch: "Pleistocene",
    regionLabel: "Europe & Eurasia (Alps to Caucasus)",
    sizeHeadline: "600–800 kg · Massive domed skull",
    whyItDominated:
      "Up to a third heavier than modern grizzlies with colossal forelimbs and broad domed skulls, an armored Ice Age fortress that sheltered in alpine limestone caves across Europe.",
    whyItVanished:
      "Severe cooling during the Last Glacial Maximum shrank its plant food supply while expanding Paleolithic humans competed for the exact same caves.",
    closestLivingId: "grizzly-bear",
    powerStats: [96, 86, 68, 90],
    signatureEdge: "800 kg Ice Age tank with massive skull & forelimbs",
    wikiTitle: "Cave_bear",
  },

  // ======================== BIG & WILD CATS ========================
  {
    id: "ext-american-lion",
    name: "American Lion",
    scientificName: "Panthera atrox",
    domain: "animal",
    familyId: "cats",
    eraLabel: "Pleistocene · Extinct ~11,000 yrs ago",
    epoch: "Pleistocene",
    regionLabel: "North America (Alaska to Mexico)",
    sizeHeadline: "350–430 kg · 25% larger than African Lion",
    whyItDominated:
      "The largest lion species in history, combining huge 430 kg knockout mass with longer cursorial legs and a larger brain-to-body ratio than modern lions to ambush Ice Age bison and horses.",
    whyItVanished:
      "Collapsed with the Quaternary megafauna extinction wave as open mammoth steppes shifted into closed forests.",
    closestLivingId: "african-lion",
    powerStats: [98, 96, 90, 86],
    signatureEdge: "430 kg apex feline speed + knockout mass",
    wikiTitle: "American_lion",
  },
  {
    id: "ext-smilodon",
    name: "South American Saber-Tooth",
    scientificName: "Smilodon populator",
    domain: "animal",
    familyId: "cats",
    eraLabel: "Pleistocene · Extinct ~10,000 yrs ago",
    epoch: "Pleistocene",
    regionLabel: "South America (Brazil, Argentina & Peru)",
    sizeHeadline: "300–400 kg · 28 cm saber canines",
    whyItDominated:
      "Built like a bear-chested grappling machine with forelimbs thick enough to pin giant prey motionless before driving 28 cm serrated saber fangs cleanly into vital arteries.",
    whyItVanished:
      "Specialized on giant slow-moving Ice Age megafauna; when those prey vanished and climates warmed, faster generalists like jaguars survived instead.",
    closestLivingId: "jaguar",
    powerStats: [97, 100, 78, 82],
    signatureEdge: "28 cm serrated saber fangs & bear-like grappling forelimbs",
    wikiTitle: "Smilodon",
  },

  // ======================== OWLS ========================
  {
    id: "ext-cuban-giant-owl",
    name: "Cuban Giant Owl",
    scientificName: "Ornimegalonyx oteroi",
    domain: "animal",
    familyId: "owls",
    eraLabel: "Pleistocene · Extinct ~10,000 yrs ago",
    epoch: "Pleistocene",
    regionLabel: "Cuba (Caribbean)",
    sizeHeadline: "1.1 m tall · ~9–13 kg (largest owl ever)",
    whyItDominated:
      "Over 3× heavier than today's largest owl, nearly flightless with long powerful legs and terrifying talons that sprinted down giant rodents and dwarf ground sloths across prehistoric Cuba.",
    whyItVanished:
      "Extinct near the end of the Pleistocene as sea levels rose, island habitats shrank, and its giant ground-sloth prey vanished.",
    closestLivingId: "blakistons-fish-owl",
    powerStats: [96, 95, 76, 82],
    signatureEdge: "1.1 m tall ground-ambush raptor with giant crushing talons",
    wikiTitle: "Ornimegalonyx",
  },
  {
    id: "ext-bahamian-giant-barn-owl",
    name: "Bahamian Giant Barn Owl",
    scientificName: "Tyto pollens",
    domain: "animal",
    familyId: "owls",
    eraLabel: "Holocene · Extinct ~1,000 yrs ago",
    epoch: "Holocene",
    regionLabel: "Bahamas (Andros Island)",
    sizeHeadline: "~1.0 m tall · Giant island barn owl",
    whyItDominated:
      "A towering meter-tall island version of the modern Barn Owl, perching in limestone caves and swooping silently onto hutias and island birds.",
    whyItVanished:
      "Vanished following human arrival and deforestation in the Bahamas, likely inspiring the local 'Chickcharney' folklore legend!",
    closestLivingId: "barn-owl",
    powerStats: [84, 86, 82, 74],
    signatureEdge: "Meter-tall silent nocturnal cave predator",
    wikiTitle: "Tyto_pollens",
  },

  // ======================== DEER ========================
  {
    id: "ext-irish-elk",
    name: "Irish Elk (Giant Deer)",
    scientificName: "Megaloceros giganteus",
    domain: "animal",
    familyId: "deer",
    eraLabel: "Holocene · Extinct ~7,700 yrs ago",
    epoch: "Pleistocene–Holocene",
    regionLabel: "Eurasia (Ireland to Siberia)",
    sizeHeadline: "700 kg · 3.65 m (12 ft) antler span",
    whyItDominated:
      "Towered 2.1 m at the shoulder carrying 40 kg palmate antler racks spanning 3.65 meters tip-to-tip, the largest antlers ever grown by any animal, regrown fresh every single year.",
    whyItVanished:
      "Post-Ice Age forests replaced open mineral-rich steppes, starving males of the enormous calcium and phosphorus needed to regrow 40 kg antlers alongside human hunting.",
    closestLivingId: "red-deer",
    powerStats: [96, 96, 82, 86],
    signatureEdge: "3.65 m (12 ft) 40 kg palmate antler rack",
    wikiTitle: "Irish_elk",
  },
  {
    id: "ext-stag-moose",
    name: "Stag-Moose",
    scientificName: "Cervalces scotti",
    domain: "animal",
    familyId: "deer",
    eraLabel: "Pleistocene · Extinct ~11,500 yrs ago",
    epoch: "Pleistocene",
    regionLabel: "North America (Canada & Eastern USA)",
    sizeHeadline: "620+ kg · Multi-palmated megamound rack",
    whyItDominated:
      "Even larger and longer-legged than today's Moose, combining elk-like agility with massive double-palmate antlers to fend off dire wolves and short-faced bears.",
    whyItVanished:
      "Replaced by modern Moose arriving from Eurasia across Beringia as Ice Age spruce parklands transformed.",
    closestLivingId: "moose",
    powerStats: [94, 90, 80, 90],
    signatureEdge: "620 kg mega-moose build & multi-tier palmate antlers",
    wikiTitle: "Cervalces_scotti",
  },

  // ======================== PENGUINS ========================
  {
    id: "ext-kumimanu",
    name: "Colossal Monster Penguin",
    scientificName: "Kumimanu fordycei",
    domain: "animal",
    familyId: "penguins",
    eraLabel: "Paleocene · ~57 million years ago",
    epoch: "Paleocene",
    regionLabel: "New Zealand (Otago Coast)",
    sizeHeadline: "~150 kg · Heaviest penguin ever known",
    whyItDominated:
      "Weighed nearly 5× more than today's Emperor Penguin, an ocean-going torpedo diving deep into Paleocene seas right after the dinosaur extinction left giant marine predator niches wide open.",
    whyItVanished:
      "Later replaced by smaller, faster modern penguins as giant toothed whales, dolphins, and seals evolved and competed for the same fish and marine niches.",
    closestLivingId: "emperor-penguin",
    powerStats: [98, 86, 84, 92],
    signatureEdge: "150 kg heavyweight diver (5× modern Emperor Penguin)",
    wikiTitle: "Kumimanu",
  },
  {
    id: "ext-colossus-penguin",
    name: "Antarctic Colossus Penguin",
    scientificName: "Palaeeudyptes klekowskii",
    domain: "animal",
    familyId: "penguins",
    eraLabel: "Eocene · ~37 million years ago",
    epoch: "Eocene",
    regionLabel: "Antarctica (Seymour Island)",
    sizeHeadline: "2.0 m tall · ~115 kg spear-beaked diver",
    whyItDominated:
      "Stood as tall as an NBA guard, its colossal 2-meter hydrodynamic frame enabled marathon 40-minute dives deep beneath warmer Eocene Antarctic coasts.",
    whyItVanished:
      "Antarctica's sudden deep-freeze glaciation at the Eocene–Oligocene boundary plus rising seal and whale competition ended the age of human-sized penguins.",
    closestLivingId: "emperor-penguin",
    powerStats: [94, 86, 86, 88],
    signatureEdge: "2.0 m human-sized swimmer with long spear beak",
    wikiTitle: "Palaeeudyptes_klekowskii",
  },

  // ======================== WOLVES & WILD DOGS ========================
  {
    id: "ext-epicyon",
    name: "Giant Bone-Crushing Dog",
    scientificName: "Epicyon haydeni",
    domain: "animal",
    familyId: "wolves",
    eraLabel: "Miocene · ~15–5 million years ago",
    epoch: "Miocene",
    regionLabel: "North America (Great Plains to California)",
    sizeHeadline: "120–170 kg · Largest canid ever to live",
    whyItDominated:
      "Built like a lion-sized hyena-wolf, packing a massive shortened skull and bone-pulverizing premolars capable of shearing straight through the leg bones of prehistoric rhinos and camels.",
    whyItVanished:
      "Replaced as North American savannas cooled and faster cursorial true wolves and big cats outcompeted heavy bone-crushing dogs.",
    closestLivingId: "gray-wolf",
    powerStats: [96, 94, 78, 84],
    signatureEdge: "170 kg lion-sized bone-crushing canid",
    wikiTitle: "Epicyon",
  },
  {
    id: "ext-dire-wolf",
    name: "Dire Wolf",
    scientificName: "Aenocyon dirus",
    domain: "animal",
    familyId: "wolves",
    eraLabel: "Pleistocene · Extinct ~10,000 yrs ago",
    epoch: "Pleistocene",
    regionLabel: "Americas (Canada to South America)",
    sizeHeadline: "68–80 kg · 29% stronger bite than Gray Wolf",
    whyItDominated:
      "An ancient distinct American lineage (not a direct gray wolf ancestor!) built heavier in the shoulders and jaws to hunt Ice Age bison, horses, and ground sloths across La Brea and the Americas.",
    whyItVanished:
      "Unable to hybridize with incoming gray wolves or adapt quickly enough when North America's Ice Age megafauna collapsed.",
    closestLivingId: "gray-wolf",
    powerStats: [84, 88, 82, 82],
    signatureEdge: "Hyper-muscular Ice Age megafauna pack killer",
    wikiTitle: "Dire_wolf",
  },

  // ======================== CROCODILIANS ========================
  {
    id: "ext-purussaurus",
    name: "Purussaurus (Giant Amazon Caiman)",
    scientificName: "Purussaurus brasiliensis",
    domain: "animal",
    familyId: "crocodilians",
    eraLabel: "Miocene · ~8 million years ago",
    epoch: "Miocene",
    regionLabel: "Ancient Amazon Basin (Brazil, Peru & Colombia)",
    sizeHeadline: "10–12.5 m · ~8,000 kg (7-ton bite force!)",
    whyItDominated:
      "Delivered an estimated 69,000 Newtons (~15,500 lbf) of bite force (roughly double a Tyrannosaurus rex) ruling vast prehistoric wetlands of northern South America as an untouchable super-predator.",
    whyItVanished:
      "Rising Andes mountains drained the giant Pebas wetland mega-sea into the modern Amazon River, shrinking its massive aquatic habitat.",
    closestLivingId: "black-caiman",
    powerStats: [100, 100, 68, 92],
    signatureEdge: "12 m Amazon mega-caiman with ~2× T. rex bite force",
    wikiTitle: "Purussaurus",
  },
  {
    id: "ext-deinosuchus",
    name: "Deinosuchus (Terror Crocodile)",
    scientificName: "Deinosuchus riograndensis",
    domain: "animal",
    familyId: "crocodilians",
    eraLabel: "Late Cretaceous · ~82–73 Ma",
    epoch: "Late Cretaceous",
    regionLabel: "North America (Western Interior Seaway)",
    sizeHeadline: "10–12 m · Dinosaur-ambushing mega-alligator",
    whyItDominated:
      "Fossil bite marks in tyrannosaurid and duck-billed dinosaur bones prove this 10–12 meter alligatoroid dragged full-grown Late Cretaceous dinosaurs straight off riverbanks.",
    whyItVanished:
      "Disappeared several million years before the asteroid impact as North America's inland seaway receded and coastal swamps dried.",
    closestLivingId: "american-alligator",
    powerStats: [99, 99, 66, 90],
    signatureEdge: "Banana-sized teeth built to ambush Cretaceous dinosaurs",
    wikiTitle: "Deinosuchus",
  },

  // ======================== SHARKS ========================
  {
    id: "ext-megalodon",
    name: "Megalodon",
    scientificName: "Otodus megalodon",
    domain: "animal",
    familyId: "sharks",
    eraLabel: "Miocene–Pliocene · Extinct ~3.6 Ma",
    epoch: "Miocene–Pliocene",
    regionLabel: "Global Warm Oceans",
    sizeHeadline: "15–20 m · 50,000+ kg (18 cm serrated teeth)",
    whyItDominated:
      "The largest macropredatory shark in Earth's history, warm-blooded with jaws over 2.5 m wide and 18 cm triangular blades that bit whale ribcages and flippers clean in half.",
    whyItVanished:
      "Cooling Pliocene oceans collapsed coastal nurseries and small baleen whale populations while rising Great Whites and early orcas outcompeted its juveniles.",
    closestLivingId: "great-white-shark",
    powerStats: [100, 100, 82, 86],
    signatureEdge: "20 m whale-splitting ocean apex titan (18 cm teeth)",
    wikiTitle: "Megalodon",
  },
  {
    id: "ext-helicoprion",
    name: "Helicoprion (Buzzsaw Shark)",
    scientificName: "Helicoprion bessonowi",
    domain: "animal",
    familyId: "sharks",
    eraLabel: "Permian · ~290–250 million years ago",
    epoch: "Permian",
    regionLabel: "Ancient Panthalassa Ocean (Idaho, Russia & Australia)",
    sizeHeadline: "7–10 m · Spiral circular-saw lower jaw",
    whyItDominated:
      "A bizarre shark relative (ratfish lineage) that never shed lower teeth, instead rolling them continuously forward into a 45 cm spiral buzzsaw that sliced soft-bodied squid and shelled ammonites cleanly in half.",
    whyItVanished:
      "Survived tens of millions of years before disappearing right around the Permian–Triassic Great Dying.",
    closestLivingId: "goblin-shark",
    powerStats: [90, 92, 74, 88],
    signatureEdge: "Rotating spiral circular-saw lower jaw",
    wikiTitle: "Helicoprion",
  },

  // ======================== EAGLES & RAPTORS ========================
  {
    id: "ext-haasts-eagle",
    name: "Haast's Eagle",
    scientificName: "Hieraaetus moorei",
    domain: "animal",
    familyId: "eagles",
    eraLabel: "Holocene · Extinct ~1400 CE (600 yrs ago)",
    epoch: "Holocene",
    regionLabel: "New Zealand (South Island)",
    sizeHeadline: "14–15 kg · 3 m wingspan (hunted 230 kg moas)",
    whyItDominated:
      "The largest true eagle ever to live, diving at 80 km/h through New Zealand forests to crush the pelvis and skull of 3.6-meter giant moas weighing 15× its own body weight.",
    whyItVanished:
      "Vanished within a century after Polynesians settled New Zealand and hunted its primary giant moa prey to extinction.",
    closestLivingId: "harpy-eagle",
    powerStats: [96, 98, 88, 78],
    signatureEdge: "15 kg forest dive-killer taking 230 kg giant moas",
    wikiTitle: "Haast's_eagle",
  },
  {
    id: "ext-argentavis",
    name: "Argentavis (Giant Teratorn)",
    scientificName: "Argentavis magnificens",
    domain: "animal",
    familyId: "eagles",
    eraLabel: "Late Miocene · ~6 million years ago",
    epoch: "Miocene",
    regionLabel: "Argentina (Pampas & Andes Foothills)",
    sizeHeadline: "70 kg · 5.5–6.5 m wingspan (Cessna-sized bird!)",
    whyItDominated:
      "One of the largest flying birds in Earth's history, soaring across Argentine plains on thermal winds like a hang glider with a 6-meter wingspan and swallowing rabbit-sized prey whole.",
    whyItVanished:
      "Disappeared during late Miocene South American climate cooling and faunal turnover.",
    closestLivingId: "golden-eagle",
    powerStats: [98, 84, 80, 82],
    signatureEdge: "6-meter wingspan giant soaring over prehistoric Patagonia",
    wikiTitle: "Argentavis",
  },

  // ======================== SNAKES ========================
  {
    id: "ext-titanoboa",
    name: "Titanoboa",
    scientificName: "Titanoboa cerrejonensis",
    domain: "animal",
    familyId: "snakes",
    eraLabel: "Paleocene · ~58–60 million years ago",
    epoch: "Paleocene",
    regionLabel: "Colombia (Cerrejón Ancient Rainforest)",
    sizeHeadline: "12.8–14 m · ~1,135 kg (1-ton mega-boa)",
    whyItDominated:
      "Supercharged by a steaming 32 °C Paleocene greenhouse right after dinosaurs vanished, this bus-length, 1-meter-thick river titan crushed giant prehistoric crocodiles and lungfish in Colombian swamps.",
    whyItVanished:
      "As Earth's tropical temperatures gradually cooled after the Paleocene–Eocene Thermal Maximum, cold-blooded snakes could no longer grow to 1-ton proportions.",
    closestLivingId: "green-anaconda",
    powerStats: [100, 98, 68, 94],
    signatureEdge: "13-meter, 1.1-ton greenhouse mega-constrictor",
    wikiTitle: "Titanoboa",
  },
  {
    id: "ext-vasuki",
    name: "Vasuki Indicus",
    scientificName: "Vasuki indicus",
    domain: "animal",
    familyId: "snakes",
    eraLabel: "Middle Eocene · ~47 million years ago",
    epoch: "Eocene",
    regionLabel: "India (Gujarat Coastal Swamps)",
    sizeHeadline: "11–15 m · Colossal ancient Indian constrictor",
    whyItDominated:
      "Described in 2024 from massive vertebrae in Gujarat, India, an ambush swamp titan rivaling or exceeding Titanoboa in length that patrolled warm coastal lagoons as India collided with Asia.",
    whyItVanished:
      "Vanished with the madtsoiid giant snake family as Eocene coastal hothouse swamps gave way to cooler, drier climates.",
    closestLivingId: "reticulated-python",
    powerStats: [99, 94, 54, 84],
    signatureEdge: "Up to 15 m ancient Indian coastal swamp titan",
    wikiTitle: "Vasuki_indicus",
  },

  // ======================== ELEPHANTS ========================
  {
    id: "ext-palaeoloxodon",
    name: "Asian Straight-Tusked Elephant",
    scientificName: "Palaeoloxodon namadicus",
    domain: "animal",
    familyId: "elephants",
    eraLabel: "Pleistocene · Extinct ~24,000 yrs ago",
    epoch: "Pleistocene",
    regionLabel: "Asia (India to Japan)",
    sizeHeadline: "15–22 tons · 4.5–5.2 m tall (largest land mammal!)",
    whyItDominated:
      "Towering nearly twice the weight of today's biggest African Bull Elephant with a thick skull brow crest and straight 4-meter tusks, a walking skyscraper immune to every predator on Earth.",
    whyItVanished:
      "Collapsed across Pleistocene Asia due to abrupt Ice Age monsoon shifts and human hunting pressure.",
    closestLivingId: "asian-elephant",
    powerStats: [100, 98, 68, 96],
    signatureEdge: "Up to 22 tons & 5 m tall, rivaling Earth's biggest land mammals",
    wikiTitle: "Palaeoloxodon_namadicus",
  },
  {
    id: "ext-woolly-mammoth",
    name: "Woolly Mammoth",
    scientificName: "Mammuthus primigenius",
    domain: "animal",
    familyId: "elephants",
    eraLabel: "Holocene · Extinct ~4,000 yrs ago",
    epoch: "Pleistocene–Holocene",
    regionLabel: "Arctic Eurasia & North America (Siberia, Canada & Alaska)",
    sizeHeadline: "6,000 kg · 4 m spiraling tusks + 1 m shaggy fleece",
    whyItDominated:
      "Engineered for -50 °C mammoth steppe blizzards with tiny frost-proof ears, 10 cm fat insulation, shaggy double fur, and giant sweeping tusks that plowed snowdrifts aside to uncover winter grass, outlasting the Egyptian pyramids on Wrangel Island!",
    whyItVanished:
      "Warming Holocene tundra turned dry grass steppes into boggy moss while Paleolithic human hunters targeted shrinking herds.",
    closestLivingId: "asian-elephant",
    powerStats: [94, 92, 62, 99],
    signatureEdge: "4 m snow-plowing tusks & extreme sub-zero Ice Age armor",
    wikiTitle: "Woolly_mammoth",
  },

  // ======================== APES & PRIMATES ========================
  {
    id: "ext-gigantopithecus",
    name: "Gigantopithecus",
    scientificName: "Gigantopithecus blacki",
    domain: "animal",
    familyId: "primates",
    eraLabel: "Pleistocene · Extinct ~215,000–295,000 yrs ago",
    epoch: "Pleistocene",
    regionLabel: "Southern China (Guangxi Karst Forests)",
    sizeHeadline: "3.0 m tall · 200–300 kg (largest ape ever)",
    whyItDominated:
      "A real-life 3-meter giant cousin of modern orangutans, carrying massive enamel-plated jaws and molars nearly twice the width of a gorilla's to crunch dense bamboo and woody rainforest fruit.",
    whyItVanished:
      "Seasonal drying shrank southern China's fruit-rich forests into open grasslands, starving this huge fruit-and-bamboo specialist.",
    closestLivingId: "bornean-orangutan",
    powerStats: [96, 90, 62, 82],
    signatureEdge: "3-meter, 300 kg real-life giant forest ape",
    wikiTitle: "Gigantopithecus",
  },
  {
    id: "ext-dinopithecus",
    name: "Dinopithecus (Giant Baboon)",
    scientificName: "Dinopithecus ingens",
    domain: "animal",
    familyId: "primates",
    eraLabel: "Pliocene–Pleistocene · ~5–1.5 Ma",
    epoch: "Pliocene–Pleistocene",
    regionLabel: "South Africa & Ethiopia",
    sizeHeadline: "50–77 kg · Twice the size of modern baboons",
    whyItDominated:
      "Towering nearly 1.5 m standing upright with colossal leopard-fighting jaws and dagger canines, troops of giant Dinopithecus patrolled African savannas right alongside early human ancestors.",
    whyItVanished:
      "Disappeared during Pleistocene African climate shifts as modern baboons and geladas filled more flexible niches.",
    closestLivingId: "gelada",
    powerStats: [82, 86, 78, 80],
    signatureEdge: "75 kg giant savanna baboon with massive canine jaws",
    wikiTitle: "Dinopithecus",
  },

  // ======================== TREES (ANCIENT / EXTINCT FOSSIL LINEAGES) ========================
  {
    id: "ext-acer-chaneyi",
    name: "Miocene Giant Silver Maple",
    scientificName: "Acer chaneyi",
    domain: "tree",
    familyId: "maples",
    eraLabel: "Oligocene–Miocene · ~30–10 Ma",
    epoch: "Miocene",
    regionLabel: "Western North America (Alaska to Nevada)",
    sizeHeadline: "Giant broad-lobed canopy maple · Huge winged seeds",
    whyItDominated:
      "Anchored lush Miocene river valleys from Alaska down to Oregon, dispersing oversized wind-borne samaras across volcanic basins long before western deserts formed.",
    whyItVanished:
      "Uplift of the Cascade and Sierra rain shadows dried out western North American summer rains, erasing summer-wet maples from the interior West.",
    closestLivingId: "sugar-maple",
    powerStats: [84, 78, 82, 86],
    signatureEdge: "Trans-continental Miocene canopy giant with massive winged seeds",
    wikiTitle: "Acer_chaneyi",
  },
  {
    id: "ext-quercus-simulata",
    name: "Miocene Volcanic Basin Oak",
    scientificName: "Quercus simulata",
    domain: "tree",
    familyId: "oaks",
    eraLabel: "Miocene · ~18–12 Ma",
    epoch: "Miocene",
    regionLabel: "Pacific Northwest (Idaho, Oregon & Washington)",
    sizeHeadline: "Dominant lake-basin hardwood canopy oak",
    whyItDominated:
      "One of the most abundant fossil oaks in North American history, forming towering warm-temperate forests around ancient Miocene lakes and surviving repeated volcanic ashfalls.",
    whyItVanished:
      "Cooling and summer drying across the Columbia Plateau during the late Miocene eliminated its warm humid broadleaf ecosystem.",
    closestLivingId: "konara-oak",
    powerStats: [82, 82, 84, 88],
    signatureEdge: "Volcanic-basin survivor dominating entire Miocene lake forests",
    wikiTitle: "Quercus_simulata",
  },
  {
    id: "ext-pinus-yorkshirensis",
    name: "Early Cretaceous Dawn Pine",
    scientificName: "Pinus yorkshirensis",
    domain: "tree",
    familyId: "pines",
    eraLabel: "Early Cretaceous · ~130 Ma (Dinosaur Era)",
    epoch: "Early Cretaceous",
    regionLabel: "Ancient Europe (Yorkshire, UK)",
    sizeHeadline: "Oldest verified crown-group pine · Fire-armored cones",
    whyItDominated:
      "Evolved thick fire-adapted woody seed cones right alongside dinosaurs during Earth's oxygen-rich Cretaceous megafire era, pioneering the blueprint for all modern pines.",
    whyItVanished:
      "Replaced over 130 million years by its hundreds of specialized modern pine descendants as continents drifted apart.",
    closestLivingId: "scots-pine",
    powerStats: [80, 88, 94, 86],
    signatureEdge: "130-million-year dinosaur-era megafire pioneer",
    wikiTitle: "Pinus_yorkshirensis",
  },
  {
    id: "ext-eucalyptus-frenguelliana",
    name: "Patagonian Gondwana Gum",
    scientificName: "Eucalyptus frenguelliana",
    domain: "tree",
    familyId: "eucalyptus",
    eraLabel: "Early Eocene · ~52 million years ago",
    epoch: "Eocene",
    regionLabel: "Patagonia, Argentina (Gondwana)",
    sizeHeadline: "Lost South American rainforest canopy gum",
    whyItDominated:
      "Proved giant eucalypts once towered across ancient South America when Australia, Antarctica, and Patagonia were joined in warm Gondwanan rainforests.",
    whyItVanished:
      "As Antarctica broke free and froze over, South America cooled and dried out, wiping native eucalypts completely off the continent while Australia kept them.",
    closestLivingId: "mountain-ash",
    powerStats: [86, 80, 84, 88],
    signatureEdge: "Lost Gondwanan continent-bridging eucalypt titan",
    wikiTitle: "Eucalyptus_frenguelliana",
  },
  {
    id: "ext-bombacoxylon",
    name: "Ancient Green-Sahara Baobab",
    scientificName: "Bombacoxylon owenii",
    domain: "tree",
    familyId: "baobabs",
    eraLabel: "Miocene · ~20–10 million years ago",
    epoch: "Miocene",
    regionLabel: "North Africa (Egypt & Sahara Basin)",
    sizeHeadline: "Colossal petrified baobab-lineage trunk wood",
    whyItDominated:
      "Enormous petrified trunks preserved in Egypt's Siwa Oasis prove giant baobab-family trees once built humid woodland canopies where hyper-arid Sahara sand seas now stretch.",
    whyItVanished:
      "Desertification of the Sahara over the last several million years pushed baobab-lineage giants south into sub-Saharan savannas and Madagascar.",
    closestLivingId: "african-baobab",
    powerStats: [90, 86, 86, 82],
    signatureEdge: "Massive petrified wood witness to the prehistoric Green Sahara",
    wikiTitle: "Bombacoideae",
  },
  {
    id: "ext-prunus-cathybrownae",
    name: "Eocene Okanagan Dawn Cherry",
    scientificName: "Prunus cathybrownae",
    domain: "tree",
    familyId: "cherries",
    eraLabel: "Early Eocene · ~50 million years ago",
    epoch: "Eocene",
    regionLabel: "Okanagan Highlands (BC, Canada & Washington)",
    sizeHeadline: "Ancient highland cherry · 50 Ma fossil blooms",
    whyItDominated:
      "One of the oldest complete flowering cherries ever preserved, showing early northern highland cherries already evolved modern insect-pollinated blossom architecture 50 million years ago.",
    whyItVanished:
      "Ancient warm Eocene highland forests cooled over millions of years, giving rise to modern northern and East Asian Prunus cherries.",
    closestLivingId: "black-cherry",
    powerStats: [74, 80, 82, 78],
    signatureEdge: "50-million-year ancestral blossom blueprint from ancient Canada",
    wikiTitle: "Prunus_cathybrownae",
  },
];
