"use client";

import Link from "next/link";
import { useState } from "react";
import { getExercise } from "../content/exercises";
import { sessions } from "../content/sessions";
import { getTheory } from "../content/theory";
import { weeks } from "../content/weeks";
import { completePart, isSessionDone, partKey, undoPart, useProgress } from "../lib/progress";
import { buildTex } from "../lib/tex";
import type { Session } from "../lib/types";
import TabPlayer from "./TabPlayer";
import TheoryCard from "./TheoryCard";

const SLOT = ["Warm-up", "New skill", "Piece"];
const MINUTES = ["2 min", "6 to 8 min", "5 min"];

export default function SessionView({ session }: { session: Session }) {
  const progress = useProgress();
  const firstOpen = session.parts.findIndex((_, i) => !progress.parts[partKey(session.id, i)]);
  const [open, setOpen] = useState<number | null>(null);
  const active = open ?? (firstOpen === -1 ? null : firstOpen);
  const [tempos, setTempos] = useState<Record<number, number>>({});

  const week = weeks.find((w) => w.n === session.week)!;
  const card = session.n === 1 ? getTheory(session.week) : undefined;
  const done = isSessionDone(progress, session);
  const idx = sessions.findIndex((s) => s.id === session.id);
  const next = sessions[idx + 1];

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm text-muted">
          <Link href="/path" className="underline-offset-2 hover:underline">
            Week {week.n}: {week.title}
          </Link>{" "}
          · Session {session.n} of 6
        </p>
        <h1 className="mt-1 font-serif text-3xl">{session.title}</h1>
      </header>

      {card && <TheoryCard card={card} showExample={false} />}

      <ol className="space-y-3">
        {session.parts.map((part, i) => {
          const ex = getExercise(part.ex);
          const rec = progress.parts[partKey(session.id, i)];
          const isOpen = active === i;
          const tempo = tempos[i] ?? part.bpm;
          return (
            <li key={i} data-testid="part" className={`rounded-2xl border bg-card ${isOpen ? "border-ink/40" : "border-line"}`}>
              <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center gap-3 px-4 py-4 text-left sm:px-5">
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${rec ? "bg-good text-white" : "border border-line text-muted"}`}>{rec ? "✓" : i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    {SLOT[i]} · {MINUTES[i]}
                  </span>
                  <span className="block truncate font-medium">{ex.title}</span>
                </span>
                <span className="shrink-0 text-sm tabular-nums text-muted">{part.bpm} bpm</span>
              </button>

              {isOpen && (
                <div className="space-y-4 border-t border-line px-4 pb-5 pt-4 sm:px-5">
                  {part.note && <p className="rounded-lg bg-paper px-3 py-2 text-sm font-medium">{part.note}</p>}
                  <p className="text-sm text-muted">{ex.summary}</p>
                  <ul className="list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed">
                    {ex.how.map((h, k) => (
                      <li key={k}>{h}</li>
                    ))}
                  </ul>
                  <TabPlayer
                    key={`${session.id}-${i}`}
                    tex={buildTex(ex)}
                    baseTempo={ex.baseTempo}
                    bpm={part.bpm}
                    targetTempo={ex.targetTempo}
                    bars={part.bars}
                    onTempoChange={(t) => setTempos((prev) => ({ ...prev, [i]: t }))}
                  />
                  <div className="flex flex-wrap items-center gap-3">
                    {rec ? (
                      <>
                        <p className="text-sm text-good">Done at {rec.bpm} bpm.</p>
                        <button type="button" onClick={() => undoPart(session.id, i)} className="text-sm text-muted underline underline-offset-2">
                          Undo
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          data-testid="done"
                          onClick={() => {
                            completePart(session.id, i, tempo);
                            setOpen(null);
                          }}
                          className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-semibold text-white hover:bg-ink/85"
                        >
                          Done at {tempo} bpm
                        </button>
                        <p className="text-sm text-muted">
                          Today&apos;s goal is {part.bpm} bpm, clean and relaxed. {ex.targetTempo > part.bpm ? `The exercise is learned at ${ex.targetTempo}.` : "That is the target tempo for this exercise."}
                        </p>
                      </>
                    )}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {done && (
        <div data-testid="session-complete" className="rounded-2xl border border-good/40 bg-good/10 p-5">
          <p className="font-serif text-xl">Session complete.</p>
          <p className="mt-1 text-sm text-ink/80">That is today&apos;s practice. Come back tomorrow for the next one, or carry on if your hands feel fresh.</p>
          {next ? (
            <Link href={`/lesson/${next.id}`} className="mt-3 inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-semibold text-white">
              Next: {next.title}
            </Link>
          ) : (
            <Link href="/path" className="mt-3 inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-semibold text-white">
              See the path
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
