/* units-11-to-17.js — intermediate and advanced playing.
   All the pieces are out of copyright: traditional, or by Petzold, Bach,
   Mozart, Beethoven and Joplin. Short excerpts, some a little simplified. */

/* ---------- Unit 11: new rhythms ---------- */

const unit11 = unit('u11', 'New rhythms', '#2f5a4e', [
  lesson('u11-l1', 'Eighth notes', '♫', 'Two notes in every beat.', () => [
    info('Eighth notes', 'An eighth note lasts half a beat, so two fit in one beat. Count “1 and 2 and”. Alone they have a flag. In a group, a beam joins them.', { rhythm: 'e e q e e q' }),
    clap('Count “1 and 2, 3 and 4”.', 'e e q e e q', 72),
    quiz('How many eighth notes fit in one beat?', 'Two', ['Three', 'Four'], 'Each one is half a beat, so two make a whole beat.'),
    clap('Eighths in the middle.', 'q e e e e q q q h', 76),
    tune('A running tune.', 'C4:e D4 E4 F4 G4:q G4 | F4:e E4 D4 E4 C4:h'),
    inTime('Now keep it running in time.', 'C4:e D4 E4 F4 G4:q G4 | F4:e E4 D4 E4 C4:h', 69),
    info('The eighth rest', 'This slanted sign with one hook is an eighth rest: half a beat of silence. Here the note comes after it, on the “and”.', { rhythm: 'r:e e q r:e e q' }),
    clap('Start off the beat.', 'r:e e q r:e e q q e e h', 76),
    tune('Frère Jacques, the middle part.', 'G4:e A4 G4 F4 E4:q C4 | G4:e A4 G4 F4 E4:q C4'),
    inTime('Frère Jacques in time.', 'G4:e A4 G4 F4 E4:q C4 | G4:e A4 G4 F4 E4:q C4', 72),
    inTime('Both hands now.', 'E4:e F4 G4 F4 E4:q C4 | G4:e F4 E4 D4 C4:h', 63, { left: 'C3:h G3 | G3 C3' }),
  ]),
  lesson('u11-l2', 'Dotted rhythms', '♩.', 'Long-short patterns that make tunes dance.', () => [
    info('The dotted quarter', 'A dot adds half as much again. A dotted quarter lasts one and a half beats, so an eighth note usually follows to fill the gap.', { rhythm: 'q. e q. e' }),
    clap('Long, short, long, short.', 'q. e q. e q q h', 72),
    quiz('How long is a dotted quarter note?', '1½ beats', ['1 beat', '2 beats'], 'One beat, plus half of one beat.', { rhythm: 'q. e h', fixed: ['1 beat', '1½ beats', '2 beats'] }),
    info('The real Ode to Joy', 'Now you can play the true rhythm at the end of the line.', { score: 'C4 C4 D4 E4 | E4:q. D4:e D4:h' }),
    inTime('Ode to Joy, as Beethoven wrote it.', 'E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | E4:q. D4:e D4:h', 96),
    tune('London Bridge.', 'G4:q. A4:e G4:q F4 | E4 F4 G4:h | D4:q E4 F4:h | E4:q F4 G4:h'),
    inTime('London Bridge in time.', 'G4:q. A4:e G4:q F4 | E4 F4 G4:h', 88),
    clap('Mixed up.', 'e e q. e q q. e e e q', 80),
    tune('London Bridge, the ending.', 'G4:q. A4:e G4:q F4 | E4 F4 G4:h | D4 G4 | E4:q C4:h.'),
    inTime('The ending, both hands.', 'G4:q. A4:e G4:q F4 | E4 F4 G4:h | D4 G4 | E4:q C4:h.', 80, { left: 'C3:w | C3 | G3 | C3' }),
  ]),
  lesson('u11-l3', 'Waltz time', '3/4', 'Three beats in a bar, and a low-high-high left hand.', () => song({
    title: 'Amazing Grace', text: 'This hymn is in 3/4: count 1 2 3. The first note comes before beat one. That’s called a pickup.',
    phrases: ['D4:q | G4:h B4:e G4 | B4:h A4:q | G4:h E4:q | D4:h', 'D4:q | G4:h B4:e G4 | B4:h A4:q | D5:h'],
    bpm: 84, options: { key: 'G', time: '3/4', pickup: 1 },
    extra: [
      leftTune('A waltz left hand: low, high, high.', 'C3 E3+G3 E3+G3 | C3 E3+G3 E3+G3 | B2 D3+G3 D3+G3 | C3 E3+G3 E3+G3', { time: '3/4' }),
      inTime('Keep the waltz turning.', 'C3 E3+G3 E3+G3 | B2 D3+G3 D3+G3 | C3 E3+G3 E3+G3', 96, { clef: 'bass', time: '3/4' })] })),
  lesson('u11-l4', 'Six-eight time', '6/8', 'Two big beats, each split into three.', () => [
    info('Six-eight', 'There are six eighth notes in a bar, felt as two big beats: ONE two three FOUR five six. It sways like a boat.', { rhythm: 'e e e e e e', time: '6/8', bpm: 50 }),
    clap('The tick is the big beat. Tap three for each tick, then one for each.', 'e e e e e e q. q.', 50, { time: '6/8' }),
    quiz('How many big beats does a 6/8 bar have?', 'Two', ['Three', 'Six'], 'Six eighth notes in two groups of three make two big beats.', { rhythm: 'e e e e e e', time: '6/8' }),
    clap('Long-short, long-short.', 'q e q e q. q.', 54, { time: '6/8' }),
    info('Greensleeves', 'An old English tune in A minor. Dotted eighths and sixteenths give it a lilt: long, very short, medium.', { score: 'A4:e | C5:q D5:e E5:e. F5:s E5:e | D5:q B4:e G4:e. A4:s B4:e', time: '6/8', pickup: 0.5, bpm: 44 }),
    tune('The first line.', 'A4:e | C5:q D5:e E5:e. F5:s E5:e | D5:q B4:e G4:e. A4:s B4:e', { time: '6/8', pickup: 0.5, bpm: 44, warmup: true }),
    tune('The second line. Watch for G sharp.', 'C5:q A4:e A4:e. G#4:s A4:e | B4:q G#4:e E4:q.', { time: '6/8', bpm: 44 }),
    inTime('An easier six-eight tune, in time.', 'C4:e E4 G4 G4 E4 C4 | D4 F4 A4 G4:q. | E4:e G4 E4 D4 F4 D4 | C4:q. C4', 48, { time: '6/8' }),
    tune('Greensleeves, both lines.', 'A4:e | C5:q D5:e E5:e. F5:s E5:e | D5:q B4:e G4:e. A4:s B4:e | C5:q A4:e A4:e. G#4:s A4:e | B4:q G#4:e E4:q', { time: '6/8', pickup: 0.5, bpm: 44 }),
    clap('Everything in six-eight.', 'q e e e e q. q e q. q.', 54, { time: '6/8' }),
  ]),
]);

