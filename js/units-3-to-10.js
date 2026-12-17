/* units-3-to-10.js — from reading your first note to minor scales.
   See builders.js for what info, tune, inTime and the others do. */

/* ---------- Unit 3: reading the treble clef ---------- */

const TREBLE_LINES = ['E4', 'G4', 'B4', 'D5', 'F5'];
const TREBLE_SPACES = ['F4', 'A4', 'C5', 'E5'];
const FIRST_FIVE = ['C4', 'D4', 'E4', 'F4', 'G4'];

// See two notes: does the music go up, down or stay?
function contour() {
  const [score, answer] = pick([['C4 E4', 'Up'], ['G4 D4', 'Down'], ['F4 F4', 'It stays'], ['D4 G4', 'Up'], ['E4 C4', 'Down']]);
  return { type: 'choice', skill: 'read-treble', prompt: 'From the first note to the second, which way does it go?', score, time: '2/4',
    options: ['Up', 'Down', 'It stays'], answer, fixed: true, remake: contour, why: 'Higher on the staff means higher in sound. Compare where the two dots sit.' };
}

const unit3 = unit('u3', 'Reading the treble clef', '#613a4e', [
  lesson('u3-l1', 'The whole staff', 'clef', 'Five lines, four spaces, and where your five notes lead.', () => [
    info('The whole staff', 'You’ve read from C up to G. The staff keeps going the same way: every line and every space is one white key. Higher up means a higher sound. Ignore the two numbers and the upright lines until Unit 4.',
      { score: 'C4 D4 E4 F4 G4 A4 B4 C5', letters: true }),
    quiz('How many lines does a staff have?', 'Five', ['Four', 'Six'], 'A staff has five lines, with four spaces between them.'),
    contour(),
    info('The treble clef', 'This curly sign mostly means “right hand”. Its curl wraps around the second line from the bottom, and that line is G.', { note: 'G4', letters: true }),
    quiz('Which note does the treble clef curl around?', 'G', ['C', 'E'], 'The curl wraps around the second line, which is G.', { note: 'G4' }),
    findNote(['G4']),
    info('Middle C again', 'A quick reminder: middle C sits just below the staff, on its own short line. D hangs under the bottom line, and E is on it. A hollow note just lasts longer. More on that in Unit 4.', { score: 'C4 D4 E4:h', letters: true }),
    readNote(['C4', 'G4']),
    findNote(['C4', 'G4', 'E4']),
    contour(),
    tune('Read and play. Each note is one step higher.', 'C4 D4 E4 F4 | G4:w', { warmup: true }),
    tune('Walk down from G to C.', 'G4 F4 E4 D4 | C4:w'),
    readNote(['C4', 'D4', 'E4', 'G4']),
  ]),
  lesson('u3-l2', 'Line notes', 'E–F', 'Every Good Badger Digs Further: the notes on the lines.', () => [
    info('Notes on the lines', 'From the bottom, the lines are E, G, B, D, F. Remember: Every Good Badger Digs Further.', { score: 'E4 G4 B4 D5 | F5:w', letters: true }),
    readNote(['E4', 'G4', 'B4']),
    quiz('Every Good Badger Digs…', 'Further', ['Holes', 'Again'], 'E, G, B, D, F: the last line is F, for Further.'),
    readNote(['B4', 'D5', 'F5']),
    findNote(['E4', 'G4', 'B4']),
    quiz('Which note is on the middle line?', 'B', ['D', 'G', 'E'], 'Count the lines from the bottom: E, G, B. The third one is B.'),
    tune('Hop up the lines.', 'E4 G4 B4 D5 | F5:w', { warmup: true }),
    findNote(['B4', 'D5', 'F5']),
    readNote(TREBLE_LINES),
    tune('These are all on lines. Read and play them.', 'G4 B4 G4 E4 | G4:h E4'),
    findNote(TREBLE_LINES),
    readNote(TREBLE_LINES),
  ]),
  lesson('u3-l3', 'Space notes', 'FACE', 'The spaces spell a word: F, A, C, E.', () => [
    info('Notes in the spaces', 'From the bottom, the spaces are F, A, C, E. They spell FACE.', { score: 'F4 A4 C5 E5', letters: true }),
    readNote(['F4', 'A4']),
    readNote(['C5', 'E5']),
    quiz('What word do the spaces spell?', 'FACE', ['CAGE', 'BEAD'], 'From the bottom up: F, A, C, E.'),
    findNote(['F4', 'A4', 'C5']),
    tune('Climb the spaces.', 'F4 A4 C5 E5', { warmup: true }),
    readNote(TREBLE_SPACES),
    findNote(TREBLE_SPACES),
    quiz('Is this note on a line or in a space?', 'In a space', ['On a line'], 'It sits between two lines, so it’s in a space.', { note: 'A4', fixed: ['On a line', 'In a space'] }),
    tune('Spaces only. Read each one before you play.', 'C5 A4 F4 A4 | C5:h E5'),
    readNote([...TREBLE_SPACES, ...TREBLE_LINES]),
    findNote([...TREBLE_SPACES, ...TREBLE_LINES]),
  ]),
  lesson('u3-l4', 'Read and play', '♪', 'Put it together and play short tunes from the page.', () => [
    info('Reading by steps and skips', 'You don’t need to name every note. Find the first one, then follow the shape. Line to the next space is a step. Line to the next line is a skip.', { score: 'C4 D4 E4 G4' }),
    tune('Steps up, then a skip.', 'C4 D4 E4 G4', { warmup: true }),
    readNote(FIRST_FIVE),
    quiz('Is this a step or a skip?', 'A skip', ['A step'], 'Both notes are on lines, with a space between them. That’s a skip.', { score: 'E4:h G4', fixed: ['A step', 'A skip'] }),
    tune('Skips and repeats.', 'C4 E4 G4 G4 | E4 E4 C4:h'),
    findNote(FIRST_FIVE),
    tune('Look at the shape first, then play.', 'G4 F4 E4 F4 | G4 G4 G4:h'),
    contour(),
    tune('A little higher now.', 'G4 A4 B4 C5 | B4 A4 G4:h'),
    readNote([...TREBLE_SPACES, ...TREBLE_LINES]),
    tune('Down and around.', 'E4 D4 C4 D4 | E4 G4 C4:h'),
    findNote([...FIRST_FIVE, 'A4', 'B4', 'C5']),
  ]),
]);

