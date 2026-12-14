"use client";

import { useSyncExternalStore } from "react";
import { sessions } from "../content/sessions";
import { theory } from "../content/theory";
import type { Session } from "./types";

export type Progress = {
  /** "w1s1:0" -> when it was completed and at what tempo */
  parts: Record<string, { at: string; bpm: number }>;
  /** "w1:0" -> index of the chosen option */
  quiz: Record<string, number>;
  /** Local dates (YYYY-MM-DD) on which something was completed */
  days: string[];
};

const KEY = "fingerstyle-progress-v1";
const EMPTY: Progress = { parts: {}, quiz: {}, days: [] };

let cache: Progress = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function normalise(raw: unknown): Progress {
  const r = (raw ?? {}) as Partial<Progress>;
  return {
    parts: r.parts && typeof r.parts === "object" ? r.parts : {},
    quiz: r.quiz && typeof r.quiz === "object" ? r.quiz : {},
    days: Array.isArray(r.days) ? r.days.filter((d) => typeof d === "string") : [],
  };
}

function read(): Progress {
  if (!loaded) {
    loaded = true;
    try {
      const raw = window.localStorage.getItem(KEY);
      cache = raw ? normalise(JSON.parse(raw)) : EMPTY;
    } catch {
      cache = EMPTY;
    }
  }
  return cache;
}

function write(next: Progress) {
  cache = next;
  loaded = true;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage may be unavailable (private mode); progress then lasts for this visit only.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      loaded = false;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function withToday(days: string[]): string[] {
  const t = today();
  return days.includes(t) ? days : [...days, t];
}

export const partKey = (sessionId: string, index: number) => `${sessionId}:${index}`;
export const quizKey = (week: number, index: number) => `w${week}:${index}`;

export function completePart(sessionId: string, index: number, bpm: number) {
  const p = read();
  write({ ...p, parts: { ...p.parts, [partKey(sessionId, index)]: { at: new Date().toISOString(), bpm } }, days: withToday(p.days) });
}

export function undoPart(sessionId: string, index: number) {
  const p = read();
  const parts = { ...p.parts };
  delete parts[partKey(sessionId, index)];
  write({ ...p, parts });
}

export function answerQuestion(week: number, index: number, choice: number) {
  const p = read();
  write({ ...p, quiz: { ...p.quiz, [quizKey(week, index)]: choice } });
}

export function exportProgress(): string {
  return JSON.stringify(read(), null, 2);
}

export function importProgress(json: string) {
  write(normalise(JSON.parse(json)));
}

export function resetProgress() {
  write(EMPTY);
}

/* ---------- Derived values ---------- */

export function partsDone(p: Progress, s: Session): number {
  return s.parts.filter((_, i) => p.parts[partKey(s.id, i)]).length;
}

export function isSessionDone(p: Progress, s: Session): boolean {
  return partsDone(p, s) === s.parts.length;
}

/** The first session that is not finished, or null when everything written is done. */
export function nextSession(p: Progress): Session | null {
  return sessions.find((s) => !isSessionDone(p, s)) ?? null;
}

export function quizScore(p: Progress, week: number): { correct: number; answered: number; total: number } {
  const card = theory.find((t) => t.week === week);
  if (!card) return { correct: 0, answered: 0, total: 0 };
  let correct = 0;
  let answered = 0;
  card.questions.forEach((q, i) => {
    const a = p.quiz[quizKey(week, i)];
    if (a !== undefined) {
      answered++;
      if (a === q.answer) correct++;
    }
  });
  return { correct, answered, total: card.questions.length };
}

/** Fraction (0..1) of a week's parts and quiz questions completed. */
export function weekProgress(p: Progress, week: number): number {
  const ss = sessions.filter((s) => s.week === week);
  if (ss.length === 0) return 0;
  const quiz = quizScore(p, week);
  const done = ss.reduce((n, s) => n + partsDone(p, s), 0) + quiz.correct;
  const total = ss.length * 3 + quiz.total;
  return done / total;
}

/** Best tempo recorded for an exercise across all sessions. */
export function bestTempo(p: Progress, exId: string): number | null {
  let best: number | null = null;
  for (const s of sessions) {
    s.parts.forEach((part, i) => {
      const rec = p.parts[partKey(s.id, i)];
      if (part.ex === exId && rec && !part.bars && (best === null || rec.bpm > best)) best = rec.bpm;
    });
  }
  return best;
}

const fmt = (x: Date) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
const noSubscribe = () => () => {};

/** Today's local date, or null while the page is being prerendered (the date is only known in the browser). */
export function useToday(): string | null {
  return useSyncExternalStore(noSubscribe, today, () => null);
}

/** Consecutive practice days ending on the given day or the day before it. */
export function streak(p: Progress, todayStr: string | null): number {
  if (!todayStr) return 0;
  const set = new Set(p.days);
  const [y, m, day] = todayStr.split("-").map(Number);
  const d = new Date(y, m - 1, day);
  if (!set.has(fmt(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(fmt(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