/* ---------- Unit 12: richer chords ---------- */

const unit12 = unit('u12', 'Richer chords', '#4d5a2f', [
  lesson('u12-l1', 'Minor chords', 'Am', 'One key lower, and the whole mood changes.', () => [
    info('Major to minor', 'Take a major chord and lower the middle note by a half step. C E G becomes C E♭ G: C minor, written Cm.', { score: stack('C4') + ':w | ' + stack('C4', 'minor') }),
    tune('Hear the mood change.', `${stack('C4')}:h ${stack('C4', 'minor')} | ${stack('C4')}:w`, { warmup: true }),
    quiz('How do you turn a major chord into a minor chord?', 'Lower the middle note', ['Lower the top note', 'Raise the bottom note'], 'The middle note, the third, decides between major and minor.'),
    info('Am, Dm and Em', 'These three minor chords use only white keys, so they fit neatly with C, F and G.', { score: `${stack('A3', 'minor')}:w | ${stack('D4', 'minor')} | ${stack('E4', 'minor')}` }),
    playChord(chord('A3', 'minor'), 'an A minor chord'),
    playChord(chord('D4', 'minor'), 'a D minor chord'),
    hearMajorMinor(),
    which('Which stack is E minor?', 'E, G, B', { 'E, G, B': { score: 'E4+G4+B4:w', bare: true }, 'E, G♯, B': { score: 'E4+G#4+B4:w', bare: true }, 'E, A, B': { score: 'E4+A4+B4:w', bare: true } }, 'E, G♯, B is E major. Lower the middle note a half step and you get E, G, B: E minor.'),
    readChord([['C4'], ['A3', 'minor'], ['D4', 'minor'], ['G4'], ['E4', 'minor']]),
    tune('Read the stacks. The symbols above name each chord, and a small m means minor.', `${stack('C4')}:h!@C ${stack('A3', 'minor')}!@Am | ${stack('D4', 'minor')}!@Dm ${stack('G4')}!@G`),
    chordChart('Play the chart. A small m means minor.', [['C4'], ['A3', 'minor'], ['D4', 'minor'], ['G4']]),
    inTime('Minor chords in time.', `${stack('A3', 'minor')}:h ${stack('D4', 'minor')} | ${stack('E4', 'minor')} ${stack('A3', 'minor')}`, 72),
    playChord(chord('G4', 'minor'), 'a G minor chord'),
  ]),
  lesson('u12-l2', 'Inversions', 'C/E', 'The same chord with a different note at the bottom.', () => [
    info('Turning chords over', 'Move the bottom note of C to the top and you get E G C. It’s still C, now in first inversion. Musicians write it C/E: C with E at the bottom. Turn it again for second inversion: G C E.', { score: `${stack('C4')}:w | ${stack('C4', 'major', 1)} | ${stack('C4', 'major', 2)}` }),
    tune('Climb through the inversions.', `${stack('C4')}:h ${stack('C4', 'major', 1)} | ${stack('C4', 'major', 2)} ${stack('C5')}`, { warmup: true }),
    quiz('Which C chord is this?', 'First inversion', ['Root position', 'Second inversion'], 'E is at the bottom, so it has been turned over once.', { score: stack('C4', 'major', 1) + ':w' }),
    quiz('In second inversion, which note of a C chord is at the bottom?', 'G', ['C', 'E'], 'Root position has C, first inversion has E, and second inversion has G at the bottom.'),
    tune('F, in all three positions.', `${stack('F4')}:h ${stack('F4', 'major', 1)} | ${stack('F4', 'major', 2)}:w`),
    playStack([['C4', 'major', 1], ['C4', 'major', 2], ['G3', 'major', 1]]),
    readChord([['C4', 'major', 1], ['C4', 'major', 2], ['F4', 'major', 1], ['G3', 'major', 1]]),
    playChord(chord('C4', 'major', 1), 'C in first inversion, with E at the bottom', { bottom: 'E4' }),
    playChord(chord('G3', 'major', 1), 'G in first inversion, with B at the bottom', { bottom: 'B3' }),
    inTime('Up and down in time.', `${stack('C4')}:h ${stack('C4', 'major', 1)} | ${stack('C4', 'major', 2)} ${stack('C4', 'major', 1)} | ${stack('C4')}:w`, 72),
    quiz('Which chord is this?', 'A minor', ['C major', 'F major'], 'The notes are C, E, A: A minor in first inversion.', { score: stack('A3', 'minor', 1) + ':w' }),
    playChord(chord('A3', 'minor', 1), 'A minor in first inversion, with C at the bottom', { bottom: 'C4' }),
  ]),
  lesson('u12-l3', 'Four famous chords', 'I V vi IV', 'The progression behind countless pop songs.', () => [
    info('Numbers for chords', 'Number the notes of the C scale from 1 to 7, and build a chord on each one. C is I, F is IV, G is V and A minor is vi. Small numerals mean minor.', { score: `${stack('C4')}:w | ${stack('F4')} | ${stack('G4')} | ${stack('A4', 'minor')}` }),
    quiz('In C major, which chord is V?', 'G', ['F', 'A minor'], 'Count up the scale: C, D, E, F, G. G is the fifth.'),
    quiz('In C major, which chord is vi?', 'A minor', ['G', 'D minor'], 'A is the sixth note, and its chord is minor, so it gets small numerals.'),
    tune('I, V, vi, IV, with smooth hand moves.', 'C4+E4+G4:w | B3+D4+G4 | C4+E4+A4 | C4+F4+A4', { warmup: true }),
    tune('Play I, V, vi, IV.', 'C4+E4+G4:w | B3+D4+G4 | C4+E4+A4 | C4+F4+A4'),
    inTime('Two beats on each.', 'C4+E4+G4:h B3+D4+G4 | C4+E4+A4 C4+F4+A4', 76),
    tune('Add a bass note for each chord.', 'C4+E4+G4:w | B3+D4+G4 | C4+E4+A4 | C4+F4+A4', { left: 'C3:w | G2 | A2 | F2' }),
    chordChart('Now from chord names.', [['C4'], ['G3', 'major', 1], ['A3', 'minor', 1], ['F3', 'major', 2]]),
    inTime('Full sound, in time.', 'C4+E4+G4:h C4+E4+G4 | B3+D4+G4 B3+D4+G4 | C4+E4+A4 C4+E4+A4 | C4+F4+A4 C4+F4+A4', 72, { left: 'C3:w | G2 | A2 | F2' }),
    quiz('In G major, which chord is IV?', 'C', ['D', 'E minor'], 'Count up from G: G, A, B, C. C is the fourth.'),
  ]),
  lesson('u12-l4', 'Melody and chords', '♪+C', 'A singing right hand over steady left-hand chords.', () => [
    info('A lead sheet', 'Songbooks often print just the tune, with chord names above it. You play the tune with your right hand, and the named chords with your left.', { score: 'E5:q!@C D5 C5:h | C5:q!@Am B4 A4:h | A4:q!@F B4 C5 A4 | B4:h!@G D5' }),
    info('Let the tune sing', 'On a real piano you’d play the melody louder than the chords. A screen can’t feel how hard you press, so here, hold the chords underneath and listen for the tune on top.', { score: 'E5:h D5 | C5:w', left: 'C3+E3+G3:w | F3+A3+C4' }),
    leftTune('Left hand first.', 'C3+E3+G3:w | A2+C3+E3 | F2+A2+C3 | G2+B2+D3'),
    tune('Now the melody.', 'E5:q D5 C5:h | C5:q B4 A4:h | A4:q B4 C5 A4 | B4:h D5'),
    tune('Together, first half.', 'E5:q D5 C5:h | C5:q B4 A4:h', { left: 'C3+E3+G3:w | A2+C3+E3', warmup: true }),
    tune('Together, second half.', 'A4:q B4 C5 A4 | B4:h D5', { left: 'F2+A2+C3:w | G2+B2+D3' }),
    inTime('First half in time.', 'E5:q D5 C5:h | C5:q B4 A4:h', 66, { left: 'C3+E3+G3:w | A2+C3+E3' }),
    quiz('Which chords are these?', 'C, Am, F, G', ['C, G, Am, F', 'C, F, G, Am'], 'The lowest notes are C, A, F, G, and the chord on A is minor.', { score: 'C3+E3+G3:w | A2+C3+E3 | F2+A2+C3 | G2+B2+D3', clef: 'bass' }),
    tune('The whole thing.', 'E5:q D5 C5:h | C5:q B4 A4:h | A4:q B4 C5 A4 | B4:h D5', { left: 'C3+E3+G3:w | A2+C3+E3 | F2+A2+C3 | G2+B2+D3' }),
    hearMajorMinor(),
    inTime('Second half in time.', 'A4:q B4 C5 A4 | B4:h D5', 66, { left: 'F2+A2+C3:w | G2+B2+D3' }),
  ]),
]);