/* ---------- Unit 4: rhythm ---------- */

const howLong = (note, beats, why) => quiz('How many beats does this note last?', beats, [], why, { rhythm: note, time: '4/4', fixed: ['1', '2', '4'], skill: 'rhythm' });
const WHY_QUARTER = 'A solid note with a plain stem is a quarter note. It lasts 1 beat.';
const WHY_HALF = 'A hollow note with a stem is a half note. It lasts 2 beats.';
const WHY_WHOLE = 'A hollow note with no stem is a whole note. It lasts 4 beats.';

const unit4 = unit('u4', 'Rhythm', '#523859', [
  lesson('u4-l1', 'Quarter notes', '♩', 'One note for every beat.', () => [
    info('The beat', 'Music has a steady pulse, like footsteps. A quarter note lasts one beat. It’s a solid dot with a stem.', { rhythm: 'q q q q' }),
    clap('Tap one quarter note on every beat.', 'q q q q q q q q', 72),
    howLong('q', '1', WHY_QUARTER),
    info('Bars', 'Beats are grouped into bars, with a line between them. The two numbers at the start are the time signature. 4 on top means four beats in each bar.', { rhythm: 'q q q q q q q q' }),
    quiz('What does the top number tell you?', 'How many beats are in each bar', ['How fast to play', 'Which hand to use'], 'A 4 on top means four beats in every bar.', { rhythm: 'q q q q' }),
    info('A rest is silence', 'This squiggle is a quarter rest. Count the beat, but don’t play anything.', { rhythm: 'q q q r:q' }),
    clap('Keep counting through the rests.', 'q q q r:q q q q r:q', 72),
    clap('Rests in new places.', 'q r:q q q r:q q q q', 72),
    inTime('Now with notes. Play along.', 'C4 D4 E4 F4 | G4 G4 G4 r', 66),
    quiz('What do you do on a rest?', 'Count, but stay silent', ['Play more quietly', 'Skip the beat'], 'The beat carries on during a rest. You just don’t play.'),
    clap('A bit quicker.', 'q q r:q q r:q q q r:q', 84),
  ]),
  lesson('u4-l2', 'Half notes', 'half', 'Notes that last for two beats.', () => [
    info('Half notes', 'A half note lasts two beats. It’s hollow, with a stem. Play on the first beat and hold through the second.', { rhythm: 'h h' }),
    howLong('h', '2', WHY_HALF),
    clap('Tap, then wait a beat.', 'h h h h', 76),
    clap('Mix them: short, short, long.', 'q q h q q h', 76),
    quiz('How many quarter notes fit inside one half note?', '2', ['1', '4'], 'A half note lasts 2 beats and a quarter note lasts 1, so two fit.', { fixed: ['1', '2', '4'] }),
    tune('Hold the long ones.', 'C4 D4 E4:h | G4:q F4 E4:h'),
    inTime('Hold the long ones, in time.', 'C4 D4 E4:h | G4:q F4 E4:h', 72),
    clap('Long first this time.', 'h q q h h', 80),
    howLong('q', '1', WHY_QUARTER),
    info('Half rest', 'A half rest is two beats of silence. It looks like a little hat sitting on the middle line.', { rhythm: 'h r:h' }),
    clap('Watch out for the silence.', 'q q r:h h q q', 80),
    inTime('Keep your hand ready over the next key.', 'G4:h E4 | C4:q D4 C4:h', 76),
  ]),
  lesson('u4-l3', 'Whole notes', 'whole', 'One long note for the whole bar.', () => [
    info('Whole notes', 'A whole note fills all four beats. It’s hollow, with no stem at all.', { rhythm: 'w' }),
    howLong('w', '4', WHY_WHOLE),
    clap('Tap and count to four each time.', 'w w w', 84),
    quiz('Which of these lasts longest?', 'A whole note', ['A half note', 'A quarter note'], 'Whole is 4 beats, half is 2 and quarter is 1.'),
    clap('Long, then busy.', 'w q q q q w', 84),
    howLong('h', '2', WHY_HALF),
    tune('Finish on a long note.', 'E4 D4 C4 D4 | E4:w'),
    inTime('Play it in time.', 'E4 D4 C4 D4 | E4:w', 76),
    quiz('How many beats are these three notes together?', '4', ['3', '5'], 'Quarter, quarter, half: 1 + 1 + 2 = 4.', { rhythm: 'q q h', fixed: ['3', '4', '5'] }),
    clap('All three lengths.', 'h h q q h w', 88),
    inTime('One more, and hold the end.', 'C4:h E4 | G4:w | G4:q F4 E4 D4 | C4:w', 84),
  ]),
  lesson('u4-l4', 'Counting in four', '4/4', 'Read longer rhythms and feel where each bar begins.', () => [
    info('Feel beat one', 'Count 1 2 3 4, 1 2 3 4, and lean on every 1. The clicks help: beat one sounds a little higher.', { rhythm: 'q q q q h h' }),
    clap('Lean on beat one.', 'q q q q h h', 84),
    quiz('Which bar is full? Each needs four beats.', 'Half, quarter, quarter', ['Half, quarter', 'Half, half, quarter'], 'Half, quarter, quarter is 2 + 1 + 1 = 4 beats.'),
    clap('Read ahead while you tap.', 'h q q q q h h h w', 88),
    info('Three in a bar', 'Not all music counts in four. With a 3 on top, count 1 2 3, 1 2 3, like a waltz. A dot makes a half note last three beats.', { rhythm: 'q q q h.', time: '3/4' }),
    clap('Count in three.', 'q q q h. q q q h.', 92, { time: '3/4' }),
    inTime('A tiny waltz.', 'C4 E4 E4 | G4 E4 E4 | D4 F4 F4 | E4:h.', 88, { time: '3/4' }),
    quiz('How long is a half note with a dot?', '3 beats', ['2 beats', '4 beats'], 'A dot adds half as much again: 2 + 1 = 3 beats.', { rhythm: 'h.', time: '3/4', fixed: ['2 beats', '3 beats', '4 beats'] }),
    clap('Back to four, with rests.', 'q r:q q r:q h q q h r:h', 92),
    inTime('Notes, rests and long sounds.', 'G4 r:q G4:q r:q | E4:h C4 | D4:q D4 E4 D4 | C4:w', 88),
  ]),
]);

