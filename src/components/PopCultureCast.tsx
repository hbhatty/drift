import { X } from "lucide-react";
import { useState } from "react";
import { getCharacterImagePath, getPopCultureForSpecies } from "../data";
import type { MediaMedium, PopCultureCharacter } from "../data/popCulture";

const MEDIUM_LABEL: Record<MediaMedium, string> = {
  Anime: "ANIME",
  Movie: "MOVIE",
  Series: "SERIES",
  Game: "GAME",
};

export function PopCultureStrip({
  speciesId,
  maxItems = 2,
}: {
  speciesId: string;
  maxItems?: number;
}) {
  const cast = getPopCultureForSpecies(speciesId);
  if (cast.length === 0) return null;

  const shown = cast.slice(0, maxItems);
  const extra = cast.length - shown.length;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {shown.map((c) => {
        const img = getCharacterImagePath(c.id);
        return (
          <span
            key={c.id}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--accent-warm-soft)] py-0.5 pr-2.5 pl-1 text-[11px] font-extrabold text-[var(--accent-warm-text)]"
          >
            {img && (
              <img
                src={img}
                alt={c.character}
                loading="lazy"
                className="h-6 w-6 shrink-0 rounded-full border border-[var(--border-strong)] bg-white object-cover object-top"
              />
            )}
            <span>{c.character}</span>
            <span className="font-semibold opacity-75">({c.work})</span>
          </span>
        );
      })}
      {extra > 0 && (
        <span className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2 py-0.5 text-[10px] font-extrabold text-[var(--text-muted)]">
          +{extra} more
        </span>
      )}
    </div>
  );
}

export function PopCulturePanel({ speciesId }: { speciesId: string }) {
  const cast = getPopCultureForSpecies(speciesId);
  const [zoomed, setZoomed] = useState<PopCultureCharacter | null>(null);

  if (cast.length === 0) return null;

  const zoomedImg = zoomed ? getCharacterImagePath(zoomed.id) : null;

  return (
    <div className="space-y-3 border-t border-[var(--border-subtle)] pt-6">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
          🎬 Famous characters
        </h3>
        <span className="text-[11px] text-[var(--text-muted)]">
          Tap a portrait to zoom
        </span>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        {cast.map((c) => {
          const img = getCharacterImagePath(c.id);
          return (
            <div
              key={c.id}
              className="flex items-start gap-3.5 rounded-2xl bg-[var(--bg-muted)] p-3.5"
            >
              {img && (
                <button
                  type="button"
                  onClick={() => setZoomed(c)}
                  title={`Zoom ${c.character}`}
                  className="group relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-white transition-transform hover:scale-105"
                >
                  <img
                    src={img}
                    alt={`${c.character} (${c.work})`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </button>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                    {c.character}
                  </span>
                  <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-soft-text)]">
                    {MEDIUM_LABEL[c.medium]}
                  </span>
                </div>
                <div className="mt-0.5 text-xs font-medium text-[var(--accent-primary)]">
                  {c.work}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {c.note}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Zoom Preview */}
      {zoomed && zoomedImg && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setZoomed(null)}
        >
          <div
            className="bubbly-card relative w-full max-w-sm overflow-hidden bg-[var(--bg-surface)] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomed(null)}
              aria-label="Close character zoom"
              className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-[var(--border-strong)] bg-white">
              <img
                src={zoomedImg}
                alt={`${zoomed.character} (${zoomed.work})`}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="mt-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {zoomed.character}
                </h4>
                <span className="rounded-lg bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-extrabold text-[var(--accent-soft-text)] uppercase">
                  {MEDIUM_LABEL[zoomed.medium]}
                </span>
              </div>
              <div className="text-xs font-extrabold text-[var(--accent-primary)]">
                {zoomed.work}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed font-semibold text-[var(--text-secondary)]">
                {zoomed.note}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
