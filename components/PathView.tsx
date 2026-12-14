"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { sessions } from "../content/sessions";
import { checkpoints, weeks } from "../content/weeks";
import { exportProgress, importProgress, isSessionDone, nextSession, partsDone, quizScore, resetProgress, useProgress, weekProgress } from "../lib/progress";

const TRACK = { F: "Fingerstyle", A: "All-round", "F+A": "Both" } as const;

export default function PathView() {
  const progress = useProgress();
  const current = nextSession(progress);
  const fileInput = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string | null>(null);

  function download() {
    const blob = new Blob([exportProgress()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "fingerstyle-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function upload(file: File | undefined) {
    if (!file) return;
    try {
      importProgress(await file.text());
      setMessage("Progress restored from file.");
    } catch {
      setMessage("That file could not be read as a progress backup.");
    }
  }

  return (
    <div className="space-y-4">
      <header className="mb-6">
        <h1 className="font-serif text-3xl sm:text-4xl">The 16-week path</h1>
        <p className="mt-2 text-ink/80">Odd weeks are fingerstyle, even weeks are all-round playing. Each week has six short sessions and one theory idea. Move on when the tempos feel comfortable, not when the calendar says so.</p>
      </header>

      {weeks.map((w) => {
        const ss = sessions.filter((s) => s.week === w.n);
        const pct = Math.round(weekProgress(progress, w.n) * 100);
        const quiz = quizScore(progress, w.n);
        const checkpoint = checkpoints.find((c) => c.afterWeek === w.n);
        return (
          <div key={w.n} className="space-y-4">
            <section data-testid="week" className={`rounded-2xl border bg-card p-5 ${current?.week === w.n ? "border-ink/40" : "border-line"} ${w.written ? "" : "opacity-80"}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-serif text-xl">
                  <span className="text-muted">Week {w.n}</span> {w.title}
                </h2>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${w.track === "A" ? "bg-ink/10 text-ink" : "bg-accent/15 text-accent-dark"}`}>{TRACK[w.track]}</span>
              </div>
              <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[5rem_1fr]">
                <dt className="font-semibold text-muted">Play</dt>
                <dd>{w.play}</dd>
                <dt className="font-semibold text-muted">Theory</dt>
                <dd>{w.theory}</dd>
                <dt className="font-semibold text-muted">Piece</dt>
                <dd>{w.piece}</dd>
              </dl>

              {w.written ? (
                <>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                      <div className="h-full rounded-full bg-good" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs tabular-nums text-muted">
                      {pct}% · quiz {quiz.correct}/{quiz.total}
                    </span>
                  </div>
                  <ol className="mt-3 grid gap-2 sm:grid-cols-2">
                    {ss.map((s) => {
                      const done = isSessionDone(progress, s);
                      const isCurrent = current?.id === s.id;
                      const some = partsDone(progress, s);
                      return (
                        <li key={s.id}>
                          <Link href={`/lesson/${s.id}`} className={`flex min-h-11 items-center gap-2.5 rounded-lg border px-3 py-2 text-sm transition hover:border-ink ${isCurrent ? "border-accent bg-accent/5" : "border-line"}`}>
                            <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${done ? "bg-good text-white" : isCurrent ? "bg-accent text-white" : "border border-line text-muted"}`}>{done ? "✓" : s.n}</span>
                            <span className="flex-1 truncate">{s.title}</span>
                            {!done && some > 0 && <span className="text-xs text-muted">{some}/3</span>}
                            {isCurrent && <span className="text-xs font-semibold text-accent">Next</span>}
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                </>
              ) : (
                <p className="mt-4 text-xs font-medium uppercase tracking-wider text-muted">Outline · sessions not written yet</p>
              )}
            </section>

            {checkpoint && (
              <section data-testid="checkpoint" className="rounded-2xl border border-accent/40 bg-accent/5 p-5">
                <h2 className="font-serif text-xl">Checkpoint: after week {checkpoint.afterWeek}</h2>
                <p className="mt-2 text-sm">{checkpoint.playing}</p>
                <p className="mt-2 text-sm">
                  <span className="font-semibold">Theory:</span> {checkpoint.theory}
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">Songs to go and learn at this level</p>
                <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm">
                  {checkpoint.songs.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        );
      })}

      <section className="mt-8 rounded-2xl border border-line bg-card p-5">
        <h2 className="font-serif text-xl">Your progress data</h2>
        <p className="mt-1 text-sm text-ink/80">Progress is stored in this browser only. Save a backup file to move it to another device or keep it safe.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={download} className="h-11 rounded-full border border-ink px-4 text-sm font-medium hover:bg-paper">
            Save backup
          </button>
          <button type="button" onClick={() => fileInput.current?.click()} className="h-11 rounded-full border border-ink px-4 text-sm font-medium hover:bg-paper">
            Restore from backup
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm("Clear all progress in this browser? This cannot be undone unless you have a backup file.")) {
                resetProgress();
                setMessage("Progress cleared.");
              }
            }}
            className="h-11 rounded-full px-4 text-sm font-medium text-red-700 hover:bg-red-50"
          >
            Clear progress
          </button>
          <input ref={fileInput} type="file" accept="application/json" className="hidden" onChange={(e) => upload(e.target.files?.[0])} />
        </div>
        {message && <p className="mt-2 text-sm text-muted">{message}</p>}
      </section>
    </div>
  );
}
