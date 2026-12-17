/* sheet-1-to-6.js — the Sheet Music path, Units 1 to 6: the staff, note
   lengths, time signatures, quick reading, sharps and flats, and keys.
   See builders.js for what info, quiz, which, spot and the others do.

   `bare: true` draws a staff with no time signature or bar lines. */

const bare = { bare: true };
// One written length on its own, as a picture.
const lone = rhythm => ({ rhythm, bare: true });
// A rest on its own, on a full staff, where its place on the lines matters.
const loneRest = kind => ({ score: 'r:' + kind, bare: true });

/* ---------- Unit 1: the staff ---------- */

function lineOrSpace() {
  const name = pick(['E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F5']), line = TREBLE_LINES.includes(name);
  return quiz('Is this note on a line or in a space?', line ? 'On a line' : 'In a space', [], `It’s ${whereOnStaff(name, 'treble')}.`,
    { note: name, fixed: ['On a line', 'In a space'], remake: lineOrSpace });
}

const sheet1 = unit('s1', 'The staff', '#5b3f35', [
  lesson('s1-l1', 'Five lines', '5', 'Lines, spaces, and which way is up.', () => [
    info('Meet the staff', 'Sheet music is written on five lines called a staff. Notes sit on the lines or in the spaces between them. You read from left to right, like words.', { score: 'E4 F4 G4 A4', ...bare }),
    quiz('A staff has five lines. How many spaces are between them?', 'Four', ['Five', 'Six'], 'Five lines have four gaps between them.'),
    lineOrSpace(),
    spot('Tap the note that sits in a space.', 'E4 A4 G4 B4', 1, 'A line runs through the middle of the other three. The second note sits between two lines.', bare),
    info('Higher on the page, higher in sound', 'The further up the staff a note sits, the higher it sounds. On the piano, that means further to the right.', { score: 'E4 G4 B4 D5 F5 D5 B4 G4', ...bare }),
    spot('Tap the highest note.', 'G4 E4 C5 F4', 2, 'The highest note is the one nearest the top of the staff.', bare),
    spot('Tap the lowest note.', 'B4 D5 F4 A4', 2, 'The lowest note is the one nearest the bottom of the staff.', bare),
    info('Count from the bottom', 'Lines and spaces are numbered from the bottom up. So the first line is the lowest one, and the fifth line is at the top.', { score: 'E4 G4 B4 D5 F5', ...bare }),
    spot('Tap the note on the second line.', 'B4 G4 E4 D5', 1, 'Count lines from the bottom: one, two.', bare),
    spot('Tap the note in the third space.', 'F4 E5 C5 A4', 2, 'Count spaces from the bottom: one, two, three.', bare),
    info('One place, one white key', 'Each line and each space is one white key. Moving from a line to the very next space is one key to the right. The keys are named A B C D E F G, then A again.', { keys: [C4, C5], labels: [60, 62, 64, 65, 67, 69, 71, 72], play: [60, 62, 64, 65, 67, 69, 71, 72] }),
    quiz('You go up from a line to the very next space. How far is that on the piano?', 'One white key', ['Two white keys', 'One octave'], 'Every line and space is the next white key along.', { score: 'G4 A4', ...bare }),
    lineOrSpace(),
  ]),
  lesson('s1-l2', 'The treble clef', 'clef', 'The sign for higher notes, usually played by your right hand.', () => [
    info('A clef gives the lines their names', 'On its own, a staff doesn’t say which notes it holds. The sign at the start, the clef, tells you. This is the treble clef. It curls around the second line, and that line is G.', { note: 'G4', letters: true }),
    quiz('The treble clef is also called the…', 'G clef', ['F clef', 'C clef'], 'It curls around the G line, so it’s also called the G clef.', { note: 'G4' }),
    spot('Tap the note that is G.', 'E4 B4 G4 D5', 2, 'G is on the second line, where the clef curls around.', bare),
    info('The lines: E G B D F', 'From the bottom up, the lines are E, G, B, D, F. Remember: Every Good Badger Digs Further.', { score: 'E4 G4 B4 D5 F5', letters: true, ...bare }),
    readNote(['E4', 'G4', 'B4']),
    readNote(TREBLE_LINES),
    info('The spaces: F A C E', 'From the bottom up, the spaces spell FACE.', { score: 'F4 A4 C5 E5', letters: true, ...bare }),
    readNote(TREBLE_SPACES),
    spot('Tap the note that is C.', 'A4 D5 F4 C5', 3, 'The spaces spell F, A, C, E. So C is in the third space.', bare),
    info('Find them on the piano', 'This G is the first G to the right of middle C. Count up or down from there, one white key for each line or space.', { score: 'G4', labels: [C4, G4], glow: [G4], keys: [C4, G5], ...bare }),
    findNote(['G4', 'A4', 'F4']),
    findNote([...TREBLE_LINES, ...TREBLE_SPACES]),
    readNote([...TREBLE_LINES, ...TREBLE_SPACES]),
  ]),
  lesson('s1-l3', 'The bass clef', 'bass', 'The sign for lower notes, usually played by your left hand.', () => [
    info('The bass clef', 'Low notes use this sign. Its two dots sit either side of the fourth line, and that line is F: the first F to the left of middle C.', { note: 'F3', clef: 'bass', letters: true }),
    quiz('The bass clef is also called the…', 'F clef', ['G clef', 'C clef'], 'Its dots hug the F line, so it’s also called the F clef.', { note: 'F3', clef: 'bass' }),
    info('The lines: G B D F A', 'From the bottom up: G, B, D, F, A. Remember: Good Badgers Dig For Acorns.', { score: 'G2 B2 D3 F3 A3', clef: 'bass', letters: true, ...bare }),
    readNote(['G2', 'B2', 'D3'], 'bass'),
    readNote(BASS_LINES, 'bass'),
    info('The spaces: A C E G', 'From the bottom up: A, C, E, G. Remember: All Caves Echo Gently.', { score: 'A2 C3 E3 G3', clef: 'bass', letters: true, ...bare }),
    readNote(BASS_SPACES, 'bass'),
    spot('Tap the note that is F.', 'A3 D3 F3 G2', 2, 'F is on the fourth line, between the clef’s two dots.', { clef: 'bass', ...bare }),
    findNote(['F3', 'G3', 'E3'], 'bass'),
    which('Which one is the bass clef?', 'Bass clef', { 'Treble clef': { score: '_:w', ...bare }, 'Bass clef': { score: '_:w', clef: 'bass', ...bare } }, 'The bass clef has two dots beside it. The treble clef has a big curl.'),
    quiz('In the bass clef, what is the bottom line?', 'G', ['E', 'F'], 'The bass lines are G, B, D, F, A. E is the bottom line in the treble clef.', { note: 'G2', clef: 'bass' }),
    findNote([...BASS_LINES, ...BASS_SPACES], 'bass'),
    readNote([...BASS_LINES, ...BASS_SPACES], 'bass'),
  ]),
  lesson('s1-l4', 'The grand staff', '{', 'Both staves joined together, with middle C in the gap.', () => [
    info('The grand staff', 'Piano music joins a treble staff and a bass staff with a curly brace. You read both at once. The upper staff is usually the right hand, and the lower one the left.', { score: 'E4 G4 C5 G4', left: 'C3:w', ...bare }),
    quiz('What joins the two staves of piano music?', 'A brace', ['A clef', 'A stem'], 'The curly line at the left is called a brace.', { score: 'C5:w', left: 'C3:w', ...bare }),
    info('Middle C lives in the gap', 'Middle C is too low for the treble staff and too high for the bass staff. So it gets a short line of its own, called a ledger line. Both of these are the very same key.', { score: 'C4 _', left: '_ C4', ...bare }),
    quiz('What is the short extra line through middle C called?', 'A ledger line', ['A bar line', 'A beam'], 'Ledger lines are short lines added for notes that don’t fit on the staff.', { note: 'C4' }),
    readNote(['C4', 'D4', 'E4', 'B3']),
    readNote(['C4', 'B3', 'A3', 'G3'], 'bass'),
    tune('Meet in the middle. The right hand comes down, then the left hand goes on.', 'F4 E4 D4 C4 _ _ _ _', { left: '_ _ _ _ B3 A3 G3 F3', ...bare }),
    info('Bar lines', 'Straight lines split the music into bars, also called measures. A thin line with a thick one means the piece is over. Two thin lines mark the end of a section.', { score: 'C4 D4 E4 F4 || G4 F4 E4 D4 | C4:w' }),
    quiz('What does a thin line followed by a thick line mean?', 'The end of the piece', ['Play louder', 'Change hands'], 'Thin then thick is the final bar line. The music stops there.', { score: 'E4:h D4 | C4:w' }),
    quiz('“Measure” is another word for a…', 'Bar', ['Staff', 'Clef'], 'Bar and measure mean the same thing.'),
    findNote(['C4', 'A3', 'F3'], 'bass'),
    findNote(['C4', 'E4', 'G4']),
  ]),
]);