/* ---------- Unit 5: first songs (all public domain) ---------- */

const unit5 = unit('u5', 'First songs', '#443762', [
  lesson('u5-l1', 'Mary Had a Little Lamb', 'Mary', 'Your first whole song, with just four notes.', () => song({
    title: 'Mary Had a Little Lamb', text: 'This one uses only C, D, E and G. Start with finger 3 on E, and keep your thumb over middle C.',
    phrases: ['E4 D4 C4 D4 | E4 E4 E4:h | D4:q D4 D4:h | E4:q G4 G4:h', 'E4:q D4 C4 D4 | E4 E4 E4 E4 | D4 D4 E4 D4 | C4:w'],
    read: FIRST_FIVE, bpm: 84 })),
  lesson('u5-l2', 'Ode to Joy', 'joy', 'Beethoven’s famous tune, nearly all in steps.', () => song({
    title: 'Ode to Joy', text: 'Beethoven wrote this tune for his Ninth Symphony. It moves almost entirely by step. The rhythm is simplified a little here.',
    phrases: ['E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | E4 D4 D4:h', 'E4:q E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4 C4 C4:h'],
    read: FIRST_FIVE, bpm: 88 })),
  lesson('u5-l3', 'Au Clair de la Lune', '☾', 'A gentle French folk song about moonlight.', () => song({
    title: 'Au Clair de la Lune', text: 'An old French song: “By the light of the moon.” Listen for the two long notes in the second bar.',
    phrases: ['C4 C4 C4 D4 | E4:h D4 | C4:q E4 D4 D4 | C4:w', 'D4:q D4 D4 D4 | A3:h A3 | D4:q C4 B3 A3 | G3:w'],
    read: ['G3', 'A3', 'B3', 'C4', 'D4', 'E4'], bpm: 88,
    before: [info('Below middle C', 'The steps carry on below the staff. B hangs under middle C’s short line. A sits on a second short line, and G hangs under that.', { score: 'C4 B3 A3 G3', letters: true })],
    extra: [quiz('From the first bar to the second, which way does your hand move?', 'To the left', ['To the right', 'It stays still'], 'A below middle C is further left, so your hand moves down.', { score: 'D4 D4 D4 D4 | A3:h A3' })] })),
  lesson('u5-l4', 'Twinkle, Twinkle', '★', 'A wider tune that stretches up to A.', () => song({
    title: 'Twinkle, Twinkle, Little Star', text: 'This goes up to A, one key past your pinky. Let your hand slide right a little to reach it.',
    phrases: ['C4 C4 G4 G4 | A4 A4 G4:h | F4:q F4 E4 E4 | D4 D4 C4:h', 'G4:q G4 F4 F4 | E4 E4 D4:h | G4:q G4 F4 F4 | E4 E4 D4:h'],
    ending: 'C4:q C4 G4 G4 | A4 A4 G4:h | F4:q F4 E4 E4 | D4 D4 C4:h',       // the first part comes back
    read: [...FIRST_FIVE, 'A4'], bpm: 92 })),
]);

/* ---------- Unit 6: left hand and bass clef ---------- */

const LEFT_HAND = { 48: 5, 50: 4, 52: 3, 53: 2, 55: 1 };         // C3 D3 E3 F3 G3
const BASS_FIVE = ['C3', 'D3', 'E3', 'F3', 'G3'];
const BASS_LINES = ['G2', 'B2', 'D3', 'F3', 'A3'];
const BASS_SPACES = ['A2', 'C3', 'E3', 'G3'];

