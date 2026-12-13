import type { Biome, CountryInfo } from "../types";

export const COUNTRIES: Record<string, CountryInfo> = {
  "010": { isoNumeric: "010", code: "AQ", name: "Antarctica", flag: "🇦🇶", region: "Antarctica", center: [0, -76] },
  "012": { isoNumeric: "012", code: "DZ", name: "Algeria", flag: "🇩🇿", region: "Africa", center: [3, 28] },
  "032": { isoNumeric: "032", code: "AR", name: "Argentina", flag: "🇦🇷", region: "South America", center: [-64, -36] },
  "036": { isoNumeric: "036", code: "AU", name: "Australia", flag: "🇦🇺", region: "Oceania", center: [134, -25] },
  "050": { isoNumeric: "050", code: "BD", name: "Bangladesh", flag: "🇧🇩", region: "Asia", center: [90.3, 23.7] },
  "076": { isoNumeric: "076", code: "BR", name: "Brazil", flag: "🇧🇷", region: "South America", center: [-52, -10] },
  "124": { isoNumeric: "124", code: "CA", name: "Canada", flag: "🇨🇦", region: "North America", center: [-96, 56] },
  "144": { isoNumeric: "144", code: "LK", name: "Sri Lanka", flag: "🇱🇰", region: "Asia", center: [80.7, 7.9] },
  "152": { isoNumeric: "152", code: "CL", name: "Chile", flag: "🇨🇱", region: "South America", center: [-71.5, -36] },
  "156": { isoNumeric: "156", code: "CN", name: "China", flag: "🇨🇳", region: "Asia", center: [104, 35] },
  "170": { isoNumeric: "170", code: "CO", name: "Colombia", flag: "🇨🇴", region: "South America", center: [-73.5, 4] },
  "188": { isoNumeric: "188", code: "CR", name: "Costa Rica", flag: "🇨🇷", region: "Central America", center: [-84, 10] },
  "218": { isoNumeric: "218", code: "EC", name: "Ecuador", flag: "🇪🇨", region: "South America", center: [-78.5, -1.5] },
  "246": { isoNumeric: "246", code: "FI", name: "Finland", flag: "🇫🇮", region: "Europe", center: [26, 63] },
  "250": { isoNumeric: "250", code: "FR", name: "France", flag: "🇫🇷", region: "Europe", center: [2.2, 46.6] },
  "276": { isoNumeric: "276", code: "DE", name: "Germany", flag: "🇩🇪", region: "Europe", center: [10.4, 51.2] },
  "304": { isoNumeric: "304", code: "GL", name: "Greenland", flag: "🇬🇱", region: "Arctic", center: [-42, 72] },
  "352": { isoNumeric: "352", code: "IS", name: "Iceland", flag: "🇮🇸", region: "Europe", center: [-19, 64.9] },
  "356": { isoNumeric: "356", code: "IN", name: "India", flag: "🇮🇳", region: "Asia", center: [79, 22] },
  "360": { isoNumeric: "360", code: "ID", name: "Indonesia", flag: "🇮🇩", region: "Asia", center: [117, -2] },
  "380": { isoNumeric: "380", code: "IT", name: "Italy", flag: "🇮🇹", region: "Europe", center: [12.5, 42.5] },
  "392": { isoNumeric: "392", code: "JP", name: "Japan", flag: "🇯🇵", region: "Asia", center: [138, 36.2] },
  "404": { isoNumeric: "404", code: "KE", name: "Kenya", flag: "🇰🇪", region: "Africa", center: [37.9, 0.2] },
  "450": { isoNumeric: "450", code: "MG", name: "Madagascar", flag: "🇲🇬", region: "Africa", center: [46.8, -19.2] },
  "458": { isoNumeric: "458", code: "MY", name: "Malaysia", flag: "🇲🇾", region: "Asia", center: [109, 3.5] },
  "484": { isoNumeric: "484", code: "MX", name: "Mexico", flag: "🇲🇽", region: "North America", center: [-102, 23] },
  "496": { isoNumeric: "496", code: "MN", name: "Mongolia", flag: "🇲🇳", region: "Asia", center: [103.8, 46.8] },
  "504": { isoNumeric: "504", code: "MA", name: "Morocco", flag: "🇲🇦", region: "Africa", center: [-6.5, 31.8] },
  "524": { isoNumeric: "524", code: "NP", name: "Nepal", flag: "🇳🇵", region: "Asia", center: [84.1, 28.4] },
  "554": { isoNumeric: "554", code: "NZ", name: "New Zealand", flag: "🇳🇿", region: "Oceania", center: [172, -41.5] },
  "578": { isoNumeric: "578", code: "NO", name: "Norway", flag: "🇳🇴", region: "Europe", center: [9, 62] },
  "598": { isoNumeric: "598", code: "PG", name: "Papua New Guinea", flag: "🇵🇬", region: "Oceania", center: [144, -6] },
  "604": { isoNumeric: "604", code: "PE", name: "Peru", flag: "🇵🇪", region: "South America", center: [-75, -9.5] },
  "608": { isoNumeric: "608", code: "PH", name: "Philippines", flag: "🇵🇭", region: "Asia", center: [122.5, 11.5] },
  "616": { isoNumeric: "616", code: "PL", name: "Poland", flag: "🇵🇱", region: "Europe", center: [19.1, 52] },
  "620": { isoNumeric: "620", code: "PT", name: "Portugal", flag: "🇵🇹", region: "Europe", center: [-8.2, 39.5] },
  "643": { isoNumeric: "643", code: "RU", name: "Russia", flag: "🇷🇺", region: "Eurasia", center: [95, 62] },
  "686": { isoNumeric: "686", code: "SN", name: "Senegal", flag: "🇸🇳", region: "Africa", center: [-14.5, 14.5] },
  "710": { isoNumeric: "710", code: "ZA", name: "South Africa", flag: "🇿🇦", region: "Africa", center: [24, -29] },
  "724": { isoNumeric: "724", code: "ES", name: "Spain", flag: "🇪🇸", region: "Europe", center: [-3.7, 40.3] },
  "752": { isoNumeric: "752", code: "SE", name: "Sweden", flag: "🇸🇪", region: "Europe", center: [16, 62] },
  "764": { isoNumeric: "764", code: "TH", name: "Thailand", flag: "🇹🇭", region: "Asia", center: [101, 15.5] },
  "826": { isoNumeric: "826", code: "GB", name: "United Kingdom", flag: "🇬🇧", region: "Europe", center: [-2.5, 54.5] },
  "834": { isoNumeric: "834", code: "TZ", name: "Tanzania", flag: "🇹🇿", region: "Africa", center: [34.9, -6.3] },
  "840": { isoNumeric: "840", code: "US", name: "United States", flag: "🇺🇸", region: "North America", center: [-98, 39] },
};

