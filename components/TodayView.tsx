"use client";

import Link from "next/link";
import { getExercise } from "../content/exercises";
import { sessions } from "../content/sessions";
import { getTheory } from "../content/theory";
import { weeks } from "../content/weeks";
import { isSessionDone, nextSession, partKey, partsDone, streak, useProgress, useToday, weekProgress } from "../lib/progress";

const SLOT = ["Warm-up", "New skill", "Piece"];

export default function TodayView() {
  const progress = useProgress();
  const session = nextSession(progress);
  const sessionsDone = sessions.filter((s) => isSessionDone(progress, s)).length;
  const todayStr = useToday();
  const days = streak(progress, todayStr);
  const practisedToday = todayStr !== null && progress.days.includes(todayStr);

  if (!session) {
    return (
      <div className="rounded-2xl border border-line bg-card p-6">
        <h1 className="font-serif text-3xl">You have finished weeks 1 to 4.</h1>
        <p className="mt-3 text-ink/80">That is the first checkpoint. The next weeks are outlined on the path page and will be written once you have tried these four.</p>
        <Link href="/path" className="mt-4 inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-semibold text-white">
          See the path
        </Link>
      </div>
    );
  }

  const week = weeks.find((w) => w.n === session.week)!;
  const started = partsDone(progress, session) > 0;
  const card = session.n === 1 ? getTheory(session.week) : undefined;
  const pct = Math.round(weekProgress(progress, week.n) * 100);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-line bg-card p-5 sm:p-7">
        <p className="text-sm text-muted">
          Week {week.n}: {week.title} · Session {session.n} of 6
        </p>
        <h1 data-testid="today-title" className="mt-1 font-serif text-3xl sm:text-4xl">
          {session.title}
        </h1>
        {card && (
          <p className="mt-3 text-sm">
            <span className="font-semibold text-accent">This week&apos;s idea:</span> {card.title.toLowerCase()}.
          </p>
        )}

        <ol className="mt-5 divide-y divide-line border-y border-line">
          {session.parts.map((part, i) => {
            const ex = getExercise(part.ex);
            const rec = progress.parts[partKey(session.id, i)];
            return (
              <li key={i} className="flex items-center gap-3 py-3">
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${rec ? "bg-good text-white" : "border border-line text-muted"}`}>{rec ? "✓" : i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted">{SLOT[i]}</span>
                  <span className="block truncate">{ex.title}</span>
                </span>
                <span className="shrink-0 text-sm tabular-nums text-muted">{part.bpm} bpm</span>
              </li>
            );
          })}
        </ol>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <Link href={`/lesson/${session.id}`} data-testid="start" className="inline-flex h-12 items-center rounded-full bg-accent px-6 text-base font-semibold text-white hover:bg-accent-dark">
            {started ? "Continue session" : "Start session"}
          </Link>
          <p className="text-sm text-muted">About 15 minutes.</p>
        </div>
      </section>

      <section className="grid grid-cols-3 gap-3 text-center">
        <Stat value={String(days)} label="day streak" note={practisedToday ? "Practised today" : days > 0 ? "Practise today to keep it" : "Starts with your first session"} />
        <Stat value={`${sessionsDone}`} label="sessions done" note={`of ${sessions.length} written`} />
        <Stat value={`${pct}%`} label={`of week ${week.n}`} note={week.track === "F" ? "Fingerstyle week" : "All-round week"} />
      </section>
    </div>
  );
}

function Stat({ value, label, note }: { value: string; label: string; note: string }) {
  return (
    <div className="rounded-2xl border border-line bg-card px-2 py-4">
      <p className="font-serif text-3xl tabular-nums">{value}</p>
      <p className="text-sm font-medium">{label}</p>
      <p className="mt-0.5 text-xs text-muted">{note}</p>
    </div>
  );
}