const unit6 = unit('u6', 'Left hand and bass clef', '#383a69', [
  lesson('u6-l1', 'Left-hand position', 'lefthand', 'Wake up your left hand, below middle C.', () => [
    info('Your left hand counts too', 'Thumbs are still 1 and pinkies are still 5. So on the left hand, the numbers run the other way along the keys.', { hand: [1, 2, 3, 4, 5], leftHand: true }),
    quiz('On your left hand, which finger is furthest to the left?', 'Finger 5', ['Finger 1', 'Finger 3'], 'With your palm down, your left pinky is on the far left. It’s finger 5.'),
    info('Left hand on C', 'Put your pinky over the C below middle C. Fingers 5, 4, 3, 2, 1 cover C, D, E, F, G.',
      { score: 'C3 D3 E3 F3 | G3:w', clef: 'bass', letters: true, fingers: LEFT_HAND }),
    info('A different sign', 'Low notes have their own sign at the start, so the lines mean different notes. You’ll learn them in the next lesson. For now, follow the finger numbers and the shape.', { score: 'C3 E3 G3 E3 | C3:w', clef: 'bass', letters: true, fingers: LEFT_HAND }),
    leftTune('Walk up from your pinky.', 'C3 D3 E3 F3 | G3:w', { warmup: true, letters: true, fingers: LEFT_HAND }),
    quiz('Your left pinky is on C, with one finger on each key. Which left-hand finger plays G?', 'The thumb', ['The pinky', 'Finger 3'], 'C, D, E, F, G are fingers 5, 4, 3, 2, 1. G gets the thumb.'),
    leftTune('And back down.', 'G3 F3 E3 D3 | C3:w', { warmup: true, letters: true, fingers: LEFT_HAND }),
    leftTune('Skips: fingers 5, 3, 1.', 'C3!5 E3!3 G3!1 E3!3 | C3:w!5'),
    inTime('Keep time with your left hand.', 'C3!5 C3 G3!1 G3 | E3!3 E3 C3:h!5', 76, { clef: 'bass' }),
    leftTune('Steps and repeats.', 'E3!3 E3 F3!2 G3!1 | F3 E3 D3:h!4'),
    inTime('One more in time.', 'G3!1 F3 E3 D3 | C3:h!5 C3', 76, { clef: 'bass' }),
  ]),
  lesson('u6-l2', 'Bass clef lines', 'bass', 'Good Badgers Dig For Acorns: the bass clef lines.', () => [
    info('The bass clef', 'Low notes use this sign. Its two dots hug the fourth line, and that line is F, the one below middle C.', { note: 'F3', clef: 'bass', letters: true }),
    findNote(['F3'], 'bass'),
    info('Notes on the lines', 'From the bottom: G, B, D, F, A. Remember: Good Badgers Dig For Acorns.', { score: 'G2 B2 D3 F3 | A3:w', clef: 'bass', letters: true }),
    readNote(['G2', 'B2', 'D3'], 'bass'),
    readNote(['D3', 'F3', 'A3'], 'bass'),
    quiz('Which line do the bass clef’s dots hug?', 'The F line', ['The G line', 'The C line'], 'One dot sits above the F line and one below.', { note: 'F3', clef: 'bass' }),
    findNote(['D3', 'F3', 'A3'], 'bass'),
    leftTune('Up the lines.', 'G2 B2 D3 F3 | A3:w', { warmup: true }),
    readNote(BASS_LINES, 'bass'),
    findNote(BASS_LINES, 'bass'),
    leftTune('All on lines.', 'F3 D3 F3 A3 | F3:h D3'),
    readNote(BASS_LINES, 'bass'),
  ]),
  lesson('u6-l3', 'Bass clef spaces', 'ACEG', 'All Caves Echo Gently: the bass clef spaces.', () => [
    info('Notes in the spaces', 'From the bottom: A, C, E, G. Remember: All Caves Echo Gently.', { score: 'A2 C3 E3 G3', clef: 'bass', letters: true }),
    readNote(['A2', 'C3', 'E3'], 'bass'),
    readNote(['C3', 'E3', 'G3'], 'bass'),
    findNote(['C3', 'E3', 'G3'], 'bass'),
    quiz('Why can’t you read the bass clef like the treble clef?', 'The same line means a different note', ['The bass clef has fewer lines', 'It’s written backwards'], 'Each clef names the lines differently. The bottom line is E in treble but G in bass.'),
    leftTune('Up the spaces.', 'A2 C3 E3 G3', { warmup: true }),
    findNote(BASS_SPACES, 'bass'),
    leftTune('Read each one.', 'G3 E3 C3 E3 | G3:h C3'),
    readNote([...BASS_LINES, ...BASS_SPACES], 'bass'),
    findNote([...BASS_LINES, ...BASS_SPACES], 'bass'),
    leftTune('Lines and spaces together.', 'C3 D3 E3 F3 | G3 A3 G3:h'),
    readNote([...BASS_LINES, ...BASS_SPACES], 'bass'),
  ]),
  lesson('u6-l4', 'Low notes', 'low', 'Bass lines and tunes for the left hand.', () => [
    info('Bass lines', 'In many songs the left hand plays slow, low notes that hold everything up. C, F and G do most of the work.', { score: 'C3:h C3 | F2 F2 | G2 G2 | C3:w', clef: 'bass' }),
    leftTune('Play the bass line.', 'C3:h C3 | F2 F2 | G2 G2 | C3:w', { warmup: true }),
    readNote(['F2', 'G2', 'A2', 'C3'], 'bass'),
    inTime('Keep it steady.', 'C3:h C3 | F2 F2 | G2 G2 | C3:w', 84, { clef: 'bass' }),
    info('Middle C again', 'In the bass clef, middle C sits on a short line just above the staff. It’s the very same key as in the treble clef.', { note: 'C4', clef: 'bass', letters: true }),
    findNote(['C4', 'A3', 'G3'], 'bass'),
    leftTune('Ode to Joy, down low.', 'E3 E3 F3 G3 | G3 F3 E3 D3 | C3 C3 D3 E3 | D3 C3 C3:h'),
    quiz('Where is middle C in the bass clef?', 'Just above the staff', ['Just below the staff', 'On the middle line'], 'It sits on its own short line above the bass staff.'),
    leftTune('Come down from middle C.', 'C4 B3 A3 G3 | F3 E3 D3 C3'),
    inTime('Left hand, in time.', 'C3 E3 G3 E3 | F3 E3 D3:h', 88, { clef: 'bass' }),
    readNote([...BASS_LINES, ...BASS_SPACES, 'C4'], 'bass'),
  ]),
]);

/* ---------- Unit 7: both hands together ---------- */

