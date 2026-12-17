/* units.js — both paths in order, the starting levels, and the rule for
   which lessons are open. It also makes the level tests. Loads after all the
   lesson files. */

const UNITS = [
  { id: 'u1', title: 'The keyboard', color: '#7a4839', lessons: unit1Lessons },
  { id: 'u2', title: 'Right hand, C to G', color: '#6f3f43', lessons: unit2Lessons },
  unit3, unit4, unit5,
  unit6, unit7, unit8, unit9, unit10,
  unit11, unit12, unit13,
  unit14, unit15, unit16, unit17,
];
// A sign goes up on the path where each section begins.
const SECTIONS = { u1: 'Beginner', u6: 'Getting fluent', u11: 'Intermediate', u14: 'Advanced' };

/* The sheet music path has its own units. They're open from the top down,
   whatever level the player is at. */
const SHEET_UNITS = [sheet1, sheet2, sheet3, sheet4, sheet5, sheet6, sheet7, sheet8, sheet9, sheet10, sheet11, sheet12];
const SHEET_SECTIONS = { s1: 'The basics', s5: 'Sharps, flats and keys', s7: 'Intervals and chords', s9: 'Signs and words', s12: 'The whole page' };

/* The switch at the top of the screen goes between these. */
const TRACKS = [
  { id: 'piano', name: 'Piano', units: UNITS, sections: SECTIONS },
  { id: 'sheet', name: 'Sheet Music', units: SHEET_UNITS, sections: SHEET_SECTIONS },
];
TRACKS.forEach(t => { t.lessons = t.units.flatMap(u => u.lessons); });
const trackOf = lesson => TRACKS.find(t => t.lessons.includes(lesson)) || TRACKS[0];     // level tests belong to Piano
const ALL_LESSONS = TRACKS.flatMap(t => t.lessons);

/* The first-time menu. `start` is the unit each level begins at. */
const LEVELS = [
  { id: 'fresh',   name: 'Fresh paws',     about: 'I’ve never played a note.', start: 'u1' },
  { id: 'pebble',  name: 'Pebble finder',  about: 'I know the keys, and I can read from C up to G.', start: 'u3' },
  { id: 'tunnel',  name: 'Tunnel digger',  about: 'I read simple music and can play easy tunes.', start: 'u6' },
  { id: 'deep',    name: 'Deep explorer',  about: 'I use both hands and know some scales and chords.', start: 'u11' },
  { id: 'crystal', name: 'Crystal master', about: 'I’m experienced. Give me a real challenge.', start: 'u14' },
];

// Where the player's level starts them, as a place in UNITS. Levels only move the piano path.
const startUnit = (track = TRACKS[0]) => {
  if (track !== TRACKS[0]) return 0;
  const level = LEVELS.find(l => l.id === Store.level) || LEVELS[0];
  return UNITS.findIndex(u => u.id === level.start);
};

/* ---------- Level tests ---------- */

/* Moving up to a higher level means passing a test on the units you'd jump
   over. This lists those units. It's empty when no test is needed: the level is
   the same or lower, those units are finished, or you've already passed the
   test for this level or a higher one. `from` is the starting point to count from. */
const testId = level => 'test-' + level.id;
function unitsToProve(level, from = startUnit()) {
  const higher = LEVELS.slice(LEVELS.indexOf(level));      // this level and those above it
  if (higher.some(l => Store.isDone(testId(l)))) return [];
  return UNITS.slice(from, UNITS.findIndex(u => u.id === level.start))
    .filter(u => !Store.isDone(checkpointOf(u).id));
}
const checkpointOf = unit => unit.lessons.find(l => l.checkpoint);

/* The test itself. lesson.js runs it like a checkpoint: each question is asked
   once, with no hints. It has 12 questions, or one per unit if there are more
   units than that, and goes from the earliest unit to the latest. */
function levelTest(level) {
  const units = unitsToProve(level);
  const total = Math.max(12, units.length);
  const each = Math.floor(total / units.length), spare = total % units.length;
  return {
    id: testId(level), title: `${level.name} test`, checkpoint: true, levelTest: level,
    questions: total,
    passMark: Math.ceil(total * 10 / 12),                  // as strict as a checkpoint
    // The last few units get the spare questions, because they're the hardest.
    build: () => units.flatMap((u, i) => testQuestions(u, each + (i >= units.length - spare ? 1 : 0))),
  };
}

/* Some questions from a unit's checkpoint. The first is always one you play,
   so nobody gets past a unit by guessing. Then come different types. */
function testQuestions(unit, count) {
  const pool = shuffle(checkpointOf(unit).build());
  const chosen = [pool.find(s => s.type !== 'choice')];
  for (const s of pool) if (chosen.length < count && !chosen.some(c => c.type === s.type)) chosen.push(s);
  for (const s of pool) if (chosen.length < count && !chosen.includes(s)) chosen.push(s);
  // `strict` means lesson.js gives no help after a slip. Letters on the staff go too.
  return shuffle(chosen).map(s => (s.type === 'choice' ? s : { ...s, letters: undefined, strict: true }));
}

/* ---------- What's open ---------- */

/* A lesson is open if it comes before the player's starting point, is the first
   one there, is already done, or follows one that's done. */
const firstLesson = track => track.lessons.indexOf(track.units[startUnit(track)].lessons[0]);
function isUnlocked(lesson) {
  const track = trackOf(lesson), i = track.lessons.indexOf(lesson);
  return i <= firstLesson(track) || Store.isDone(lesson.id) || Store.isDone(track.lessons[i - 1].id);
}

/* The lesson to play next: the first unfinished one from the starting point
   on. Once those are done, anything skipped earlier. */
function nextLesson(track = TRACKS[0]) {
  return track.lessons.slice(firstLesson(track)).find(l => !Store.isDone(l.id)) || track.lessons.find(l => !Store.isDone(l.id));
}
