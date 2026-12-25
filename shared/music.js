/* Music for every room, written for this place and played live by the page: no recordings, only the notes below and the little band under them.

   HOW TO READ THE TUNES, AND CHANGE THEM
   A line of music is a string. Bars are divided by |, notes by spaces, and every bar has to add up to the song's `bar` (music.check.js counts them).
     e5:3      the note E in the fifth octave, held for 3 steps. A step is an eighth note unless the song says otherwise. No number means 1 step
     f#5 bb4   sharp and flat;   .:2  silence for 2 steps;   _:2  the note before is still sounding
     d4+f4+a4  several notes at once;   e5!:2  a little louder;   e5?:2  a little softer;   e5~:2  slides in from the note before
     (a5 g5 / a5:2)   one of these, chosen afresh each time round. The first is the plain one and comes up most
   Accompaniments don't name notes, they follow the chords:
     1 2 3 4   the notes of the chord from the bottom up (1' is an octave higher);   x  all of them;   b  the bass note;   f  its fifth;   o  the bass an octave up
     hold      each chord for as long as it lasts
   Drums are capitals: K soft thump, M tom, B brush, S snare brush, H shaker, T tick, W tock, C cymbal, R roll.
   A song has `parts` (who plays, how loud, where they sit), sections (chords and lines), and a `form`: the sections in order, and who plays in each.
   In the form, whistle:tune means the whistle plays that section's `tune`; glock:tune+12 is an octave up; a name alone plays the pattern it has in `parts`.
   top: 3 leaves the lowest note of a held chord out, pedal lets notes ring until the chord changes, room and echo say how far away somebody sits.
   night: [by day, by night] and heat: [calm, wild] say how loud a part is at both ends; below nothing it keeps silent. */