const unit7 = unit('u7', 'Both hands together', '#2f406b', [
  lesson('u7-l1', 'Taking turns', '⇄', 'Pass a tune from one hand to the other.', () => [
    info('The grand staff', 'Piano music joins two staves with a curly brace. The top one is for your right hand and the bottom one for your left. Turn your iPad sideways for this unit, so the keys are bigger.',
      { score: 'C4 D4 E4:h | r:w', left: 'r:w | C3:q D3 E3:h' }),
    tune('Right hand first, then left.', 'C4 D4 E4:h | r:w', { left: 'r:w | C3:q D3 E3:h', warmup: true }),
    quiz('Which hand plays the lower staff?', 'The left hand', ['The right hand'], 'The lower staff is for lower notes, and your left hand sits on that side.', { fixed: ['The left hand', 'The right hand'], score: 'C4:w', left: 'C3:w' }),
    tune('Ask and answer.', 'G4 E4 G4:h | r:w', { left: 'r:w | G3:q E3 C3:h' }),
    info('If the iPad jumps to another app', 'iPads can read four or five fingers as a command. If that happens, open Settings, then Multitasking & Gestures, and turn off “Four & Five Finger Gestures”.'),
    inTime('Pass it across in time.', 'C4 E4 G4:h | r:w', 76, { left: 'r:w | G3:q E3 C3:h' }),
    readNote(['C4', 'E4', 'G4', 'F4']),
    readNote(['C3', 'E3', 'G3', 'F3'], 'bass'),
    tune('Swap every two beats.', 'C4 D4 r:h | E4:q F4 r:h | G4:w', { left: 'r:h C3:q D3 | r:h E3:q F3 | r:w' }),
    inTime('Swap in time.', 'E4 D4 r:h | C4:w', 72, { left: 'r:h E3:q D3 | r:w' }),
  ]),
  lesson('u7-l2', 'Holding a note', 'hold', 'A long note below, a tune on top.', () => [
    info('Hold it down', 'Your left hand plays one long note while your right hand moves. Keep the left key held the whole time.', { score: 'C4 D4 E4 F4 | G4:w', left: 'C3:w | C3' }),
    tune('Press both together on beat one.', 'C4:w', { left: 'C3:w', warmup: true }),
    tune('Hold the left, move the right.', 'C4 D4 E4 F4 | G4:w', { left: 'C3:w | C3', warmup: true }),
    quiz('In a bar like this, how long do you hold the left hand?', 'All four beats', ['One beat', 'Two beats'], 'The lower note is a whole note, so it lasts all four beats.', { score: 'C4 D4 E4 F4', left: 'C3:w' }),
    tune('Hold the left, and walk down with the right.', 'G4 F4 E4 D4 | C4:w', { left: 'G3:w | C3' }),
    inTime('Slowly, in time.', 'C4 D4 E4 D4 | C4:w', 66, { left: 'C3:w | C3' }),
    tune('Now the left hand moves and the right holds.', 'G4:w | G4', { left: 'C3 D3 E3 F3 | G3:w' }),
    tune('Two long notes in each bar.', 'E4 F4 G4 F4 | E4 D4 C4:h', { left: 'C3:h G3 | C3:h C3' }),
    inTime('Keep the long notes steady.', 'E4 F4 G4 F4 | E4 D4 C4:h', 66, { left: 'C3:h G3 | C3:h C3' }),
    readNote(BASS_FIVE, 'bass'),
  ]),
  lesson('u7-l3', 'Hands together', '⇅', 'Both hands moving at the same time.', () => [
    info('Same notes, both hands', 'Both hands play the same letters, an octave apart. Your fingers differ, so go slowly. It feels odd at first, and that’s normal.', { score: 'C4 D4 E4:h', left: 'C3 D3 E3:h' }),
    tune('One pair at a time.', 'C4 D4 E4:h', { left: 'C3 D3 E3:h', warmup: true }),
    tune('All the way up.', 'C4 D4 E4 F4 | G4:w', { left: 'C3 D3 E3 F3 | G3:w', warmup: true }),
    info('Mirror hands', 'Now both hands start on their thumbs and move apart. Your fingers match, so many people find this easier.', { score: 'C4 D4 E4 F4 | G4:w', left: 'G3 F3 E3 D3 | C3:w' }),
    tune('Move apart from your thumbs.', 'C4 D4 E4 F4 | G4:w', { left: 'G3 F3 E3 D3 | C3:w', warmup: true }),
    tune('And back in.', 'G4 F4 E4 D4 | C4:w', { left: 'C3 D3 E3 F3 | G3:w' }),
    quiz('When hands mirror each other, which fingers play together?', 'The same finger numbers', ['Opposite finger numbers'], 'Both thumbs start, then both 2s, then both 3s.', { fixed: ['The same finger numbers', 'Opposite finger numbers'] }),
    inTime('Mirror hands, in time.', 'C4:h D4 | E4 D4 | C4:w', 80, { left: 'G3:h F3 | E3 F3 | G3:w' }),
    tune('Same direction, with skips.', 'C4 E4 G4 E4 | C4:w', { left: 'C3 E3 G3 E3 | C3:w' }),
    inTime('Same direction, in time.', 'C4:h E4 | G4 E4 | C4:w', 80, { left: 'C3:h E3 | G3 E3 | C3:w' }),
  ]),
  lesson('u7-l4', 'Two-hand song', '♫', 'Ode to Joy, with both hands.', () => song({
    title: 'Ode to Joy for two hands', text: 'You know this tune. Now your left hand adds long notes underneath. Learn it slowly, and speed will come.',
    phrases: [
      { score: 'E4 E4 F4 G4 | G4 F4 E4 D4', left: 'C3:w | G3' },
      { score: 'C4:q C4 D4 E4 | D4 C4 C4:h', left: 'C3:w | G3:h C3' }],
    bpm: 72,
    extra: [tune('Mary, with both hands.', 'E4 D4 C4 D4 | E4 E4 E4:h | D4:q D4 E4 D4 | C4:w', { left: 'C3:w | C3 | G3 | C3' })] })),
]);

/* ---------- Unit 8: major scales ---------- */

const C_SCALE = scale('C4'), G_SCALE = scale('G4'), F_SCALE = scale('F4');
const F_FINGERS = '12341234';
const bareStaff = { bare: true };
const run = names => names.join(' ');

