// Parses every exercise's tab and checks that each bar holds exactly the right number of beats,
// and that sessions and theory cards only refer to exercises and bars that exist.
import * as alphaTab from "@coderline/alphatab";
import { exercises, getExercise } from "../content/exercises";
import { sessions } from "../content/sessions";
import { theory } from "../content/theory";
import { weeks } from "../content/weeks";
import { buildTex } from "../lib/tex";

let failures = 0;
const fail = (msg: string) => {
  failures++;
  console.error(`FAIL ${msg}`);
};

for (const ex of exercises) {
  const importer = new alphaTab.importer.AlphaTexImporter();
  importer.initFromString(buildTex(ex), new alphaTab.Settings());
  try {
    const score = importer.readScore();
    const diags = [importer.lexerDiagnostics, importer.parserDiagnostics, importer.semanticDiagnostics].flatMap((d) => [...(d?.items ?? [])]);
    for (const d of diags) fail(`${ex.id}: ${d.message}`);
    if (score.masterBars.length !== ex.bars.length) fail(`${ex.id}: wrote ${ex.bars.length} bars, parsed ${score.masterBars.length}`);
    const staff = score.tracks[0].staves[0];
    staff.bars.forEach((bar, i) => {
      const want = score.masterBars[i].calculateDuration();
      const got = bar.voices[0].beats.reduce((sum, b) => sum + b.playbackDuration, 0);
      if (got !== want) fail(`${ex.id} bar ${i + 1}: ${got} ticks, expected ${want}`);
      for (const beat of bar.voices[0].beats) {
        for (const note of beat.notes) {
          if (note.string < 1 || note.string > 6 || note.fret < 0 || note.fret > 14) fail(`${ex.id} bar ${i + 1}: odd note fret ${note.fret} string ${note.string}`);
        }
      }
    });
    if (ex.targetTempo < ex.baseTempo) fail(`${ex.id}: target tempo below base tempo`);
  } catch (e) {
    const diags = [importer.lexerDiagnostics, importer.parserDiagnostics, importer.semanticDiagnostics].flatMap((d) => [...(d?.items ?? [])]);
    fail(`${ex.id}: ${(e as Error).message} ${diags.map((d) => d.message).join("; ")}`);
  }
}

for (const s of sessions) {
  for (const p of s.parts) {
    const ex = getExercise(p.ex);
    if (ex.week > s.week) fail(`${s.id}: uses ${ex.id} from a later week`);
    if (p.bars && (p.bars[0] < 1 || p.bars[1] > ex.bars.length || p.bars[0] > p.bars[1])) fail(`${s.id}: bad bar range for ${ex.id}`);
    if (p.bpm > ex.targetTempo + 4) fail(`${s.id}: ${ex.id} at ${p.bpm} is above target ${ex.targetTempo}`);
  }
}
for (const w of weeks.filter((w) => w.written)) {
  if (sessions.filter((s) => s.week === w.n).length !== 6) fail(`week ${w.n}: expected 6 sessions`);
  if (!theory.some((t) => t.week === w.n)) fail(`week ${w.n}: no theory card`);
}
for (const t of theory) {
  if (t.example) getExercise(t.example.ex);
  t.questions.forEach((q, i) => {
    if (q.answer < 0 || q.answer >= q.options.length) fail(`theory ${t.week} q${i + 1}: bad answer index`);
  });
}

if (failures) {
  console.error(`${failures} problem(s)`);
  process.exit(1);
}
console.log(`OK: ${exercises.length} exercises, ${sessions.length} sessions, ${theory.length} theory cards`);