(function (root) {
  const SONGS = {

    /* THE ISLAND. "Low Sun". Two notes, and a third one that keeps landing somewhere else: F sharp, E, and then A, B, C sharp. The door hums it, the
       march at the awards struts to it, and the last song of the night sings it slowly. By night the band goes home and a music box is left. */
    home: {
      tempo: 50, beat: 3, bar: 6, gain: 0.58, slow: .16, sigh: .14, loop: 1,
      parts: {
        harp: { on: 'harp', vol: .5, pan: -.3, room: .35, echo: .16, night: [1, .4], thin: 'night', play: "1 2 3 4 3 2 | 1 3 (2 4 2 3 / 4 3 2 3) | 1 2 4 3 (4 2 / 2 3) | (1 3 2 4 3 2 / 1:2 3 4:2 3)" },
        bass: { on: 'bass', vol: .62, pan: 0, room: .1, night: [1, 0], play: 'b:3 f:2 .' },
        pad: { on: 'glass', top: 3, vol: .3, pan: .1, room: .6, night: [.8, 1], play: 'hold' },
        whistle: { on: 'whistle', vol: .44, pan: .12, room: .4, echo: .2, night: [1, -.6] },
        box: { on: 'box', vol: .5, pan: .25, room: .45, echo: .22, night: [1, .8] },
        nightbox: { on: 'box', vol: .46, pan: .06, room: .5, echo: .25, night: [-.6, 1] },
        cello: { on: 'cello', vol: .36, pan: -.2, room: .4, night: [1, .2] },
        reed: { on: 'clarinet', vol: .42, pan: -.1, room: .4, echo: .14, night: [1, .1] },
      },
      I: { chords: 'Dadd9 | Gm6' },
      A: {
        chords: 'Dmaj7 | Gmaj7 | F#m7 | Bm7 | Em9 | Gm6 | D/A | A9sus',
        tune: "(f#5:2 e5 / f#5:2 e5 / g5:.5 f#5:1.5 e5) a4:3 | f#5:2 e5 b4:3 | (f#5:2 e5 / g5:.5 f#5:1.5 e5) c#5:3 | d5:2 c#5 b4:2 a4 | g5:2 f#5 b4:3 | g5:2 e5 bb4:3 | (a4:2 d5 / a4 b4 d5) f#5:3 | e5:5 .",
        under: 'd4:6 | d4:6 | c#4:6 | b3:6 | b3:6 | bb3:6 | a3:6 | g3:3 b3:3',
      },
      A2: {
        chords: 'Dmaj7 | Gmaj7 | F#m7 | Bm7 | Em9 | Gm6 | A9sus | D69',
        tune: "f#5:2 e5 a4:3 | (f#5:2 e5 / f#5 g5 e5) b4:3 | f#5:2 e5 (c#5:3 / c#5:2 e5) | d5:2 c#5 b4:2 a4 | g5:2 f#5 (b4:3 / b4 d5 e5) | g5:2 e5 bb4:3 | a4:2 b4 d5:2 e5 | d5:5 .",
        under: 'f#4:3 d4:3 | g4:3 d4:3 | a4:3 c#4:3 | f#4:3 d4:3 | g4:6 | bb4:3 g4:3 | e4:3 g4:3 | f#4:6',
      },
      B: {
        chords: 'Gmaj7 | A7/G | F#m7 | B7 | Em9 | C7#11 | D/A | A9sus A7',
        tune: "b4 d5 f#5 a5:3 | g5:2 e5 c#5:3 | a4 c#5 e5 f#5:3 | f#5:2 d#5 b4:3 | g4 b4 d5 f#5:3 | e5:2 d5 bb4:3 | (a4:2 d5 f#5:2 e5 / a4 b4 d5 f#5:2 e5) | e5:3 c#5:2 .",
        under: 'd4:6 | c#4:6 | c#4:6 | b3:3 d#4:3 | d4:6 | c4:3 bb3:3 | a3:6 | b3:3 a3:3',
        high: ".:6 | .:4 g5 (a5 / e5) | .:6 | .:4 f#5 a5 | .:6 | .:4 (e5 f#5 / d5 e5) | .:6 | .:6",
      },
      C: { // the tide goes out: the bass walks down a whole octave, B to B flat to A
        chords: 'Bm9 | F#m7/A | Gmaj7 | D/F# | Em7 | Bm7/D | Gm6/Bb | A9sus',
        tune: 'f#4:5 . | e4:3 c#5:3 | b4:5 . | a4:3 f#4:3 | g4:3 b4:3 | d5:5 c#5 | bb4:5 . | a4:5 .',
        high: ".:3 f#5:2 c#5 | .:6 | .:3 d5:2 (b4 / f#5) | .:6 | .:3 (b5:2 g5 / g5:2 b5) | .:6 | .:3 g5:2 e5 | .:3 (e5:2 b4 / b5:2 e5)",
      },
      form: ['I harp pad', 'A box:tune harp pad', 'A2 whistle:tune nightbox:tune harp bass pad cello:under', 'B whistle:tune nightbox:tune box:high harp bass pad cello:under', 'C reed:tune box:high harp pad bass', 'A box:tune harp pad cello:under', 'B reed:tune nightbox:tune box:high harp bass pad', 'A2 whistle:tune box:tune harp bass pad cello:under', 'I harp pad'],
    },

    /* THE DOOR. A chord that never quite settles, and three notes of the island's tune from the other side. */
    door: {
      tempo: 60, beat: 1, bar: 8, gain: 0.62, loop: 0,
      parts: {
        air: { on: 'glass', vol: .42, pan: -.06, room: .8, shimmer: 1, play: 'hold' },
        low: { on: 'cello', vol: .2, pan: .05, room: .5, play: 'b:7 .' },
        box: { on: 'box', vol: .46, pan: .25, room: .7, echo: .35, loose: .05 },
      },
      A: { chords: 'Dadd9 | Gmaj9 | Dadd9 | Gm6', tune: '.:8 | .:2 (f#5:1.5 e5:1.5 b4:3 / f#5:1.5 e5:1.5 d5:3 / .:3 b4:3) | .:8 | .:3 (e5:1.5 d5:1.5 bb4:2 / d5:1.5 bb4:3.5 / .:5)' },
      B: { chords: 'Dadd9 | Em9 | F#m7 | A9sus', tune: '.:2 (f#5:1.5 e5:1.5 a4:3 / a4:1.5 d5:1.5 e5:3) | .:8 | .:3 (e5:1.5 c#5:1.5 a4:2 / c#5:1.5 e5:3.5) | .:8' },
      form: ['A air', 'B air low box:tune', 'A air low box:tune'],
    },

    /* THE LIBRARY. "Tiptoe". A clarinet creeping along the shelves in D minor, something low and pompous answering from behind them, and a clock. */
    fictionary: {
      tempo: 92, beat: 2, bar: 8, swing: .61, gain: 0.68, sigh: .05, loop: 1,
      parts: {
        clar: { on: 'clarinet', vol: .5, pan: .12, room: .3, echo: .1 },
        bassoon: { on: 'bassoon', vol: .46, pan: -.35, room: .25 },
        bell: { on: 'celesta', vol: .42, pan: .32, room: .4, echo: .18 },
        pizz: { on: 'pizz', vol: .62, pan: -.1, room: .3 },
        bass: { on: 'bass', vol: .7, pan: -.05, room: .1, play: 'b .:3 f .:3 | b .:3 f . (b . / .:2)' },
        plink: { on: 'pizz', vol: .3, pan: .28, room: .3, play: '.:2 2+3+4 .:3 2+3+4 . | .:2 2+3+4 .:3 (2+3+4 . / 2+3 4)' },
        clock: { on: 'drum', vol: .2, pan: .4, room: .4, play: 'T .:3 W .:3' },
        brush: { on: 'drum', vol: .27, pan: -.2, room: .2, play: '.:2 B .:3 B .' },
        pad: { on: 'glass', top: 3, vol: .2, pan: 0, room: .6, play: 'hold' },
      },
      I: { chords: 'Dm6 | A7', tune: '.:8 | .:2 (a4 . c#5 . e5 . / e5 . c#5 . a4 .)' },
      A: {
        chords: 'Dm6 | Dm6 | Bb7 | A7 | Dm6 | Gm6 | Em7b5 A7 | Dm',
        tune: '. a4 d5 c#5 d5:2 f5:2 | (e5 d5 / e5 d5 / f5:.5 e5:.5 d5) b4:4 .:2 | . bb4 d5 c#5 d5:2 f5:2 | e5 d5 c#5:2 a4:2 .:2 | . a4 d5 c#5 d5:2 a5~:2 | (g5 f5 / g5:.5 a5:.5 f5) e5:2 bb4:2 .:2 | . g4 bb4 d5 c#5:2 e5 g5 | f5 . d5 .:5',
        under: 'f3:4 a3:4 | b3:4 a3:2 .:2 | ab3:6 .:2 | g3:4 c#4:2 .:2 | a3:4 b3:4 | bb3:4 g3:2 .:2 | g3:4 e3:2 g3:2 | f3:2 .:6',
        reply: '.:8 | .:6 f3 d3 | .:8 | .:6 (c#3 e3 / e3 a3) | .:8 | .:6 g3 e3 | .:8 | .:3 (a3 . d3 .:2 / a3 g#3 a3 d3 .)',
      },
      B: {
        chords: 'Gm7 | C9 | Fmaj7 | Bbmaj7 | Em7b5 | A7b9 | Dm6 | A7',
        tune: '(bb4:2 d5 / bb4 c5 d5) f5:3 d5:2 | e5:3 d5 bb4:2 c5:2 | (a4:2 c5 / a4 bb4 c5) e5:3 c5:2 | d5:3 c5 a4:4 | (g4:2 bb4 / g4 a4 bb4) d5:3 bb4:2 | c#5:3 bb4 g4:2 e4:2 | f4:2 a4 b4:3 d5:2 | c#5:2 .:2 (e5 . a4 . / a4 . c#5 .)',
        under: 'f4:8 | e4:8 | e4:8 | d4:8 | d4:8 | c#4:8 | d4:8 | c#4:4 .:4',
      },
      C: { // it strikes something o'clock, and everybody freezes
        chords: 'Dm | Eb/D | Dm | Bdim7 | Gm6 | A7 | Dm6 | A7',
        tune: '. a4 d5 c#5 d5 .:3 | . bb4 eb5 d5 eb5 .:3 | . a4 d5 c#5 d5 f5 .:2 | g#5~:3 .:5 | .:2 g5:2 e5 d5 bb4:2 | a4:2 c#5 e5 g5:2 .:2 | (f5:2 e5 d5 / f5 e5 f5 d5) b4:2 .:2 | .:2 c#5 . e5 . a4 .',
        reply: '.:5 a3 . d3 | .:5 bb3 . eb3 | .:6 f3 d3 | .:4 (f3 . b2 . / .:4) | .:8 | .:6 e3 c#3 | .:6 d3 f3 | .:8',
        stop: 'b .:7',
      },
      form: ['I pizz:tune clock bass', 'A clar:tune bassoon:reply bass plink clock', 'A clar:tune bassoon:under bass plink brush', 'B bell:tune clar:under bass brush pad', 'C clar:tune bassoon:reply bass:stop clock', 'B clar:tune bell:tune bass plink brush pad', 'A pizz:tune bassoon:reply bell:tune bass clock pad', 'A clar:tune bassoon:under bass plink brush', 'I clock bass pad'],
    },

    /* THE BOATHOUSE. "Room for One More". A shanty on a wheezing squeezebox; every third bar it drops off the edge of the key, like a boat off a wave.
       When somebody shouts Lifeboat it all speeds up. */
    lifeboat: {
      tempo: 88, beat: 3, bar: 6, gain: 0.7, rush: .46, loop: 1,
      parts: {
        whistle: { on: 'whistle', vol: .46, pan: .18, room: .25, echo: .08 },
        squeeze: { on: 'squeeze', vol: .4, pan: -.22, room: .2 },
        fiddle: { on: 'cello', vol: .34, pan: .3, room: .3 },
        reed: { on: 'clarinet', vol: .44, pan: -.1, room: .3 },
        crew: { on: 'crew', vol: .5, pan: 0, room: .35 },
        bass: { on: 'bass', vol: .5, pan: 0, room: .08, play: 'b:2 . f:2 . | b:2 . f:2 (. / b)' },
        chop: { on: 'squeeze', vol: .2, pan: -.22, room: .2, play: '.:2 2+3+4 .:2 2+3+4' },
        wheeze: { on: 'squeeze', top: 3, vol: .2, pan: -.22, room: .3, play: 'hold' },
        stomp: { on: 'drum', vol: .3, pan: .05, room: .15, heat: [.75, 1.3], play: 'K .:2 B .:2' },
        spoons: { on: 'drum', vol: .22, pan: .35, room: .15, heat: [.6, 1.5], play: '.:2 T .:2 T | .:2 T . T T' },
        panic: { on: 'pizz', vol: .42, pan: .3, room: .2, heat: [-.7, 1], play: "1' 2' 3' 4' 3' 2' | 1' 3' 2' 4' 3' 1'" },
        gallop: { on: 'drum', vol: .34, pan: -.3, room: .15, heat: [-.7, 1], play: 'H . H H . H' },
      },
      I: { chords: 'G | F | C/E | G', lick: '.:6 | .:6 | .:6 | .:3 (d4 e4 f#4 / b3 c4 d4)' },
      A: {
        chords: 'G | G | F | C | G | Em | C D | G',
        tune: 'g4:2 a4 b4:2 d5 | (e5 d5 b4 / e5:2 b4) d5:3 | c5:2 a4 f4:2 a4 | g4:3 e4:2 d4 | (g4:2 a4 / g4 g4 a4) b4:2 d5 | g5:2 f#5 e5:2 b4 | c5 b4 a4 d5:2 f#4 | g4:3 .:2 d4',
        under: 'b3:3 d4:3 | g4:3 d4:3 | f4:3 c4:3 | e4:3 c4:3 | b3:3 d4:3 | e4:3 g4:3 | e4:3 f#4:3 | d4:4 .:2',
      },
      A2: {
        chords: 'G | G | F | C | G | Em | C D | G',
        tune: 'g4:2 a4 b4:2 d5 | (e5 d5 b4 / e5 f#5 e5) d5:3 | c5:2 a4 (f4:2 a4 / f4 g4 a4) | g4:3 e4:2 d4 | g4:2 a4 b4:2 d5 | g5:2 f#5 e5:2 d5 | c5 e5 g5 f#5:2 a5 | g5:3 .:3',
        under: 'd4:3 b3:3 | b4:3 g4:3 | a4:3 f4:3 | c4:3 e4:3 | b3:3 d4:3 | b4:3 g4:3 | g4:3 a4:3 | b4:4 .:2',
      },
      B: {
        chords: 'C | G | C | D | Em | C | Am D7 | G',
        tune: 'e5:2 e5 e5:2 g5 | d5:3 b4:3 | e5:2 e5 (e5 f#5 g5 / g5 f#5 e5) | a5:3 d5:2 . | g5:2 f#5 e5:2 d5 | (e5:2 d5 / e5 d5 c5) c5:2 b4 | a4:2 c5 f#4:2 a4 | g4:3 .:3',
        yo: '.:6 | .:3 g3:2 b3! | .:6 | .:3 d3:2 f#3! | .:6 | .:3 e3:2 g3! | .:6 | g3!:2 .:4',
        under: 'g4:3 c4:3 | g4:3 d4:3 | g4:3 e4:3 | f#4:3 a4:3 | b4:3 g4:3 | g4:3 e4:3 | e4:3 d4:3 | d4:4 .:2',
      },
      C: { // somebody feels seasick
        chords: 'Em | Em | Fmaj7 | Fmaj7 | Em | A7 | D | D7',
        tune: 'e4:3 g4:2 a4 | b4:4 a4 g4 | a4:3 c5:2 b4 | (a4:3 f4:3 / a4:2 g4 f4:3) | g4:3 b4:2 a4 | c#5:3 e5:2 g5 | f#5:3 e5:2 d5 | a4 b4 c5 d5:3',
        under: 'b3:6 | g3:6 | a3:6 | c4:6 | b3:6 | g3:3 a3:3 | a3:6 | c4:6',
      },
      D: {
        chords: 'G | D/F# | Em | C | G/B | C | D | D7',
        tune: "d5:2 b4 d5:2 b4 | a4:3 d5:3 | g5:2 e5 g5:2 e5 | c5:3 e5:3 | d5:2 b4 g4:2 b4 | c5 d5 e5 (a5:2 g5 / g5:2 e5) | f#5:3 d5:3 | .:3 d5 e5 f#5",
        under: 'b3:6 | a3:6 | b3:6 | g3:3 c4:3 | d4:6 | e4:6 | a3:3 f#4:3 | c4:6',
      },
      form: ['I wheeze squeeze:lick stomp bass', 'A whistle:tune chop bass stomp panic gallop', 'A2 squeeze:tune fiddle:under bass stomp spoons panic gallop', 'B whistle:tune squeeze:tune-12 crew:yo chop bass stomp spoons panic gallop', 'C reed:tune fiddle:under wheeze bass panic gallop', 'D whistle:tune fiddle:under chop bass stomp panic gallop', 'A2 fiddle:tune chop crew:under-12 bass stomp spoons panic gallop', 'B squeeze:tune whistle:tune crew:yo chop bass stomp spoons panic gallop', 'I wheeze bass stomp'],
    },

    /* THE FOREST. "Nineteen Trees". Five notes, wooden bars, and a pattern that breathes in and out. As the trees go (heat), the thirds go out of the
       chords, the pattern loses notes, and a drum starts somewhere behind you. */
    grow: {
      tempo: 74, beat: 2, bar: 8, gain: 0.66, sigh: .07, loop: 1,
      parts: {
        kal: { on: 'kalimba', vol: .5, pan: -.3, room: .4, echo: .2, breathe: 4, thin: 'heat', heat: [1, .75], play: "(1 . 3 . 4 . 2 . / 1 . 3 4 . 2 . 3) | (. 2 . 4 . 3 . 1 / 1 . 2 . 4 . 3 .) | 1 . 3 . 2 . 4 . | (. 3 . 4 . 2 . 3 / . 2 . 3 4 . 2 .)" },
        mar: { on: 'marimba', vol: .6, pan: .12, room: .4, echo: .12 },
        low: { on: 'marimba', vol: .62, pan: .05, room: .3, play: 'b:3 .:2 f:3 | b:5 (f:3 / .:3)' },
        pad: { on: 'glass', top: 3, vol: .32, pan: 0, room: .7, breathe: 2, heat: [1, 1.2], play: 'hold' },
        flute: { on: 'flute', vol: .4, pan: .28, room: .55, echo: .2, heat: [1, .5] },
        drum: { on: 'drum', vol: .6, pan: -.1, room: .5, heat: [-.35, 1.1], play: 'M .:2 M .:4 | M .:7' },
        rattle: { on: 'drum', vol: .16, pan: .4, room: .4, heat: [.8, .3], play: '.:4 H . H . | .:6 H H' },
        wind: { on: 'wind', vol: .4, pan: 0, room: .5, heat: [-.4, 1.2], play: 'b:8 | .:8' },
        bird: { on: 'flute', vol: .16, pan: .55, room: .9, echo: .3, heat: [1, -1.5] },
      },
      I: { chords: 'Aadd9 | F#m7', dark: 'Asus2 | F#m11' },
      A: {
        chords: 'Aadd9 | F#m7 | Dmaj9 | E6 | Aadd9 | C#m7 | D69 | Aadd9/E',
        dark: 'Asus2 | F#m11 | Bm11 | Esus | Asus2 | F#m11 | Bm11 | Esus2',
        tune: 'e5:3 f#5:3 b4:2 | c#5:3 a4:5 | e5:3 f#5:3 (a5:2 / a5 f#5) | e5:3 b4:5 | e5:3 f#5:3 b4:2 | (c#5:3 e5:3 / c#5:2 e5:4) b4:2 | f#4:3 a4:3 b4:2 | a4:6 .:2',
        call: '.:8 | .:8 | .:8 | (.:8 / .:3 e5 . c#5 .:2) | .:8 | .:8 | .:8 | .:2 (e5 . c#5 .:3 / e5 e5 . c#5 .:2 / .:6)',
      },
      B: {
        chords: 'D69 | D69 | A/C# | F#m7 | D69 | Bm9 | A/E | E6',
        dark: 'Bm11 | Bm11 | F#m11 | F#m11 | Bm11 | Bm11 | Esus | Esus2',
        tune: 'a4:3 b4:3 f#5:2 | e5:3 b4:5 | a4:3 (b4:3 / c#5:3) e5:2 | c#5:7 . | a4:3 b4:3 f#5:2 | a5:3 f#5:3 (e5:2 / c#5:2) | e5:3 c#5:3 a4:2 | b4:7 .',
      },
      C: {
        chords: 'F#m7 | A/E | Bm9 | E6 | F#m7 | A | Dmaj9 | Esus',
        dark: 'F#m11 | Esus2 | Bm11 | Esus | F#m11 | Asus2 | Bm11 | Esus',
        tune: 'f#4:3 a4:3 b4:2 | c#5:3 a4:5 | b4:3 a4:3 f#4:2 | e4:7 . | f#4:3 a4:3 b4:2 | e5:3 c#5:5 | b4:3 c#5:3 (e5:2 / a4:2) | b4:7 .',
      },
      form: ['I kal pad drum wind', 'A mar:tune kal low pad drum wind bird:call', 'B mar:tune kal low pad rattle drum wind', 'A flute:tune kal low pad rattle drum wind bird:call', 'C mar:tune-12 kal pad drum wind', 'B flute:tune mar:tune-12 kal low pad rattle drum wind', 'A mar:tune kal low pad drum wind bird:call', 'I kal low pad drum wind'],
    },

    /* THE CINEMA BY THE SEA. "Second Feature". A slow foxtrot for the walk home that nobody wants to take yet: a clarinet that has seen this one before,
       a music box for the projector, and a bridge that nearly remembers another tune. It is quiet enough to think through. */
    badly: {
      tempo: 63, beat: 2, bar: 8, swing: .6, gain: 0.69, sigh: .08, loop: 1,
      parts: {
        clar: { on: 'clarinet', vol: .44, pan: .14, room: .42, echo: .14 },
        whistle: { on: 'whistle', vol: .3, pan: -.2, room: .5, echo: .2 },
        box: { on: 'box', vol: .38, pan: .32, room: .5, echo: .24 },
        harp: { on: 'harp', vol: .36, pan: -.32, room: .4, echo: .12, play: "1 . 2 3 4 . 3 2 | 1 . 3 (2 4 / 4 3) . (3 2 / 2 3)" },
        bass: { on: 'bass', vol: .58, pan: 0, room: .1, play: 'b:3 . f:3 . | b:3 . f:2 . (b / f)' },
        pad: { on: 'glass', top: 3, vol: .24, pan: .05, room: .7, play: 'hold' },
        cello: { on: 'cello', vol: .3, pan: -.18, room: .42 },
        brush: { on: 'drum', vol: .2, pan: .2, room: .2, play: '. . B . . . B . | . . B . . H B .' },
        reel: { on: 'drum', vol: .1, pan: .42, room: .2, play: 'T . T . T . T T' },
      },
      I: { chords: 'Fmaj7 | Gm7 C9' },
      A: {
        chords: 'Fmaj9 | D7b9 | Gm7 | C9 | Am7 | Dm7 | Gm7 C9 | F69',
        tune: '. c5 (d5 e5 / e5 d5) a5:3 g5 | f#5:3 eb5 c5:4 | . bb4 c5 d5 g5:3 f5 | e5:3 d5 bb4:4 | . a4 c5 e5 (g5:3 e5 / a5:3 g5) | f5:3 e5 d5:2 a4:2 | (bb4 d5 f5:2 / bb4:2 d5 f5) e5:2 d5:2 | c5:6 .:2',
        under: 'a3:4 e4:4 | c4:4 f#3:4 | f3:4 bb3:4 | bb3:4 g3:4 | g3:4 c4:4 | c4:4 a3:4 | bb3:4 g3:4 | a3:6 .:2',
        reply: '.:8 | .:5 (f#5 a5 c6 / c6 a5 f#5) | .:8 | .:5 (g5 bb5 d6 / d6 bb5 g5) | .:8 | .:8 | .:8 | .:3 (c6 a5 f5 d5 . / a5 c6 f5 . .)',
      },
      B: {
        chords: 'Bbmaj7 | Bbm6 | Am7 | D7b9 | Gm9 | Bbm6 | C9sus | C9',
        tune: 'd5:3 f5 a5:4 | g5:3 f5 db5:4 | c5:3 e5 g5:4 | (f#5:3 e5 eb5:4 / f#5:2 a5 f#5 eb5:4) | d5:3 f5 a5:3 bb5 | g5:3 f5 db5:4 | d5:3 c5 bb4:4 | . c5 d5 e5 g5:2 .:2',
        under: 'd4:8 | db4:8 | c4:8 | c4:4 f#3:4 | bb3:8 | bb3:4 db4:4 | f3:8 | e3:4 g3:4',
      },
      C: { // the reel is changed: only the box and the harp, and somebody whistling in the dark
        chords: 'Dm9 | G9 | Cmaj7 | Am7 | Dm7 | Bbm6 | Am7 D7b9 | Gm7 C9',
        tune: 'f5:3 e5 c5:4 | b4:3 a4 d5:4 | e5:3 d5 b4:4 | c5:6 .:2 | f5:3 e5 (c5:4 / a5:3 g5) | g5:3 f5 db5:4 | c5:2 e5:2 eb5:2 c5:2 | bb4:3 d5 c5:2 .:2',
      },
      form: ['I harp reel', 'A clar:tune harp bass pad', 'A clar:tune box:reply harp bass pad brush cello:under', 'B whistle:tune cello:under harp bass brush pad', 'A box:tune harp bass pad cello:under', 'C box:tune harp pad reel', 'B clar:tune cello:under harp bass brush pad', 'A whistle:tune box:reply harp bass brush pad cello:under', 'I harp bass pad reel'],
    },

    /* THE RIVER. "Pull". The game's own drum keeps the time, so this one has no drum on the beat: it leaves that place empty. Between races the same tune
       lies in the bottom of the boat with a mandolin. In a race that gets close it goes up a step. */
    oar: {
      tempo: 78, beat: 2, bar: 8, gain: 0.66, sigh: .06, loop: 0, lift: 2,
      parts: {
        fiddle: { on: 'squeeze', vol: .4, pan: .15, room: .22, echo: .06 },
        whistle: { on: 'whistle', vol: .4, pan: .2, room: .25, echo: .08 },
        horn: { on: 'horn', vol: .5, pan: -.2, room: .35 },
        crew: { on: 'crew', vol: .56, pan: 0, room: .35 },
        mando: { on: 'mandolin', vol: .62, pan: .15, room: .35, echo: .16 },
        cello: { on: 'cello', vol: .36, pan: -.25, room: .4 },
        bass: { on: 'bass', vol: .74, pan: 0, room: .08, play: 'b:2 . b f:2 . f | b:2 . b f:2 (b f / . f)' },
        slowbass: { on: 'bass', vol: .66, pan: 0, room: .1, play: 'b:5 .:3 | b:3 . f:3 .' },
        heave: { on: 'squeeze', vol: .19, pan: -.2, room: .2, play: '.:2 2+3+4 .:3 2+3+4 .' },
        drone: { on: 'glass', top: 3, vol: .34, pan: -.1, room: .6, play: 'hold' },
        stroke: { on: 'drum', vol: .34, pan: .1, room: .2, play: '. . B . . . B .' },
        pick: { on: 'harp', vol: .44, pan: -.24, room: .35, echo: .1, play: "1 3 2 4 (3 2 / 2 3) 4 3 | 1 2 4 3 2 4 (3 2 / 2 3)" },
        shaker: { on: 'drum', vol: .24, pan: .35, room: .15, heat: [-.25, 1], play: 'H . H H . H H .' },
        run: { on: 'pizz', vol: .42, pan: .32, room: .2, heat: [-.45, 1], play: "1' 2' 3' 2' 4' 3' 2' 3' | 1' 3' 2' 3' 4' 3' 2' 1'" },
        toms: { on: 'drum', vol: .5, pan: -.25, room: .25, heat: [-.9, 1], play: '.:3 M . . . M | .:3 M .:2 M M' },
      },
      A: {
        chords: 'Dm | G/D | Dm | C | F | G | Bb A7 | Dm',
        tune: 'a4:3 g4 a4:3 c5 | b4:3 a4 g4:4 | a4:3 g4 a4:3 d5 | (e5:3 d5 / e5 f5 e5 d5) c5:4 | f5:3 e5 c5:3 a4 | b4:3 d5 g4:4 | f5:2 d5:2 e5:2 c#5:2 | d5:6 .:2',
        under: 'f4:4 d4:4 | d4:4 b3:4 | a3:4 f4:4 | g4:4 e4:4 | a4:4 f4:4 | g4:4 d4:4 | d4:4 e4:2 g4:2 | f4:6 .:2',
        yo: 'd3:3 . a3:3 . | .:8 | d3:3 . a3:3 . | .:4 c3!:2 .:2 | .:8 | .:4 g3!:2 .:2 | .:8 | d3!:2 . d3! . .:3',
      },
      B: {
        chords: 'F | C/E | Dm | Bb | F/A | Gm7 | Bb C | A7',
        tune: 'c5:2 f5:4 e5 f5 | g5:3 e5 c5:4 | f5:3 e5 d5:2 a4:2 | bb4:2 d5:2 f5:4 | a5:3 g5 f5:2 c5:2 | (d5:3 f5 / d5:2 c5 d5) bb4:4 | d5:2 f5:2 e5:2 g5:2 | e5:4 c#5:2 .:2',
        under: 'a4:4 f4:4 | g4:4 e4:4 | f4:4 d4:4 | d4:4 bb3:4 | c4:4 f4:4 | f4:4 g4:4 | f4:4 g4:4 | g4:4 e4:4',
      },
      C: { // the narrow part of the river
        chords: 'Dm | Dm | C/D | C/D | Bb | Gm | A7sus | A7',
        tune: 'd4:2 d4 d4 f4:2 d4:2 | d4:2 d4 d4 a4:2 f4:2 | e4:2 e4 e4 g4:2 e4:2 | e4:2 e4 e4 c5:2 g4:2 | f4:2 f4 f4 bb4:2 f4:2 | g4:2 g4 g4 d5:2 bb4:2 | a4:2 a4 a4 e5:2 d5:2 | c#5:2 c#5 c#5 g5:2 e5:2',
        yo: '.:8 | .:4 d3!:2 .:2 | .:8 | .:4 c3!:2 .:2 | bb2:7 . | g3:7 . | a3:7 . | a3!:2 . a3! a3!:2 .:2',
      },
      form: ['A mando:tune drone slowbass', 'B mando:tune cello:under pick drone slowbass', 'A cello:tune-12 pick drone slowbass', 'C mando:tune drone slowbass', 'B whistle:tune pick drone slowbass', 'A mando:tune cello:under pick drone slowbass'],
      race: ['A fiddle:tune crew:yo bass heave stroke shaker run toms', 'B whistle:tune horn:under bass heave stroke shaker run toms', 'A fiddle:tune mando:tune horn:under bass heave stroke shaker run toms', 'C horn:tune crew:yo bass heave shaker run toms', 'B whistle:tune fiddle:tune horn:under bass heave stroke shaker run toms', 'A horn:tune fiddle:tune crew:yo bass heave stroke shaker run toms'],
    },

    /* THE GUIDE. "Lamp". One quiet piano, and a middle part where the lamp goes out and there are stars. */
    book: {
      tempo: 60, beat: 2, bar: 8, gain: 0.56, sigh: .25, loop: 1,
      parts: {
        right: { on: 'felt', pedal: 1, vol: .72, pan: .12, room: .5, loose: .03 },
        left: { on: 'felt', pedal: 1, vol: .4, pan: -.15, room: .45, loose: .03, play: "b:2 1 (2 3:4 / 3 2:4) | b:3 (2+3:5 / 1 3:4) | b:2 (1 3 2:4 / 2 1 3:4) | b:4 (2+4:4 / .:4)" },
        deep: { on: 'felt', vol: .4, pan: -.1, room: .5, play: 'b:8' },
        pad: { on: 'glass', top: 3, vol: .22, pan: 0, room: .8, play: 'hold' },
        star: { on: 'box', vol: .4, pan: .28, room: .8, echo: .35 },
        cello: { on: 'cello', vol: .26, pan: -.3, room: .5 },
      },
      I: { chords: 'Ebadd9 | Abmaj9' },
      A: {
        chords: 'Ebmaj9 | Bb/D | Cm9 | Gm7 | Abmaj9 | Eb/G | Fm9 | Bb9sus',
        tune: '.:2 g5:2 f5:2 bb4:2 | d5:6 .:2 | .:2 eb5:2 d5:2 g4:2 | bb4:6 .:2 | .:2 c5:2 bb4:2 eb5:2 | (g5:4 f5 eb5:3 / g5:3 f5 eb5:4) | .:2 ab4:2 c5:2 g5:2 | f5:6 .:2',
      },
      A2: {
        chords: 'Ebmaj9 | Bb/D | Cm9 | Gm7 | Abmaj9 | Eb/G | Fm9 Bb9sus | Ebadd9',
        tune: '.:2 g5:2 f5:2 (bb4:2 / bb4 c5) | d5:6 .:2 | .:2 eb5:2 d5:2 g4:2 | bb4:6 .:2 | .:2 c5:2 bb4:2 eb5:2 | g5:4 bb5:2 g5:2 | ab5:2 g5:2 f5:2 c5:2 | eb5:6 .:2',
        under: 'g3:8 | f3:8 | eb3:8 | d3:8 | c4:8 | bb3:8 | ab3:4 c4:4 | bb3:6 .:2',
      },
      B: {
        chords: 'Cm7 | Gm7/Bb | Abmaj7 | Ebmaj7/G | Fm7 | Abm6 | Eb/Bb | Bb9sus',
        tune: 'eb5:3 d5 eb5:2 g5:2 | f5:2 d5:5 . | c5:3 bb4 c5:2 eb5:2 | d5:2 bb4:5 . | ab4:3 g4 ab4:2 c5:2 | (b4:2 ab4:2 / b4:3 ab4) f4:4 | g4:4 bb4:4 | c5:2 bb4:4 .:2',
        under: 'g3:8 | f3:8 | eb3:8 | d3:8 | c3:8 | b3:8 | bb3:8 | ab3:6 .:2',
      },
      S: { // the stars
        chords: 'Abmaj9 | Abmaj9 | Bmaj7 | Bmaj7 | Gbmaj9 | Gbmaj9 | Bb9sus | Bb9sus',
        tune: '.:3 (g5:5 / eb5:2 g5:3) | .:5 bb5:3 | .:3 (bb5:5 / f#5:2 bb5:3) | .:5 d#5:3 | .:3 (f5:5 / db5:2 f5:3) | .:5 ab5:3 | .:3 (eb5:5 / f5:2 eb5:3) | .:5 c5:3',
      },
      form: ['I left', 'A right:tune left', 'A2 right:tune left cello:under', 'B right:tune left pad cello:under', 'S star:tune deep pad', 'A right:tune left pad', 'A2 right:tune left cello:under star:tune'],
    },

    /* AWARDS NIGHT. The island's tune in its best trousers: a march for a very small procession. In between, every room walks past and waves:
       the shanty, the tiptoe, the forest, the river. cue('credits') changes to the last song, cue('end') brings it home. */
    finale: {
      tempo: 100, beat: 2, bar: 8, gain: 0.8, loop: 1,
      parts: {
        horn: { on: 'horn', vol: .56, pan: -.12, room: .3 },
        horn2: { on: 'horn', vol: .36, pan: .2, room: .3 },
        glock: { on: 'celesta', vol: .26, pan: .3, room: .35, echo: .06 },
        whistle: { on: 'whistle', vol: .46, pan: .15, room: .28 },
        clar: { on: 'clarinet', vol: .5, pan: .1, room: .3 },
        bassoon: { on: 'bassoon', vol: .44, pan: -.3, room: .25 },
        mar: { on: 'marimba', vol: .66, pan: .15, room: .35, echo: .1 },
        kal: { on: 'kalimba', vol: .44, pan: -.3, room: .4, echo: .15, play: "1 . 3 . 4 . 2 . | . 2 . 4 . 3 . 1" },
        crew: { on: 'crew', vol: .5, pan: 0, room: .35 },
        squeeze: { on: 'squeeze', vol: .4, pan: .1, room: .25 },
        tuba: { on: 'tuba', vol: .62, pan: 0, room: .15, play: 'b:2 .:2 f:2 .:2 | b:2 .:2 f:2 (.:2 / b f)' },
        pah: { on: 'squeeze', vol: .17, pan: -.2, room: .2, play: '.:2 2+3+4 .:3 2+3+4 .' },
        pizz: { on: 'pizz', vol: .3, pan: -.25, room: .25, play: '.:2 2+3+4 .:3 2+3+4 .' },
        snare: { on: 'drum', vol: .32, pan: .12, room: .2, play: 'S . . S? S . S . | S . . S? S? S? S .' },
        thump: { on: 'drum', vol: .44, pan: 0, room: .15, play: 'K .:3 K .:3' },
        clock: { on: 'drum', vol: .24, pan: .45, room: .3, play: 'T .:3 W .:3' },
        pad: { on: 'glass', top: 3, vol: .26, pan: 0, room: .6, play: 'hold' },
      },
      I: { chords: 'Bb | F7', tune: 'bb4 . bb4 . d5 . bb4 . | c5 . a4 . f4:2 .:2' },
      M: {
        chords: 'Bb | Gm | F/A | Bb | Eb | D7 Gm | Cm F7 | Bb',
        tune: 'd5:1.5 c5:.5 f4:2 (f4:1.5 f4:.5 f4:2 / f4 f4 f4 f4) | d5:1.5 c5:.5 g4:2 (g4:1.5 g4:.5 g4:2 / g4:1.5 a4:.5 bb4:2) | d5:1.5 c5:.5 a4:2 a4:1.5 c5:.5 f5:2 | d5:2 bb4:2 (f5:3 . / f5:1.5 f5:.5 f5 .) | g5:1.5 f5:.5 eb5:2 (eb5:1.5 d5:.5 eb5:2 / eb5:1.5 f5:.5 g5:2) | a4:1.5 d5:.5 f#5:2 g5:2 d5:2 | eb5:1.5 d5:.5 c5:2 a4:1.5 c5:.5 eb5:2 | d5:2 (f4 f4 / d5 c5) bb4:2 .:2',
        under: 'bb4:4 d4:4 | bb4:4 d4:4 | f4:4 c4:4 | f4:2 d4:2 bb3:4 | bb4:4 g4:4 | f#4:4 bb4:2 g4:2 | g4:4 eb4:4 | f4:4 d4:2 .:2',
      },
      L: { chords: 'Bb | Ab Eb | Bb | F7', tune: 'bb4:1.5 c5:.5 d5:1.5 f5:.5 g5 f5 d5:2 | eb5:1.5 c5:.5 ab4:1.5 c5:.5 bb4:2 g4:2 | bb4:1.5 c5:.5 d5:1.5 f5:.5 bb5:2 a5 g5 | f5:2 a4:1.5 c5:.5 f5:3 .', yo: '.:4 bb3!:2 .:2 | .:4 eb3!:2 .:2 | .:4 bb3!:2 .:2 | f3!:2 .:2 f3!:2 .:2' },
      T: { chords: 'Gm6 | Gm6 | Eb7 | D7', tune: '. d4 g4 f#4 g4:2 bb4:2 | a4 g4 e4:4 .:2 | . eb4 g4 f#4 g4:2 bb4:2 | a4 g4 f#4:2 d4:2 .:2', reply: '.:8 | .:6 bb3 g3 | .:8 | .:6 f#3 d3' },
      G: { chords: 'Ebadd9 | Cm7 | Abmaj9 | Bb6', tune: 'bb4:3 c5:3 f4:2 | g4:3 eb4:5 | bb4:3 c5:3 eb5:2 | bb4:3 f4:4 .' },
      O: { chords: 'Cm | F/C | Cm | Bb', tune: 'g4:3 f4 g4:3 bb4 | a4:3 g4 f4:4 | g4:3 f4 g4:3 c5 | d5:3 c5 bb4:3 .', yo: 'c3:3 . g3:3 . | .:4 f3!:2 .:2 | c3:3 . g3:3 . | .:4 bb3!:2 .:2' },
      form: ['I horn:tune snare thump', 'M horn:tune tuba pah snare thump', 'L whistle:tune squeeze:tune-12 crew:yo tuba pah thump', 'M horn:tune glock:tune+12 horn2:under tuba pah snare thump', 'T clar:tune bassoon:reply pizz clock tuba', 'G mar:tune kal pad thump', 'M whistle:tune glock:tune horn2:under tuba pizz snare', 'O horn:tune-12 squeeze:tune crew:yo tuba pah thump', 'M horn:tune glock:tune+12 horn2:under tuba pah snare thump'],
      credits: { // "The Low Sun, Going Home"
        tempo: 70, beat: 2, bar: 8, gain: 0.52, sigh: .14, loop: 1,
        parts: {
          felt: { on: 'felt', pedal: 1, vol: .7, pan: .05, room: .45, loose: .02 },
          left: { on: 'felt', pedal: 1, vol: .38, pan: -.15, room: .4, loose: .02, play: "b:2 1 2 3 4 3 2 | b:2 1 3 2 (4 3 2 / 3:3)" },
          lead: { on: 'whistle', vol: .46, pan: .1, room: .4, echo: .14 },
          reed: { on: 'clarinet', vol: .42, pan: -.15, room: .4 },
          hum: { on: 'crew', vol: .44, pan: -.05, room: .5 },
          cello: { on: 'cello', vol: .38, pan: -.25, room: .4 },
          box: { on: 'box', vol: .42, pan: .3, room: .5, echo: .2 },
          pad: { on: 'glass', top: 3, vol: .3, pan: 0, room: .6, play: 'hold' },
          bass: { on: 'bass', vol: .66, pan: 0, room: .1, play: 'b:3 b f:4 | b:3 (f b:4 / b f:4)' },
          brush: { on: 'drum', vol: .26, pan: .15, room: .25, play: 'K? . B . K? . B . | K? . B . . K? B .' },
        },
        I: { chords: 'Dadd9 | Gmaj7' },
        V: {
          chords: 'D | Bm7 | Gmaj7 | A9sus A | D/F# | Gmaj7 | Em7 A7 | D',
          tune: 'f#5:3 e5 a4:4 | f#5:3 e5 b4:4 | g5:3 f#5 d5:2 b4:2 | d5:2 e5:2 c#5:3 . | (f#5:3 e5 / f#5:2 g5:.5 f#5:.5 e5) a4:2 d5:2 | b5:3 a5 f#5:4 | g5:3 f#5 e5:2 c#5:2 | d5:6 .:2',
          under: 'd4:4 f#4:4 | d4:8 | d4:4 g4:4 | e4:4 e4:4 | d4:4 f#4:4 | g4:4 d4:4 | e4:4 g4:4 | f#4:6 .:2',
          deep: 'd3:7 . | b2:7 . | g3:7 . | a3:4 e3:3 . | f#3:7 . | g3:7 . | e3:4 a3:3 . | d3:7 .',
        },
        W: {
          chords: 'Gmaj7 | A7/G | F#m7 | Bm7 | Em7 | Gm6 | D/A | A9sus A7',
          tune: 'b4 d5 (g5 a5 / f#5 a5) b5:4 | a5:3 g5 e5:2 c#5:2 | a4 c#5 e5 f#5 a5:4 | f#5:3 e5 d5:2 b4:2 | g5:3 f#5 e5:2 b4:2 | bb4:2 d5 e5 g5:4 | f#5:3 e5 d5:2 a4:2 | e5:4 c#5:3 .',
          under: 'd4:8 | c#4:8 | c#4:4 e4:4 | d4:8 | b3:4 g4:4 | bb3:4 e4:4 | d4:4 f#4:4 | b3:4 g4:4',
          deep: 'g3:7 . | g3:7 . | f#3:7 . | b2:7 . | e3:7 . | g3:7 . | a3:7 . | a3:4 e3:3 .',
        },
        form: ['I left', 'V felt:tune left', 'V lead:tune left bass brush pad cello:under', 'W reed:tune box:tune left bass brush pad cello:under', 'V lead:tune box:tune hum:deep left bass brush pad cello:under', 'W lead:tune hum:deep left bass brush pad cello:under', 'V felt:tune box:tune left pad cello:under'],
      },
      end: { // the last page: home by way of the one sad chord
        tempo: 74, beat: 2, bar: 8, gain: 0.52, once: 1, brake: .35,
        parts: {
          lead: { on: 'whistle', vol: .44, pan: .1, room: .45, echo: .14 },
          felt: { on: 'felt', pedal: 1, vol: .6, pan: 0, room: .5, play: 'b:2 1 2 3 4:3 | b:2 1 2 3:4' },
          box: { on: 'box', vol: .5, pan: .28, room: .6, echo: .25 },
          cello: { on: 'cello', vol: .4, pan: -.2, room: .45 },
          pad: { on: 'glass', vol: .36, pan: 0, room: .7, play: 'hold' },
          thump: { on: 'drum', vol: .4, pan: 0, room: .3 },
        },
        E: {
          chords: 'Gmaj7 | Gm6 | D/A A9sus | Dadd9 | Dadd9',
          tune: 'f#5:3 e5 b4:4 | g5:3 e5 bb4:4 | f#5:2 d5:2 e5:4 | d5:8 | .:8',
          under: 'd4:8 | bb3:8 | a3:4 g3:4 | f#3:8 | _:8', last: '.:8 | .:8 | .:8 | .:4 f#5 e5 a5:2 | d5:8', roll: '.:8 | .:8 | .:8 | K .:7 | .:8',
        },
        form: ['E lead:tune felt cello:under pad box:last thump:roll'],
      },
      award: { // a roll on the drum, and then a flourish: four of them, in turn. A step here is a sixteenth, so the roll is 8 of them long: 1.2 seconds
        tempo: 100, beat: 4, bar: 8, gain: 0.8, once: 1,
        parts: {
          roll: { on: 'drum', vol: .56, pan: 0, room: .25 }, top: { on: 'horn', vol: .66, pan: -.1, room: .35 }, mid: { on: 'horn', vol: .46, pan: .22, room: .35 }, low: { on: 'horn', vol: .46, pan: -.28, room: .35 },
          tuba: { on: 'tuba', vol: .6, pan: 0, room: .2 }, bell: { on: 'celesta', vol: .4, pan: .3, room: .5, echo: .1 },
        },
        F1: { chords: 'Bb | Bb | Bb', top: '.:8 | d5:2 d5 d5 f5:2 d5:2 | bb5:7 .', mid: '.:8 | bb4:2 bb4 bb4 d5:2 bb4:2 | f5:7 .', low: '.:8 | f4:2 f4 f4 bb4:2 f4:2 | d5:7 .', tuba: '.:8 | bb2:2 .:2 f2:2 .:2 | bb2:5 .:3', bell: '.:8 | .:8 | .:2 d6 f6 bb5:4', roll: 'R:8 | K!:2 .:2 K:2 K:2 | K!:2 C:6' },
        F2: { chords: 'Gb | Gb Ab | Bb', top: '.:8 | db5:2 db5 db5 eb5:4 | f5:7 .', mid: '.:8 | bb4:2 bb4 bb4 c5:4 | d5:7 .', low: '.:8 | gb4:2 gb4 gb4 ab4:4 | bb4:7 .', tuba: '.:8 | gb2:4 ab2:4 | bb2:5 .:3', bell: '.:8 | .:8 | .:2 bb5 d6 f6:4', roll: 'R:8 | K!:4 K:4 | K!:2 C:6' },
        F3: { chords: 'F7 | F7 | Bb', top: '.:8 | c5 . c5 . eb5 . c5 . | f5:3 d5 bb4:4', mid: '.:8 | a4 . a4 . c5 . a4 . | d5:3 bb4 f4:4', low: '.:8 | eb4 . eb4 . a4 . eb4 . | bb4:3 f4 d4:4', tuba: '.:8 | f2:2 .:2 a2:2 .:2 | bb2:3 . bb2:4', bell: '.:8 | .:8 | .:4 f6 d6 bb5:2', roll: 'R:8 | K .:3 K .:3 | K!:2 C:2 K:4' },
        F4: { chords: 'Bb | B | Bb', top: '.:8 | f5:2 f5 f5 g5:2 a5:2 | b5:2 bb5~:5 .', mid: '.:8 | d5:2 d5 d5 eb5:2 f5:2 | f#5:2 f5~:5 .', low: '.:8 | bb4:2 bb4 bb4 bb4:2 c5:2 | d#5:2 d5~:5 .', tuba: '.:8 | bb2:2 .:2 eb2:2 f2:2 | b2:2 bb2~:5 .', bell: '.:8 | .:8 | .:3 d6 f6 bb5:3', roll: 'R:8 | K!:2 .:2 K:2 K:2 | K!:2 C:6' }, // the whole band lands on the wrong note, and slides
        form: ['F1 top:top mid:mid low:low tuba:tuba bell:bell roll:roll', 'F2 top:top mid:mid low:low tuba:tuba bell:bell roll:roll', 'F3 top:top mid:mid low:low tuba:tuba bell:bell roll:roll', 'F4 top:top mid:mid low:low tuba:tuba bell:bell roll:roll'],
      },
    },
  };

  /* THE BAND. Every instrument is one or two oscillators and a gain, so a phone can carry all of them at once.
     w: how strong each overtone is. a: seconds to speak. fall: seconds to die away once struck. s, r: how loud it holds, and how fast it lets go.
     cut: a filter that opens at the first number (times the pitch) and closes to the second. over: an extra ring [times the pitch, how loud, how long].
     vib: wobble [hundredths of a semitone, seconds before it starts]. two: a second reed this many hundredths out of tune. knock: the thud of the hammer */
  const BAND = {
    box: { w: [1], a: .002, fall: .62, over: [[4, .16, .16], [6.8, .06, .05]], lv: .9 },
    celesta: { w: [1, .06], a: .003, fall: .36, over: [[4, .2, .12]], damp: .3, lv: .85 },
    harp: { w: [1, .42, .2, .1, .05, .025], a: .004, fall: .37, cut: [6, 1.6, .12], lv: .8 },
    mandolin: { w: [1, .6, .38, .26, .16, .1, .06, .03], a: .003, fall: .3, cut: [7, 2, .1], two: 7, knock: [1500, .1, .02], lv: .62 },
    pizz: { w: [1, .5, .34, .2, .12, .06, .03], a: .004, fall: .13, cut: [6, 1.3, .06], knock: [320, .22, .03], lv: 1 },
    marimba: { w: [1], a: .003, fall: .3, over: [[4, .24, .05]], knock: [500, .26, .025], lv: 1.05 },
    kalimba: { w: [1, .1, .03], a: .003, fall: .42, over: [[5.4, .12, .04]], knock: [900, .12, .02], lv: .85 },
    felt: { w: [1, .4, .16, .1, .05, .03, .015], a: .006, fall: .95, cut: [5, 1.5, .3], damp: .28, knock: [240, .16, .04], lv: .85 },
    bass: { w: [1, .62, .3, .12, .05, .02], a: .008, fall: .55, cut: [6, 2.2, .16], damp: .06, lv: .95 },
    tuba: { w: [1, .7, .42, .2, .09, .04], a: .025, s: .62, d: .12, r: .05, cut: [5, 3, .1], lv: .7 },
    whistle: { w: [1, .05, .26, .03, .1, .02, .035], a: .028, s: .82, d: .15, r: .07, vib: [13, .32], lv: .62 },
    flute: { w: [1, .2, .07, .02], a: .06, s: .9, d: .2, r: .12, vib: [10, .4], lv: .72, breath: .05 },
    clarinet: { w: [1, .03, .55, .05, .27, .06, .11, .04, .05], a: .03, s: .85, d: .1, r: .06, vib: [7, .45], cut: [7, 5, .1], lv: .56 },
    bassoon: { w: [.62, 1, .7, .4, .24, .13, .07, .04], a: .025, s: .7, d: .1, r: .05, cut: [8, 5, .1], lv: .5 },
    squeeze: { w: [1, .62, .5, .36, .26, .16, .1, .06, .03], a: .035, s: .88, d: .1, r: .06, two: 11, cut: [7, 6, .1], lv: .42 },
    cello: { w: [1, .6, .42, .28, .18, .11, .06, .03], a: .09, s: .85, d: .2, r: .14, vib: [9, .4], cut: [4, 5, .3], lv: .5 },
    horn: { w: [1, .66, .46, .28, .17, .1, .05, .03], a: .03, s: .72, d: .14, r: .07, vib: [6, .5], cut: [3, 6, .05], lv: .56 },
    crew: { w: [1, .8, .4, .2, .16, .05], a: .05, s: .8, d: .15, r: .1, two: 9, vib: [12, .3], cut: [5, 4, .1], lv: .5 },
    glass: { w: [1, .3, .1, .05, .02], a: .8, s: 1, d: .1, r: .38, two: 6, lv: .5 },
    wind: { wind: 1, lv: 1 },
  };
  // drums: a dropping tone [from, to, seconds, loud] and a breath of noise [filter, from, to, narrowness, seconds to speak, seconds long, loud]
  const DRUM = {
    K: { t: [96, 50, .17, 1], n: ['lowpass', 300, 120, .5, .002, .04, .5] }, M: { t: [118, 72, .3, .9], n: ['lowpass', 420, 160, .5, .002, .05, .3] }, B: { n: ['bandpass', 1500, 2600, .7, .035, .13, .5] }, S: { t: [190, 150, .05, .16], n: ['bandpass', 1900, 1500, .6, .004, .09, .6] },
    H: { n: ['bandpass', 3400, 3000, 1.1, .012, .045, .5] }, T: { t: [1180, 1020, .035, .5], n: ['bandpass', 2000, 1700, 2, .001, .015, .5] }, W: { t: [780, 690, .05, .6], n: ['bandpass', 1300, 1000, 2, .001, .02, .5] }, C: { n: ['bandpass', 3600, 2400, .4, .02, 1, .42] },
  };
  // chords: which notes, counted in semitones from the root, most wanted last
  const CHORD = { '': [0, 4, 7, 0], m: [0, 3, 7, 0], 6: [0, 4, 7, 9], m6: [0, 3, 7, 9], 69: [4, 7, 9, 2], 7: [0, 4, 7, 10], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10], maj9: [4, 7, 11, 2], m9: [3, 7, 10, 2], 9: [4, 7, 10, 2], add9: [0, 4, 7, 2], sus: [0, 5, 7, 0], sus2: [0, 2, 7, 0], '9sus': [5, 7, 10, 2], '7sus': [0, 5, 7, 10], m11: [0, 3, 5, 10], dim7: [0, 3, 6, 9], m7b5: [0, 3, 6, 10], '7b9': [4, 7, 10, 1], '7#11': [4, 6, 10, 2] };

  /* --- reading the strings --- */
  const PC = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, R = () => Math.random(), clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (p, k) => p ? Math.max(0, p[0] + (p[1] - p[0]) * k) : 1, hz = m => 440 * 2 ** ((m - 69) / 12);
  const pc = s => (PC[s[0].toLowerCase()] + (s[1] === '#' ? 1 : s[1] === 'b' ? -1 : 0) + 12) % 12, midi = s => { const m = /^([a-g])([#b]?)(\d)$/.exec(s); return m && PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (+m[3] + 1); };
  const notes = s => s.trim().split(/\s+/).map(t => { const m = /^([^:!?~]+)([!?~]*)(?::([\d.]+))?$/.exec(t); if (!m) throw Error('music: ' + t); return { n: m[1].split('+'), d: +(m[3] || 1), loud: m[2].includes('!') ? 1.3 : m[2].includes('?') ? .7 : 1, slide: m[2].includes('~') }; });
  const read = memo(s => s === 'hold' ? 'hold' : s.split('|').map(b => (b.match(/\([^)]*\)|[^\s()]+/g) || []).map(t => t[0] === '(' ? { any: t.slice(1, -1).split('/').map(notes), was: 0 } : { any: [notes(t)] })));
  const chords = memo((s, len) => s.split('|').map(b => { const l = b.trim().split(/\s+/); return l.map((c, i) => { const m = /^([A-G][#b]?)([^/]*)(?:\/([A-G][#b]?))?$/.exec(c); if (!m || !CHORD[m[2]]) throw Error('music: ' + c); return { name: c, u: i * len / l.length, d: len / l.length, pcs: CHORD[m[2]].map(x => (x + pc(m[1])) % 12), root: pc(m[1]), bass: pc(m[3] || m[1]), q: m[2] }; }); }));
  const form = memo(s => { const [sec, ...who] = s.split(' '); return { sec, who: who.map(w => { const m = /^(\w+)(?::(\w+))?([+-]\d+)?$/.exec(w); return { part: m[1], line: m[2], up: +(m[3] || 0) }; }) }; });
  function memo(f) { const M = new Map(); return (s, x) => { let v = M.get(s); if (!v) M.set(s, v = f(s, x)); return v; }; }
  const pick = g => { if (g.any.length < 2) return g.any[0]; let k = R() < .42 ? 0 : 1 + Math.floor(R() * (g.any.length - 1)); if (k === g.was && k) k = (k + 1) % g.any.length; g.was = k; return g.any[k]; };

  /* The hands on the chords: of all the ways to lay four notes, the one where the fingers move least from the chord before. */
  function lay(ch, last, bass) {
    let best = null, cost = 1e9; const LO = 50, HI = 74, far = ch.pcs.map(p => { const l = []; for (let m = LO + (p - LO % 12 + 12) % 12; m <= HI; m += 12) l.push(m); return l; });
    (function go(i, got) {
      if (i < far.length) { for (const m of far[i]) if (!got.includes(m)) go(i + 1, [...got, m]); return; }
      const v = got.slice().sort((a, b) => a - b); let c = Math.abs(v.reduce((a, b) => a + b, 0) / v.length - 62) * .7; for (let k = 1; k < v.length; k++) { const g = v[k] - v[k - 1]; c += g === 1 ? 2.5 : g > 8 ? (g - 8) * 1.5 : 0; } if (v[1] - v[0] < 3 && v[0] < 59) c += 3; if (v[0] < 54) c += (54 - v[0]) * .8;
      if (last) for (let k = 0; k < v.length; k++) { c += Math.abs(v[k] - last.v[k]); const a = (last.v[k] - last.b + 60) % 12, b = (v[k] - bass + 60) % 12; if ((a === 7 || !a) && a === b && v[k] !== last.v[k]) c += 1.6; } else c += Math.abs(v[0] - 58);
      if (c < cost) { cost = c; best = v; }
    })(0, []);
    return best;
  }
  const floor = (p, last) => { let best = 0, c = 99; for (let m = 37 + (p - 1 + 12) % 12; m <= 51; m += 12) { const q = Math.abs(m - (last ?? 43)) + Math.abs(m - 43) * .5; if (q < c) { c = q; best = m; } } return best; };

  /* --- the instruments, the room they are in, and the tape it all runs through --- */
  class Studio {
    constructor(c) {
      this.c = c; this.live = 0; this.most = 0; this.made = 0; this.ends = []; this.waves = {}; this.lfos = {}; this.vol = 1; const g = v => { const n = c.createGain(); n.gain.value = v; return n; };
      this.mix = g(1); this.level = g(1); this.ducked = g(1); this.door = g(0); const top = c.createBiquadFilter(); top.type = 'lowpass'; top.frequency.value = 6200; top.Q.value = .4; const low = c.createBiquadFilter(); low.type = 'highpass'; low.frequency.value = 38; low.Q.value = .5;
      const tape = c.createDelay(.05); tape.delayTime.value = .012; for (const [f, d] of [[.61, .0008], [.23, .0009], [4.7, .00004]]) { const o = c.createOscillator(), k = g(d); o.frequency.value = f; o.connect(k).connect(tape.delayTime); o.start(); }
      this.mix.connect(tape).connect(low).connect(top).connect(this.ducked).connect(this.level).connect(this.door).connect(c.destination);
      const N = Math.floor(c.sampleRate * 2.7), nb = c.createBuffer(1, N, c.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < N; i++) d[i] = R() * 2 - 1; const X = 2000; for (let i = 0; i < X; i++) d[i] = d[i] * (i / X) + d[N - X + i] * (1 - i / X); this.noise = nb; this.nl = (N - X) / c.sampleRate;
      // the room: a second and a half of noise that dies away and grows darker as it goes
      const L = Math.floor(c.sampleRate * 1.7), ir = c.createBuffer(2, L, c.sampleRate); for (let ch = 0; ch < 2; ch++) { const q = ir.getChannelData(ch); let y = 0, z = 0; const pre = Math.floor(c.sampleRate * (.011 + ch * .004)); for (let i = pre; i < L; i++) { const t = (i - pre) / c.sampleRate, k = .42 * Math.exp(-t * 2.2) + .05; y += ((R() * 2 - 1) - y) * k; z += (y - z) * .012; q[i] = (y - z) * Math.exp(-t * 4.1) * Math.min(1, t / .006) * Math.min(1, (L - i) / 4000); } }
      this.hall = c.createConvolver(); this.hall.buffer = ir; const wet = g(1.15); this.hall.connect(wet).connect(this.mix);
    }
    gain(v) { const n = this.c.createGain(); n.gain.value = v; return n; }
    wave(k) { return this.waves[k] ||= (() => { const w = BAND[k].w, im = new Float32Array(w.length + 1); w.forEach((v, i) => im[i + 1] = v); return this.c.createPeriodicWave(new Float32Array(w.length + 1), im); })(); }
    lfo(f) { return this.lfos[f] ||= (() => { const o = this.c.createOscillator(); o.frequency.value = f; o.start(); return o; })(); }
    done(last, end, all, more) { this.live++; this.made += all.length; last.onended = () => { this.live--; for (const n of all) n.disconnect(); more?.(); }; }
    voices(t) { let n = 0; this.ends = this.ends.filter(e => e > t && ++n); return n; }
    /* one note: struck things die away by themselves, blown and bowed things last as long as they are held */
    play(k, out, t, f, d, v, from) {
      const I = BAND[k], c = this.c; if (I.wind) return this.blow(out, t, d, v); v *= I.lv * (I.two ? .12 : .2); const g = c.createGain(), P = g.gain, all = [g], os = []; let end, vg = null; P.setValueAtTime(0, t);
      if (I.fall) { const tau = I.fall * (330 / f) ** .45, a = I.a; P.linearRampToValueAtTime(v, t + a); P.setTargetAtTime(0, t + a, tau); end = t + a + tau * 7; if (I.damp && t + d < end) { P.setTargetAtTime(0, Math.max(t + a + .02, t + d), I.damp); end = Math.min(end, Math.max(t + a + .02, t + d) + I.damp * 7); } }
      else { const a = Math.min(I.a, d * .5), off = t + Math.max(a + .01, d - I.r * .5); P.linearRampToValueAtTime(v, t + a); if (I.s < 1) P.setTargetAtTime(v * I.s, t + a, I.d); P.setTargetAtTime(0, off, I.r); end = off + I.r * 7; }
      let into = g; if (I.cut) { const b = c.createBiquadFilter(), hi = x => clamp(f * x, 260, 5600); b.type = 'lowpass'; b.Q.value = .3; b.frequency.setValueAtTime(hi(I.cut[0] * (.6 + v * 4)), t); b.frequency.setTargetAtTime(hi(I.cut[1]), t + I.a, I.cut[2]); b.connect(g); into = b; all.push(b); }
      if (I.vib && d > I.vib[1] + .15) { vg = c.createGain(); vg.gain.setValueAtTime(0, t); vg.gain.setValueAtTime(0, t + I.vib[1]); vg.gain.linearRampToValueAtTime(I.vib[0], t + I.vib[1] + .45); this.lfo(5.1).connect(vg); all.push(vg); }
      for (const cents of I.two ? [-I.two / 2, I.two / 2] : [0]) { const o = c.createOscillator(); o.setPeriodicWave(this.wave(k)); if (from) { o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(f, t + Math.min(.11, d * .5)); } else o.frequency.setValueAtTime(f, t); o.detune.value = cents; vg?.connect(o.detune); o.connect(into); o.start(t); o.stop(end); os.push(o); }
      for (const [x, lv, tau] of I.over || []) if (f * x < 5200) { const o = c.createOscillator(), h = c.createGain(); o.frequency.value = f * x; h.gain.setValueAtTime(0, t); h.gain.linearRampToValueAtTime(v * lv, t + .003); h.gain.setTargetAtTime(0, t + .003, tau); o.connect(h).connect(out); o.start(t); o.stop(t + tau * 8); all.push(o, h); }
      if (I.knock) this.puff(out, t, 'bandpass', I.knock[0], I.knock[0] * .8, .8, .002, I.knock[2], v * I.knock[1] * 3); if (I.breath) this.puff(out, t, 'bandpass', Math.min(4000, f * 2), f * 2, 1, .05, Math.min(d, .5), v * I.breath);
      g.connect(out); this.ends.push(end - (I.fall ? (end - t) * .5 : I.r * 5)); this.most = Math.max(this.most, this.voices(t)); this.done(os[0], end, [...all, ...os], vg && (() => this.lfo(5.1).disconnect(vg)));
    }
    puff(out, t, type, f0, f1, q, a, len, v) { const c = this.c, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; s.loop = true; s.loopEnd = this.nl; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f0, t); b.frequency.exponentialRampToValueAtTime(f1, t + a + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setTargetAtTime(0, t + a, len / 3); s.connect(b).connect(g).connect(out); s.start(t, R() * 2); s.stop(t + a + len * 2.4); this.done(s, 0, [s, b, g]); }
    drum(k, out, t, d, v) {
      if (k === 'R') return this.roll(out, t, d, v); const D = DRUM[k], c = this.c; v *= .2; if (D.t) { const [f0, f1, len, lv] = D.t, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len * .7); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * lv, t + .004); g.gain.setTargetAtTime(0, t + .004, len / 2.6); o.connect(g).connect(out); o.start(t); o.stop(t + len * 3); this.done(o, 0, [o, g]); }
      if (D.n) this.puff(out, t, D.n[0], D.n[1], D.n[2], D.n[3], D.n[4], D.n[5], v * D.n[6]);
    }
    // a drum roll is one breath of noise, opened and shut by hand 22 times a second, louder and louder
    roll(out, t, d, v) { const c = this.c, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(), n = Math.ceil(d * 240), q = new Float32Array(n); for (let i = 0; i < n; i++) { const u = i / 240 * 22, k = Math.floor(u), h = Math.sin(k * 12.9) * .12 + 1; q[i] = i > n - 4 ? 0 : v * .2 * Math.min(1, (u - k) * 9) * Math.exp(-(u - k) * 2.1) * h * (.22 + .78 * (i / n) ** 1.6); } q[0] = 0; b.type = 'bandpass'; b.frequency.setValueAtTime(900, t); b.frequency.linearRampToValueAtTime(1700, t + d); b.Q.value = .5; g.gain.setValueAtTime(0, t); g.gain.setValueCurveAtTime(q, t + .001, d); s.buffer = this.noise; s.loop = true; s.loopEnd = this.nl; s.connect(b).connect(g).connect(out); s.start(t, R()); s.stop(t + d + .02); this.done(s, 0, [s, b, g]); for (let i = 0; i < 6; i++) this.drum('K', out, t + i * d / 6, .1, v * (.16 + i * .1)); }
    blow(out, t, d, v) { const c = this.c, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; s.loop = true; s.loopEnd = this.nl; b.type = 'bandpass'; b.Q.value = 1.6; b.frequency.setValueAtTime(300, t); b.frequency.linearRampToValueAtTime(520 + R() * 260, t + d * .5); b.frequency.linearRampToValueAtTime(260, t + d * 1.3); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .12, t + d * .5); g.gain.linearRampToValueAtTime(0, t + d * 1.3); s.connect(b).connect(g).connect(out); s.start(t, R()); s.stop(t + d * 1.3 + .02); this.done(s, 0, [s, b, g]); }
  }

  /* --- one room's music, from the first bar until it is faded out --- */
  class Room {
    constructor(st, song, o = {}, kind = 'form') {
      this.st = st; this.s = song; this.o = o; this.form = song[kind].map(x => form(x)); this.once = !!song.once; this.heat = o.heat || 0; this.night = o.night || 0; this.strips = {}; this.q = []; this.at = -1; this.n = 0; this.up = 0; this.last = null; this.low = null; this.u = 0; this.prev = {};
      const c = st.c; this.dry = st.gain(0); this.wet = st.gain(0); this.echo = st.gain(1); this.dry.connect(st.mix); this.wet.connect(st.hall); this.k = this.step();
      const e = this.k * song.beat * (song.beat === 3 ? 2 / 3 : .75) * (song.bar === 8 && song.beat === 1 ? .6 : 1), dl = c.createDelay(2), dr = c.createDelay(2), dark = c.createBiquadFilter(), fb = st.gain(.34), pan = p => { if (!c.createStereoPanner) return st.gain(1); const n = c.createStereoPanner(); n.pan.value = p; return n; }, a = pan(-.5), b = pan(.5); this.ed = Math.min(1.9, e * 2); dl.delayTime.value = this.ed; dr.delayTime.value = this.ed; dark.type = 'lowpass'; dark.frequency.value = 1900; dark.Q.value = .3;
      this.echo.connect(dark).connect(dl); dl.connect(a).connect(this.dry); dl.connect(dr); dr.connect(b).connect(this.dry); dr.connect(fb).connect(dl); this.all = [this.dry, this.wet, this.echo, dl, dr, dark, fb, a, b]; this.pan = pan; this.secs = this.form.map(f => { const S = song[f.sec]; return { ...f, S, ch: chords(S.chords, song.bar), dk: S.dark && chords(S.dark, song.bar) }; }); this.total = this.secs.reduce((n, x) => n + x.ch.length, 0);
    }
    step() { const s = this.s, S = this.secs?.[this.sec], b = S ? this.where(this.at)[1] - S.ch.length + 1 : -1; return (s.sigh && !b ? 1 + s.sigh * (this.edge || 0) / s.bar : 1) * this.pace(); }
    pace() { const s = this.s; return this.o.beat ? this.o.beat / 1000 / s.beat : 60 / s.tempo / s.beat / (1 + (s.rush || 0) * this.heat) * (1 + (s.slow || 0) * this.night); }
    fade(v, t, sec) { for (const [g, k] of [[this.dry, 1], [this.wet, 1]]) { const p = g.gain, q = p.cancelAndHoldAtTime; if (q) p.cancelAndHoldAtTime(t); else { p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); } p.setTargetAtTime(v * this.s.gain * k, t, sec / 3); } }
    begin(t, sec = 1.5, from = 0) { this.t = t; this.u = 0; if (this.o.beat) this.find(t); else { this.at = -1; for (let k = 0; k < from; k++) this.at += this.secs[k].ch.length; this.bar(); } this.fade(1, t, sec); return this; }
    end(t, sec) { this.fade(0, t, sec); this.dying = t + sec * 1.7 + .1; }
    strip(k) { return this.strips[k] ||= (() => { const p = this.s.parts[k], st = this.st, g = st.gain(0), n = this.pan(p.pan || 0), o = { g, p, w: -1, all: [g, n] }; g.connect(n).connect(this.dry); for (const [v, to] of [[p.room, this.wet], [p.echo, this.echo]]) if (v) { const s = st.gain(v); n.connect(s).connect(to); o.all.push(s); } if (p.shimmer) { const m = st.gain(.22); st.lfo(.17).connect(m).connect(g.gain); o.off = () => st.lfo(.17).disconnect(m); o.all.push(m); } return o; })(); }
    weight(p) { return p.vol * lerp(p.night, this.night) * lerp(p.heat, this.heat); }
    // where this song is, found again from the clock on the wall: bar `n` of the whole form
    where(n) { let k = n % this.total, i = 0; if (n >= this.total && this.s.loop) { const intro = this.secs.slice(0, this.s.loop).reduce((a, x) => a + x.ch.length, 0); k = intro + (n - intro) % (this.total - intro); } while (k >= this.secs[i].ch.length) k -= this.secs[i++].ch.length; return [i, k]; }
    wall(n, u) { return (this.o.t0 + (n * this.s.bar + u) * this.k * 1000) / 1000 + this.st.off; }
    find(t) { const n = Math.floor((t - this.st.off - this.o.t0 / 1000) / (this.k * this.s.bar)); this.at = Math.max(0, n) - 1; this.bar(); this.t = this.wall(this.at, 0); this.u = 0; const u = (t - this.t) / this.k; this.q = this.q.filter(e => e.u >= u - .05); }
    time(u) { return this.t + (u - this.u) * this.k; }
    swung(u) { const s = this.s; if (!s.swing || this.o.beat) return u; const b = Math.floor(u / 2) * 2, f = (u - b) / 2; return b + 2 * (f < .5 ? f * 2 * s.swing : s.swing + (f - .5) * 2 * (1 - s.swing)); }
    /* write out the next bar: who plays what, with this time's ornaments */
    bar() {
      this.at++; const s = this.s, [i, b] = this.where(this.at); this.sec = i; if (this.once && this.at >= this.total) { this.over = true; return; } const S = this.secs[i], line = S.dk && this.heat > .5 ? S.dk : S.ch, q = this.q = []; if (!b && s.lift && this.o.beat) this.up = this.heat > .72 ? s.lift : this.heat < .4 ? 0 : this.up;
      const now = line[b].map(ch => { const low = this.low = floor(ch.bass, this.low), v = lay(ch, this.last, low); this.last = { v, b: low }; return { ...ch, v, low }; }), chord = u => now.findLast ? now.findLast(c => c.u <= u + 1e-6) : now.filter(c => c.u <= u + 1e-6).pop(), fifth = c => { const x = c.pcs.find(p => (p - c.root + 12) % 12 === 7) ?? c.root; let m = c.low - ((c.low - x + 120) % 12 || 12); if (m < 38) m += 12; return m; };
      for (const w of S.who) {
        const p = s.parts[w.part], text = w.line ? S.S[w.line] : p.play, bars = read(text), put = (u, d, m, o) => q.push({ u: this.swung(u), at: u, d: this.swung(u + d) - this.swung(u), m, p: w.part, line: w.line, ...o });
        if (bars === 'hold') { for (const c of now) c.v.slice(-(p.top || 4)).forEach((m, k) => put(c.u, c.d, m + this.up, { loud: 1, k, hold: 1 })); continue; }
        let u = 0; for (const g of bars[b % bars.length]) for (const t of pick(g)) {
          const c = chord(u); t.n.forEach((n, k) => { if (n === '.' || n === '_') return; const o = { loud: t.loud, k, slide: t.slide, soft: !w.line }; if (/^[A-Z]$/.test(n)) return put(u, t.d, n, o); let m = midi(n); const x = /^([1-4])('*)$/.exec(n);
            if (m != null) m += w.up; else if (x) m = c.v[x[1] - 1] + 12 * x[2].length; else if (n === 'b') m = c.low; else if (n === 'o') m = c.low + 12; else if (n === 'f') m = c.u === u && u ? c.low : fifth(c); else if (n === 'x') return c.v.forEach((m, k) => put(u, t.d, m + this.up, { ...o, k })); else throw Error('music: ' + n); put(u, t.d, m + this.up, o); }); u += t.d;
        }
      }
      q.sort((a, b) => a.u - b.u); this.now = now;
    }
    fire(e, t, now) {
      const p = this.s.parts[e.p], z = this.strip(e.p), w = this.weight(p), I = BAND[p.on]; if (w < .03) return; if (p.thin && e.u % this.s.beat && R() < .6 * (p.thin === 'night' ? this.night : this.heat)) return; if (e.soft && this.st.voices(t) >= 12) return;
      const loose = p.loose ?? (this.o.beat ? .006 : .011), beat = !(e.at % this.s.beat); let v = e.loud * (beat ? 1 : .87) * (.92 + R() * .16), d = e.d * this.k, ch = p.pedal && this.now.find(c => e.at >= c.u - 1e-6 && e.at < c.u + c.d - 1e-6); if (ch && e.m > 0 && ch.pcs.includes((e.m - this.up) % 12)) d = Math.max(e.d, ch.u + ch.d - e.u) * this.k; t = Math.max(now + .004, t + (R() - .4) * loose + (e.k || 0) * (I && I.fall ? .014 : .003)); if (p.breathe) v *= .5 + .5 * Math.sin(Math.PI * (((this.at + e.u / this.s.bar) / p.breathe) % 1)); if (e.line && e.m > 0) v *= 1 + clamp((e.m - 71) * .012, -.12, .12); { const S = this.secs[this.sec], x = (this.where(this.at)[1] + e.u / this.s.bar) / S.ch.length; v *= .9 + .16 * Math.sin(Math.PI * clamp(x, 0, 1)); }
      if (typeof e.m === 'string') { this.st.drum(e.m, z.g, t, d, v); if (this.log) this.log.push({ t, d, drum: e.m, p: e.p, v: v * w }); return; } const f = hz(e.m), before = this.prev[e.p]; this.st.play(p.on, z.g, t, f, e.hold ? d : d * .97, v, e.slide && before ? hz(before) : 0); this.prev[e.p] = e.m;
      if (this.log) this.log.push({ t, d, m: e.m, p: e.p, on: p.on, line: e.line, v: v * w, sec: this.form[this.sec].sec, bar: this.at, chord: this.now.find(c => e.at >= c.u - 1e-6 && e.at < c.u + c.d - 1e-6)?.name, v4: this.now.find(c => e.at >= c.u - 1e-6 && e.at < c.u + c.d - 1e-6)?.v.map(v => v + this.up) });
    }
    /* called ten times a second: everything due before `now + ahead` is handed to the band */
    tick(now, ahead) {
      if (this.over || this.t == null) return; const far = now + ahead; for (const k of new Set(this.secs[this.sec].who.map(w => w.part))) { const z = this.strip(k), w = this.weight(z.p); if (Math.abs(w - z.w) > .004) { z.w < 0 ? z.g.gain.setValueAtTime(w, now) : z.g.gain.setTargetAtTime(w, now, .3); z.w = w; } }
      // a change of pace starts from the last note already handed over
      const k = this.step() * (this.s.brake ? 1 + this.s.brake * (this.at + (this.edge || 0) / this.s.bar) / this.total : 1), e = this.edge || 0; if (Math.abs(k - this.k) > 1e-5 || this.o.beat) { const t = this.time(e); this.t = t; this.u = e; this.k = k; if (this.o.beat) { const off = this.wall(this.at, e) - t; if (Math.abs(off) < .3) this.t += clamp(off * .3, -.008, .008); } }
      const late = this.q.length ? now - this.time(this.q[0].u) : 0; if (late > .05 && !this.o.beat) this.t += late + .05; // the page was busy: carry on from here, never in a rush. In a race the missed notes are left out instead
      for (let n = 0; n < 900; n++) {
        if (this.q.length) { const e = this.q[0], t = this.time(e.u); if (t >= far) break; this.q.shift(); this.edge = Math.max(this.edge || 0, e.u); if (!this.o.beat || t > now - .03) this.fire(e, t, now); }
        else { const t = this.time(this.s.bar); if (t >= far + .1) break; this.t = this.o.beat ? t : Math.max(t, now + .02); this.u = 0; this.edge = 0; this.bar(); if (this.over) { this.done = t; break; } }
      }
    }
    gone() { for (const k in this.strips) { this.strips[k].off?.(); this.strips[k].all.forEach(n => n.disconnect()); } this.all.forEach(n => n.disconnect()); this.strips = {}; this.q = []; this.over = true; }
  }

  /* --- whoever stands in front: which song, which song next, and how one becomes the other --- */
  const ROLL = 1200; // milliseconds from cue('award') to the moment the flourish lands
  class Conductor {
    constructor() { this.st = null; this.rooms = []; this.cur = this.want = this.before = this.sting = null; this.heat = this.night = 0; this.turn = -1; this.log = null; }
    play(name, o = {}) {
      const s = SONGS[name]; if (!s) return; if (Number.isFinite(o.night)) this.night = clamp(o.night, 0, 1); const race = !!s.race && o.beat > 200 && o.beat < 3000 && Number.isFinite(o.t0), w = this.want, kind = race ? 'race' : 'form';
      if (Number.isFinite(o.heat)) this.heat = clamp(o.heat, 0, 1); else if (!w || w.name !== name || w.kind !== kind) this.heat = 0;
      if (w && w.name === name && (w.kind === kind || name === 'finale') && (!race || w.beat === o.beat && Math.abs(w.t0 - o.t0) < 70)) { if (race) { w.t0 = o.t0; if (this.cur?.w === w) this.cur.o.t0 = o.t0; } return; }
      if (name === 'finale' && w?.name !== 'finale') this.before = w; this.want = { name, kind, beat: race ? o.beat : 0, t0: race ? o.t0 : 0, quick: race && w?.kind === 'race', from: s.form[o.from] ? o.from : 0 };
    }
    stop(sec = 1.5) { this.want = this.before = null; this.out(sec); }
    out(sec) { if (this.st && this.cur) { this.cur.end(this.at, sec); this.cur = null; } this.sting?.end(this.at || 0, .3); this.sting = null; }
    cue(k) {
      const w = this.want; if (k === 'award') { if (w?.name === 'finale' && w.kind === 'form') w.sting = true; return ROLL; }
      if ((k === 'credits' || k === 'end') && (w?.name === 'finale' || k === 'end')) { if (w?.kind === k) return 0; if (k === 'end' && w?.name !== 'finale') this.before = w; this.want = { name: 'finale', kind: k }; } return 0;
    }
    room(song, kind, o, w) { const r = new Room(this.st, song, { ...o, heat: this.heat, night: this.night }, kind); r.w = w; if (this.log) { r.log = this.log; } this.rooms.push(r); return r; }
    tick(now, ahead, wall) {
      this.at = now; const w = this.want, st = this.st; if (!st) return; 
      // how the sound card's clock stands to the clock on the wall. It is read a little late, never early, so the furthest reading of the last second is the true one
      const off = now - wall / 1000; if (!st.offs || Math.abs(off - st.off) > .15) { st.offs = []; st.off = off; } st.offs.push(off); if (st.offs.length > 12) st.offs.shift(); const best = Math.max(...st.offs); st.off += Math.abs(best - st.off) > .04 || st.offs.length < 4 ? best - st.off : (best - st.off) * .2;
      if (w?.sting) { // a prize: the band stops, the drum rolls, and afterwards somebody else's tune walks on
        w.sting = false; const F = SONGS.finale, A = F.award, from = w.from = this.cur ? (this.cur.sec + 1) % F.form.length || 1 : w.from || 1; this.cur?.end(now, .3); this.cur = null; this.sting?.end(now, .12); this.turn = (this.turn + 1) % A.form.length; this.sting = this.room({ ...A, form: [A.form[this.turn]] }, 'form', {}, w).begin(now + .03, .02); w.wait = now + .03 + 3.6; w.from = from;
      }
      if (this.sting?.over) this.sting = null;
      if (w && this.cur?.w !== w && !(w.wait > now + ahead) && !(w.beat && st.offs.length < 3)) {
        const F = SONGS[w.name], song = w.kind === 'credits' || w.kind === 'end' ? F[w.kind] : F, had = this.cur; had?.end(now, w.quick ? .25 : w.kind === 'end' ? .5 : 1.5); if (w.kind !== 'form') this.sting?.end(now, .3);
        const at = w.wait > now ? w.wait : now + (w.kind === 'end' ? .5 : had ? .5 : .12); this.cur = this.room(song, w.kind === 'race' ? 'race' : 'form', w.beat ? { beat: w.beat, t0: w.t0 } : {}, w).begin(at, w.wait ? .1 : had || w.kind === 'end' ? .9 : w.name === 'finale' ? .2 : 2, w.from || 0); w.wait = 0;
      } else if (!w && this.cur) this.out(1);
      for (const r of this.rooms) { r.heat += clamp(this.heat - r.heat, -.05, .25); r.night = this.night; r.tick(now, ahead); if (r.over && r.dying == null) { r.dying = (r.done || now) + 7; if (r.w.kind === 'end') this.after = r.done + 3; } }
      if (this.after && now > this.after) { this.after = 0; if (this.want?.kind === 'end') { this.want = this.before; this.cur = null; this.before = null; } }
      this.rooms = this.rooms.filter(r => !(r.dying < now && (r.gone(), 1)));
    }
  }

  /* --- on the page: one switch with all the other sounds, nothing before the first touch, and quiet when company is about --- */
  const KEY = 'club-snd', LEVEL = 1, boss = new Conductor(), get = (s, k) => { try { return root[s].getItem(k) || ''; } catch { return ''; } }, put = (s, k, v) => { try { v ? root[s].setItem(k, v) : root[s].removeItem(k); } catch { } }, said = () => get('localStorage', KEY);
  let c = null, st = null, touched = false, alive = false, vol = 1, ducks = false, sound = null, last = 0, slow = 0, shut = false, quiet = Date.now() - +get('sessionStorage', 'club-mhush') < 18e5;
  const on = () => { let s; try { s = sound ? sound() : root.Tune ? root.Tune.on : root.Snd ? root.Snd.on : said() !== 'off'; } catch { } return !!s && !(quiet && said() !== 'on' && !root.Tune?.lent); }, ease = (p, v, sec) => p.setTargetAtTime(v, c.currentTime, sec / 3);
  // Putting the studio together takes a moment (the noise, the room). It is done behind the curtain, silent, so that the first touch only has to say: play
  function make() { const A = root.AudioContext || root.webkitAudioContext; if (!A) return; try { c = new A(); st = boss.st = new Studio(c); st.level.gain.value = vol * LEVEL; st.ducked.gain.value = ducks ? .3 : 1; } catch { c = null; } }
  function wake() { // only from a touch or a key, which is when the browser allows it
    if (!on() || !boss.want || document.hidden) return; if (!c) make(); if (!c) return; if (c.state !== 'running') c.resume()?.catch?.(() => { });
  }
  function tick() {
    const at = performance.now(), gap = (at - last) / 1000; last = at; if (document.hidden) return; const go = touched && !!boss.want && on() || alive && boss.rooms.length > 0 && !boss.want;
    if (!go) { if (alive) { alive = false; ease(st.door.gain, 0, .25); setTimeout(() => { if (!alive) c.suspend(); }, 400); } return; }
    if (!c) wake(); if (!c || c.state !== 'running') { if (c) c.resume()?.catch?.(() => { }); return; }
    if (!alive) { alive = true; st.offs = null; ease(st.door.gain, 1, .8); if (boss.cur?.o.beat) { boss.cur.end(c.currentTime, .05); boss.cur = null; } } // a race has gone on without us: find the beat again
    const cur = !!root.Curtain?.shut; if (cur !== shut) { shut = cur; ease(st.mix.gain, cur ? .0 : 1, cur ? .7 : 1.6); }
    slow = Math.max(slow * .97, gap < 3 ? gap : 0); boss.tick(c.currentTime, clamp(slow * 1.6, .35, 1.4), Date.now()); // the busier the page, the further ahead the notes are laid out
  }
  let real = false; const hello = () => { real = touched = true; wake(); };
  root.Music = {
    /* Which room we are in. Calling it again for the same room only brings news: { night: 0..1 }, { heat: 0..1 }, and for a race { beat: ms, t0: Date.now() at beat nought }. { from: 2 } starts with the third section */
    play(name, o) { boss.play(name, o); if (touched) tick(); }, stop(sec) { boss.stop(sec); },
    night(v) { if (Number.isFinite(v)) boss.night = clamp(v, 0, 1); }, heat(v) { if (Number.isFinite(v)) boss.heat = clamp(v, 0, 1); },
    cue(k) { const n = boss.cue(k); if (touched) tick(); return n; }, duck(v) { v = !!v; if (v === ducks) return; ducks = v; if (c) ease(st.ducked.gain, v ? .3 : 1, v ? .25 : 1.6); }, dip(sec = 1) { this.duck(true); clearTimeout(this.up_); this.up_ = setTimeout(() => this.duck(false), sec * 1000); }, level(v) { vol = clamp(+v || 0, 0, 2); if (c) ease(st.level.gain, vol * LEVEL, .4); },
    follow(f) { sound = f; }, // a page with a sound switch of its own says here how it stands
    hush() { quiet = true; put('sessionStorage', 'club-mhush', '' + Date.now()); if (!said()) dispatchEvent(new Event('club-hush')); }, /* every room's own sounds listen for this */ // other people are here, and their microphones are open: silent until this person turns the sound on by hand
    loud() { if (on()) return; const b = document.querySelector('#snd'); b?.click(); if (!on()) { b?.click(); put('localStorage', KEY, 'on'); } }, // by the page's own switch, and written down
    get on() { return on(); }, get playing() { return alive && boss.cur ? boss.want?.name + (boss.want?.kind === 'form' ? '' : ':' + boss.want?.kind) : ''; }, ROLL, SONGS,
    get state() { return { ctx: c?.state, alive, want: boss.want, live: st?.live, voices: st && c ? st.voices(c.currentTime) : 0, most: st?.most, made: st?.made, rooms: boss.rooms.length, sec: boss.cur?.sec, bar: boss.cur?.at, heat: boss.heat, night: boss.night, quiet, slow, at: c?.currentTime, cur: boss.cur }; },
    // for checking by eye what nobody can hear: plays into a file instead of the air. `when` is called every tenth of a second with the time and the conductor
    async render(name, sec, o = {}) { const rate = o.rate || 44100, oc = new (root.OfflineAudioContext || root.webkitOfflineAudioContext)(2, Math.ceil(sec * rate), rate), b = new Conductor(), s = b.st = new Studio(oc), T = o.wall || 1e9; b.log = []; s.door.gain.value = 1; b.play(name, o); const most = [], step = t => { o.when?.(t, b); b.tick(t, .35, T + t * 1000); most.push(s.voices(t)); }; let bad = null; step(0); for (let t = .1; t < sec - .1; t += .1) oc.suspend(t).then(() => { try { if (!bad) step(oc.currentTime); } catch (e) { bad = e; } oc.resume(); }); const t0 = performance.now(), buf = await oc.startRendering(); if (bad) throw bad; return { buf, log: b.log, most: Math.max(...most), voices: most, made: s.made, left: s.live, ms: performance.now() - t0 }; },
  };
  for (const e of ['pointerdown', 'pointerup', 'keydown', 'click']) { addEventListener(e, hello, true); } addEventListener('click', () => { if (touched) { wake(); tick(); } });
  document.addEventListener('visibilitychange', () => { if (!c) return; if (document.hidden) { if (alive) { alive = false; ease(st.door.gain, 0, .1); } setTimeout(() => { if (document.hidden) c.suspend(); }, 120); } else if (touched && on()) { last = performance.now(); c.resume()?.catch?.(() => { }); } });
  // the front page of a game has no loudspeaker of its own, so there is one in the corner. It presses the game's own
  let horn = null; function corner() { const P = root.PARTY, own = document.querySelector('#snd'), open = P?.open && document.querySelector(P.open), show = !!own && !own.offsetWidth && !!open?.offsetWidth && !!root.UI?.sign; if (!show) { if (horn) horn.hidden = true; return; } let s; try { s = sound ? sound() : root.Snd?.on; } catch { } s = !!s; if (!horn) { horn = document.createElement('button'); horn.type = 'button'; horn.id = 'horn'; horn.style.cssText = 'position:fixed;z-index:4;right:max(14px,env(safe-area-inset-right));top:max(14px,env(safe-area-inset-top));min-height:0;padding:0;border:0;cursor:var(--c-paw,pointer);background:#1a1740b0 center/27px no-repeat;box-shadow:0 0 0 3px #0f0c24,inset 0 3px 0 #ffffff18;image-rendering:pixelated'; horn.onclick = () => { document.querySelector('#snd').click(); setTimeout(corner, 0); }; document.body.append(horn); } horn.hidden = false; horn.style.width = horn.style.height = (innerHeight < 500 ? 44 : 48) + 'px'; if (horn.dataset.s !== '' + s) { horn.dataset.s = s; horn.style.backgroundImage = root.UI.sign(s ? 'loud' : 'mute'); horn.setAttribute('aria-label', s ? 'Sound is on. Turn it off' : 'Sound is off. Turn it on'); horn.title = s ? 'Sound on' : 'Sound off'; } }
  setInterval(corner, 400);
  setInterval(tick, 100);
  // coming straight from another room where it was playing, the browser may let the next tune start with the curtain. It decides; if it won't, the first touch does it
  addEventListener('pagehide', () => { if (alive) put('sessionStorage', 'club-music', '' + Date.now()); });
  addEventListener('load', () => { if (!c && on()) make(); const from = +get('sessionStorage', 'club-music'); put('sessionStorage', 'club-music'); if (Date.now() - from < 2e4 && !touched) { touched = true; wake(); setTimeout(() => { if (!real && c?.state !== 'running') touched = false; }, 900); } if (quiet && !said()) dispatchEvent(new Event('club-hush')); company(); });
  // is anybody else here? The same rule as Tune.hush(), looked after here so that no game has to think of it
  async function company() { if (root.Relay?.kind !== 'website') return; let room = null; while (!room) { room = await root.Relay.open().catch(() => null); if (!room) await new Promise(y => setTimeout(y, 8000)); } let alone = 0; const name = q => q && typeof q === 'object' && !!(typeof q.n === 'string' && q.n || typeof q.nm === 'string' && q.nm || Array.isArray(q.me) && q.me[0]), look = e => { if (root.Party?.leading || root.Party?.boss && !root.Party.boss.gone || room.peers().some(p => !p.isMe && !p.sameTab && (name(p.presence) || p.presence?.G))) { alone = -1; root.Music.hush(); } else if (!e && alone >= 0 && ++alone > 3 && quiet) { quiet = false; put('sessionStorage', 'club-mhush'); } }; look(); setInterval(look, 2500); room.onPeers?.(look); }
})(window);
