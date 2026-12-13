import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { ANIMAL_SPECIES } from "../src/data/animals";
import { TREE_SPECIES } from "../src/data/trees";
import type { MediaCredit } from "../src/types";

const ALL_SPECIES = [...ANIMAL_SPECIES, ...TREE_SPECIES];
const OUT_DIR = path.resolve("public/images/species");
const MANIFEST_PATH = path.resolve("src/data/media-manifest.json");
const USER_AGENT = "WildBranchAtlas/1.0 (educational natural history app; https://example.local)";

function stripHtml(input: string): string {
  return input
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchJson(url: string): Promise<any> {
  const res = await fetch(url, {
    headers: {
      "User-Agent": USER_AGENT,
      Accept: "application/json",
    },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.json();
}

async function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

async function resolveWikiMedia(wikiTitle: string): Promise<{
  thumbUrl: string;
  sourceUrl: string;
  author: string;
  license: string;
  width?: number;
  height?: number;
}> {
  // Query Wikipedia pageimages + imageinfo in two clean calls
  const pageUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
    wikiTitle
  )}&prop=pageimages|info&inprop=url&pithumbsize=960&piprop=thumbnail|name&redirects=1&format=json`;
  const pageData = await fetchJson(pageUrl);
  const pages = pageData?.query?.pages ?? {};
  const page = Object.values(pages)[0] as any;
  if (!page || page.missing !== undefined) {
    throw new Error(`Wikipedia page missing: ${wikiTitle}`);
  }

  let thumbUrl: string | undefined = page.thumbnail?.source;
  const fileName: string | undefined = page.pageimage;
  const pageCanonicalUrl: string = page.fullurl || `https://en.wikipedia.org/wiki/${encodeURIComponent(wikiTitle)}`;

  // Fallback to REST summary if pageimages didn't return a thumbnail
  if (!thumbUrl) {
    const summary = await fetchJson(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTitle)}`
    );
    thumbUrl = summary?.thumbnail?.source || summary?.originalimage?.source;
  }

  if (!thumbUrl) {
    throw new Error(`No image found on Wikipedia for ${wikiTitle}`);
  }

  let author = "Wikimedia Commons contributor";
  let license = "Wikimedia Commons";
  let sourceUrl = pageCanonicalUrl;

  if (fileName) {
    try {
      const commonsUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(
        `File:${fileName}`
      )}&prop=imageinfo&iiprop=extmetadata|url&format=json`;
      const commonsData = await fetchJson(commonsUrl);
      const cPages = commonsData?.query?.pages ?? {};
      const cPage = Object.values(cPages)[0] as any;
      const info = cPage?.imageinfo?.[0];
      if (info) {
        if (info.descriptionurl) sourceUrl = info.descriptionurl;
        const meta = info.extmetadata ?? {};
        if (meta.Artist?.value) {
          author = stripHtml(meta.Artist.value).slice(0, 80);
        }
        if (meta.LicenseShortName?.value) {
          license = stripHtml(meta.LicenseShortName.value);
        }
      }
    } catch {
      // Keep default attribution fallback
    }
  }

  return {
    thumbUrl,
    sourceUrl,
    author: author || "Wikimedia Commons contributor",
    license: license || "Wikimedia Commons",
    width: page.thumbnail?.width,
    height: page.thumbnail?.height,
  };
}

async function downloadFile(url: string, destPath: string): Promise<number> {
  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch(url, {
      headers: {
        "User-Agent": USER_AGENT,
      },
    });
    if (res.status === 429 && attempt < 3) {
      await sleep(2500 * attempt);
      continue;
    }
    if (!res.ok) {
      throw new Error(`Image download HTTP ${res.status} for ${url}`);
    }
    const contentType = res.headers.get("content-type") || "";
    if (!contentType.startsWith("image/")) {
      throw new Error(`Unexpected content-type ${contentType} for ${url}`);
    }
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 3000) {
      throw new Error(`Downloaded image too small (${buf.length} bytes) for ${url}`);
    }
    writeFileSync(destPath, buf);
    return buf.length;
  }
  throw new Error(`Failed after retries: ${url}`);
}

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const existingManifest: Record<string, MediaCredit> = existsSync(MANIFEST_PATH)
    ? JSON.parse(readFileSync(MANIFEST_PATH, "utf8"))
    : {};
  const manifest: Record<string, MediaCredit> = {};
  const failures: Array<{ id: string; wikiTitle: string; error: string }> = [];

  for (let i = 0; i < ALL_SPECIES.length; i++) {
    const sp = ALL_SPECIES[i];
    const destPath = path.join(OUT_DIR, `${sp.id}.jpg`);
    const publicPath = `/images/species/${sp.id}.jpg`;

    if (
      existingManifest[sp.id] &&
      existsSync(destPath) &&
      statSync(destPath).size > 4000
    ) {
      manifest[sp.id] = existingManifest[sp.id];
      continue;
    }

    try {
      const media = await resolveWikiMedia(sp.wikiTitle);
      let bytes = 0;
      if (existsSync(destPath) && statSync(destPath).size > 4000) {
        bytes = statSync(destPath).size;
      } else {
        bytes = await downloadFile(media.thumbUrl, destPath);
      }
      await sleep(300);

      manifest[sp.id] = {
        imagePath: publicPath,
        sourceTitle: sp.wikiTitle,
        sourceUrl: media.sourceUrl,
        author: media.author,
        license: media.license,
        width: media.width,
        height: media.height,
        objectPosition: sp.imageObjectPosition,
      };
      console.log(`[${i + 1}/${ALL_SPECIES.length}] OK  ${sp.id} (${Math.round(bytes / 1024)} KB) — ${media.license}`);
    } catch (err: any) {
      failures.push({ id: sp.id, wikiTitle: sp.wikiTitle, error: err?.message ?? String(err) });
      console.error(`[${i + 1}/${ALL_SPECIES.length}] ERR ${sp.id} (${sp.wikiTitle}): ${err?.message}`);
    }
  }

  writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log(`\nManifest written: ${Object.keys(manifest).length}/${ALL_SPECIES.length} species`);
  if (failures.length > 0) {
    console.error("Failures:", failures);
    process.exitCode = 1;
  }
}

main();