/* ---------- Unit 2: note lengths ---------- */

const BEATS_TEXT = n => String(n).replace('.5', '½').replace('.25', '¼').replace('.75', '¾').replace(/^0(?=[½¼¾])/, '');
const LENGTH_NAMES = { w: 'Whole note', h: 'Half note', q: 'Quarter note', e: 'Eighth note', s: 'Sixteenth note' };
const LENGTH_PICTURES = kinds => Object.fromEntries(kinds.map(k => [LENGTH_NAMES[k], lone(k)]));

// How many beats is this note, or these notes together?
function addUp(choices) {
  const rhythm = pick(choices), m = readMusic({ rhythm }), total = m.length;
  const others = shuffle([total + 1, total - 1, total + 0.5, total * 2, total / 2].filter(n => n > 0 && n !== total && n * 2 % 1 === 0)).filter((n, i, all) => all.indexOf(n) === i).slice(0, 2);
  return { type: 'choice', skill: 'rhythm', prompt: rhythm.includes(' ') ? 'How many beats are these together?' : 'How many beats does this last?', rhythm, bare: true,
    options: [total, ...others].sort((a, b) => a - b).map(BEATS_TEXT), answer: BEATS_TEXT(total), fixed: true, remake: () => addUp(choices),
    why: (rhythm.includes(' ') ? m.staves[0].items.map(i => BEATS_TEXT(i.beats)).join(' + ') + ' = ' : 'It lasts ') + BEATS_TEXT(total) + (total <= 1 ? ' beat.' : ' beats.') };
}
// Which picture shows this length?
function findLength(kinds) {
  const kind = pick(kinds), name = LENGTH_NAMES[kind];
  const why = { w: 'A whole note is hollow, with no stem.', h: 'A half note is hollow, with a stem.', q: 'A quarter note is solid, with a plain stem.', e: 'An eighth note has one flag.', s: 'A sixteenth note has two flags.' }[kind];
  return which(`Which one is ${kind === 'e' ? 'an' : 'a'} ${name.toLowerCase()}?`, name, LENGTH_PICTURES(kinds), why, { skill: 'rhythm', remake: () => findLength(kinds) });
}

