import { ArrowRight, ExternalLink, X } from "lucide-react";
import { useEffect } from "react";
import { FAMILIES_BY_ID, SPECIES_BY_ID, getMediaForSpecies } from "../data";
import type { ExtinctSpeciesEntry, SpeciesEntry } from "../types";
import { evaluateExtinctPower, getExtinctMedia } from "../utils/powerRanking";
import { PopCulturePanel } from "./PopCultureCast";

interface ExtinctDetailModalProps {
  extinct: ExtinctSpeciesEntry | null;
  onClose: () => void;
  onSelectLivingSpecies: (species: SpeciesEntry) => void;
}

export function ExtinctDetailModal({
  extinct,
  onClose,
  onSelectLivingSpecies,
}: ExtinctDetailModalProps) {
  useEffect(() => {
    if (!extinct) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [extinct, onClose]);

  if (!extinct) return null;

  const media = getExtinctMedia(extinct.id);
  const power = evaluateExtinctPower(extinct);
  const family = FAMILIES_BY_ID[extinct.familyId];
  const closestLiving = SPECIES_BY_ID[extinct.closestLivingId];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${extinct.name} extinct specimen sheet`}
    >
      <div
        className="editorial-modal relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 w-full overflow-hidden bg-[var(--bg-muted)] sm:h-72">
          {media ? (
            <img
              src={media.imagePath}
              alt={extinct.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <div className="font-mono-data text-xs text-[var(--accent-fossil)] uppercase">
                Fossil Specimen · {extinct.epoch}
              </div>
              <div className="font-display mt-2 text-2xl italic text-[var(--text-secondary)]">
                {extinct.scientificName}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close extinct specimen sheet"
            className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-md bg-black/70 text-white hover:bg-black"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {media && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-6 py-2 text-[11px] text-[var(--text-muted)]">
            <span>
              Image: {media.author} ({media.license})
            </span>
            <a
              href={media.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] hover:underline"
            >
              Source <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        )}

        <div className="space-y-6 p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
            <div>
              <div className="font-mono-data text-xs text-[var(--accent-fossil)]">
                Extinct · {extinct.eraLabel} · {family?.name}
              </div>
              <h2 className="font-display mt-1 text-3xl font-normal text-[var(--text-primary)]">
                {extinct.name}
              </h2>
              <p className="font-display text-sm italic text-[var(--text-muted)]">
                {extinct.scientificName}
              </p>
            </div>

            <div className="text-right">
              <div className="font-mono-data text-2xl font-medium text-[var(--text-primary)]">
                {power.overall}{" "}
                <span className="text-sm text-[var(--accent-fossil)]">
                  ({power.tier})
                </span>
              </div>
              <div className="text-[11px] text-[var(--text-muted)]">
                Power score
              </div>
            </div>
          </div>

          <div className="grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <div className="text-xs text-[var(--text-muted)]">Ancient range</div>
              <div className="mt-0.5 text-[var(--text-primary)]">
                {extinct.regionLabel}
              </div>
            </div>
            <div>
              <div className="text-xs text-[var(--text-muted)]">Estimated scale</div>
              <div className="font-mono-data mt-0.5 text-xs text-[var(--text-primary)]">
                {extinct.sizeHeadline}
              </div>
            </div>
          </div>

          <div className="grid gap-3 border-y border-[var(--border-subtle)] py-4 sm:grid-cols-2">
            {power.statLabels.map((label, idx) => (
              <div key={label}>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-secondary)]">{label}</span>
                  <span className="font-mono-data text-[var(--text-primary)]">
                    {power.stats[idx]}/100
                  </span>
                </div>
                <div className="mt-1.5 h-[3px] bg-[var(--bg-muted)]">
                  <div
                    className="h-full bg-[var(--accent-fossil)]"
                    style={{ width: `${power.stats[idx]}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <div className="text-xs font-medium text-[var(--text-muted)]">
                Why it dominated
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                {extinct.whyItDominated}
              </p>
            </div>
            <div>
              <div className="text-xs font-medium text-[var(--text-muted)]">
                Why it went extinct
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {extinct.whyItVanished}
              </p>
            </div>
          </div>

          <PopCulturePanel speciesId={extinct.id} />

          {closestLiving && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onSelectLivingSpecies(closestLiving);
              }}
              className="flex w-full items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5 text-left hover:opacity-85"
            >
              <div className="flex items-center gap-3">
                <img
                  src={getMediaForSpecies(closestLiving.id).imagePath}
                  alt={closestLiving.name}
                  className="h-12 w-14 shrink-0 rounded object-cover"
                />
                <div>
                  <div className="text-xs text-[var(--text-muted)]">
                    Closest living relative
                  </div>
                  <div className="font-display text-base text-[var(--text-primary)]">
                    {closestLiving.name}
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