/* ---------- Unit 13: more keys ---------- */

/* Every key lesson has the same shape. `signs` is how the key signature reads. */
function keyLesson({ key, root, name, signs, count, fingers, trap, melody, chords, wrong }) {
  const up = scale(root);
  return [
    info(`${name} major`, `${name} major has ${count}: ${signs}. ${trap}`, { score: fingered(up, fingers), key }),
    tune('Up the scale.', fingered(up, fingers), { key, warmup: true }),
    quiz('Which key has this signature?', `${name} major`, wrong, `${count[0].toUpperCase() + count.slice(1)}: ${signs}. That’s ${name} major.`, { score: '_:w', bare: true, key }),
    tune('Down the scale.', run([...up].reverse()), { key }),
    quiz(`Which notes change in ${name} major?`, signs, { D: ['F♯', 'F♯, C♯, G♯'], A: ['F♯, C♯', 'G♯, D♯, A♯'], Bb: ['B♭', 'B♭, E♭, A♭'], Eb: ['B♭, E♭', 'E♭, A♭, D♭'] }[key], `${name} major has ${signs}.`),
    inTime('Up the scale in time.', run(up), 96, { key }),
    tune('A tune in this key.', melody, { key }),
    tune('Its three main chords: I, IV and V.', chords, { key }),
    inTime('The tune in time.', melody, 88, { key }),
    inTime('Up and down, quicker.', upDown(up).map((n, i) => (i ? n : n + ':e')).join(' ') + ' r', 60, { key }),
  ];
}