const sheet2 = unit('s2', 'Note lengths', '#6b4136', [
  lesson('s2-l1', 'Whole, half, quarter', 'half', 'A note’s shape tells you how long it lasts.', () => [
    info('Height is pitch, shape is length', 'Where a note sits tells you which key. How it’s drawn tells you how long to hold it. We measure that in beats, the steady pulse you tap your foot to.', { rhythm: 'w h h q q q q' }),
    info('Three shapes', 'A whole note is hollow with no stem: 4 beats. A half note is hollow with a stem: 2 beats. A quarter note is solid with a stem: 1 beat.', { rhythm: 'w h q', ...bare }),
    findLength(['w', 'h', 'q']),
    addUp(['w', 'h', 'q']),
    info('Parts of a note', 'The round part is the head. The line is the stem. Solid heads are shorter than hollow ones.', { rhythm: 'h q', ...bare }),
    quiz('What is the straight line attached to a note’s head?', 'The stem', ['The flag', 'The ledger line'], 'The round part is the head, and the line is the stem.', { rhythm: 'q', ...bare }),
    spot('Tap the half note.', null, 2, 'A half note is hollow, with a stem.', { rhythm: 'q w h q', ...bare }),
    addUp(['q q', 'h q', 'h h', 'q q h']),
    info('Stems go up or down', 'Below the middle line, stems usually point up. From the middle line and higher, they usually point down. It keeps the page tidy. The sound doesn’t change.', { score: 'F4 G4 C5 D5', ...bare }),
    quiz('One stem points up and another points down. How does that change the sound?', 'It doesn’t', ['Up is louder', 'Down is shorter'], 'Stem direction only keeps the page tidy.', { score: 'G4 D5', ...bare }),
    clap('Tap each note, and wait out the long ones.', 'h q q w', 76),
    spot('Tap the note that lasts longest.', null, 1, 'A whole note has no stem, and lasts 4 beats.', { rhythm: 'h w q h', ...bare }),
    clap('Four beats in each bar.', 'q q h h q q w', 80),
  ]),
  lesson('s2-l2', 'Flags and beams', '♫', 'Eighths, sixteenths, and how they join up.', () => [
    info('Eighth notes', 'Add a flag to the stem and the note is half as long. An eighth note lasts half a beat. When eighths sit side by side, a beam joins them instead.', { rhythm: 'e _:e e e', ...bare }),
    findLength(['h', 'q', 'e']),
    info('Sixteenth notes', 'Two flags, or two beams, halve it again. A sixteenth note lasts a quarter of a beat, so four fit in one beat.', { rhythm: 's s s s q s s s s q', bpm: 63 }),
    findLength(['q', 'e', 's']),
    quiz('What is the bar that joins these notes called?', 'A beam', ['A flag', 'A tie'], 'A beam joins short notes. It means the same as flags, but is easier to read.', { rhythm: 'e e', ...bare }),
    quiz('How many eighth notes last as long as one quarter note?', 'Two', ['Three', 'Four'], 'Each is half a beat, and a quarter note is one beat.'),
    quiz('How many sixteenth notes last as long as one quarter note?', 'Four', ['Two', 'Eight'], 'Each is a quarter of a beat.'),
    addUp(['e e', 'q e e', 'e e e e', 'h e e', 's s s s']),
    clap('Count “1 and 2 and”.', 'q e e q q e e e e h', 72),
    spot('Tap a sixteenth note.', null, [3, 4, 5, 6], 'Sixteenth notes have two beams.', { rhythm: 'q e e s s s s', ...bare }),
    info('Keep halving', 'It goes on like this. Three flags make a thirty-second note, with eight to a beat. You won’t meet many.', { rhythm: 'q e _:e s _:e. t', ...bare }),
    quiz('What does each extra flag do to a note?', 'Halves its length', ['Doubles its length', 'Makes it louder'], 'One flag is ½ beat, two flags ¼, and three flags ⅛.', { rhythm: 'q e _:e s', ...bare }),
    info('Two sets of names', 'In Britain these have other names. Whole: semibreve. Half: minim. Quarter: crotchet. Eighth: quaver. Sixteenth: semiquaver.', { rhythm: 'w h q e s', ...bare }),
    term([['Minim', 'half note'], ['Crotchet', 'quarter note'], ['Quaver', 'eighth note'], ['Semibreve', 'whole note']]),
  ]),
  lesson('s2-l3', 'Rests', 'rest', 'Every note length has a matching silence.', () => [
    info('Rests are silences', 'Each note length has a rest that lasts just as long. Keep counting through it. A quarter rest is this squiggle, and it lasts 1 beat.', { score: 'G4 G4 r G4' }),
    info('Half and whole rests', 'These are little blocks. A half rest sits on the middle line, like a hat: 2 beats. A whole rest hangs under the line above: 4 beats.', { score: 'r:h _ r:w', ...bare }),
    which('Which one is a half rest?', 'Half rest', { 'Half rest': loneRest('h'), 'Whole rest': loneRest('w'), 'Quarter rest': loneRest('q') }, 'A half rest sits on top of the middle line. A whole rest hangs down from the line above.'),
    which('Which one is a quarter rest?', 'Quarter rest', { 'Eighth rest': loneRest('e'), 'Whole rest': loneRest('w'), 'Quarter rest': loneRest('q') }, 'The tall squiggle is the quarter rest.'),
    clap('Stay silent on the rests.', 'q r:q q q h r:h', 76),
    info('Short rests', 'An eighth rest has one hook, like one flag. A sixteenth rest has two.', { score: 'r:e _ r:s', ...bare }),
    which('Which one is an eighth rest?', 'Eighth rest', { 'Eighth rest': loneRest('e'), 'Sixteenth rest': loneRest('s'), 'Quarter rest': loneRest('q') }, 'One hook for an eighth, two for a sixteenth.'),
    quiz('How long is this rest?', '2 beats', ['1 beat', '4 beats'], 'It sits on the line, so it’s a half rest: 2 beats.', { score: 'r:h', ...bare, fixed: ['1 beat', '2 beats', '4 beats'] }),
    quiz('How long is this rest?', '½ beat', ['1 beat', '2 beats'], 'One hook makes it an eighth rest: half a beat.', { score: 'r:e', ...bare, fixed: ['½ beat', '1 beat', '2 beats'] }),
    info('The whole-bar rest', 'A whole rest has a second job. Alone in a bar, it means the whole bar is silent, even if the bar isn’t four beats long.', { score: 'E4:h E4 | r:w | E4:w' }),
    quiz('A whole rest is alone in a bar of three beats. How long do you wait?', 'The whole bar', ['Four beats', 'Two beats'], 'On its own, a whole rest fills whatever bar it’s in.'),
    clap('Short rests on the beat.', 'r:e e q r:e e q q q h', 69),
    tune('Find the notes between the rests.', 'E4 r:q G4:q r:q | C5:h r:h'),
  ]),
  lesson('s2-l4', 'Dots and ties', '♩.', 'Two ways to make a note last longer.', () => [
    info('A dot adds half', 'A dot after a note makes it half as long again. A half note is 2 beats, so a dotted half is 2 + 1 = 3.', { rhythm: 'h h.', ...bare }),
    addUp(['h.', 'h. q', 'h']),
    info('The dotted quarter', 'A quarter note is 1 beat, so a dotted quarter is 1½. An eighth note often follows, to make it up to 2.', { rhythm: 'q. e q. e', ...bare }),
    addUp(['q.', 'q. e', 'q. e q', 'h. q']),
    clap('Long, short, long, short.', 'q. e q. e h. q', 72),
    info('A tie joins two notes', 'This curve joins two notes of the same pitch. Play once, and hold for both lengths added together. Ties can reach across a bar line, where a dot can’t.', { score: 'G4:h E4:q G4!~ | G4:h E4' }),
    quiz('A half note is tied to a quarter note. How many times do you play it?', 'Once', ['Twice', 'Three times'], 'A tie makes one long note. You play it once and keep holding.', { rhythm: 'h!~ q', ...bare }),
    addUp(['h!~ q', 'q!~ q', 'h!~ h', 'w!~ q']),
    clap('Don’t tap the second note of a tie.', 'q q h!~ h q q', 80),
    tune('Hold the tied notes. Press them only once.', 'C4 E4 G4:h!~ | G4:h E4 | C4:w'),
    info('Two dots', 'A second dot adds half of the first dot. So a double-dotted half note is 2 + 1 + ½ = 3½ beats.', { rhythm: 'h.. e', bpm: 80 }),
    addUp(['h..', 'h.. e', 'h.']),
    quiz('What does one dot after a note do?', 'Makes it half as long again', ['Makes it twice as long', 'Makes it short and crisp'], 'It adds half of the note’s own length.', { rhythm: 'h.', ...bare }),
  ]),
]);

/* ---------- Unit 3: time signatures ---------- */

// Which time signature does this bar fit?
function whichTime() {
  const [rhythm, answer] = pick([['q q', '2/4'], ['h', '2/4'], ['q e e', '2/4'], ['q q q', '3/4'], ['h q', '3/4'], ['h.', '3/4'], ['q h', '3/4'], ['q q h', '4/4'], ['h h', '4/4'], ['h. q', '4/4'], ['q e e h', '4/4']]);
  const total = readMusic({ rhythm }).length;
  return { type: 'choice', skill: 'time-signatures', prompt: 'This is one full bar. Which time signature fits?', rhythm, bare: true, options: ['2/4', '3/4', '4/4'], answer, fixed: true, remake: whichTime,
    why: `It adds up to ${total} quarter-note beats, so it’s ${answer}.` };
}
// What's missing from this bar?
function fillBar() {
  const [rhythm, time, kind] = pick([['h q', '4/4', 'q'], ['q q', '4/4', 'h'], ['h', '4/4', 'h'], ['q q', '3/4', 'q'], ['h', '3/4', 'q'], ['q', '3/4', 'h'], ['q', '2/4', 'q']]);
  return which('This bar isn’t full yet. Which note would finish it?', LENGTH_NAMES[kind], LENGTH_PICTURES(['q', 'h', 'w']),
    `The bar needs ${time[0]} beats and has ${readMusic({ rhythm }).length}. So it needs ${{ q: 'a quarter note, 1 beat', h: 'a half note, 2 beats' }[kind]}.`,
    { rhythm, time, loose: true, skill: 'time-signatures', remake: fillBar });
}
const signature = time => ({ rhythm: '_:q', time, loose: true });

