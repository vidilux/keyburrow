/* curriculum.js — what gets taught, in order. Edit this file to change lessons.

   Each unit has lessons. Each lesson has a build() function that returns its
   list of steps. build() runs fresh every time, so replays can vary.

   The kinds of step (lesson.js knows how to run each one):

     learn   Digby explains something.        { title, text, keys, glow, labels, play }
     tap     Press the right key(s).          { prompt, keys, accept, all?, together?, listen? }
     choice  Pick an answer.                  { prompt, options, answer, play?, keys?, glow? }
     melody  Play a short tune.               { prompt, keys, notes, guided? }
     beat    Tap along with a steady beat.    { prompt, bpm, beats, keys?, accept? }

   Shared settings:
     keys    [first, last] key on screen (both must be white keys)
     glow    keys to light up
     labels  keys that show their letter
     play    notes to hear, where null is a silence
     skill   which skill this tests (saved for the Practice button)
     why     the explanation shown after a wrong answer
     map     true shows where these keys sit on a full-size piano
     hand    draws a right hand with these fingers lit, e.g. [1, 5]
     fingers puts finger numbers on the keys, e.g. RIGHT_HAND
     byFinger  in a melody, show finger numbers instead of letters
     remake  for random listening questions: makes a new one after a mistake */

// Names for the keys. The number after the letter is the octave. C4 is middle C.
const C3 = 48, E3 = 52, F3 = 53, A3 = 57;
const C4 = 60, D4 = 62, E4 = 64, F4 = 65, G4 = 67, A4 = 69, B4 = 71;
const C5 = 72, D5 = 74, E5 = 76, F5 = 77, G5 = 79, B5 = 83;

const pick = list => list[Math.floor(Math.random() * list.length)];
const blacksIn = (from, to) => keysBetween(from, to).filter(isBlack);
// Every key with a certain letter, e.g. every 'C' between two keys.
const allOf = (letter, from, to) => keysBetween(from, to).filter(m => noteName(m) === letter);
// The black keys that belong to a group of two, or to a group of three.
const pairsIn = (from, to) => blacksIn(from, to).filter(m => [1, 3].includes(m % 12));
const triosIn = (from, to) => blacksIn(from, to).filter(m => [6, 8, 10].includes(m % 12));

/* ---------- Questions that several lessons share ---------- */

const WHY_C = 'C is the white key just to the left of a group of two black keys.';

// Hear two notes: did the second go higher or lower?
function higherOrLower(low, high) {
  const up = pick([true, false]);
  return {
    type: 'choice', skill: 'ear-high-low', remake: () => higherOrLower(low, high),
    prompt: 'Is the second note higher or lower than the first?',
    play: up ? [low, null, high] : [high, null, low],
    options: ['Higher', 'Lower'], answer: up ? 'Higher' : 'Lower', fixed: true,
    why: up ? 'The second note was higher, like moving right on the piano.'
            : 'The second note was lower, like moving left on the piano.',
  };
}

function nameTheKey(midi, options, why, keys = [C4, B4]) {
  return { type: 'choice', skill: 'name-' + noteName(midi), prompt: 'What is the glowing key called?',
    keys, glow: [midi], options, answer: noteName(midi), why };
}

function findMiddleC(keys) {
  return { type: 'tap', skill: 'middle-C', prompt: 'Tap middle C.', keys, accept: [C4], map: true,
    why: 'Middle C is the C closest to the center of the full piano. Use the picture to see where you are.' };
}

/* ---------- Unit 1 ---------- */

