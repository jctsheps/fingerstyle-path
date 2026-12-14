export type ExerciseKind = "warmup" | "skill" | "piece";

export type Exercise = {
  id: string;
  week: number;
  kind: ExerciseKind;
  title: string;
  summary: string;
  /** Short, practical instructions shown above the tab. */
  how: string[];
  timeSig?: [number, number];
  /** Tempo the tab is written at (quarter-note beats per minute). */
  baseTempo: number;
  /** Tempo that counts as "learned". */
  targetTempo: number;
  /** One alphaTex string per bar. */
  bars: string[];
};

export type Part = {
  ex: string;
  bpm: number;
  /** Optional 1-based inclusive bar range to practise. */
  bars?: [number, number];
  note?: string;
};

export type Session = {
  id: string;
  week: number;
  n: number;
  title: string;
  parts: [Part, Part, Part];
};

export type ChordDiagramData = {
  type: "chord";
  name: string;
  /** Frets from string 6 (low E) to string 1 (high E). */
  frets: (number | "x")[];
  /** Optional label under each string, 6 to 1. */
  labels?: (string | null)[];
  /** String numbers (6..1) whose note is the root. */
  roots?: number[];
  caption?: string;
};

export type StringMapData = {
  type: "strings";
  frets: number;
  rows: { string: number; notes: { fret: number; label: string; strong?: boolean }[] }[];
  caption?: string;
};

export type BeatGridData = {
  type: "beats";
  slots: { count: string; stroke?: "D" | "U" | "" }[];
  caption?: string;
};

export type Diagram = ChordDiagramData | StringMapData | BeatGridData;

export type Question = {
  q: string;
  options: string[];
  answer: number;
  why: string;
};

export type Theory = {
  week: number;
  title: string;
  lead: string;
  body: string[];
  diagrams: Diagram[];
  /** Exercise to hear the idea, with a caption. */
  example?: { ex: string; caption: string };
  onTheGuitar: string;
  questions: Question[];
};

export type Week = {
  n: number;
  track: "F" | "A" | "F+A";
  title: string;
  play: string;
  theory: string;
  piece: string;
  written: boolean;
};

export type Checkpoint = {
  afterWeek: number;
  playing: string;
  theory: string;
  songs: string[];
};
