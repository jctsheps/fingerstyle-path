import type { Exercise } from "./types";

/** Full alphaTex document for an exercise. */
export function buildTex(ex: Exercise): string {
  const [num, den] = ex.timeSig ?? [4, 4];
  return [
    `\\tempo ${ex.baseTempo}`,
    `\\track "Guitar"`,
    `\\staff {tabs}`,
    `\\tuning (E4 B3 G3 D3 A2 E2)`,
    `\\instrument 25`,
    `\\ts (${num} ${den})`,
    ex.bars.join(" |\n"),
  ].join("\n");
}

type Voicing = { p: string; P?: string; i: string; m: string; a: string };

/** Picking-hand voicings: p = thumb on the root, P = thumb on the alternate bass note. */
export const PICK: Record<string, Voicing> = {
  C: { p: "3.5", P: "2.4", i: "0.3", m: "1.2", a: "0.1" },
  Am: { p: "0.5", P: "2.4", i: "2.3", m: "1.2", a: "0.1" },
  G: { p: "3.6", P: "0.4", i: "0.3", m: "0.2", a: "3.1" },
  Em: { p: "0.6", P: "2.4", i: "0.3", m: "0.2", a: "0.1" },
  E: { p: "0.6", P: "2.4", i: "1.3", m: "0.2", a: "0.1" },
  D: { p: "0.4", P: "0.5", i: "2.3", m: "3.2", a: "2.1" },
  F: { p: "3.4", i: "2.3", m: "1.2", a: "1.1" },
  Fmaj7: { p: "3.4", i: "2.3", m: "1.2", a: "0.1" },
};

/**
 * One bar of fingerpicking. Pattern tokens are separated by spaces:
 * p, P, i, m, a; "p+a" plays strings together; ":4" after a token sets its length.
 * Example: pick("C", "p+a:4 P i p m P i")
 */
export function pick(chord: string, pattern: string, opts: { dur?: number; label?: boolean } = {}): string {
  const v = PICK[chord];
  if (!v) throw new Error(`No picking voicing for ${chord}`);
  const dur = opts.dur ?? 8;
  const out = pattern.trim().split(/\s+/).map((tok, idx) => {
    const [fingers, d] = tok.split(":");
    const notes = fingers.split("+").map((f) => {
      const n = v[f as keyof Voicing];
      if (!n) throw new Error(`Chord ${chord} has no "${f}" note`);
      return n;
    });
    const body = notes.length > 1 ? `(${notes.join(" ")})` : notes[0];
    const length = d ?? String(dur);
    const isDotted = length.endsWith("d");
    const props: string[] = [];
    if (isDotted) props.push("d");
    if (idx === 0 && opts.label !== false) props.push(`ch "${chord}"`);
    return `${body}.${isDotted ? length.slice(0, -1) : length}${props.length ? `{${props.join(" ")}}` : ""}`;
  });
  return out.join(" ");
}

type Shape = { down: string; up: string };

const OPEN: Record<string, Shape> = {
  G: { down: "3.6 2.5 0.4 0.3 0.2 3.1", up: "0.3 0.2 3.1" },
  Em: { down: "0.6 2.5 2.4 0.3 0.2 0.1", up: "0.3 0.2 0.1" },
  C: { down: "3.5 2.4 0.3 1.2 0.1", up: "0.3 1.2 0.1" },
  D: { down: "0.4 2.3 3.2 2.1", up: "2.3 3.2 2.1" },
  Am: { down: "0.5 2.4 2.3 1.2 0.1", up: "2.3 1.2 0.1" },
};

const STRING6 = ["E", "F", "F#", "G", "G#", "A", "A#", "B", "C", "C#", "D", "D#", "E"];

/** E-shape barre chord with the barre at the given fret. */
export function eShape(fret: number, minor = false): Shape {
  const third = minor ? fret : fret + 1;
  return {
    down: `${fret}.6 ${fret + 2}.5 ${fret + 2}.4 ${third}.3 ${fret}.2 ${fret}.1`,
    up: `${third}.3 ${fret}.2 ${fret}.1`,
  };
}

/** Resolves "G", "Em" (open) or "G@3", "Am@5" (E-shape barre at that fret). */
function shapeFor(chord: string): { shape: Shape; label: string } {
  const [name, at] = chord.split("@");
  if (at) {
    const fret = Number(at);
    const minor = name.endsWith("m");
    const expected = STRING6[fret] + (minor ? "m" : "");
    if (expected !== name) throw new Error(`${name} is not at fret ${fret} on string 6 (that is ${expected})`);
    return { shape: eShape(fret, minor), label: `${name} (fret ${fret})` };
  }
  const shape = OPEN[name];
  if (!shape) throw new Error(`No strumming shape for ${name}`);
  return { shape, label: name };
}

/**
 * One 4/4 bar of strumming on an eighth-note grid.
 * Pattern is 8 characters: D = down, U = up, - = hand moves but misses the strings.
 * Example: strum("G", "D-DU-UDU")
 */
export function strum(chord: string, pattern: string): string {
  if (pattern.length !== 8 || pattern[0] === "-") throw new Error(`Bad strum pattern ${pattern}`);
  const { shape, label } = shapeFor(chord);
  const beats: string[] = [];
  for (let i = 0; i < 8; i++) {
    const c = pattern[i];
    if (c === "-") continue;
    let len = 1;
    while (i + len < 8 && pattern[i + len] === "-") len++;
    const notes = c === "D" ? shape.down : shape.up;
    const durs: Record<number, string> = { 1: "8", 2: "4", 3: "4d", 4: "2", 6: "2d", 8: "1" };
    const d = durs[len];
    if (!d) throw new Error(`Unsupported strum length ${len} in ${pattern}`);
    const props = [c === "D" ? "bd" : "bu", c === "D" ? "sd" : "su"];
    if (d.endsWith("d")) props.unshift("d");
    if (beats.length === 0) props.push(`ch "${label}"`);
    beats.push(`(${notes}).${d.replace("d", "")}{${props.join(" ")}}`);
  }
  return beats.join(" ");
}

/** A single chord held for the given duration, e.g. chordHit("G", "1"). */
export function chordHit(chord: string, dur: string): string {
  const { shape, label } = shapeFor(chord);
  const dotted = dur.endsWith("d");
  return `(${shape.down}).${dotted ? dur.slice(0, -1) : dur}{${dotted ? "d " : ""}bd ch "${label}"}`;
}

/** Single notes with a text label under each, e.g. named("4", [["0.6","E"],["1.6","F"]]). */
export function named(dur: string, notes: [string, string][]): string {
  return notes.map(([n, label]) => `${n}.${dur}{txt "${label}"}`).join(" ");
}
