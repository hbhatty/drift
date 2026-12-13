import { X } from "lucide-react";
import { useState } from "react";
import { getCharacterImagePath, getPopCultureForSpecies } from "../data";
import type { MediaMedium, PopCultureCharacter } from "../data/popCulture";

const MEDIUM_STYLE: Record<MediaMedium, { bg: string; text: string }> = {
  Anime: { bg: "#ec4899", text: "#ffffff" },
  Movie: { bg: "#0077ff", text: "#ffffff" },
  Series: { bg: "#8b5cf6", text: "#ffffff" },
  Game: { bg: "#10b981", text: "#ffffff" },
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
    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
      {shown.map((c) => {
        const st = MEDIUM_STYLE[c.medium];
        const img = getCharacterImagePath(c.id);
        return (
          <span
            key={c.id}
            className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-[#1b1826] bg-[#fff7ed] py-0.5 pr-2.5 pl-1 text-[11px] font-extrabold text-[#1b1826] shadow-[0_2px_0_#1b1826] dark:bg-[#2a243d] dark:text-white"
          >
            {img && (
              <img
                src={img}
                alt={c.character}
                loading="lazy"
                className="h-6 w-6 shrink-0 rounded-full border-[1.5px] border-[#1b1826] bg-white object-cover object-top"
              />
            )}
            <span
              className="rounded px-1 py-0.2 text-[9px] font-black uppercase"
              style={{ backgroundColor: st.bg, color: st.text }}
            >
              {c.medium}
            </span>
            <span>{c.character}</span>
            <span className="font-semibold opacity-65">({c.work})</span>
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
    <div className="rounded-2xl border-2 border-[var(--border-strong)] bg-[#fff7ed] p-4 shadow-[0_3px_0_var(--border-strong)] dark:bg-[#262038]">
      <div className="flex items-center justify-between gap-2">
        <span className="font-display text-lg font-bold text-[var(--text-primary)]">
          🎬 Played By / Famous Characters
        </span>
        <span className="rounded-full border border-[#1b1826] bg-[#facc15] px-2.5 py-0.5 text-[10px] font-extrabold text-[#1b1826]">
          TAP PIC TO ZOOM
        </span>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {cast.map((c) => {
          const st = MEDIUM_STYLE[c.medium];
          const img = getCharacterImagePath(c.id);
          return (
            <div
              key={c.id}
              className="flex items-start gap-3 rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] p-3"
            >
              {img && (
                <button
                  type="button"
                  onClick={() => setZoomed(c)}
                  title={`Zoom ${c.character}`}
                  className="group relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-[var(--border-strong)] bg-[#f8fafc] shadow-[0_2px_0_var(--border-strong)] transition-transform hover:scale-105"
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
                  <span className="font-display text-base leading-tight font-bold text-[var(--text-primary)]">
                    {c.character}
                  </span>
                  <span
                    className="rounded-lg border border-[#1b1826] px-2 py-0.5 text-[10px] font-extrabold uppercase"
                    style={{ backgroundColor: st.bg, color: st.text }}
                  >
                    {c.medium}
                  </span>
                </div>
                <div className="mt-0.5 text-xs font-extrabold text-[var(--accent-warm)]">
                  {c.work}
                </div>
                <p className="mt-1 text-xs leading-snug font-semibold text-[var(--text-secondary)]">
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
              className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#1b1826] bg-white text-[#1b1826] hover:bg-[#ffedd5]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-[var(--border-strong)] bg-[#f8fafc]">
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
                <span
                  className="rounded-lg border border-[#1b1826] px-2 py-0.5 text-[10px] font-extrabold uppercase"
                  style={{
                    backgroundColor: MEDIUM_STYLE[zoomed.medium].bg,
                    color: MEDIUM_STYLE[zoomed.medium].text,
                  }}
                >
                  {zoomed.medium}
                </span>
              </div>
              <div className="text-xs font-extrabold text-[var(--accent-warm)]">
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