const unit13 = unit('u13', 'More keys', '#5a4a2f', [
  lesson('u13-l1', 'D major', 'D', 'Two sharps: bright and strong.', () => keyLesson({
    key: 'D', root: 'D4', name: 'D', signs: 'F♯, C♯', count: 'two sharps', fingers: RH_SCALE, wrong: ['G major', 'A major'],
    trap: 'Use the same fingers as C major.',
    melody: 'D4 F#4 A4 F#4 | G4 B4 A4:h | G4:q F#4 E4 C#4 | D4:w',
    chords: 'D4+F#4+A4:w | D4+G4+B4 | C#4+E4+A4 | D4+F#4+A4' })),
  lesson('u13-l2', 'A major', 'A', 'Three sharps, with black keys under fingers 3 and 4.', () => keyLesson({
    key: 'A', root: 'A3', name: 'A', signs: 'F♯, C♯, G♯', count: 'three sharps', fingers: RH_SCALE, wrong: ['D major', 'E major'],
    trap: 'The fingers are still the same as C major.',
    melody: 'A3 C#4 E4 A4 | G#4 F#4 E4:h | D4:q F#4 E4 C#4 | A3:w',
    chords: 'A3+C#4+E4:w | A3+D4+F#4 | G#3+B3+E4 | A3+C#4+E4' })),
  lesson('u13-l3', 'B♭ major', 'B♭', 'Two flats, and a scale that starts on a black key.', () => keyLesson({
    key: 'Bb', root: 'Bb3', name: 'B♭', signs: 'B♭, E♭', count: 'two flats', fingers: '41231234', wrong: ['F major', 'E♭ major'],
    trap: 'Start with finger 4 on B♭, then your thumb takes C. Thumbs like white keys.',
    melody: 'Bb3 D4 F4 D4 | Eb4 G4 F4:h | Eb4:q D4 C4 A3 | Bb3:w',
    chords: 'Bb3+D4+F4:w | Bb3+Eb4+G4 | A3+C4+F4 | Bb3+D4+F4' })),
  lesson('u13-l4', 'E♭ major', 'E♭', 'Three flats: warm and rich.', () => keyLesson({
    key: 'Eb', root: 'Eb4', name: 'E♭', signs: 'B♭, E♭, A♭', count: 'three flats', fingers: '31234123', wrong: ['B♭ major', 'A♭ major'],
    trap: 'Start with finger 3 on E♭, then your thumb takes F.',
    melody: 'Eb4 G4 Bb4 G4 | Ab4 C5 Bb4:h | Ab4:q G4 F4 D4 | Eb4:w',
    chords: 'Eb4+G4+Bb4:w | Eb4+Ab4+C5 | D4+F4+Bb4 | Eb4+G4+Bb4' })),
]);

/* ---------- Unit 14: arpeggios and patterns ---------- */

const ARP_C = ['C4', 'E4', 'G4', 'C5', 'E5', 'G5', 'C6'];
const ARP_UP = fingered(ARP_C, '1231235').replace('!', ':e!') + ' r';         // with finger numbers
const alberti = (low, mid, high) => `${low}:e ${high} ${mid} ${high}`;

