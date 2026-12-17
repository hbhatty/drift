import type { FamilyAnatomySpec } from "../types";

export const EXTRA_ANIMAL_ANATOMY: FamilyAnatomySpec[] = [
  // ======================== WOLVES & WILD DOGS ========================
  {
    familyId: "wolves",
    diagramType: "wolf",
    subtitle: "Click parts of the canid frame to see how boreal snow, Brazilian tallgrass, African savannas, and Ethiopian sky-islands reshaped wolves.",
    parts: [
      {
        id: "legs",
        label: "Legs & Stamina",
        x: 44,
        y: 76,
        principleTitle: "Stilts for Tallgrass, Snowshoes & Dewclaw-Free Sprinters",
        principleSummary:
          "Canid legs adapt dramatically to terrain: 90 cm stilts for peering above grass, dewclaw-free runners for open plains, and rotating wrists for Outback climbing.",
        variations: [
          { speciesId: "maned-wolf", headline: "92 cm black stilts pacing like a giraffe", whyEvolved: "Lifts its head above two-meter Brazilian Cerrado grass to spot rodents and lobeira fruit." },
          { speciesId: "african-wild-dog", headline: "Four-toed endurance sprinter legs", whyEvolved: "Shed its fifth front toe (dewclaw) to lighten stride weight for relentless marathon chases across Botswana plains." },
          { speciesId: "dingo", headline: "Flexible cat-like rotating wrists", whyEvolved: "Lets Outback dingoes scramble up sloped trees, climb barriers, and grip elusive prey." },
          { speciesId: "gray-wolf", headline: "Oversized snow-striding power legs", whyEvolved: "Broad paws spread weight over deep Canadian boreal snow while trotting 50 km a night." },
          { speciesId: "arctic-wolf", headline: "Stocky insulated polar legs", whyEvolved: "Slightly shorter than timber wolves to conserve heat on frozen High Arctic islands." },
          { speciesId: "ethiopian-wolf", headline: "Light nimble highland pouncer legs", whyEvolved: "Built for quiet solo stalking across rocky 3,500 m Ethiopian plateau meadows." },
        ],
      },
      {
        id: "jaws",
        label: "Muzzle & Jaws",
        x: 16,
        y: 38,
        principleTitle: "Bison-Crushers vs. Mole-Rat Tweezers",
        principleSummary:
          "Prey size directly dictates jaw width: bison hunters build wide crushing skulls while rodent specialists stretch into narrow forceps.",
        variations: [
          { speciesId: "gray-wolf", headline: "Wide bone-crushing moose-hunter jaws", whyEvolved: "Generates immense bite force to shear through heavy boreal moose and bison bones." },
          { speciesId: "ethiopian-wolf", headline: "Needle-slim mole-rat probing muzzle", whyEvolved: "Elongated slender jaws and widely spaced teeth snatch giant mole-rats from narrow highland holes." },
          { speciesId: "maned-wolf", headline: "Omnivore fruit-and-rodent snout", whyEvolved: "Less specialized shearing carnassials adapted to chewing lobeira fruit alongside small prey." },
          { speciesId: "african-wild-dog", headline: "Short broad high-leverage pack jaws", whyEvolved: "Maximizes rapid tearing efficiency during fast group takedowns before lions steal the kill." },
          { speciesId: "arctic-wolf", headline: "Compact shortened cold-climate muzzle", whyEvolved: "Reduces heat loss from breathing sub-zero polar air while cracking muskox bones." },
          { speciesId: "dingo", headline: "Larger carnassials than domestic dogs", whyEvolved: "Retained wild apex shearing blades to process kangaroos and wallabies." },
        ],
      },
      {
        id: "ears",
        label: "Ears",
        x: 28,
        y: 22,
        principleTitle: "Polar Heat Conservation vs. Savanna Satellite Dishes",
        principleSummary:
          "Just like foxes, wild canid ears scale up in scorching savannas and shrink round in the High Arctic.",
        variations: [
          { speciesId: "african-wild-dog", headline: "Enormous round heat-dumping radar dishes", whyEvolved: "Radiates excess body heat during midday chases and picks up pack calls across kilometers." },
          { speciesId: "arctic-wolf", headline: "Short rounded frost-proof ears", whyEvolved: "Compact shape prevents frostbite during five months of High Arctic winter darkness." },
          { speciesId: "maned-wolf", headline: "Tall oversized tallgrass sonar ears", whyEvolved: "Hears tiny rodents rustling invisibly beneath dense Brazilian savanna reeds." },
          { speciesId: "gray-wolf", headline: "Thick-furred upright boreal ears", whyEvolved: "Balances acoustic sensitivity with dense winter insulation." },
          { speciesId: "ethiopian-wolf", headline: "Sharp forward-aimed burrow ears", whyEvolved: "Detects underground mole-rats scratching just beneath alpine turf." },
          { speciesId: "dingo", headline: "Erect alert desert wedge ears", whyEvolved: "Stays constantly upright to track desert wind sounds and radiate Outback heat." },
        ],
      },
      {
        id: "coat",
        label: "Coat & Markings",
        x: 56,
        y: 44,
        principleTitle: "Ice Ghosts, Painted Patchwork & Erectile Manes",
        principleSummary:
          "Coat patterns range from solid Arctic white to one-of-a-kind tricolor camouflage and intimidation manes.",
        variations: [
          { speciesId: "african-wild-dog", headline: "Unique tricolor patchwork (no two match)", whyEvolved: "Breaks up body outlines in sunlit African acacia scrub and lets packmates recognize each other instantly." },
          { speciesId: "arctic-wolf", headline: "Pure white double blizzard armor", whyEvolved: "Dense wool undercoat sealed under long white guard hairs hides seamlessly on sea ice." },
          { speciesId: "maned-wolf", headline: "Erectile black shoulder mane on russet fur", whyEvolved: "Raises its dark neck mane upright to look huge when confronting rival wolves." },
          { speciesId: "ethiopian-wolf", headline: "Blazing ginger & white sky-island coat", whyEvolved: "Dense highland fur insulates against freezing Afro-alpine nights." },
          { speciesId: "gray-wolf", headline: "Grizzled timber-and-snow winter coat", whyEvolved: "Ranges from charcoal black to frosted grey to match northern spruce shadows." },
          { speciesId: "dingo", headline: "Short heat-reflecting sandy-ginger fur", whyEvolved: "Blends into red-gold Australian Outback sand and spinifex grass." },
        ],
      },
    ],
  },

  // ======================== CROCODILIANS ========================
  {
    familyId: "crocodilians",
    diagramType: "croc",
    subtitle: "Click parts of the crocodilian body to see how snout shape, skin armor, and salt glands evolved across oceans, swamps, and rivers.",
    parts: [
      {
        id: "snout",
        label: "Snout & Bite",
        x: 18,
        y: 44,
        principleTitle: "One Jaw Blueprint: Chopsticks vs. Bone-Crushing Vise",
        principleSummary:
          "Snout width tells you a crocodilian's entire menu, razor-thin for slippery fish, broad U-shaped for hard turtles, massive triangular for giant mammals.",
        variations: [
          { speciesId: "gharial", headline: "Ultra-thin 110-tooth hydrodynamic chopsticks", whyEvolved: "Slices sideways through rushing Himalayan rivers with near-zero water drag to snatch fast fish." },
          { speciesId: "saltwater-crocodile", headline: "3,700 PSI broadest marine bone-crusher", whyEvolved: "Strongest measured bite of any living animal, built to haul buffalo and sharks underwater." },
          { speciesId: "american-alligator", headline: "Wide rounded U-shaped turtle cracker", whyEvolved: "Rounded crushing jaws shatter hard-shelled Florida snapping turtles and garfish." },
          { speciesId: "nile-crocodile", headline: "Heavy triangular migration-ambush jaws", whyEvolved: "Locks onto 250 kg crossing wildebeest and performs the high-torque death roll." },
          { speciesId: "black-caiman", headline: "Broad heavy Amazon nocturnal skull", whyEvolved: "Matches the bite bulk needed to tackle giant capybara and adult anacondas." },
          { speciesId: "dwarf-caiman", headline: "Short steep upturned forest-stream snout", whyEvolved: "Compact crushing jaws built for armored freshwater crabs and snails." },
        ],
      },
      {
        id: "armor",
        label: "Armor & Hide",
        x: 48,
        y: 42,
        principleTitle: "Full-Body Knight Plate vs. Dark Thermal Scales",
        principleSummary:
          "Bony osteoderms buried under scales serve as both predator-proof armor and solar heat collectors.",
        variations: [
          { speciesId: "dwarf-caiman", headline: "Solid bony armor on BOTH back AND belly", whyEvolved: "Small 1.4 m size makes it vulnerable to jaguars, so it evolved full-wrap bony chainmail." },
          { speciesId: "black-caiman", headline: "Jet-black nocturnal thermal scales", whyEvolved: "Dark obsidian hide absorbs morning sun fast in shaded jungle lakes and vanishes at night." },
          { speciesId: "saltwater-crocodile", headline: "Streamlined hide with fewer neck scutes", whyEvolved: "Smoother flexible neck armor improves long-distance open-ocean swimming." },
          { speciesId: "american-alligator", headline: "Charcoal-black cypress swamp camo", whyEvolved: "Dark scales soak warmth during cool southeastern US winter days." },
          { speciesId: "nile-crocodile", headline: "Heavy olive-bronze battle scutes", whyEvolved: "Thick dorsal plates deflect territorial rival bites and thrashing hooves." },
          { speciesId: "gharial", headline: "Smooth low-drag river scales", whyEvolved: "Sleek hydrodynamic hide tuned to swift Ganges currents." },
        ],
      },
      {
        id: "salt-climate",
        label: "Glands & Survival",
        x: 32,
        y: 32,
        principleTitle: "Ocean Salt Pumps & Frozen-Pond Snorkels",
        principleSummary:
          "Internal physiology lets one species cross 900 km of open ocean while another freezes inside winter pond ice.",
        variations: [
          { speciesId: "saltwater-crocodile", headline: "Functional salt-excreting tongue glands", whyEvolved: "Pumps excess seawater salt straight out so it can ride open ocean currents between continents." },
          { speciesId: "american-alligator", headline: "Winter 'icing' nostril-snorkel survival", whyEvolved: "Slows heart rate to 2 beats/min and pokes just its snout through solid pond ice to breathe." },
          { speciesId: "gharial", headline: "Male resonant 'ghara' nasal sound bulb", whyEvolved: "Grows a hollow clay-pot knob on its snout tip to buzz and blow underwater courtship signals." },
          { speciesId: "nile-crocodile", headline: "Multi-month dry-season estivation fasting", whyEvolved: "Can survive an entire year between major migration feasts by dropping metabolic rate." },
          { speciesId: "black-caiman", headline: "Enlarged low-light night vision eyes", whyEvolved: "Dominates flooded blackwater Amazon forests after sunset." },
          { speciesId: "dwarf-caiman", headline: "Cool-water forest-stream metabolism", whyEvolved: "Tolerates cooler shaded rainforest creeks where giant caimans cannot warm up." },
        ],
      },
      {
        id: "tail",
        label: "Tail & Legs",
        x: 80,
        y: 52,
        principleTitle: "Propeller Engines & Land Mobility Trade-offs",
        principleSummary:
          "Muscular tails power explosive ambushes, while leg strength splits pure river swimmers from forest walkers.",
        variations: [
          { speciesId: "gharial", headline: "Giant rudder tail + nearly non-walking legs", whyEvolved: "So committed to swift rivers that adults cannot lift their bellies off sand, only belly-sliding ashore." },
          { speciesId: "dwarf-caiman", headline: "Sturdy terrestrial forest-walking legs", whyEvolved: "Frequently patrols land at night between rocky rainforest streams." },
          { speciesId: "saltwater-crocodile", headline: "3-meter ocean-surfing propeller tail", whyEvolved: "Launches its entire 750 kg body vertically out of water to snatch riverbank prey." },
          { speciesId: "nile-crocodile", headline: "Explosive lunge tail + high-walk legs", whyEvolved: "Capable of brief high-walk gallops between drying savanna pools." },
          { speciesId: "american-alligator", headline: "Wetland-excavating tail & claws", whyEvolved: "Sweeps out deep 'gator holes' that hold life-saving water through dry seasons." },
          { speciesId: "black-caiman", headline: "Deep-keeled silent blackwater rudder", whyEvolved: "Glides noiselessly through submerged Amazon trees." },
        ],
      },
    ],
  },

  // ======================== SHARKS ========================
  {
    familyId: "sharks",
    diagramType: "shark",
    subtitle: "Click parts of the shark blueprint to see how jaws, head shape, metabolism, and skin diverged across 400 million years.",
    parts: [
      {
        id: "head",
        label: "Head & Sensors",
        x: 18,
        y: 44,
        principleTitle: "Electromagnetic Radar, Hammer Foils & Deep-Sea Trowels",
        principleSummary:
          "Sharks detect electric fields of beating hearts, stretching their heads into T-bars, overhanging swords, or blunt shovels.",
        variations: [
          { speciesId: "great-hammerhead", headline: "T-bar cephalofoil with 360° vision & electro-array", whyEvolved: "Spreads electric sensors wide like a metal detector to locate buried stingrays under sand and turn on a dime." },
          { speciesId: "goblin-shark", headline: "Long trowel snout packed with abyssal sensors", whyEvolved: "Detects faint electric pulses of deep-sea fish in pitch-black 1,000 m Japanese canyons." },
          { speciesId: "whale-shark", headline: "Wide flat 1.5 m front-mounted vacuum head", whyEvolved: "Maximizes water intake volume while cruising through dense tropical plankton blooms." },
          { speciesId: "great-white-shark", headline: "Conical torpedo snout + roll-back protective eyes", whyEvolved: "Cuts water cleanly at 56 km/h while rolling eyeballs backward to avoid thrashing seal claws." },
          { speciesId: "tiger-shark", headline: "Broad squared-off reef-cruising shovel snout", whyEvolved: "Houses wide crushing jaws built for tackling thick sea turtle shells." },
          { speciesId: "greenland-shark", headline: "Blunt cold-trench snout & clouded eyes", whyEvolved: "Relies almost entirely on smell and pressure sensors in dark -1 °C Arctic depths." },
        ],
      },
      {
        id: "jaws",
        label: "Jaws & Teeth",
        x: 24,
        y: 62,
        principleTitle: "Slingshots, Can-Openers, Saws & Filter Pads",
        principleSummary:
          "Few structures in nature diversify as wildly as shark teeth, from 18 cm blades to microscopic plankton filters.",
        variations: [
          { speciesId: "goblin-shark", headline: "Spring-loaded slingshot jaw (3.1 m/s snap)", whyEvolved: "Elastic ligaments catapult needle-sharp jaws forward so it ambushes prey without wasting energy swimming." },
          { speciesId: "tiger-shark", headline: "Double-serrated 'can-opener' shell saws", whyEvolved: "Curved asymmetrical cockscomb teeth saw cleanly through solid sea turtle carapaces." },
          { speciesId: "whale-shark", headline: "20 spongy filter pads (teeth unused!)", whyEvolved: "Strains millions of tiny krill and fish eggs from thousands of liters of water per hour." },
          { speciesId: "great-white-shark", headline: "300 serrated triangular blubber blades", whyEvolved: "Conveyor-belt rows slice huge chunks out of seals and whales with minimal struggle." },
          { speciesId: "great-hammerhead", headline: "Serrated ray-grasping jaws", whyEvolved: "Pins venomous stingrays with its hammer first, then neatly shears off their wings." },
          { speciesId: "greenland-shark", headline: "Saw-like lower teeth that twist out meat plugs", whyEvolved: "Interlocking razor lower teeth rotate in a circular bite to carve chunks off carcasses and seals." },
        ],
      },
      {
        id: "body",
        label: "Metabolism & Skin",
        x: 52,
        y: 44,
        principleTitle: "Warm-Blooded Sprinters vs. 400-Year Antifreeze Sleepers",
        principleSummary:
          "Body temperature and skin thickness separate 56 km/h breachers from 400-year Arctic titans.",
        variations: [
          { speciesId: "greenland-shark", headline: "400-year lifespan & TMAO antifreeze flesh", whyEvolved: "Ultra-slow 1.2 km/h metabolism stretches life to 4 centuries while chemical antifreeze protects cells at -1 °C." },
          { speciesId: "great-white-shark", headline: "Warm-blooded muscle heat exchanger", whyEvolved: "Keeps swimming muscles up to 14 °C warmer than cold seas for explosive aerial breaches." },
          { speciesId: "whale-shark", headline: "10 cm starry hide, thickest skin on Earth", whyEvolved: "Massive rubbery skin shields against accidental impacts while starry spots camouflage in sunlit surface water." },
          { speciesId: "goblin-shark", headline: "Pinkish translucent skin (invisible in deep sea)", whyEvolved: "Red wavelengths vanish at 1,000 m, turning its pink body pitch-black invisible to deep prey." },
          { speciesId: "tiger-shark", headline: "Vertical tiger stripes on juvenile & adult flanks", whyEvolved: "Disrupts its outline against shimmering reef light while stalking turtles." },
          { speciesId: "great-hammerhead", headline: "Lean hydrofoil body for sharp banking", whyEvolved: "Swims slightly tilted on its side to cut drag by up to 10% during long migrations." },
        ],
      },
      {
        id: "fins",
        label: "Fins & Tail",
        x: 82,
        y: 48,
        principleTitle: "Crescent Jet Engines vs. Towering Sickles",
        principleSummary:
          "Tail symmetry and dorsal fin height immediately reveal a shark's swimming speed and turning style.",
        variations: [
          { speciesId: "great-white-shark", headline: "Symmetrical crescent high-speed tail", whyEvolved: "Tuna-like stiff lunate tail delivers relentless 11,000 km ocean cruising and instant breach thrust." },
          { speciesId: "great-hammerhead", headline: "Towering sickle dorsal fin", whyEvolved: "Works like a racing sailboat keel to stabilize hairpin turns chasing darting rays." },
          { speciesId: "greenland-shark", headline: "Small stubby low-energy fins", whyEvolved: "Built purely for slow silent energy conservation across dark polar trenches." },
          { speciesId: "goblin-shark", headline: "Long asymmetric ribbon-like tail", whyEvolved: "Drifts gently just above deep canyon floors waiting to fire its jaw." },
          { speciesId: "whale-shark", headline: "Giant slow-sweeping 3 m ocean rudder", whyEvolved: "Steady effortless sweeps propel 15 tons across entire tropical ocean basins." },
          { speciesId: "tiger-shark", headline: "Long sweeping reef-patrol upper tail lobe", whyEvolved: "Ideal for slow cruising punctuated by sudden bursts onto surface prey." },
        ],
      },
    ],
  },

  // ======================== EAGLES & RAPTORS ========================
  {
    familyId: "eagles",
    diagramType: "eagle",
    subtitle: "Click parts of the eagle anatomy to see how jungle canopies, frozen sea ice, and mountain cliffs shaped talons, wings, and beaks.",
    parts: [
      {
        id: "talons",
        label: "Talons & Feet",
        x: 52,
        y: 84,
        principleTitle: "Grizzly-Sized Canopy Vises vs. Velcro Fish Clamps",
        principleSummary:
          "Eagle feet are specialized weapons: thick bear-sized claws crush jungle monkeys, booted toes brace alpine cold, and spiky pads lock onto wet salmon.",
        variations: [
          { speciesId: "harpy-eagle", headline: "13 cm grizzly-sized talons (530+ PSI grip)", whyEvolved: "Crushes heavy tree-clinging sloths and howler monkeys instantly at 80 km/h." },
          { speciesId: "bald-eagle", headline: "Bare yellow toes lined with velcro fish spikes", whyEvolved: "Spicules under toes lock onto thrashing slippery Pacific salmon without slipping." },
          { speciesId: "golden-eagle", headline: "Feathered 'booted' alpine raptor legs", whyEvolved: "Dense leg feathers insulate against freezing mountain winds and protect against biting marmots and foxes." },
          { speciesId: "martial-eagle", headline: "Long powerful antelope-pinning talons", whyEvolved: "Long thick toes lock securely onto young impala and muscular monitor lizards." },
          { speciesId: "stellers-sea-eagle", headline: "Massive heavy ice-coast gripping feet", whyEvolved: "Hauls giant Pacific salmon and pollock straight off drifting Kamchatka sea ice." },
          { speciesId: "philippine-eagle", headline: "Long nimble canopy-branch talons", whyEvolved: "Plucks gliding flying lemurs and macaques cleanly off vertical Philippine rainforest trunks." },
        ],
      },
      {
        id: "beak",
        label: "Beak & Head",
        x: 24,
        y: 26,
        principleTitle: "Frozen-Fish Cleavers, Lion Manes & Acoustic Crests",
        principleSummary:
          "Head crests double as sound reflectors and intimidation displays, while beaks narrow or widen to match prey flesh.",
        variations: [
          { speciesId: "stellers-sea-eagle", headline: "Colossal marigold-yellow arched cleaver beak", whyEvolved: "Deepest heavy bill of any eagle, rips straight through frozen winter salmon and tough sea carcasses." },
          { speciesId: "philippine-eagle", headline: "Shaggy lion-mane crest & narrow blade bill", whyEvolved: "Tall compressed blue-grey bill slices cleanly through jungle mammals while shaggy crest frames piercing eyes." },
          { speciesId: "harpy-eagle", headline: "Owl-like facial disc + twin-peaked crest", whyEvolved: "Fanned face feathers funnel quiet rustles of hidden sloths straight to its ears." },
          { speciesId: "bald-eagle", headline: "High-contrast white adult territorial head", whyEvolved: "Signals maturity across wide coastal fjords and nesting lakes." },
          { speciesId: "golden-eagle", headline: "Shimmering golden-amber alpine nape", whyEvolved: "Sharp compact hooked bill built to tear mountain mammals cleanly." },
          { speciesId: "martial-eagle", headline: "5 km telescopic yellow-eyed vision", whyEvolved: "Massive forward eyes spot small lizards kilometers below across blazing African plains." },
        ],
      },
      {
        id: "wings",
        label: "Wings & Flight",
        x: 68,
        y: 44,
        principleTitle: "Dense Forest Agility vs. 2.5 m Thermal Gliders",
        principleSummary:
          "Forest eagles shorten their wings to weave between tree trunks; open-sky and coastal eagles stretch huge wingspans to soar effortlessly.",
        variations: [
          { speciesId: "harpy-eagle", headline: "Short stubby 2 m maneuverable jungle wings", whyEvolved: "Wide rounded wings let a massive 8.5 kg bird bank sharply around giant Amazon tree trunks." },
          { speciesId: "stellers-sea-eagle", headline: "Colossal 2.5 m pack-ice gale wings", whyEvolved: "Huge wing area supports the world's heaviest eagle across icy North Pacific headwinds." },
          { speciesId: "golden-eagle", headline: "300 km/h high-speed stoop wings", whyEvolved: "Tucks wings tight into a tear-drop dive rivaling peregrine falcons down mountain faces." },
          { speciesId: "martial-eagle", headline: "Long broad 150 km² patrol wings", whyEvolved: "Rides rising savanna thermals for hours with barely a single wingbeat." },
          { speciesId: "philippine-eagle", headline: "Broad silent island-canopy wings", whyEvolved: "Short powerful wingbeats launch it vertically from tree perch to tree perch." },
          { speciesId: "bald-eagle", headline: "Plank-like river-gliding wings", whyEvolved: "Hovers effortlessly over river rapids before dipping down for surface salmon." },
        ],
      },
      {
        id: "size",
        label: "Size & Nesting",
        x: 46,
        y: 52,
        principleTitle: "1-Ton Sky Eyries & Island Apex Gigantism",
        principleSummary:
          "Females outweigh males by up to 30% in eagles, while nesting strategies scale from 1-ton stick fortresses to towering jungle emergents.",
        variations: [
          { speciesId: "bald-eagle", headline: "1,000 kg multi-decade tree nests", whyEvolved: "Pairs return to the exact same nest for 30+ years, building the heaviest bird nests ever recorded." },
          { speciesId: "stellers-sea-eagle", headline: "8.8 kg, heaviest eagle alive today", whyEvolved: "Bergmann's Rule bulk conserves warmth on sub-Arctic Kamchatka coasts." },
          { speciesId: "philippine-eagle", headline: "102 cm, tallest living eagle", whyEvolved: "Evolved giant apex stature on mammal-predator-free Philippine islands." },
          { speciesId: "harpy-eagle", headline: "Heaviest forest raptor, nests 50 m up", whyEvolved: "Claims the tallest emergent kapok trees to scan miles of uninterrupted Amazon canopy." },
          { speciesId: "golden-eagle", headline: "Cliff-ledge alpine stronghold nests", whyEvolved: "Anchored on sheer mountain faces safe from bears and wolves." },
          { speciesId: "martial-eagle", headline: "Sprawling savanna territories (150 km²)", whyEvolved: "Raises just one chick every two years in towering baobabs and acacias." },
        ],
      },
    ],
  },

  // ======================== SNAKES ========================
  {
    familyId: "snakes",
    diagramType: "snake",
    subtitle: "Click parts of the snake anatomy to see how constriction muscle, venom chemistry, heat vision, and desert locomotion diverged.",
    parts: [
      {
        id: "weapons",
        label: "Fangs vs. Coils",
        x: 24,
        y: 26,
        principleTitle: "Two Rival Apex Weapons: Hydraulic Squeeze vs. Neurotoxin",
        principleSummary:
          "Snakes split into giant non-venomous constrictors that halt blood flow, or sleek venomous strikers armed with chemical lightning.",
        variations: [
          { speciesId: "inland-taipan", headline: "Most toxic land venom on Earth", whyEvolved: "Drops aggressive biting Australian desert rats instantly so prey cannot injure the snake inside tight clay cracks." },
          { speciesId: "green-anaconda", headline: "100 kg circulatory-arrest coil vise", whyEvolved: "Zero venom, wraps thick aquatic muscles around capybara and caiman to cut off heartbeat in seconds." },
          { speciesId: "king-cobra", headline: "High-volume neurotoxin built to kill snakes", whyEvolved: "Delivers enough rapid venom in one bite to drop a 3-meter python or even an adult elephant." },
          { speciesId: "black-mamba", headline: "Rapid-fire dendrotoxin fangs", whyEvolved: "Fast-acting savanna venom paralyzes agile rock hyraxes before they can scramble into boulders." },
          { speciesId: "reticulated-python", headline: "7-meter backward-curved grip teeth + coils", whyEvolved: "100 needle-curved teeth lock prey in place while 6+ meters of muscle finish the squeeze." },
          { speciesId: "sidewinder", headline: "Hinged folding desert-viper fangs", whyEvolved: "Injects fast hemotoxic venom into desert kangaroo rats and releases immediately to avoid kicks." },
        ],
      },
      {
        id: "head",
        label: "Head & Sensors",
        x: 34,
        y: 18,
        principleTitle: "Thermal Night-Vision, Top-Mounted Eyes & Sand Horns",
        principleSummary:
          "Snake heads morph into underwater periscopes, infrared cameras, warning hoods, and horned sand visors.",
        variations: [
          { speciesId: "green-anaconda", headline: "Crocodile-style top-mounted eyes & nostrils", whyEvolved: "Lets 100 kg of snake hide completely submerged in murky Amazon swamps with only eyes above water." },
          { speciesId: "reticulated-python", headline: "Infrared heat-sensing pits lining the lips", whyEvolved: "Sees glowing thermal silhouettes of warm-blooded pigs and monkeys in total jungle darkness." },
          { speciesId: "sidewinder", headline: "Pointed scaly 'horns' folding over the eyes", whyEvolved: "Act like built-in sunglasses and shields that fold down to protect eyes when burrowing in Mojave sand." },
          { speciesId: "king-cobra", headline: "Flaring rib-hood & 1.5 m eye-level stance", whyEvolved: "Spreads neck ribs wide and rears a third of its body vertical to intimidate tigers and mongooses." },
          { speciesId: "black-mamba", headline: "Ink-black mouth threat display", whyEvolved: "Gapes its pitch-black mouth interior wide on an angular coffin-shaped head as an unmistakable warning." },
          { speciesId: "inland-taipan", headline: "Glossy black heat-absorbing winter head", whyEvolved: "Dark head warms up rapidly first thing in chilly Outback desert mornings." },
        ],
      },
      {
        id: "locomotion",
        label: "Body & Movement",
        x: 62,
        y: 52,
        principleTitle: "Dune Sidewinding, 20 km/h Gliding & Ocean Swimming",
        principleSummary:
          "Without a single leg, snakes mastered loose sand, treetops, open straits, and high-speed savanna sprints.",
        variations: [
          { speciesId: "sidewinder", headline: "29 km/h low-contact dune sidewinding", whyEvolved: "Only two points of its body touch burning loose Mojave sand at once, preventing slippage and burns." },
          { speciesId: "black-mamba", headline: "20 km/h raised-head savanna glide", whyEvolved: "One of the fastest snakes on Earth, lifting the front third of its body cleanly over bushland grass." },
          { speciesId: "reticulated-python", headline: "Open-sea island swimmer (recolonized Krakatoa)", whyEvolved: "Lean muscular 7 m body swims miles between Indonesian islands and climbs jungle trees effortlessly." },
          { speciesId: "green-anaconda", headline: "Water-buoyed aquatic colossus", whyEvolved: "Clumsy on dry ground, yet glides with eerie weightless speed underwater." },
          { speciesId: "king-cobra", headline: "Agile 5 m forest floor & bamboo stalker", whyEvolved: "Long slender body tracks scent trails of other snakes through dense Asian undergrowth." },
          { speciesId: "inland-taipan", headline: "Deep-crevice clay-floodplain crawler", whyEvolved: "Slips deep into sun-baked cracks beneath arid Australian soil to escape 48 °C heat." },
        ],
      },
      {
        id: "scales",
        label: "Scales & Behavior",
        x: 52,
        y: 78,
        principleTitle: "Seasonal Color Shifts, Leaf Nests & Buzzing Rattles",
        principleSummary:
          "Skin color and parental behavior adapt to scorching seasons and fierce predators.",
        variations: [
          { speciesId: "king-cobra", headline: "Only snake on Earth that builds a nest", whyEvolved: "Scrapes dead bamboo leaves into a raised mound with its coils and guards its eggs for months." },
          { speciesId: "inland-taipan", headline: "Winter-dark to summer-gold seasonal skin shift", whyEvolved: "Switches to pale reflective gold in scorching summer and dark brown in cool winter to regulate heat." },
          { speciesId: "sidewinder", headline: "Acoustic keratin tail rattle", whyEvolved: "Warns large desert grazers and coyotes away without wasting precious venom." },
          { speciesId: "reticulated-python", headline: "Iridescent geometric diamond camouflage", whyEvolved: "Complex interlocking net pattern shatters its 7 m outline into dappled jungle leaf litter." },
          { speciesId: "green-anaconda", headline: "Olive swamp scales + live underwater birth", whyEvolved: "Gives birth directly to 20–40 live swimming young instead of laying flood-prone eggs." },
          { speciesId: "black-mamba", headline: "Gunmetal-olive bush camouflage", whyEvolved: "Matches shaded savanna branches and rocky termite mounds." },
        ],
      },
    ],
  },

  // ======================== ELEPHANTS ========================
  {
    familyId: "elephants",
    diagramType: "elephant",
    subtitle: "Click parts of the elephant blueprint to see how open African savannas vs. dense Congo and Borneo rainforests reshaped ears, tusks, and size.",
    parts: [
      {
        id: "ears",
        label: "Ears",
        x: 34,
        y: 34,
        principleTitle: "2-Meter Blood Radiators vs. Compact Forest Ears",
        principleSummary:
          "Because elephants cannot sweat, ear surface area maps directly onto local sun exposure and open-plain heat.",
        variations: [
          { speciesId: "african-bush-elephant", headline: "Giant 2-meter Africa-shaped cooling fans", whyEvolved: "Pumps blood through thin ear capillaries under open Kenyan sun, dropping blood temperature up to 5 °C per flap." },
          { speciesId: "asian-elephant", headline: "Much smaller straight-bottomed woodland ears", whyEvolved: "Shadier Indian and Southeast Asian forests require far less open-sky heat dumping." },
          { speciesId: "african-forest-elephant", headline: "Compact rounder oval jungle ears", whyEvolved: "Smaller rounded edges stay clear of dense thorny Congo Basin vines." },
          { speciesId: "borneo-elephant", headline: "Plump oversized ears for its miniature body", whyEvolved: "Helps shed humid equatorial Borneo rainforest heat." },
        ],
      },
      {
        id: "tusks",
        label: "Tusks & Skull",
        x: 18,
        y: 54,
        principleTitle: "Curved Tree-Uprooters vs. Downward Jungle Machetes",
        principleSummary:
          "Tusk curvature and skull domes diverge cleanly between savanna bulldozers and tight rainforest navigators.",
        variations: [
          { speciesId: "african-bush-elephant", headline: "Huge forward-curving tusks in BOTH sexes", whyEvolved: "Pries bark off baobabs, digs dry riverbeds for water, and bulldozes open savanna trees." },
          { speciesId: "african-forest-elephant", headline: "Straight downward-pointing pinkish ivory", whyEvolved: "Wide curved savanna tusks would snag fatally in dense Congo vines, straight downward blades slice cleanly through undergrowth." },
          { speciesId: "asian-elephant", headline: "Twin-domed forehead & mostly male-only tusks", whyEvolved: "High double-bumped skull distinguishes it instantly; females lack visible tusks entirely." },
          { speciesId: "borneo-elephant", headline: "Short straight tusks & rounded baby-face dome", whyEvolved: "Compact tusks fit narrow mountainous Borneo forest trails." },
        ],
      },
      {
        id: "trunk",
        label: "Trunk & Fingers",
        x: 14,
        y: 72,
        principleTitle: "40,000 Muscles: Twin Pinchers vs. Single Wrap-Tip",
        principleSummary:
          "African elephants pinch with two opposing trunk 'fingers'; Asian elephants coil with a single top finger.",
        variations: [
          { speciesId: "african-bush-elephant", headline: "Twin opposing trunk fingers (top & bottom)", whyEvolved: "Pinches tiny acacia seeds and thorny twigs cleanly like thumb and forefinger." },
          { speciesId: "asian-elephant", headline: "Single dorsal finger wrap-and-scoop tip", whyEvolved: "Curls effortlessly around bunches of bamboo and tall wet Indian grasses." },
          { speciesId: "african-forest-elephant", headline: "Two-finger fruit-plucking trunk", whyEvolved: "Sniffs out ripe fallen rainforest fruits from kilometers away and scoops mineral clay." },
          { speciesId: "borneo-elephant", headline: "Compact dexterous river-reed trunk", whyEvolved: "Pulls wild palms, ginger stems, and river grasses along Sabah riverbanks." },
        ],
      },
      {
        id: "size-feet",
        label: "Size, Feet & Tail",
        x: 64,
        y: 66,
        principleTitle: "6-Ton Seismic Listeners vs. Island Dwarfism",
        principleSummary:
          "Open plains build 6-ton titans while island forests shrink elephants in half, and all elephants 'hear' sub-audible rumbles through their feet.",
        variations: [
          { speciesId: "african-bush-elephant", headline: "6,000 kg earth-shaker with seismic foot pads", whyEvolved: "Fatty foot cushions detect low-frequency herd rumbles traveling through African soil from 10 km away." },
          { speciesId: "borneo-elephant", headline: "Smallest living elephant + ground-dragging tail", whyEvolved: "300,000 years of Borneo island isolation shrank its height to ~2.3 m while its tail sweeps insects off dense foliage." },
          { speciesId: "african-forest-elephant", headline: "2.4 m compact build & 5/4 nail count", whyEvolved: "Threads tight Congo forest paths while dispersing massive tree seeds across miles." },
          { speciesId: "asian-elephant", headline: "Arched convex back & padded forest feet", whyEvolved: "High-arched spine and soft silent foot pads climb steep misty Asian mountain slopes effortlessly." },
        ],
      },
    ],
  },

  // ======================== APES & PRIMATES ========================
  {
    familyId: "primates",
    diagramType: "primate",
    subtitle: "Click parts of the primate blueprint to see how misty volcanoes, snowy Japanese hot springs, Ethiopian cliffs, and jungle canopies reshaped apes and monkeys.",
    parts: [
      {
        id: "arms",
        label: "Arms & Hands",
        x: 72,
        y: 52,
        principleTitle: "2.2 m Treetop Hooks, 6× Pulling Power & Grass-Picking Thumbs",
        principleSummary:
          "Primate limbs reveal lifestyle instantly: colossal swinging arms in canopies, knuckle-walking strength on mountains, and human-like thumbs on cliffs.",
        variations: [
          { speciesId: "bornean-orangutan", headline: "2.2 m swinging arms & 4 grasping 'hands'", whyEvolved: "Arms span far wider than height so 90 kg of ape can travel miles through Borneo treetops without touching ground." },
          { speciesId: "eastern-gorilla", headline: "Massive knuckle-walking arms (~6× human strength)", whyEvolved: "Built for ground travel on steep Virunga volcano slopes and snapping thick bamboo and nettle stalks." },
          { speciesId: "chimpanzee", headline: "Fast-twitch tool-crafting hands", whyEvolved: "Hyper-dense fast-twitch fibers pack ~1.5–2× human pound-for-pound power while sharpening spears and hammering nuts." },
          { speciesId: "gelada", headline: "Most human-like thumb opposition of any monkey", whyEvolved: "Plucks individual blades of 4,000 m Ethiopian plateau grass at blistering speed all day." },
          { speciesId: "mandrill", headline: "Stocky forest-floor troop runner limbs", whyEvolved: "Strong shoulders propel 35 kg males across Central African jungle floors." },
          { speciesId: "japanese-macaque", headline: "Dexterous winter bark-peeling & food-washing hands", whyEvolved: "Peels frozen winter bark, washes sweet potatoes in the ocean, and rolls snowballs." },
        ],
      },
      {
        id: "head",
        label: "Face, Jaws & Crest",
        x: 48,
        y: 20,
        principleTitle: "Skull Crests, Structural-Blue Cheeks & Male Flanges",
        principleSummary:
          "Primate faces evolve into loud social billboards, flanges, rainbow ridges, bone crests, and bleeding-heart signals.",
        variations: [
          { speciesId: "mandrill", headline: "Crimson nose + structural-blue cheek ridges & 5 cm fangs", whyEvolved: "Light-scattering collagen turns cheeks electric blue to advertise dominance in 800-strong hordes while 5 cm fangs deter leopards." },
          { speciesId: "eastern-gorilla", headline: "Towering sagittal bone crest for crushing jaws", whyEvolved: "Anchors immense temporal muscles required to chew tough fibrous mountain stems all day." },
          { speciesId: "bornean-orangutan", headline: "Giant fleshy male cheek flanges & throat sac", whyEvolved: "Frames dominant faces and amplifies booming 'long calls' over a kilometer across jungle canopy." },
          { speciesId: "gelada", headline: "Expressive 'lip-flip' & crimson chest hourglass", whyEvolved: "Flips upper lip over its nose flashing gums to signal status; chest patch glows brighter red during breeding." },
          { speciesId: "japanese-macaque", headline: "Glowing rosy-red bare face in white snow", whyEvolved: "Subtle facial blushes communicate mood clearly inside tight snowbound troops." },
          { speciesId: "chimpanzee", headline: "Expressive brow & large territorial canines", whyEvolved: "Complex facial muscles coordinate cooperative hunts and troop politics." },
        ],
      },
      {
        id: "coat",
        label: "Coat & Climate",
        x: 46,
        y: 44,
        principleTitle: "Sub-Zero Snow Fleece vs. Volcanic Shag & Lion Manes",
        principleSummary:
          "Primates aren't just tropical, some grew winter coats thick enough to sleep in Japanese blizzards and 4,000 m mountain frost.",
        variations: [
          { speciesId: "japanese-macaque", headline: "Plush -15 °C winter snow fleece + hot springs", whyEvolved: "Northernmost wild non-human primate; dense grey winter fur plus cultural bathing in volcanic pools beats Japanese winters." },
          { speciesId: "eastern-gorilla", headline: "Thickest shaggy black mountain ape coat + silver saddle", whyEvolved: "Insulates against freezing rainy nights at 3,800 m on Rwandan volcanoes." },
          { speciesId: "gelada", headline: "Flowing golden-brown cliffside lion mane", whyEvolved: "Shields shoulders from biting 4,000 m Ethiopian highland winds while sleeping on sheer rock ledges." },
          { speciesId: "bornean-orangutan", headline: "Long rain-shedding burnt-orange shag", whyEvolved: "Long coarse hair sheds relentless equatorial rainforest downpours off shoulders and arms." },
          { speciesId: "mandrill", headline: "Olive jungle mantle & bright golden beard", whyEvolved: "Camouflages torso in shaded forest while highlighting facial displays." },
          { speciesId: "chimpanzee", headline: "Sleek versatile black woodland-savanna hair", whyEvolved: "Adapts cleanly across humid rainforests and hot wooded African savannas." },
        ],
      },
      {
        id: "social",
        label: "Brains & Lifestyle",
        x: 28,
        y: 34,
        principleTitle: "Leaf Umbrellas, Spear Hunting, Cliff Ledges & Snowballs",
        principleSummary:
          "Big primate brains solve local survival problems through learned culture passed down across generations.",
        variations: [
          { speciesId: "chimpanzee", headline: "Regional tool cultures & coordinated hunting", whyEvolved: "Different African troops teach distinct termite-fishing, stone-hammering, and spear-hunting traditions." },
          { speciesId: "bornean-orangutan", headline: "Nightly woven tree mattresses & rain umbrellas", whyEvolved: "Builds a fresh high-canopy bed every evening and holds giant leafy branches over its head in storms." },
          { speciesId: "japanese-macaque", headline: "Learned hot-spring bathing & food washing", whyEvolved: "Cultural innovations spread from one clever individual through entire Japanese monkey troops." },
          { speciesId: "gelada", headline: "Sheer cliff-face sleeping troops", whyEvolved: "Sleeps perched on vertical Ethiopian rock faces completely unreachable by leopards and hyenas." },
          { speciesId: "eastern-gorilla", headline: "Protective family silverback leadership", whyEvolved: "One dominant silverback defends a tight family troop of 10–30 individuals on mountain slopes." },
          { speciesId: "mandrill", headline: "Colossal 800-member rainforest super-hordes", whyEvolved: "Massive numbers overwhelm forest predators across Central African jungles." },
        ],
      },
    ],
  },
];
