import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve("public/images/characters");
const MANIFEST_PATH = path.resolve("src/data/character-media-manifest.json");
fs.mkdirSync(OUT_DIR, { recursive: true });

// Source spec per character id:
// - poke: PokeAPI official artwork ID
// - anilist: AniList character search query (or exact ID)
// - fandom: [subdomain, pageTitle] (with optional fallbacks array)
// - wiki: Wikipedia page title
const CHARACTER_SOURCES = [
  // OTTERS
  { id: "pascal-otter", fandom: [["animalcrossing", "Pascal"]] },
  { id: "oshawott", poke: 501 },
  { id: "lylla-otter", fandom: [["marvelcinematicuniverse", "Lylla"], ["marvel", "Lylla_(Earth-616)"]] },

  // FOXES
  { id: "kurama", fandom: [["naruto", "Kurama"]] },
  { id: "nick-wilde", fandom: [["disney", "Nick_Wilde"], ["zootopia", "Nick_Wilde"]] },
  { id: "mr-fox", fandom: [["fantasticmrfox", "Mr._Fox"], ["heroes", "Mr._Fox_(Fantastic_Mr._Fox)"]] },
  { id: "finnick", fandom: [["disney", "Finnick"], ["zootopia", "Finnick"]] },
  { id: "fennekin", poke: 653 },
  { id: "alolan-vulpix", poke: 10103 },

  // BEARS
  { id: "po", fandom: [["kungfupanda", "Po"], ["dreamworks", "Po"]] },
  { id: "panda-jjk", anilist: "Panda Jujutsu", fandom: [["jujutsu-kaisen", "Panda"]] },
  { id: "pan-pan", fandom: [["webarebears", "Panda"], ["cartoonnetwork", "Panda"]] },
  { id: "bepo", anilist: "Bepo", fandom: [["onepiece", "Bepo"]] },
  { id: "ice-bear", fandom: [["webarebears", "Ice_Bear"], ["cartoonnetwork", "Ice_Bear"]] },
  { id: "iorek-byrnison", fandom: [["hisdarkmaterials", "Iorek_Byrnison"]] },
  { id: "grizz", fandom: [["webarebears", "Grizzly"], ["cartoonnetwork", "Grizzly"]] },
  { id: "kenai", fandom: [["disney", "Kenai"]] },
  { id: "kuma", fandom: [["tekken", "Kuma_II"], ["tekken", "Kuma"]] },
  { id: "paddington", fandom: [["paddington", "Paddington_Bear"]], wiki: "Paddington_Bear" },
  { id: "baloo", fandom: [["disney", "Baloo"]] },

  // CATS
  { id: "simba", fandom: [["disney", "Simba"], ["lionking", "Simba"]] },
  { id: "aslan", fandom: [["narnia", "Aslan"], ["disney", "Aslan"]] },
  { id: "alex-lion", fandom: [["madagascar", "Alex"], ["dreamworks", "Alex"]] },
  { id: "shere-khan", fandom: [["disney", "Shere_Khan"]] },
  { id: "richard-parker", fandomSearch: [["heroes", "Richard Parker Life of Pi"], ["non-aliencreatures", "Richard Parker"], ["cinema", "Richard Parker"]], fandom: [["life-of-pi", "Richard_Parker"]] },
  { id: "master-tigress", fandom: [["kungfupanda", "Tigress"], ["dreamworks", "Tigress"]] },
  { id: "tai-lung", fandom: [["kungfupanda", "Tai_Lung"], ["dreamworks", "Tai_Lung"]] },
  { id: "mega-jaguar-kipo", fandom: [["kipo", "Kipo_Oak"]] },
  { id: "diego", fandom: [["iceage", "Diego"]] },

  // OWLS
  { id: "hedwig", fandom: [["harrypotter", "Hedwig"]] },
  { id: "soren", fandom: [["guardiansofgahoole", "Soren"]] },
  { id: "jareth-owl", fandom: [["labyrinth", "Jareth"], ["muppet", "Jareth_the_Goblin_King"]] },

  // DEER
  { id: "chopper", anilist: "Tony Tony Chopper", fandom: [["onepiece", "Tony_Tony_Chopper"]] },
  { id: "sven", fandom: [["disney", "Sven"], ["frozen", "Sven"]] },
  { id: "nokotan", anilist: "Noko Shikanoko", fandom: [["shikanoko-nokonoko-koshitantan", "Noko_Shikanoko"]] },
  { id: "rutt-tuke", fandom: [["disney", "Rutt_and_Tuke"], ["disney", "Rutt"]] },
  { id: "bullwinkle", fandom: [["rockyandbullwinkle", "Bullwinkle_J._Moose"]], wiki: "Bullwinkle_J._Moose" },

  // PENGUINS
  { id: "mumble", fandom: [["happyfeet", "Mumble"], ["heroes", "Mumble"]] },
  { id: "empoleon", poke: 395 },

  // WOLVES
  { id: "legoshi", anilist: "Legoshi", fandom: [["beastars", "Legoshi"]] },
  { id: "moro", anilist: "Moro", fandom: [["ghibli", "Moro"]] },
  { id: "balto", fandom: [["balto", "Balto"], ["heroes", "Balto"]] },
  { id: "ghost-direwolf", fandom: [["gameofthrones", "Ghost"]] },

  // CROCODILIANS
  { id: "king-k-rool", fandom: [["mariowiki", "King_K._Rool"], ["donkeykong", "King_K._Rool"]] },
  { id: "tick-tock", fandom: [["disney", "Tick-Tock_the_Crocodile"]] },
  { id: "alligator-loki", fandom: [["marvelcinematicuniverse", "Alligator_Loki"]] },
  { id: "louis-gator", fandom: [["disney", "Louis"]] },
  { id: "killer-croc", fandom: [["dc", "Waylon_Jones_(Prime_Earth)"], ["batman", "Killer_Croc"]] },

  // SHARKS
  { id: "bruce-nemo", fandom: [["disney", "Bruce"], ["pixar", "Bruce"]] },
  { id: "jaws-shark", fandom: [["jaws", "Bruce"], ["villains", "Bruce_(Jaws)"]] },
  { id: "jinbe", anilist: "Jinbe", fandom: [["onepiece", "Jinbe"]] },
  { id: "destiny-dory", fandom: [["disney", "Destiny"], ["pixar", "Destiny"]] },
  { id: "anchor-nemo", fandom: [["disney", "Anchor"], ["pixar", "Anchor"]] },
  { id: "garchomp", poke: 445 },
  { id: "the-meg", fandom: [["themeg", "Megalodon"], ["villains", "The_Meg"]] },

  // EAGLES
  { id: "gwaihir", fandom: [["lotr", "Gwaihir"]] },
  { id: "marahute", fandom: [["disney", "Marahute"]] },
  { id: "mighty-eagle", fandom: [["angrybirds", "Mighty_Eagle"]] },
  { id: "braviary", poke: 628 },

  // SNAKES
  { id: "arbok", poke: 24 },
  { id: "manda", anilist: "Manda", fandom: [["naruto", "Manda"]] },
  { id: "kaa", fandom: [["disney", "Kaa"]] },
  { id: "anaconda-movie", fandom: [["anaconda", "Anaconda"], ["villains", "Queen_Anaconda"], ["creature", "Anaconda"]], wiki: "Anaconda_(1997_film)" },

  // ELEPHANTS
  { id: "zunesha", fandom: [["onepiece", "Zunesha"]], anilist: "Zunesha" },
  { id: "tantor", fandom: [["disney", "Tantor"]] },
  { id: "dumbo", fandom: [["disney", "Dumbo"]] },
  { id: "colonel-hathi", fandom: [["disney", "Colonel_Hathi"]] },
  { id: "manny", fandom: [["iceage", "Manny"]] },

  // PRIMATES
  { id: "king-kong", fandom: [["monsterverse", "Kong"], ["kingkong", "King_Kong"]] },
  { id: "winston", fandom: [["overwatch", "Winston"]] },
  { id: "donkey-kong", fandom: [["donkeykong", "Donkey_Kong"], ["mario", "Donkey_Kong"]] },
  { id: "maurice-apes", fandom: [["planetoftheapes", "Maurice"]] },
  { id: "king-louie", fandom: [["disney", "King_Louie"]] },
  { id: "caesar-apes", fandom: [["planetoftheapes", "Caesar_(Rise_of_the_Planet_of_the_Apes)"], ["planetoftheapes", "Caesar"], ["heroes", "Caesar_(Planet_of_the_Apes)"]], wiki: "Caesar_(Planet_of_the_Apes)" },
  { id: "mojo-jojo", fandom: [["powerpuff", "Mojo_Jojo"]] },
  { id: "rafiki", fandom: [["disney", "Rafiki"], ["lionking", "Rafiki"]] },
  { id: "hit-monkey", fandom: [["marvel", "Hit-Monkey_(Earth-616)"], ["marvelanimated", "Hit-Monkey"]] },

  // TREES
  { id: "rafiki-tree", fandom: [["lionking", "Tree_of_Life_(Rafiki%27s_Tree)"], ["lionking", "Rafiki%27s_Tree"]] },
  { id: "asteroid-baobabs", fandomSearch: [["lepetitprince", "Baobab"], ["thelittleprince", "Baobab"]], commonsSearch: "Little Prince baobab" },
  { id: "senbonzakura", anilist: "Byakuya Kuchiki", fandom: [["bleach", "Senbonzakura_(Zanpakuto_spirit)"], ["bleach", "Byakuya_Kuchiki"]] },
  { id: "great-deku-tree", fandom: [["zelda", "Great_Deku_Tree"]] },
];