const unit14 = unit('u14', 'Arpeggios and patterns', '#5a3147', [
  lesson('u14-l1', 'Broken chords', '⋰', 'Spread chords out into flowing patterns.', () => [
    info('Chords, one note at a time', 'A broken chord plays the notes in turn. Keep your hand in the shape of the chord and let each finger drop in order.', { score: 'C4:e E4 G4 E4 C4 E4 G4 E4 | C4 F4 A4 F4 C4 F4 A4 F4' }),
    tune('C, then F.', 'C4:e E4 G4 E4 C4 E4 G4 E4 | C4 F4 A4 F4 C4 F4 A4 F4', { warmup: true }),
    inTime('Keep it flowing.', 'C4:e E4 G4 E4 C4 E4 G4 E4 | C4 F4 A4 F4 C4 F4 A4 F4', 80),
    tune('Minor now.', 'A3:e C4 E4 C4 A3 C4 E4 C4 | A3 D4 F4 D4 A3 D4 F4 D4'),
    quiz('Which chords does this pattern use?', 'A minor and D minor', ['A major and D major', 'C major and F major'], 'A C E is A minor, and A D F is D minor turned over.', { score: 'A3:e C4 E4 C4 A3 C4 E4 C4 | A3 D4 F4 D4 A3 D4 F4 D4' }),
    tune('With a held bass.', 'C4:e E4 G4 E4 C4 E4 G4 E4 | B3 D4 G4 D4 B3 D4 G4 D4', { left: 'C3:w | G2' }),
    inTime('Both hands in time.', 'C4:e E4 G4 E4 C4 E4 G4 E4 | B3 D4 G4 D4 B3 D4 G4 D4', 72, { left: 'C3:w | G2' }),
    leftTune('Left-hand ripples.', 'A2:e C3 E3 C3 A2 C3 E3 C3 | F2 A2 C3 A2 G2 B2 D3 B2'),
    inTime('Left hand in time.', 'A2:e C3 E3 C3 A2 C3 E3 C3 | F2 A2 C3 A2 G2 B2 D3 B2', 76, { clef: 'bass' }),
    hearWhich('How was this chord played?', { Broken: [60, 64, 67, 64], Together: [[60, 64, 67], null, [60, 64, 67], null] },
      { gap: 0.35, why: 'A broken chord plays its notes one after another. Together means they all sound at once.' }),
  ]),
  lesson('u14-l2', 'Alberti bass', 'Alb', 'The classic left-hand pattern: low, high, middle, high.', () => [
    info('Low, high, middle, high', 'Mozart loved this pattern. The left hand plays bottom, top, middle, top, over and over, while the right hand sings.', { score: `${alberti('C3', 'E3', 'G3')} ${alberti('C3', 'E3', 'G3')}`, clef: 'bass' }),
    leftTune('Slowly at first.', `${alberti('C3', 'E3', 'G3')} ${alberti('C3', 'E3', 'G3')}`, { warmup: true }),
    quiz('What order are the notes in an Alberti bass?', 'Low, high, middle, high', ['Low, middle, high, middle', 'High, low, middle, low'], 'The bottom note, then the top, then the middle, then the top again.'),
    leftTune('Change chords: C, then G7.', `${alberti('C3', 'E3', 'G3')} ${alberti('C3', 'E3', 'G3')} | ${alberti('D3', 'F3', 'G3')} ${alberti('C3', 'E3', 'G3')}`),
    inTime('Left hand in time.', `${alberti('C3', 'E3', 'G3')} ${alberti('C3', 'E3', 'G3')} | ${alberti('D3', 'F3', 'G3')} ${alberti('C3', 'E3', 'G3')}`, 80, { clef: 'bass' }),
    info('Mozart’s Sonata in C', 'The famous opening of K. 545. Both hands are written in the treble clef, because the left hand plays quite high.',
      { score: 'C5:h E5:q G5 | B4:q. C5:s D5 C5:q r', left: `${alberti('C4', 'E4', 'G4')} ${alberti('C4', 'E4', 'G4')} | ${alberti('D4', 'F4', 'G4')} ${alberti('C4', 'E4', 'G4')}`, leftClef: 'treble', bpm: 100 }),
    tune('Right hand alone.', 'C5:h E5:q G5 | B4:q. C5:s D5 C5:q r'),
    tune('Both hands, first bar.', 'C5:h E5:q G5', { left: `${alberti('C4', 'E4', 'G4')} ${alberti('C4', 'E4', 'G4')}`, leftClef: 'treble', warmup: true }),
    tune('Both hands, both bars.', 'C5:h E5:q G5 | B4:q. C5:s D5 C5:q r', { left: `${alberti('C4', 'E4', 'G4')} ${alberti('C4', 'E4', 'G4')} | ${alberti('D4', 'F4', 'G4')} ${alberti('C4', 'E4', 'G4')}`, leftClef: 'treble' }),
    inTime('First bar in time.', 'C5:h E5:q G5', 76, { left: `${alberti('C4', 'E4', 'G4')} ${alberti('C4', 'E4', 'G4')}`, leftClef: 'treble' }),
  ]),
  lesson('u14-l3', 'Two-octave arpeggios', 'C–C', 'Sweep up the keyboard with your thumb tucking under.', () => [
    info('Travel up the keys', 'Play C, E, G with 1, 2, 3. Tuck your thumb under to the next C, then 2, 3, and finish on 5.', { score: ARP_UP }),
    tune('Up two octaves.', ARP_UP, { warmup: true }),
    tune('Up and back.', ARP_C[0] + ':e ' + run(upDown(ARP_C).slice(1)) + ' r r r'),
    inTime('Up in time.', ARP_C[0] + ':e ' + run(ARP_C.slice(1)) + ' r', 66),
    quiz('In a C arpeggio, where does the right thumb tuck under?', 'From G to C', ['From C to E', 'From E to G'], 'Fingers 1, 2, 3 play C, E, G. Then the thumb goes under to C.'),
    tune('A minor arpeggio.', 'A3:e C4 E4 A4 C5 E5 A5 r'),
    tune('G major arpeggio.', 'G3:e B3 D4 G4 B4 D5 G5 r'),
    inTime('A minor in time.', 'A3:e C4 E4 A4 C5 E5 A5 r', 72),
    quiz('Which arpeggio is this?', 'D minor', ['D major', 'F major'], 'D, F, A, D: with a plain F, it’s D minor.', { score: 'D4:e F4 A4 D5 A4 F4 D4:q' }),
    inTime('Up and back in time.', ARP_C[0] + ':e ' + run(upDown(ARP_C).slice(1)) + ' r r r', 72),
  ]),
  lesson('u14-l4', 'Hand to hand', '⇄', 'One long ripple shared between both hands.', () => [
    info('Share the wave', 'The left hand starts a ripple and the right hand finishes it. It should sound like one hand with ten fingers.', { score: 'r:h C4:e E4 G4 C5', left: 'C3:e E3 G3 r r:h' }),
    tune('Pass it across.', 'r:h C4:e E4 G4 C5', { left: 'C3:e E3 G3 r r:h', warmup: true }),
    tune('A minor, the same way.', 'r:h A3:e C4 E4 A4', { left: 'A2:e C3 E3 r r:h' }),
    inTime('C in time.', 'r:h C4:e E4 G4 C5 | r:h C4:e E4 G4 C5', 72, { left: 'C3:e E3 G3 r r:h | C3:e E3 G3 r r:h' }),
    leftTune('Wide left-hand shape: 1, 5, 8, 10.', 'C3:e G3 C4 E4 C4 G3 C3:q | A2:e E3 A3 C4 A3 E3 A2:q'),
    quiz('A left-hand pattern is numbered 1, 5, 8, 10, counting letters up from C. What is 8?', 'The same note an octave up', ['The eighth finger', 'A chord with eight notes'], 'Count eight letters from C and you reach the next C.'),
    inTime('Wide left hand in time.', 'C3:e G3 C4 E4 C4 G3 C3:q', 66, { clef: 'bass' }),
    tune('A melody over ripples.', 'G4:h E4 | A4 G4', { left: 'C3:e G3 C4 G3 C3 G3 C4 G3 | F2 C3 F3 C3 C3 G3 C4 G3' }),
    inTime('Melody over ripples, in time.', 'G4:h E4 | A4 G4', 63, { left: 'C3:e G3 C4 G3 C3 G3 C4 G3 | F2 C3 F3 C3 C3 G3 C4 G3' }),
    info('Naming distances', 'Count the letters, including both ends. C to E is a third, C to G is a fifth, and C to the next C is an octave. A third sounds sweet, a fifth open, and an octave like the same note twice.', { score: 'C4:h E4 | C4 G4 | C4 C5', letters: true }),
    hearInterval(['Third', 'Fifth', 'Octave']),
  ]),
]);

/* ---------- Unit 15: advanced rhythm ---------- */

