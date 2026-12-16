/* units.js — the whole path in order, the starting levels, and the rule for
   which lessons are open. Loads after all the lesson files. */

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