const unit1Lessons = [
  {
    id: 'u1-l1', title: 'Black and white', glyph: 'keys',
    blurb: 'Meet the keyboard: low and high, and the pattern the black keys make.',
    build: () => [
      { type: 'learn', title: 'This is your piano',
        text: 'Keys on the left sound low. Keys on the right sound high. Listen to it climb.',
        keys: [C3, E5], play: [C3, F3, C4, F4, C5, E5] },
      { type: 'choice', skill: 'ear-high-low', prompt: 'Which way do you move to play higher notes?',
        keys: [C3, E5], options: ['To the left', 'To the right'], answer: 'To the right', fixed: true,
        why: 'Notes get higher as you move right. Try it on the keys below.' },
      higherOrLower(C3, C5),
      { type: 'tap', skill: 'black-white', prompt: 'Tap any black key.', keys: [C4, E5], accept: blacksIn(C4, E5),
        why: 'Black keys are the short, dark ones near the top.' },
      { type: 'learn', title: 'Black keys come in groups',
        text: 'Look closely: there are two black keys, then three, then two, then three. That pattern is your map for finding every note.',
        keys: [C3, B4], glow: pairsIn(C3, B4) },
      { type: 'choice', skill: 'black-groups', prompt: 'How many black keys are in the glowing group?',
        keys: [C4, B4], glow: triosIn(C4, B4), options: ['Two', 'Three'], answer: 'Three', fixed: true,
        why: 'These three sit close together, with a wider gap on each side.' },
      { type: 'tap', skill: 'black-groups', prompt: 'Tap a key in a group of three black keys.',
        keys: [C4, E5], accept: triosIn(C4, E5), why: 'The group of three is the bigger cluster.' },
      { type: 'tap', skill: 'chords', together: true, prompt: 'Use two fingers. Press both glowing keys at the same time.',
        keys: [C4, B4], glow: [61, 63], accept: [61, 63], why: 'Hold one key down, then add the other.' },
      { type: 'beat', skill: 'steady-beat', prompt: 'Tap along with a steady beat.', bpm: 66, beats: 8 },
      higherOrLower(F4, C5),
      { type: 'melody', skill: 'play-tune', prompt: 'Follow the light. Your first black-key tune!',
        keys: [C4, B4], notes: [66, 68, 70, 68, 66], guided: true },
      { type: 'tap', skill: 'high-low-keys', prompt: 'Tap the lowest white key you can see.', keys: [F3, G4], accept: [F3],
        why: 'The lowest key is the one furthest to the left.' },
      { type: 'tap', skill: 'black-groups', all: true, prompt: 'Tap every black key that is in a group of two.',
        keys: [C4, E5], accept: pairsIn(C4, E5), why: 'Look for the smaller clusters. There are two of them here.' },
      higherOrLower(C4, G4),
    ],
  },
  {
    id: 'u1-l2', title: 'Finding C', glyph: 'C',
    blurb: 'Learn the trick for spotting the note C anywhere on the piano.',
    build: () => [
      { type: 'learn', title: 'Here is C',
        text: 'Find a group of two black keys. The white key just to the left of them is C.',
        keys: [C4, B4], glow: [C4], labels: [C4], play: [C4] },
      { type: 'tap', skill: 'find-C', prompt: 'Your turn. Tap C.', keys: [C4, B4], accept: [C4], why: WHY_C },
      { type: 'tap', skill: 'find-C', prompt: 'Now in a new spot. Tap any C.', keys: [F3, E5], accept: allOf('C', F3, E5), why: WHY_C },
      { type: 'learn', title: 'Watch out for F',
        text: 'F looks similar, but it sits to the left of a group of three black keys. Count the black keys before you tap.',
        keys: [C4, B4], glow: [F4], labels: [C4, F4], play: [C4, null, F4] },
      { type: 'choice', skill: 'find-C', prompt: 'Is the glowing key C?', keys: [C4, B4], glow: [F4],
        options: ['Yes', 'No'], answer: 'No', fixed: true, why: 'This one is beside three black keys, so it is F. C sits beside two.' },
      { type: 'choice', skill: 'find-C', prompt: 'Is the glowing key C?', keys: [F3, E5], glow: [C5],
        options: ['Yes', 'No'], answer: 'Yes', fixed: true, why: 'There are two black keys just to its right, so it is C.' },
      { type: 'beat', skill: 'steady-beat', prompt: 'Find C and tap it on every beat.', bpm: 66, beats: 8, keys: [C4, B4], accept: [C4] },
      { type: 'tap', skill: 'find-C', all: true, prompt: 'There are three Cs here. Tap them all.', keys: [C3, E5], accept: allOf('C', C3, E5), why: WHY_C },
      sameOrDifferent(),
      { type: 'melody', skill: 'find-C', prompt: 'Follow the light from C to C and back.', keys: [C4, E5], notes: [C4, C5, C4, C5, C4], guided: true },
      { type: 'choice', skill: 'find-C', prompt: 'Where is C?', fixed: false,
        options: ['Left of two black keys', 'Left of three black keys', 'Between two black keys'],
        answer: 'Left of two black keys', why: WHY_C },
      { type: 'tap', skill: 'find-C', prompt: 'One more. Tap any C.', keys: [F3, G4], accept: [C4], why: WHY_C },
    ],
  },
  {
    id: 'u1-l3', title: 'Middle C', glyph: 'C4',
    blurb: 'Find the C in the middle of the piano, and hear how Cs match.',
    build: () => [
      { type: 'learn', title: 'Meet middle C',
        text: 'A full piano has eight Cs. The one closest to the center is called middle C. It is home base for both of your hands.',
        keys: [C3, E5], glow: [C4], labels: [C4], play: [C4], map: true, dot: C4 },
      findMiddleC([C3, E5]),
      { type: 'learn', title: 'From C to C is an octave',
        text: 'Every C has the same letter, and they sound like the same note at different heights. The distance from one C to the next is called an octave.',
        keys: [C3, E5], glow: [C3, C4, C5], labels: [C3, C4, C5], play: [C3, C4, C5] },
      { type: 'tap', skill: 'octaves', prompt: 'Middle C is glowing. Tap the C one octave higher.', keys: [C3, E5], glow: [C4], accept: [C5],
        why: 'Higher means to the right. Find the next C past middle C.' },
      { type: 'tap', skill: 'octaves', prompt: 'Middle C is glowing. Tap the C one octave lower.', keys: [C3, E5], glow: [C4], accept: [C3],
        why: 'Lower means to the left. Find the next C before middle C.' },
      whichCWasThat(),
      { type: 'choice', skill: 'octaves', prompt: 'What do we call the distance from one C to the next C?',
        options: ['An octave', 'A chord', 'A beat'], answer: 'An octave', why: 'It is an octave. "Oct" means eight: count C D E F G A B C.' },
      findMiddleC([F3, G5]),
      { type: 'melody', skill: 'octaves', prompt: 'Play the three Cs: low, middle, high, then back home.', keys: [C3, E5], notes: [C3, C4, C5, C4] },
      { type: 'beat', skill: 'steady-beat', prompt: 'Tap middle C on every beat. A little faster this time.', bpm: 76, beats: 8, keys: [F3, G4], accept: [C4] },
      higherOrLower(C4, C5),
      whichCWasThat(),
      findMiddleC([C4, E5]),
    ],
  },
  {
    id: 'u1-l4', title: 'The music alphabet', glyph: 'A–G',
    blurb: 'Seven letters name every white key. Learn them, plus D and E.',
    build: () => [
      { type: 'learn', title: 'Seven letters, over and over',
        text: 'White keys are named A B C D E F G. After G, it starts again at A.',
        keys: [C4, E5], labels: keysBetween(C4, E5).filter(m => !isBlack(m)), play: [A4, B4, C5, D5, E5] },
      { type: 'choice', skill: 'alphabet', prompt: 'Which letter comes after G?', options: ['H', 'A', 'C'], answer: 'A',
        why: 'There is no H. After G the letters start again at A.' },
      { type: 'learn', title: 'D and E live next door',
        text: 'D sits between the two black keys. E is just to the right of them. C, D, E: three neighbors around two black keys.',
        keys: [C4, B4], glow: [D4, E4], labels: [C4, D4, E4], play: [C4, D4, E4] },
      { type: 'tap', skill: 'find-D', prompt: 'Tap D.', keys: [C4, B4], accept: [D4], why: 'D is tucked between the two black keys.' },
      { type: 'tap', skill: 'find-E', prompt: 'Tap E.', keys: [C4, B4], accept: [E4], why: 'E is just to the right of the two black keys.' },
      nameTheKey(D4, ['C', 'D', 'E'], 'It sits between the two black keys, so it is D.'),
      { type: 'melody', skill: 'play-tune', prompt: 'Walk up: C, D, E.', keys: [C4, B4], notes: [C4, D4, E4], guided: true },
      upOrDown(),
      nameTheKey(E5, ['C', 'D', 'E'], 'It is just to the right of the two black keys, so it is E.', [C4, G5]),
      { type: 'choice', skill: 'alphabet', prompt: 'Which letter comes just before C?', options: ['B', 'D', 'G'], answer: 'B',
        why: 'A, B, C. So B comes just before C.' },
      { type: 'tap', skill: 'find-D', all: true, prompt: 'Find both Ds.', keys: [C4, G5], accept: [D4, D5], why: 'Look for each group of two black keys. D is in the middle of it.' },
      { type: 'melody', skill: 'play-tune', prompt: 'Up and back down, with no lights.', keys: [C4, B4], notes: [C4, D4, E4, D4, C4] },
      { type: 'tap', skill: 'find-E', prompt: 'Tap any E.', keys: [C3, B4], accept: [E3, E4], why: 'E is just to the right of two black keys.' },
      upOrDown(),
    ],
  },
  {
    id: 'u1-check', title: 'Checkpoint', glyph: 'gate', checkpoint: true,
    blurb: 'Twelve questions on everything in Unit 1. Get at least ten right to pass.',
    build: () => [
      { type: 'tap', skill: 'find-C', prompt: 'Tap any C.', keys: [F3, E5], accept: [C4, C5], why: WHY_C },
      higherOrLower(D4, A4),
      { type: 'tap', skill: 'black-groups', prompt: 'Tap a key in a group of two black keys.', keys: [C4, E5], accept: pairsIn(C4, E5),
        why: 'The group of two is the smaller cluster.' },
      nameTheKey(E4, ['C', 'D', 'E', 'F'], 'It is just to the right of the two black keys, so it is E.'),
      findMiddleC(pick([[C3, E5], [F3, G5]])),
      { type: 'choice', skill: 'alphabet', prompt: 'How many different letters name the white keys?', options: ['Five', 'Seven', 'Eight'], answer: 'Seven', fixed: true,
        why: 'A B C D E F G: seven letters, repeated all the way up.' },
      { type: 'melody', skill: 'play-tune', prompt: 'Play E, D, C, D, E.', keys: [C4, B4], notes: [E4, D4, C4, D4, E4] },
      whichCWasThat(),
      { type: 'tap', skill: 'find-D', prompt: 'Tap any D.', keys: [F3, E5], accept: [D4, D5], why: 'D is in the middle of a group of two black keys. Groups of three don’t count.' },
      { type: 'beat', skill: 'steady-beat', prompt: 'Tap middle C on every beat.', bpm: 72, beats: 8, keys: [C4, B4], accept: [C4] },
      upOrDown(),
      { type: 'tap', skill: 'find-C', all: true, prompt: 'Tap every C you can see.', keys: [C3, E5], accept: [C3, C4, C5], why: WHY_C },
    ],
  },
];

