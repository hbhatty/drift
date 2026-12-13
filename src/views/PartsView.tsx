import { useEffect, useState } from "react";
import { AnatomyExplorer } from "../components/AnatomyExplorer";
import { ANATOMY_BY_FAMILY_ID, FAMILIES } from "../data";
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
      : "foxes"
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
    ANATOMY_BY_FAMILY_ID[selectedFamilyId] ?? ANATOMY_BY_FAMILY_ID["foxes"];

  return (
    <div className="space-y-8">
      {/* Editorial Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div>
          <h1 className="font-display text-4xl font-normal text-[var(--text-primary)]">
            Anatomy &amp; Evolution by Part
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
            Click different parts of an animal or tree to see how each feature evolved differently across countries and climates.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs">
          {(
            [
              { id: "all", label: "All" },
              { id: "animal", label: "Animals" },
              { id: "tree", label: "Trees" },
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
              className={`transition-colors ${
                domainFilter === tab.id
                  ? "font-semibold text-[var(--text-primary)] underline underline-offset-4"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quiet Text Lineage Index */}
      <div className="flex items-center gap-x-5 gap-y-2 overflow-x-auto pb-1 text-sm">
        {visibleFamilies.map((fam) => {
          const active = selectedFamilyId === fam.id;
          return (
            <button
              key={fam.id}
              type="button"
              onClick={() => setSelectedFamilyId(fam.id)}
              className={`shrink-0 whitespace-nowrap transition-colors ${
                active
                  ? "font-medium text-[var(--text-primary)] underline decoration-2 underline-offset-6"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {fam.name}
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