const unit8 = unit('u8', 'Major scales', '#284767', [
  lesson('u8-l1', 'C major', 'C', 'Eight notes from C to C, and the pattern inside.', () => [
    info('What is a scale?', 'A scale is a ladder of notes. C major uses only white keys, from one C to the next. It sounds like “do re mi fa sol la ti do”.', { score: run(C_SCALE), letters: true }),
    tune('Climb the ladder. The numbers above the notes are fingers.', fingered(C_SCALE, RH_SCALE), { warmup: true }),
    info('Whole steps and half steps', 'Two keys that touch, with nothing between them, are a half step apart. Two half steps make a whole step. E to F is a half step, because no black key sits between them.', { score: 'E4:h F4 | C4 D4' }),
    quiz('How far apart are these two notes?', 'A half step', ['A whole step'], 'They’re E and F. There’s no key between them, so it’s a half step.', { score: 'E4 F4', bare: true, fixed: ['A half step', 'A whole step'] }),
    quiz('How far apart are these two notes?', 'A whole step', ['A half step'], 'They’re C and D. There’s a black key between them, so it’s a whole step.', { score: 'C4 D4', bare: true, fixed: ['A half step', 'A whole step'] }),
    info('The major pattern', 'Every major scale uses the same steps: whole, whole, half, whole, whole, whole, half. Start it on any key and you get that key’s major scale.', { score: run(C_SCALE) }),
    quiz('Where are the half steps in C major?', 'E to F, and B to C', ['C to D, and G to A', 'D to E, and A to B'], 'Those are the two places where no black key sits in between.'),
    tune('Back down the ladder.', run([...C_SCALE].reverse())),
    inTime('Up the scale, in time.', run(C_SCALE), 76),
    hearWhich('Does this scale go up or down?', { Up: C_SCALE.map(midiOf), Down: [...C_SCALE].reverse().map(midiOf) }, { gap: 0.35 }),
  ]),
  lesson('u8-l2', 'Thumb under', '1-2-3-1', 'The finger trick that lets you play eight notes smoothly.', () => [
    info('Five fingers, eight notes', 'Play C, D, E with 1, 2, 3. Then tuck your thumb under to reach F, and carry on 1, 2, 3, 4, 5. Sheet music prints these numbers by the notes.', { score: fingered(C_SCALE, RH_SCALE) }),
    tune('1, 2, 3, then thumb under.', 'C4!1 D4!2 E4!3 F4!1', { warmup: true }),
    quiz('Going up C major, which note does your thumb tuck under to reach?', 'F', ['E', 'G'], 'Fingers 1, 2, 3 play C, D, E, then the thumb takes F.'),
    tune('C major, going up. Tuck your thumb after E.', fingered(C_SCALE, RH_SCALE)),
    info('Coming down', 'On the way down, play 5, 4, 3, 2, 1. Then finger 3 crosses over your thumb to reach E.', { score: fingered([...C_SCALE].reverse(), '54321321') }),
    tune('Down, with finger 3 crossing over.', fingered([...C_SCALE].reverse(), '54321321')),
    info('Left hand scale', 'Your left hand starts 5, 4, 3, 2, 1. Then finger 3 crosses over the thumb to reach A.', { score: fingered(scale('C3'), LH_SCALE), clef: 'bass' }),
    leftTune('Left hand, going up.', fingered(scale('C3'), LH_SCALE), { warmup: true }),
    quiz('In the left hand, going up, which finger crosses over the thumb?', 'Finger 3', ['Finger 5', 'Finger 2'], 'After 5, 4, 3, 2, 1, finger 3 crosses over to play A.'),
    inTime('Right hand, up and down.', run(upDown(C_SCALE)) + ' r', 88),
    leftTune('Left hand, coming down.', run(scale('C3').reverse())),
  ]),
  lesson('u8-l3', 'G major', 'G', 'A scale with one black key: F sharp.', () => [
    info('G major needs a black key', 'Follow the major pattern from G, and the seventh note lands on a black key: F sharp. A sharp means “one half step higher”.', { score: run(G_SCALE), letters: true }),
    tune('G major. Watch for F sharp.', fingered(G_SCALE, RH_SCALE), { warmup: true }),
    spot('Tap the note that’s sharp in the G major scale.', 'G4 A4 B4 C5 D5 E5 F5 G5', 6, 'G, A, B, C, D, E, F sharp, G. The seventh note, F, is the sharp one.', bareStaff),
    info('The key signature', 'Instead of writing a sharp beside every F, we put one sharp at the start of the line. It means every F is F sharp.', { score: run(G_SCALE), key: 'G' }),
    tune('The sharp is at the start now. Remember it!', run(G_SCALE), { key: 'G' }),
    quiz('This key signature has one sharp. Which key is it?', 'G major', ['C major', 'F major'], 'One sharp, F sharp, means G major.', { score: '_:w', bare: true, key: 'G' }),
    tune('G major, coming down.', run([...G_SCALE].reverse()), { key: 'G' }),
    tune('A tune in G.', 'G4 A4 B4 G4 | C5 B4 A4:h | D5:q E5 F#5 D5 | G5:w', { key: 'G' }),
    inTime('G major in time.', run(G_SCALE), 84, { key: 'G' }),
  ]),
  lesson('u8-l4', 'F major', 'F', 'A scale with one flat, and a new set of fingers.', () => [
    info('F major has a flat', 'From F, the fourth note lands on the black key below B: B flat. A flat means “one half step lower”.', { score: run(F_SCALE), letters: true }),
    tune('F major. Thumb under after finger 4 this time.', fingered(F_SCALE, F_FINGERS), { warmup: true }),
    spot('Tap the note that’s flat in the F major scale.', 'F4 G4 A4 B4 C5 D5 E5 F5', 3, 'F, G, A, B flat, C, D, E, F. The fourth note, B, is the flat one.', bareStaff),
    tune('One flat at the start: every B is B flat.', run(F_SCALE), { key: 'F' }),
    quiz('In F major, which finger comes just before the thumb tucks under?', 'Finger 4', ['Finger 3', 'Finger 5'], 'The right hand plays 1, 2, 3, 4, then thumb under: 1, 2, 3, 4.'),
    tune('F major, coming down.', run([...F_SCALE].reverse()), { key: 'F' }),
    quiz('This key signature has one flat. Which key is it?', 'F major', ['G major', 'C major'], 'One flat, B flat, means F major.', { score: '_:w', bare: true, key: 'F' }),
    tune('A tune in F.', 'F4 A4 C5 A4 | Bb4 A4 G4:h | G4:q A4 Bb4 G4 | F4:w', { key: 'F' }),
    inTime('F major in time.', run(F_SCALE), 84, { key: 'F' }),
    tune('Can you still play G major?', run(G_SCALE), { key: 'G' }),
  ]),
]);

/* ---------- Unit 9: chords ---------- */

