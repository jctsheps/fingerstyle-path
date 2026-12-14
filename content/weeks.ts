import type { Checkpoint, Week } from "../lib/types";

export const weeks: Week[] = [
  { n: 1, track: "F", title: "Picking-hand foundations", play: "Which finger plays which string, planting, four arpeggio patterns over C, Am, G and Em with a click", theory: "A chord is three notes (root, third, fifth), which is why an arpeggio sounds like its chord", piece: "Arpeggio Study in C", written: true },
  { n: 2, track: "A", title: "Strumming in time", play: "A constant down-up strumming hand, three strum patterns, chord changes on time", theory: "Beats, bars, 4/4, quarter and eighth notes, and how tab shows rhythm", piece: "Four-Chord Song, played without stopping", written: true },
  { n: 3, track: "F", title: "The alternating thumb", play: "Alternating thumb bass, pinches (thumb and finger together), a first Travis pattern", theory: "Root notes: where the root sits in each open chord and why the thumb plays it", piece: "House of the Rising Sun", written: true },
  { n: 4, track: "A", title: "Barre chords from string 6", play: "E-shape barre chords, major and minor, anywhere on the neck", theory: "The 12-note musical alphabet, sharps and flats, note names on string 6, what separates major from minor", piece: "Walking the Neck", written: true },
  { n: 5, track: "F", title: "Travis picking", play: "Travis patterns over C, G, Am and F; changing chords without the thumb stopping", theory: "Root-and-fifth bass: why those two notes work under any chord", piece: "Travis study", written: false },
  { n: 6, track: "A", title: "Barre chords from string 5", play: "A-shape barre chords, choosing the nearest shape", theory: "Note names on string 5, octaves, the same chord in different voicings", piece: "Every chord in two places on the neck", written: false },
  { n: 7, track: "F", title: "Melody over bass", play: "Melody on the beat over an alternating bass", theory: "The major scale: the seven notes melodies come from, and its step pattern", piece: "Scarborough Fair, solo arrangement", written: false },
  { n: 8, track: "A", title: "Keys and chord families", play: "One progression in G, C, D, A and E; capo; moving a song to another key", theory: "Keys and chord numbers (I, IV, V, vi): why certain chords belong together", piece: "One progression in five keys", written: false },
  { n: 9, track: "F", title: "Syncopated melody", play: "Melody between the beats", theory: "Syncopation and off-beats, counting '1 and 2 and'", piece: "Wildwood Flower, Travis-style", written: false },
  { n: 10, track: "A", title: "Rhythm with dynamics", play: "16th-note strumming, muting, percussive slap", theory: "Subdividing the beat into four; how 3/4 and 6/8 feel different", piece: "Strummed accompaniment with dynamics", written: false },
  { n: 11, track: "F", title: "Colour and embellishment", play: "Hammer-ons, pull-offs and slides inside patterns; embellished chords", theory: "What sus2, sus4, add9 and maj7 mean as scale notes added to a chord", piece: "Greensleeves with embellishments", written: false },
  { n: 12, track: "A", title: "Pentatonic fills", play: "The minor pentatonic scale (one shape), short fills between chords", theory: "The pentatonic as five notes of the scale; relative major and minor", piece: "Fills added to the week 8 progressions", written: false },
  { n: 13, track: "F", title: "Classical technique", play: "Free strokes, evenness, speed", theory: "Minor keys and their chord family", piece: "A Giuliani or Carcassi study; Spanish Romance part 1", written: false },
  { n: 14, track: "A", title: "Sevenths and the blues", play: "Seventh chords, 12-bar blues, walking bass runs between chords", theory: "Dominant sevenths and why V7 pulls back to I; the 12-bar form", piece: "12-bar blues with bass runs", written: false },
  { n: 15, track: "F", title: "Up the neck", play: "Higher positions, drop D tuning, natural harmonics", theory: "Parallel major and minor (the E minor to E major shift in Spanish Romance)", piece: "Spanish Romance part 2, or Lágrima", written: false },
  { n: 16, track: "F+A", title: "Your own arrangement", play: "Building an arrangement from a melody and its chords", theory: "Harmonising a melody: picking chords from the key that contain the melody note", piece: "Your own arrangement, plus a three-piece set", written: false },
];

export const checkpoints: Checkpoint[] = [
  {
    afterWeek: 4,
    playing: "Your picking hand keeps time with a click and your thumb plays a steady bass. You strum in time with clean changes. You can find any major or minor chord with one barre shape. You have pieces you can play from first note to last.",
    theory: "You know what a chord is made of, can count a bar, and can name any note on string 6.",
    songs: ["Hallelujah (Leonard Cohen): 6/8 arpeggios, the same pattern as House of the Rising Sun", "Everybody Hurts (R.E.M.): slow arpeggios over D and G", "Stand By Me (Ben E. King): four chords, pattern C strumming", "Knockin' on Heaven's Door (Bob Dylan): G, D, Am and C with patterns B and C"],
  },
  {
    afterWeek: 8,
    playing: "Travis picking runs without thinking about it. You have a first true solo arrangement, melody and bass together. You know every major and minor chord in two places and can use a capo or transpose. Given a chord chart for most pop or folk songs, you can accompany it, strummed or picked.",
    theory: "You understand keys, can say why G, C, D and Em go together, and can predict the chords of a song in any of five keys.",
    songs: ["Dust in the Wind (Kansas): pure Travis picking", "Landslide (Fleetwood Mac): Travis picking with a capo", "Free Fallin' (Tom Petty / John Mayer's version): the whole song this time", "The Boxer (Simon & Garfunkel)"],
  },
  {
    afterWeek: 12,
    playing: "Five or six complete pieces. Your picking has syncopation and embellishments, so it sounds like playing rather than exercises. Your strumming has dynamics and percussive hits. You can drop simple fills between chords.",
    theory: "Chord names like Dsus4 or Cadd9 mean something to you, and you know which scale to use for fills in a given key.",
    songs: ["Blackbird (The Beatles)", "Yesterday (The Beatles): the full song", "Fast Car (Tracy Chapman): the riff with hammer-ons", "Wish You Were Here (Pink Floyd): intro fills and strumming"],
  },
  {
    afterWeek: 16,
    playing: "Eight or more complete pieces including two classical ones. You can take a song's melody and chords and build a basic fingerstyle arrangement yourself, and learn songs from tab in full rather than in fragments.",
    theory: "A working understanding of major and minor keys, chord construction, sevenths and harmonising a melody: enough to follow most guitar lessons, books and videos from here.",
    songs: ["Tears in Heaven (Eric Clapton)", "Classical Gas (Mason Williams): start to finish", "Stop This Train (John Mayer)", "Heart of Life (John Mayer)"],
  },
];
