import { Crosshair, PawPrint, Trees } from "lucide-react";
import { useEffect, useState } from "react";
import { AnatomyExplorer } from "../components/AnatomyExplorer";
import {
  ALL_SPECIES,
  ANATOMY_BY_FAMILY_ID,
  FAMILIES,
  getMediaForSpecies,
} from "../data";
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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
            <Crosshair className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
            Interactive Anatomy &amp; Evolution Lab
          </div>
          <h1 className="font-display mt-1 text-3xl font-bold text-[var(--text-primary)]">
            Click Different Parts to See Why Species Evolved That Way
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[var(--text-secondary)]">
            Choose any animal or tree lineage below, then click hotspots on the diagram—ears, claws, bark, leaves, trunk, or blossoms—to compare every regional variation side by side.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
          {(
            [
              { id: "all", label: "All 12" },
              { id: "animal", label: "Animals (6)", icon: PawPrint },
              { id: "tree", label: "Trees (6)", icon: Trees },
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
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                domainFilter === tab.id
                  ? "bg-[var(--text-primary)] text-[var(--bg-page)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Lineage Picker Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {visibleFamilies.map((fam) => {
          const firstMember = ALL_SPECIES.find((s) => s.familyId === fam.id);
          const cover = firstMember ? getMediaForSpecies(firstMember.id) : null;
          const active = selectedFamilyId === fam.id;
          return (
            <button
              key={fam.id}
              type="button"
              onClick={() => setSelectedFamilyId(fam.id)}
              className={`flex shrink-0 items-center gap-2.5 rounded-2xl border p-1.5 pr-3.5 text-left transition-all ${
                active
                  ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-page)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              }`}
            >
              {cover && (
                <img
                  src={cover.imagePath}
                  alt=""
                  className="h-9 w-9 shrink-0 rounded-xl object-cover"
                />
              )}
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold">
                  <span>{fam.name}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[9px] uppercase ${
                      active
                        ? "bg-black/15 text-[var(--bg-page)]"
                        : fam.domain === "tree"
                          ? "bg-[var(--accent-sky-soft)] text-[var(--accent-sky)]"
                          : "bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]"
                    }`}
                  >
                    {fam.domain}
                  </span>
                </div>
                <div className="text-[10px] opacity-75">4 clickable parts</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Hotspot Anatomy Component */}
      <AnatomyExplorer
        spec={activeSpec}
        initialPartId={selectedFamilyId === initialFamilyId ? initialPartId : null}
        onSelectSpecies={onSelectSpecies}
      />
    </div>
  );
}