const unit15 = unit('u15', 'Advanced rhythm', '#4a2f5a', [
  lesson('u15-l1', 'Sixteenth notes', '♬', 'Four notes in every beat.', () => [
    info('Sixteenth notes', 'Four fit in one beat, joined by two beams. Count “1 e and a, 2 e and a”.', { rhythm: 's s s s q s s s s q', bpm: 60 }),
    clap('Four to a beat.', 's s s s q s s s s q', 60),
    quiz('How many sixteenth notes fit in a half note?', '8', ['4', '16'], 'Four in each beat, and a half note lasts two beats.', { fixed: ['4', '8', '16'] }),
    clap('Eighth and two sixteenths.', 'e s s e s s q q', 66),
    clap('Two sixteenths and an eighth.', 's s e s s e q q', 66),
    tune('Finger runs.', 'C4:s D4 E4 F4 G4 F4 E4 D4 C4 D4 E4 F4 G4:q'),
    inTime('Runs in time.', 'C4:s D4 E4 F4 G4 F4 E4 D4 C4 D4 E4 F4 G4:q', 54),
    inTime('C major scale, at speed.', 'C4:s D4 E4 F4 G4 A4 B4 C5 B4 A4 G4 F4 E4 D4 C4:e', 54),
    clap('All mixed together.', 'q s s s s e e q s s e e s s q q', 69),
    inTime('Runs over a bass.', 'C4:s D4 E4 F4 G4:e E4 F4:s E4 D4 C4 D4:e G4 | C4:w', 52, { left: 'C3:h G3 | C3:w' }),
  ]),
  lesson('u15-l2', 'Triplets', '3', 'Three even notes squeezed into one beat.', () => [
    info('Triplets', 'A 3 over a group means three notes share one beat evenly. Say “trip-o-let” once for each tick.', { rhythm: 'et et et q et et et q', bpm: 66 }),
    clap('Trip-o-let, one.', 'et et et q et et et q', 66),
    quiz('In a triplet, how long is each note?', 'A third of a beat', ['Half a beat', 'A quarter of a beat'], 'Three even notes share one beat.'),
    clap('Switch between two and three.', 'e e et et et e e et et et', 63),
    tune('Triplet arpeggios.', 'C4:et E4 G4 C4 E4 G4 C4 F4 A4 C4 F4 A4'),
    inTime('Triplets in time.', 'C4:et E4 G4 C4 E4 G4 C4 F4 A4 C4 F4 A4', 60),
    inTime('Triplets over a bass.', 'C4:et E4 G4 C4 E4 G4 B3 D4 G4 B3 D4 G4', 56, { left: 'C3:h G2' }),
    clap('Threes, then fours.', 'et et et q s s s s q', 58),
    tune('Stepping triplets.', 'C4:et D4 E4 D4 E4 F4 E4 F4 G4 F4 G4 A4 | G4:w'),
    inTime('Stepping triplets in time.', 'C4:et D4 E4 D4 E4 F4 E4 F4 G4 F4 G4 A4 | G4:w', 60),
  ]),
  lesson('u15-l3', 'Syncopation', 'off', 'Lean on the gaps between the beats.', () => [
    info('Off the beat', 'Syncopation puts the weight where you don’t expect it. Here a short note comes first, so the long one lands between the ticks.', { rhythm: 'e q e h' }),
    clap('Short, long, short, hold.', 'e q e h e q e h', 69),
    quiz('What makes a rhythm syncopated?', 'Strong notes between the beats', ['Playing faster', 'Having no rests'], 'The weight falls in the gaps instead of on the beat.'),
    clap('Only the offbeats.', 'r:e e r:e e r:e e r:e e', 66),
    clap('Dotted and driving.', 'q. q. q q. q. q', 80),
    inTime('Long, long, short, with notes.', 'C4:q. E4 G4:q | A4:q. G4 E4:q', 80),
    inTime('Over steady left-hand beats.', 'C4:q. E4 G4:q | A4:q. G4 E4:q', 69, { left: 'C3 C3 C3 C3 | F3 F3 C3 C3' }),
    clap('Sixteenth syncopation.', 's e s q s e s q', 56),
    tune('Syncopated chords.', 'C4+E4+G4:q. C4+F4+A4 C4+E4+G4:q | B3+D4+G4:q. C4+E4+G4:e C4+E4+G4:h'),
    inTime('Chords, in time.', 'C4+E4+G4:q. C4+F4+A4 C4+E4+G4:q | B3+D4+G4:q. C4+E4+G4:e C4+E4+G4:h', 72),
  ]),
  lesson('u15-l4', 'Ragtime', 'rag', 'Scott Joplin’s The Entertainer.', () => [
    info('The Entertainer', 'Joplin wrote this in 1902. The right hand is syncopated while the left keeps a steady march. Here is the famous opening phrase, a little simplified. f means loud. A rest with two hooks is a sixteenth rest.',
      { score: 'D4:s!f D#4 | E4:s C5:e E4:s C5:e E4:s C5:q r:s r:q', pickup: 0.5, bpm: 60 }),
    tune('The hook, slowly.', 'D4:s D#4 | E4:s C5:e E4:s C5:e E4:s C5:q r:s r:q', { pickup: 0.5, bpm: 60, warmup: true }),
    clap('Tap the rhythm of The Entertainer.', 's e s e s q r:s r:q', 54),
    tune('The Entertainer’s hook, all the way through.', 'D4:s D#4 | E4:s C5:e E4:s C5:e E4:s C5:q r:s r:q', { pickup: 0.5, bpm: 60 }),
    tune('The Entertainer’s reply, up high.', 'C5:s D5 D#5 | E5 C5 D5 E5:e B4:s D5:e C5:h', { pickup: 0.75, bpm: 60 }),
    quiz('What does the left hand do in ragtime?', 'Keeps a steady beat', ['Plays the same tune', 'Rests'], 'A steady left hand makes the right hand’s syncopation stand out.'),
    leftTune('A ragtime left hand: low note, then chord.', 'C3:e E3+G3 G2 E3+G3 C3 E3+G3 G2 E3+G3'),
    inTime('Keep it marching.', 'C3:e E3+G3 G2 E3+G3 C3 E3+G3 G2 E3+G3', 60, { clef: 'bass' }),
    inTime('The Entertainer’s hook, in time.', 'E4:s C5:e E4:s C5:e E4:s C5:q r:s r:q', 50),
    tune('The Entertainer’s reply, once more.', 'C5:s D5 D#5 | E5 C5 D5 E5:e B4:s D5:e C5:h', { pickup: 0.75, bpm: 60 }),
  ]),
]);

/* ---------- Unit 16: seventh chords and the blues ---------- */

const BLUES = ['C4', 'Eb4', 'F4', 'Gb4', 'G4', 'Bb4', 'C5'];
const shuffleBar = (root, fifth, sixth) => `${root}+${fifth}:q ${root}+${fifth} ${root}+${sixth} ${root}+${sixth}`;
const BAR_C = shuffleBar('C3', 'G3', 'A3'), BAR_F = shuffleBar('F2', 'C3', 'D3'), BAR_G = shuffleBar('G2', 'D3', 'E3');

