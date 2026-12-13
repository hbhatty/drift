import type { AdaptationScores, CanopyShape, LeafShape, SpeciesEntry } from "../types";

interface TreeCanopyProps {
  shape: CanopyShape;
  foliageColor: string;
  trunkColor: string;
  size?: number;
}

export function TreeCanopySilhouette({
  shape,
  foliageColor,
  trunkColor,
  size = 112,
}: TreeCanopyProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className="shrink-0"
      aria-hidden="true"
    >
      {/* Subtle ground line */}
      <line x1="16" y1="108" x2="104" y2="108" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" />

      {shape === "dome" && (
        <g>
          <path d="M55 108 L57 62 L63 62 L65 108 Z" fill={trunkColor} />
          <path d="M60 72 L45 58 M60 68 L76 56" stroke={trunkColor} strokeWidth="3" strokeLinecap="round" />
          <circle cx="60" cy="46" r="28" fill={foliageColor} fillOpacity="0.92" />
          <circle cx="40" cy="54" r="18" fill={foliageColor} fillOpacity="0.88" />
          <circle cx="80" cy="54" r="18" fill={foliageColor} fillOpacity="0.88" />
        </g>
      )}

      {shape === "umbrella" && (
        <g>
          <path d="M56 108 L58 46 L62 46 L64 108 Z" fill={trunkColor} />
          <path d="M60 55 L42 40 M60 55 L78 40" stroke={trunkColor} strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="60" cy="36" rx="44" ry="15" fill={foliageColor} fillOpacity="0.94" />
          <ellipse cx="44" cy="32" rx="22" ry="10" fill={foliageColor} fillOpacity="0.85" />
          <ellipse cx="76" cy="33" rx="20" ry="9" fill={foliageColor} fillOpacity="0.85" />
        </g>
      )}

      {shape === "weeping" && (
        <g>
          <path d="M55 108 C56 80 57 62 60 44 C63 62 64 80 65 108 Z" fill={trunkColor} />
          <path
            d="M24 92 C24 44 36 22 60 22 C84 22 96 44 96 92 C88 84 82 94 74 88 C68 95 52 95 46 88 C38 94 32 84 24 92 Z"
            fill={foliageColor}
            fillOpacity="0.88"
          />
          <path
            d="M34 42 Q32 68 30 88 M46 34 Q44 64 43 87 M60 32 L60 88 M74 34 Q76 64 77 87 M86 42 Q88 68 90 88"
            stroke="#ffffff"
            strokeOpacity="0.28"
            strokeWidth="1.4"
            fill="none"
          />
        </g>
      )}

      {shape === "bottle" && (
        <g>
          {/* Swollen baobab trunk */}
          <path
            d="M44 108 C40 86 42 58 50 42 L70 42 C78 58 80 86 76 108 Z"
            fill={trunkColor}
          />
          <path
            d="M52 43 L34 28 M56 42 L48 22 M64 42 L72 22 M68 43 L86 28"
            stroke={trunkColor}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <ellipse cx="60" cy="24" rx="34" ry="11" fill={foliageColor} fillOpacity="0.88" />
        </g>
      )}

      {shape === "columnar" && (
        <g>
          <path d="M56 108 L58 26 L62 26 L64 108 Z" fill={trunkColor} />
          <ellipse cx="60" cy="36" rx="22" ry="26" fill={foliageColor} fillOpacity="0.92" />
          <ellipse cx="52" cy="54" rx="18" ry="14" fill={foliageColor} fillOpacity="0.85" />
          <ellipse cx="69" cy="52" rx="18" ry="14" fill={foliageColor} fillOpacity="0.85" />
        </g>
      )}

      {shape === "sculpted-bonsai" && (
        <g>
          <path
            d="M50 108 C52 84 68 78 64 56 C62 46 52 44 48 36"
            fill="none"
            stroke={trunkColor}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M62 66 C74 62 82 58 88 52 M56 54 C42 54 34 52 28 48"
            fill="none"
            stroke={trunkColor}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <ellipse cx="48" cy="32" rx="20" ry="9" fill={foliageColor} fillOpacity="0.94" />
          <ellipse cx="32" cy="48" rx="18" ry="8" fill={foliageColor} fillOpacity="0.9" />
          <ellipse cx="86" cy="50" rx="19" ry="8" fill={foliageColor} fillOpacity="0.9" />
          <ellipse cx="66" cy="40" rx="16" ry="7" fill={foliageColor} fillOpacity="0.84" />
        </g>
      )}

      {shape === "gnarled-ancient" && (
        <g>
          <path
            d="M54 108 C46 84 68 74 58 50 C52 38 66 30 74 24"
            fill="none"
            stroke={trunkColor}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M56 76 C40 68 32 58 26 44 M60 58 C76 54 84 46 92 38"
            fill="none"
            stroke={trunkColor}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <ellipse cx="30" cy="44" rx="14" ry="8" fill={foliageColor} fillOpacity="0.9" />
          <ellipse cx="74" cy="26" rx="16" ry="9" fill={foliageColor} fillOpacity="0.92" />
          <ellipse cx="88" cy="40" rx="14" ry="8" fill={foliageColor} fillOpacity="0.88" />
        </g>
      )}

      {shape === "vase-spreading" && (
        <g>
          <path d="M54 108 L57 68 L63 68 L66 108 Z" fill={trunkColor} />
          <path
            d="M58 72 C46 58 32 52 20 50 M62 72 C74 58 88 52 100 50 M60 68 L60 44"
            fill="none"
            stroke={trunkColor}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <ellipse cx="60" cy="42" rx="46" ry="18" fill={foliageColor} fillOpacity="0.9" />
          <ellipse cx="32" cy="50" rx="22" ry="12" fill={foliageColor} fillOpacity="0.84" />
          <ellipse cx="88" cy="50" rx="22" ry="12" fill={foliageColor} fillOpacity="0.84" />
        </g>
      )}
    </svg>
  );
}