const CFG = { C: ['C4', 'major'], F: ['F4', 'major'], G: ['G4', 'major'] };
// Find a chord on the staff. Each option is a stack of notes.
const spellChord = (label, names, others) => which(`Which stack is ${label}?`, names, Object.fromEntries([names, ...others].map(n => [n, { score: placed(n.split(', ')).join('+') + ':w', bare: true }])),
  'Start on the name of the chord, then skip a letter each time.', { skill: 'read-chords' });
// 'G, B, D' -> G4 B4 D5: each note sits above the one before.
const placed = letters => letters.reduce((out, l) => { let n = l + 4; while (out.length && pitch(n).step <= pitch(out[out.length - 1]).step) n = raise(n); return [...out, n]; }, []);

const unit9 = unit('u9', 'Chords', '#234d61', [
  lesson('u9-l1', 'C chord', 'C', 'Three notes at once: your first full chord.', () => [
    info('What is a chord?', 'A chord is several notes played together. Start on C, skip a key, skip a key: C, E, G. Use fingers 1, 3 and 5.', { score: 'C4 E4 G4 r | C4+E4+G4:w', letters: false }),
    tune('One at a time first.', 'C4 E4 G4:h', { warmup: true }),
    tune('Now all together.', 'C4+E4+G4:w', { warmup: true }),
    spellChord('a C chord', 'C, E, G', ['C, D, E', 'C, F, A']),
    playChord(chord('C4'), 'a C chord'),
    tune('Broken, then together.', 'C4 E4 G4 E4 | C4+E4+G4:w'),
    inTime('Chords on beats 1 and 3.', 'C4+E4+G4:h C4+E4+G4 | C4+E4+G4:w', 76),
    info('Left hand C chord', 'Same notes, lower down. Use fingers 5, 3 and 1.', { score: 'C3+E3+G3:w', clef: 'bass' }),
    leftTune('C chord, left hand.', 'C3 E3 G3 E3 | C3+E3+G3:w'),
    hearWhich('One note, or a chord?', { 'One note': [60], 'A chord': [[60, 64, 67]] }),
  ]),
  lesson('u9-l2', 'F and G chords', 'F G', 'The other two chords that power thousands of songs.', () => [
    info('The F chord', 'Same shape, new place. Start on F: F, A, C.', { score: 'F4 A4 C5 r | F4+A4+C5:w' }),
    tune('Build F.', 'F4 A4 C5 r | F4+A4+C5:w', { warmup: true }),
    spellChord('an F chord', 'F, A, C', ['F, G, A', 'F, B, D']),
    info('The G chord', 'Start on G: G, B, D.', { score: 'G4 B4 D5 r | G4+B4+D5:w' }),
    tune('Build G.', 'G4 B4 D5 r | G4+B4+D5:w', { warmup: true }),
    spellChord('a G chord', 'G, B, D', ['G, A, B', 'G, C, E']),
    playChord(chord('F4'), 'an F chord'),
    playChord(chord('G4'), 'a G chord'),
    readChord([CFG.C, CFG.F, CFG.G]),
    playStack([CFG.C, CFG.F, CFG.G]),
    chordChart('Play each chord by its name.', [CFG.C, CFG.F, CFG.G, CFG.C]),
    quiz('These notes are stacked like a snowman. Which chord is it?', 'F', ['C', 'G'], 'The bottom note is F, then A and C: an F chord.', { score: 'F4+A4+C5:w' }),
    tune('Read the stacks.', 'C4+E4+G4:h F4+A4+C5 | G4+B4+D5 C4+E4+G4'),
  ]),
  lesson('u9-l3', 'Changing chords', 'C→G', 'Move between chords without losing the beat.', () => [
    info('Small moves', 'Jumping is slow. If you rearrange a chord’s notes, your hand hardly moves. Here is F with C on the bottom, then G with B on the bottom.',
      { score: 'C4+E4+G4:w | C4+F4+A4 | C4+E4+G4 | B3+D4+G4' }),
    tune('C to F: your thumb stays put.', 'C4+E4+G4:h C4+F4+A4 | C4+E4+G4:w', { warmup: true }),
    quiz('When you change from C to this F, which note stays the same?', 'C', ['E', 'G'], 'C is in both chords, so your thumb never moves.', { score: 'C4+E4+G4:h C4+F4+A4' }),
    tune('C to G: your pinky stays put.', 'C4+E4+G4:h B3+D4+G4 | C4+E4+G4:w', { warmup: true }),
    tune('All three, smoothly.', 'C4+E4+G4:w | C4+F4+A4 | B3+D4+G4 | C4+E4+G4'),
    inTime('One chord for each bar.', 'C4+E4+G4:w | C4+F4+A4 | B3+D4+G4 | C4+E4+G4', 84),
    quiz('Which notes are in this chord?', 'F, A and C', ['C, E and G', 'C, G and A'], 'From the bottom it’s C, F, A. Those are the notes of F, rearranged.', { score: 'C4+F4+A4:w' }),
    inTime('Two chords for each bar.', 'C4+E4+G4:h C4+F4+A4 | C4+E4+G4 B3+D4+G4 | C4+E4+G4:w', 76),
    leftTune('The same moves, left hand.', 'C3+E3+G3:w | C3+F3+A3 | B2+D3+G3 | C3+E3+G3'),
    tune('Jump between the basic shapes. The letters above the staff name each chord.', 'C4+E4+G4:h!@C G4+B4+D5!@G | F4+A4+C5!@F C4+E4+G4!@C'),
  ]),
  lesson('u9-l4', 'Accompany a song', '★', 'Left-hand chords under a tune you know.', () => song({
    title: 'Twinkle with chords', text: 'Left hand plays chords, right hand plays the tune. Learn one bar at a time, and don’t hurry.',
    phrases: [
      { score: 'C4 C4 G4 G4 | A4 A4 G4:h', left: 'C3+E3+G3:w | C3+F3+A3:h C3+E3+G3' },
      { score: 'F4:q F4 E4 E4 | D4 D4 C4:h', left: 'C3+F3+A3:h C3+E3+G3 | B2+D3+G3 C3+E3+G3' }],
    bpm: 63,
    extra: [leftTune('Left-hand chords on their own.', 'C3+E3+G3:w | C3+F3+A3:h C3+E3+G3 | C3+F3+A3 C3+E3+G3 | B2+D3+G3 C3+E3+G3')] })),
]);