const unit16 = unit('u16', 'Seventh chords and blues', '#2f3f6b', [
  lesson('u16-l1', 'Seventh chords', 'C7', 'Add a fourth note for a richer, jazzier sound.', () => [
    info('Four-note chords', 'Skip one more letter on top of a chord and you get a seventh. Cmaj7 adds B and sounds dreamy. C7 adds B♭ and sounds restless.', { score: `${stack('C4', 'maj7')}:w | ${stack('C4', 'dom7')}` }),
    tune('Cmaj7, then C7.', `${stack('C4', 'maj7')}:w | ${stack('C4', 'dom7')}`, { warmup: true }),
    hearWhich('Which chord is this?', { Cmaj7: spread('C4', 'maj7'), C7: spread('C4', 'dom7') },
      { skill: 'ear-chords', why: 'Cmaj7 has B on top and sounds smooth. C7 has B♭ and wants to move on.' }),
    which('Which stack is G7?', 'G, B, D, F', { 'G, B, D, F': { score: stack('G4', 'dom7') + ':w', bare: true }, 'G, B, D, F♯': { score: stack('G4', 'maj7') + ':w', bare: true }, 'G, B♭, D, F': { score: stack('G4', 'min7') + ':w', bare: true } }, 'A G chord plus F, the note a whole step below G.'),
    playStack([['G4', 'dom7'], ['C4', 'maj7'], ['C4', 'dom7']]),
    playChord(chord('G4', 'dom7'), 'a G7 chord'),
    playChord(chord('D4', 'min7'), 'a Dm7 chord'),
    quiz('Which chord is this?', 'Am7', ['Cmaj7', 'A7'], 'A, C, E, G: an A minor chord with G on top.', { score: stack('A3', 'min7') + ':w' }),
    playChord(chord('F4', 'maj7'), 'an Fmaj7 chord'),
    chordChart('Sevenths from a chart.', [['C4', 'maj7'], ['A3', 'min7'], ['D4', 'min7'], ['G4', 'dom7']]),
    inTime('Sevenths in time.', `${stack('C4', 'maj7')}:w | ${stack('A3', 'min7')} | ${stack('D4', 'min7')} | ${stack('G4', 'dom7')}`, 92),
  ]),
  lesson('u16-l2', 'Two, five, one', 'ii V I', 'The most common chord journey in jazz.', () => [
    info('ii, V, I', 'In C that’s Dm7, G7, Cmaj7. Each chord leans into the next, and it ends feeling like home. Placed close together, your hand barely moves.', { score: 'D4+F4+A4+C5:w!@Dm7 | D4+F4+G4+B4!@G7 | C4+E4+G4+B4:w!@Cmaj7' }),
    tune('Dm7, G7, Cmaj7.', 'D4+F4+A4+C5:w | D4+F4+G4+B4 | C4+E4+G4+B4:w', { warmup: true }),
    quiz('From Dm7 to this G7, which notes stay the same?', 'D and F', ['A and C', 'G and B'], 'D and F are in both chords. Only the top two notes move down a step.', { score: 'D4+F4+A4+C5:h D4+F4+G4+B4' }),
    tune('With a bass note under each.', 'D4+F4+A4+C5:w | D4+F4+G4+B4 | C4+E4+G4+B4', { left: 'D3:w | G2 | C3' }),
    inTime('ii, V, I, in time.', 'D4+F4+A4+C5:w | D4+F4+G4+B4 | C4+E4+G4+B4', 100, { left: 'D3:w | G2 | C3' }),
    quiz('What is ii–V–I in F major?', 'Gm7, C7, Fmaj7', ['Dm7, G7, Cmaj7', 'Am7, D7, Gmaj7'], 'In F major, the second note is G, the fifth is C and the first is F.'),
    tune('Now in F major.', 'G4+Bb4+D5+F5:w | G4+Bb4+C5+E5 | F4+A4+C5+E5', { key: 'F' }),
    tune('Now in G major.', 'A3+C4+E4+G4:w | A3+C4+D4+F#4 | G3+B3+D4+F#4', { key: 'G' }),
    inTime('F major in time.', 'G4+Bb4+D5+F5:w | G4+Bb4+C5+E5 | F4+A4+C5+E5', 100, { key: 'F' }),
    hearWhich('Does this end at home, or is it still waiting?', { 'At home': [[62, 65, 69, 72], [62, 65, 67, 71], [60, 64, 67, 71]], 'Still waiting': [[60, 64, 67, 71], [62, 65, 69, 72], [62, 65, 67, 71]] },
      { gap: 1.1, why: 'Ending on I feels like home. Ending on V feels unfinished.' }),
  ]),
  lesson('u16-l3', 'The blues scale', '♭5', 'Six notes with a whole lot of feeling.', () => [
    info('The blues scale', 'C, E♭, F, G♭, G, B♭, and back to C. Over a blues, almost any order sounds good, so it’s perfect for making things up.', { score: 'C4:q Eb4 F4 Gb4 | G4 Bb4 C5:h', letters: true }),
    tune('Up the blues scale.', 'C4:q Eb4 F4 Gb4 | G4 Bb4 C5:h', { warmup: true }),
    tune('Down the blues scale.', 'C5:q Bb4 G4 Gb4 | F4 Eb4 C4:h'),
    quiz('Which note gives the blues scale its spicy “blue” sound here?', 'G♭', ['D', 'A'], 'G♭ squeezes between F and G. D and A aren’t in this scale at all.'),
    tune('Lick one.', 'C4:e Eb4 F4 Gb4 F4 Eb4 C4:q'),
    inTime('Lick one, in time.', 'C4:e Eb4 F4 Gb4 F4 Eb4 C4:q', 80),
    tune('Lick two.', 'C5:e Bb4 G4:q F4:e Gb4 G4:q | Eb4:e C4 Bb3:q C4:h'),
    inTime('Lick two, in time.', 'C5:e Bb4 G4:q F4:e Gb4 G4:q | Eb4:e C4 Bb3:q C4:h', 76),
    inTime('Triplet blues.', 'C4:et Eb4 F4 Gb4:q G4:et Bb4 G4 C5:q', 66),
    info('Your turn', 'The glowing keys are the blues scale. Make something up for as long as you like, then continue.', { keys: [C4, E5], glow: BLUES.map(midiOf), flats: true }),
    quiz('How many different notes are in the blues scale?', 'Six', ['Five', 'Seven'], 'C, E♭, F, G♭, G and B♭. The top C is a repeat.'),
  ]),
  lesson('u16-l4', 'Twelve-bar blues', '12', 'The form behind blues and early rock and roll.', () => [
    info('Twelve bars, three chords', 'Four bars of C, two of F, two of C, then G, F, C, and G to turn around. Musicians everywhere know this map by heart.', { score: `${BAR_C} | ${BAR_F}`, clef: 'bass', bpm: 120 }),
    leftTune('The shuffle pattern on C.', BAR_C, { warmup: true }),
    leftTune('The shuffle pattern on F.', BAR_F),
    leftTune('The shuffle pattern on G.', BAR_G),
    quiz('In a 12-bar blues in C, which chord comes in bar 5?', 'F', ['C', 'G'], 'Four bars of C come first, then bar 5 moves to F.'),
    inTime('C to F and back.', `${BAR_C} | ${BAR_F} | ${BAR_C}`, 108, { clef: 'bass' }),
    inTime('The last four bars: G, F, C, G.', `${BAR_G} | ${BAR_F} | ${BAR_C} | ${BAR_G}`, 108, { clef: 'bass' }),
    tune('A lick over the bass.', 'C5:e Bb4 G4:q r:h', { left: BAR_C }),
    inTime('Lick and bass in time.', 'C4:q Eb4 F4 G4 | Bb4 G4 F4:h', 80, { left: `${BAR_C} | ${BAR_F}` }),
    chordChart('The whole map, as chords.', ['C4', 'C4', 'C4', 'C4', 'F3', 'F3', 'C4', 'C4', 'G3', 'F3', 'C4', 'G3'].map(r => [r, 'dom7'])),
  ]),
]);

