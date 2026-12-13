import {
  ArrowRight,
  Clock,
  ExternalLink,
  MapPin,
  Skull,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { useEffect } from "react";
import { FAMILIES_BY_ID, SPECIES_BY_ID, getMediaForSpecies } from "../data";
import type { ExtinctSpeciesEntry, PowerTier, SpeciesEntry } from "../types";
import { evaluateExtinctPower, getExtinctMedia } from "../utils/powerRanking";

interface ExtinctDetailModalProps {
  extinct: ExtinctSpeciesEntry | null;
  onClose: () => void;
  onSelectLivingSpecies: (species: SpeciesEntry) => void;
}

const TIER_STYLES: Record<PowerTier, string> = {
  "S+": "bg-amber-400 text-zinc-950",
  S: "bg-rose-500 text-white",
  A: "bg-sky-400 text-zinc-950",
  B: "bg-zinc-300 text-zinc-950",
  C: "bg-zinc-700 text-zinc-100",
};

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${extinct.name} extinct specimen sheet`}
    >
      <div
        className="surface-elevated relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-violet-500/30"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Hero */}
        <div className="relative h-60 w-full overflow-hidden bg-[#12101a] sm:h-72">
          {media ? (
            <img
              src={media.imagePath}
              alt={extinct.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-950/60 via-zinc-950 to-zinc-900 p-6 text-center">
              <Skull className="h-12 w-12 text-violet-300/60" />
              <div className="font-mono-data mt-2 text-xs tracking-widest text-violet-300/80 uppercase">
                Fossil Record Specimen · {extinct.epoch}
              </div>
              <div className="mt-1 text-xs italic text-zinc-400">
                {extinct.scientificName}
              </div>
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />

          <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-violet-600/90 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                <Skull className="h-3.5 w-3.5" />
                EXTINCT · {extinct.epoch}
              </span>
              <span className="rounded-full bg-black/65 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                {family?.name}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close extinct specimen sheet"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white hover:bg-black/85"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="absolute right-5 bottom-4 left-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-violet-200">
                <Clock className="h-3.5 w-3.5" />
                <span>{extinct.eraLabel}</span>
              </div>
              <h2 className="font-display mt-0.5 text-2xl font-bold text-white sm:text-3xl">
                {extinct.name}
              </h2>
              <p className="font-mono-data text-xs italic text-zinc-300">
                {extinct.scientificName}
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-black/75 px-3.5 py-2 backdrop-blur-sm">
              <span
                className={`rounded-lg px-2 py-0.5 font-mono-data text-sm font-extrabold ${TIER_STYLES[power.tier]}`}
              >
                {power.tier}
              </span>
              <div className="text-right">
                <div className="font-mono-data text-lg leading-none font-bold text-white">
                  {power.overall}
                </div>
                <div className="text-[9px] tracking-wider text-zinc-400 uppercase">
                  Power
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Media Attribution */}
        {media && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-muted)]/45 px-5 py-2 text-[11px] text-[var(--text-muted)]">
            <span>
              Image: <strong className="text-[var(--text-secondary)]">{media.author}</strong> ({media.license})
            </span>
            <a
              href={media.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[var(--accent-sky)] hover:underline"
            >
              Wikimedia / Wikipedia Source <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        )}

        <div className="space-y-5 p-5 sm:p-6">
          {/* Quick Meta */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-muted)] uppercase">
                <MapPin className="h-3.5 w-3.5 text-violet-400" />
                Ancient Range
              </div>
              <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {extinct.regionLabel}
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-muted)] uppercase">
                <Trophy className="h-3.5 w-3.5 text-amber-400" />
                Estimated Scale
              </div>
              <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {extinct.sizeHeadline}
              </div>
            </div>
          </div>

          {/* 4-Stat Power Breakdown */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
                Power Rating Breakdown
              </span>
              <span className="text-xs font-semibold text-amber-400">
                {power.signatureEdge}
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {power.statLabels.map((label, idx) => (
                <div key={label}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-[var(--text-secondary)]">{label}</span>
                    <span className="font-mono-data font-bold text-[var(--text-primary)]">
                      {power.stats[idx]}/100
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-muted)]">
                    <div
                      className="h-full rounded-full bg-violet-400"
                      style={{ width: `${power.stats[idx]}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Why It Dominated + Why It Vanished */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-amber-400 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Why It Dominated
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                {extinct.whyItDominated}
              </p>
            </div>
            <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-violet-300 uppercase">
                <Skull className="h-3.5 w-3.5" />
                Why It Went Extinct
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                {extinct.whyItVanished}
              </p>
            </div>
          </div>

          {/* Closest Living Relative */}
          {closestLiving && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onSelectLivingSpecies(closestLiving);
              }}
              className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-left transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="flex items-center gap-3">
                <img
                  src={getMediaForSpecies(closestLiving.id).imagePath}
                  alt={closestLiving.name}
                  className="h-12 w-14 shrink-0 rounded-xl object-cover"
                />
                <div>
                  <div className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    Closest Living Counterpart
                  </div>
                  <div className="font-display text-sm font-bold text-[var(--text-primary)]">
                    {closestLiving.name}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {closestLiving.variationTagline}
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
