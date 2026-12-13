import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { EXTINCT_SPECIES } from "../src/data/extinct";

const OUT_DIR = path.resolve("public/images/extinct");
const MANIFEST_PATH = path.resolve("src/data/extinct-media-manifest.json");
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
    headers: { "User-Agent": USER_AGENT, Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const existing: Record<
    string,
    { imagePath: string; author: string; license: string; sourceUrl: string }
  > = existsSync(MANIFEST_PATH)
    ? JSON.parse(readFileSync(MANIFEST_PATH, "utf8"))
    : {};
  const manifest: Record<
    string,
    { imagePath: string; author: string; license: string; sourceUrl: string }
  > = {};

  for (let i = 0; i < EXTINCT_SPECIES.length; i++) {
    const ext = EXTINCT_SPECIES[i];
    const dest = path.join(OUT_DIR, `${ext.id}.jpg`);
    if (existing[ext.id] && existsSync(dest) && statSync(dest).size > 4000) {
      manifest[ext.id] = existing[ext.id];
      continue;
    }
    try {
      const pageUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
        ext.wikiTitle
      )}&prop=pageimages|info&inprop=url&pithumbsize=960&piprop=thumbnail|name&redirects=1&format=json`;
      const pageData = await fetchJson(pageUrl);
      const page = Object.values(pageData?.query?.pages ?? {})[0] as any;
      const thumbUrl: string | undefined = page?.thumbnail?.source;
      const fileName: string | undefined = page?.pageimage;
      let sourceUrl: string =
        page?.fullurl || `https://en.wikipedia.org/wiki/${encodeURIComponent(ext.wikiTitle)}`;

      if (!thumbUrl) {
        console.log(`[${i + 1}/${EXTINCT_SPECIES.length}] NOIMG ${ext.id} (${ext.wikiTitle}) — using fossil badge`);
        continue;
      }

      if (!(existsSync(dest) && statSync(dest).size > 4000)) {
        const imgRes = await fetch(thumbUrl, { headers: { "User-Agent": USER_AGENT } });
        if (!imgRes.ok) throw new Error(`Download HTTP ${imgRes.status}`);
        const ct = imgRes.headers.get("content-type") || "";
        if (!ct.startsWith("image/")) throw new Error(`Bad content-type ${ct}`);
        const buf = Buffer.from(await imgRes.arrayBuffer());
        if (buf.length < 3000) throw new Error(`Image too small (${buf.length} bytes)`);
        writeFileSync(dest, buf);
        await sleep(300);
      }

      let author = "Wikimedia Commons contributor";
      let license = "Wikimedia Commons";
      if (fileName) {
        try {
          const commonsData = await fetchJson(
            `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(
              `File:${fileName}`
            )}&prop=imageinfo&iiprop=extmetadata|url&format=json`
          );
          const cPage = Object.values(commonsData?.query?.pages ?? {})[0] as any;
          const info = cPage?.imageinfo?.[0];
          if (info?.descriptionurl) sourceUrl = info.descriptionurl;
          if (info?.extmetadata?.Artist?.value) {
            author = stripHtml(info.extmetadata.Artist.value).slice(0, 80);
          }
          if (info?.extmetadata?.LicenseShortName?.value) {
            license = stripHtml(info.extmetadata.LicenseShortName.value);
          }
        } catch {
          // keep fallback
        }
      }

      manifest[ext.id] = {
        imagePath: `/images/extinct/${ext.id}.jpg`,
        author: author || "Wikimedia Commons contributor",
        license: license || "Wikimedia Commons",
        sourceUrl,
      };
      console.log(`[${i + 1}/${EXTINCT_SPECIES.length}] OK    ${ext.id} (${Math.round(statSync(dest).size / 1024)} KB) — ${license}`);
    } catch (err: any) {
      console.log(`[${i + 1}/${EXTINCT_SPECIES.length}] SKIP  ${ext.id}: ${err?.message}`);
    }
  }

  writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log(`\nExtinct manifest written: ${Object.keys(manifest).length}/${EXTINCT_SPECIES.length}`);
}

main();