/* Hear two notes: are they the same? */
function sameOrDifferent() {
  const same = pick([true, false]);
  return { type: 'choice', skill: 'ear-same', remake: sameOrDifferent, prompt: 'Are these two notes the same or different?',
    play: [C4, null, same ? C4 : G4], options: ['Same', 'Different'], answer: same ? 'Same' : 'Different', fixed: true,
    why: same ? 'That was C both times.' : 'The second note was higher than the first.' };
}

/* Hear a C, then tap the one you heard. */
function whichCWasThat() {
  const heard = pick([C3, C5]);
  return { type: 'tap', skill: 'ear-octaves', remake: whichCWasThat, prompt: 'Listen. Which glowing C did you hear?', listen: heard,
    keys: [C3, E5], glow: [C3, C5], accept: [heard],
    why: heard === C3 ? 'That was the low C, on the left.' : 'That was the high C, on the right.' };
}

/* Hear three notes: do they climb or fall? */
function upOrDown() {
  const up = pick([true, false]);
  return { type: 'choice', skill: 'ear-direction', remake: upOrDown, prompt: 'Do these notes step up or step down?',
    play: up ? [C4, D4, E4] : [E4, D4, C4], options: ['Up', 'Down'], answer: up ? 'Up' : 'Down', fixed: true,
    why: up ? 'C, D, E: it stepped up.' : 'E, D, C: it stepped down.' };
}

