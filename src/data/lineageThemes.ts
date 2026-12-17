export interface LineageTheme {
  emoji: string;
  color: string;
  softBg: string;
  shortName: string;
}

export const LINEAGE_THEMES: Record<string, LineageTheme> = {
  otters: { emoji: "🦦", color: "#0f766e", softBg: "#ccfbf1", shortName: "Otters" },
  bears: { emoji: "🐻", color: "#f59e0b", softBg: "#fef3c7", shortName: "Bears" },
  cats: { emoji: "🦁", color: "#ff5c28", softBg: "#ffedd5", shortName: "Big Cats" },
  sharks: { emoji: "🦈", color: "#0077ff", softBg: "#dbeafe", shortName: "Sharks" },
  crocodilians: { emoji: "🐊", color: "#10b981", softBg: "#d1fae5", shortName: "Crocs" },
  elephants: { emoji: "🐘", color: "#f43f5e", softBg: "#ffe4e6", shortName: "Elephants" },
  snakes: { emoji: "🐍", color: "#8b5cf6", softBg: "#ede9fe", shortName: "Snakes" },
  eagles: { emoji: "🦅", color: "#2563eb", softBg: "#dbeafe", shortName: "Eagles" },
  wolves: { emoji: "🐺", color: "#4f46e5", softBg: "#e0e7ff", shortName: "Wolves" },
  primates: { emoji: "🦍", color: "#ea580c", softBg: "#ffedd5", shortName: "Apes" },
  deer: { emoji: "🦌", color: "#d97706", softBg: "#fef3c7", shortName: "Deer" },
  owls: { emoji: "🦉", color: "#6366f1", softBg: "#e0e7ff", shortName: "Owls" },
  foxes: { emoji: "🦊", color: "#f97316", softBg: "#ffedd5", shortName: "Foxes" },
  penguins: { emoji: "🐧", color: "#06b6d4", softBg: "#cffafe", shortName: "Penguins" },
  pines: { emoji: "🌲", color: "#0284c7", softBg: "#e0f2fe", shortName: "Pines" },
  eucalyptus: { emoji: "🌈", color: "#14b8a6", softBg: "#ccfbf1", shortName: "Eucalyptus" },
  baobabs: { emoji: "🌴", color: "#e11d48", softBg: "#ffe4e6", shortName: "Baobabs" },
  oaks: { emoji: "🌳", color: "#65a30d", softBg: "#ecfccb", shortName: "Oaks" },
  maples: { emoji: "🍁", color: "#ef4444", softBg: "#fee2e2", shortName: "Maples" },
  cherries: { emoji: "🌸", color: "#ec4899", softBg: "#fce7f3", shortName: "Cherries" },
};

export function getLineageTheme(familyId: string): LineageTheme {
  return (
    LINEAGE_THEMES[familyId] ?? {
      emoji: "🐾",
      color: "#ff5c28",
      softBg: "#ffedd5",
      shortName: familyId,
    }
  );
}