export function LeafShapeGlyph({
  shape,
  color,
  size = 44,
}: {
  shape: LeafShape;
  color: string;
  size?: number;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className="shrink-0" aria-hidden="true">
      {shape === "palmate-maple" && (
        <path
          d="M24 43 L24 33 L12 34 L15 26 L7 21 L16 18 L14 10 L21 15 L24 5 L27 15 L34 10 L32 18 L41 21 L33 26 L36 34 L24 33"
          fill={color}
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      )}
      {shape === "lobed-oak" && (
        <path
          d="M24 44 L24 38 C17 38 14 34 17 30 C12 28 11 23 16 20 C12 17 13 11 19 11 C20 6 28 6 29 11 C35 11 36 17 32 20 C37 23 36 28 31 30 C34 34 31 38 24 38 Z"
          fill={color}
        />
      )}
      {shape === "needle-cluster" && (
        <g stroke={color} strokeWidth="2.4" strokeLinecap="round">
          <line x1="24" y1="42" x2="24" y2="6" />
          <line x1="24" y1="38" x2="10" y2="12" />
          <line x1="24" y1="38" x2="38" y2="12" />
          <line x1="24" y1="38" x2="16" y2="8" />
          <line x1="24" y1="38" x2="32" y2="8" />
        </g>
      )}
      {shape === "lanceolate-gum" && (
        <path
          d="M24 44 C24 44 17 31 18 19 C19 10 24 5 26 5 C28 5 31 12 30 22 C29 33 24 44 24 44 Z"
          fill={color}
        />
      )}
      {shape === "compound-baobab" && (
        <g fill={color}>
          <ellipse cx="24" cy="14" rx="4.2" ry="9" />
          <ellipse cx="14" cy="20" rx="3.8" ry="8" transform="rotate(-38 14 20)" />
          <ellipse cx="34" cy="20" rx="3.8" ry="8" transform="rotate(38 34 20)" />
          <ellipse cx="16" cy="30" rx="3.3" ry="6.5" transform="rotate(-70 16 30)" />
          <ellipse cx="32" cy="30" rx="3.3" ry="6.5" transform="rotate(70 32 30)" />
          <line x1="24" y1="26" x2="24" y2="44" stroke={color} strokeWidth="2.2" />
        </g>
      )}
      {shape === "serrated-blossom" && (
        <path
          d="M24 43 L24 37 C15 35 12 24 16 15 C19 9 24 5 24 5 C24 5 29 9 32 15 C36 24 33 35 24 37 Z"
          fill={color}
        />
      )}
      {shape === "spiny-evergreen" && (
        <path
          d="M24 43 L24 37 C16 36 14 29 14 22 C14 14 18 7 24 6 C30 7 34 14 34 22 C34 29 32 36 24 37 Z"
          fill={color}
        />
      )}
    </svg>
  );
}