const sheet3 = unit('s3', 'Time signatures', '#67443f', [
  lesson('s3-l1', 'Two numbers', '4/4', 'How many beats, and what kind.', () => [
    info('The time signature', 'Two numbers sit at the start of a piece. The top one says how many beats are in each bar. The bottom one says which note counts as one beat: 4 means a quarter note.', { rhythm: 'q q q q h h', time: '4/4' }),
    quiz('In 3/4, how many beats are in each bar?', '3', ['4', '7'], 'The top number counts the beats: 3.', { ...signature('3/4'), fixed: ['3', '4', '7'] }),
    quiz('What does a 4 on the bottom mean?', 'A quarter note gets one beat', ['There are four beats in a bar', 'Play four times'], 'The bottom number is the kind of note: 4 for a quarter note.', signature('3/4')),
    info('Two, three and four', '2/4 feels like a march: ONE two. 3/4 is a waltz: ONE two three. 4/4 is the most common of all: ONE two Three four. Beat one is always the strongest.', { rhythm: 'q q q h q h.', time: '3/4', bpm: 120 }),
    whichTime(),
    fillBar(),
    quiz('Which time signature would you expect for a waltz?', '3/4', ['2/4', '4/4'], 'A waltz counts in threes: ONE two three.', { fixed: ['2/4', '3/4', '4/4'] }),
    clap('Count in three.', 'q q q h q q q q h.', 100, { time: '3/4' }),
    quiz('Which beat of the bar is the strongest?', 'The first', ['The second', 'The last'], 'Beat one gets a gentle lean. It’s called the downbeat.'),
    clap('A quick march in two.', 'q q h q e e h', 88, { time: '2/4' }),
    whichTime(),
    fillBar(),
    freshTune({ pool: FIRST_FIVE, rhythms: ['q q q', 'h q'], last: 'h.', bars: 3, time: '3/4', prompt: 'A new tune in 3/4. Read it and play.' }),
  ]),
  lesson('s3-l2', 'Common and cut time', 'C', 'Two letters that stand in for numbers, and half-note beats.', () => [
    info('Common time', 'This C means exactly the same as 4/4. It’s called common time.', { rhythm: 'q q q q h h', time: 'C' }),
    quiz('What is another way to write this time signature?', '4/4', ['3/4', '2/2'], 'C stands for common time, which is 4/4.', signature('C')),
    info('When the bottom number is 2', 'A 2 on the bottom means the half note gets the beat. So 2/2 has two half-note beats in a bar. It holds as much as 4/4, but you feel two beats, not four.', { rhythm: 'h h q q h', time: '2/2', bpm: 60 }),
    info('Cut time', 'A C with a line through it is cut time. It means 2/2. Marches and fast pieces often use it.', { rhythm: 'h h q q h', time: 'cut', bpm: 72 }),
    which('Which one means 2/2?', 'Cut time', { 'Common time': signature('C'), 'Cut time': signature('cut'), '2/4': signature('2/4') }, 'The line cuts the C in half: 2/2 instead of 4/4.'),
    quiz('In 2/2, which note gets one beat?', 'A half note', ['A quarter note', 'A whole note'], 'The 2 on the bottom stands for a half note.', signature('2/2')),
    clap('In cut time, each tick is a half note.', 'h h q q h q q q q w', 63, { time: 'cut' }),
    quiz('How many quarter notes fit in one bar of cut time?', '4', ['2', '3'], 'Two half notes hold as much as four quarter notes.', { ...signature('cut'), fixed: ['2', '3', '4'] }),
    quiz('In 3/2, what is in each bar?', 'Three half-note beats', ['Three quarter-note beats', 'Two thirds of a beat'], 'Top: three beats. Bottom: 2 stands for half notes.', signature('3/2')),
    inTime('Play along in cut time.', 'C4:h E4 | G4:q F4 E4 D4 | C4:w', 54, { time: 'cut' }),
    quiz('How does cut time feel next to 4/4?', 'Two beats in a bar, not four', ['Half as loud', 'Twice as many notes'], 'The notes look the same, but your foot taps only twice in each bar.'),
  ]),
  lesson('s3-l3', 'Six-eight and friends', '6/8', 'When each beat splits into three.', () => [
    info('An 8 on the bottom', 'An 8 means eighth notes do the counting. 6/8 has six eighth notes in a bar. You feel them in two groups of three: ONE two three FOUR five six.', { rhythm: 'e e e e e e q. q.', time: '6/8', bpm: 56 }),
    quiz('How many eighth notes fill a bar of 6/8?', '6', ['8', '3'], 'The top number is 6 and the 8 means eighth notes.', { ...signature('6/8'), fixed: ['3', '6', '8'] }),
    quiz('In 6/8, which note lasts for one of the two big beats?', 'A dotted quarter', ['A quarter', 'A half'], 'Three eighth notes last 1½ quarter beats: a dotted quarter.', { rhythm: 'e e e q.', time: '6/8' }),
    clap('The tick is the big beat, three eighths long.', 'e e e q. q. q.', 54, { time: '6/8' }),
    info('Simple or compound?', 'If each beat splits into two, the time is simple: 2/4, 3/4, 4/4. If each beat splits into three, it’s compound: 6/8, 9/8, 12/8.', { rhythm: 'e e e e e e e e e', time: '9/8', bpm: 60 }),
    quiz('How many big beats are in a bar of 9/8?', 'Three', ['Two', 'Nine'], 'Nine eighth notes in groups of three make three big beats.', { rhythm: 'e e e e e e e e e', time: '9/8' }),
    quiz('How many big beats are in a bar of 12/8?', 'Four', ['Three', 'Twelve'], 'Twelve eighth notes in groups of three make four big beats.', { rhythm: 'e e e e e e e e e e e e', time: '12/8' }),
    quiz('Which of these is a compound time?', '6/8', ['2/4', '3/4'], 'In 6/8 each big beat splits into three.'),
    quiz('3/4 and 6/8 both hold six eighth notes. What’s different?', 'How they’re grouped', ['How loud they are', 'How many notes fit'], '3/4 is three groups of two. 6/8 is two groups of three.'),
    which('Which bar is grouped the way 6/8 should be?', 'Two groups of three', { 'Two groups of three': { rhythm: 'e e e e e e', time: '6/8', beams: [1.5] }, 'Three groups of two': { rhythm: 'e e e e e e', time: '6/8', beams: [1] } }, 'Beams show the beat. In 6/8 they join three at a time.'),
    clap('Long-short, long-short.', 'q e q e e e e q.', 54, { time: '6/8' }),
    tune('A lilting tune.', 'G4:q E4:e G4:q E4:e | F4:e E4 D4 C4:q.', { time: '6/8' }),
  ]),
  lesson('s3-l4', 'Pickups and odd bars', '5/4', 'Tunes that start early, triplets, and lopsided time.', () => [
    info('The pickup', 'Some tunes start just before beat one. Those notes are a pickup, or anacrusis. The first bar line comes after them. The last bar is often shorter, to make up for it.', { score: 'G4 | C5:h C5:q D5 | E5:h C5:q', pickup: 1 }),
    quiz('What are notes before the first full bar called?', 'A pickup', ['A coda', 'A rest'], 'A pickup, also called an anacrusis or upbeat, leads into beat one.', { score: 'G4 | C5:h G4', pickup: 1 }),
    tune('One pickup note, then the first full bar.', 'G4 | C5:h C5:q D5 | E5:h C5:q', { pickup: 1 }),
    info('Triplets', 'A small 3 means three notes share the time of two. Three eighth notes in a triplet fill one beat.', { rhythm: 'et et et q et et et q', bpm: 69 }),
    quiz('Together, how long do these three notes last?', '1 beat', ['1½ beats', '3 beats'], 'The 3 squeezes them into the time of two eighths: one beat.', { rhythm: 'et et et', ...bare, fixed: ['1 beat', '1½ beats', '3 beats'] }),
    clap('Say “trip-o-let” on the threes.', 'q et et et q q e e et et et h', 66),
    info('Five in a bar', 'Beats don’t have to come in twos, threes or fours. 5/4 usually feels like 3 + 2. The jazz tune “Take Five” is in 5/4.', { rhythm: 'q q q h h. h', time: '5/4', bpm: 120 }),
    clap('Count to five.', 'q q q h h. h', 104, { time: '5/4' }),
    info('Seven eighths', '7/8 has uneven beats. The beams show you how to group it. Here it’s 2 + 2 + 3: one two, one two, one two three.', { rhythm: 'e e e e e e e', time: '7/8', beams: [1, 1, 1.5], bpm: 200 }),
    quiz('How do you find the grouping in an odd time such as 7/8?', 'Look at the beams', ['Look at the clef', 'Add the two numbers'], 'Composers beam the notes in the groups they want you to feel.', { rhythm: 'e e e e e e e', time: '7/8', beams: [1, 1, 1.5] }),
    which('Which one shows 3 + 2 + 2?', '3 + 2 + 2', { '3 + 2 + 2': { rhythm: 'e e e e e e e', time: '7/8', beams: [1.5, 1, 1] }, '2 + 2 + 3': { rhythm: 'e e e e e e e', time: '7/8', beams: [1, 1, 1.5] } }, 'Count the notes under each beam.'),
    quiz('A new time signature appears halfway through a piece. What do you do?', 'Count the new way from there', ['Go back to the start', 'Ignore it'], 'The time can change at any bar line. Use the new one until the next change.'),
  ]),
]);

