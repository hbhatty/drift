# WildBranch

An interactive visual web atlas and identification game showcasing how **animal species** and **regional tree variations** diverge across countries and climates.

## What's Inside

- **63 Real Variations Across 12 Lineages & 45 Countries**
  - **Animals (34):** Foxes, Bears, Big & Wild Cats, Owls, Deer, and Penguins
  - **Trees (29):** Maples, Oaks, Pines, Eucalyptus, Baobabs, and Cherries & Blossoms
  - Every entry includes a verified, locally cached Creative Commons / Public Domain photograph from Wikimedia Commons with full photographer & license attribution.
- **Explore View:** Filter by Animals / Trees / Biome, search by species, country, or visual trait, sort North → South by latitude (demonstrating Allen's & Bergmann's rules), and inspect any family's live global distribution map.
- **Interactive Species Field Sheets:** Click any species for evolutionary divergence notes, 3 observable visual clues, interactive **Spring / Summer / Autumn / Winter canopy & leaf morphing** for trees, bark & coat palettes, climate adaptation meters, and same-country cross-links between animals and trees.
- **World Atlas:** Real-geography Natural Earth SVG map (`d3-geo` + `world-atlas`) with zoom controls and clickable Country Dossiers combining native animals and native trees.
- **Compare Lab:** Side-by-side comparison of 2–3 species with **true-to-scale height/size diagrams**, Haversine geographic distance & latitude delta, seasonal strips, and 8 curated matchups.
- **3 Visual Game Modes + Field Journal:**
  1. **Where in the World?** — Pinpoint native countries right on the interactive world map (with geodesic reveal arcs) or pick from 4 countries.
  2. **Variation Showdown** — Tell 4 variations from the *exact same family* apart by visual traits, country origin, or height/age/weight extremes.
  3. **Homeland Pair Detective** — Match native animals with the regional tree variations that share their homeland.

## Commands

```bash
npm install
npm run dev        # Start local dev server on http://127.0.0.1:5173
npm run check      # Typecheck + Vitest suite + production Vite build
npm run fetch-media # Refresh verified Wikimedia Commons thumbnails & manifest
```