export function AdaptationMeters({ scores }: { scores: AdaptationScores }) {
  const rows = [
    { label: "Cold Tolerance", value: scores.cold, color: "#3b82f6" },
    { label: "Heat Tolerance", value: scores.heat, color: "#ea580c" },
    { label: "Altitude / Wind", value: scores.altitudeOrWind, color: "#6366f1" },
    { label: "Drought / Scarcity", value: scores.droughtOrScarcity, color: "#ca8a04" },
  ];

  return (
    <div className="space-y-2.5">
      {rows.map((r) => (
        <div key={r.label}>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="font-medium text-[var(--text-secondary)]">{r.label}</span>
            <span className="font-mono-data text-[11px] font-semibold text-[var(--text-primary)]">
              {r.value}/100
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-muted)]">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${r.value}%`, backgroundColor: r.color }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ScaleComparisonStrip({ species }: { species: SpeciesEntry[] }) {
  const allTrees = species.every((s) => s.domain === "tree");
  const allAnimals = species.every((s) => s.domain === "animal");

  if (allTrees) {
    const maxVal = Math.max(
      12,
      ...species.map((s) => s.treeVisuals?.maxHeightMeters ?? 10)
    );
    const humanPct = Math.max(2, (1.8 / maxVal) * 100);

    return (
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
            True-to-Scale Canopy Height Comparison
          </span>
          <span className="font-mono-data text-[11px] text-[var(--text-muted)]">
            1.8 m human reference shown at left
          </span>
        </div>
        <div className="flex h-44 items-end justify-around gap-4 border-b-2 border-[var(--border-strong)] px-2">
          {/* Human reference */}
          <div className="flex h-full w-20 flex-col items-center justify-end">
            <div
              className="w-3 rounded-t bg-[var(--text-muted)]/60"
              style={{ height: `${Math.max(humanPct, 5)}%` }}
              title="1.8 m human reference"
            />
          </div>

          {species.map((s) => {
            const h = s.treeVisuals?.maxHeightMeters ?? 15;
            const pct = Math.max(14, (h / maxVal) * 100);
            const foliage = s.treeVisuals?.seasonalPalette.summer ?? "#2d6a4f";
            const trunk = s.treeVisuals?.barkColors[0] ?? "#6b5444";
            return (
              <div
                key={s.id}
                className="flex h-full min-w-0 flex-1 flex-col items-center justify-end"
              >
                <span className="mb-1 font-mono-data text-xs font-semibold text-[var(--text-primary)]">
                  {h} m
                </span>
                <div
                  className="flex items-end justify-center transition-all duration-500"
                  style={{ height: `${Math.min(82, pct)}%` }}
                >
                  <TreeCanopySilhouette
                    shape={s.treeVisuals?.canopyShape ?? "dome"}
                    foliageColor={foliage}
                    trunkColor={trunk}
                    size={Math.max(44, Math.round((pct / 100) * 116))}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-2 flex items-start justify-around gap-4 px-2">
          <span className="w-20 text-center font-mono-data text-[10px] text-[var(--text-muted)]">
            Human (1.8m)
          </span>
          {species.map((s) => (
            <span
              key={s.id}
              className="min-w-0 flex-1 truncate text-center text-xs font-medium text-[var(--text-primary)]"
            >
              {s.name}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (allAnimals) {
    const maxCm = Math.max(
      175,
      ...species.map((s) => Math.max(s.animalVisuals?.heightCm ?? 40, s.animalVisuals?.bodyLengthCm ?? 60))
    );

    return (
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
            True-to-Scale Height & Mass Comparison
          </span>
          <span className="font-mono-data text-[11px] text-[var(--text-muted)]">
            Compared to 175 cm human height
          </span>
        </div>
        <div className="space-y-3">
          {/* Human baseline */}
          <div className="flex items-center gap-3">
            <span className="w-32 shrink-0 text-xs text-[var(--text-muted)]">
              Human Reference
            </span>
            <div className="flex-1">
              <div
                className="h-3 rounded-full bg-[var(--text-muted)]/35"
                style={{ width: `${Math.min(100, (175 / maxCm) * 100)}%` }}
              />
            </div>
            <span className="w-24 shrink-0 text-right font-mono-data text-xs text-[var(--text-muted)]">
              175 cm · 70 kg
            </span>
          </div>

          {species.map((s) => {
            const cm = Math.max(
              s.animalVisuals?.heightCm ?? 40,
              s.animalVisuals?.bodyLengthCm ?? 60
            );
            const kg = s.animalVisuals?.weightKg ?? 1;
            const pct = Math.max(8, (cm / maxCm) * 100);
            const swatch = s.animalVisuals?.coatColors[0] ?? "#c26a1f";
            return (
              <div key={s.id} className="flex items-center gap-3">
                <span className="w-32 shrink-0 truncate text-xs font-semibold text-[var(--text-primary)]">
                  {s.name}
                </span>
                <div className="flex-1">
                  <div
                    className="h-4 rounded-full border border-[var(--border-strong)] transition-all duration-500"
                    style={{ width: `${pct}%`, backgroundColor: swatch }}
                  />
                </div>
                <span className="w-24 shrink-0 text-right font-mono-data text-xs font-semibold text-[var(--text-primary)]">
                  {cm} cm · {kg} kg
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
}