async function fetchFandomThumb(subdomain, title) {
  const url = `https://${subdomain}.fandom.com/api.php?action=query&titles=${encodeURIComponent(
    decodeURIComponent(title)
  )}&prop=pageimages&pithumbsize=500&redirects=1&format=json`;
  const res = await fetch(url, {
    headers: { "User-Agent": "WildBranch/1.0" },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const pages = data?.query?.pages;
  if (!pages) return null;
  const first = Object.values(pages)[0];
  return first?.thumbnail?.source ?? null;
}

async function fetchFandomSearchThumb(subdomain, query) {
  const sUrl = `https://${subdomain}.fandom.com/api.php?action=query&list=search&srsearch=${encodeURIComponent(
    query
  )}&srlimit=3&format=json`;
  const sRes = await fetch(sUrl, {
    headers: { "User-Agent": "WildBranch/1.0" },
    signal: AbortSignal.timeout(10000),
  });
  if (!sRes.ok) return null;
  const sData = await sRes.json();
  const hits = sData?.query?.search ?? [];
  for (const hit of hits) {
    const thumb = await fetchFandomThumb(subdomain, hit.title);
    if (thumb) return thumb;
  }
  return null;
}

async function fetchCommonsSearchThumb(query) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
    query
  )}&gsrlimit=5&prop=imageinfo&iiprop=url&iiurlwidth=500&format=json`;
  const res = await fetch(url, {
    headers: { "User-Agent": "WildBranch/1.0" },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const pages = Object.values(data?.query?.pages ?? {});
  for (const p of pages) {
    const u = p?.imageinfo?.[0]?.thumburl || p?.imageinfo?.[0]?.url;
    if (u && !u.endsWith(".svg")) return u;
  }
  return null;
}

async function fetchAnilistThumb(query) {
  const res = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `query ($search: String) { Character(search: $search) { name { full } image { large } } }`,
      variables: { search: query },
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const img = data?.data?.Character?.image?.large;
  if (!img || img.includes("default.jpg")) return null;
  return img;
}

async function fetchWikiThumb(title) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
    title
  )}&prop=pageimages&pithumbsize=500&redirects=1&format=json`;
  const res = await fetch(url, {
    headers: { "User-Agent": "WildBranch/1.0" },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const pages = data?.query?.pages;
  if (!pages) return null;
  const first = Object.values(pages)[0];
  return first?.thumbnail?.source ?? null;
}

function detectExt(buf) {
  if (buf[0] === 0xff && buf[1] === 0xd8) return "jpg";
  if (buf[0] === 0x89 && buf[1] === 0x50) return "png";
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "webp";
  }
  return null;
}

