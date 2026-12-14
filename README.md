# Fingerstyle Path

A 16-week guitar course in short daily sessions: fingerstyle on odd weeks, all-round playing (barre chords, rhythm, fretboard) on even weeks, with one useful theory idea per week.

Weeks 1 to 4 are fully written. Weeks 5 to 16 are outlined on the path page.

## Running it

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000.

## How it is organised

- `content/` holds the course: `exercises.ts` (tab for every exercise), `sessions.ts` (the daily schedule), `theory.ts` (theory cards and quiz questions), `weeks.ts` (the 16-week outline and checkpoints).
- `lib/tex.ts` has helpers that build tab from short descriptions such as a chord name and a picking or strumming pattern.
- `components/TabPlayer.tsx` draws and plays tab with [alphaTab](https://alphatab.net).
- `lib/progress.ts` stores progress in the browser's local storage.
- `npm run validate` checks that every bar of tab adds up and that sessions refer to real exercises. It also runs before each build.
