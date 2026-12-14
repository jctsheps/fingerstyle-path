import type { Exercise } from "../lib/types";
import { chordHit, named, pick, strum } from "../lib/tex";

const over = (chords: string[], pattern: string) => chords.map((c) => pick(c, pattern));
const strums = (chords: string[], pattern: string) => chords.map((c) => strum(c, pattern));

/* ---------- Week 1: picking-hand foundations ---------- */

const week1: Exercise[] = [
  {
    id: "w1-open",
    week: 1,
    kind: "warmup",
    title: "Open-string roll",
    summary: "Thumb, index, middle, ring on open strings.",
    how: [
      "No fretting hand. Thumb (p) plays the bass string, index (i) string 3, middle (m) string 2, ring (a) string 1.",
      "Before each bar, rest all four fingertips on their strings (this is called planting), then play them one at a time.",
      "Keep the hand still. Only the fingers move, and each one curls into the palm rather than pulling away from the guitar.",
    ],
    baseTempo: 60,
    targetTempo: 80,
    bars: [
      named("4", [["0.5", "p"], ["0.3", "i"], ["0.2", "m"], ["0.1", "a"]]),
      named("4", [["0.6", "p"], ["0.3", "i"], ["0.2", "m"], ["0.1", "a"]]),
      named("4", [["0.4", "p"], ["0.3", "i"], ["0.2", "m"], ["0.1", "a"]]),
      named("4", [["0.5", "p"], ["0.3", "i"], ["0.2", "m"], ["0.1", "a"]]),
    ],
  },
  {
    id: "w1-pima",
    week: 1,
    kind: "skill",
    title: "Pattern 1: the forward roll (p-i-m-a)",
    summary: "The basic rising arpeggio over C, Am, G and Em.",
    how: [
      "Same finger-to-string assignment as the warm-up. The thumb takes the lowest note of each chord.",
      "Hold the whole chord shape down for the bar, even though you only pick four strings.",
      "Aim for every note the same volume. The ring finger is usually the quiet one, so listen for it.",
    ],
    baseTempo: 60,
    targetTempo: 84,
    bars: over(["C", "Am", "G", "Em"], "p i m a p i m a"),
  },
  {
    id: "w1-pami",
    week: 1,
    kind: "skill",
    title: "Pattern 2: the backward roll (p-a-m-i)",
    summary: "The same notes falling instead of rising.",
    how: [
      "Thumb, then ring, middle, index. It will feel clumsier than pattern 1 at first; that is normal.",
      "Plant a, m and i together as the thumb plays, then release them in order.",
    ],
    baseTempo: 60,
    targetTempo: 80,
    bars: over(["C", "Am", "G", "Em"], "p a m i p a m i"),
  },
  {
    id: "w1-pimi",
    week: 1,
    kind: "skill",
    title: "Pattern 3: inside-out (p-i-m-i-a-i-m-i)",
    summary: "One thumb stroke per bar, with the index finger returning between the others.",
    how: [
      "The index finger plays every other note. Keep it relaxed and close to its string.",
      "Let the bass note ring for the whole bar under the pattern.",
    ],
    baseTempo: 56,
    targetTempo: 76,
    bars: over(["C", "Am", "G", "Em"], "p i m i a i m i"),
  },
  {
    id: "w1-six",
    week: 1,
    kind: "skill",
    title: "Pattern 4: six to the bar (p-i-m-a-m-i)",
    summary: "A rolling up-and-back pattern in 6/8 time.",
    how: [
      "Six even notes per bar, counted 1-2-3-4-5-6 with a small lean on 1 and 4.",
      "For F, play only the top four strings: thumb on string 4 at fret 3, and one finger flattened across strings 1 and 2 at fret 1.",
      "This is the pattern behind House of the Rising Sun, which is your piece in week 3.",
    ],
    timeSig: [6, 8],
    baseTempo: 66,
    targetTempo: 96,
    bars: over(["Am", "C", "D", "F", "Am", "C", "E", "E"], "p i m a m i"),
  },
  {
    id: "w1-study",
    week: 1,
    kind: "piece",
    title: "Arpeggio Study in C",
    summary: "A 16-bar piece built from patterns 1 and 3.",
    how: [
      "Bars 1 to 8 use pattern 1 (p-i-m-a). Bars 9 to 15 use pattern 3 (p-i-m-i-a-i-m-i).",
      "Fmaj7 is F with the first string left open: string 4 fret 3, string 3 fret 2, string 2 fret 1.",
      "Change chords on the thumb stroke. If a change is late, slow the whole piece down rather than pausing at the bar line.",
      "End by brushing the last chord slowly with the thumb.",
    ],
    baseTempo: 60,
    targetTempo: 72,
    bars: [
      ...over(["C", "Am", "Fmaj7", "G", "C", "Em", "Am", "G"], "p i m a p i m a"),
      ...over(["C", "Am", "Fmaj7", "G", "Em", "Am", "G"], "p i m i a i m i"),
      `(3.5 2.4 0.3 1.2 0.1).1{ad ch "C"}`,
    ],
  },
];