async function downloadImage(url, id) {
  const res = await fetch(url, {
    headers: { "User-Agent": "WildBranch/1.0" },
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) return null;
  const arr = await res.arrayBuffer();
  const buf = Buffer.from(arr);
  if (buf.length < 1800) return null;
  const ext = detectExt(buf);
  if (!ext) return null;
  const filename = `${id}.${ext}`;
  fs.writeFileSync(path.join(OUT_DIR, filename), buf);
  return `/images/characters/${filename}`;
}

async function resolveOne(item) {
  // Check existing file first
  for (const ext of ["jpg", "png", "webp"]) {
    const p = path.join(OUT_DIR, `${item.id}.${ext}`);
    if (fs.existsSync(p) && fs.statSync(p).size > 1800) {
      return `/images/characters/${item.id}.${ext}`;
    }
  }

  const candidateUrls = [];

  if (item.poke) {
    candidateUrls.push(
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${item.poke}.png`
    );
  }

  if (item.fandom) {
    for (const [sub, title] of item.fandom) {
      try {
        const u = await fetchFandomThumb(sub, title);
        if (u) candidateUrls.push(u);
      } catch {}
    }
  }

  if (item.anilist) {
    try {
      const u = await fetchAnilistThumb(item.anilist);
      if (u) candidateUrls.push(u);
    } catch {}
  }

  if (item.anilistFallback) {
    try {
      const u = await fetchFandomThumb(
        item.anilistFallback[0],
        item.anilistFallback[1]
      );
      if (u) candidateUrls.push(u);
    } catch {}
  }

  if (item.fandomSearch) {
    for (const [sub, q] of item.fandomSearch) {
      try {
        const u = await fetchFandomSearchThumb(sub, q);
        if (u) candidateUrls.push(u);
      } catch {}
    }
  }

  if (item.commonsSearch) {
    try {
      const u = await fetchCommonsSearchThumb(item.commonsSearch);
      if (u) candidateUrls.push(u);
    } catch {}
  }

  if (item.wiki) {
    try {
      const u = await fetchWikiThumb(item.wiki);
      if (u) candidateUrls.push(u);
    } catch {}
  }

  for (const url of candidateUrls) {
    try {
      const saved = await downloadImage(url, item.id);
      if (saved) return saved;
    } catch {}
  }
  return null;
}

async function main() {
  const manifest = fs.existsSync(MANIFEST_PATH)
    ? JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"))
    : {};

  let ok = 0;
  const missing = [];

  // Process in gentle batches of 5 to avoid rate limits
  for (let i = 0; i < CHARACTER_SOURCES.length; i += 5) {
    const batch = CHARACTER_SOURCES.slice(i, i + 5);
    const results = await Promise.all(
      batch.map(async (item) => {
        const saved = await resolveOne(item);
        return { id: item.id, saved };
      })
    );
    for (const r of results) {
      if (r.saved) {
        manifest[r.id] = r.saved;
        ok++;
      } else {
        missing.push(r.id);
      }
    }
    process.stdout.write(`Progress: ${Math.min(i + 5, CHARACTER_SOURCES.length)}/${CHARACTER_SOURCES.length} (ok=${ok})\r`);
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`\nDone! Fetched ${ok}/${CHARACTER_SOURCES.length} portraits.`);
  if (missing.length > 0) {
    console.log("Missing:", missing.join(", "));
  }
}

main();
