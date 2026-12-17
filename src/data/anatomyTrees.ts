import type { FamilyAnatomySpec } from "../types";

export const TREE_ANATOMY: FamilyAnatomySpec[] = [
  {
    familyId: "maples",
    diagramType: "maple",
    subtitle: "Click parts of the maple tree to see how leaves, peeling bark, canopy shape, and autumn chemistry vary from Canada to Japan and China.",
    parts: [
      {
        id: "leaves",
        label: "Leaves",
        x: 34,
        y: 28,
        principleTitle: "Same Maple Genus, Wildly Different Leaf Architecture",
        principleSummary:
          "Rainforest darkness stretches leaves to dinner-plate width, mountain shade splits them into delicate lace, and Chinese uplands split them into 3 leaflets.",
        variations: [
          {
            speciesId: "bigleaf-maple",
            headline: "30–60 cm dinner-plate rainforest leaves",
            whyEvolved: "Maximizes light capture under dense overcast Pacific Northwest rainforest canopies in BC and Oregon.",
          },
          {
            speciesId: "japanese-maple",
            headline: "Deeply cut 5–9 lobe lace fingers",
            whyEvolved: "Fine split fingers let dappled woodland sun filter through layered understory branches without wind tearing.",
          },
          {
            speciesId: "paperbark-maple",
            headline: "Compound 3-leaflet clusters (trifoliate)",
            whyEvolved: "Diverged from standard single maple leaves into three separate toothed leaflets on central China's slopes.",
          },
          {
            speciesId: "sugar-maple",
            headline: "Classic broad 5-lobed Canadian flag leaf",
            whyEvolved: "Smooth U-shaped sinuses maximize summer photosynthesis across sunlit eastern Canadian summers.",
          },
          {
            speciesId: "sycamore-maple",
            headline: "Thick leathery salt-resistant 5-lobed leaf",
            whyEvolved: "Tough cuticles resist tearing and salt spray on windy European coasts and British uplands.",
          },
        ],
      },
      {
        id: "bark",
        label: "Bark & Trunk",
        x: 50,
        y: 66,
        principleTitle: "Cinnamon Curls, Moss Blankets & Camo Plates",
        principleSummary:
          "Bark isn't just brown wood, maples peel translucent copper curls, host aerial-rooted moss mats, or flake like camouflage.",
        variations: [
          {
            speciesId: "paperbark-maple",
            headline: "Translucent cinnamon-red peeling scrolls",
            whyEvolved: "Exfoliating papery curls shed clinging parasites and fungi in humid Chinese mountain forests.",
          },
          {
            speciesId: "bigleaf-maple",
            headline: "Moss-blanketed limbs with aerial roots",
            whyEvolved: "Traps rainforest humidity in thick moss mats, then grows tiny canopy roots straight into its own moss for nutrients!",
          },
          {
            speciesId: "sycamore-maple",
            headline: "Flaking patchy tan-grey camo plates",
            whyEvolved: "Mature trunks shed broad flat scales similar to sycamore/plane trees.",
          },
          {
            speciesId: "sugar-maple",
            headline: "Deeply furrowed grey vertical ridges",
            whyEvolved: "Thick grooved bark insulates sugar-rich sapwood against -35 °C Canadian winter freezes.",
          },
          {
            speciesId: "japanese-maple",
            headline: "Smooth slender green or coral-tinted bark",
            whyEvolved: "Young smooth stems even photosynthesize subtly in dim winter understory light.",
          },
        ],
      },
      {
        id: "canopy",
        label: "Canopy Shape",
        x: 64,
        y: 24,
        principleTitle: "Skyscraper Competitors vs. Understory Sculptures",
        principleSummary:
          "Forest position dictates architecture: canopy titans shoot 35 m straight up while understory maples fan horizontally.",
        variations: [
          {
            speciesId: "sugar-maple",
            headline: "Symmetrical 35 m towering oval dome",
            whyEvolved: "Competes for top-tier sunlight in dense North American hardwood forests.",
          },
          {
            speciesId: "japanese-maple",
            headline: "Layered 6 m horizontal bonsai tiers",
            whyEvolved: "Evolved beneath taller Japanese cedars, spreading wide flat tiers to catch every stray sunbeam.",
          },
          {
            speciesId: "bigleaf-maple",
            headline: "Broad 36 m vase-spreading rainforest crown",
            whyEvolved: "Expansive spreading arms bridge sunlit clearings along Pacific Northwest rivers.",
          },
          {
            speciesId: "sycamore-maple",
            headline: "Sturdy wind-braced European dome",
            whyEvolved: "Anchored against fierce Atlantic and Alpine gales.",
          },
          {
            speciesId: "paperbark-maple",
            headline: "Compact 8–12 m rounded mountain crown",
            whyEvolved: "Balances snow shedding with sheltered montane growth.",
          },
        ],
      },
      {
        id: "seasonal",
        label: "Sap & Autumn Color",
        x: 50,
        y: 44,
        principleTitle: "Antifreeze Sugars Fuel Autumn Fire",
        principleSummary:
          "Winter freeze survival chemistry drives both maple syrup production and luminous crimson-to-gold fall color.",
        variations: [
          {
            speciesId: "sugar-maple",
            headline: "Sweetest sap + luminous tangerine-red fall",
            whyEvolved: "Stores concentrated starch that converts to antifreeze sugar in late winter, producing pure maple syrup.",
          },
          {
            speciesId: "japanese-maple",
            headline: "Year-round ruby/purple to neon scarlet",
            whyEvolved: "High anthocyanin pigments act as natural leaf sunscreen and gave rise to 1,000+ ornamental color variations.",
          },
          {
            speciesId: "paperbark-maple",
            headline: "Late scarlet autumn over copper winter bark",
            whyEvolved: "Holds color late into autumn before bare winter branches spotlight its glowing copper trunk.",
          },
          {
            speciesId: "bigleaf-maple",
            headline: "Warm golden-amber autumn glow",
            whyEvolved: "Mild wet Pacific winters favor golden carotenoid leaves over intense frost-triggered reds.",
          },
          {
            speciesId: "sycamore-maple",
            headline: "Golden-yellow fall + rippled violin wood",
            whyEvolved: "Slow sturdy European growth yields dense 'flamed' timber prized by violin makers.",
          },
        ],
      },
    ],
  },
  {
    familyId: "oaks",
    diagramType: "oak",
    subtitle: "Click parts of the oak tree to see how fire, hurricanes, Mediterranean drought, and woodland shade transformed Quercus.",
    parts: [
      {
        id: "bark",
        label: "Bark & Armor",
        x: 50,
        y: 66,
        principleTitle: "Wildfire Insulation & 1,000-Year Longevity",
        principleSummary:
          "Mediterranean oaks grew thick air-filled cork armor to survive fires, while temperate oaks built deep fissured wood that stands 1,000 years.",
        variations: [
          {
            speciesId: "cork-oak",
            headline: "Spongy fireproof harvestable cork armor",
            whyEvolved: "Dead air-filled bark cells insulate living cambium from Iberian wildfires, and regrow smoothly after harvesting every 9 years.",
          },
          {
            speciesId: "english-oak",
            headline: "Deeply furrowed 1,000-year fortress trunk",
            whyEvolved: "Tannin-rich thick ridges resist rot and insects across centuries in damp British and French woods.",
          },
          {
            speciesId: "holm-oak",
            headline: "Dark finely checkered square bark tiles",
            whyEvolved: "Dense charcoal armor shields against dry Mediterranean heat and browsing animals.",
          },
          {
            speciesId: "southern-live-oak",
            headline: "Buttressed hurricane-anchored trunk",
            whyEvolved: "Massive flaring roots and dense interlocking wood brace against Category 5 coastal winds.",
          },
          {
            speciesId: "konara-oak",
            headline: "Ash-grey finely grooved woodland bark",
            whyEvolved: "Thin fast-coppicing bark resprouts cleanly in managed Japanese satoyama forests.",
          },
        ],
      },
      {
        id: "leaves",
        label: "Leaves & Foliage",
        x: 34,
        y: 30,
        principleTitle: "Not All Oaks Have Lobed Leaves!",
        principleSummary:
          "Deciduous northern oaks grow classic wavy lobes, Mediterranean oaks shrink into spiny holly evergreens, and Japanese oaks grow saw-toothed blades.",
        variations: [
          {
            speciesId: "english-oak",
            headline: "Classic deep wavy rounded oak lobes",
            whyEvolved: "Drops wide thin leaves every autumn to avoid freezing damage in northern European winters.",
          },
          {
            speciesId: "holm-oak",
            headline: "Spiny holly-like evergreen leaves",
            whyEvolved: "Waxy top seals in water during dry Italian summers; prickly lower leaves deter grazing goats!",
          },
          {
            speciesId: "southern-live-oak",
            headline: "Small smooth glossy evergreen ovals",
            whyEvolved: "Mild US Southeast winters let it photosynthesize all 12 months, earning the name 'Live' Oak.",
          },
          {
            speciesId: "cork-oak",
            headline: "Small fuzzy-backed olive evergreen leaves",
            whyEvolved: "Pale hairy undersides reflect dry Portuguese sun and cut moisture evaporation.",
          },
          {
            speciesId: "konara-oak",
            headline: "Long chestnut-like saw-toothed leaves",
            whyEvolved: "Sharp serrated blades instead of rounded lobes, turning warm amber across Japanese hillsides.",
          },
        ],
      },
      {
        id: "crown",
        label: "Branches & Crown",
        x: 66,
        y: 26,
        principleTitle: "Hurricane Anchors vs. Savanna Shade",
        principleSummary:
          "Coastal storms push oaks low and wide; open savannas sculpt broad domes.",
        variations: [
          {
            speciesId: "southern-live-oak",
            headline: "Sweeping horizontal limbs touching the earth",
            whyEvolved: "Low wide center of gravity prevents toppling in hurricanes, limbs curve down to prop themselves on the ground.",
          },
          {
            speciesId: "english-oak",
            headline: "Gnarled wide cathedral dome (40 m)",
            whyEvolved: "Twisted heavy limbs support one of Europe's richest canopies (2,300+ wildlife species).",
          },
          {
            speciesId: "cork-oak",
            headline: "Open sunlit montado savanna crown",
            whyEvolved: "Spaced wide in dry Iberian soils so roots don't fight neighbors for scarce water.",
          },
          {
            speciesId: "holm-oak",
            headline: "Dense dark shade-casting evergreen dome",
            whyEvolved: "Shades its own root zone to keep Mediterranean soil cool and moist.",
          },
          {
            speciesId: "konara-oak",
            headline: "Airy upright hillside woodland crown",
            whyEvolved: "Lets sunlight reach woodland floors in Japan's mixed satoyama forests.",
          },
        ],
      },
      {
        id: "ecology",
        label: "Acorns & Ecology",
        x: 50,
        y: 46,
        principleTitle: "Keystone Wildlife & Fungal Partnerships",
        principleSummary:
          "Oak acorns, wood, and roots drive entire regional ecosystems, from European truffles to Japanese shiitake.",
        variations: [
          {
            speciesId: "english-oak",
            headline: "Long-stalked acorns feeding 2,300+ species",
            whyEvolved: "Boom-and-bust 'mast years' overwhelm squirrels and jays so some acorns always survive to sprout.",
          },
          {
            speciesId: "holm-oak",
            headline: "Black winter truffle root partner",
            whyEvolved: "Mycorrhizal fungi trade desert soil water and minerals for oak sugars, producing prized black truffles.",
          },
          {
            speciesId: "konara-oak",
            headline: "Traditional Japanese shiitake timber",
            whyEvolved: "Dense uniform sapwood supports traditional woodland mushroom farming across Japan.",
          },
          {
            speciesId: "southern-live-oak",
            headline: "Spanish moss & resurrection fern host",
            whyEvolved: "Rough horizontal bark catches rain and dust, creating hanging sky-gardens in humid coastal air.",
          },
          {
            speciesId: "cork-oak",
            headline: "Sweet acorns & biodiversity savanna",
            whyEvolved: "Supports endangered Iberian lynx and traditional sustainable montado ecosystems.",
          },
        ],
      },
    ],
  },
  {
    familyId: "pines",
    diagramType: "pine",
    subtitle: "Click parts of the pine tree to see how wind, altitude, snow, and Mediterranean sun sculpted 5 radically different pines.",
    parts: [
      {
        id: "crown",
        label: "Crown Silhouette",
        x: 50,
        y: 22,
        principleTitle: "Wind, Sun & Snow Sculpt the Silhouette",
        principleSummary:
          "Flat Roman parasols capture sun above fires, coastal pines lean like bonsai, and alpine pines twist into living sculptures.",
        variations: [
          {
            speciesId: "italian-stone-pine",
            headline: "Flat mushroom umbrella parasol",
            whyEvolved: "Self-prunes lower limbs to lift a wide solar parasol high above Mediterranean ground fires.",
          },
          {
            speciesId: "bristlecone-pine",
            headline: "Twisted wind-carved 4,850-year sculpture",
            whyEvolved: "At 3,200 m in icy Nevada desert winds, most of the trunk dies into polished armor while one living strip sustains tiny green tufts.",
          },
          {
            speciesId: "japanese-black-pine",
            headline: "Windswept coastal cloud-pruned lean",
            whyEvolved: "Flexes and leans with Pacific typhoons, inspiring centuries of classic Japanese bonsai form.",
          },
          {
            speciesId: "eastern-white-pine",
            headline: "50 m windswept Ontario plume tiers",
            whyEvolved: "Shoots straight above mixed Canadian forests, stretching horizontal feather plumes with prevailing winds.",
          },
          {
            speciesId: "scots-pine",
            headline: "High irregular northern cloud crown",
            whyEvolved: "Open airy crown lets heavy Scottish and Siberian winter snow fall straight through without snapping boughs.",
          },
        ],
      },
      {
        id: "needles",
        label: "Needles & Cones",
        x: 68,
        y: 34,
        principleTitle: "Needle Bundles Tell the Species Instantly",
        principleSummary:
          "Count needles per bundle and feel stiffness to read each pine's climate, soft 5-needle plumes vs. salt-proof stiff pairs.",
        variations: [
          {
            speciesId: "eastern-white-pine",
            headline: "Silky-soft 5-needle bundles + 20 cm cones",
            whyEvolved: "Flexible feathery needles shed northern snow gently without breaking.",
          },
          {
            speciesId: "bristlecone-pine",
            headline: "5-needle foxtails kept for 45 years",
            whyEvolved: "Holding each needle for decades saves huge amounts of energy in nutrient-starved alpine dolomite rock.",
          },
          {
            speciesId: "italian-stone-pine",
            headline: "Stiff paired needles + edible pine-nut cones",
            whyEvolved: "Huge calorie-packed pignoli seeds fuel rapid deep taproot growth in dry Mediterranean summers.",
          },
          {
            speciesId: "japanese-black-pine",
            headline: "Salt-proof dark pairs + white winter buds",
            whyEvolved: "Thick waxy cuticle shrugs off stinging ocean salt spray along Japanese coasts.",
          },
          {
            speciesId: "scots-pine",
            headline: "Short twisted blue-green pairs",
            whyEvolved: "Compact spiral needles endure freezing winds from Scotland to Siberia.",
          },
        ],
      },
      {
        id: "bark",
        label: "Bark & Wood",
        x: 50,
        y: 66,
        principleTitle: "Glowing Orange Peel, Charcoal Armor & Eternal Resin",
        principleSummary:
          "Pine trunks range from salmon-orange northern bark to resin-pickled wood that refuses to rot for 5,000 years.",
        variations: [
          {
            speciesId: "scots-pine",
            headline: "Glowing foxy-orange papery upper bark",
            whyEvolved: "Sheds dark lower scales up high, revealing thin orange bark that glows warmly in low Arctic-edge light.",
          },
          {
            speciesId: "bristlecone-pine",
            headline: "Resin-soaked rot-proof golden deadwood",
            whyEvolved: "Microscopic slow growth rings packed with dense resin resist beetles and rot for millennia even after dying.",
          },
          {
            speciesId: "italian-stone-pine",
            headline: "Thick orange-red jigsaw fire plates",
            whyEvolved: "Deep insulating plates shield trunks from dry summer brushfires.",
          },
          {
            speciesId: "japanese-black-pine",
            headline: "Deeply plated dark charcoal armor",
            whyEvolved: "Heavy dark fissured armor withstands coastal storms and blowing sea sand.",
          },
          {
            speciesId: "eastern-white-pine",
            headline: "Straight mast-grade timber trunk",
            whyEvolved: "Grows arrow-straight toward forest canopy gaps, historically prized for 40 m single-piece ship masts.",
          },
        ],
      },
      {
        id: "lifespan",
        label: "Lifespan & Stress",
        x: 34,
        y: 80,
        principleTitle: "Harshness Creates Earth's Oldest Living Trees",
        principleSummary:
          "Counterintuitively, the harshest, driest mountain slopes produce the longest-lived non-clonal organisms on the planet.",
        variations: [
          {
            speciesId: "bristlecone-pine",
            headline: "4,850+ years, oldest individual trees",
            whyEvolved: "Cold dry air eliminates fungi, insects, and forest fires, letting 'Methuselah' outlive entire human civilizations.",
          },
          {
            speciesId: "scots-pine",
            headline: "500 years across widest pine range",
            whyEvolved: "Cold-hardy generalist spanning Scotland, Scandinavia, and Siberia.",
          },
          {
            speciesId: "eastern-white-pine",
            headline: "450 years towering above Ontario forests",
            whyEvolved: "Long-lived old-growth anchor of the Great Lakes boreal transition zone.",
          },
          {
            speciesId: "japanese-black-pine",
            headline: "400+ years guarding typhoon coasts",
            whyEvolved: "Deep gripping roots anchor coastal dunes against centuries of storms.",
          },
          {
            speciesId: "italian-stone-pine",
            headline: "250 years across Mediterranean hills",
            whyEvolved: "Fast sun-loving growth balanced with deep drought taproots.",
          },
        ],
      },
    ],
  },
  {
    familyId: "eucalyptus",
    diagramType: "eucalyptus",
    subtitle: "Click parts of the eucalypt blueprint to see neon rainbow bark, 100 m cloud-piercers, silver coin leaves, and alpine frost twists.",
    parts: [
      {
        id: "bark",
        label: "Bark & Peeling",
        x: 50,
        y: 62,
        principleTitle: "Living Paintbrushes & Self-Cleaning Trunks",
        principleSummary:
          "Staggered bark shedding turns tropical trunks into neon rainbows and alpine trunks into marbled camouflage.",
        variations: [
          {
            speciesId: "rainbow-eucalyptus",
            headline: "Neon lime, blue, purple & orange stripes",
            whyEvolved: "Sheds thin bark strips at staggered times in Philippine rainforests, exposing bright green chlorophyll bark that oxidizes through rainbow hues.",
          },
          {
            speciesId: "snow-gum",
            headline: "Swirling bone-white, olive & copper streaks",
            whyEvolved: "Smooth reflective bark resists alpine frost cracking and sheds snow buildup cleanly.",
          },
          {
            speciesId: "mountain-ash",
            headline: "Rough dark base + 80 m smooth white column",
            whyEvolved: "Sheds long bark ribbons high up while keeping fibrous bark near the moist valley floor.",
          },
          {
            speciesId: "silver-dollar-gum",
            headline: "Shaggy fibrous rust-red bark",
            whyEvolved: "Thick persistent cinnamon bark insulates against dry New South Wales tableland heat.",
          },
          {
            speciesId: "river-red-gum",
            headline: "Cream-white & terracotta mottled bark",
            whyEvolved: "Reflective pale patches stay cool above scorching Outback creekbeds.",
          },
        ],
      },
      {
        id: "leaves",
        label: "Leaves & Wax",
        x: 35,
        y: 28,
        principleTitle: "Botanical Sunscreen & Vertical Sun-Dodging",
        principleSummary:
          "Eucalypts tilt leaves vertically to avoid noon sun, coat coins in silver wax, or pack leaves with antifreeze.",
        variations: [
          {
            speciesId: "silver-dollar-gum",
            headline: "Round silvery-blue wax-coated coin leaves",
            whyEvolved: "Keeps round juvenile leaves coated in powdery blue wax that reflects harsh sun like natural sunscreen.",
          },
          {
            speciesId: "snow-gum",
            headline: "Thick waxy antifreeze hanging leaves",
            whyEvolved: "Stores frost-preventing sugars and hangs vertically so heavy mountain snow slides off instead of snapping limbs.",
          },
          {
            speciesId: "river-red-gum",
            headline: "Long weeping narrow sun-dodging blades",
            whyEvolved: "Hanging edge-on toward midday Outback sun minimizes scorching heat and water loss.",
          },
          {
            speciesId: "rainbow-eucalyptus",
            headline: "Broad glossy tropical lance leaves",
            whyEvolved: "Abundant tropical rain eliminates drought stress, favoring wide light-catching blades.",
          },
          {
            speciesId: "mountain-ash",
            headline: "High-canopy sickle eucalyptus leaves",
            whyEvolved: "Aromatic oils deter leaf-eating insects 90 meters off the forest floor.",
          },
        ],
      },
      {
        id: "height",
        label: "Height & Trunk",
        x: 64,
        y: 36,
        principleTitle: "100-Meter Skyscrapers vs. 10-Meter Alpine Twists",
        principleSummary:
          "Within the exact same genus, eucalypts span a 10× height difference depending on gully rain vs. snowy wind.",
        variations: [
          {
            speciesId: "mountain-ash",
            headline: "100.5 m, tallest flowering tree on Earth",
            whyEvolved: "Mist-soaked Tasmanian gullies spark a vertical race to outgrow competing rainforest canopies.",
          },
          {
            speciesId: "rainbow-eucalyptus",
            headline: "75 m straight tropical rainforest giant",
            whyEvolved: "Year-round heat and rain fuel rapid skyscraper growth up to 3 meters per year.",
          },
          {
            speciesId: "river-red-gum",
            headline: "40 m sprawling billabong giant",
            whyEvolved: "Taps deep creek water to grow wide limbs, even self-pruning heavy branches during severe drought.",
          },
          {
            speciesId: "silver-dollar-gum",
            headline: "15 m compact ornamental tableland tree",
            whyEvolved: "Conserves moisture across rocky dry uplands.",
          },
          {
            speciesId: "snow-gum",
            headline: "10 m gnarled multi-stemmed alpine survivor",
            whyEvolved: "Stays low and flexible so icy blizzards bend limbs instead of snapping a tall trunk.",
          },
        ],
      },
      {
        id: "climate",
        label: "Climate & Fire/Flood",
        x: 50,
        y: 84,
        principleTitle: "Synced to Bushfires, Outback Floods & Tropical Rain",
        principleSummary:
          "Eucalyptus reproduction locks directly onto extreme local weather cycles.",
        variations: [
          {
            speciesId: "mountain-ash",
            headline: "Fire-triggered mass seed release",
            whyEvolved: "Does not survive crown fire, instead heat bursts millions of canopy capsules onto fertile ash beds at once.",
          },
          {
            speciesId: "river-red-gum",
            headline: "Flood-synced Outback germination",
            whyEvolved: "Waits for rare seasonal creek floods to carry seeds onto damp mudflats.",
          },
          {
            speciesId: "snow-gum",
            headline: "Underground lignotuber fire/frost backup",
            whyEvolved: "If fire or extreme freeze kills the trunk, buried woody root burls immediately sprout fresh stems.",
          },
          {
            speciesId: "rainbow-eucalyptus",
            headline: "Only Northern Hemisphere tropical eucalypt",
            whyEvolved: "Adapted to wet equatorial islands where bushfire never drives its lifecycle.",
          },
          {
            speciesId: "silver-dollar-gum",
            headline: "High-cineole aromatic drought shield",
            whyEvolved: "Essential oils deter browsers and reduce moisture stress in dry Australian air.",
          },
        ],
      },
    ],
  },
  {
    familyId: "baobabs",
    diagramType: "baobab",
    subtitle: "Click parts of the baobab to see how water storage sculpted cylinders, teapots, and giant barrels across Madagascar, Africa, and Australia.",
    parts: [
      {
        id: "trunk",
        label: "Trunk Water Tower",
        x: 50,
        y: 60,
        principleTitle: "Living Cisterns Storing Up to 100,000 Liters",
        principleSummary:
          "Spongy fibrous wood swells during monsoon rains and shrinks during drought, taking cylindrical, barrel, or squat teapot shapes.",
        variations: [
          {
            speciesId: "grandidiers-baobab",
            headline: "30 m smooth cylindrical monolith",
            whyEvolved: "Towered straight up through ancient dense Malagasy forest to reach sunlight while storing water inside.",
          },
          {
            speciesId: "african-baobab",
            headline: "11 m wide fused multi-stem barrel",
            whyEvolved: "Multiple stems fuse around hollow chambers holding up to 100,000 liters across brutal African dry seasons.",
          },
          {
            speciesId: "fony-baobab",
            headline: "Squat 8 m bottle/teapot dwarf belly",
            whyEvolved: "Compact round tank survives Madagascar's driest spiny desert with minimal wind exposure.",
          },
          {
            speciesId: "australian-boab",
            headline: "Swollen gourd-shaped Kimberley bottle",
            whyEvolved: "Stores wet-season monsoon water to survive 8 rainless months in northwest Australia's sandstone Outback.",
          },
        ],
      },
      {
        id: "bark",
        label: "Bark Surface",
        x: 34,
        y: 54,
        principleTitle: "Self-Healing Elephant-Proof Skin",
        principleSummary:
          "Smooth, shiny, fibrous bark reflects desert sun, resists brushfires, and regenerates even after elephants chew gouges for water.",
        variations: [
          {
            speciesId: "african-baobab",
            headline: "Shiny silvery-mauve self-healing hide",
            whyEvolved: "Regenerates cleanly even when thirsty elephants strip entire slabs of wet bark during drought.",
          },
          {
            speciesId: "fony-baobab",
            headline: "Flaking warm copper-red bark",
            whyEvolved: "Distinctive reddish outer skin peels in tiny dry flakes across southwestern Madagascar.",
          },
          {
            speciesId: "grandidiers-baobab",
            headline: "Smooth pinkish-grey column",
            whyEvolved: "Reflects intense coastal Malagasy sunlight along the Avenue of the Baobabs.",
          },
          {
            speciesId: "australian-boab",
            headline: "Pale silver-grey sandstone contrast",
            whyEvolved: "Smooth pale skin stays cool against blazing red Kimberley rock.",
          },
        ],
      },
      {
        id: "crown",
        label: "Crown & Branches",
        x: 50,
        y: 20,
        principleTitle: "Why They Look Like 'Upside-Down Trees'",
        principleSummary:
          "To stop losing precious water through leaves, baobabs stay completely bare for 7–9 months, leaving root-like twigs pointing at the sky.",
        variations: [
          {
            speciesId: "grandidiers-baobab",
            headline: "Flat horizontal starburst tuft at the top",
            whyEvolved: "Keeps branches strictly at the summit above surrounding forest shade.",
          },
          {
            speciesId: "african-baobab",
            headline: "Wide tangled root-like savanna dome",
            whyEvolved: "Casts broad wet-season shade while shedding every leaf immediately when rains end.",
          },
          {
            speciesId: "fony-baobab",
            headline: "Compact crown perched on a pinched neck",
            whyEvolved: "Tiny leaf surface area cuts water evaporation to a minimum.",
          },
          {
            speciesId: "australian-boab",
            headline: "Spreading gnarled Outback canopy",
            whyEvolved: "Bursts into emerald hand-shaped leaflets within days of the first Kimberley monsoon.",
          },
        ],
      },
      {
        id: "flowers",
        label: "Flowers & Pods",
        x: 70,
        y: 30,
        principleTitle: "Nocturnal Pollinators & Ocean-Drifting Pods",
        principleSummary:
          "Baobab blooms open only at dusk for fruit bats, lemurs, and hawkmoths, and buoyant pods once crossed an entire ocean.",
        variations: [
          {
            speciesId: "australian-boab",
            headline: "Buoyant pods that drifted across the Indian Ocean",
            whyEvolved: "Genetics show ancestors floated 7,000 km from Madagascar to Australia millions of years ago.",
          },
          {
            speciesId: "grandidiers-baobab",
            headline: "Huge white blooms for fruit bats & lemurs",
            whyEvolved: "Opens at dusk for just one night, offering rich nectar to nocturnal fork-marked lemurs.",
          },
          {
            speciesId: "fony-baobab",
            headline: "Bright yellow-orange hawkmoth blooms",
            whyEvolved: "Long-tongued nocturnal hawkmoths pollinate its vividly colored petals.",
          },
          {
            speciesId: "african-baobab",
            headline: "Hanging velvety citrus-pulp gourds",
            whyEvolved: "Nutrient-dense powdery pulp attracts baboons and elephants that disperse tough seeds across miles.",
          },
        ],
      },
    ],
  },
  {
    familyId: "cherries",
    diagramType: "cherry",
    subtitle: "Click parts of the cherry tree to see how blossoms, bloom seasons, weeping forms, and timber bark diverge across Japan, Nepal, and Canada.",
    parts: [
      {
        id: "blossoms",
        label: "Blossoms & Petals",
        x: 62,
        y: 26,
        principleTitle: "From 5-Petal Clouds to 35-Petal Pom-Poms & Bottlebrushes",
        principleSummary:
          "Natural selection and centuries of Japanese horticulture transformed Prunus flowers into wildly different shapes.",
        variations: [
          {
            speciesId: "yoshino-cherry",
            headline: "Single 5-petal blush-white snow clouds",
            whyEvolved: "Cloned across Japan so whole avenues open simultaneously before leaves appear.",
          },
          {
            speciesId: "kwanzan-cherry",
            headline: "30-petal ruffled magenta pom-poms",
            whyEvolved: "Selected mutation converted pollen stamens into extra ruffled petals, dazzlingly full and completely fruitless.",
          },
          {
            speciesId: "black-cherry",
            headline: "Drooping white bottlebrush flower spikes",
            whyEvolved: "Wild North American forest cherry prioritizes abundant dark bird-dispersed berries over showy petals.",
          },
          {
            speciesId: "himalayan-wild-cherry",
            headline: "Vivid rose-pink bell blossoms",
            whyEvolved: "Rich nectar bells attract Himalayan sunbirds and bees during chilly mountain autumns.",
          },
          {
            speciesId: "weeping-higan-cherry",
            headline: "Starry rose-pink curtain clusters",
            whyEvolved: "Lines every inch of hanging waterfall twigs in early spring.",
          },
        ],
      },
      {
        id: "calendar",
        label: "Bloom Calendar",
        x: 34,
        y: 28,
        principleTitle: "Why One Cherry Flipped to Autumn & Winter",
        principleSummary:
          "Most cherries race to bloom in early spring before forest leaves block pollinators, except in the Himalayas.",
        variations: [
          {
            speciesId: "himalayan-wild-cherry",
            headline: "Blooms in October–December (Autumn/Winter!)",
            whyEvolved: "Dodges heavy Himalayan monsoon rains and monopolizes hungry mountain birds when nothing else is flowering.",
          },
          {
            speciesId: "yoshino-cherry",
            headline: "Synchronized spring 'sakura front'",
            whyEvolved: "Genetically identical grafted clones respond to exact accumulated spring warmth across Japan.",
          },
          {
            speciesId: "weeping-higan-cherry",
            headline: "Earliest spring temple bloomer",
            whyEvolved: "Opens ahead of Yoshino around the spring equinox ('Higan').",
          },
          {
            speciesId: "kwanzan-cherry",
            headline: "Late-spring finale with bronze new leaves",
            whyEvolved: "Extends sakura season two weeks after Yoshino petals fall.",
          },
          {
            speciesId: "black-cherry",
            headline: "Late-spring forest bloom -> late-summer fruit",
            whyEvolved: "Times dark cherry ripening perfectly for autumn migrating North American songbirds.",
          },
        ],
      },
      {
        id: "branches",
        label: "Branch Architecture",
        x: 50,
        y: 44,
        principleTitle: "Cascading Waterfalls, Upright Vases & 32 m Forest Giants",
        principleSummary:
          "Habitats and mutations bend cherry branches straight down, upright in a V, or 32 meters skyward.",
        variations: [
          {
            speciesId: "weeping-higan-cherry",
            headline: "Cascading willow-like pink waterfall",
            whyEvolved: "Pendulous gene causes slender shoots to hang vertically, living over 1,000 years at ancient shrines.",
          },
          {
            speciesId: "black-cherry",
            headline: "Tall 32 m straight timber tower",
            whyEvolved: "Competes head-to-head with Sugar Maples and Oaks in Ontario hardwood forests.",
          },
          {
            speciesId: "kwanzan-cherry",
            headline: "Crisp upright V-shaped vase canopy",
            whyEvolved: "Structured upright scaffold holds heavy double-petal clusters proudly toward the sky.",
          },
          {
            speciesId: "yoshino-cherry",
            headline: "Wide overarching avenue tunnel dome",
            whyEvolved: "Spreading horizontal limbs arch gracefully over rivers and park paths.",
          },
          {
            speciesId: "himalayan-wild-cherry",
            headline: "Tall 28 m hillside mountain dome",
            whyEvolved: "Anchors steep Nepalese and Indian mid-elevation slopes.",
          },
        ],
      },
      {
        id: "bark",
        label: "Bark & Timber",
        x: 50,
        y: 72,
        principleTitle: "Horizontal Breathing Stripes vs. 'Burnt Cornflakes'",
        principleSummary:
          "Almost all cherries show crisp horizontal breathing slits (lenticels), except mature North American Black Cherry.",
        variations: [
          {
            speciesId: "black-cherry",
            headline: "Dark flaky 'burnt cornflakes' bark",
            whyEvolved: "Smooth striped young bark breaks into dark curled plates as it matures into prized American Cherry furniture wood.",
          },
          {
            speciesId: "himalayan-wild-cherry",
            headline: "Glossy coppery horizontal peeling bands",
            whyEvolved: "Smooth shiny rings shed mountain moss and moisture quickly.",
          },
          {
            speciesId: "yoshino-cherry",
            headline: "Silvery-grey bark with crisp horizontal lenticels",
            whyEvolved: "Horizontal lenticels exchange oxygen directly through smooth cherry bark.",
          },
          {
            speciesId: "weeping-higan-cherry",
            headline: "Gnarled 1,000-year mossy temple trunk",
            whyEvolved: "Far more rot-resistant and long-lived than short-lived 60–80 yr Yoshino hybrids.",
          },
          {
            speciesId: "kwanzan-cherry",
            headline: "Copper-grey ringed ornamental trunk",
            whyEvolved: "Classic Japanese hill-cherry bark texture.",
          },
        ],
      },
    ],
  },
];
