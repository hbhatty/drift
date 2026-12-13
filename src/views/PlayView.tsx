import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Eye,
  Flame,
  Gamepad2,
  GitBranch,
  MapPin,
  RotateCcw,
  Sparkles,
  Trees,
  Trophy,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import { WorldMap } from "../components/WorldMap";
import { ALL_SPECIES, BIOMES, COUNTRIES, FAMILIES_BY_ID, getMediaForSpecies } from "../data";
import type { Domain, GameMode, JournalProgress, SpeciesEntry } from "../types";
import {
  type BiomeDetectiveQuestion,
  type MapGuessResult,
  type VariationShowdownQuestion,
  type WhereInWorldQuestion,
  generateBiomeDetectiveQuestions,
  generateVariationShowdownQuestions,
  generateWhereInWorldQuestions,
  scoreWhereInWorldGuess,
} from "../utils/gameEngine";
import { formatDistanceKm } from "../utils/geo";
import { getNaturalistRank } from "../utils/storage";

interface PlayViewProps {
  progress: JournalProgress;
  onFinishGame: (
    mode: GameMode,
    score: number,
    correct: number,
    answered: number,
    maxStreak: number,
    seenSpeciesIds: string[]
  ) => void;
  onSelectSpecies: (species: SpeciesEntry) => void;
}

type ActiveQuestion =
  | WhereInWorldQuestion
  | VariationShowdownQuestion
  | BiomeDetectiveQuestion;

interface GameSession {
  mode: GameMode;
  questions: ActiveQuestion[];
  index: number;
  score: number;
  streak: number;
  maxStreak: number;
  correctCount: number;
  cluesRevealed: number;
  answered: boolean;
  selectedOptionId: string | null;
  mapGuessResult: MapGuessResult | null;
  mapGuessedIso: string | null;
  seenIds: string[];
  finished: boolean;
}