/* ---------- Unit 10: sharps, flats and minor ---------- */

const A_MINOR = scale('A3', 'minor'), E_MINOR = scale('E4', 'minor'), D_MINOR = scale('D4', 'minor');

const unit10 = unit('u10', 'Sharps, flats and minor', '#215158', [
  lesson('u10-l1', 'Sharps', '♯', 'Name the black keys as sharps.', () => [
    info('Sharps', 'A sharp raises a note by a half step, to the very next key on the right. F sharp is the black key just right of F.', { score: 'F4:h F#4 | G4:w', letters: true }),
    tune('Find the sharps.', 'F4:h F#4 | C4 C#4', { warmup: true }),
    quiz('Where is C sharp?', 'The black key just right of C', ['The black key just left of C', 'The white key right of C'], 'Sharp means one key to the right.'),
    readNote(['F#4', 'C#5', 'G#4']),
    findNote(['F#4', 'C#4', 'G#4']),
    info('A sharp lasts all bar', 'Once a note is sharp, it stays sharp until the next bar line. This sign, a natural, cancels it early.', { score: 'F#4 G4 F#4 F4 | F4:w' }),
    tune('The sharp lasts all through bar 1. Then the bar line cancels it.', 'F#4 G4 F#4 G4 | F4:w'),
    quiz('What does a natural sign do?', 'Cancels a sharp or flat', ['Makes a note louder', 'Raises a note'], 'A natural takes you back to the plain white key.'),
    tune('Slide up by half steps.', 'C4 C#4 D4 D#4 | E4:w'),
    findNote(['F#4', 'C#5', 'G#4', 'D#5']),
  ]),
  lesson('u10-l2', 'Flats', '♭', 'The same black keys, with their other names.', () => [
    info('Flats', 'A flat lowers a note by a half step, to the very next key on the left. B flat is the black key just left of B.', { score: 'B4:h Bb4 | A4:w', letters: true }),
    tune('Find the flats.', 'B4:h Bb4 | E4 Eb4', { warmup: true }),
    readNote(['Bb4', 'Eb5', 'Ab4']),
    findNote(['Bb4', 'Eb4', 'Ab4']),
    info('Two names, one key', 'F sharp and G flat are the same black key. Which name you use depends on the music around it.', { keys: [F3, B4], glow: [66], play: [66] }),
    quiz('C sharp is the same key as…', 'D flat', ['B flat', 'E flat'], 'The black key right of C is also the one left of D.'),
    quiz('B flat is the same key as…', 'A sharp', ['C sharp', 'G sharp'], 'The black key left of B is also the one right of A.'),
    tune('Slide down by half steps.', 'G4 Gb4 F4 E4 | Eb4:w'),
    tune('A bluesy little line.', 'C4 Eb4 F4 G4 | Bb4 G4 C5:h'),
    findNote(['Bb4', 'Eb5', 'Ab4', 'Db5']),
  ]),
  lesson('u10-l3', 'A minor', 'Am', 'A darker sound, using only white keys.', () => [
    info('Minor sounds different', 'Start on A, use only white keys, and you get A minor. Many people find minor sadder or more mysterious than major.', { score: run(A_MINOR), letters: true }),
    tune('A minor, one note at a time.', fingered(A_MINOR, RH_SCALE), { warmup: true }),
    hearMajorMinor(),
    quiz('Which major scale shares all its notes with A minor?', 'C major', ['G major', 'F major'], 'Both use only white keys. They’re called relatives.'),
    tune('Back down to A.', run([...A_MINOR].reverse())),
    info('Raising the seventh', 'Composers often raise the seventh note, G, to G sharp. It pulls strongly back to A. This is called harmonic minor.', { score: run(scale('A3', 'harmonic')) }),
    tune('Harmonic minor, with G sharp.', run(scale('A3', 'harmonic')), { warmup: true }),
    hearMajorMinor(),
    tune('In the Hall of the Mountain King, by Grieg.', 'A3 B3 C4 D4 | E4 C4 E4:h | D#4:q B3 D#4:h | D4:q Bb3 D4:h', { flats: false }),
    inTime('Sneak along in time.', 'A3 B3 C4 D4 | E4 C4 E4:h', 92, { flats: false }),
  ]),
  lesson('u10-l4', 'D and E minor', 'Dm Em', 'Two more minor scales, and the keys they’re related to.', () => [
    info('E minor', 'E minor is the relative of G major, so it has one sharp: F sharp.', { score: run(E_MINOR), key: 'G' }),
    tune('E minor, going up.', fingered(E_MINOR, RH_SCALE), { key: 'G', warmup: true }),
    quiz('E minor shares its key signature with…', 'G major', ['C major', 'F major'], 'Both have one sharp: F sharp.', { note: 'E4', key: 'G' }),
    tune('E minor, coming down.', run([...E_MINOR].reverse()), { key: 'G' }),
    info('D minor', 'D minor is the relative of F major, so it has one flat: B flat.', { score: run(D_MINOR), key: 'F' }),
    tune('D minor, going up.', fingered(D_MINOR, RH_SCALE), { key: 'F', warmup: true }),
    quiz('How do you find a major key’s minor relative?', 'Go down three half steps', ['Go up three half steps', 'Add a sharp'], 'From C, three half steps down is A. So A minor is the relative of C major.'),
    tune('A tune in D minor.', 'D4 F4 A4 F4 | Bb4 A4 G4:h | A4:q G4 F4 E4 | D4:w', { key: 'F' }),
    inTime('E minor in time.', run(E_MINOR), 92, { key: 'G' }),
    hearMajorMinor(),
    tune('D minor, coming down.', run([...D_MINOR].reverse()), { key: 'F' }),
  ]),
]);