/* ---------- Week 2: strumming in time ---------- */

const week2: Exercise[] = [
  {
    id: "w2-pulse",
    week: 2,
    kind: "warmup",
    title: "The pendulum",
    summary: "Constant down-up eighth notes.",
    how: [
      "Your strumming hand swings like a pendulum: down on every beat (1, 2, 3, 4), up on every 'and'.",
      "Downstrokes can hit all the strings; upstrokes only need to catch the top three.",
      "Keep the wrist loose and the motion small. Count out loud: 1 and 2 and 3 and 4 and.",
    ],
    baseTempo: 70,
    targetTempo: 92,
    bars: strums(["Em", "Em", "G", "G"], "DUDUDUDU"),
  },
  {
    id: "w2-pattern-a",
    week: 2,
    kind: "skill",
    title: "Pattern A: four downs",
    summary: "One downstroke per beat, changing chord every bar.",
    how: [
      "The hand still makes the upward move between beats, it just passes the strings without touching them.",
      "Start moving to the next chord during beat 4, so the new chord lands exactly on beat 1.",
    ],
    baseTempo: 72,
    targetTempo: 96,
    bars: strums(["G", "Em", "C", "D"], "D-D-D-D-"),
  },
  {
    id: "w2-pattern-b",
    week: 2,
    kind: "skill",
    title: "Pattern B: down, down-up",
    summary: "Down, down-up, down, down-up.",
    how: [
      "Beats 1 and 3 are a single downstroke. Beats 2 and 4 are down-up.",
      "The pendulum never changes speed. You are only choosing which swings touch the strings.",
    ],
    baseTempo: 66,
    targetTempo: 88,
    bars: strums(["G", "Em", "C", "D"], "D-DUD-DU"),
  },
  {
    id: "w2-pattern-c",
    week: 2,
    kind: "skill",
    title: "Pattern C: the missed downstroke",
    summary: "Down, down-up, (miss) up, down-up. The most used strum in pop and folk.",
    how: [
      "On beat 3 the hand comes down as usual but misses the strings on purpose, then catches them on the way up.",
      "Say it as you play: down, down-up, up-down-up.",
      "If it falls apart, go back to the pendulum warm-up and drop strokes one at a time.",
    ],
    baseTempo: 60,
    targetTempo: 84,
    bars: strums(["G", "Em", "C", "D"], "D-DU-UDU"),
  },
  {
    id: "w2-changes",
    week: 2,
    kind: "skill",
    title: "Changes on the beat",
    summary: "Eight bars of chord changes with nowhere to hide.",
    how: [
      "Four downstrokes per bar, and the chord changes every bar.",
      "The rule: the strumming hand never waits for the fretting hand. If the chord is not ready, strum anyway and fix it on the next beat.",
    ],
    baseTempo: 66,
    targetTempo: 90,
    bars: strums(["G", "C", "G", "D", "Em", "C", "Em", "D"], "D-D-D-D-"),
  },
  {
    id: "w2-song",
    week: 2,
    kind: "piece",
    title: "Four-Chord Song",
    summary: "A verse and chorus, 17 bars, played without stopping.",
    how: [
      "Bars 1 to 8 are the verse, using pattern B. Bars 9 to 16 are the chorus, using pattern C. Bar 17 is one final strum.",
      "Play the verse a little quieter and dig in for the chorus.",
      "The goal this week is getting from bar 1 to bar 17 without stopping, even if some changes are rough.",
    ],
    baseTempo: 66,
    targetTempo: 84,
    bars: [
      ...strums(["G", "Em", "C", "D", "G", "Em", "C", "D"], "D-DUD-DU"),
      ...strums(["C", "G", "D", "Em", "C", "G", "D", "D"], "D-DU-UDU"),
      chordHit("G", "1"),
    ],
  },
];

/* ---------- Week 3: the alternating thumb ---------- */

