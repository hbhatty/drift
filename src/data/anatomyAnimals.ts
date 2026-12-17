import type { FamilyAnatomySpec } from "../types";

export const ANIMAL_ANATOMY: FamilyAnatomySpec[] = [
  {
    familyId: "foxes",
    diagramType: "fox",
    subtitle: "Click a body part to see how desert heat, Arctic tundra, high plateaus, and islands reshaped the same fox.",
    parts: [
      {
        id: "ears",
        label: "Ears",
        x: 27,
        y: 22,
        principleTitle: "Allen's Rule: Ears Act as Thermostats & Radar",
        principleSummary:
          "Warm-climate foxes enlarge ear surface area to dump body heat and hear underground prey; cold-climate foxes shrink ears to prevent frostbite.",
        variations: [
          {
            speciesId: "fennec-fox",
            headline: "15 cm blood-vessel heat radiators",
            whyEvolved: "Pumps warm blood through thin desert ears to cool off without sweating away scarce Sahara water, while hearing buried beetles.",
          },
          {
            speciesId: "arctic-fox",
            headline: "Short, rounded, fur-packed ears",
            whyEvolved: "Minimizes exposed skin surface area so ear tips don't freeze in -50 °C Canadian and Norwegian tundra blizzards.",
          },
          {
            speciesId: "bat-eared-fox",
            headline: "Dark-rimmed acoustic radar dishes",
            whyEvolved: "Tuned specifically to detect faint chewing vibrations of subterranean harvester termites in East African savannas.",
          },
          {
            speciesId: "red-fox",
            headline: "Balanced triangular woodland ears",
            whyEvolved: "Rotates independently up to 150° to pinpoint rustling mice under UK and Japanese grass or snow.",
          },
          {
            speciesId: "tibetan-sand-fox",
            headline: "Compact low-profile triangular ears",
            whyEvolved: "Tucked against dense cheek ruffs to resist fierce 4,500 m Himalayan plateau crosswinds.",
          },
          {
            speciesId: "island-fox",
            headline: "Small proportioned island ears",
            whyEvolved: "Shrank alongside its whole body through island dwarfism in mild coastal California Channel Islands breezes.",
          },
        ],
      },
      {
        id: "face",
        label: "Face & Muzzle",
        x: 16,
        y: 38,
        principleTitle: "Skull Shape Follows Wind, Glare & Diet",
        principleSummary:
          "From narrow insect-snatching snouts to boxy wind-shielded cheeks, fox faces specialize around local prey and weather.",
        variations: [
          {
            speciesId: "tibetan-sand-fox",
            headline: "Iconic boxy 'square' head & slit eyes",
            whyEvolved: "Thick cheek fur and narrow eyes shield against blinding high-altitude glare, dust, and freezing plateau wind.",
          },
          {
            speciesId: "bat-eared-fox",
            headline: "46–50 tiny teeth + black eye mask",
            whyEvolved: "Evolved extra molars to crush thousands of termites fast, plus dark eye markings that cut savanna glare.",
          },
          {
            speciesId: "arctic-fox",
            headline: "Short stubby heat-saving muzzle",
            whyEvolved: "Shorter nasal passage reduces heat loss compared to longer temperate snouts.",
          },
          {
            speciesId: "red-fox",
            headline: "Long pointed omnivore snout",
            whyEvolved: "Reaches into burrows, crevices, and dense brush for rodents, fruit, and eggs.",
          },
          {
            speciesId: "fennec-fox",
            headline: "Delicate narrow nocturnal face",
            whyEvolved: "Large dark eyes maximize night vision for hunting after scorching desert sun sets.",
          },
          {
            speciesId: "island-fox",
            headline: "Compact gray-and-cinnamon mask",
            whyEvolved: "Shorter omnivorous jaws suited to island mice, beetles, and prickly pear fruit.",
          },
        ],
      },
      {
        id: "coat",
        label: "Coat & Fur",
        x: 52,
        y: 44,
        principleTitle: "Camouflage & Thermal Insulation",
        principleSummary:
          "Coat color matches local ground (sand, snow, autumn leaves, scree), while hair density tracks seasonal cold.",
        variations: [
          {
            speciesId: "arctic-fox",
            headline: "Two-season white-to-brown double coat",
            whyEvolved: "Warmest fur of any mammal; switches to snow white in winter and rock brown in summer for year-round camouflage.",
          },
          {
            speciesId: "fennec-fox",
            headline: "Pale sand-cream solar reflector",
            whyEvolved: "Reflects fierce desert sun by day while staying thick enough to trap warmth during chilly Sahara nights.",
          },
          {
            speciesId: "red-fox",
            headline: "Bright russet coat with white chest",
            whyEvolved: "Blends into dappled woodland bracken and fallen leaves across temperate Europe, Canada, and Japan.",
          },
          {
            speciesId: "tibetan-sand-fox",
            headline: "Two-tone rusty back & steel-grey flanks",
            whyEvolved: "Dense insulating layer matches alpine steppe grass and grey Himalayan rocks.",
          },
          {
            speciesId: "bat-eared-fox",
            headline: "Light silvery-grey grizzled fur",
            whyEvolved: "Thin breathable coat camouflages against dry acacia scrub and pale savanna dust.",
          },
          {
            speciesId: "island-fox",
            headline: "Salt-and-pepper grey with rusty neck",
            whyEvolved: "Blends seamlessly into coastal chaparral bark and rocky island cliffs.",
          },
        ],
      },
      {
        id: "paws-tail",
        label: "Paws & Tail",
        x: 80,
        y: 66,
        principleTitle: "Sand-Shoes, Snow-Blankets & Climbing Claws",
        principleSummary:
          "Paws adapt to hot dunes, frozen ice, or tree bark, while tails serve as winter blankets or agility rudders.",
        variations: [
          {
            speciesId: "fennec-fox",
            headline: "Fur-soled paws for 60 °C sand",
            whyEvolved: "Hairy paw pads act like natural sandals insulating against burning Sahara dunes and improving traction for digging burrows.",
          },
          {
            speciesId: "arctic-fox",
            headline: "Fur-wrapped paws & blizzard-blanket tail",
            whyEvolved: "Even its Latin name 'lagopus' means 'hare-foot' for its snowshoe paws; it wraps its thick tail over its nose while sleeping in blizzards.",
          },
          {
            speciesId: "island-fox",
            headline: "Semi-retractable tree-climbing claws",
            whyEvolved: "Retained its gray-fox ancestor's curved claws to scramble up island oak trunks for fruit and safety.",
          },
          {
            speciesId: "red-fox",
            headline: "Black agile legs & white-tipped brush",
            whyEvolved: "Acts as a mid-air counterbalance during high-arching mouse pounces and signals cubs in tall grass.",
          },
          {
            speciesId: "bat-eared-fox",
            headline: "Fast digging foreclaws & zig-zag tail",
            whyEvolved: "Rapidly excavates termite mounds and whips its bushy tail during high-speed dodges from jackals and eagles.",
          },
          {
            speciesId: "tibetan-sand-fox",
            headline: "Compact sturdy steppe paws",
            whyEvolved: "Built for rocky, frozen high-altitude turf while stalking plateau pikas.",
          },
        ],
      },
    ],
  },
  {
    familyId: "bears",
    diagramType: "bear",
    subtitle: "Click any body zone to see how bears mutated from 500 kg sea-ice swimmers to 48 kg tropical tree climbers.",
    parts: [
      {
        id: "body",
        label: "Body & Shoulders",
        x: 48,
        y: 34,
        principleTitle: "Bergmann's Rule & Mechanical Power",
        principleSummary:
          "Arctic bears maximize body mass to hold heat; mountain diggers build shoulder humps; tropical bears shrink to stay cool and climb trees.",
        variations: [
          {
            speciesId: "polar-bear",
            headline: "450 kg streamlined marine torpedo",
            whyEvolved: "Massive insulated body retains warmth in freezing Arctic seas while a long narrow neck cuts cleanly through water.",
          },
          {
            speciesId: "grizzly-bear",
            headline: "Towering muscular digging shoulder hump",
            whyEvolved: "Extra shoulder muscle mass powers its forelegs to flip boulders and excavate alpine roots and winter dens.",
          },
          {
            speciesId: "sun-bear",
            headline: "Compact 48 kg agile climber",
            whyEvolved: "Small tropical frame prevents overheating in Malaysian rainforests and supports climbing 40 m canopy trunks.",
          },
          {
            speciesId: "giant-panda",
            headline: "Energy-saving stocky bamboo frame",
            whyEvolved: "Low-calorie bamboo diet selected for a slow metabolism and sturdy seated posture.",
          },
          {
            speciesId: "spectacled-bear",
            headline: "Lean steep-slope Andean climber",
            whyEvolved: "Lighter agile build lets it scale vertical cloud-forest cliffs and build sleeping nests high in trees.",
          },
          {
            speciesId: "sloth-bear",
            headline: "Lanky shaggy grassland frame",
            whyEvolved: "Built to trek dry Indian forests raiding scattered termite mounds and carrying cubs on its back.",
          },
          {
            speciesId: "american-black-bear",
            headline: "Agile 135 kg woodland climber (no shoulder hump)",
            whyEvolved: "Staying lighter than grizzlies lets it sprint straight up pine trunks to dodge predators and raid canopy mast.",
          },
          {
            speciesId: "asiatic-black-bear",
            headline: "Muscular upper-body mountain climber",
            whyEvolved: "Powerful forequarters carry it high into Himalayan and Japanese oak trees to build leafy feeding platforms.",
          },
        ],
      },
      {
        id: "snout",
        label: "Snout & Jaws",
        x: 18,
        y: 42,
        principleTitle: "Extreme Dietary Toolkits",
        principleSummary:
          "Bear mouths morphed into bamboo crushers, termite vacuums, honey tongues, and seal-hunting jaws.",
        variations: [
          {
            speciesId: "giant-panda",
            headline: "Broad skull & flat bamboo-crushing molars",
            whyEvolved: "Massive cheek muscles attach to a wide rounded skull to snap and grind tough fibrous bamboo stalks all day.",
          },
          {
            speciesId: "sloth-bear",
            headline: "Missing front incisors & suction lips",
            whyEvolved: "Forms a natural straw gap to blow away dirt and vacuum termites out of rock-hard Indian mounds.",
          },
          {
            speciesId: "sun-bear",
            headline: "25 cm extendable honey tongue",
            whyEvolved: "Snakes deep inside hollow rainforest trunks to lap up stingless bees, larvae, and wild honey.",
          },
          {
            speciesId: "polar-bear",
            headline: "Long conical nose & shearing carnassials",
            whyEvolved: "Pure meat diet reshaped teeth sharper for tearing seal blubber and lengthened the nose to smell seals through 1 m of ice.",
          },
          {
            speciesId: "grizzly-bear",
            headline: "Concave 'dish' face & versatile jaws",
            whyEvolved: "Omnivorous powerhouse built for salmon, berries, roots, and elk.",
          },
          {
            speciesId: "spectacled-bear",
            headline: "Short powerful bromeliad-chewing face",
            whyEvolved: "Last living short-faced bear; strong jaws strip tough Andean palm hearts and cacti.",
          },
          {
            speciesId: "american-black-bear",
            headline: "Straight Roman-nose generalist muzzle",
            whyEvolved: "Flexible lips pluck tiny wild blueberries delicately while strong jaws crack acorns and rotten logs for grubs.",
          },
          {
            speciesId: "asiatic-black-bear",
            headline: "Big satellite ears & nut-crushing jaws",
            whyEvolved: "Large rounded ears detect threats in dense mountain forests while broad molars crush oak acorns and beechnuts.",
          },
        ],
      },
      {
        id: "coat",
        label: "Fur & Markings",
        x: 68,
        y: 42,
        principleTitle: "Translucent Insulation vs. Sleek Heat-Shedding",
        principleSummary:
          "Fur thickness and high-contrast chest/face markings respond directly to solar heat, forest shade, and predator deterrence.",
        variations: [
          {
            speciesId: "polar-bear",
            headline: "Hollow clear hairs over jet-black skin",
            whyEvolved: "Hollow hair scatters light into white snow camouflage while trapping warm air above heat-absorbing black skin.",
          },
          {
            speciesId: "sun-bear",
            headline: "Short sleek coat + golden chest crescent",
            whyEvolved: "Ultra-short fur prevents heatstroke in humid Borneo jungles; loose skin lets it spin inside its hide if grabbed by a tiger.",
          },
          {
            speciesId: "giant-panda",
            headline: "High-contrast black-and-white patches",
            whyEvolved: "White blends into snowy Sichuan slopes while black disappears into deep mountain bamboo shadow.",
          },
          {
            speciesId: "spectacled-bear",
            headline: "Unique cream 'eyeglasses' face rings",
            whyEvolved: "Individual markings aid recognition in misty Andean cloud forests beneath thick rain-shedding shag.",
          },
          {
            speciesId: "sloth-bear",
            headline: "Wild dusty mane + white chest V",
            whyEvolved: "Shaggy neck ruff protects against tiger bites and insect stings; bright chest chevron makes it look bigger when rearing up.",
          },
          {
            speciesId: "grizzly-bear",
            headline: "Silver-frosted ('grizzled') alpine coat",
            whyEvolved: "Dense underfur insulates through Canadian winters while pale tips blend into rocky mountain slopes.",
          },
          {
            speciesId: "american-black-bear",
            headline: "Jet-black, cinnamon, or rare white Spirit Bear coat",
            whyEvolved: "Coat color matches local shade: black in dense eastern woods, lighter cinnamon in open western sun, and white on misty BC salmon rivers.",
          },
          {
            speciesId: "asiatic-black-bear",
            headline: "Bright white 'moon' chest crescent + fluffy neck ruff",
            whyEvolved: "The stark chest V breaks up its silhouette when standing upright and thick neck fur cushions bites from rival bears and tigers.",
          },
        ],
      },
      {
        id: "paws",
        label: "Claws & Paws",
        x: 34,
        y: 78,
        principleTitle: "Paddles, Sickles, Shovels & Fake Thumbs",
        principleSummary:
          "Each bear modified its forepaws into specialized gear for swimming ice, ripping logs, gripping bamboo, or climbing canopies.",
        variations: [
          {
            speciesId: "giant-panda",
            headline: "Elongated wrist 'pseudo-thumb'",
            whyEvolved: "An enlarged radial sesamoid bone works like an opposable thumb to strip and hold slippery bamboo stems.",
          },
          {
            speciesId: "polar-bear",
            headline: "30 cm webbed traction snowshoes",
            whyEvolved: "Partially webbed toes paddle across open Arctic ocean; tiny papillae bumps on paw pads grip slick sea ice.",
          },
          {
            speciesId: "sun-bear",
            headline: "Huge curved sickle-shaped climbing claws",
            whyEvolved: "Hooks securely into slick tropical tree bark and rips open rotting hardwood beehives.",
          },
          {
            speciesId: "grizzly-bear",
            headline: "10 cm straight excavation claws",
            whyEvolved: "Too straight for climbing mature trees, but ideal like pickaxes for digging ground squirrels and tubers.",
          },
          {
            speciesId: "sloth-bear",
            headline: "Long curved termite-mound wreckers",
            whyEvolved: "Shatters sun-baked clay termite castles that feel nearly as hard as concrete.",
          },
          {
            speciesId: "spectacled-bear",
            headline: "Flexible tree-gripping Andean paws",
            whyEvolved: "Clambers effortlessly up moss-slick cloud-forest trunks to weave treetop nests.",
          },
          {
            speciesId: "american-black-bear",
            headline: "Short tightly curved tree-sprinting claws",
            whyEvolved: "Acts like built-in climbing hooks so cubs and adults can scramble straight up vertical pine bark in seconds.",
          },
          {
            speciesId: "asiatic-black-bear",
            headline: "Strong hooked canopy-foraging claws",
            whyEvolved: "Grips steep monsoon-forest oak branches and tears open mountain logs for grubs and wild hives.",
          },
        ],
      },
    ],
  },
  {
    familyId: "cats",
    diagramType: "cat",
    subtitle: "Click parts of the wild feline blueprint to see how jungle, savanna, snowy cliffs, and boreal forest diverged.",
    parts: [
      {
        id: "coat",
        label: "Coat Pattern",
        x: 52,
        y: 42,
        principleTitle: "Prey Vision & Light-Shadow Camouflage",
        principleSummary:
          "Spots break outlines in dappled trees, vertical stripes vanish in tall grass, and plain tan blends into open plains.",
        variations: [
          {
            speciesId: "bengal-tiger",
            headline: "Vertical black stripes on burnt orange",
            whyEvolved: "Deer have dichromatic vision and see orange as dull green, so vertical stripes melt straight into Indian monsoon reeds.",
          },
          {
            speciesId: "african-lion",
            headline: "Plain sandy-tawny savanna coat",
            whyEvolved: "On open sunlit Kenyan plains with no dappled tree shadows, uniform grass-gold hides better than spots.",
          },
          {
            speciesId: "jaguar",
            headline: "Bold rosettes with central dots",
            whyEvolved: "Dense ring-and-dot camouflage mimics shifting sunlight filtering onto Amazon riverbanks.",
          },
          {
            speciesId: "snow-leopard",
            headline: "Smoky silver-grey open rosettes",
            whyEvolved: "Thick pale-ash fur blends seamlessly into rocky Himalayan scree and patches of alpine snow.",
          },
          {
            speciesId: "clouded-leopard",
            headline: "Large dark-edged 'cloud' blotches",
            whyEvolved: "Irregular marbled patches vanish against mossy high-canopy branches in Thai rainforests.",
          },
          {
            speciesId: "eurasian-lynx",
            headline: "Subtle spotted silver-tawny winter fur",
            whyEvolved: "Thick pale winter coat fades into snowy Finnish pine forests.",
          },
        ],
      },
      {
        id: "tail",
        label: "Tail & Balance",
        x: 85,
        y: 46,
        principleTitle: "Rudder, Scarf, or Vanished Bobtail",
        principleSummary:
          "Cliff jumpers and canopy climbers grew oversized counterweights, while cold-forest stalkers cropped theirs short.",
        variations: [
          {
            speciesId: "snow-leopard",
            headline: "1-meter thick counterweight & face scarf",
            whyEvolved: "Steers 15-meter leaps across Nepal ravines and wraps around its nose to warm freezing mountain air.",
          },
          {
            speciesId: "eurasian-lynx",
            headline: "Stubby black-tipped bobtail",
            whyEvolved: "Shortened to prevent frostbite and heat loss in sub-zero Nordic winters, it ambushes from ground snow, not cliffs.",
          },
          {
            speciesId: "clouded-leopard",
            headline: "Extra-long treetop tightrope pole",
            whyEvolved: "Nearly matches body length so it can sprint across thin jungle limbs and hang upside down.",
          },
          {
            speciesId: "african-lion",
            headline: "Long tufted signaling tail",
            whyEvolved: "Dark terminal tuft helps pride members track each other through tall grass during coordinated hunts.",
          },
          {
            speciesId: "jaguar",
            headline: "Shorter sturdy swimming tail",
            whyEvolved: "Compact water-ready build trades long arboreal balance for stocky riverbank power.",
          },
          {
            speciesId: "bengal-tiger",
            headline: "Heavy banded steering rudder",
            whyEvolved: "Stabilizes sharp turns when accelerating a 215 kg frame after sprinting chital deer.",
          },
        ],
      },
      {
        id: "head",
        label: "Head, Ears & Jaws",
        x: 20,
        y: 30,
        principleTitle: "Bite Specialization & Acoustic Antennas",
        principleSummary:
          "Skulls adapt for caiman armor, high-altitude breathing, sound funneling, or pride dominance.",
        variations: [
          {
            speciesId: "jaguar",
            headline: "Broadest skull & armor-piercing bite",
            whyEvolved: "Strongest relative bite force of any big cat, evolved to crush caiman skulls and river turtle shells.",
          },
          {
            speciesId: "eurasian-lynx",
            headline: "Black ear-tuft sound antennas",
            whyEvolved: "Pencil tufts work like acoustic whiskers funneling faint hare movements through quiet snowy pines.",
          },
          {
            speciesId: "clouded-leopard",
            headline: "Longest canines relative to skull size",
            whyEvolved: "Mini saber-tooth canines deliver an instant grip on agile treetop monkeys.",
          },
          {
            speciesId: "african-lion",
            headline: "Flowing protective male mane",
            whyEvolved: "Shields the throat during rival territory fights and advertises genetic fitness across open plains.",
          },
          {
            speciesId: "snow-leopard",
            headline: "Enlarged nasal cavities & high forehead",
            whyEvolved: "Warms and humidifies thin, icy oxygen-poor air at 4,500+ meters before it hits the lungs.",
          },
          {
            speciesId: "bengal-tiger",
            headline: "White 'eye-spot' flashes on ear backs",
            whyEvolved: "Helps cubs follow their mother through dark jungle undergrowth and signals aggression when ears flatten.",
          },
        ],
      },
      {
        id: "paws",
        label: "Paws & Build",
        x: 42,
        y: 76,
        principleTitle: "Snowshoes, Rotating Ankles & River Swimmers",
        principleSummary:
          "Legs and ankles adapt to deep snowdrifts, vertical trunks, or flooded wetlands.",
        variations: [
          {
            speciesId: "clouded-leopard",
            headline: "Rotating ankles for headfirst tree descents",
            whyEvolved: "Hind ankles twist backward like a squirrel's so it can run straight down vertical trunks headfirst.",
          },
          {
            speciesId: "eurasian-lynx",
            headline: "Stilt hind legs & huge snowshoe paws",
            whyEvolved: "Spreads weight over deep boreal snowdrifts where deer sink up to their chests.",
          },
          {
            speciesId: "snow-leopard",
            headline: "Fur-cushioned rock-gripping snowshoes",
            whyEvolved: "Insulates against frozen granite ledges while cushioning huge vertical drops.",
          },
          {
            speciesId: "jaguar",
            headline: "Short stocky amphibious muscles",
            whyEvolved: "Built to haul heavy capybara and caiman straight out of Pantanal rivers and up steep muddy banks.",
          },
          {
            speciesId: "bengal-tiger",
            headline: "Webbed toes & massive forelimbs",
            whyEvolved: "Strong swimmer across Sundarbans mangrove channels with crushing paw strikes.",
          },
          {
            speciesId: "african-lion",
            headline: "Endurance-built savanna sprinter legs",
            whyEvolved: "Balances burst speed with heavy grappling strength to bring down 700 kg Cape buffalo as a team.",
          },
        ],
      },
    ],
  },
  {
    familyId: "owls",
    diagramType: "owl",
    subtitle: "Click parts of the owl anatomy to see how owls mastered Arctic tundra, European cliffs, Japanese salmon rivers, and Argentine burrows.",
    parts: [
      {
        id: "face",
        label: "Facial Disc & Eyes",
        x: 50,
        y: 26,
        principleTitle: "Acoustic Satellite Dishes & Light Tuning",
        principleSummary:
          "Facial feathers funnel sound to asymmetric ears, while eye color often reflects whether the owl hunts at noon, dusk, or midnight.",
        variations: [
          {
            speciesId: "barn-owl",
            headline: "Heart-shaped acoustic dish + coal-black eyes",
            whyEvolved: "Stiff facial ruff focuses faint mouse squeaks so accurately it can strike prey in 100% pitch darkness.",
          },
          {
            speciesId: "snowy-owl",
            headline: "Bright yellow eyes for 24-hour Arctic sun",
            whyEvolved: "Arctic summer never gets dark, so it evolved keen daytime vision instead of purely nocturnal dark eyes.",
          },
          {
            speciesId: "eurasian-eagle-owl",
            headline: "Blazing fiery-orange dusk eyes",
            whyEvolved: "Large forward-facing orange irises excel in dim twilight forest valleys across Europe.",
          },
          {
            speciesId: "spectacled-owl",
            headline: "Crisp white V-brows over dark chocolate hood",
            whyEvolved: "High-contrast facial 'spectacles' disrupt its outline in deep Central & South American canopy shadow.",
          },
          {
            speciesId: "burrowing-owl",
            headline: "Expressive white brows over bright yellow eyes",
            whyEvolved: "Active in bright open prairie daylight watching the sky for hawks while standing outside burrows.",
          },
          {
            speciesId: "blakistons-fish-owl",
            headline: "Broad yellow-eyed river scanner",
            whyEvolved: "Scans dark rushing Hokkaido streams at night for flashing salmon fins.",
          },
        ],
      },
      {
        id: "tufts",
        label: "Head & Ear Tufts",
        x: 42,
        y: 13,
        principleTitle: "Bark Camouflage vs. Wind Streamlining",
        principleSummary:
          "Ear tufts aren't ears at all, they are feather disguises that mimic broken tree stubs or disappear entirely in open habitats.",
        variations: [
          {
            speciesId: "eurasian-eagle-owl",
            headline: "Dramatic sweeping black ear tufts",
            whyEvolved: "Breaks up its giant silhouette against craggy pine branches and rocky cliff ledges.",
          },
          {
            speciesId: "snowy-owl",
            headline: "Smooth tuftless snow-mound head",
            whyEvolved: "No trees exist on the Arctic tundra, a round white dome mimics a lump of snow and cuts icy wind drag.",
          },
          {
            speciesId: "blakistons-fish-owl",
            headline: "Wide shaggy horizontal ear tufts",
            whyEvolved: "Mimics gnarled old-growth riverbank branches along icy Japanese streams.",
          },
          {
            speciesId: "barn-owl",
            headline: "Sleek rounded barn-rafter crown",
            whyEvolved: "Maximizes the smooth parabolic heart-disc acoustic receiver.",
          },
          {
            speciesId: "burrowing-owl",
            headline: "Compact flat prairie head",
            whyEvolved: "Slides cleanly into narrow underground mammal tunnels without snagging.",
          },
          {
            speciesId: "spectacled-owl",
            headline: "Smooth rounded jungle hood",
            whyEvolved: "Rests tucked tight against dark rainforest trunks where bold color contrast does the hiding.",
          },
        ],
      },
      {
        id: "plumage",
        label: "Plumage & Wings",
        x: 68,
        y: 52,
        principleTitle: "Silent Flight vs. Water-Shedding Bulk",
        principleSummary:
          "Most owls comb their wing edges for total silence, while river-wading fish owls trade silence for waterproof durability.",
        variations: [
          {
            speciesId: "blakistons-fish-owl",
            headline: "Traded silent fringe for wet-river bulk",
            whyEvolved: "Salmon underwater can't hear wingbeats anyway, so it evolved sturdier water-shedding feathers for wading Hokkaido rivers.",
          },
          {
            speciesId: "snowy-owl",
            headline: "Dense snowy-white thermal down",
            whyEvolved: "Thick insulating coat camouflages on Arctic ice and snowfields.",
          },
          {
            speciesId: "barn-owl",
            headline: "Velvety comb-edged silent wings",
            whyEvolved: "Fringed primaries shred air turbulence so it glides silently two meters above European meadows.",
          },
          {
            speciesId: "eurasian-eagle-owl",
            headline: "1.8 m mottled bark-brown wingspan",
            whyEvolved: "Generates raw lift to haul hares and foxes back to cliffside nests.",
          },
          {
            speciesId: "spectacled-owl",
            headline: "Dark back + warm buff underside",
            whyEvolved: "Matches shaded Amazon branches; chicks hatch snow-white with black masks to blend into pale canopy lichen.",
          },
          {
            speciesId: "burrowing-owl",
            headline: "Dust-speckled compact grassland wings",
            whyEvolved: "Blends into dry Argentine pampas soil and dried grass clumps.",
          },
        ],
      },
      {
        id: "talons",
        label: "Legs & Talons",
        x: 50,
        y: 84,
        principleTitle: "Snow Boots, Fish Spikes & Running Stilts",
        principleSummary:
          "Owl legs visually scream their habitat: furred boots for snow, bare stilts for sprinting dirt, and spiky clamps for wet fish.",
        variations: [
          {
            speciesId: "burrowing-owl",
            headline: "Long bare stilt-like sprinting legs",
            whyEvolved: "Chases dung beetles on foot across treeless grasslands and peers tall above prairie grass.",
          },
          {
            speciesId: "snowy-owl",
            headline: "Heavily feathered 'snow-boot' toes",
            whyEvolved: "Thick white feathers wrap all the way over the toes like winter mittens against sub-zero permafrost.",
          },
          {
            speciesId: "blakistons-fish-owl",
            headline: "Bare spiky-scaled fish-gripping toes",
            whyEvolved: "Rough spicules underneath bare toes lock onto thrashing wet salmon without soaking leg feathers.",
          },
          {
            speciesId: "eurasian-eagle-owl",
            headline: "Crushing feathered raptor talons",
            whyEvolved: "Delivers enough grip pressure to subdue foxes and hedgehogs instantly.",
          },
          {
            speciesId: "barn-owl",
            headline: "Long slender grass-reaching legs",
            whyEvolved: "Plunges deep through tall meadow grass to snatch voles by sound alone.",
          },
          {
            speciesId: "spectacled-owl",
            headline: "Agile branch-clamping jungle feet",
            whyEvolved: "Plucks tree frogs and nocturnal insects straight off rainforest leaves.",
          },
        ],
      },
    ],
  },
  {
    familyId: "deer",
    diagramType: "deer",
    subtitle: "Click parts of the deer silhouette to see how forests, tundra, wetlands, and bamboo thickets sculpted antlers and size.",
    parts: [
      {
        id: "antlers",
        label: "Antlers",
        x: 24,
        y: 16,
        principleTitle: "Open Wetlands vs. Tangled Bamboo",
        principleSummary:
          "Open habitats reward giant branching display racks; dense undergrowth forces antlers down to tiny unbranched spikes.",
        variations: [
          {
            speciesId: "moose",
            headline: "2-meter flat shovel-like palmate racks",
            whyEvolved: "Giant flat paddles even act like acoustic dishes boosting hearing while dominating boreal rut battles.",
          },
          {
            speciesId: "reindeer",
            headline: "BOTH males & females grow antlers",
            whyEvolved: "Pregnant females keep antlers all winter to defend scarce snow-dug lichen craters from antlerless males.",
          },
          {
            speciesId: "southern-pudu",
            headline: "Tiny 10 cm unbranched spikes",
            whyEvolved: "Wide racks would tangle fatally inside dense Chilean Valdivian bamboo tunnels.",
          },
          {
            speciesId: "red-deer",
            headline: "16+ point 'royal crown' branching rack",
            whyEvolved: "Multi-tined branching crowns lock safely in open Scottish Highland rut duels.",
          },
          {
            speciesId: "chital",
            headline: "Graceful 3-tined lyre-curved antlers",
            whyEvolved: "Swept-back curves slip cleanly through Indian sal woodland brush.",
          },
          {
            speciesId: "sika-deer",
            headline: "Compact upright 4-point antlers",
            whyEvolved: "Sized cleanly for agile movement in Japanese cedar and bamboo hills.",
          },
        ],
      },
      {
        id: "coat",
        label: "Coat & Spots",
        x: 56,
        y: 44,
        principleTitle: "Sun-Dappled Spots vs. Winter Shag",
        principleSummary:
          "Warm dappled forests preserve white spots into adulthood; northern winters demand thick hollow-haired insulation.",
        variations: [
          {
            speciesId: "chital",
            headline: "Luminous white spots kept year-round",
            whyEvolved: "Constant dappled sunlight in Indian jungles keeps spots camouflaging adults from tigers 12 months a year.",
          },
          {
            speciesId: "sika-deer",
            headline: "Summer spots + flashing white rump heart",
            whyEvolved: "Dappled summer fur hides in Japan's leafy woods; dark grey winter coat blends into leafless slopes.",
          },
          {
            speciesId: "reindeer",
            headline: "Hollow air-trapping buoyant winter hairs",
            whyEvolved: "Traps heat in Arctic storms and acts like a built-in life jacket when swimming icy Norwegian rivers.",
          },
          {
            speciesId: "moose",
            headline: "Dark heat-absorbing hollow coat",
            whyEvolved: "Dark brown fur absorbs weak northern winter sun, so insulating moose actually overheat above 15 °C!",
          },
          {
            speciesId: "red-deer",
            headline: "Rust-red summer coat & thick rut mane",
            whyEvolved: "Shaggy autumn neck mane cushions antler jabs during Highland battles.",
          },
          {
            speciesId: "southern-pudu",
            headline: "Dense rain-shedding chestnut fur",
            whyEvolved: "Protects against chilly, relentless rainfall in southern Chile's temperate rainforest.",
          },
        ],
      },
      {
        id: "legs",
        label: "Stature & Legs",
        x: 42,
        y: 78,
        principleTitle: "From 2-Meter Stilts to 38 cm Undergrowth Runners",
        principleSummary:
          "Leg length tracks snow depth, water wading, or squeezing under thick forest canopies.",
        variations: [
          {
            speciesId: "moose",
            headline: "195 cm shoulder height on pale stilts",
            whyEvolved: "Wades effortlessly through deep Canadian muskeg bogs and chest-deep snowdrifts.",
          },
          {
            speciesId: "southern-pudu",
            headline: "38 cm knee-high hunched frame",
            whyEvolved: "World's smallest deer, sprints in sharp zig-zags right underneath tangled Chilean ferns and bamboo.",
          },
          {
            speciesId: "reindeer",
            headline: "Clicking-tendon marathon legs",
            whyEvolved: "Ankle tendons audibly click every step so migrating herds stay together in blinding Arctic whiteouts.",
          },
          {
            speciesId: "red-deer",
            headline: "Powerful upland hill-climbing legs",
            whyEvolved: "Built for steep Scottish heather moors and leaping tall woodland obstacles.",
          },
          {
            speciesId: "chital",
            headline: "Slender sprint-ready legs",
            whyEvolved: "Explosive acceleration to escape ambush charges from Bengal tigers.",
          },
          {
            speciesId: "sika-deer",
            headline: "Agile mountain-slope build",
            whyEvolved: "Nimble footing across steep Japanese hillsides.",
          },
        ],
      },
      {
        id: "snout",
        label: "Snout & Hooves",
        x: 16,
        y: 38,
        principleTitle: "Underwater Snorkels & Seasonal Ice Cleats",
        principleSummary:
          "Noses and hooves fine-tune for aquatic weeds, frozen snow crusts, or bamboo shoots.",
        variations: [
          {
            speciesId: "moose",
            headline: "Flexible drooping wetland nose",
            whyEvolved: "Seals nostrils shut to dive 5 m underwater for pondweeds and grabs high willow twigs.",
          },
          {
            speciesId: "reindeer",
            headline: "Fur-lined nose + summer-to-winter morphing hooves",
            whyEvolved: "Spongy summer pads grip soft bog; in winter pads shrink to expose sharp rim cleats that slice ice and dig lichen.",
          },
          {
            speciesId: "southern-pudu",
            headline: "Compact pointed browse muzzle",
            whyEvolved: "Plucks tender bamboo tips, fallen berries, and low rainforest buds.",
          },
          {
            speciesId: "chital",
            headline: "Selective forest-edge grazer muzzle",
            whyEvolved: "Feeds cleanly on tender shoots and fruit dropped by overhead langur monkeys.",
          },
          {
            speciesId: "sika-deer",
            headline: "Whistling vocal anatomy & neat muzzle",
            whyEvolved: "High-pitched whistles cut clearly through dense cedar forests.",
          },
          {
            speciesId: "red-deer",
            headline: "Deep roaring larynx for open valleys",
            whyEvolved: "Low echoing bellows carry across misty Scottish glens during autumn rut.",
          },
        ],
      },
    ],
  },
  {
    familyId: "penguins",
    diagramType: "penguin",
    subtitle: "Click parts of the penguin body to see how cold ocean currents let penguins evolve from Antarctica all the way to the Equator.",
    parts: [
      {
        id: "stature",
        label: "Size & Stature",
        x: 50,
        y: 52,
        principleTitle: "Textbook Bergmann's Rule Across Latitude",
        principleSummary:
          "Penguins shrink smoothly from 115 cm (32 kg) at the South Pole to 49 cm (2.3 kg) at the Equator and 33 cm (1.1 kg) on Australian coasts.",
        variations: [
          {
            speciesId: "emperor-penguin",
            headline: "115 cm, 32 kg polar heavyweight",
            whyEvolved: "Large volume-to-surface ratio traps core body heat through -60 °C Antarctic winter blizzards.",
          },
          {
            speciesId: "african-penguin",
            headline: "64 cm, 3.1 kg Cape swimmer",
            whyEvolved: "Medium warm-coast frame sheds excess heat easily on sunny South African beaches.",
          },
          {
            speciesId: "galapagos-penguin",
            headline: "49 cm, 2.3 kg equatorial mini-penguin",
            whyEvolved: "Small low-mass body radiates equatorial heat fast while diving cold Humboldt Current upwellings.",
          },
          {
            speciesId: "little-penguin",
            headline: "33 cm, 1.1 kg world's smallest penguin",
            whyEvolved: "Compact size fits inside shallow coastal sand burrows and chases tiny schooling anchovies.",
          },
        ],
      },
      {
        id: "head",
        label: "Head & Cooling Patches",
        x: 50,
        y: 18,
        principleTitle: "Built-In Facial Air Conditioners",
        principleSummary:
          "Antarctic penguins stay fully feathered for insulation; tropical and African penguins bared pink blood-flushed skin patches to dump heat.",
        variations: [
          {
            speciesId: "african-penguin",
            headline: "Pink blood-flushed cooling glands over eyes",
            whyEvolved: "When hot on sunny Cape sand, blood surges into these bare pink patches so ocean breezes cool it directly.",
          },
          {
            speciesId: "galapagos-penguin",
            headline: "Bare pink face patches + dog-like panting",
            whyEvolved: "Radiates equatorial heat from featherless bill-base skin and flippers stretched out in the shade.",
          },
          {
            speciesId: "emperor-penguin",
            headline: "Fully feathered golden-ear insulation",
            whyEvolved: "Zero bare facial skin, every millimeter is sealed under 4 overlapping windproof feather layers.",
          },
          {
            speciesId: "little-penguin",
            headline: "Nocturnal sleek indigo head",
            whyEvolved: "Dodges daytime heat and daytime eagles by coming ashore only after sunset.",
          },
        ],
      },
      {
        id: "plumage",
        label: "Plumage Color",
        x: 68,
        y: 44,
        principleTitle: "Ocean Countershading & Blue Camouflage",
        principleSummary:
          "Dark backs hide from predators above, white bellies vanish against sky light below, and Australian coasts even shifted black to indigo blue.",
        variations: [
          {
            speciesId: "little-penguin",
            headline: "Slate-indigo blue back feathers",
            whyEvolved: "Matches bright sunlit blue Australian coastal shallows better than jet black.",
          },
          {
            speciesId: "emperor-penguin",
            headline: "4-layer waterproof slate-blue tuxedo",
            whyEvolved: "Traps an air layer that boosts underwater bursts and blocks icy Southern Ocean currents.",
          },
          {
            speciesId: "african-penguin",
            headline: "Unique black chest U-stripe & freckles",
            whyEvolved: "Individual chest spot patterns act like fingerprints; bold stripes confuse schooling sardines.",
          },
          {
            speciesId: "galapagos-penguin",
            headline: "Thin white C-eyebrow & double chest bands",
            whyEvolved: "Lighter thinner plumage suited to warm equatorial air between cold dives.",
          },
        ],
      },
      {
        id: "feet",
        label: "Habitat & Nesting",
        x: 50,
        y: 86,
        principleTitle: "Ice Brood Pouches vs. Lava Crevices & Burrows",
        principleSummary:
          "Where penguins raise chicks reshaped their feet, parenting roles, and daily schedules.",
        variations: [
          {
            speciesId: "emperor-penguin",
            headline: "Egg balanced on feet under belly pouch",
            whyEvolved: "No dirt or rocks exist on winter sea ice, fathers hold the egg off the ice for 2 straight months.",
          },
          {
            speciesId: "galapagos-penguin",
            headline: "Shaded volcanic lava crevices",
            whyEvolved: "Nests deep inside cool black basalt cracks to shield eggs from direct equatorial sun.",
          },
          {
            speciesId: "african-penguin",
            headline: "Guano & coastal sand burrows",
            whyEvolved: "Digs shaded burrows under boulders and shrubs on sunny South African coves.",
          },
          {
            speciesId: "little-penguin",
            headline: "Dusk 'Penguin Parade' to dune burrows",
            whyEvolved: "Marches inland in coordinated groups after dark to avoid daytime sea eagles.",
          },
        ],
      },
    ],
  },
];
