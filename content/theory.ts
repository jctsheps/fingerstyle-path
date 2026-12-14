import type { Theory } from "../lib/types";

const STRING6 = ["E", "F", "F#", "G", "G#", "A", "A#", "B", "C", "C#", "D", "D#", "E"];

export const theory: Theory[] = [
  {
    week: 1,
    title: "What a chord is made of",
    lead: "Every major or minor chord you know is just three different notes. Some are doubled so that more strings can ring.",
    body: [
      "Take the open C chord. You play five strings, but there are only three note names in it: C, E and G. C appears twice and so does E.",
      "Those three notes have jobs. The root is the note the chord is named after (C). The third (E) decides whether the chord sounds major or minor. The fifth (G) adds body without changing the character.",
      "A minor works the same way: A, C and E. The root is A, the third is C, the fifth is E.",
      "An arpeggio is those same notes played one at a time instead of together. That is why this week's picking patterns still sound like the chord: your ear collects the notes and hears C major either way.",
    ],
    diagrams: [
      { type: "chord", name: "C", frets: ["x", 3, 2, 0, 1, 0], labels: [null, "C", "E", "G", "C", "E"], roots: [5, 2], caption: "C major: C (root), E (third), G (fifth)" },
      { type: "chord", name: "Am", frets: ["x", 0, 2, 2, 1, 0], labels: [null, "A", "E", "A", "C", "E"], roots: [5, 3], caption: "A minor: A (root), C (third), E (fifth)" },
      { type: "chord", name: "Em", frets: [0, 2, 2, 0, 0, 0], labels: ["E", "B", "E", "G", "B", "E"], roots: [6, 4, 1], caption: "E minor: E (root), G (third), B (fifth)" },
    ],
    example: { ex: "w1-pima", caption: "Listen: each bar is one chord's notes, one at a time." },
    onTheGuitar: "Hold a C chord. Pick strings 5, 4 and 3 slowly and say root, third, fifth. Then strum the whole chord and listen for those three notes inside it.",
    questions: [
      { q: "How many different note names are in an open C major chord?", options: ["Three", "Five", "Six"], answer: 0, why: "C, E and G. Five strings ring, but two of the notes are doubled." },
      { q: "In the open C chord, which note is the root?", options: ["The open third string (G)", "String 5 at fret 3 (C)", "The open first string (E)"], answer: 1, why: "The root is the note the chord is named after, and string 5 fret 3 is a C." },
      { q: "Why does an arpeggio still sound like its chord?", options: ["It is played more quietly", "It uses the same notes, one at a time", "The thumb plays louder than the fingers"], answer: 1, why: "An arpeggio is the chord's notes spread out in time." },
      { q: "Which of the three notes decides whether a chord is major or minor?", options: ["The root", "The third", "The fifth"], answer: 1, why: "The third. You will hear this directly in week 4, where moving one finger turns major into minor." },
    ],
  },
  {
    week: 2,
    title: "Beats, bars and counting",
    lead: "Rhythm is a steady pulse, grouped into bars. Almost every song you want to play has four beats in each bar.",
    body: [
      "The beat is what you tap your foot to. A bar is a group of beats; the vertical lines in tab mark where each bar ends. The numbers 4/4 at the start mean four beats per bar, and you count them 1, 2, 3, 4.",
      "A note that lasts one beat is a quarter note. Split each beat in half and you get eighth notes, counted 1 and 2 and 3 and 4 and. There are eight of them in a bar.",
      "In the tab on this site, the stems under the numbers show the rhythm. A single stem on its own is a quarter note. Stems joined by a beam are eighth notes.",
      "Strumming maps straight onto this count. Your hand goes down on every number and up on every 'and', always. A strumming pattern is just a choice of which of those eight swings actually touch the strings.",
    ],
    diagrams: [
      { type: "beats", slots: [{ count: "1", stroke: "D" }, { count: "&", stroke: "U" }, { count: "2", stroke: "D" }, { count: "&", stroke: "U" }, { count: "3", stroke: "D" }, { count: "&", stroke: "U" }, { count: "4", stroke: "D" }, { count: "&", stroke: "U" }], caption: "The pendulum: down on the numbers, up on the 'ands'" },
      { type: "beats", slots: [{ count: "1", stroke: "D" }, { count: "&", stroke: "" }, { count: "2", stroke: "D" }, { count: "&", stroke: "U" }, { count: "3", stroke: "D" }, { count: "&", stroke: "" }, { count: "4", stroke: "D" }, { count: "&", stroke: "U" }], caption: "Pattern B: down, down-up, down, down-up" },
      { type: "beats", slots: [{ count: "1", stroke: "D" }, { count: "&", stroke: "" }, { count: "2", stroke: "D" }, { count: "&", stroke: "U" }, { count: "3", stroke: "" }, { count: "&", stroke: "U" }, { count: "4", stroke: "D" }, { count: "&", stroke: "U" }], caption: "Pattern C: the hand still comes down on 3, but misses the strings" },
    ],
    example: { ex: "w2-pattern-c", caption: "Listen for the gap on beat 3." },
    onTheGuitar: "Mute the strings with your fretting hand and strum the pendulum while counting out loud. Then keep counting and leave out the strokes that pattern C skips.",
    questions: [
      { q: "What does 4/4 at the start of a piece tell you?", options: ["Play four strings at a time", "There are four beats in each bar", "The tempo is 44 beats per minute"], answer: 1, why: "Four quarter-note beats per bar, counted 1, 2, 3, 4." },
      { q: "How many eighth notes fit into one beat?", options: ["Two", "Four", "Eight"], answer: 0, why: "Two per beat, so eight per bar: 1 and 2 and 3 and 4 and." },
      { q: "When you count '1 and 2 and', where do the downstrokes land?", options: ["On the 'ands'", "On the numbers", "Wherever feels natural"], answer: 1, why: "Down on the numbers, up on the 'ands'. Keeping this fixed is what makes your timing steady." },
      { q: "In pattern C, what does your hand do on beat 3?", options: ["Stops and waits", "Moves down as usual but misses the strings", "Plays an extra upstroke"], answer: 1, why: "The hand never stops moving. It makes the downward swing without touching the strings." },
    ],
  },
  {
    week: 3,
    title: "Root notes and the thumb",
    lead: "The lowest note you play tells the ear what chord it is hearing. That is the thumb's job.",
    body: [
      "Last time: the root is the note a chord is named after. Every chord shape has its root on one of the three bass strings, and it is worth knowing which.",
      "C and A minor have their root on string 5. G, E and E minor have it on string 6. D has it on the open fourth string. That is why you do not strum the sixth string in a C or D chord: it would put a different note underneath.",
      "In fingerstyle, the thumb plays the root on beat 1 so the chord is clearly announced. On the other beats it moves to a second chord note on a neighbouring bass string, which gives the steady 'boom-boom' underneath everything else.",
      "Because the second bass note is also part of the chord, the alternation never sounds wrong. Week 5 looks at which note that usually is.",
    ],
    diagrams: [
      { type: "chord", name: "C", frets: ["x", 3, 2, 0, 1, 0], roots: [5], caption: "Root on string 5" },
      { type: "chord", name: "Am", frets: ["x", 0, 2, 2, 1, 0], roots: [5], caption: "Root on string 5 (open)" },
      { type: "chord", name: "G", frets: [3, 2, 0, 0, 0, 3], roots: [6], caption: "Root on string 6" },
      { type: "chord", name: "Em", frets: [0, 2, 2, 0, 0, 0], roots: [6], caption: "Root on string 6 (open)" },
      { type: "chord", name: "D", frets: ["x", "x", 0, 2, 3, 2], roots: [4], caption: "Root on string 4 (open)" },
    ],
    example: { ex: "w3-thumb", caption: "The thumb alone: root, then string 4, for each chord." },
    onTheGuitar: "Go through C, Am, G, Em and D. For each one, play only the root with your thumb and say the chord name, then strum from that string downwards.",
    questions: [
      { q: "Where is the root of an open A minor chord?", options: ["Open string 5", "Open string 6", "String 4 at fret 2"], answer: 0, why: "The open fifth string is an A." },
      { q: "Which string does the thumb start on for a D chord?", options: ["String 6", "String 5", "String 4"], answer: 2, why: "The open fourth string is D, the root." },
      { q: "Why does the thumb play the root on beat 1?", options: ["It is the easiest string to reach", "The lowest note tells the ear which chord it is", "It is always the loudest string"], answer: 1, why: "The bass note anchors the chord. Put a different note underneath and the same shape sounds like a different chord." },
      { q: "Where is the lowest root in an open G chord?", options: ["String 6 at fret 3", "Open string 4", "String 5 at fret 2"], answer: 0, why: "String 6 fret 3 is a G. You will meet that note again in week 4." },
    ],
  },
  {
    week: 4,
    title: "Twelve notes and the sixth string",
    lead: "There are only twelve notes in all of Western music. Each fret moves you one note along the list.",
    body: [
      "The musical alphabet runs A to G and then starts again. Between most letters there is an extra note, called a sharp (#). The full list is: A, A#, B, C, C#, D, D#, E, F, F#, G, G#, and then A again.",
      "There are two exceptions: no sharp between B and C, and none between E and F. Those pairs are neighbours, one fret apart. Everything else is two frets apart.",
      "Each sharp has a second name as a flat (b) of the note above: A# is the same pitch as Bb, F# the same as Gb. Which name is used depends on the key; for now treat them as two names for one fret.",
      "Your sixth string is tuned to E. Counting up one fret at a time gives F at fret 1, G at fret 3, A at fret 5, B at fret 7, C at fret 8, D at fret 10 and E again at fret 12.",
      "An E-shape barre chord takes its name from the note under your first finger on string 6. Barre at fret 3 and you have G; at fret 5, A. Once you know the notes on one string you know twelve major chords.",
      "And minor? Recall from week 1 that the third decides major or minor. In this shape the third sits on string 3. Lower it by one fret (lift your middle finger) and the chord turns minor. That one-fret drop is the entire difference between every major chord and its minor.",
    ],
    diagrams: [
      { type: "strings", frets: 12, rows: [{ string: 6, notes: STRING6.map((label, fret) => ({ fret, label, strong: !label.includes("#") })) }], caption: "String 6. Natural notes are filled; sharps sit between them." },
      { type: "chord", name: "G (barre at fret 3)", frets: [3, 5, 5, 4, 3, 3], labels: ["G", "D", "G", "B", "D", "G"], roots: [6, 4, 1], caption: "Major: the third (B) is on string 3" },
      { type: "chord", name: "Gm (barre at fret 3)", frets: [3, 5, 5, 3, 3, 3], labels: ["G", "D", "G", "Bb", "D", "G"], roots: [6, 4, 1], caption: "Minor: the third drops one fret to Bb" },
    ],
    example: { ex: "w4-majmin", caption: "Major, then minor, at fret 3 and fret 5." },
    onTheGuitar: "Pick a note name at random, find it on string 6, and play both the major and the minor barre chord there. Do five different notes.",
    questions: [
      { q: "What note is at fret 5 on string 6?", options: ["G", "A", "B"], answer: 1, why: "E, F, F#, G, G#, A: five frets up from open E is A." },
      { q: "Where do you barre to play B minor with the E shape?", options: ["Fret 5", "Fret 7", "Fret 8"], answer: 1, why: "B is at fret 7 on string 6. Barre there and leave the middle finger off for minor." },
      { q: "Which pairs of notes have no sharp between them?", options: ["A-B and D-E", "B-C and E-F", "C-D and G-A"], answer: 1, why: "B to C and E to F are one fret apart. All the others are two." },
      { q: "In the E-shape barre, how do you turn major into minor?", options: ["Move the barre up one fret", "Lift the middle finger so string 3 drops one fret", "Leave out the sixth string"], answer: 1, why: "String 3 holds the third of the chord. Lowering the third by one fret makes any major chord minor." },
      { q: "F# and Gb are:", options: ["Two names for the same fret", "One fret apart", "Only found on string 6"], answer: 0, why: "A sharp of the note below and a flat of the note above are the same pitch." },
    ],
  },
];

export function getTheory(week: number): Theory | undefined {
  return theory.find((t) => t.week === week);
}
