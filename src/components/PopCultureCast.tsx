import { getPopCultureForSpecies } from "../data";
import type { MediaMedium } from "../data/popCulture";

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
    <div className="mt-2 flex flex-wrap items-center gap-1.5">
      {shown.map((c) => {
        const st = MEDIUM_STYLE[c.medium];
        return (
          <span
            key={`${c.character}-${c.work}`}
            className="inline-flex items-center gap-1 rounded-xl border-[1.5px] border-[#1b1826] bg-[#fff7ed] px-2 py-0.5 text-[11px] font-extrabold text-[#1b1826] dark:bg-[#2a243d] dark:text-white"
          >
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
        <span className="rounded-xl bg-[var(--bg-muted)] px-2 py-0.5 text-[10px] font-extrabold text-[var(--text-muted)]">
          +{extra} more
        </span>
      )}
    </div>
  );
}

export function PopCulturePanel({ speciesId }: { speciesId: string }) {
  const cast = getPopCultureForSpecies(speciesId);
  if (cast.length === 0) return null;

  return (
    <div className="rounded-2xl border-2 border-[var(--border-strong)] bg-[#fff7ed] p-4 shadow-[0_3px_0_var(--border-strong)] dark:bg-[#262038]">
      <div className="flex items-center justify-between gap-2">
        <span className="font-display text-lg font-bold text-[var(--text-primary)]">
          🎬 Played By / Famous Characters
        </span>
        <span className="rounded-full border border-[#1b1826] bg-[#facc15] px-2.5 py-0.5 text-[10px] font-extrabold text-[#1b1826]">
          POP CULTURE
        </span>
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        {cast.map((c) => {
          const st = MEDIUM_STYLE[c.medium];
          return (
            <div
              key={`${c.character}-${c.work}`}
              className="rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] p-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="font-display text-base font-bold text-[var(--text-primary)]">
                  {c.character}
                </span>
                <span
                  className="rounded-lg border border-[#1b1826] px-2 py-0.5 text-[10px] font-extrabold uppercase"
                  style={{ backgroundColor: st.bg, color: st.text }}
                >
                  {c.medium}
                </span>
              </div>
              <div className="text-xs font-extrabold text-[var(--accent-warm)]">
                {c.work}
              </div>
              <p className="mt-1 text-xs leading-snug font-semibold text-[var(--text-secondary)]">
                {c.note}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
