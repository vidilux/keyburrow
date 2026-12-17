/* builders.js — short helpers for writing lessons from Unit 3 onwards.
   Each one returns a step like those described at the top of curriculum.js.
   Music is typed the way score.js explains: 'E4:q D4 C4:h'. */

const shuffle = list => list.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(p => p[1]);

/* ---------- Scales and chords, worked out from their patterns ---------- */

/* The note a certain number of letters and semitones above another.
   above('D4', 2, 4) is F#4: two letters up, four semitones up. */
function above(name, letters, semitones) {
  const from = pitch(name), step = from.step + letters;
  const plain = LETTERS[step % 7] + Math.floor(step / 7);
  const shift = from.midi + semitones - midiOf(plain);
  return plain[0] + (shift < 0 ? 'b' : '#').repeat(Math.abs(shift)) + plain[1];
}

const SCALES = {
  major:    [0, 2, 4, 5, 7, 9, 11, 12],
  minor:    [0, 2, 3, 5, 7, 8, 10, 12],      // natural minor
  harmonic: [0, 2, 3, 5, 7, 8, 11, 12],      // minor with a raised seventh
};
const scale = (root, kind = 'major') => SCALES[kind].map((semis, i) => above(root, i, semis));
const upDown = names => [...names, ...names.slice(0, -1).reverse()];
const RH_SCALE = '12312345', LH_SCALE = '54321321';       // the usual fingers for most scales
// Which finger plays which key, e.g. fingering(scale('C4'), RH_SCALE)
const fingering = (names, digits) => Object.fromEntries(names.map((n, i) => [midiOf(n), Number(digits[i])]));
// The same, printed above the notes as real sheet music does: 'C4!1 D4!2 E4!3'
const fingered = (names, digits) => names.map((n, i) => n + '!' + digits[i]).join(' ');

const CHORDS = {
  major: [[0, 0], [2, 4], [4, 7]],
  minor: [[0, 0], [2, 3], [4, 7]],
  dom7:  [[0, 0], [2, 4], [4, 7], [6, 10]],
  maj7:  [[0, 0], [2, 4], [4, 7], [6, 11]],
  min7:  [[0, 0], [2, 3], [4, 7], [6, 10]],
  dim:   [[0, 0], [2, 3], [4, 6]],
  aug:   [[0, 0], [2, 4], [4, 8]],
  sus4:  [[0, 0], [3, 5], [4, 7]],
};
const CHORD_SUFFIX = { major: '', minor: 'm', dom7: '7', maj7: 'maj7', min7: 'm7', dim: 'dim', aug: 'aug', sus4: 'sus4' };
const raise = name => name.replace(/\d/, d => Number(d) + 1);

/* chord('C4', 'major') is C4 E4 G4. An inversion moves the bottom note up an octave. */
function chord(root, kind = 'major', inversion = 0) {
  const names = CHORDS[kind].map(([letters, semis]) => above(root, letters, semis));
  for (let i = 0; i < inversion; i++) names.push(raise(names.shift()));
  return names;
}
// 'C', 'Am', 'G7', or 'C/E' when E has been moved to the bottom
const chordLabel = (root, kind = 'major', inversion = 0) =>
  pretty(root) + CHORD_SUFFIX[kind] + (inversion ? '/' + pretty(chord(root, kind, inversion)[0]) : '');
const stack = (...chordArgs) => chord(...chordArgs).join('+');         // for writing in a score

/* ---------- Which keys to show ---------- */

/* Enough keys to cover these notes, starting and ending at a tidy place
   (next to a gap in the black keys), and at least `fewest` white keys. */