/* ---------- Unit 2: right hand, C to G ---------- */

// In "C position" each finger of the right hand has its own key.
const RIGHT_HAND = { [C4]: 1, [D4]: 2, [E4]: 3, [F4]: 4, [G4]: 5 };
const FIVE = [C4, D4, E4, F4, G4];
// These ten white keys are close to real size on a full-size iPad, so a hand fits them.
const HAND_KEYS = [A3, C5];

const WHY_F = 'F is the white key just to the left of a group of three black keys.';
const WHY_G = 'Find F, just left of three black keys. G is the next white key to the right.';

/* Hear middle C, then a mystery note. Tap the mystery note. */
function mysteryNote(choices) {
  const heard = pick(choices);
  return { type: 'tap', skill: 'ear-pitch', remake: () => mysteryNote(choices),
    prompt: 'You’ll hear C, then a mystery note. Which glowing key is the mystery note?',
    listen: [C4, null, heard], keys: HAND_KEYS, glow: choices, accept: [heard],
    why: heard === C4 ? 'It was C again. Both notes sounded the same.'
                      : `It was ${noteName(heard)}. It sounded higher than C.` };
}

/* Two keys light up: is that a step, a skip or a repeat? Hear it too. */
function stepOrSkip(a, b) {
  const step = Math.abs(FIVE.indexOf(a) - FIVE.indexOf(b)) === 1;
  return { type: 'choice', skill: 'steps-skips', prompt: `From ${noteName(a)} to ${noteName(b)}: is that a step or a skip?`,
    keys: HAND_KEYS, glow: [a, b], labels: [a, b], play: [a, b], options: ['Step', 'Skip'], answer: step ? 'Step' : 'Skip', fixed: true,
    why: step ? 'They are next-door white keys, so it is a step.' : 'There is a white key between them, so it is a skip.' };
}