export interface BiomeMeta {
  id: Biome;
  label: string;
  shortLabel: string;
  color: string;
  description: string;
}

export const BIOMES: Record<Biome, BiomeMeta> = {
  "arctic-tundra": {
    id: "arctic-tundra",
    label: "Arctic & Polar",
    shortLabel: "Polar",
    color: "#3b82f6",
    description: "Sub-zero sea ice, permafrost tundra, and extreme polar winds.",
  },
  "boreal-taiga": {
    id: "boreal-taiga",
    label: "Boreal Taiga",
    shortLabel: "Boreal",
    color: "#0f766e",
    description: "Long snowbound northern winters and dense coniferous forests.",
  },
  "temperate-forest": {
    id: "temperate-forest",
    label: "Temperate Forest",
    shortLabel: "Temperate",
    color: "#2d6a4f",
    description: "Four distinct seasons, broadleaf canopies, and rich woodland soils.",
  },
  "tropical-rainforest": {
    id: "tropical-rainforest",
    label: "Tropical Rainforest",
    shortLabel: "Rainforest",
    color: "#15803d",
    description: "Warm, humid year-round canopies with intense competition for light.",
  },
  "desert-arid": {
    id: "desert-arid",
    label: "Desert & Arid",
    shortLabel: "Arid",
    color: "#d97706",
    description: "Scorching daytime heat, scarce rainfall, and water-hoarding survival.",
  },
  "savanna-grassland": {
    id: "savanna-grassland",
    label: "Savanna & Steppe",
    shortLabel: "Savanna",
    color: "#b45309",
    description: "Open sun-baked plains with alternating wet and dry seasons.",
  },
  "alpine-montane": {
    id: "alpine-montane",
    label: "Alpine & High Plateau",
    shortLabel: "Alpine",
    color: "#6366f1",
    description: "Thin mountain air, fierce winds, rocky slopes, and freezing nights.",
  },
  mediterranean: {
    id: "mediterranean",
    label: "Mediterranean Woodland",
    shortLabel: "Mediterranean",
    color: "#b91c1c",
    description: "Dry sun-drenched summers, mild wet winters, and fire-adapted flora.",
  },
  "coastal-island": {
    id: "coastal-island",
    label: "Coastal & Island",
    shortLabel: "Coastal",
    color: "#0284c7",
    description: "Salt spray, oceanic currents, and isolated island evolution.",
  },
};

export const CONSERVATION_LABELS: Record<string, { label: string; color: string }> = {
  LC: { label: "Least Concern", color: "#2d6a4f" },
  NT: { label: "Near Threatened", color: "#a16207" },
  VU: { label: "Vulnerable", color: "#c2410c" },
  EN: { label: "Endangered", color: "#dc2626" },
  CR: { label: "Critically Endangered", color: "#7f1d1d" },
};