function keysAround(midis, fewest = 10) {
  let from = Math.min(...midis), to = Math.max(...midis);
  const tidy = m => [0, 4, 5, 11].includes(m % 12);
  while (!tidy(from)) from--;
  while (!tidy(to)) to++;
  while (keysBetween(from, to).filter(m => !isBlack(m)).length < fewest) { to++; while (!tidy(to)) to++; }
  return [from, to];
}
// The note names in some typed music, leaving out signs such as !@C7
const namesIn = text => text.replace(/!\S*/g, '').match(/[A-G][#b]*\d/g) || [];

// Settings that depend on the notes: the keys to show, and sharps or flats.
function settings(names, options) {
  const text = names.join(' ') + ' ' + (options.key || '');
  const flats = /[A-G]b/.test(text) ? true : /#/.test(text) || 'key' in options ? false : undefined;
  return { keys: keysAround(names.map(midiOf)), ...(flats === undefined ? {} : { flats }), ...options };
}

/* ---------- Steps ---------- */

// Digby explains something. Add `score` to show and play music.
const info = (title, text, options = {}) => {
  const names = namesIn([options.score, options.left, options.voice2].join(' '));
  return { type: 'learn', title, text, ...(names.length ? settings(names, { keys: keysAround(readMusic(options).events.flatMap(e => e.midis)), ...options }) : options) };
};

// A question with buttons. The answers are shuffled unless `fixed` is set.
const quiz = (prompt, answer, others, why, options = {}) =>
  ({ type: 'choice', skill: 'theory', prompt, answer, options: options.fixed || [answer, ...others], why, ...options, fixed: !!options.fixed });

// A question whose answers are pictures of music. `pictures` is { name: music }.
// The names only appear once you've answered.
const which = (prompt, answer, pictures, why, options = {}) =>
  ({ type: 'choice', skill: 'sheet-signs', prompt, answer, options: Object.keys(pictures), pictures, why, ...options });

// Tap a note in the written music. `accept` counts the notes from 0.
const spot = (prompt, score, accept, why, options = {}) =>
  ({ type: 'spot', skill: 'sheet-signs', prompt, score, accept: [].concat(accept), why, ...options });

// Play written music at your own speed. Middle C is always on screen, with its
// name on, so it's clear which octave the notes are in.
const tune = (prompt, score, options = {}) =>
  ({ type: 'melody', skill: 'read-play', prompt, score,
    ...settings([...namesIn([score, options.left, options.voice2].join(' ')), 'C4'], { labels: [C4], landmark: true,
      keys: keysAround([C4, ...readMusic({ score, ...options }).events.flatMap(e => e.midis)]), ...options }) });
// Just the left hand, in the bass clef.
const leftTune = (prompt, score, options = {}) => tune(prompt, score, { clef: 'bass', ...options });

// Play written music along with a beat.
const inTime = (prompt, score, bpm, options = {}) =>
  ({ ...tune(prompt, score, options), type: 'beat', skill: 'play-in-time', bpm });

// Tap a written rhythm, such as 'q q h'.
const clap = (prompt, rhythm, bpm, options = {}) => ({ type: 'beat', skill: 'rhythm', prompt, rhythm, bpm, ...options });

// See a note on the staff and name it.
function readNote(pool, clef = 'treble') {
  const name = pick(pool), answer = pretty(name), sign = answer[1] || '', letter = answer[0];
  // For a sharp or flat, offer the plain letter and others with the same sign.
  const others = !sign ? shuffle([...LETTERS].filter(l => l !== letter)).slice(0, 3) :
    [letter, ...shuffle([...(sign === '♯' ? 'CDFGA' : 'DEGAB')].filter(l => l !== letter)).slice(0, 2).map(l => l + sign)];
  return { type: 'choice', skill: 'read-' + clef, prompt: 'Which note is this?', note: name, clef,
    options: [answer, ...others].sort(), answer, fixed: true, remake: () => readNote(pool, clef),
    why: sign ? `It’s ${whereOnStaff(name, clef)}, which is ${letter}. The sign beside it makes it ${answer}.` :
      `It’s ${whereOnStaff(name, clef)}, so it’s ${answer}.` };
}

// See a note on the staff and play it. Middle C is always on screen, with its
// name on, so it's clear which octave you're looking at.
function findNote(pool, clef = 'treble') {
  const name = pick(pool);
  return { type: 'tap', skill: 'read-' + clef, prompt: 'Play this note.', note: name, clef, accept: [midiOf(name)],
    ...settings([...pool, 'C4'], { labels: [C4], landmark: true, ...(name[1] === 'b' ? { flats: true } : name[1] === '#' ? { flats: false } : {}) }), remake: () => findNote(pool, clef),
    why: `It’s ${whereOnStaff(name, clef)}, so it’s ${pretty(name)}. The right key is lit up now.` };
}

// See a stack of notes and name the chord. `list` has entries like ['F4', 'major', 1].
function readChord(list, clef = 'treble') {
  const args = pick(list), answer = chordLabel(...args), root = pretty(args[0]);
  const others = shuffle([...new Set(list.map(a => chordLabel(...a)))].filter(l => l !== answer)).slice(0, 3);
  return { type: 'choice', skill: 'read-chords', prompt: 'Which chord is this?', score: stack(...args) + ':w', bare: true, clef, options: [answer, ...others].sort(), answer, fixed: true,
    why: `From the bottom it’s ${chord(...args).map(pretty).join(', ')}. ${args[1] === 'sus4' ? `The fourth has replaced the third, so it’s ${answer}.` : args[2] ? `Stack it in skips and ${root} is the root, so it’s ${answer}.` : `It’s stacked in skips from ${root}, so it’s ${answer}.`}`, remake: () => readChord(list, clef) };
}

// See a stack of notes and play it.
function playStack(list, options = {}) {
  return { ...tune('Read this chord, then play it.', stack(...pick(list)) + ':w', { skill: 'read-chords', bare: true, ...options }), remake: () => playStack(list, options) };
}

/* A new tune every time, so you read it instead of remembering it. `pool` is
   the notes it may use, in order. It moves by step or skip, and ends on the note
   `home`. `rhythms` is a list of ways to fill a bar. The last bar uses `last`. */
function freshTune({ pool, home = pool[0], bars = 2, rhythms = ['q q q q'], last = 'w', prompt = 'A brand new tune. Read it and play.', bpm = null, ...options }) {
  let at = pick([0, 1, 2]), before = '';
  const fills = Array.from({ length: bars }, (_, b) => (b === bars - 1 ? last : pick(rhythms)).split(' '));
  let left = fills.flat().length;                                // how many notes are still to come
  const text = fills.map((lengths, b) => {
    return lengths.map((length, i) => {
      const ending = b === bars - 1 && i === lengths.length - 1;
      left--;
      // Never stray further than steps and skips can bring back home.
      const near = move => pool[at + move] && Math.abs(at + move - pool.indexOf(home)) <= left * 2;
      if (!ending && (b || i)) at += pick([1, 1, 1, -1, -1, -1, 2, -2, 0].filter(near));
      const name = ending ? home : pool[at];
      const token = name + (length === before ? '' : ':' + length);
      before = length;
      return token;
    }).join(' ');
  }).join(' | ');
  const again = { pool, home, bars, rhythms, last, prompt, bpm, ...options };
  return { ...(bpm ? inTime(prompt, text, bpm, options) : tune(prompt, text, options)), remake: () => freshTune(again) };
}

/* Words to learn. `bank` is a list of [word, meaning]. It asks either way round. */
function term(bank) {
  const [word, meaning] = pick(bank), forward = pick([true, false]);
  const others = shuffle(bank.filter(b => b[1] !== meaning)).slice(0, 2);
  return { type: 'choice', skill: 'sheet-words', remake: () => term(bank),
    prompt: forward ? `What does “${word}” mean?` : `Which one means “${meaning}”?`,
    options: [[word, meaning], ...others].map(b => b[forward ? 1 : 0]), answer: forward ? meaning : word, why: `“${word}” means “${meaning}”.` };
}

// Play one chord from its name, in any octave. Nothing is shown until you slip.
// Set `bottom` to a note that must be the lowest.
const playChord = (names, label, options = {}) =>
  ({ type: 'melody', skill: 'chords', hide: true, prompt: `Play ${label}. All the notes together.`, notes: [names.map(midiOf)],
    bass: [options.bottom ? midiOf(options.bottom) : null],
    praise: `${names.map(pretty).join(', ')}.`, ...settings(names, options) });

// Play a row of chords from their names. Each entry is [root, kind, inversion].
const chordChart = (prompt, list, options = {}) => {
  const chords = list.map(args => chord(...args));
  return { type: 'melody', skill: 'chords', prompt, notes: chords.map(c => c.map(midiOf)), hide: true, gap: 0.9,
    bass: chords.map((c, i) => (list[i][2] ? midiOf(c[0]) : null)),
    chips: list.map(args => chordLabel(...args)), ...settings(chords.flat(), options) };
};

/* ---------- Listening ---------- */

// Hear two or more kinds of sound and pick which one it was.
function hearWhich(prompt, sounds, options = {}) {
  const names = Object.keys(sounds), answer = pick(names);
  return { type: 'choice', skill: 'ear', prompt, options: names, answer, fixed: true, play: sounds[answer], gap: 0.8,
    why: `That was ${answer.toLowerCase()}. Tap “Play it again” and listen for it.`, remake: () => hearWhich(prompt, sounds, options), ...options };
}

const INTERVALS = { 'Second': 2, 'Third': 4, 'Fourth': 5, 'Fifth': 7, 'Sixth': 9, 'Octave': 12 };
function hearInterval(names) {
  const answer = pick(names), low = pick([60, 62, 65]), high = low + INTERVALS[answer];
  return { type: 'choice', skill: 'ear-intervals', prompt: 'How far apart are these two notes?', play: [low, high, null, [low, high]], gap: 0.7,
    options: names, answer, fixed: true, remake: () => hearInterval(names),
    why: `That was ${/^O/.test(answer) ? 'an' : 'a'} ${answer.toLowerCase()}: count ${answer === 'Octave' ? 8 : ['Second', 'Third', 'Fourth', 'Fifth', 'Sixth'].indexOf(answer) + 2} letters, including both ends.` };
}

// Hear a chord all at once, then one note at a time.
const spread = (root, kind) => [chord(root, kind).map(midiOf), null, ...chord(root, kind).map(midiOf)];
function hearMajorMinor() {
  const root = pick(['C4', 'D4', 'F4', 'G4']);
  return hearWhich('Listen to this chord. Is it major or minor?', { Major: spread(root, 'major'), Minor: spread(root, 'minor') }, { skill: 'ear-chords', why: 'Major tends to sound bright, and minor darker. The middle note makes the difference.', remake: hearMajorMinor });
}

/* ---------- Whole lessons and units ---------- */

const lesson = (id, title, glyph, blurb, build) => ({ id, title, glyph, blurb, build });

/* A lesson that teaches one song phrase by phrase. `phrases` are scores, or
   { score, left } for both hands. `before` is for steps that come first, and `ending` is music
   that's only added when you play it from the top. A phrase can have settings of its own,
   such as `pickup`. `read` is a list of notes to practice reading. */
function song({ title, text, phrases, read, bpm, clef = 'treble', options = {}, before = [], extra = [], ending = '' }) {
  const parts = phrases.map(p => (typeof p === 'string' ? { score: p } : p));
  const steps = [info(title, text, { ...parts[0], ...options, bpm }), ...before];
  parts.forEach((part, i) => {
    const { score, ...own } = part;
    const both = { ...options, ...own, clef, bpm };
    const which = `${title}, ${['first', 'second', 'third', 'fourth'][i]} part`;
    steps.push(tune(`${which}. Read it slowly.`, part.score, { ...both, warmup: true }));
    if (read) steps.push(i % 2 ? findNote(read, clef) : readNote(read, clef));
    steps.push(tune(`${which}, all the way through.`, part.score, both));
    if (i < 2) steps.push(inTime(`${which}, in time.`, part.score, bpm, both));
  });
  steps.push(...extra);
  const whole = { ...options, clef, bpm };
  if (parts[0].left) whole.left = parts.map(p => p.left).join(' ');
  steps.push(tune(`${title}, from the top!`, [...parts.map(p => p.score), ending].join(' ').trim(), whole));
  return steps;
}

/* A checkpoint asks 12 questions: three from each of the unit's four lessons,
   of different types where possible, with the hints taken away. */
function exam(lessons) {
  return shuffle(lessons.flatMap(l => {
    const pool = shuffle(l.build().filter(s => s.type !== 'learn' && !s.warmup));
    const chosen = [];
    for (const s of pool) if (chosen.length < 3 && !chosen.some(c => c.type === s.type)) chosen.push(s);
    for (const s of pool) if (chosen.length < 3 && !chosen.includes(s)) chosen.push(s);
    return chosen;
  })).map(s => (s.type === 'choice' ? s : { ...s, labels: s.landmark && s.labels, fingers: undefined }));
}

function unit(id, title, color, lessons) {
  const check = { id: id + '-check', title: 'Checkpoint', glyph: 'gate', checkpoint: true,
    blurb: 'Twelve mixed questions on this unit. Get at least ten right to pass.', build: () => exam(lessons) };
  return { id, title, color, lessons: [...lessons, check] };
}