const week3: Exercise[] = [
  {
    id: "w3-thumb",
    week: 3,
    kind: "warmup",
    title: "Thumb alone",
    summary: "The thumb alternates between two bass strings, one note per beat.",
    how: [
      "Thumb only. It plays the root of the chord, then a second bass note on string 4, back and forth.",
      "Rest your fingers lightly on strings 1 to 3 so the hand stays put.",
      "This has to become automatic, like tapping your foot. Play it while talking or watching something.",
    ],
    baseTempo: 66,
    targetTempo: 92,
    bars: over(["C", "G", "Am", "Em"], "p:4 P:4 p:4 P:4"),
  },
  {
    id: "w3-pinch",
    week: 3,
    kind: "skill",
    title: "Pinches",
    summary: "Thumb and a finger play at exactly the same moment.",
    how: [
      "On beats 1 and 3, thumb and finger squeeze toward each other like picking up a coin. Beats 2 and 4 are thumb alone.",
      "Beat 1 pinches with the ring finger on string 1; beat 3 pinches with the middle finger on string 2.",
      "Listen for one sound, not two. If the thumb arrives first, slow down.",
    ],
    baseTempo: 60,
    targetTempo: 84,
    bars: over(["C", "G", "Am", "Em"], "p+a:4 P:4 p+m:4 P:4"),
  },
  {
    id: "w3-offbeat",
    week: 3,
    kind: "skill",
    title: "Fingers between the beats",
    summary: "Thumb on every beat, a finger on every 'and'.",
    how: [
      "The thumb keeps its steady alternation from the warm-up. Index and middle fill the gaps.",
      "Count: 1 and 2 and 3 and 4 and. Thumb on the numbers, fingers on the 'ands'.",
      "If the thumb's rhythm wobbles when the fingers join in, play the thumb twice as loud for a while.",
    ],
    baseTempo: 56,
    targetTempo: 80,
    bars: over(["C", "G", "Am", "Em"], "p i P m p i P m"),
  },
  {
    id: "w3-travis",
    week: 3,
    kind: "skill",
    title: "First Travis pattern",
    summary: "A pinch on beat 1, then fingers weaving around the thumb.",
    how: [
      "Beat 1 is a pinch held for a full beat. After that: thumb, index, thumb, middle, thumb, index.",
      "The thumb is still doing exactly what it did in the warm-up: root, string 4, root, string 4.",
      "This pattern is the core of week 5. Getting it slow and even now pays off later.",
    ],
    baseTempo: 54,
    targetTempo: 76,
    bars: over(["C", "G", "Am", "Em"], "p+a:4 P i p m P i"),
  },
  {
    id: "w3-rising-sun",
    week: 3,
    kind: "piece",
    title: "House of the Rising Sun",
    summary: "Traditional. One full verse and an ending, using pattern 4 from week 1.",
    how: [
      "Every bar is p-i-m-a-m-i with the thumb on the root of the chord.",
      "F here is the small four-string F: thumb plays string 4 at fret 3. In week 4 you can swap in the full barre.",
      "Bars 1 to 16 are one verse; repeat them for as many verses as you like, then play bars 17 to 19 to finish.",
      "Lean slightly on the first and fourth note of each bar to get the lilt.",
    ],
    timeSig: [6, 8],
    baseTempo: 72,
    targetTempo: 100,
    bars: [
      ...over(["Am", "C", "D", "F", "Am", "C", "E", "E", "Am", "C", "D", "F", "Am", "E", "Am", "E", "Am", "E"], "p i m a m i"),
      `(0.5 2.4 2.3 1.2 0.1).2{d ad ch "Am"}`,
    ],
  },
];

/* ---------- Week 4: barre chords from string 6 ---------- */