/* Which finger plays this key? */
function whichFinger(midi, options) {
  const n = RIGHT_HAND[midi];
  return { type: 'choice', skill: 'fingers', prompt: `Your thumb is on C. Which finger plays ${noteName(midi)}?`,
    keys: HAND_KEYS, glow: [midi], options: options.map(String), answer: String(n), fixed: true,
    why: `Count up from your thumb on C. ${noteName(midi)} is key number ${n}, so finger ${n} plays it.` };
}

const unit2Lessons = [
  {
    id: 'u2-l1', title: 'Five fingers', glyph: 'hand',
    blurb: 'Number your fingers, then place your right hand over five keys.',
    build: () => [
      { type: 'learn', title: 'Your fingers have numbers',
        text: 'Hold up your right hand. Your thumb is 1, then 2, 3, 4, and your pinky is 5. Pianists everywhere use these numbers.',
        hand: [1, 2, 3, 4, 5] },
      { type: 'choice', skill: 'fingers', prompt: 'Which finger is number 1?', options: ['Thumb', 'Pointer', 'Pinky'], answer: 'Thumb', fixed: true,
        why: 'Counting starts at the thumb. Your thumb is 1 and your pinky is 5.' },
      { type: 'choice', skill: 'fingers', prompt: 'What number is the glowing finger?', hand: [3], hideNumbers: true,
        options: ['2', '3', '4'], answer: '3', fixed: true, why: 'Count from the thumb: 1, 2, 3. The middle finger is 3.' },
      { type: 'learn', title: 'Place your hand over the keys',
        text: 'Curve your fingers, as if holding a small ball. Your thumb goes over middle C, and the others over D, E, F and G. Even a light touch plays a key here, so let your fingers hover just above.',
        keys: HAND_KEYS, glow: FIVE, labels: FIVE, fingers: RIGHT_HAND, play: FIVE },
      { type: 'tap', skill: 'fingers', prompt: 'Keep your hand hovering there. Press middle C with your thumb.', keys: HAND_KEYS, fingers: RIGHT_HAND, accept: [C4],
        why: 'Your thumb is finger 1. Its key is middle C, the one marked 1.' },
      { type: 'melody', skill: 'play-tune', prompt: 'Walk up with fingers 1, 2, 3.', keys: HAND_KEYS, fingers: RIGHT_HAND, notes: [C4, D4, E4], guided: true },
      { type: 'choice', skill: 'fingers', prompt: 'What number is the glowing finger?', hand: [5], hideNumbers: true,
        options: ['1', '4', '5'], answer: '5', fixed: true, why: 'Your pinky is the last finger, number 5.' },
      { type: 'tap', skill: 'fingers', prompt: 'Press the key under finger 4.', keys: HAND_KEYS, labels: [C4], accept: [F4],
        why: 'Finger 1 is on C, so count up: C, D, E, F. Finger 4 plays F.' },
      { type: 'melody', skill: 'play-tune', prompt: 'All five fingers, one after another.', keys: HAND_KEYS, fingers: RIGHT_HAND, notes: FIVE, guided: true },
      { type: 'beat', skill: 'steady-beat', prompt: 'Play middle C with your thumb on every beat.', bpm: 69, beats: 8, keys: HAND_KEYS, accept: [C4] },
      whichFinger(E4, [1, 3, 5]),
      { type: 'melody', skill: 'play-tune', prompt: 'Now walk back down, from finger 5 to finger 1.', keys: HAND_KEYS, fingers: RIGHT_HAND, notes: [G4, F4, E4, D4, C4], guided: true },
      upOrDown(),
    ],
  },
  {
    id: 'u2-l2', title: 'C, D and E', glyph: 'CDE',
    blurb: 'Steps, skips and repeats with your first three fingers.',
    build: () => [
      { type: 'learn', title: 'Steps, skips and repeats',
        text: 'Moving to the next white key is a step. Jumping over one is a skip. Playing the same key again is a repeat. Most tunes are built from these three moves.',
        keys: HAND_KEYS, glow: [C4, D4, E4], labels: [C4, D4, E4], fingers: RIGHT_HAND, play: [C4, D4, null, C4, E4, null, C4, C4] },
      stepOrSkip(C4, D4),
      stepOrSkip(C4, E4),
      { type: 'tap', skill: 'find-D', prompt: 'Thumb on C. Now press D with finger 2.', keys: HAND_KEYS, accept: [D4], why: 'D is one step up from C, between the two black keys.' },
      { type: 'melody', skill: 'play-tune', prompt: 'Repeat each note: C C, D D, E E.', keys: HAND_KEYS, fingers: RIGHT_HAND, notes: [C4, C4, D4, D4, E4, E4], guided: true },
      nameTheKey(E4, ['C', 'D', 'E'], 'It is just to the right of the two black keys, so it is E.', HAND_KEYS),
      mysteryNote([C4, E4]),
      { type: 'melody', skill: 'play-tune', prompt: 'Skip up and back: C, E, C, E, C.', keys: HAND_KEYS, notes: [C4, E4, C4, E4, C4] },
      { type: 'tap', skill: 'chords', together: true, prompt: 'Fingers 1 and 3 together. Press C and E at the same time.', keys: HAND_KEYS, glow: [C4, E4], fingers: RIGHT_HAND, accept: [C4, E4],
        why: 'Hold C with your thumb, then add E with finger 3.' },
      { type: 'beat', skill: 'steady-beat', prompt: 'Find E and play it on every beat, with finger 3.', bpm: 72, beats: 8, keys: HAND_KEYS, accept: [E4] },
      { type: 'melody', skill: 'play-tune', prompt: 'Does this one sound familiar?', keys: HAND_KEYS, fingers: RIGHT_HAND, notes: [E4, D4, C4, D4, E4, E4, E4] },
      mysteryNote([C4, E4]),
    ],
  },
  {
    id: 'u2-l3', title: 'F and G', glyph: 'FG',
    blurb: 'Put fingers 4 and 5 to work, and find F and G by sight.',
    build: () => [
      { type: 'learn', title: 'Find F and G by sight',
        text: 'F is just to the left of a group of three black keys. G is one step up from F. In your right hand, finger 4 plays F and finger 5 plays G.',
        keys: HAND_KEYS, glow: [F4, G4], labels: [F4, G4], fingers: { [F4]: 4, [G4]: 5 }, play: [F4, G4] },
      { type: 'tap', skill: 'find-F', prompt: 'Tap F.', keys: HAND_KEYS, accept: [F4], why: WHY_F },
      { type: 'tap', skill: 'find-G', prompt: 'Tap G.', keys: HAND_KEYS, accept: [G4], why: WHY_G },
      nameTheKey(F4, ['C', 'E', 'F', 'G'], WHY_F, HAND_KEYS),
      { type: 'melody', skill: 'play-tune', prompt: 'Fingers 3, 4, 5 and back. Take it slowly.', keys: HAND_KEYS, fingers: RIGHT_HAND, notes: [E4, F4, G4, F4, E4], guided: true },
      mysteryNote([C4, G4]),
      { type: 'tap', skill: 'find-G', all: true, prompt: 'Find both Gs.', keys: [C4, B5], accept: [G4, G5], why: WHY_G },
      stepOrSkip(E4, G4),
      { type: 'melody', skill: 'play-tune', prompt: 'No lights: F, G, F, E.', keys: HAND_KEYS, notes: [F4, G4, F4, E4] },
      nameTheKey(G4, ['D', 'F', 'G'], 'F sits just left of the three black keys, and this is one step above F, so it is G.', HAND_KEYS),
      { type: 'beat', skill: 'steady-beat', prompt: 'Find G and play it on every beat, with finger 5.', bpm: 72, beats: 8, keys: HAND_KEYS, accept: [G4] },
      { type: 'tap', skill: 'find-F', prompt: 'Tap any F.', keys: [F3, G5], accept: [F3, F4, F5], why: WHY_F },
      whichFinger(F4, [2, 4, 5]),
    ],
  },
  {
    id: 'u2-l4', title: 'Hand position', glyph: '1–5',
    blurb: 'Keep your hand still and let each finger find its own key.',
    build: () => [
      { type: 'learn', title: 'One finger, one key',
        text: 'This is called C position. Your hand stays put, just above the keys, so you don’t have to hunt for notes. I can’t see your fingers, so check them yourself: is your thumb over middle C?',
        keys: HAND_KEYS, glow: FIVE, labels: FIVE, fingers: RIGHT_HAND, play: [C4, D4, E4, F4, G4, F4, E4, D4, C4] },
      { type: 'choice', skill: 'fingers', prompt: 'In C position, where does your right thumb go?', options: ['Middle C', 'G', 'A black key'], answer: 'Middle C',
        why: 'Your thumb plays middle C, and the other fingers cover D, E, F and G.' },
      { type: 'melody', skill: 'fingers', prompt: 'Finger code! Play fingers 1, 3, 5.', keys: HAND_KEYS, labels: [C4], byFinger: true, notes: [C4, E4, G4] },
      { type: 'melody', skill: 'play-tune', prompt: 'Up and down the whole hand.', keys: HAND_KEYS, notes: [C4, D4, E4, F4, G4, F4, E4, D4, C4] },
      whichFinger(G4, [3, 4, 5]),
      mysteryNote([C4, G4]),
      { type: 'tap', skill: 'chords', together: true, prompt: 'Thumb and pinky together. Press C and G at the same time.', keys: HAND_KEYS, glow: [C4, G4], fingers: RIGHT_HAND, accept: [C4, G4],
        why: 'Hold C with your thumb, then add G with your pinky.' },
      { type: 'melody', skill: 'fingers', prompt: 'Finger code! Play 5, 4, 3, 2, 1.', keys: HAND_KEYS, labels: [C4], byFinger: true, notes: [G4, F4, E4, D4, C4] },
      stepOrSkip(F4, G4),
      { type: 'beat', skill: 'steady-beat', prompt: 'Thumb on middle C, on every beat. A bit quicker now.', bpm: 80, beats: 8, keys: HAND_KEYS, accept: [C4] },
      { type: 'melody', skill: 'play-tune', prompt: 'A little tune by Digby.', keys: HAND_KEYS, notes: [G4, E4, F4, D4, E4, C4, D4, C4] },
      mysteryNote([C4, E4]),
    ],
  },
  {
    id: 'u2-check', title: 'Checkpoint', glyph: 'gate', checkpoint: true,
    blurb: 'Twelve questions on your right hand, C to G. Get at least ten right to pass.',
    build: () => [
      { type: 'choice', skill: 'fingers', prompt: 'What number is the glowing finger?', hand: [4], hideNumbers: true, options: ['2', '3', '4', '5'], answer: '4', fixed: true,
        why: 'Count from the thumb: 1, 2, 3, 4.' },
      { type: 'tap', skill: 'find-F', prompt: 'Tap any F.', keys: [C4, G5], accept: [F4, F5], why: WHY_F },
      { type: 'melody', skill: 'play-tune', prompt: 'Play C, D, E, F, G.', keys: HAND_KEYS, notes: FIVE },
      mysteryNote([C4, G4]),
      nameTheKey(G4, ['D', 'E', 'F', 'G'], 'It is one step above F, so it is G.', HAND_KEYS),
      whichFinger(E4, [2, 3, 4]),
      stepOrSkip(...pick([[D4, E4], [D4, F4]])),
      { type: 'beat', skill: 'steady-beat', prompt: 'Find F and play it on every beat.', bpm: 76, beats: 8, keys: HAND_KEYS, accept: [F4] },
      { type: 'tap', skill: 'find-G', prompt: 'Tap any G.', keys: [C4, G5], accept: [G4, G5], why: WHY_G },
      { type: 'melody', skill: 'fingers', prompt: 'Finger code! Thumb on C, then play 1, 3, 5, 3, 1.', keys: HAND_KEYS, byFinger: true, notes: [C4, E4, G4, E4, C4] },
      upOrDown(),
      { type: 'melody', skill: 'play-tune', prompt: 'Play G, F, E, D, C.', keys: HAND_KEYS, notes: [G4, F4, E4, D4, C4] },
    ],
  },
];