/* ---------- Unit 4: reading quickly ---------- */

// How far does the second note move?
function moveKind() {
  const at = pick([0, 1, 2, 3, 4]), by = pick([0, 1, 2, 4]), up = pick([true, false]);
  const pool = ['E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F5'];
  const a = pool[at], b = pool[at + by];
  const answer = { 0: 'A repeat', 1: 'A step', 2: 'A skip', 4: 'A leap' }[by];
  return quiz('From the first note to the second, is it a repeat, step, skip or leap?', answer, [], { 0: 'Both notes are in the same place.', 1: 'It goes from a line to the next space, or a space to the next line.', 2: 'It goes line to next line, or space to next space.', 4: 'It jumps over more than one letter.' }[by],
    { score: up ? `${a} ${b}` : `${b} ${a}`, ...bare, fixed: ['A repeat', 'A step', 'A skip', 'A leap'], skill: 'steps-skips', remake: moveKind });
}

const sheet4 = unit('s4', 'Reading quickly', '#584552', [
  lesson('s4-l1', 'Landmarks', 'G F', 'A few notes you know on sight, so you never count from the bottom.', () => [
    info('Don’t count from the bottom', 'Good readers know a few notes by sight, then look at how far away the others are. Start with these three: treble G, middle C and bass F.', { score: 'G4 C4 _', left: '_ _ F3', ...bare, letters: true }),
    readNote(['G4', 'C4']),
    findNote(['G4', 'C4', 'A4', 'F4']),
    info('Treble landmarks', 'Add two more Cs and Gs: C in the third space, and G sitting on top of the staff.', { score: 'C4 G4 C5 G5', letters: true, ...bare }),
    readNote(['C4', 'G4', 'C5', 'G5']),
    readNote(['C5', 'B4', 'D5', 'G5', 'F5']),
    info('Bass landmarks', 'The bass staff is a mirror. F is on the fourth line, C is in the second space, and low F hangs just under the staff.', { score: 'C4 F3 C3 F2', clef: 'bass', letters: true, ...bare }),
    readNote(['C4', 'F3', 'C3', 'F2'], 'bass'),
    findNote(['F3', 'G3', 'E3', 'C3', 'D3'], 'bass'),
    quiz('You see a note one space above treble G’s line. What is it?', 'A', ['F', 'B'], 'One place up from G is the next letter, A.', { note: 'A4' }),
    spot('Tap the landmark C in the third space.', 'A4 G4 C5 E5 B4', 2, 'Count spaces from the bottom: F, A, C.', bare),
    freshTune({ pool: ['F4', 'G4', 'A4', 'B4', 'C5', 'D5'], home: 'G4', last: 'w', prompt: 'Start from a landmark, then read on.' }),
  ]),
  lesson('s4-l2', 'Steps, skips and leaps', '⋰', 'Read the distance between notes, not every name.', () => [
    info('Read the shape', 'Once you know the first note, read the gaps. Line to next space is a step. Line to next line is a skip. Anything wider is a leap.', { score: 'E4 F4 _ E4 G4 _ E4 B4', ...bare }),
    moveKind(),
    moveKind(),
    freshTune({ pool: FIRST_FIVE, prompt: 'Find the first note, then follow the steps and skips.' }),
    info('Spot patterns', 'Music is full of patterns. This bar climbs by steps, then the next bar does the same from one note higher. That’s called a sequence.', { score: 'C4 D4 E4 C4 | D4 E4 F4 D4 | E4 F4 G4 E4 | C4:w' }),
    tune('See the pattern, then play it.', 'C4 D4 E4 C4 | D4 E4 F4 D4 | E4 F4 G4 E4 | C4:w'),
    quiz('A pattern repeats, starting one note higher each time. What is that called?', 'A sequence', ['A clef', 'A rest'], 'A sequence is a pattern repeated from higher or lower notes.', { score: 'C4 D4 E4 C4 | D4 E4 F4 D4' }),
    which('Which one moves only by step?', 'Steps', { Steps: { score: 'E4 F4 G4 A4', ...bare }, Skips: { score: 'E4 G4 B4 D5', ...bare }, 'A leap': { score: 'E4 F4 C5 B4', ...bare } }, 'Steps go line, space, line, space, without missing one.'),
    freshTune({ pool: ['C3', 'D3', 'E3', 'F3', 'G3'], clef: 'bass', prompt: 'Now in the bass clef. Find the first note, then follow the shape.' }),
    moveKind(),
    quiz('What should your eyes do while you play?', 'Look ahead to the next notes', ['Watch your hands', 'Stay on the note you’re playing'], 'Reading a little ahead gives your fingers time to get ready.'),
    freshTune({ pool: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'], bars: 3 }),
  ]),
  lesson('s4-l3', 'Ledger lines', '—', 'Notes that float above or below the staff.', () => [
    info('When the staff runs out', 'Ledger lines are short extra lines for very high or low notes. They carry on the same pattern: line, space, line, space.', { score: 'F5 G5 A5 B5 C6', letters: true, ...bare }),
    quiz('Which note is on the first ledger line above the treble staff?', 'A', ['G', 'C'], 'F is the top line, G sits above it, and A gets the first ledger line.', { note: 'A5' }),
    readNote(['G5', 'A5', 'B5', 'C6']),
    findNote(['G5', 'A5', 'C6']),
    info('Below the treble staff', 'Going down from E: D, middle C on its line, B under it, then A on the second ledger line.', { score: 'E4 D4 C4 B3 A3 G3', letters: true, ...bare }),
    readNote(['D4', 'C4', 'B3', 'A3', 'G3']),
    findNote(['B3', 'A3', 'G3']),
    info('Around the bass staff', 'Above the bass staff: B, middle C on its line, D, then E on the second line. Below it: F, then E on the first line, D, and C on the second.', { score: 'B3 C4 D4 E4 _ F2 E2 D2 C2', clef: 'bass', letters: true, ...bare }),
    readNote(['B3', 'C4', 'D4', 'E4'], 'bass'),
    readNote(['F2', 'E2', 'D2', 'C2'], 'bass'),
    quiz('This note and which other one are the same piano key?', 'Middle C in the treble clef', ['Treble G', 'The C below middle C'], 'One ledger line above the bass staff is middle C.', { note: 'C4', clef: 'bass' }),
    findNote(['E2', 'C2', 'F2'], 'bass'),
  ]),
  lesson('s4-l4', 'Octave signs and other clefs', '8va', 'Signs that move notes, numbers for octaves, and a clef in the middle.', () => [
    info('8va: play higher', 'Too many ledger lines are hard to read. So 8va, with a dotted line, means play one octave higher than written. At the end of the line, go back to normal. You may also see loco, “in place”, which means the same.', { score: 'C5 D5 E5 C5 | C5!8va D5 E5 C5!loco' }),
    quiz('What does 8va above the notes mean?', 'Play an octave higher', ['Play eight times', 'Play eighth notes'], 'It’s short for “ottava”, Italian for eighth: an octave is eight letters.', { score: 'C5!8va D5 E5 G5!loco' }),
    tune('Play the notes under 8va one octave higher.', 'C4 E4 G4 E4 | C4!8va E4 G4 E4!loco', { warmup: true }),
    info('8vb: play lower', 'Below the notes, 8vb means play one octave lower. You may also see 8va written below. It means the same there.', { score: 'C3!8vb D3 E3 C3!loco', clef: 'bass' }),
    tune('Read the sign, then play.', 'G4!8va F4 E4 D4!loco | C4:w'),
    quiz('After 8va, what does “loco” mean?', 'Play as written again', ['Play wildly', 'Play louder'], 'Loco means “in place”: back to the written octave.'),
    info('Octaves have numbers', 'Musicians number the Cs on the piano. Middle C is C4. The next C up is C5. Each number covers C up to B.', { score: 'C4 C5 C6', keys: [C4, 84], labels: [60, 72, 84], ...bare }),
    quiz('Middle C is C4. Which C is one octave higher?', 'C5', ['C3', 'C8'], 'Going up an octave adds one.', { fixed: ['C3', 'C5', 'C8'] }),
    info('Both hands in one clef', 'If the left hand plays high, its staff can switch to treble clef. If the right hand goes low, it can switch to bass. Always check the clef before you start.', { score: 'G5 E5 G5 E5', left: 'C4 E4 C4 E4', leftClef: 'treble', ...bare }),
    quiz('A treble clef appears in the left hand’s staff. How do you read it?', 'As treble clef, until it changes', ['As bass clef', 'With the right hand only'], 'A clef belongs to the notes after it, whichever hand plays them.', { score: 'E5:w', left: 'C4:w', leftClef: 'treble' }),
    info('The C clef', 'Pianists rarely need it, but this clef points at middle C. Here it’s on the middle line, which makes it the alto clef. Violas use it.', { score: 'C4 D4 E4 C4', clef: 'alto', letters: true, ...bare }),
    quiz('Which instrument usually reads the alto clef?', 'Viola', ['Piano', 'Flute'], 'The alto clef suits the viola’s middle range.', { note: 'C4', clef: 'alto' }),
  ]),
]);

/* ---------- Unit 5: sharps, flats and naturals ---------- */

const SIGN_PICTURES = { Sharp: { note: 'F#4' }, Flat: { note: 'Bb4' }, Natural: { score: 'F4', key: 'G', ...bare } };

const sheet5 = unit('s5', 'Sharps, flats and naturals', '#3f4a5e', [
  lesson('s5-l1', 'Three signs', '♯♭', 'Up a little, down a little, or back to plain.', () => [
    info('Accidentals', 'A sharp raises a note to the very next key on the right. A flat lowers it to the very next key on the left. A natural cancels them. They’re written just before the note.', { score: 'F4 F#4 _ B4 Bb4 _ G#4 G4', ...bare, letters: true }),
    which('Which note has a flat?', 'Flat', { Sharp: { note: 'G#4' }, Flat: { note: 'Ab4' } }, 'A flat looks like a pointed letter b. A sharp looks like a tilted hash sign.'),
    quiz('Which way does a sharp move a note?', 'One key to the right', ['One key to the left', 'Up to the next letter'], 'A sharp raises the note by a half step, the smallest move on the piano.', { note: 'F#4' }),
    readNote(['F#4', 'C#5', 'G#4']),
    findNote(['F#4', 'C#5', 'G#4']),
    readNote(['Bb4', 'Eb5', 'Ab4']),
    findNote(['Bb4', 'Eb4', 'Ab4']),
    info('Say it one way, write it another', 'You say “F sharp”, but on the staff the sign comes first, so you see it in time. It lines up with the head of its note.', { score: 'F#4 C#5 Bb4 Eb5', letters: true, ...bare }),
    quiz('Where is a sharp or flat written?', 'Just before the note', ['Just after the note', 'Above the note'], 'You need to see it before you play.', { note: 'C#5' }),
    spot('Tap the note with a flat.', 'G#4 C5 Bb4 F#4', 2, 'The flat sign looks like a pointed b.', bare),
    findNote(['F#3', 'C#3', 'Bb2', 'Eb3'], 'bass'),
    tune('Watch for each sign.', 'F4 F#4 G4 A4 | Bb4 A4 G4:h', { flats: undefined }),
  ]),
  lesson('s5-l2', 'How long a sign lasts', '|♯|', 'A sign works until the next bar line.', () => [
    info('It lasts all bar', 'An accidental works for the rest of its bar, on that line or space. The next bar line cancels it. In bar 1 here, both Fs are sharp. In bar 2, F is plain.', { score: 'F#4 G4 F#4 G4 | F4:h G4' }),
    spot('Only one sharp is written, but two notes are F sharp. Tap the second F sharp.', 'F#4 G4 A4 F#4 | F4:h E4', 3, 'The sharp lasts all through bar 1, so the last note of that bar is sharp too.'),
    tune('The sign carries on through the bar.', 'F#4 G4 F#4 E4 | F4:h E4', { warmup: true }),
    quiz('What cancels an accidental without any new sign?', 'The next bar line', ['The next note', 'The end of the piece'], 'Each bar starts fresh.'),
    info('The natural', 'To cancel a sharp or flat earlier, write a natural. It means: play the plain white key.', { score: 'F#4 G4 F4 G4 | Bb4 A4 B4 A4' }),
    which('Which note has a natural sign?', 'Natural', SIGN_PICTURES, 'A natural looks like a small square with two tails.'),
    tune('Sharp, then natural.', 'F#4 F4 E4 D4 | C4:w'),
    quiz('F is sharp at the start of this bar. What is the last note?', 'F natural', ['F sharp', 'F flat'], 'The natural sign in front of it cancels the sharp.', { score: 'F#4:h F4' }),
    info('It only touches its own height', 'An accidental counts only for that exact line or space. An F in another octave needs its own sign. Printers often add a reminder.', { score: 'F#4:h F#5' }),
    tune('Keep it in mind all bar.', 'Bb4 A4 Bb4 C5 | B4:h C5', { flats: true }),
    quiz('What is a sharp, flat or natural written beside a note called?', 'An accidental', ['An articulation', 'An ornament'], 'Accidentals are signs written just for that bar.'),
    info('Friendly reminders', 'After a bar line the sign is gone, but a composer may still print a natural to be safe. It’s called a courtesy accidental, and it may be in brackets.'),
    quiz('What is a courtesy accidental?', 'A reminder you could do without', ['A sign to play politely', 'A wrong note'], 'It repeats what you should already know, just to be safe.'),
  ]),
  lesson('s5-l3', 'Steps and spellings', 'F♯=G♭', 'Half steps, whole steps, and keys with two names.', () => [
    info('Half step, whole step', 'A half step is the distance to the very next key, black or white. Two half steps make a whole step. They’re also called semitones and tones.', { score: 'C4 C#4 _ C4 D4', ...bare }),
    quiz('From one key to the very next key, black or white, is…', 'A half step', ['A whole step', 'An octave'], 'A half step is the smallest distance on a piano.', { fixed: ['A half step', 'A whole step', 'An octave'] }),
    quiz('How far apart are these notes?', 'A whole step', ['A half step'], 'There’s one key between G and A, so it’s two half steps: a whole step.', { score: 'G4 A4', ...bare, fixed: ['A half step', 'A whole step'] }),
    quiz('How far apart are these notes?', 'A half step', ['A whole step'], 'No black key sits between E and F. They’re neighbors.', { score: 'E4 F4', ...bare, fixed: ['A half step', 'A whole step'] }),
    info('Two names for one key', 'The black key between F and G is F sharp. It’s also G flat. Notes that look different but share a key are called enharmonic.', { score: 'F#4 Gb4', ...bare, letters: true }),
    which('Which note is the same key as C sharp?', 'D flat', { 'D flat': { note: 'Db5' }, 'B flat': { note: 'Bb4' }, 'E flat': { note: 'Eb5' } }, 'One key right of C is also one key left of D.'),
    quiz('G sharp is the same key as…', 'A flat', ['G flat', 'B flat'], 'One key right of G is one key left of A.', { note: 'G#4' }),
    info('White keys can be sharp too', 'E sharp is one key right of E. No black key is there, so it’s the F key. In the same way, C flat is the B key.', { score: 'E#4 F4 _ Cb5 B4', ...bare, letters: true }),
    quiz('Which piano key is E sharp?', 'The F key', ['The E key', 'A black key'], 'There’s no black key between E and F, so one step right of E is F.', { note: 'E#4' }),
    info('The chromatic scale', 'Play every key, black and white, and you get the chromatic scale. It usually uses sharps going up and flats coming down.', { score: 'C4:e C#4 D4 D#4 E4 F4 F#4 G4 | G4 Gb4 F4 E4 Eb4 D4 Db4 C4' }),
    tune('Up by half steps.', 'C4 C#4 D4 D#4 | E4 F4 F#4 G4', { warmup: true }),
    tune('Down by half steps.', 'G4 Gb4 F4 E4 | Eb4 D4 Db4 C4', { flats: true }),
  ]),
  lesson('s5-l4', 'Double sharps and flats', 'x', 'Rare signs that move a note by two keys.', () => [
    info('Double sharp', 'This small x raises a note by two half steps. F double sharp is two keys right of F, so it sounds the same as G.', { score: 'F4 F#4 F##4', ...bare }),
    quiz('Which piano key is F double sharp?', 'The G key', ['The F sharp key', 'The A key'], 'Two keys to the right of F is G.', { note: 'F##4' }),
    info('Double flat', 'Two flats side by side lower a note by two half steps. B double flat is two keys left of B, so it sounds the same as A.', { score: 'B4 Bb4 Bbb4', ...bare }),
    quiz('Which piano key is B double flat?', 'The A key', ['The B flat key', 'The G key'], 'Two keys to the left of B is A.', { note: 'Bbb4' }),
    which('Which note has a double sharp?', 'Double sharp', { 'Double sharp': { note: 'C##5' }, Sharp: { note: 'C#5' }, 'Double flat': { note: 'Dbb5' } }, 'A double sharp is a small x, not two hash signs.'),
    findNote(['F##4', 'C##4', 'Bbb4']),
    quiz('Why not just write G instead of F double sharp?', 'It keeps the letters in order', ['It sounds higher', 'It’s a mistake'], 'In some keys the scale already uses G. Each letter gets one turn, so F has to stretch.'),
    tune('A double sharp in real life: it leads up to G sharp.', 'G#4:h F##4:q G#4 | D#4:h G#4', { warmup: true }),
    spot('Tap the note that is the same key as D.', 'C#5 Bb4 C##5 B4', 2, 'C double sharp is two keys right of C, which is D.', bare),
    quiz('How many half steps does a double flat move a note?', 'Two, downward', ['One, downward', 'Two, upward'], 'Flats go down, and double means two.', { note: 'Bbb4' }),
    readNote(['F#4', 'C#5', 'Bb4', 'Eb5']),
  ]),
]);

/* ---------- Unit 6: key signatures ---------- */

/* Each major key, its relative minor, and how many sharps (+) or flats (-). */
const KEYS = [['C', 'A', 0], ['G', 'E', 1], ['D', 'B', 2], ['A', 'F#', 3], ['E', 'C#', 4], ['B', 'G#', 5], ['F#', 'D#', 6], ['C#', 'A#', 7],
  ['F', 'D', -1], ['Bb', 'G', -2], ['Eb', 'C', -3], ['Ab', 'F', -4], ['Db', 'Bb', -5], ['Gb', 'Eb', -6], ['Cb', 'Ab', -7]];
const keyPicture = key => ({ score: '_:w', key, ...bare });
const countSigns = n => `${Math.abs(n)} ${n > 0 ? 'sharp' : 'flat'}${Math.abs(n) === 1 ? '' : 's'}`;
const keysNamed = text => KEYS.filter(k => text.split(' ').includes(k[0]));

// See a key signature and name its major or minor key.
function nameKey(list, minor = false) {
  const [major, relative, n] = pick(list);
  const name = k => pretty(minor ? k[1] : k[0]) + (minor ? ' minor' : ' major');
  const answer = name([major, relative]);
  const near = KEYS.filter(k => k[2] !== n).sort((a, b) => Math.abs(a[2] - n) - Math.abs(b[2] - n));
  const others = shuffle([...list.filter(k => k[0] !== major), ...near.slice(0, 3)]).map(name).filter((x, i, all) => all.indexOf(x) === i && x !== answer).slice(0, 2);
  const last = n > 0 ? pretty(SHARP_ORDER[n - 1] + '#') : '';
  const how = n === 0 ? 'No sharps or flats is C major.' : n > 0 ? `The last sharp is ${last}. One half step up is ${pretty(major)}, so it’s ${pretty(major)} major.` :
    n === -1 ? 'One flat is F major. That’s the one to remember.' : `The flat before the last one is ${pretty(major)}, so it’s ${pretty(major)} major.`;
  return { type: 'choice', skill: 'key-signatures', prompt: `Which ${minor ? 'minor' : 'major'} key has this signature?`, ...keyPicture(major), options: [answer, ...others], answer, remake: () => nameKey(list, minor),
    why: how + (minor ? ` Go down three half steps for its relative minor: ${pretty(relative)} minor.` : '') };
}
// Given a key, pick its signature.
function findKey(list) {
  const [major, , n] = pick(list), name = pretty(major) + ' major';
  const others = shuffle(list.filter(k => k[0] !== major)).slice(0, 2);
  return which(`Which key signature is ${name}?`, name, Object.fromEntries([[major], ...others].map(([k]) => [pretty(k) + ' major', keyPicture(k)])),
    n ? `${name} has ${countSigns(n)}.` : 'C major has no sharps or flats.', { skill: 'key-signatures', remake: () => findKey(list) });
}

const sheet6 = unit('s6', 'Key signatures', '#37505a', [
  lesson('s6-l1', 'Signs at the start', '♯♯', 'One set of signs for the whole piece.', () => [
    info('The key signature', 'Sharps or flats beside the clef change that letter for the whole piece, in every octave. Here, every F is F sharp.', { score: 'F#4 G4 A4 F#5', key: 'G', ...bare }),
    quiz('This signature has a sharp on the F line. Which Fs does it change?', 'Every F, high or low', ['Only F on that line', 'Only the first F'], 'A key signature works in every octave. An accidental only works at its own height.', keyPicture('G')),
    tune('Remember the key signature.', 'E4 F#4 G4 F#4 | G4:h E4', { key: 'G', warmup: true }),
    spot('Look at the key signature. Tap the note that’s played sharp.', 'G4 A4 F#4 B4', 2, 'The sharp at the start is on F, so the F is sharp.', { key: 'G', ...bare }),
    info('A natural can cancel it', 'A natural beside a note cancels the key signature, just for that bar.', { score: 'F#4 G4 F4 E4 | F#4:h G4', key: 'G' }),
    tune('Watch for the natural.', 'G4 F#4 F4 E4 | D4 F#4 G4:h', { key: 'G' }),
    spot('Look at the key signature. Tap the note that’s played flat.', 'G4 F4 Bb4 C5', 2, 'The flat at the start is on B, so the B is flat.', { key: 'F', ...bare }),
    info('It names the home note', 'A key signature also hints at the key: the note that feels like home. No sharps or flats is C major, one sharp is G major, one flat is F major.', { score: 'F4 G4 A4 Bb4 | C5 Bb4 A4 G4 | F4:w', key: 'F' }),
    nameKey(keysNamed('C G F')),
    findKey(keysNamed('C G F')),
    quiz('A key signature comes right after which sign?', 'The clef', ['The time signature', 'The final bar line'], 'The order is clef, key signature, time signature.', { score: 'G4:w', key: 'D' }),
    tune('One flat: every B is B flat.', 'F4 A4 Bb4 A4 | G4 Bb4 A4:h', { key: 'F' }),
    quiz('A new key signature appears halfway through a piece. What changes?', 'The sharps or flats, from there on', ['The speed', 'The hand you use'], 'A change of key is called a modulation. Follow the new signature from that point.'),
  ]),
  lesson('s6-l2', 'Sharp keys', '♯', 'The order sharps come in, and a trick to name the key.', () => [
    info('Always the same order', 'Sharps are always added in this order: F C G D A E B. Remember: Fierce Cats Growl Deeply At Every Badger.', { score: '_:w', key: 'C#', ...bare }),
    quiz('A key signature has two sharps. Which are they?', 'F♯ and C♯', ['F♯ and G♯', 'C♯ and G♯'], 'The order is F, C, G, D, A, E, B. Two sharps are the first two.', keyPicture('D')),
    quiz('Which sharp comes after F♯, C♯ and G♯?', 'D♯', ['A♯', 'B♯'], 'F, C, G, D: Fierce Cats Growl Deeply.', keyPicture('A')),
    info('The sharp trick', 'Find the last sharp, on the right. Go up one half step. That’s the major key. Here the last sharp is C sharp, so the key is D major.', { score: 'D4 E4 F#4 G4 | A4:h D4', key: 'D' }),
    nameKey(keysNamed('G D')),
    nameKey(keysNamed('G D A')),
    quiz('The last sharp in a key signature is G♯. Which major key is it?', 'A major', ['G major', 'D major'], 'One half step up from G sharp is A.', keyPicture('A')),
    nameKey(keysNamed('A E B')),
    findKey(keysNamed('G D A E')),
    tune('D major: F and C are sharp.', 'D4 F#4 A4 D5 | C#5 B4 A4:h', { key: 'D' }),
    nameKey(keysNamed('G D A E B F# C#')),
    quiz('How many sharps does A major have?', 'Three', ['Two', 'Four'], 'A major has F sharp, C sharp and G sharp.', { fixed: ['Two', 'Three', 'Four'] }),
    tune('A major: F, C and G are sharp.', 'A4 G#4 F#4 E4 | C#4 E4 A4:h', { key: 'A' }),
  ]),
  lesson('s6-l3', 'Flat keys', '♭', 'The same order backwards, and an even easier trick.', () => [
    info('Flats go the other way', 'Flats are added in the opposite order: B E A D G C F. The first four spell BEAD.', { score: '_:w', key: 'Cb', ...bare }),
    quiz('A key signature has two flats. Which are they?', 'B♭ and E♭', ['B♭ and A♭', 'E♭ and A♭'], 'The order starts B, E, A, D.', keyPicture('Bb')),
    info('The flat trick', 'Find the flat before the last one. That’s the name of the key. Here it’s E flat, so this is E flat major.', { score: 'Eb4 F4 G4 Ab4 | Bb4:h Eb4', key: 'Eb' }),
    nameKey(keysNamed('Bb Eb')),
    quiz('With only one flat, there’s no flat before it. Which major key is it?', 'F major', ['B♭ major', 'C major'], 'One flat is F major. You just have to remember that one.', keyPicture('F')),
    nameKey(keysNamed('F Bb Eb Ab')),
    findKey(keysNamed('F Bb Eb Ab')),
    tune('B flat major: B and E are flat.', 'Bb3 D4 F4 D4 | Eb4 C4 Bb3:h', { key: 'Bb' }),
    quiz('Which flat comes after B♭, E♭ and A♭?', 'D♭', ['G♭', 'C♭'], 'The order is B, E, A, D, G, C, F.', keyPicture('Eb')),
    nameKey(keysNamed('Ab Db Gb Cb')),
    which('Which one is a flat key?', 'A♭ major', { 'A♭ major': keyPicture('Ab'), 'E major': keyPicture('E'), 'C major': keyPicture('C') }, 'Look for the pointed b shapes.'),
    tune('E flat major: B, E and A are flat.', 'Eb4 G4 Bb4 Ab4 | G4 F4 Eb4:h', { key: 'Eb' }),
  ]),
  lesson('s6-l4', 'Minor keys and the circle', '○', 'Two keys for each signature, and how they all connect.', () => [
    info('Every signature has two keys', 'Each key signature is shared by a major key and a minor key, called relatives. From the major, go down three half steps to find the minor. C major and A minor both have no sharps or flats.', { score: 'C5 B4 Bb4 A4', ...bare, letters: true }),
    quiz('Which minor key shares a signature with G major?', 'E minor', ['G minor', 'D minor'], 'Three half steps down from G: F sharp, F, E.', keyPicture('G')),
    nameKey(keysNamed('C G F'), true),
    nameKey(keysNamed('G D F Bb'), true),
    info('Major or minor?', 'To tell which, look at the last note, especially in the bass. It’s usually home. In minor, you may also see the seventh note raised by an accidental.', { score: 'A4 C5 B4 G#4 | A4:w', left: 'A3:h E3 | A2:w' }),
    quiz('No sharps or flats in the signature, and it ends on A. Which key is likely?', 'A minor', ['C major', 'A major'], 'The signature fits C major or A minor. Ending on A, with a G sharp on the way, points to A minor.', { score: 'C5 B4 A4 G#4 | A4:w' }),
    quiz('One flat in the signature, and it ends on F. Which key is likely?', 'F major', ['D minor', 'B♭ major'], 'One flat is F major or D minor, and home here is F.', { score: 'A4 Bb4 G4 E4 | F4:w', key: 'F' }),
    info('The circle of fifths', 'Start on C and count up five letters to G: one sharp. Up five more to D: two sharps. Each move of a fifth up adds a sharp. Each move of a fifth down adds a flat.', { score: 'C4:h G4 | D4 A4', letters: true }),
    quiz('C has no sharps, G has one, D has two. Which key comes next?', 'A major', ['E major', 'F major'], 'Count up five letters from D: D, E, F, G, A.'),
    quiz('Start on C and go down a fifth each time: F, then B flat. What does each new key add?', 'A flat', ['A sharp', 'A bar'], 'C has none, F has one flat, B flat has two.'),
    info('Same sound, two signatures', 'At the bottom of the circle, keys overlap. F sharp major has six sharps and G flat major has six flats, but they use the same piano keys.', { score: '_:w', key: 'Gb', ...bare }),
    nameKey(keysNamed('D A Bb Eb'), true),
    nameKey(KEYS),
    tune('E minor. Remember the sharp.', 'E4 F#4 G4 A4 | B4 D#5 E5:h', { key: 'G' }),
  ]),
]);
