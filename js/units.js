/* units.js — the whole path in order, the starting levels, and the rule for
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

const ALL_LESSONS = UNITS.flatMap(u => u.lessons);

/* The first-time menu. `start` is the unit each level begins at. */
const LEVELS = [
  { id: 'fresh',   name: 'Fresh paws',     about: 'I’ve never played a note.', start: 'u1' },
  { id: 'pebble',  name: 'Pebble finder',  about: 'I know some keys, but I don’t read music yet.', start: 'u3' },
  { id: 'tunnel',  name: 'Tunnel digger',  about: 'I read simple music and can play easy tunes.', start: 'u6' },
  { id: 'deep',    name: 'Deep explorer',  about: 'I use both hands and know some scales and chords.', start: 'u11' },
  { id: 'crystal', name: 'Crystal master', about: 'I’m experienced. Give me a real challenge.', start: 'u14' },
];

// Where the player's level starts them, as a place in UNITS.
const startUnit = () => {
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
function isUnlocked(lesson) {
  const i = ALL_LESSONS.indexOf(lesson);
  const first = ALL_LESSONS.indexOf(UNITS[startUnit()].lessons[0]);
  return i <= first || Store.isDone(lesson.id) || Store.isDone(ALL_LESSONS[i - 1].id);
}

/* The lesson to play next: the first unfinished one from the starting point
   on. Once those are done, anything skipped earlier. */
function nextLesson() {
  const first = ALL_LESSONS.indexOf(UNITS[startUnit()].lessons[0]);
  return ALL_LESSONS.slice(first).find(l => !Store.isDone(l.id)) || ALL_LESSONS.find(l => !Store.isDone(l.id));
}