const week4: Exercise[] = [
  {
    id: "w4-string6",
    week: 4,
    kind: "warmup",
    title: "Notes on string 6",
    summary: "The natural notes from open E up to fret 12 and back.",
    how: [
      "Say each note name out loud as you play it.",
      "Notice the two places where the notes are only one fret apart: E to F (open to fret 1) and B to C (fret 7 to 8).",
      "Use any finger. This is about knowing where the notes are, not technique.",
    ],
    baseTempo: 60,
    targetTempo: 96,
    bars: [
      named("4", [["0.6", "E"], ["1.6", "F"], ["3.6", "G"], ["5.6", "A"]]),
      named("4", [["7.6", "B"], ["8.6", "C"], ["10.6", "D"], ["12.6", "E"]]),
      named("4", [["12.6", "E"], ["10.6", "D"], ["8.6", "C"], ["7.6", "B"]]),
      named("4", [["5.6", "A"], ["3.6", "G"], ["1.6", "F"], ["0.6", "E"]]),
    ],
  },
  {
    id: "w4-build",
    week: 4,
    kind: "skill",
    title: "Building the barre",
    summary: "Pick through the barre chord one string at a time, then strum it.",
    how: [
      "The shape is an open E chord moved up, with your first finger laid across all six strings as a movable nut.",
      "Roll the first finger slightly onto its bony edge, keep it close to the fret, and put the thumb behind the neck opposite your middle finger.",
      "Pick each string slowly. If one buzzes, adjust the barre finger a millimetre at a time until it rings. Then strum.",
      "For the minor chord, lift the middle finger; the barre now covers string 3 as well.",
    ],
    baseTempo: 50,
    targetTempo: 72,
    bars: [
      `:8 1.6{ch "F (fret 1)"} 3.5 3.4 2.3 1.2 1.1 (1.6 3.5 3.4 2.3 1.2 1.1).4{bd}`,
      `:8 1.6{ch "Fm (fret 1)"} 3.5 3.4 1.3 1.2 1.1 (1.6 3.5 3.4 1.3 1.2 1.1).4{bd}`,
      `:8 3.6{ch "G (fret 3)"} 5.5 5.4 4.3 3.2 3.1 (3.6 5.5 5.4 4.3 3.2 3.1).4{bd}`,
      `:8 3.6{ch "Gm (fret 3)"} 5.5 5.4 3.3 3.2 3.1 (3.6 5.5 5.4 3.3 3.2 3.1).4{bd}`,
    ],
  },
  {
    id: "w4-move",
    week: 4,
    kind: "skill",
    title: "One shape, many chords",
    summary: "Slide the major barre shape between frets 1, 3 and 5.",
    how: [
      "Two slow strums per bar. Keep the shape frozen and release the pressure (not the contact) as you slide.",
      "The chord is named by the note under your first finger on string 6: fret 1 is F, fret 3 is G, fret 5 is A.",
    ],
    baseTempo: 60,
    targetTempo: 80,
    bars: strums(["F@1", "G@3", "A@5", "G@3"], "D---D---"),
  },
  {
    id: "w4-majmin",
    week: 4,
    kind: "skill",
    title: "Major to minor",
    summary: "Switch between major and minor by moving one finger.",
    how: [
      "Major: middle finger down on string 3. Minor: middle finger off.",
      "Listen to how the mood changes while five of the six notes stay the same.",
    ],
    baseTempo: 60,
    targetTempo: 80,
    bars: strums(["G@3", "Gm@3", "A@5", "Am@5"], "D---D---"),
  },
  {
    id: "w4-mix",
    week: 4,
    kind: "skill",
    title: "Open chords to barre chords",
    summary: "The change that matters in real songs: C to a full F barre and back.",
    how: [
      "Pattern A, four downstrokes per bar.",
      "Going from C to F, land the barre finger first, then let the other three fingers fall into the E shape.",
      "Your hand will tire quickly this week. Short and often beats long and painful; shake it out between attempts.",
    ],
    baseTempo: 63,
    targetTempo: 80,
    bars: strums(["C", "F@1", "Am", "F@1", "C", "F@1", "G@3", "C"], "D-D-D-D-"),
  },
  {
    id: "w4-walk",
    week: 4,
    kind: "piece",
    title: "Walking the Neck",
    summary: "A 15-bar piece played entirely with barre chords.",
    how: [
      "Pattern B throughout (down, down-up, down, down-up), then one final strum.",
      "Bars 1 to 4 climb from G at fret 3 to C at fret 8; bars 5 to 8 walk back down.",
      "Bars 9 to 14 go lower and then all the way up to D at fret 10 before resolving to G.",
      "Name each chord out loud as you land on it.",
    ],
    baseTempo: 60,
    targetTempo: 76,
    bars: [
      ...strums(["G@3", "Am@5", "Bm@7", "C@8", "C@8", "Bm@7", "Am@5", "G@3"], "D-DUD-DU"),
      ...strums(["F@1", "G@3", "Am@5", "Bm@7", "C@8", "D@10"], "D-DUD-DU"),
      chordHit("G@3", "1"),
    ],
  },
];

export const exercises: Exercise[] = [...week1, ...week2, ...week3, ...week4];

export function getExercise(id: string): Exercise {
  const ex = exercises.find((e) => e.id === id);
  if (!ex) throw new Error(`Unknown exercise ${id}`);
  return ex;
}