/* ---------- The whole path ----------
   Units without a build() in their lessons are planned but not made yet.
   They show on the path as chambers still to be dug. */

const planned = (unit, titles) => [...titles, 'Checkpoint'].map((title, i) =>
  ({ id: `u${unit}-p${i + 1}`, title, checkpoint: title === 'Checkpoint' }));

const UNITS = [
  { id: 'u1', title: 'The keyboard', color: '#7a4839', lessons: unit1Lessons },
  { id: 'u2', title: 'Right hand, C to G', color: '#6f3f43', lessons: unit2Lessons },
  { id: 'u3', title: 'Reading the treble clef', color: '#613a4e', lessons: planned(3, ['The staff', 'Line notes', 'Space notes', 'Read and play']) },
  { id: 'u4', title: 'Rhythm', color: '#523859', lessons: planned(4, ['Quarter notes', 'Half notes', 'Whole notes', 'Counting in four']) },
  { id: 'u5', title: 'First songs', color: '#443762', lessons: planned(5, ['Mary Had a Little Lamb', 'Ode to Joy', 'Au Clair de la Lune', 'Twinkle, Twinkle']) },
  { id: 'u6', title: 'Left hand and bass clef', color: '#383a69', lessons: planned(6, ['Left-hand position', 'Bass clef lines', 'Bass clef spaces', 'Low notes']) },
  { id: 'u7', title: 'Both hands together', color: '#2f406b', lessons: planned(7, ['Taking turns', 'Holding a note', 'Hands together', 'Two-hand song']) },
  { id: 'u8', title: 'Major scales', color: '#284767', lessons: planned(8, ['C major', 'Thumb under', 'G major', 'F major']) },
  { id: 'u9', title: 'Chords', color: '#234d61', lessons: planned(9, ['C chord', 'F and G chords', 'Changing chords', 'Accompany a song']) },
  { id: 'u10', title: 'Sharps, flats and minor', color: '#215158', lessons: planned(10, ['Sharps', 'Flats', 'A minor', 'D and E minor']) },
];

const isBuilt = lesson => typeof lesson.build === 'function';
const ALL_LESSONS = UNITS.flatMap(u => u.lessons);

/* A lesson is open once the one before it is done. */
function isUnlocked(lesson) {
  const i = ALL_LESSONS.indexOf(lesson);
  return i === 0 || Store.isDone(ALL_LESSONS[i - 1].id);
}
