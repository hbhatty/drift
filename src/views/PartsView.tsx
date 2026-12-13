import { useEffect, useState } from "react";
import { AnatomyExplorer } from "../components/AnatomyExplorer";
import { ANATOMY_BY_FAMILY_ID, FAMILIES } from "../data";
import { getLineageTheme } from "../data/lineageThemes";
import type { Domain, SpeciesEntry } from "../types";

interface PartsViewProps {
  initialFamilyId?: string | null;
  initialPartId?: string | null;
  onSelectSpecies: (species: SpeciesEntry) => void;
}

export function PartsView({
  initialFamilyId,
  initialPartId,
  onSelectSpecies,
}: PartsViewProps) {
  const [domainFilter, setDomainFilter] = useState<"all" | Domain>("all");
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>(
    initialFamilyId && ANATOMY_BY_FAMILY_ID[initialFamilyId]
      ? initialFamilyId
      : "sharks"
  );

  useEffect(() => {
    if (initialFamilyId && ANATOMY_BY_FAMILY_ID[initialFamilyId]) {
      setSelectedFamilyId(initialFamilyId);
      setDomainFilter("all");
    }
  }, [initialFamilyId]);

  const visibleFamilies =
    domainFilter === "all"
      ? FAMILIES
      : FAMILIES.filter((f) => f.domain === domainFilter);

  const activeSpec =
    ANATOMY_BY_FAMILY_ID[selectedFamilyId] ?? ANATOMY_BY_FAMILY_ID["sharks"];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            🔍 Tap a Part, See How It Evolved!
          </h1>
          <p className="mt-1 text-sm font-semibold text-[var(--text-secondary)]">
            Pick any animal or tree below and click its parts to compare how different countries mutated it.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {(
            [
              { id: "all", label: "All 19" },
              { id: "animal", label: "🦁 Animals" },
              { id: "tree", label: "🌳 Trees" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setDomainFilter(tab.id);
                if (tab.id !== "all") {
                  const first = FAMILIES.find((f) => f.domain === tab.id);
                  if (
                    first &&
                    FAMILIES.find((f) => f.id === selectedFamilyId)?.domain !==
                      tab.id
                  ) {
                    setSelectedFamilyId(first.id);
                  }
                }
              }}
              className={`btn-push rounded-2xl px-3.5 py-1.5 text-xs font-extrabold ${
                domainFilter === tab.id
                  ? "bg-[#1b1826] text-white dark:bg-white dark:text-[#1b1826]"
                  : "bg-[var(--bg-surface)] text-[var(--text-primary)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bubbly Emoji Lineage Shelf */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {visibleFamilies.map((fam) => {
          const t = getLineageTheme(fam.id);
          const active = selectedFamilyId === fam.id;
          return (
            <button
              key={fam.id}
              type="button"
              onClick={() => setSelectedFamilyId(fam.id)}
              style={active ? { backgroundColor: t.color } : undefined}
              className={`flex shrink-0 items-center gap-1.5 rounded-2xl border-2 px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                active
                  ? "border-[var(--border-strong)] text-white shadow-[0_3px_0_var(--border-strong)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span>{t.emoji}</span>
              <span>{t.shortName}</span>
            </button>
          );
        })}
      </div>

      <AnatomyExplorer
        spec={activeSpec}
        initialPartId={selectedFamilyId === initialFamilyId ? initialPartId : null}
        onSelectSpecies={onSelectSpecies}
      />
    </div>
  );
}
