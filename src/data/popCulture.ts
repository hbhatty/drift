import characterManifestJson from "./character-media-manifest.json";

export type MediaMedium = "Anime" | "Movie" | "Series" | "Game";

export interface PopCultureCharacter {
  id: string;
  character: string;
  work: string;
  medium: MediaMedium;
  note: string;
}

export const CHARACTER_MEDIA_MANIFEST = characterManifestJson as Record<
  string,
  string
>;

export function getCharacterImagePath(characterId: string): string | null {
  return CHARACTER_MEDIA_MANIFEST[characterId] ?? null;
}

export const POP_CULTURE_BY_SPECIES: Record<string, PopCultureCharacter[]> = {
  // ======================== OTTERS ========================
  "sea-otter": [
    {
      id: "pascal-otter",
      character: "Pascal",
      work: "Animal Crossing",
      medium: "Game",
      note: "Chill scallop-loving sea otter who floats on his back dropping deep shower thoughts.",
    },
    {
      id: "oshawott",
      character: "Oshawott",
      work: "Pokémon",
      medium: "Anime",
      note: "Water-type starter carrying a scallop shell right on its belly like a real sea otter's rock anvil.",
    },
  ],
  "north-american-river-otter": [
    {
      id: "lylla-otter",
      character: "Lylla",
      work: "Guardians of the Galaxy Vol. 3",
      medium: "Movie",
      note: "Heartbreakingly loyal cybernetic river otter and Rocket's closest friend.",
    },
  ],

  // ======================== FOXES ========================
  "red-fox": [
    {
      id: "kurama",
      character: "Kurama (Nine-Tails)",
      work: "Naruto",
      medium: "Anime",
      note: "Inspired by Japanese kitsune folklore rooted in the red fox.",
    },
    {
      id: "nick-wilde",
      character: "Nick Wilde",
      work: "Zootopia",
      medium: "Movie",
      note: "Slick russet-furred red fox con-artist turned cop.",
    },
    {
      id: "mr-fox",
      character: "Mr. Fox",
      work: "Fantastic Mr. Fox",
      medium: "Movie",
      note: "Classic British countryside red fox burglar.",
    },
  ],
  "fennec-fox": [
    {
      id: "finnick",
      character: "Finnick",
      work: "Zootopia",
      medium: "Movie",
      note: "Tiny giant-eared desert fox with a surprisingly deep voice.",
    },
    {
      id: "fennekin",
      character: "Fennekin",
      work: "Pokémon",
      medium: "Anime",
      note: "Fire-type starter modeled directly on the Sahara's fennec fox.",
    },
  ],
  "arctic-fox": [
    {
      id: "alolan-vulpix",
      character: "Alolan Vulpix",
      work: "Pokémon",
      medium: "Anime",
      note: "Snow-white ice variant modeled after the winter Arctic fox.",
    },
  ],

  // ======================== BEARS ========================
  "giant-panda": [
    {
      id: "po",
      character: "Po (Dragon Warrior)",
      work: "Kung Fu Panda",
      medium: "Movie",
      note: "Noodle-loving Sichuan giant panda turned kung fu master.",
    },
    {
      id: "panda-jjk",
      character: "Panda",
      work: "Jujutsu Kaisen",
      medium: "Anime",
      note: "Sentient cursed-corpse panda fighter at Tokyo Jujutsu High.",
    },
    {
      id: "pan-pan",
      character: "Pan-Pan",
      work: "We Bare Bears",
      medium: "Series",
      note: "Phone-obsessed anime fan of the bear trio.",
    },
  ],
  "polar-bear": [
    {
      id: "bepo",
      character: "Bepo",
      work: "One Piece",
      medium: "Anime",
      note: "Martial-artist polar bear mink and navigator of the Heart Pirates.",
    },
    {
      id: "ice-bear",
      character: "Ice Bear",
      work: "We Bare Bears",
      medium: "Series",
      note: "Deadpan, ultra-capable polar bear who sleeps in the fridge.",
    },
    {
      id: "iorek-byrnison",
      character: "Iorek Byrnison",
      work: "His Dark Materials",
      medium: "Series",
      note: "Armored warrior polar bear king of Svalbard.",
    },
  ],
  "grizzly-bear": [
    {
      id: "grizz",
      character: "Grizz",
      work: "We Bare Bears",
      medium: "Series",
      note: "Hyper-social older brother grizzly leading the bear stack.",
    },
    {
      id: "kenai",
      character: "Kenai",
      work: "Brother Bear",
      medium: "Movie",
      note: "Transformed into a North American grizzly in the Ice Age wilderness.",
    },
    {
      id: "kuma",
      character: "Kuma",
      work: "Tekken",
      medium: "Game",
      note: "Heihachi Mishima's martial-arts trained fighting grizzly.",
    },
  ],
  "spectacled-bear": [
    {
      id: "paddington",
      character: "Paddington Bear",
      work: "Paddington",
      medium: "Movie",
      note: "Literally from 'Darkest Peru'—the real homeland of the Spectacled Bear!",
    },
  ],
  "sloth-bear": [
    {
      id: "baloo",
      character: "Baloo",
      work: "The Jungle Book",
      medium: "Movie",
      note: "Rudyard Kipling's laid-back Indian jungle bear is based on the Sloth Bear.",
    },
  ],

  // ======================== BIG & WILD CATS ========================
  "african-lion": [
    {
      id: "simba",
      character: "Simba & Mufasa",
      work: "The Lion King",
      medium: "Movie",
      note: "East African savanna pride royalty modeled on Tanzanian/Kenyan lions.",
    },
    {
      id: "aslan",
      character: "Aslan",
      work: "The Chronicles of Narnia",
      medium: "Movie",
      note: "Towering golden-maned lion ruler of Narnia.",
    },
    {
      id: "alex-lion",
      character: "Alex",
      work: "Madagascar",
      medium: "Movie",
      note: "Central Park Zoo's showboating African lion.",
    },
  ],
  "bengal-tiger": [
    {
      id: "shere-khan",
      character: "Shere Khan",
      work: "The Jungle Book",
      medium: "Movie",
      note: "Feared Indian Bengal tiger apex predator.",
    },
    {
      id: "richard-parker",
      character: "Richard Parker",
      work: "Life of Pi",
      medium: "Movie",
      note: "Castaway Bengal tiger stranded on a Pacific lifeboat.",
    },
    {
      id: "master-tigress",
      character: "Master Tigress",
      work: "Kung Fu Panda",
      medium: "Movie",
      note: "Hard-hitting leader of the Furious Five.",
    },
  ],
  "snow-leopard": [
    {
      id: "tai-lung",
      character: "Tai Lung",
      work: "Kung Fu Panda",
      medium: "Movie",
      note: "Acrobatic Himalayan snow leopard martial-arts villain.",
    },
  ],
  jaguar: [
    {
      id: "mega-jaguar-kipo",
      character: "Mega Jaguar Kipo",
      work: "Kipo and the Age of Wonderbeasts",
      medium: "Series",
      note: "Transforms into a giant pink-furred super-powered jaguar.",
    },
  ],
  "ext-smilodon": [
    {
      id: "diego",
      character: "Diego",
      work: "Ice Age",
      medium: "Movie",
      note: "Fierce Pleistocene Smilodon turned loyal herd protector.",
    },
  ],

  // ======================== OWLS ========================
  "snowy-owl": [
    {
      id: "hedwig",
      character: "Hedwig",
      work: "Harry Potter",
      medium: "Movie",
      note: "Pure-white Arctic Snowy Owl (even played by male snowy owls for their brighter white feathers!).",
    },
  ],
  "barn-owl": [
    {
      id: "soren",
      character: "Soren",
      work: "Legend of the Guardians",
      medium: "Movie",
      note: "Heart-faced Barn Owl warrior flying into battle.",
    },
    {
      id: "jareth-owl",
      character: "Jareth (Owl Form)",
      work: "Labyrinth",
      medium: "Movie",
      note: "The Goblin King shapeshifts into a silent ghostly Barn Owl.",
    },
  ],

  // ======================== DEER ========================
  reindeer: [
    {
      id: "chopper",
      character: "Tony Tony Chopper",
      work: "One Piece",
      medium: "Anime",
      note: "Blue-nosed reindeer doctor of the Straw Hat Pirates.",
    },
    {
      id: "sven",
      character: "Sven",
      work: "Frozen",
      medium: "Movie",
      note: "Carrot-loving Norwegian reindeer companion.",
    },
  ],
  "sika-deer": [
    {
      id: "nokotan",
      character: "Nokotan",
      work: "My Deer Friend Nokotan",
      medium: "Anime",
      note: "Chaotic Japanese deer girl inspired directly by Nara's Sika deer.",
    },
  ],
  moose: [
    {
      id: "rutt-tuke",
      character: "Rutt & Tuke",
      work: "Brother Bear",
      medium: "Movie",
      note: "Classic Canadian boreal moose comedy duo.",
    },
    {
      id: "bullwinkle",
      character: "Bullwinkle",
      work: "Rocky & Bullwinkle",
      medium: "Series",
      note: "Iconic palmate-antlered cartoon moose.",
    },
  ],

  // ======================== PENGUINS ========================
  "emperor-penguin": [
    {
      id: "mumble",
      character: "Mumble",
      work: "Happy Feet",
      medium: "Movie",
      note: "Tap-dancing Antarctic Emperor Penguin chick.",
    },
    {
      id: "empoleon",
      character: "Empoleon",
      work: "Pokémon",
      medium: "Anime",
      note: "Water/Steel royal penguin named directly after the Emperor Penguin.",
    },
  ],

  // ======================== WOLVES & WILD DOGS ========================
  "gray-wolf": [
    {
      id: "legoshi",
      character: "Legoshi",
      work: "Beastars",
      medium: "Anime",
      note: "Quiet, towering high-school Gray Wolf fighting his instincts.",
    },
    {
      id: "moro",
      character: "Moro",
      work: "Princess Mononoke",
      medium: "Anime",
      note: "Colossal 300-year-old wolf goddess guardian of the forest.",
    },
    {
      id: "balto",
      character: "Balto",
      work: "Balto",
      medium: "Movie",
      note: "Alaskan wolf-dog hero of the 1925 Nome serum run.",
    },
  ],
  "ext-dire-wolf": [
    {
      id: "ghost-direwolf",
      character: "Ghost & Nymeria",
      work: "Game of Thrones",
      medium: "Series",
      note: "House Stark's legendary oversized Direwolves.",
    },
  ],

  // ======================== CROCODILIANS ========================
  "saltwater-crocodile": [
    {
      id: "king-k-rool",
      character: "King K. Rool",
      work: "Donkey Kong",
      medium: "Game",
      note: "Armored pirate crocodile king ruling Crocodile Isle.",
    },
    {
      id: "tick-tock",
      character: "Tick-Tock",
      work: "Peter Pan",
      medium: "Movie",
      note: "Clock-swallowing giant crocodile stalking Captain Hook.",
    },
  ],
  "american-alligator": [
    {
      id: "alligator-loki",
      character: "Alligator Loki",
      work: "Loki",
      medium: "Series",
      note: "Horned-helmeted alligator variant of the God of Mischief.",
    },
    {
      id: "louis-gator",
      character: "Louis",
      work: "The Princess and the Frog",
      medium: "Movie",
      note: "Jazz trumpet-playing Louisiana bayou alligator.",
    },
    {
      id: "killer-croc",
      character: "Killer Croc",
      work: "Batman",
      medium: "Series",
      note: "Armored sewer-dwelling Gotham powerhouse.",
    },
  ],

  // ======================== SHARKS ========================
  "great-white-shark": [
    {
      id: "bruce-nemo",
      character: "Bruce",
      work: "Finding Nemo",
      medium: "Movie",
      note: "'Fish are friends, not food'—named after the mechanical shark from Jaws!",
    },
    {
      id: "jaws-shark",
      character: "The Shark",
      work: "Jaws",
      medium: "Movie",
      note: "Cinema's most famous Great White apex predator.",
    },
  ],
  "whale-shark": [
    {
      id: "jinbe",
      character: "Jinbe",
      work: "One Piece",
      medium: "Anime",
      note: "Helmsman of the Straw Hat Pirates—literally a Whale Shark fish-man!",
    },
    {
      id: "destiny-dory",
      character: "Destiny",
      work: "Finding Dory",
      medium: "Movie",
      note: "Nearsighted gentle giant Whale Shark who speaks whale.",
    },
  ],
  "great-hammerhead": [
    {
      id: "anchor-nemo",
      character: "Anchor",
      work: "Finding Nemo",
      medium: "Movie",
      note: "Friendly hammerhead shark in Bruce's support group.",
    },
    {
      id: "garchomp",
      character: "Garchomp",
      work: "Pokémon",
      medium: "Anime",
      note: "Pseudo-legendary dragon modeled directly on a hammerhead shark.",
    },
  ],
  "ext-megalodon": [
    {
      id: "the-meg",
      character: "The Meg",
      work: "The Meg",
      medium: "Movie",
      note: "23-meter prehistoric Megalodon rising from the Mariana Trench.",
    },
  ],

  // ======================== EAGLES & RAPTORS ========================
  "golden-eagle": [
    {
      id: "gwaihir",
      character: "Gwaihir",
      work: "The Lord of the Rings",
      medium: "Movie",
      note: "Lord of the Great Eagles soaring over Middle-earth's peaks.",
    },
    {
      id: "marahute",
      character: "Marahute",
      work: "The Rescuers Down Under",
      medium: "Movie",
      note: "Giant golden eagle soaring over the Australian Outback.",
    },
  ],
  "bald-eagle": [
    {
      id: "mighty-eagle",
      character: "Mighty Eagle",
      work: "The Angry Birds Movie",
      medium: "Movie",
      note: "Legendary reclusive Bald Eagle guardian of Bird Island.",
    },
    {
      id: "braviary",
      character: "Braviary",
      work: "Pokémon",
      medium: "Anime",
      note: "Fearless sky warrior inspired by the North American Bald Eagle.",
    },
  ],

  // ======================== SNAKES ========================
  "king-cobra": [
    {
      id: "arbok",
      character: "Arbok",
      work: "Pokémon",
      medium: "Anime",
      note: "Team Rocket's hooded cobra—literally 'Kobra' spelled backwards!",
    },
    {
      id: "manda",
      character: "Manda",
      work: "Naruto",
      medium: "Anime",
      note: "Colossal boss serpent summon of Orochimaru.",
    },
  ],
  "reticulated-python": [
    {
      id: "kaa",
      character: "Kaa",
      work: "The Jungle Book",
      medium: "Movie",
      note: "Hypnotic giant jungle python coiling through Indian/SE Asian canopies.",
    },
  ],
  "green-anaconda": [
    {
      id: "anaconda-movie",
      character: "The Anaconda",
      work: "Anaconda",
      medium: "Movie",
      note: "Colossal Amazon river monster constrictor.",
    },
  ],

  // ======================== ELEPHANTS ========================
  "african-bush-elephant": [
    {
      id: "zunesha",
      character: "Zunesha",
      work: "One Piece",
      medium: "Anime",
      note: "Colossal 1,000-year-old ancient elephant carrying Zou on its back.",
    },
    {
      id: "tantor",
      character: "Tantor",
      work: "Tarzan",
      medium: "Movie",
      note: "Nervous yet fiercely loyal African elephant friend.",
    },
  ],
  "asian-elephant": [
    {
      id: "dumbo",
      character: "Dumbo",
      work: "Dumbo",
      medium: "Movie",
      note: "Big-eared circus baby elephant who learns to fly.",
    },
    {
      id: "colonel-hathi",
      character: "Colonel Hathi",
      work: "The Jungle Book",
      medium: "Movie",
      note: "Commanding Indian Asian elephant leading the Dawn Patrol.",
    },
  ],
  "ext-woolly-mammoth": [
    {
      id: "manny",
      character: "Manny (Manfred)",
      work: "Ice Age",
      medium: "Movie",
      note: "Grumpy, big-hearted Pleistocene Woolly Mammoth.",
    },
  ],

  // ======================== APES & PRIMATES ========================
  "eastern-gorilla": [
    {
      id: "king-kong",
      character: "King Kong",
      work: "King Kong",
      medium: "Movie",
      note: "Cinema's ultimate towering silverback titan.",
    },
    {
      id: "winston",
      character: "Winston",
      work: "Overwatch",
      medium: "Game",
      note: "Genius peanut-butter-loving gorilla scientist.",
    },
    {
      id: "donkey-kong",
      character: "Donkey Kong",
      work: "The Super Mario Bros. Movie",
      medium: "Movie",
      note: "Barrel-throwing Jungle Kingdom powerhouse.",
    },
  ],
  "bornean-orangutan": [
    {
      id: "maurice-apes",
      character: "Maurice",
      work: "Planet of the Apes",
      medium: "Movie",
      note: "Wise flanged Bornean orangutan advisor to Caesar.",
    },
    {
      id: "king-louie",
      character: "King Louie",
      work: "The Jungle Book",
      medium: "Movie",
      note: "Jazz-swinging jungle orangutan ruler.",
    },
  ],
  chimpanzee: [
    {
      id: "caesar-apes",
      character: "Caesar",
      work: "Planet of the Apes",
      medium: "Movie",
      note: "Brilliant revolutionary chimpanzee leader.",
    },
    {
      id: "mojo-jojo",
      character: "Mojo Jojo",
      work: "The Powerpuff Girls",
      medium: "Series",
      note: "Super-genius villain chimpanzee of Townsville.",
    },
  ],
  mandrill: [
    {
      id: "rafiki",
      character: "Rafiki",
      work: "The Lion King",
      medium: "Movie",
      note: "Wise blue-cheeked mandrill shaman of Pride Rock.",
    },
  ],
  "japanese-macaque": [
    {
      id: "hit-monkey",
      character: "Hit-Monkey",
      work: "Marvel's Hit-Monkey",
      medium: "Series",
      note: "Literally a suit-wearing Japanese snow monkey assassin!",
    },
  ],

  // ======================== FAMOUS TREES ========================
  "african-baobab": [
    {
      id: "rafiki-tree",
      character: "Rafiki's Tree of Life",
      work: "The Lion King",
      medium: "Movie",
      note: "Rafiki's iconic painted home is a colossal African Baobab.",
    },
    {
      id: "asteroid-baobabs",
      character: "The Asteroid Baobabs",
      work: "The Little Prince",
      medium: "Movie",
      note: "Giant trees threatening to crack Asteroid B-612 apart.",
    },
  ],
  "yoshino-cherry": [
    {
      id: "senbonzakura",
      character: "Byakuya's Senbonzakura",
      work: "Bleach",
      medium: "Anime",
      note: "Zanpakutō shattering into a storm of Yoshino cherry blossom blades.",
    },
  ],
  "english-oak": [
    {
      id: "great-deku-tree",
      character: "The Great Deku Tree",
      work: "The Legend of Zelda",
      medium: "Game",
      note: "Ancient thousand-year guardian oak of Kokiri Forest.",
    },
  ],
};

export function getPopCultureForSpecies(
  speciesId: string
): PopCultureCharacter[] {
  return POP_CULTURE_BY_SPECIES[speciesId] ?? [];
}
