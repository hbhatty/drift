import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { BIOMES, COUNTRIES, SPECIES_BY_ID, getMediaForSpecies } from "../data";
import { getLineageTheme } from "../data/lineageThemes";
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
  const stroke = "var(--text-primary)";
  const fill = `${accent}26`;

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

      {type === "wolf" && (
        <g stroke={stroke} strokeWidth="1.6" fill={fill} strokeLinejoin="round">
          <path d="M58 58 L54 34 L70 50 Z" />
          <path d="M70 52 L74 30 L84 52 Z" />
          <path d="M28 74 L56 58 L84 54 L92 80 L58 84 Z" />
          <path d="M84 68 C114 62 148 64 168 78 C174 94 168 116 150 120 L92 118 C78 108 76 86 84 68 Z" />
          <path d="M166 84 C190 88 206 106 196 130 C186 134 174 122 166 106 Z" />
          <path d="M92 116 L84 174 M106 116 L104 174 M144 118 L140 174 M158 116 L166 174" strokeWidth="5" strokeLinecap="round" />
        </g>
      )}

      {type === "otter" && (
        <g stroke={stroke} strokeWidth="1.8" fill={fill} strokeLinejoin="round">
          <circle cx="54" cy="70" r="15" />
          <circle cx="48" cy="56" r="4" />
          <circle cx="62" cy="57" r="4" />
          <path d="M36 73 Q42 78 48 75" fill="none" strokeWidth="1.4" />
          <path d="M64 68 C94 64 134 68 158 84 C166 96 164 114 148 122 L76 122 C62 116 56 96 64 68 Z" />
          <path d="M156 96 C182 96 206 106 218 118 C206 126 182 126 156 116 Z" />
          <path d="M78 120 L74 156 L86 158 L90 120 Z" />
          <path d="M132 122 L128 156 L142 158 L146 122 Z" />
        </g>
      )}

      {type === "croc" && (
        <g stroke={stroke} strokeWidth="1.6" fill={fill} strokeLinejoin="round">
          {/* Long jaws */}
          <path d="M18 92 L66 80 L84 82 L84 102 L22 102 Z" />
          {/* Armored torso */}
          <path d="M82 82 C106 76 136 78 156 88 L156 108 C134 114 104 114 82 104 Z" />
          {/* Heavy keeled tail */}
          <path d="M154 88 C182 90 206 96 226 102 C204 110 180 112 154 108 Z" />
          {/* Short sprawled legs */}
          <path d="M94 108 L86 130 L76 132 M142 108 L148 130 L160 132" fill="none" strokeWidth="4.5" strokeLinecap="round" />
          {/* Dorsal scute ridge */}
          <path d="M86 80 L96 76 L106 79 L116 76 L126 79 L136 77 L146 82 L166 87 L186 92" fill="none" stroke={accent} strokeOpacity="0.55" strokeWidth="1.4" />
        </g>
      )}

      {type === "shark" && (
        <g stroke={stroke} strokeWidth="1.6" fill={fill} strokeLinejoin="round">
          {/* Torpedo body + crescent tail */}
          <path d="M22 96 C46 74 96 66 154 82 L192 88 L216 54 L204 94 L214 134 L190 104 L152 110 C102 122 50 118 22 96 Z" />
          {/* Tall dorsal fin */}
          <path d="M106 72 L120 32 L138 76 Z" />
          {/* Pectoral fin */}
          <path d="M74 110 L96 150 L114 114 Z" />
          {/* Gill slits */}
          <path d="M62 90 L60 104 M68 90 L66 104 M74 90 L72 104" fill="none" stroke={accent} strokeOpacity="0.6" strokeWidth="1.4" />
        </g>
      )}

      {type === "eagle" && (
        <g stroke={stroke} strokeWidth="1.6" fill={fill} strokeLinejoin="round">
          {/* Hooked head & beak */}
          <circle cx="62" cy="50" r="14" />
          <path d="M48 48 C38 48 34 54 38 62 L50 56 Z" />
          {/* Sweeping soaring wings & body */}
          <path d="M74 52 C110 30 166 28 214 50 C186 78 152 96 118 106 L82 116 C64 102 62 72 74 52 Z" />
          {/* Tail fan */}
          <path d="M84 114 L52 148 L88 152 L106 118 Z" />
          {/* Talons */}
          <path d="M112 112 L116 164 M126 110 L132 164 M106 164 L124 168 M124 164 L142 168" fill="none" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}

      {type === "snake" && (
        <g stroke={stroke} strokeWidth="1.6" fill={fill} strokeLinejoin="round">
          {/* Coiled sinuous body */}
          <path
            d="M62 56 C46 56 46 84 82 88 C134 94 176 80 184 106 C192 132 142 144 96 140 C60 138 56 162 114 166 C158 168 188 162 204 152"
            fill="none"
            stroke={stroke}
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Raised striking head */}
          <ellipse cx="64" cy="48" rx="16" ry="10" fill={fill} />
          <path d="M48 50 L36 46 M48 50 L36 54" fill="none" stroke={accent} strokeWidth="1.4" />
        </g>
      )}

      {type === "elephant" && (
        <g stroke={stroke} strokeWidth="1.6" fill={fill} strokeLinejoin="round">
          {/* Dome head + trunk */}
          <path d="M56 54 C42 62 34 86 32 124 C32 142 38 154 46 150 C44 134 48 112 58 98 L82 96 L80 56 Z" />
          {/* Tusk */}
          <path d="M44 100 C28 110 22 118 16 114" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          {/* Huge ear */}
          <path d="M74 58 C96 54 108 72 100 100 C90 112 74 106 72 90 Z" />
          {/* Colossal body */}
          <path d="M80 62 C116 50 162 56 186 76 C194 96 190 124 174 130 L82 128 Z" />
          {/* Pillar legs */}
          <path d="M88 126 L86 174 L104 174 L106 126 Z M114 126 L112 174 L128 174 L130 126 Z M152 126 L150 174 L166 174 L168 126 Z M172 124 L172 174 L186 174 L186 124 Z" />
          {/* Tail */}
          <path d="M188 88 C200 106 202 124 198 140" fill="none" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {type === "primate" && (
        <g stroke={stroke} strokeWidth="1.6" fill={fill} strokeLinejoin="round">
          {/* Skull + sagittal dome */}
          <circle cx="116" cy="44" r="18" />
          {/* Broad shoulders & torso */}
          <path d="M90 66 C104 58 128 58 142 66 L138 128 L94 128 Z" />
          {/* Long powerful arms */}
          <path d="M92 70 C74 96 68 134 72 164 M140 70 C162 96 170 134 166 164" fill="none" strokeWidth="9" strokeLinecap="round" />
          {/* Legs */}
          <path d="M100 128 L94 174 M132 128 L138 174" fill="none" strokeWidth="10" strokeLinecap="round" />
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
  const theme = getLineageTheme(spec.familyId);
  const accent = "#0f766e";

  if (!activePart) return null;

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[0.95fr_1.35fr]">
      {/* LEFT: Bubbly Diagram with Clickable Hotspots */}
      <div className="bubbly-card flex flex-col p-5 lg:sticky lg:top-20">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-lg font-bold text-[var(--text-primary)]">
              {theme.emoji} Tap a body part
            </span>
            <span className="rounded-xl border border-[var(--border-subtle)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--accent-soft-text)]">
              {spec.parts.length} parts
            </span>
          </div>
          <p className="mt-1 text-xs font-semibold text-[var(--text-secondary)]">
            {spec.subtitle}
          </p>
        </div>

        <div className="relative my-4 aspect-[6/5] w-full overflow-hidden rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-muted)]">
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
                  style={
                    isActive
                      ? {
                          backgroundColor: "var(--accent-primary)",
                          color: "var(--accent-primary-text)",
                        }
                      : undefined
                  }
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--border-strong)] font-display text-sm font-bold shadow-[0_3px_0_var(--shadow-strong)] transition-transform ${
                    isActive
                      ? "scale-110"
                      : "bg-[var(--bg-surface)] text-[var(--text-primary)] hover:scale-105"
                  }`}
                >
                  {idx + 1}
                </span>
                <span
                  style={
                    isActive
                      ? {
                          backgroundColor: "var(--accent-primary)",
                          color: "var(--accent-primary-text)",
                        }
                      : undefined
                  }
                  className={`pointer-events-none absolute top-full left-1/2 mt-1 -translate-x-1/2 rounded-xl border border-[var(--border-strong)] px-2.5 py-0.5 text-[11px] font-extrabold whitespace-nowrap shadow-[0_2px_0_var(--shadow-strong)] ${
                    isActive
                      ? ""
                      : "bg-[var(--bg-surface)] text-[var(--text-primary)]"
                  }`}
                >
                  {part.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Clean Part Buttons */}
        <div className="grid grid-cols-2 gap-2">
          {spec.parts.map((part, idx) => {
            const isActive = part.id === activePart.id;
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => setActivePartId(part.id)}
                style={
                  isActive
                    ? {
                        backgroundColor: "var(--accent-primary)",
                        color: "var(--accent-primary-text)",
                      }
                    : undefined
                }
                className={`btn-push flex items-center gap-2 rounded-2xl px-3 py-2 text-left text-xs font-extrabold ${
                  isActive
                    ? ""
                    : "bg-[var(--bg-surface)] text-[var(--text-primary)]"
                }`}
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] font-display text-[11px] text-[var(--text-primary)]">
                  {idx + 1}
                </span>
                <span className="truncate">{part.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* RIGHT: Clean Evolution Cards */}
      <div className="bubbly-card flex flex-col p-5 sm:p-6">
        <div className="border-b-2 border-[var(--border-subtle)] pb-4">
          <span
            className="inline-block rounded-xl border border-[var(--border-strong)] px-3 py-0.5 text-xs font-extrabold"
            style={{
              backgroundColor: "var(--accent-soft)",
              color: "var(--accent-soft-text)",
            }}
          >
            🔍 {activePart.label}
          </span>
          <h2 className="font-display mt-2.5 text-2xl font-bold text-[var(--text-primary)]">
            {activePart.principleTitle}
          </h2>
          <p className="mt-1 text-sm font-semibold text-[var(--text-secondary)]">
            {activePart.principleSummary}
          </p>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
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
                className="bubbly-card-sm group flex flex-col p-3 text-left transition-transform hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={media.imagePath}
                    alt={sp.name}
                    className="h-14 w-16 shrink-0 rounded-xl border-2 border-[var(--border-strong)] object-cover"
                    style={
                      sp.imageObjectPosition
                        ? { objectPosition: sp.imageObjectPosition }
                        : undefined
                    }
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-display truncate text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-warm)]">
                        {sp.name}
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                    </div>
                    <div className="text-[11px] font-bold text-[var(--text-muted)]">
                      {country?.name} · {biome.shortLabel}
                    </div>
                  </div>
                </div>

                <div
                  className="mt-2.5 text-xs font-extrabold"
                  style={{ color: "var(--accent-primary)" }}
                >
                  {v.headline}
                </div>
                <p className="mt-1 text-xs leading-snug font-semibold text-[var(--text-secondary)]">
                  {v.whyEvolved}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