/* ---------- Unit 17: masterworks ---------- */

// Bach's prelude repeats each half bar, so write each half once.
const twice = half => `${half.replace(' ', ':s ')} ${half}`;

const unit17 = unit('u17', 'Masterworks', '#1d3350', [
  lesson('u17-l1', 'Minuet in G', 'G', 'A graceful dance from Bach’s family notebook.', () => song({
    title: 'Minuet in G', text: 'From a notebook Bach gave his wife Anna Magdalena. It was probably written by Christian Petzold. Keep it light: join the notes under a curve, and play the ones with dots short.',
    phrases: [
      { score: 'D5:q G4:e!( A4 B4 C5 | D5:q!) G4!stacc G4!stacc | E5 C5:e!( D5 E5 F#5 | G5:q!) G4!stacc G4!stacc', left: 'G3+B3+D4:h A3:q | B3:h. | C4 | B3' },
      { score: 'C5:q D5:e C5 B4 A4 | B4:q C5:e B4 A4 G4 | F#4:q G4:e A4 B4 G4 | A4:h.', left: 'A3:h. | G3 | D4:q B3 G3 | D4:q D3:e C4 B3 A3' }],
    bpm: 88, options: { key: 'G', time: '3/4' },
    extra: [tune('Right hand alone, first line.', 'D5:q G4:e A4 B4 C5 | D5:q G4 G4 | E5 C5:e D5 E5 F#5 | G5:q G4 G4', { key: 'G', time: '3/4' })] })),
  lesson('u17-l2', 'Für Elise', 'Elise', 'Beethoven’s most famous little piece.', () => song({
    title: 'Für Elise', text: 'Beethoven wrote this around 1810. It rocks between E and D sharp, then falls into A minor. The pp under the staff means very quiet, so let it whisper.',
    phrases: ['E5:s!pp D#5 | E5 D#5 E5 B4 D5 C5 | A4:e r:s C4 E4 A4 | B4:e r:s E4 G#4 B4 | C5:e',
              { score: 'r:s E4 E5 D#5 | E5 D#5 E5 B4 D5 C5 | A4:e r:s C4 E4 A4 | B4:e r:s E4 C5 B4 | A4:e', pickup: 1 }],
    bpm: 80, options: { time: '3/8', pulse: 0.5, pickup: 0.5 },
    extra: [
      leftTune('The left hand: A minor, then E.', 'A2:s E3 A3 r r:e | E2:s E3 G#3 r r:e', { time: '3/8', pulse: 0.5, bpm: 80 }),
      tune('Passing the ripple between hands.', 'A4:e r:s C4 E4 A4', { left: 'A2:s E3 A3 r r:e', time: '3/8', pulse: 0.5, bpm: 80 }),
      tune('The same ripple on an E chord.', 'B4:e r:s E4 G#4 B4', { left: 'E2:s E3 G#3 r r:e', time: '3/8', pulse: 0.5, bpm: 80 })] })),
  lesson('u17-l3', 'Bach’s Prelude in C', 'Bach', 'An endless ripple from The Well-Tempered Clavier.', () => song({
    title: 'Prelude in C', text: 'Each half bar is one chord, broken into eight notes. Your left hand plays the first two and your right hand plays the rest. Think in chords, not single notes.',
    phrases: [twice('C4 E4 G4 C5 E5 G4 C5 E5'), twice('C4 D4 A4 D5 F5 A4 D5 F5'), twice('B3 D4 G4 D5 F5 G4 D5 F5'), twice('C4 E4 G4 C5 E5 G4 C5 E5')],
    bpm: 50,
    extra: [quiz('Which chord do these notes make?', 'G7', ['C', 'Dm7'], 'The notes are B, D, G, F: a G7 chord with B at the bottom.', { score: 'B3+D4+G4+D5+F5:w' })] })),
  lesson('u17-l4', 'Moonlight Sonata', '☾', 'Beethoven’s quiet triplets, four sharps deep.', () => song({
    title: 'Moonlight Sonata', text: 'The opening, with the left hand simplified to single low notes. It’s in C sharp minor, with four sharps: F, C, G and D. Play it slowly and evenly. The pp under the staff means very quiet.',
    phrases: [
      { score: 'G#3:et!pp C#4 E4 G#3 C#4 E4 G#3 C#4 E4 G#3 C#4 E4', left: 'C#3:w' },
      { score: 'G#3:et C#4 E4 G#3 C#4 E4 G#3 C#4 E4 G#3 C#4 E4', left: 'B2:w' },
      { score: 'A3:et C#4 E4 A3 C#4 E4 A3 D4 F#4 A3 D4 F#4', left: 'A2:h F#2' },
      { score: 'G#3:et B#3 F#4 G#3 C#4 E4 G#3 C#4 D#4 F#3 B#3 D#4', left: 'G#2:h G#2' }],
    bpm: 50, options: { key: 'E' },
    extra: [quiz('Which piano key is B sharp?', 'The same key as C', ['The same key as B', 'The same key as B♭'], 'A sharp moves you one key right. There’s no black key right of B, so B sharp is the C key.')] })),
]);