export function PlayView({
  progress,
  onFinishGame,
  onSelectSpecies,
}: PlayViewProps) {
  const [scope, setScope] = useState<"all" | Domain>("all");
  const [roundCount, setRoundCount] = useState<number>(6);
  const [session, setSession] = useState<GameSession | null>(null);

  const pool = useMemo(() => {
    if (scope === "all") return ALL_SPECIES;
    return ALL_SPECIES.filter((s) => s.domain === scope);
  }, [scope]);

  const rank = getNaturalistRank(progress.discoveredIds.length);
  const accuracy =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0;

  function startMode(mode: GameMode) {
    let questions: ActiveQuestion[] = [];
    if (mode === "where-in-world") {
      questions = generateWhereInWorldQuestions(pool, roundCount);
    } else if (mode === "variation-showdown") {
      questions = generateVariationShowdownQuestions(pool, roundCount);
    } else {
      questions = generateBiomeDetectiveQuestions(ALL_SPECIES, roundCount);
    }

    if (questions.length === 0) return;

    setSession({
      mode,
      questions,
      index: 0,
      score: 0,
      streak: 0,
      maxStreak: 0,
      correctCount: 0,
      cluesRevealed: 0,
      answered: false,
      selectedOptionId: null,
      mapGuessResult: null,
      mapGuessedIso: null,
      seenIds: [],
      finished: false,
    });
  }

  function handleWhereInWorldGuess(isoNumeric: string) {
    if (!session || session.answered) return;
    const q = session.questions[session.index];
    if (q.kind !== "where-in-world") return;

    const result = scoreWhereInWorldGuess(
      q.species,
      isoNumeric,
      session.cluesRevealed,
      session.streak
    );
    const nextStreak = result.correct ? session.streak + 1 : 0;

    setSession({
      ...session,
      answered: true,
      mapGuessedIso: isoNumeric,
      mapGuessResult: result,
      score: session.score + result.points,
      streak: nextStreak,
      maxStreak: Math.max(session.maxStreak, nextStreak),
      correctCount: session.correctCount + (result.correct ? 1 : 0),
      seenIds: [...session.seenIds, q.species.id],
    });
  }

  function handleOptionGuess(speciesId: string) {
    if (!session || session.answered) return;
    const q = session.questions[session.index];
    if (q.kind === "where-in-world") return;

    const isCorrect = speciesId === q.correctSpeciesId;
    const nextStreak = isCorrect ? session.streak + 1 : 0;
    const points = isCorrect ? 100 + Math.min(session.streak * 15, 75) : 0;
    const newlySeen =
      q.kind === "biome-detective"
        ? [q.anchorSpecies.id, q.correctSpeciesId]
        : [q.correctSpeciesId];

    setSession({
      ...session,
      answered: true,
      selectedOptionId: speciesId,
      score: session.score + points,
      streak: nextStreak,
      maxStreak: Math.max(session.maxStreak, nextStreak),
      correctCount: session.correctCount + (isCorrect ? 1 : 0),
      seenIds: [...session.seenIds, ...newlySeen],
    });
  }

  function handleNextRound() {
    if (!session) return;
    const nextIndex = session.index + 1;
    if (nextIndex >= session.questions.length) {
      onFinishGame(
        session.mode,
        session.score,
        session.correctCount,
        session.questions.length,
        session.maxStreak,
        session.seenIds
      );
      setSession({ ...session, finished: true });
      return;
    }

    setSession({
      ...session,
      index: nextIndex,
      cluesRevealed: 0,
      answered: false,
      selectedOptionId: null,
      mapGuessResult: null,
      mapGuessedIso: null,
    });
  }

  // ==================== LOBBY VIEW ====================
  if (!session) {
    return (
      <div className="space-y-8">
        {/* Field Journal Banner */}
        <section className="surface-card rounded-3xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                <Gamepad2 className="h-3.5 w-3.5 text-[var(--accent-sky)]" />
                Visual Identification Challenges
              </div>
              <h1 className="font-display mt-1 text-3xl font-semibold text-[var(--text-primary)]">
                Train Your Naturalist Eye
              </h1>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Pinpoint native countries on the live world map, tell sibling variations apart, and pair animals with their homeland trees.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3">
              <Award className="h-8 w-8 text-[var(--accent-amber)]" />
              <div>
                <div className="text-[11px] font-semibold text-[var(--text-muted)] uppercase">
                  Field Rank
                </div>
                <div className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  {rank.title}
                </div>
                <div className="font-mono-data text-[11px] text-[var(--accent-sky)]">
                  {progress.discoveredIds.length}/{ALL_SPECIES.length} species logged
                </div>
              </div>
            </div>
          </div>

          {/* Stats Strip */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl bg-[var(--bg-muted)]/55 p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                <BookOpen className="h-3.5 w-3.5" />
                Field Journal
              </div>
              <div className="font-mono-data mt-1 text-lg font-bold">
                {Math.round((progress.discoveredIds.length / ALL_SPECIES.length) * 100)}%
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--bg-muted)]/55 p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                <Trophy className="h-3.5 w-3.5" />
                Accuracy
              </div>
              <div className="font-mono-data mt-1 text-lg font-bold">
                {progress.totalAnswered > 0 ? `${accuracy}%` : "—"}
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--bg-muted)]/55 p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                <Flame className="h-3.5 w-3.5" />
                Best Streak
              </div>
              <div className="font-mono-data mt-1 text-lg font-bold">
                {progress.bestStreak}
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--bg-muted)]/55 p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                <Sparkles className="h-3.5 w-3.5" />
                Games Played
              </div>
              <div className="font-mono-data mt-1 text-lg font-bold">
                {progress.gamesPlayed}
              </div>
            </div>
          </div>
        </section>

        {/* Session Configuration Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[var(--text-secondary)]">
              Species Deck:
            </span>
            {(
              [
                { id: "all", label: "All (Animals + Trees)" },
                { id: "animal", label: "Animals Only" },
                { id: "tree", label: "Trees Only" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setScope(opt.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  scope === opt.id
                    ? "bg-[var(--text-primary)] text-[var(--bg-page)]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[var(--text-secondary)]">
              Rounds:
            </span>
            {[5, 8, 12].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setRoundCount(n)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  roundCount === n
                    ? "bg-[var(--text-primary)] text-[var(--bg-page)]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Game Mode Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              mode: "where-in-world" as GameMode,
              title: "Where in the World?",
              badge: "Interactive Map",
              icon: Compass,
              accent: "#27272a",
              description:
                "Study a photo of a fox, oak, pine, or penguin—then click its native country directly on the world map or choose from 4 countries.",
              best: progress.bestScores["where-in-world"],
            },
            {
              mode: "variation-showdown" as GameMode,
              title: "Variation Showdown",
              badge: "Same-Family Visual Quiz",
              icon: GitBranch,
              accent: "#c26a1f",
              description:
                "Face 4 variations from the EXACT same family (e.g. 4 Maples or 4 Owls) and spot which one matches a bark, leaf, country, or scale clue.",
              best: progress.bestScores["variation-showdown"],
            },
            {
              mode: "biome-detective" as GameMode,
              title: "Homeland Pair Detective",
              badge: "Animals ↔ Trees",
              icon: Trees,
              accent: "#1d4ed8",
              description:
                "Connect flora and fauna by homeland: given an animal from Japan, Canada, or India, pick the native tree variation that shares its country.",
              best: progress.bestScores["biome-detective"],
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.mode}
                className="surface-card flex flex-col justify-between rounded-3xl p-6 transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-2xl text-white"
                      style={{ backgroundColor: card.accent }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-[var(--bg-muted)] px-2.5 py-1 text-[10px] font-semibold text-[var(--text-secondary)] uppercase">
                      {card.badge}
                    </span>
                  </div>
                  <h2 className="font-display mt-4 text-2xl font-semibold text-[var(--text-primary)]">
                    {card.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  <div className="text-xs text-[var(--text-muted)]">
                    Best:{" "}
                    <strong className="font-mono-data text-[var(--text-primary)]">
                      {card.best > 0 ? `${card.best} pts` : "—"}
                    </strong>
                  </div>
                  <button
                    type="button"
                    onClick={() => startMode(card.mode)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg-page)] hover:opacity-90"
                  >
                    Start Round
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ==================== FINISHED SUMMARY ====================
  if (session.finished) {
    const pct = Math.round(
      (session.correctCount / Math.max(1, session.questions.length)) * 100
    );
    const uniqueSeen = Array.from(new Set(session.seenIds));

    return (
      <div className="mx-auto max-w-2xl">
        <div className="surface-card rounded-3xl p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]">
            <Trophy className="h-8 w-8" />
          </div>
          <h2 className="font-display mt-4 text-3xl font-semibold text-[var(--text-primary)]">
            Expedition Complete!
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            You identified {session.correctCount} of {session.questions.length} variations ({pct}% accuracy) and logged {uniqueSeen.length} species into your Field Journal.
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-[var(--bg-muted)]/60 p-4">
              <div className="font-mono-data text-2xl font-bold text-[var(--accent-sky)]">
                {session.score}
              </div>
              <div className="text-xs text-[var(--text-muted)]">Total Points</div>
            </div>
            <div className="rounded-2xl bg-[var(--bg-muted)]/60 p-4">
              <div className="font-mono-data text-2xl font-bold text-[var(--text-primary)]">
                {pct}%
              </div>
              <div className="text-xs text-[var(--text-muted)]">Accuracy</div>
            </div>
            <div className="rounded-2xl bg-[var(--bg-muted)]/60 p-4">
              <div className="font-mono-data text-2xl font-bold text-[var(--accent-amber)]">
                {session.maxStreak}×
              </div>
              <div className="text-xs text-[var(--text-muted)]">Best Streak</div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => startMode(session.mode)}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-page)] hover:opacity-90"
            >
              <RotateCcw className="h-4 w-4" />
              Play Again
            </button>
            <button
              type="button"
              onClick={() => setSession(null)}
              className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
            >
              All Game Modes
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== ACTIVE ROUND ====================
  const currentQ = session.questions[session.index];
  const progressPct = ((session.index + (session.answered ? 1 : 0)) / session.questions.length) * 100;

  return (
    <div className="space-y-5">
      {/* Top HUD */}
      <div className="surface-card flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSession(null)}
            className="rounded-full border border-[var(--border-subtle)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            ← Modes
          </button>
          <span className="font-mono-data text-xs font-semibold text-[var(--text-primary)]">
            Round {session.index + 1} / {session.questions.length}
          </span>
        </div>

        <div className="hidden h-2 w-48 overflow-hidden rounded-full bg-[var(--bg-muted)] sm:block">
          <div
            className="h-full rounded-full bg-[var(--text-primary)] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold">
          <span className="flex items-center gap-1 text-[var(--accent-amber)]">
            <Flame className="h-4 w-4" />
            {session.streak} streak
          </span>
          <span className="font-mono-data rounded-full bg-[var(--bg-muted)] px-3 py-1 text-[var(--text-primary)]">
            {session.score} pts
          </span>
        </div>
      </div>

      {/* MODE 1: WHERE IN THE WORLD */}
      {currentQ.kind === "where-in-world" && (
        <div className="grid gap-5 lg:grid-cols-[0.95fr_1.35fr]">
          {/* Photo & Clues Column */}
          <div className="surface-card flex flex-col overflow-hidden rounded-3xl">
            <div className="relative aspect-[4/3] bg-[var(--bg-muted)]">
              <img
                src={getMediaForSpecies(currentQ.species.id).imagePath}
                alt="Mystery species"
                className="h-full w-full object-cover"
              />
              <div className="absolute top-3 left-3 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                {FAMILIES_BY_ID[currentQ.species.familyId]?.name} ·{" "}
                {currentQ.species.domain === "tree" ? "Tree Variation" : "Animal Species"}
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                {session.answered ? currentQ.species.name : "Where is this variation native?"}
              </h2>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {session.answered
                  ? `${currentQ.species.scientificName} · ${BIOMES[currentQ.species.biome].label}`
                  : "Click directly on the world map OR pick one of the 4 country buttons."}
              </p>

              {/* Progressive Clues */}
              <div className="mt-4 space-y-2">
                {currentQ.species.visualClues
                  .slice(0, session.answered ? 3 : session.cluesRevealed)
                  .map((clue, idx) => (
                    <div
                      key={clue}
                      className="rounded-xl bg-[var(--bg-muted)]/60 px-3 py-2 text-xs text-[var(--text-primary)]"
                    >
                      <strong className="text-[var(--accent-sky)]">Clue {idx + 1}:</strong>{" "}
                      {clue}
                    </div>
                  ))}

                {!session.answered && session.cluesRevealed < 3 && (
                  <button
                    type="button"
                    onClick={() =>
                      setSession({
                        ...session,
                        cluesRevealed: session.cluesRevealed + 1,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Reveal Visual Clue ({session.cluesRevealed}/3, -15 pts)
                  </button>
                )}
              </div>

              {/* Result Feedback */}
              {session.answered && session.mapGuessResult && (
                <div
                  className={`mt-4 rounded-2xl border p-3.5 text-xs ${
                    session.mapGuessResult.correct
                      ? "border-emerald-500/40 bg-emerald-500/10"
                      : "border-red-500/40 bg-red-500/10"
                  }`}
                >
                  <div className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
                    {session.mapGuessResult.correct ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        Spot on! +{session.mapGuessResult.points} pts
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-red-600" />
                        You picked {session.mapGuessResult.guessedCountryName} (
                        {formatDistanceKm(session.mapGuessResult.distanceKm)} away)
                      </>
                    )}
                  </div>
                  <p className="mt-1.5 leading-relaxed text-[var(--text-secondary)]">
                    <strong>
                      {COUNTRIES[currentQ.species.primaryCountry]?.flag}{" "}
                      {COUNTRIES[currentQ.species.primaryCountry]?.name}:
                    </strong>{" "}
                    {currentQ.species.whyItDiverged}
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectSpecies(currentQ.species)}
                      className="text-xs font-semibold text-[var(--accent-sky)] hover:underline"
                    >
                      Inspect Full Sheet
                    </button>
                    <button
                      type="button"
                      onClick={handleNextRound}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 py-1.5 text-xs font-semibold text-[var(--bg-page)]"
                    >
                      {session.index + 1 === session.questions.length
                        ? "Finish Expedition"
                        : "Next Round"}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Interactive World Map + 4 Quick Country Buttons */}
          <div className="space-y-4">
            <WorldMap
              mode="game"
              species={[currentQ.species]}
              interactive={!session.answered}
              correctCountryIsos={
                session.answered ? currentQ.species.nativeCountries : undefined
              }
              wrongCountryIso={
                session.answered &&
                session.mapGuessResult &&
                !session.mapGuessResult.correct
                  ? session.mapGuessedIso
                  : null
              }
              guessArc={
                session.answered &&
                session.mapGuessedIso &&
                COUNTRIES[session.mapGuessedIso] &&
                !session.mapGuessResult?.exactPrimary
                  ? {
                      from: COUNTRIES[session.mapGuessedIso].center,
                      to: currentQ.species.coordinates,
                    }
                  : null
              }
              onSelectCountry={(iso) => handleWhereInWorldGuess(iso)}
            />

            <div>
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-sky)]" />
                Quick Country Choices (or click anywhere on the map above)
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {currentQ.countryChoices.map((iso) => {
                  const c = COUNTRIES[iso];
                  if (!c) return null;
                  const isCorrect = currentQ.species.nativeCountries.includes(iso);
                  const isPicked = session.mapGuessedIso === iso;
                  let style =
                    "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]";
                  if (session.answered) {
                    if (isCorrect) {
                      style = "border-emerald-500 bg-emerald-500/15 font-semibold";
                    } else if (isPicked) {
                      style = "border-red-500 bg-red-500/15";
                    } else {
                      style = "border-[var(--border-subtle)] bg-[var(--bg-surface)] opacity-55";
                    }
                  }
                  return (
                    <button
                      key={iso}
                      type="button"
                      disabled={session.answered}
                      onClick={() => handleWhereInWorldGuess(iso)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition-all ${style}`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-lg">{c.flag}</span>
                        <span>{c.name}</span>
                      </span>
                      <span className="text-[11px] text-[var(--text-muted)]">
                        {c.region}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: VARIATION SHOWDOWN & MODE 3: BIOME DETECTIVE */}
      {(currentQ.kind === "variation-showdown" ||
        currentQ.kind === "biome-detective") && (
        <div className="space-y-5">
          {/* Prompt Banner */}
          <div className="surface-card rounded-3xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-4">
              {currentQ.kind === "biome-detective" && (
                <img
                  src={getMediaForSpecies(currentQ.anchorSpecies.id).imagePath}
                  alt={currentQ.anchorSpecies.name}
                  className="h-24 w-32 shrink-0 rounded-2xl object-cover shadow-sm"
                  style={
                    currentQ.anchorSpecies.imageObjectPosition
                      ? { objectPosition: currentQ.anchorSpecies.imageObjectPosition }
                      : undefined
                  }
                />
              )}
              <div className="min-w-0 flex-1">
                <div className="text-xs font-semibold tracking-wide text-[var(--accent-sky)] uppercase">
                  {currentQ.kind === "variation-showdown"
                    ? `${currentQ.familyName} Variation Showdown`
                    : `Homeland Pair · ${COUNTRIES[currentQ.targetCountryIso]?.flag} ${COUNTRIES[currentQ.targetCountryIso]?.name}`}
                </div>
                <h2 className="font-display mt-1 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                  {currentQ.prompt}
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {currentQ.subPrompt}
                </p>
              </div>
            </div>
          </div>

          {/* 4 Visual Photo Option Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {currentQ.options.map((opt) => {
              const isCorrect = opt.id === currentQ.correctSpeciesId;
              const isPicked = session.selectedOptionId === opt.id;
              let ring =
                "border-[var(--border-subtle)] hover:-translate-y-0.5 hover:border-[var(--border-strong)]";
              if (session.answered) {
                if (isCorrect) {
                  ring = "border-emerald-500 ring-2 ring-emerald-500/40";
                } else if (isPicked) {
                  ring = "border-red-500 ring-2 ring-red-500/35";
                } else {
                  ring = "border-[var(--border-subtle)] opacity-55";
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={session.answered}
                  onClick={() => handleOptionGuess(opt.id)}
                  className={`surface-card flex flex-col overflow-hidden rounded-2xl border text-left transition-all ${ring}`}
                >
                  <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[var(--bg-muted)]">
                    <img
                      src={getMediaForSpecies(opt.id).imagePath}
                      alt={opt.name}
                      className="absolute inset-0 h-full w-full object-cover"
                      style={
                        opt.imageObjectPosition
                          ? { objectPosition: opt.imageObjectPosition }
                          : undefined
                      }
                    />
                    {session.answered && isCorrect && (
                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Correct
                      </div>
                    )}
                    {session.answered && isPicked && !isCorrect && (
                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1 rounded-full bg-red-600 px-2.5 py-1 text-[11px] font-semibold text-white">
                        <XCircle className="h-3.5 w-3.5" />
                        Picked
                      </div>
                    )}
                  </div>

                  <div className="p-3.5">
                    <div className="font-display text-base font-semibold text-[var(--text-primary)]">
                      {opt.name}
                    </div>
                    <div className="font-mono-data text-[11px] italic text-[var(--text-muted)]">
                      {opt.scientificName}
                    </div>
                    {session.answered && (
                      <div className="mt-2 text-xs text-[var(--text-secondary)]">
                        {COUNTRIES[opt.primaryCountry]?.flag}{" "}
                        {COUNTRIES[opt.primaryCountry]?.name} ·{" "}
                        {opt.treeVisuals
                          ? `${opt.treeVisuals.maxHeightMeters}m · ${opt.treeVisuals.maxAgeYears}yr`
                          : `${opt.animalVisuals?.weightKg}kg`}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explanation & Next Round Bar */}
          {session.answered && (
            <div className="surface-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4">
              <p className="max-w-3xl text-sm text-[var(--text-primary)]">
                {currentQ.explanation}
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const winner = currentQ.options.find(
                      (o) => o.id === currentQ.correctSpeciesId
                    );
                    if (winner) onSelectSpecies(winner);
                  }}
                  className="text-xs font-semibold text-[var(--accent-forest)] hover:underline"
                >
                  Inspect Winner
                </button>
                <button
                  type="button"
                  onClick={handleNextRound}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-5 py-2 text-xs font-semibold text-[var(--bg-page)]"
                >
                  {session.index + 1 === session.questions.length
                    ? "Finish Expedition"
                    : "Next Round"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
