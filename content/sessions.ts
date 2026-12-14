import type { Part, Session } from "../lib/types";

type P = [ex: string, bpm: number, bars?: [number, number] | null, note?: string];

function week(n: number, rows: [title: string, P, P, P][]): Session[] {
  const toPart = ([ex, bpm, bars, note]: P): Part => ({ ex, bpm, ...(bars ? { bars } : {}), ...(note ? { note } : {}) });
  return rows.map(([title, a, b, c], i) => ({
    id: `w${n}s${i + 1}`,
    week: n,
    n: i + 1,
    title,
    parts: [toPart(a), toPart(b), toPart(c)],
  }));
}

export const sessions: Session[] = [
  ...week(1, [
    ["Meet p-i-m-a", ["w1-open", 60], ["w1-pima", 56], ["w1-study", 56, [1, 4], "Just the first four bars today."]],
    ["Even notes", ["w1-open", 72], ["w1-pima", 66], ["w1-study", 56, [1, 8]]],
    ["Reverse the roll", ["w1-pima", 72], ["w1-pami", 60], ["w1-study", 66, [1, 8]]],
    ["Inside-out", ["w1-pami", 72], ["w1-pimi", 56], ["w1-study", 56, [9, 16], "The second half uses today's new pattern."]],
    ["Six to the bar", ["w1-pimi", 66], ["w1-six", 72], ["w1-study", 60, null, "All 16 bars, slowly, without stopping."]],
    ["Play it through", ["w1-pima", 84], ["w1-six", 88], ["w1-study", 72, null, "Target tempo. Play it three times through."]],
  ]),
  ...week(2, [
    ["The hand never stops", ["w2-pulse", 70], ["w2-pattern-a", 72], ["w1-study", 72, null, "Last week's piece, kept warm."]],
    ["Down, down-up", ["w2-pulse", 80], ["w2-pattern-b", 66], ["w1-study", 76, null, "Last week's piece, a touch faster."]],
    ["Changing on time", ["w2-pattern-a", 84], ["w2-changes", 66], ["w2-song", 66, [1, 8], "The verse."]],
    ["The missed downstroke", ["w2-pulse", 88], ["w2-pattern-c", 60], ["w2-song", 76, [1, 8], "The verse again, closer to tempo."]],
    ["Pattern C in a song", ["w2-pattern-b", 80], ["w2-pattern-c", 70], ["w2-song", 66, [9, 17], "The chorus and final strum."]],
    ["Play it through", ["w2-pattern-c", 80], ["w2-changes", 84], ["w2-song", 80, null, "Verse and chorus without stopping."]],
  ]),
  ...week(3, [
    ["Thumb on its own", ["w1-pima", 88], ["w3-thumb", 66], ["w2-song", 84, null, "Last week's song at target tempo."]],
    ["Pinches", ["w3-thumb", 76], ["w3-pinch", 60], ["w3-rising-sun", 72, [1, 8], "First half of the verse."]],
    ["Fingers between the beats", ["w3-pinch", 70], ["w3-offbeat", 56], ["w3-rising-sun", 80, [1, 8]]],
    ["A first Travis pattern", ["w3-offbeat", 66], ["w3-travis", 54], ["w3-rising-sun", 72, [9, 16], "Second half of the verse."]],
    ["Putting the verse together", ["w3-thumb", 88], ["w3-travis", 63], ["w3-rising-sun", 80, null, "The whole verse and the ending."]],
    ["Play it through", ["w3-pinch", 80], ["w3-travis", 72], ["w3-rising-sun", 96, null, "Close to target tempo. Two verses, then the ending."]],
  ]),
  ...week(4, [
    ["Twelve notes, one string", ["w4-string6", 60], ["w4-build", 50], ["w3-rising-sun", 100, null, "Last week's piece at target tempo."]],
    ["Making the barre ring", ["w4-string6", 80], ["w4-build", 60], ["w3-rising-sun", 100, null, "Try the full F barre in bars 4 and 12."]],
    ["One shape, every chord", ["w4-build", 68], ["w4-move", 60], ["w4-walk", 60, [1, 4], "The climb."]],
    ["Major to minor", ["w4-move", 72], ["w4-majmin", 60], ["w4-walk", 60, [1, 8], "Up and back down."]],
    ["Mixing open and barre", ["w4-majmin", 72], ["w4-mix", 63], ["w4-walk", 60, [9, 15], "The second half."]],
    ["Checkpoint", ["w4-string6", 96], ["w4-mix", 72], ["w4-walk", 72, null, "All 15 bars, naming each chord as you land on it."]],
  ]),
];

export function getSession(id: string): Session | undefined {
  return sessions.find((s) => s.id === id);
}
