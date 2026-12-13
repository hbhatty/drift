import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { BIOMES, COUNTRIES, SPECIES_BY_ID, getMediaForSpecies } from "../data";
import type { FamilyAnatomySpec, SpeciesEntry } from "../types";

interface AnatomyExplorerProps {
  spec: FamilyAnatomySpec;
  initialPartId?: string | null;
  onSelectSpecies: (species: SpeciesEntry) => void;
}

function AnatomyPlateSvg({
  type,
  accent,
}: {
  type: FamilyAnatomySpec["diagramType"];
  accent: string;
}) {
  const stroke = "rgba(242, 239, 233, 0.28)";
  const fill = "rgba(242, 239, 233, 0.04)";

  return (
    <svg viewBox="0 0 240 200" className="h-full w-full" aria-hidden="true">
      {/* Subtle hairline baseline */}
      <line
        x1="20"
        y1="176"
        x2="220"
        y2="176"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="1"
      />

      {type === "fox" && (
        <g stroke={stroke} strokeWidth="1.6" fill={fill} strokeLinejoin="round">
          <path d="M58 66 L52 34 L72 56 Z" />
          <path d="M72 58 L74 30 L86 58 Z" />
          <path d="M32 76 L58 62 L86 60 L92 84 L62 88 Z" />
          <path d="M84 74 C112 68 144 68 164 82 C170 96 164 118 146 122 L92 120 C78 112 76 92 84 74 Z" />
          <path d="M162 88 C192 80 212 96 206 122 C196 144 176 144 162 120 Z" />
          <path d="M92 118 L86 174 M106 118 L104 174 M142 120 L138 174 M156 118 L162 174" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      )}

      {type === "bear" && (
        <g stroke={stroke} strokeWidth="1.6" fill={fill} strokeLinejoin="round">
          <circle cx="58" cy="58" r="6" />
          <circle cx="72" cy="56" r="6" />
          <path d="M32 82 L50 64 L78 60 L88 92 L58 98 L34 92 Z" />
          <path d="M78 66 C100 50 124 54 148 64 C172 72 184 96 178 124 L78 126 Z" />
          <path d="M84 124 L80 174 L94 174 L98 124 Z" />
          <path d="M106 124 L104 174 L118 174 L120 124 Z" />
          <path d="M144 124 L140 174 L154 174 L158 124 Z" />
          <path d="M164 122 L162 174 L176 174 L178 122 Z" />
        </g>
      )}

      {type === "cat" && (
        <g stroke={stroke} strokeWidth="1.6" fill={fill} strokeLinejoin="round">
          <path d="M46 54 L44 38 L58 48 Z" />
          <path d="M62 48 L66 36 L74 52 Z" />
          <circle cx="56" cy="64" r="18" />
          <path d="M72 64 C104 62 142 64 166 76 C174 92 168 112 152 114 L82 112 C70 104 68 82 72 64 Z" />
          <path d="M166 84 C194 74 214 88 210 116 C206 134 196 142 212 150" fill="none" strokeWidth="6" strokeLinecap="round" />
          <path d="M84 110 L78 174 M98 110 L96 174 M142 112 L136 174 M156 112 L162 174" strokeWidth="5.5" strokeLinecap="round" />
        </g>
      )}

      {type === "owl" && (
        <g stroke={stroke} strokeWidth="1.6" fill={fill} strokeLinejoin="round">
          <path d="M98 40 L88 22 L108 34 Z" />
          <path d="M142 40 L152 22 L132 34 Z" />
          <ellipse cx="120" cy="54" rx="28" ry="22" />
          <circle cx="109" cy="52" r="7" fill="none" stroke={accent} strokeOpacity="0.6" />
          <circle cx="131" cy="52" r="7" fill="none" stroke={accent} strokeOpacity="0.6" />
          <path d="M117 58 L120 64 L123 58 Z" fill={accent} fillOpacity="0.5" />
          <path d="M92 72 C80 102 86 142 120 156 C154 142 160 102 148 72 Z" />
          <path d="M110 154 L108 174 M130 154 L132 174" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M100 174 L116 174 M124 174 L140 174" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {type === "deer" && (
        <g stroke={stroke} strokeWidth="1.6" fill={fill} strokeLinejoin="round">
          <path
            d="M64 46 C54 30 40 24 32 16 M52 34 L48 18 M68 44 C76 28 88 24 94 14 M78 32 L80 16"
            fill="none"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path d="M34 72 L58 52 L74 54 L84 86 L68 92 L58 76 L38 78 Z" />
          <path d="M80 80 C112 72 148 72 170 84 C178 98 174 118 158 122 L88 120 C76 112 74 96 80 80 Z" />
          <path d="M90 118 L86 174 M102 118 L102 174 M148 120 L144 174 M162 118 L166 174" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {type === "penguin" && (
        <g stroke={stroke} strokeWidth="1.6" fill={fill} strokeLinejoin="round">
          <circle cx="120" cy="40" r="18" />
          <path d="M136 36 L154 42 L136 46 Z" />
          <path d="M104 54 C88 84 86 132 102 160 L138 160 C154 132 152 84 136 54 Z" />
          <path d="M98 70 C82 94 82 118 92 134" fill="none" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M142 70 C158 94 158 118 148 134" fill="none" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M108 160 L102 174 L118 174 M132 160 L128 174 L144 174" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {(type === "maple" || type === "oak" || type === "cherry") && (
        <g stroke={stroke} strokeWidth="1.6" fill={fill} strokeLinejoin="round">
          <path d="M108 176 C112 148 112 122 110 96 L130 96 C128 122 128 148 134 176 Z" />
          <path d="M116 106 L82 78 M124 106 L158 78 M120 98 L120 62" fill="none" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="120" cy="60" r="44" />
          <circle cx="84" cy="76" r="28" />
          <circle cx="156" cy="76" r="28" />
        </g>
      )}

      {type === "pine" && (
        <g stroke={stroke} strokeWidth="1.6" fill={fill} strokeLinejoin="round">
          <path d="M113 176 L116 56 L124 56 L127 176 Z" />
          <ellipse cx="120" cy="46" rx="56" ry="20" />
          <ellipse cx="92" cy="70" rx="34" ry="12" />
          <ellipse cx="150" cy="68" rx="36" ry="12" />
        </g>
      )}

      {type === "eucalyptus" && (
        <g stroke={stroke} strokeWidth="1.6" fill={fill} strokeLinejoin="round">
          <path d="M111 176 L114 48 L126 48 L129 176 Z" />
          <path d="M115 112 Q108 126 113 142 M125 96 Q132 112 126 128" fill="none" stroke={accent} strokeOpacity="0.65" strokeWidth="1.5" />
          <ellipse cx="120" cy="52" rx="48" ry="28" />
          <ellipse cx="92" cy="68" rx="26" ry="16" />
          <ellipse cx="148" cy="66" rx="26" ry="16" />
        </g>
      )}

      {type === "baobab" && (
        <g stroke={stroke} strokeWidth="1.6" fill={fill} strokeLinejoin="round">
          <path d="M90 176 C80 140 84 96 102 64 L138 64 C156 96 160 140 150 176 Z" />
          <path
            d="M106 64 L72 40 M114 62 L98 28 M126 62 L142 28 M134 64 L168 40"
            fill="none"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <ellipse cx="120" cy="34" rx="54" ry="16" />
        </g>
      )}
    </svg>
  );
}

export function AnatomyExplorer({
  spec,
  initialPartId,
  onSelectSpecies,
}: AnatomyExplorerProps) {
  const [activePartId, setActivePartId] = useState<string>(
    initialPartId && spec.parts.some((p) => p.id === initialPartId)
      ? initialPartId
      : spec.parts[0]?.id ?? ""
  );

  useEffect(() => {
    if (initialPartId && spec.parts.some((p) => p.id === initialPartId)) {
      setActivePartId(initialPartId);
    } else {
      setActivePartId(spec.parts[0]?.id ?? "");
    }
  }, [spec, initialPartId]);

  const activePart =
    spec.parts.find((p) => p.id === activePartId) ?? spec.parts[0];
  const isTree = ["maple", "oak", "pine", "eucalyptus", "baobab", "cherry"].includes(
    spec.diagramType
  );
  const accent = isTree ? "var(--accent-tree)" : "var(--accent-warm)";

  if (!activePart) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.4fr]">
      {/* LEFT: Minimal Natural History Plate with Clickable Hotspots */}
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          {spec.subtitle}
        </p>

        <div className="relative aspect-[6/5] w-full overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <AnatomyPlateSvg type={spec.diagramType} accent={accent} />

          {spec.parts.map((part, idx) => {
            const isActive = part.id === activePart.id;
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => setActivePartId(part.id)}
                style={{ left: `${part.x}%`, top: `${part.y}%` }}
                aria-label={`Inspect ${part.label}`}
                aria-pressed={isActive}
                className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full border font-mono-data text-xs font-medium transition-all ${
                    isActive
                      ? "scale-110 border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-page)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-page)]/90 text-[var(--text-primary)] hover:scale-105 hover:border-[var(--text-primary)]"
                  }`}
                >
                  {idx + 1}
                </span>
                <span
                  className={`pointer-events-none absolute top-full left-1/2 mt-1 -translate-x-1/2 rounded border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${
                    isActive
                      ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-page)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-page)]/95 text-[var(--text-secondary)]"
                  }`}
                >
                  {part.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Clean numbered index below diagram */}
        <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {spec.parts.map((part, idx) => {
            const isActive = part.id === activePart.id;
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => setActivePartId(part.id)}
                className={`flex w-full items-center justify-between py-2.5 text-left text-xs transition-colors ${
                  isActive
                    ? "font-semibold text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span>
                  <span className="font-mono-data mr-2 opacity-60">0{idx + 1}</span>
                  {part.label}
                </span>
                {isActive && (
                  <span className="font-mono-data text-[10px]" style={{ color: accent }}>
                    Selected
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* RIGHT: Editorial Evolution Notes for the Selected Part */}
      <div className="space-y-6">
        <div className="border-b border-[var(--border-subtle)] pb-5">
          <div className="font-mono-data text-xs" style={{ color: accent }}>
            Part · {activePart.label}
          </div>
          <h2 className="font-display mt-1 text-2xl font-normal text-[var(--text-primary)] sm:text-3xl">
            {activePart.principleTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {activePart.principleSummary}
          </p>
        </div>

        <div className="divide-y divide-[var(--border-subtle)]">
          {activePart.variations.map((v) => {
            const sp = SPECIES_BY_ID[v.speciesId];
            if (!sp) return null;
            const media = getMediaForSpecies(sp.id);
            const country = COUNTRIES[sp.primaryCountry];
            const biome = BIOMES[sp.biome];

            return (
              <button
                key={sp.id}
                type="button"
                onClick={() => onSelectSpecies(sp)}
                className="group flex w-full items-start gap-4 py-4 text-left transition-colors hover:bg-[var(--bg-surface)] sm:px-2"
              >
                <img
                  src={media.imagePath}
                  alt={sp.name}
                  className="h-16 w-20 shrink-0 rounded border border-[var(--border-subtle)] object-cover"
                  style={
                    sp.imageObjectPosition
                      ? { objectPosition: sp.imageObjectPosition }
                      : undefined
                  }
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-lg font-medium text-[var(--text-primary)] group-hover:underline">
                        {sp.name}
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">
                        {country?.name} · {biome.shortLabel}
                      </span>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--text-primary)]" />
                  </div>
                  <div
                    className="mt-1 text-xs font-medium"
                    style={{ color: accent }}
                  >
                    {v.headline}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {v.whyEvolved}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
