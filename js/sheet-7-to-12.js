/* sheet-7-to-12.js — the Sheet Music path, Units 7 to 12: intervals, chords,
   expression, tempo words, repeats, and reading a whole page.
   See builders.js for what the helpers do, and score.js for the signs. */

/* ---------- Unit 7: intervals ---------- */

const INTERVAL_NAMES = ['', 'Unison', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Octave'];
const whiteAbove = (name, letters) => { const step = pitch(name).step + letters; return LETTERS[step % 7] + Math.floor(step / 7); };
const a_ = word => (/^[aeiou]/i.test(word) ? 'an ' : 'a ') + word.toLowerCase();

// See two notes and say how many letters apart they are.
function nameInterval(numbers, clef = 'treble') {
  const n = pick(numbers), low = pick(clef === 'bass' ? ['G2', 'A2', 'B2', 'C3', 'D3'] : ['D4', 'E4', 'F4', 'G4', 'A4']), high = whiteAbove(low, n - 1);
  const letters = Array.from({ length: n }, (_, i) => pretty(whiteAbove(low, i))).join(', ');
  return quiz('What is this interval?', INTERVAL_NAMES[n], [], n === 1 ? 'Both notes are the same, so it’s a unison.' : `Count every letter, including both ends: ${letters}. That’s ${n}, so it’s ${a_(INTERVAL_NAMES[n])}.`,
    { score: pick([`${low} ${high}`, `${high} ${low}`, `${low}+${high}:w`]), clef, ...bare, fixed: [...numbers].sort((a, b) => a - b).map(i => INTERVAL_NAMES[i]), skill: 'intervals', remake: () => nameInterval(numbers, clef) });
}

// [letters up, half steps]
const EXACT = { 'Minor second': [1, 1], 'Major second': [1, 2], 'Minor third': [2, 3], 'Major third': [2, 4], 'Perfect fourth': [3, 5], 'Augmented fourth': [3, 6], 'Diminished fifth': [4, 6],
  'Perfect fifth': [4, 7], 'Minor sixth': [5, 8], 'Major sixth': [5, 9], 'Minor seventh': [6, 10], 'Major seventh': [6, 11], 'Perfect octave': [7, 12] };
// See two notes and name the interval exactly.
function exactInterval(names) {
  const answer = pick(names), [letters, semis] = EXACT[answer];
  const spelled = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4'].map(low => [low, above(low, letters, semis)]).filter(([, high]) => !/##|bb|[EB]#|[CF]b/.test(high));
  const [low, high] = pick(spelled);
  return quiz('What exactly is this interval?', answer, [], `${pretty(low)} up to ${pretty(high)} is ${letters + 1} letters and ${semis} half ${semis === 1 ? 'step' : 'steps'}: ${a_(answer)}.`,
    { score: pick([`${low} ${high}`, `${low}+${high}:w`]), ...bare, fixed: names, skill: 'intervals', remake: () => exactInterval(names) });
}

const sheet7 = unit('s7', 'Intervals', '#2f555a', [
  lesson('s7-l1', 'Counting intervals', '1–8', 'The distance between two notes has a number.', () => [
    info('What is an interval?', 'An interval is the distance between two notes. Count the letters, including both ends. C to E is C, D, E: three letters, so it’s a third.', { score: 'C4 E4', letters: true, ...bare }),
    quiz('C to G is what kind of interval?', 'A fifth', ['A fourth', 'A sixth'], 'C, D, E, F, G: five letters.', { score: 'C4 G4', ...bare }),
    info('The whole set', 'From C: unison, second, third, fourth, fifth, sixth, seventh, octave. An octave is eight letters, back to the same name.', { score: 'C4+C4 C4+D4 C4+E4 C4+F4 C4+G4 C4+A4 C4+B4 C4+C5', ...bare }),
    nameInterval([2, 3]),
    nameInterval([2, 3, 4]),
    quiz('How far is it from one C up to the next C?', 'An octave', ['A seventh', 'A second'], 'From one C to the next is eight letters: an octave.', { score: 'C4 C5', ...bare }),
    nameInterval([3, 4, 5]),
    quiz('F up to B is what kind of interval?', 'A fourth', ['A third', 'A fifth'], 'F, G, A, B: four letters. Always count both ends.', { score: 'F4 B4', ...bare }),
    nameInterval([5, 6, 7, 8]),
    quiz('What do you call two notes on the very same pitch?', 'A unison', ['An octave', 'A second'], 'Unison means “one sound”.', { score: 'G4 G4', ...bare }),
    nameInterval([2, 3, 4, 5], 'bass'),
    tune('Seconds, thirds, fourths and fifths, all from C.', 'C4 D4 C4 E4 | C4 F4 C4 G4'),
  ]),
  lesson('s7-l2', 'Seeing intervals', '3 5 7', 'Spot them by shape, without counting.', () => [
    info('Odd ones match', 'Thirds, fifths and sevenths go line to line, or space to space. A third skips to the very next line. A fifth skips one line. A seventh skips two.', { score: 'E4+G4 E4+B4 E4+D5 _ F4+A4 F4+C5 F4+E5', ...bare }),
    info('Even ones mix', 'Seconds, fourths, sixths and octaves go from a line to a space, or a space to a line.', { score: 'E4+F4 E4+A4 E4+C5 E4+E5', ...bare }),
    quiz('Both notes are on lines. Which of these could it be?', 'A fifth', ['A fourth', 'A sixth'], 'Line to line is always an odd number: third, fifth or seventh.'),
    nameInterval([3, 5]),
    which('Which one is a third?', 'Third', { Third: { score: 'G4+B4:w', ...bare }, Fourth: { score: 'G4+C5:w', ...bare }, Fifth: { score: 'G4+D5:w', ...bare } }, 'A third goes from a line to the very next line, or a space to the very next space.', { skill: 'intervals' }),
    nameInterval([2, 4]),
    which('Which one is an octave?', 'Octave', { Sixth: { score: 'E4+C5:w', ...bare }, Seventh: { score: 'E4+D5:w', ...bare }, Octave: { score: 'E4+E5:w', ...bare } }, 'In an octave, one note is on a line and the other is in a space. The seventh matches, and the sixth is narrower.', { skill: 'intervals' }),
    nameInterval([4, 5, 6]),
    info('Side by side or stacked', 'Played one after the other, it’s a melodic interval. Played together, it’s a harmonic interval. The number is the same either way.', { score: 'C4 G4 C4+G4:h', ...bare }),
    quiz('What do you call an interval whose notes are played together?', 'Harmonic', ['Melodic', 'Chromatic'], 'Harmonic means together, like harmony. Melodic means in turn, like a melody.', { score: 'D4+F4:w', ...bare }),
    nameInterval([2, 3, 4, 5, 6, 7, 8]),
    tune('Harmonic thirds. Look for matching lines and spaces.', 'C4+E4 D4+F4 E4+G4 D4+F4 | C4+E4:w'),
    nameInterval([3, 4, 5, 6, 7], 'bass'),
  ]),
  lesson('s7-l3', 'Major, minor, perfect', 'M m P', 'Two intervals with the same number can still sound different.', () => [
    info('Counting half steps', 'C to E and D to F are both thirds, but C to E is 4 half steps and D to F is only 3. The bigger one is major. The smaller one is minor.', { score: 'C4+E4:h D4+F4', ...bare, letters: true }),
    quiz('How many half steps are in a major third?', '4', ['3', '5'], 'C to E: C sharp, D, D sharp, E. That’s 4.', { score: 'C4 E4', ...bare, fixed: ['3', '4', '5'] }),
    exactInterval(['Minor third', 'Major third']),
    info('Seconds, thirds, sixths, sevenths', 'These four come in major and minor. Minor is always one half step smaller. In half steps: seconds are 1 or 2, thirds 3 or 4, sixths 8 or 9, sevenths 10 or 11.', { score: 'C4+Db4 C4+D4 C4+Eb4 C4+E4 C4+Ab4 C4+A4 C4+Bb4 C4+B4', ...bare }),
    exactInterval(['Minor second', 'Major second']),
    quiz('How do you turn a major interval into a minor one?', 'Make it a half step smaller', ['Make it a half step bigger', 'Move both notes up a half step'], 'Minor is one half step smaller than major.'),
    exactInterval(['Minor sixth', 'Major sixth']),
    info('Perfect intervals', 'Unisons, fourths, fifths and octaves are called perfect. A perfect fourth is 5 half steps, a perfect fifth is 7, and an octave is 12.', { score: 'C4+F4:h C4+G4 C4+C5', ...bare }),
    exactInterval(['Perfect fourth', 'Perfect fifth', 'Perfect octave']),
    quiz('Which of these can be major or minor?', 'A sixth', ['A fifth', 'A fourth'], 'Seconds, thirds, sixths and sevenths are major or minor. Fourths and fifths are perfect.'),
    info('A shortcut', 'Start on the lower note and go up whole, whole, half, whole, whole, whole, half. That’s its major scale. If the upper note is in it, the interval is major or perfect. A half step smaller than a major one is minor.', { score: 'C4 D4 E4 F4 | G4 A4 B4 C5' }),
    exactInterval(['Minor third', 'Major third', 'Perfect fourth', 'Perfect fifth']),
    exactInterval(['Minor seventh', 'Major seventh']),
  ]),
  lesson('s7-l4', 'Stretched and flipped', 'TT', 'Augmented, diminished, inverted and extra wide.', () => [
    info('Augmented and diminished', 'Stretch a perfect or major interval by a half step and it’s augmented. Shrink a perfect or minor one and it’s diminished. Here are a perfect, an augmented and a diminished fifth.', { score: 'C4+G4:h C4+G#4 C4+Gb4', ...bare }),
    quiz('A perfect fifth is made one half step smaller. What is it now?', 'Diminished', ['Minor', 'Augmented'], 'Perfect intervals never become minor. One step smaller is diminished.', { score: 'C4+Gb4:w', ...bare }),
    info('The tritone', 'An augmented fourth and a diminished fifth are both 6 half steps, exactly half an octave. It’s called a tritone, and it sounds restless.', { score: 'F4+B4:h B4+F5', ...bare }),
    quiz('How many half steps are in a tritone?', '6', ['5', '7'], 'It’s one more than a perfect fourth and one less than a perfect fifth.', { score: 'F4+B4:w', ...bare, fixed: ['5', '6', '7'] }),
    exactInterval(['Perfect fourth', 'Augmented fourth']),
    exactInterval(['Perfect fifth', 'Diminished fifth']),
    info('Spelling decides the name', 'C to F sharp is a fourth, and C to G flat is a fifth. They’re the same two keys, but count the letters, not the keys.', { score: 'C4+F#4:h C4+Gb4', ...bare, letters: true }),
    quiz('C up to G sharp uses the same keys as C up to A flat. Is C to G sharp a fifth or a sixth?', 'A fifth', ['A sixth'], 'C, D, E, F, G is five letters, so it’s an augmented fifth.', { score: 'C4+G#4:w', ...bare, fixed: ['A fifth', 'A sixth'] }),
    info('Turning it over', 'Move the lower note up an octave and you invert the interval. The two numbers always add up to nine: a third becomes a sixth, and a fourth becomes a fifth. Major and minor swap, and perfect stays perfect.', { score: 'C4+E4:h E4+C5 | C4+F4 F4+C5' }),
    quiz('You invert a third. What do you get?', 'A sixth', ['A fourth', 'A fifth'], 'An interval and its inversion add up to 9, and 9 − 3 = 6.', { score: 'C4+E4:h E4+C5', ...bare }),
    quiz('A major interval, turned upside down, becomes…', 'Minor', ['Major', 'Perfect'], 'Major and minor swap. Perfect stays perfect.'),
    info('Wider than an octave', 'Keep counting past 8: a ninth, a tenth, and so on. These are compound intervals. A tenth is an octave plus a third.', { score: 'C4+D5:h C4+E5', ...bare }),
    quiz('What is an octave plus a second called?', 'A ninth', ['A tenth', 'An eighth'], 'Count the letters from C up to the D past the next C: nine.', { score: 'C4 D5', ...bare }),
  ]),
]);

/* ---------- Unit 8: chords on the page ---------- */

const ROOTS = [['C4', 'major'], ['D4', 'minor'], ['E4', 'minor'], ['F4', 'major'], ['G4', 'major'], ['A4', 'minor']];
const chordPicture = (...args) => ({ score: stack(...args) + ':w', ...bare });

// Which position is this chord in?
function nameInversion() {
  const [root, kind] = pick(ROOTS.slice(0, 5)), turn = pick([0, 1, 2]);
  return quiz('Is this chord in root position, or turned over?', ['Root position', 'First inversion', 'Second inversion'][turn], [],
    ['It’s stacked evenly in skips, like a snowman: root position.', 'The wider gap is at the top, so the third is on the bottom: first inversion.', 'The wider gap is at the bottom, so the fifth is on the bottom: second inversion.'][turn],
    { ...chordPicture(root, kind, turn), fixed: ['Root position', 'First inversion', 'Second inversion'], skill: 'read-chords', remake: nameInversion });
}

const sheet8 = unit('s8', 'Chords on the page', '#3a5f4c', [
  lesson('s8-l1', 'Triads', '1 3 5', 'Three notes stacked like a snowman.', () => [
    info('What a triad looks like', 'Notes stacked on one stem are played together: a chord. The simplest is a triad, three notes stacked in thirds. They sit all on lines or all in spaces, like a snowman.', { score: 'C4+E4+G4:h D4+F4+A4 | E4+G4+B4 F4+A4+C5' }),
    quiz('How do you play notes that are stacked on one stem?', 'All at the same time', ['From bottom to top', 'Only the top one'], 'A stack means together.', chordPicture('F4')),
    info('Root, third, fifth', 'The bottom note gives a snowman chord its name. It’s the root. The middle note is the third and the top one is the fifth, counted up from the root.', { score: 'C4 E4 G4 C4+E4+G4', letters: true, ...bare }),
    quiz('In this chord, what is the bottom note called?', 'The root', ['The third', 'The fifth'], 'In a snowman shape, the bottom note is the root.', chordPicture('G4')),
    readChord([['C4'], ['F4'], ['G4']]),
    playStack([['C4'], ['F4'], ['G4']]),
    info('Major or minor', 'From the root to the third is 4 half steps in a major chord and 3 in a minor one. A small m means minor: D to F is 3, so this is Dm.', { score: 'C4+E4+G4:h D4+F4+A4', ...bare }),
    quiz('What makes a chord minor?', 'A minor third above the root', ['A minor fifth above the root', 'A lower root'], 'The third decides: 4 half steps is major, 3 is minor.', chordPicture('D4', 'minor')),
    readChord(ROOTS),
    playStack(ROOTS),
    which('Which chord is a triad in snowman shape?', 'Snowman', { Snowman: { score: 'F4+A4+C5:w', ...bare }, 'Uneven gaps': { score: 'E4+A4+C5:w', ...bare }, 'Only two notes': { score: 'F4+C5:w', ...bare } }, 'A snowman has three notes, all in spaces or all on lines, with even gaps.'),
    readChord([['C3'], ['F3'], ['G2'], ['A2', 'minor']], 'bass'),
    tune('Snowmen in a row.', 'C4+E4+G4:h F4+A4+C5 | G4+B4+D5 C4+E4+G4'),
  ]),
  lesson('s8-l2', 'Inversions', 'C/E', 'The same three notes, with a different one at the bottom.', () => [
    info('When the snowman breaks', 'Move the bottom note to the top and the gaps become uneven. It’s still the same chord, turned over. First inversion has the third at the bottom. Second inversion has the fifth.', { score: `${stack('C4')}:h ${stack('C4', 'major', 1)} | ${stack('C4', 'major', 2)}:w` }),
    nameInversion(),
    info('Find the gap', 'An inversion has one wider gap, a fourth. The note at the top of that gap is the root. Here the gap is G to C, so it’s a C chord.', { score: `${stack('C4', 'major', 1)}:w`, ...bare }),
    quiz('In an inversion, how do you find the root?', 'It’s the top note of the wide gap', ['It’s always at the bottom', 'It’s always in the middle'], 'The wide gap is a fourth, and the root is the note on top of it.', chordPicture('F4', 'major', 1)),
    nameInversion(),
    info('Slash chords', 'C/E means a C chord with E at the bottom. The letter after the slash is the lowest note.', { score: `C4+E4+G4:h!@C E4+G4+C5!@C/E | G4+C5+E5:w!@C/G` }),
    quiz('What does G/B mean?', 'A G chord with B at the bottom', ['A B chord with G at the bottom', 'Either G or B'], 'Chord first, then the bass note.', { score: `${stack('G3', 'major', 1)}:w!@G/B`, ...bare }),
    readChord([['C4', 'major', 1], ['G4', 'major', 1], ['F4', 'major', 1]]),
    readChord([['C4', 'major', 1], ['C4', 'major', 2], ['F4', 'major', 2], ['G3', 'major', 1]]),
    playStack([['C4', 'major', 1], ['C4', 'major', 2], ['G3', 'major', 1], ['F3', 'major', 2]]),
    tune('Smooth changes, thanks to inversions.', 'C4+E4+G4:h C4+F4+A4 | B3+D4+G4 C4+E4+G4'),
    which('Which one is a C chord in second inversion?', 'Second inversion', { 'Root position': chordPicture('C4'), 'First inversion': chordPicture('C4', 'major', 1), 'Second inversion': chordPicture('C4', 'major', 2) }, 'Second inversion has the fifth, G, at the bottom. The wide gap is at the bottom too.'),
  ]),
  lesson('s8-l3', 'Chord symbols', 'G7', 'Letters above the staff, and the notes they stand for.', () => [
    info('Lead sheets', 'Pop and jazz music often shows just the tune, with chord symbols above. You play the tune, and make up a left hand from the symbols.', { score: 'E4!@C G4 E4:h | F4:q!@F A4 F4:h | D4:q!@G G4 F4 D4 | C4:w!@C' }),
    quiz('In a lead sheet, what does a C above the staff tell you?', 'Play a C chord there', ['Play only the note C', 'Start again from C'], 'Letters above the staff are chord symbols.', { score: 'E4!@C G4 E4:h' }),
    quiz('Which chord does the symbol Cm stand for?', 'C minor', ['C major', 'Only the note C'], 'A small m means minor. A letter alone means major.'),
    info('Seventh chords', 'Add one more third on top for a seventh chord, four notes in all. G7 is G, B, D, F. Cmaj7 is C, E, G, B. Dm7 is D, F, A, C.', { score: `${stack('G4', 'dom7')}:h!@G7 ${stack('C4', 'maj7')}!@Cmaj7 | ${stack('D4', 'min7')}:w!@Dm7` }),
    readChord([['G4', 'dom7'], ['C4', 'maj7'], ['D4', 'min7'], ['G4']]),
    quiz('How many different notes are in a seventh chord?', 'Four', ['Three', 'Seven'], 'Root, third, fifth and seventh.', chordPicture('D4', 'min7')),
    info('Three sevenths', 'C7 has a minor seventh on a major chord. Cmaj7 has a major seventh on a major chord. Cm7 has a minor seventh on a minor chord.', { score: `${stack('C4', 'dom7')}:h!@C7 ${stack('C4', 'maj7')}!@Cmaj7 | ${stack('C4', 'min7')}:w!@Cm7` }),
    readChord([['C4', 'dom7'], ['C4', 'maj7'], ['C4', 'min7']]),
    info('Other symbols', 'dim is diminished: two minor thirds. aug or + is augmented: two major thirds. sus4 swaps the third for a fourth, so it’s neither major nor minor.', { score: `${stack('C4', 'dim')}:h!@Cdim ${stack('C4', 'aug')}!@Caug | ${stack('C4', 'sus4')}:w!@Csus4` }),
    readChord([['C4', 'dim'], ['C4', 'aug'], ['C4', 'sus4'], ['C4', 'minor']]),
    quiz('What does “sus4” swap out?', 'The third, for a fourth', ['The fifth, for a fourth', 'The root, for a fourth'], 'C, F, G instead of C, E, G.', chordPicture('C4', 'sus4')),
    tune('Play the symbols in the left hand, as whole chords.', 'E4!@C G4 E4:h | D4:q!@G G4 D4:h', { left: 'C3+E3+G3:w | G2+B2+D3' }),
    playStack([['G4', 'dom7'], ['C4', 'maj7'], ['D4', 'min7']]),
  ]),
  lesson('s8-l4', 'Numbers and spread chords', 'IV', 'Roman numerals, broken chords and the wavy line.', () => [
    info('Roman numerals', 'Number the notes of the scale and build a chord on each. Capitals are major, small letters are minor. In C major: I is C, ii is Dm, iii is Em, IV is F, V is G, vi is Am.', { score: 'C4+E4+G4 D4+F4+A4 E4+G4+B4 F4+A4+C5 | G4+B4+D5 A4+C5+E5 G4+B4+D5:h' }),
    quiz('In C major, which chord is IV?', 'F', ['G', 'D minor'], 'C, D, E, F: the fourth note is F, and capitals mean major.'),
    quiz('What does a small numeral such as vi mean?', 'A minor chord', ['A quiet chord', 'A short chord'], 'Small letters are minor. Capitals are major.'),
    quiz('In G major, which chord is V?', 'D', ['C', 'E minor'], 'G, A, B, C, D: the fifth note is D.', { score: 'G4+B4+D5:h D4+F#4+A4', key: 'G', ...bare }),
    info('The odd one out', 'The chord on the seventh note is diminished. It’s written vii with a small circle: vii°. In C major that’s B, D, F.', { score: 'B3+D4+F4:w', ...bare }),
    info('Cadences', 'Phrases end with a cadence, a pair of chords like punctuation. V to I is a full stop. Ending on V is a comma. IV to I is the “Amen” ending.', { score: 'G3+B3+D4:h G3+C4+E4 | C4+F4+A4 C4+E4+G4' }),
    quiz('Which pair of chords sounds most finished?', 'V to I', ['I to V', 'ii to V'], 'V to I comes home. It’s called a perfect, or authentic, cadence.'),
    info('Arpeggios', 'A chord played one note after another is broken, or an arpeggio. It’s written out as separate notes.', { score: 'C4:e E4 G4 C5 G4 E4 C4:q' }),
    tune('An arpeggio. It’s all one chord.', 'C4:e E4 G4 C5 G4 E4 C4:q'),
    info('The wavy line', 'A wavy line before a chord means roll it: play the notes quickly from the bottom up, and hold them all.', { score: 'C4+E4+G4+C5:h!arp C4+F4+A4+C5!arp | C4+E4+G4+C5:w!arp' }),
    quiz('What does the wavy line in front of a chord mean?', 'Roll it from the bottom up', ['Shake the notes', 'Play it very quietly'], 'It’s like strumming a harp: bottom to top, quickly.', { score: 'C4+E4+G4+C5:w!arp', ...bare }),
    quiz('Which chord does this arpeggio spell?', 'F', ['C', 'A minor'], 'F, A, C: an F chord.', { score: 'F4:e A4 C5 A4 F4:h' }),
    tune('Two chords, broken.', 'G4:e B4 D5 B4 G4 B4 D5:q | C4:e E4 G4 E4 C4:h'),
  ]),
]);

/* ---------- Unit 9: expression ---------- */

const DYNAMICS = [['pp', 'very quiet'], ['p', 'quiet'], ['mp', 'fairly quiet'], ['mf', 'fairly loud'], ['f', 'loud'], ['ff', 'very loud']];
const SCALE_TUNE = 'C4 D4 E4 F4 G4 A4 B4 C5';
const marked = (...signs) => SCALE_TUNE.split(' ').map((n, i) => n + (signs[i] ? '!' + signs[i] : '')).join(' ');
const every = sign => ({ score: 'C4 E4 G4 E4'.split(' ').map(n => n + '!' + sign).join(' '), ...bare });

// Hear a tune, then pick the version you heard.
const heardWhich = (prompt, options, why) => {
  const answer = pick(Object.keys(options));
  return which(prompt, answer, options, why[answer], { heard: options[answer], skill: 'ear-signs', remake: () => heardWhich(prompt, options, why) });
};
// Which of these dynamics is louder?
function louder() {
  const [a, b] = shuffle(DYNAMICS).slice(0, 2), answer = DYNAMICS.indexOf(a) > DYNAMICS.indexOf(b) ? a : b;
  return quiz(`Which is louder: ${a[0]} or ${b[0]}?`, answer[0], [], 'From quietest to loudest: pp, p, mp, mf, f, ff.', { fixed: [a[0], b[0]], skill: 'sheet-words', remake: louder });
}

const sheet9 = unit('s9', 'How to play it', '#5f4a39', [
  lesson('s9-l1', 'Loud and quiet', 'p f', 'Letters under the staff that set the volume.', () => [
    info('Dynamics', 'Letters below the staff tell you how loud to play. They come from Italian. p is piano, quiet. f is forte, loud. Each lasts until you see a new one.', { score: 'C4!p E4 G4 E4 | C4!f E4 G4 E4 | C4:w' }),
    quiz('What does f mean under the staff?', 'Loud', ['Fast', 'Play the note F'], 'f is for forte, Italian for loud.', { score: 'C4!f E4 G4:h' }),
    info('The middle', 'm stands for mezzo, or “half”. mp is mezzo piano, fairly quiet. mf is mezzo forte, fairly loud. If nothing is written, mf is a good guess.', { score: 'C4!mp E4 G4 E4 | C4!mf E4 G4 E4' }),
    term(DYNAMICS.slice(1, 5)),
    info('The ends', 'Double the letter for more. pp is pianissimo, very quiet. ff is fortissimo, very loud. You may even see ppp or fff.', { score: 'C4!pp E4 G4 E4 | C4!ff E4 G4 E4' }),
    term(DYNAMICS),
    louder(),
    louder(),
    spot('Tap the note where the music turns quiet.', 'C4!f E4 G4 E4 | F4 A4!p F4 D4', 5, 'The p sits under the note where the quiet part starts.'),
    spot('How long does a dynamic last? Tap the last note that’s still loud.', 'C4!f D4 E4 F4 | G4 F4!p E4 D4', 4, 'The f lasts until the p replaces it, so the note just before the p is still loud.'),
    heardWhich('Listen. Which one did you hear?', { 'Quiet, then loud': { score: 'C4!p D4 E4 F4 | G4!ff F4 E4 D4' }, 'Loud, then quiet': { score: 'C4!ff D4 E4 F4 | G4!p F4 E4 D4' } }, { 'Quiet, then loud': 'It started at p and jumped to ff.', 'Loud, then quiet': 'It started at ff and dropped to p.' }),
    quiz('The word “pianoforte” is the piano’s full name. What does it mean?', 'Quiet-loud', ['Small keyboard', 'Strong strings'], 'The piano was special because it could play both quietly and loudly.'),
  ]),
  lesson('s9-l2', 'Changing the volume', '<', 'Hairpins, words and sudden accents.', () => [
    info('Getting louder', 'This long opening wedge is a hairpin. It means get louder bit by bit. The word for that is crescendo, or cresc.', { score: marked('p,<', '', '', '', '', '', '', 'f,]'), ...bare }),
    info('Getting quieter', 'A closing hairpin means get quieter bit by bit: diminuendo, dim., or decrescendo.', { score: 'C5!f,> B4 A4 G4 F4 E4 D4 C4!p,]', ...bare }),
    which('Which one means “get louder bit by bit”?', 'Crescendo', { Crescendo: { score: 'C4!< D4 E4 F4!]', ...bare }, Diminuendo: { score: 'C4!> D4 E4 F4!]', ...bare } }, 'It starts narrow and opens out, like the sound growing.'),
    heardWhich('Listen. Which one did you hear?', { Crescendo: { score: marked('pp,<', '', '', '', '', '', '', 'ff,]'), ...bare }, Diminuendo: { score: marked('ff,>', '', '', '', '', '', '', 'pp,]'), ...bare } }, { Crescendo: 'It grew from very quiet to very loud.', Diminuendo: 'It faded from very loud to very quiet.' }),
    term([['Crescendo', 'get louder bit by bit'], ['Diminuendo', 'get quieter bit by bit'], ['Forte', 'loud'], ['Piano', 'quiet']]),
    quiz('Which word means the same as diminuendo?', 'Decrescendo', ['Crescendo', 'Fortissimo'], 'Both mean get quieter bit by bit.'),
    info('One strong note', 'sfz, or sf, is sforzando: hit this one note suddenly hard. Then go back to how loud you were. For a whole passage, subito means suddenly: subito f is suddenly loud.', { score: 'C4!p D4 E4!sfz D4 | C4 D4 E4 D4' }),
    quiz('What does sfz do?', 'Makes one note suddenly strong', ['Makes the rest of the piece loud', 'Makes the music speed up'], 'It only affects the note it’s under.', { score: 'C4 D4 E4!sfz D4' }),
    info('Loud, then quiet at once', 'fp is fortepiano: start the note loud, then be quiet straight away.', { score: 'C4!fp D4 E4 D4 | C4 D4 C4:h' }),
    quiz('You see p, then a hairpin opening, then f. What do you do?', 'Grow from quiet to loud', ['Jump from quiet to loud', 'Fade from loud to quiet'], 'The hairpin joins the two dynamics smoothly.', { score: 'C4!p,< D4 E4 F4 | G4:w!f,]' }),
    quiz('What does “subito p” mean?', 'Suddenly quiet', ['Slowly getting quiet', 'Always quiet'], 'Subito is Italian for suddenly.'),
    term([['sfz', 'one suddenly strong note'], ['fp', 'loud, then quiet at once'], ['cresc.', 'get louder bit by bit'], ['dim.', 'get quieter bit by bit']]),
  ]),
  lesson('s9-l3', 'Touch', '·', 'Dots, dashes and wedges that shape each note.', () => [
    info('Staccato', 'A dot above or below a note means play it short and crisp, then let go. It’s not the same as a dot beside a note, which makes it longer.', { score: 'C4!stacc E4!stacc G4!stacc E4!stacc | C4!stacc E4!stacc G4:h' }),
    which('Which note is staccato?', 'Staccato', { Staccato: { score: 'G4!stacc', ...bare }, 'Dotted note': { score: 'G4:q.', ...bare } }, 'The staccato dot goes above or below the head. A dot beside the head makes the note longer.'),
    quiz('What does a dot under a note’s head mean?', 'Play it short', ['Hold it longer', 'Play it louder'], 'Under or over the head is staccato: short. Beside it means longer.', { score: 'G4!stacc', ...bare }),
    info('Accent', 'This wedge is an accent. Play that note with more weight than the ones around it.', { score: 'C4 D4 E4!accent D4 | C4 D4!accent E4 D4' }),
    info('Tenuto and marcato', 'A short dash is tenuto: hold the note for its full length and lean on it gently. A pointed hat is marcato: a strong, separate accent.', { score: 'C4!ten E4!ten G4!ten E4!ten | C4!marc E4!marc G4:h!marc' }),
    which('Which one shows an accent?', 'Accent', { Accent: every('accent'), Tenuto: every('ten'), Staccato: every('stacc') }, 'An accent is a small sideways wedge.'),
    which('Which one shows tenuto?', 'Tenuto', { Marcato: every('marc'), Tenuto: every('ten'), Staccato: every('stacc') }, 'Tenuto is a short flat dash.'),
    spot('Tap the note with the accent.', 'C4!stacc E4 G4!accent E4!ten | F4!stacc A4 F4:h', 2, 'The accent is the sideways wedge.'),
    info('Legato', 'Legato is the opposite of staccato: smooth and joined, with no gaps. A curve over the notes shows it. How notes are touched and joined is called articulation.', { score: 'C4!( D4 E4 F4 | G4:h!) G4:q!stacc G4!stacc' }),
    heardWhich('Listen. How was it played?', { Staccato: { score: 'C4!stacc D4!stacc E4!stacc F4!stacc G4!stacc', ...bare }, 'Smooth and joined': { score: 'C4!( D4 E4 F4 G4!)', ...bare } }, { Staccato: 'The notes were short, with gaps between them.', 'Smooth and joined': 'Each note ran into the next with no gap.' }),
    term([['Staccato', 'short and crisp'], ['Tenuto', 'held for its full length'], ['Accent', 'played with more weight'], ['Legato', 'smooth and joined']]),
    quiz('What is the name for signs such as dots, dashes and accents on notes?', 'Articulation', ['Accidentals', 'Dynamics'], 'Articulation is how each note is touched and joined.'),
    tune('Short notes. Lift quickly after each one.', 'C4!stacc E4!stacc G4!stacc E4!stacc | F4!stacc D4!stacc C4:h!ten'),
  ]),
  lesson('s9-l4', 'Slurs, pauses, pedal', '⌒', 'Curves that join, a sign that waits, and the pedal.', () => [
    info('Slurs', 'A curve over different notes is a slur. Play them legato, smoothly joined, with no gaps. Lift gently at the end.', { score: 'C4!( D4 E4 F4!) | G4!( F4 E4 D4!) | C4:w' }),
    info('Slur or tie?', 'They look alike. A tie joins two notes of the same pitch, and you play only once. A slur joins different pitches, and you play them all.', { score: 'G4:h!~ G4 | G4!( E4!)' }),
    quiz('Is this curve a tie or a slur?', 'A tie', ['A slur'], 'Both notes are the same, so it’s a tie: one long note.', { score: 'A4:h!~ A4', ...bare, fixed: ['A tie', 'A slur'] }),
    quiz('Is this curve a tie or a slur?', 'A slur', ['A tie'], 'The notes are different, so it’s a slur: play them all, joined.', { score: 'A4:h!( C5!)', ...bare, fixed: ['A tie', 'A slur'] }),
    info('Phrases', 'A long curve over several bars marks a phrase, a musical sentence. Take a tiny breath where it ends.', { score: 'E4!( D4 C4 D4 | E4 E4 E4:h!) | D4:q!( D4 E4 D4 | C4:w!)' }),
    tune('One smooth phrase.', 'C4!( E4 G4 E4 | F4 D4 C4:h!)'),
    info('The fermata', 'An arc with a dot, sometimes called a bird’s eye, means pause here. Hold the note longer than written. You choose how long.', { score: 'C4 D4 E4:h!ferm | D4:q E4 C4:h' }),
    quiz('What does this sign over the note mean?', 'Pause: hold it longer', ['Play it short', 'Stop the piece'], 'It’s a fermata. The beat waits while you hold.', { score: 'G4:w!ferm', ...bare }),
    info('The pedal', 'Ped. means press the right-hand pedal, so the notes ring on. The star means lift it. Modern scores often use a line with a hook at each end instead.', { score: 'C4!ped E4 G4 C5 | E5:w!*' }),
    quiz('What does the star after “Ped.” mean?', 'Lift the pedal', ['Press the pedal harder', 'Play with feeling'], 'Ped. is down, and the star is up.', { score: 'C4!ped E4 G4 C5!*' }),
    term([['Fermata', 'pause and hold'], ['Slur', 'join different notes smoothly'], ['Tie', 'hold the same note on'], ['Phrase', 'a musical sentence']]),
    spot('Tap the note with the fermata.', 'C4 E4!stacc G4 A4!ferm | G4 F4 E4:h', 3, 'Look for the arc with a dot under it.'),
  ]),
]);

/* ---------- Unit 10: tempo and words ---------- */

const TEMPOS = [['Largo', 'very slow and broad'], ['Adagio', 'slow'], ['Andante', 'at a walking pace'], ['Moderato', 'at a medium speed'], ['Allegro', 'fast and lively'], ['Presto', 'very fast']];
const TEMPO_CHANGES = [['Ritardando', 'slow down bit by bit'], ['Accelerando', 'speed up bit by bit'], ['A tempo', 'back to the main speed'], ['Rubato', 'with flexible time']];
const MOODS = [['Dolce', 'sweetly'], ['Cantabile', 'in a singing style'], ['Espressivo', 'with expression'], ['Maestoso', 'majestically']];
const MOODS_2 = [['Grazioso', 'gracefully'], ['Scherzando', 'playfully'], ['Agitato', 'in a restless way'], ['Tranquillo', 'calmly']];
const LITTLE_WORDS = [['Poco', 'a little'], ['Molto', 'very'], ['Più', 'more'], ['Meno', 'less']];
const LITTLE_WORDS_2 = [['Sempre', 'always'], ['Subito', 'suddenly'], ['Con', 'with'], ['Senza', 'without']];

function faster() {
  const [a, b] = shuffle(TEMPOS).slice(0, 2), answer = TEMPOS.indexOf(a) > TEMPOS.indexOf(b) ? a : b;
  return quiz(`Which is faster: ${a[0]} or ${b[0]}?`, answer[0], [], 'From slow to fast: Largo, Adagio, Andante, Moderato, Allegro, Presto.', { fixed: [a[0], b[0]], skill: 'sheet-words', remake: faster });
}
const MARCH = 'G4 E4 G4 E4 | F4 D4 C4:h';

const sheet10 = unit('s10', 'Tempo and Italian words', '#6a3f4b', [
  lesson('s10-l1', 'How fast?', '♩=', 'Words and numbers that set the speed.', () => [
    info('Tempo', 'The word at the top left tells you the speed, or tempo. These words are usually Italian. Allegro is fast and lively.', { score: MARCH, tempo: 'Allegro', bpm: 144 }),
    info('Slow words', 'Adagio is slow. Largo is slower still, and broad. Andante is a comfortable walking pace.', { score: MARCH, tempo: 'Adagio', bpm: 60 }),
    term(TEMPOS.slice(0, 3)),
    info('Quick words', 'Moderato is a medium speed. Allegro is fast and lively. Presto is very fast.', { score: MARCH, tempo: 'Presto', bpm: 184 }),
    term(TEMPOS.slice(3)),
    faster(),
    term(TEMPOS),
    info('Metronome marks', 'A note with a number is exact. ♩ = 60 means sixty quarter notes a minute, one each second. A metronome ticks at that speed. BPM means beats per minute.', { score: MARCH, tempo: '♩ = 60', bpm: 60 }),
    quiz('♩ = 120 means…', '120 quarter notes a minute', ['120 bars in the piece', '120 seconds long'], 'The number is beats per minute. 120 is two each second.', { score: MARCH, tempo: '♩ = 120' }),
    heardWhich('Listen. Which tempo was it?', { Largo: { score: 'G4 E4 F4 D4', tempo: 'Largo', bpm: 50 }, Presto: { score: 'G4 E4 F4 D4', tempo: 'Presto', bpm: 190 } }, { Largo: 'It was very slow and broad.', Presto: 'It was very fast.' }),
    info('Small changes to a word', 'Endings soften or strengthen a word. Allegretto is a bit less fast than Allegro. Prestissimo is even faster than Presto.'),
    quiz('Which is slower, Allegro or Allegretto?', 'Allegretto', ['Allegro'], 'The ending -etto makes it smaller: a little allegro.', { fixed: ['Allegro', 'Allegretto'] }),
    faster(),
  ]),
  lesson('s10-l2', 'Changing speed', 'rit.', 'Slowing, hurrying and coming back.', () => [
    info('Slowing down', 'Ritardando, or rit., means slow down bit by bit. Pieces often do it at the end. Rallentando, or rall., means nearly the same.', { score: 'G4 F4 E4 D4 | E4!"rit. D4 C4 B3 | C4:w', bpm: 120 }),
    info('Speeding up', 'Accelerando, or accel., means get faster bit by bit.', { score: 'C4!"accel. D4 E4 F4 | G4 A4 B4 C5 | C5:w', bpm: 90 }),
    info('Back to normal', 'A tempo means go back to the speed you had before. You’ll often see it just after a rit.', { score: 'G4 F4 E4!"rit. D4 | C4!"a_tempo D4 E4 F4 | G4:w', bpm: 120 }),
    term(TEMPO_CHANGES.slice(0, 3)),
    heardWhich('Listen. Which one did you hear?', { 'rit.': { score: 'C5!"rit. B4 A4 G4 F4 E4 D4 C4', ...bare, bpm: 130 }, 'accel.': { score: 'C5!"accel. B4 A4 G4 F4 E4 D4 C4', ...bare, bpm: 90 } }, { 'rit.': 'It slowed down bit by bit.', 'accel.': 'It sped up bit by bit.' }),
    quiz('You’ve just slowed down for a rit. Then you see “a tempo”. What now?', 'Go back to the earlier speed', ['Slow down even more', 'Stop'], 'A tempo means “in time” again.', { score: 'E4!"rit. D4 C4 D4 | E4!"a_tempo F4 G4:h' }),
    quiz('Which one means nearly the same as ritardando?', 'Rallentando', ['Accelerando', 'Allegro'], 'Both mean slow down bit by bit.'),
    info('Rubato', 'Rubato means “robbed time”. You stretch some notes and hurry others, to play freely and with feeling. You’ll meet it a lot in Chopin.'),
    term(TEMPO_CHANGES),
    info('Più mosso and meno mosso', 'Mosso means moving. Più mosso is faster, “more moving”. Meno mosso is slower, “less moving”. These change at once, not bit by bit.'),
    quiz('What does “meno mosso” mean?', 'Slower', ['Faster', 'Louder'], 'Meno is less and mosso is moving: less moving, so slower.'),
    spot('Tap the note where you start to slow down.', 'C4 D4 E4 F4 | G4 F4!"rit. E4 D4 | C4:w', 5, 'The word rit. starts right above that note.'),
    term([['rit.', 'slow down bit by bit'], ['accel.', 'speed up bit by bit'], ['a tempo', 'back to the main speed']]),
  ]),
  lesson('s10-l3', 'Mood words', '♥', 'Words that describe the feeling.', () => [
    info('Words for the mood', 'Some words tell you how the music should feel. Dolce means sweetly. Cantabile means in a singing style, so let the tune stand out. Espressivo means with expression.', { score: 'E4!"dolce,p,( F4 G4 E4 | D4 E4 C4:h!)' }),
    term(MOODS.slice(0, 3)),
    info('Grand or tender', 'Maestoso means majestically: proud and steady, often with full chords.', { score: 'C4+E4+G4:h!f,"maestoso F4+A4+C5 | C4+E4+G4:w' }),
    term(MOODS),
    term(MOODS),
    info('Light or restless', 'Grazioso means gracefully. Scherzando means playfully, like a joke. Agitato is restless. Tranquillo is calm.', { score: 'G4!stacc,"scherzando E4!stacc G4!stacc C5!stacc | G4!stacc E4!stacc C4:h' }),
    term(MOODS_2),
    term(MOODS_2),
    quiz('Which word would suit a lullaby?', 'Tranquillo', ['Agitato', 'Maestoso'], 'Tranquillo means calmly.'),
    quiz('A march for a king would probably be marked…', 'Maestoso', ['Dolce', 'Scherzando'], 'Maestoso means majestically.'),
    info('Con: with', 'Con joins words together. Con brio is with energy. Con fuoco is with fire. Con moto is with movement.'),
    term([['Con brio', 'with energy'], ['Con fuoco', 'with fire'], ['Con moto', 'with movement']]),
    term([...MOODS, ...MOODS_2]),
  ]),
  lesson('s10-l4', 'Little words', 'poco', 'Small words that change the big ones, and words just for pianists.', () => [
    info('A little or a lot', 'Poco is a little. Molto is very. Più is more, and meno is less. So “poco rit.” is slow down a little, and “molto allegro” is very fast. Non troppo means not too much.', { score: 'G4 E4 D4!"poco_rit. B3 | C4:w', tempo: 'Molto allegro', bpm: 152 }),
    term(LITTLE_WORDS),
    quiz('What does “poco a poco cresc.” mean?', 'Get louder little by little', ['Get louder all at once', 'Get a little quieter'], 'Poco a poco means little by little.'),
    info('Always, suddenly, with, without', 'Sempre is always. Subito is suddenly. Con is with and senza is without. “Sempre staccato” means keep playing staccato. Simile, “similar”, means carry on as before.', { score: 'C4!stacc,"sempre_stacc. D4 E4 F4 | G4 F4 E4 D4' }),
    term(LITTLE_WORDS_2),
    quiz('What does “senza pedale” mean?', 'Without the pedal', ['With the pedal', 'Always use the pedal'], 'Senza is without.'),
    quiz('What does “molto espressivo” mean?', 'Very expressively', ['A little expressively', 'Without expression'], 'Molto is very.'),
    quiz('Allegro ma non troppo: “ma non troppo” means…', 'But not too much', ['As fast as you can', 'With feeling'], 'So it’s fast, but not too fast.'),
    info('Words for pianists', 'Una corda: press the left pedal, for a softer sound. Tre corde: let it go. M.d. is right hand and m.s. is left hand.', { score: 'E4!pp,"una_corda F4 G4 F4 | E4!"tre_corde D4 C4:h' }),
    term([['Una corda', 'press the soft pedal'], ['Tre corde', 'release the soft pedal'], ['M.d.', 'right hand'], ['M.s.', 'left hand']]),
    term([...LITTLE_WORDS, ...LITTLE_WORDS_2]),
    quiz('After a few staccato notes you see “simile”. What should you do?', 'Carry on the same way', ['Smile', 'Stop the staccato'], 'Simile means “similar”: keep doing what was marked before.', { score: 'C4!stacc D4!stacc E4!"simile F4 | G4 F4 E4 D4' }),
  ]),
]);

/* ---------- Unit 11: finding your way ---------- */

const REPEAT = '|: C4 E4 G4 E4 | F4 D4 C4:h :|';
const REPEAT_MIDDLE = 'C4 E4 G4:h |: F4:q A4 G4 E4 | D4 E4 C4:h :| G4:q E4 C4:h';
const ENDINGS = '|: C4 E4 G4 E4 | [1 F4 E4 D4:h :| [2 F4:q D4 C4:h';
const DA_CAPO = 'C4 E4 G4 E4 | F4 D4 C4:h!"Fine || G4:q A4 G4 F4 | E4 F4 D4:h!"D.C._al_Fine';
const DAL_SEGNO = 'C4 D4 E4:h | G4:q!segno A4 G4 E4 | F4 D4 C4:h!"Fine || D4:q E4 F4 D4 | E4 F4 D4:h!"D.S._al_Fine';
const CODA = 'C4 D4 E4 F4 | G4 E4 C4:h!coda,"To_Coda | D4:q E4 F4 D4 | E4 F4 D4:h!"D.C._al_Coda || E4:q!coda,"Coda D4 E4 D4 | C4:w';
const barOrder = (prompt, score, answer, others, why) => quiz(prompt, answer, others, why, { score, numbers: true, skill: 'sheet-roadmap' });

const sheet11 = unit('s11', 'Finding your way', '#474268', [
  lesson('s11-l1', 'Repeats', ':‖', 'Two dots that send you back.', () => [
    info('The repeat sign', 'Two dots beside a thick bar line mean go back and play it again, once. If there’s no other sign to go back to, start from the beginning.', { score: 'C4 E4 G4 E4 | F4 D4 C4:h :|', bars: [1, 2, 1, 2] }),
    quiz('What do the two dots by the last bar line mean?', 'Play it again', ['Play staccato', 'Pause'], 'Dots beside a bar line are a repeat sign.', { score: 'C4 E4 G4:h :|' }),
    tune('Play it, then repeat it.', 'C4 E4 G4 E4 | F4 D4 C4:h :|', { bars: [1, 2, 1, 2] }),
    info('Two signs facing each other', 'The dots always face the music to be repeated. If there’s a sign facing right, go back only as far as that.', { score: REPEAT_MIDDLE, bars: [1, 2, 3, 2, 3, 4], numbers: true }),
    barOrder('In what order do you play these bars?', REPEAT_MIDDLE, '1 2 3 2 3 4', ['1 2 3 1 2 3 4', '1 2 3 4'], 'The right-facing sign is at bar 2. So from the end of bar 3, go back to bar 2.'),
    tune('Follow the repeat signs.', REPEAT_MIDDLE, { bars: [1, 2, 3, 2, 3, 4] }),
    quiz('How many times in all do you play music inside repeat signs?', 'Twice', ['Once', 'Three times'], 'Once through, then once again, unless it says otherwise.', { score: REPEAT }),
    barOrder('In what order do you play these bars?', 'C4 D4 E4 F4 | G4 F4 E4:h :| D4:q E4 D4 B3 | C4:w', '1 2 1 2 3 4', ['1 2 3 4', '1 2 3 4 1 2'], 'There’s no right-facing sign, so go back to the very start.'),
    which('Which bar line sends you back?', 'Repeat', { Repeat: { score: 'C4 E4 G4:h :|' }, 'Final bar line': { score: 'C4 E4 G4:h' }, 'Double bar line': { score: 'C4 E4 G4:h ||' } }, 'Look for the two dots.'),
    inTime('Repeat it without stopping.', 'C4 E4 G4:h | F4:q D4 C4:h :|', 76, { bars: [1, 2, 1, 2] }),
    quiz('Which way do the dots of a repeat sign point?', 'Towards the music you repeat', ['Away from the music you repeat', 'Always to the right'], 'They face inwards, like hands holding the section.', { score: REPEAT }),
  ]),
  lesson('s11-l2', 'First and second endings', '1. 2.', 'The same music, with a new finish the second time.', () => [
    info('Two endings', 'Brackets with numbers show different endings. The first time, play the bar marked 1, and go back. The second time, skip it and play the bar marked 2.', { score: ENDINGS, bars: [1, 2, 1, 3], numbers: true }),
    barOrder('In what order do you play these bars?', ENDINGS, '1 2 1 3', ['1 2 3', '1 2 1 2 3'], 'First time: bars 1 and 2. Second time: bar 1, then jump to bar 3.'),
    quiz('On the second time through, what happens to the bar marked 1?', 'You skip it', ['You play it twice', 'You play it louder'], 'Go straight to the ending marked 2.', { score: ENDINGS }),
    tune('Play both endings.', ENDINGS, { bars: [1, 2, 1, 3] }),
    info('Also called volta brackets', 'You may hear “first-time bar” and “second-time bar”, or volta brackets. Volta is Italian for “time”.', { score: ENDINGS, bars: [1, 2, 1, 3] }),
    barOrder('In what order do you play these bars?', 'C4 D4 E4:h |: G4:q F4 E4 G4 | [1 F4 E4 D4:h :| [2 D4:q B3 C4:h', '1 2 3 2 4', ['1 2 3 1 2 4', '1 2 3 4'], 'The repeat starts at bar 2. The second time, skip bar 3 and play bar 4.'),
    tune('Watch where the repeat starts.', 'C4 D4 E4:h |: G4:q F4 E4 G4 | [1 F4 E4 D4:h :| [2 D4:q B3 C4:h', { bars: [1, 2, 3, 2, 4] }),
    quiz('Which bracket do you play last?', 'The one marked 2', ['The one marked 1', 'Neither'], 'The first ending sends you back. The second ending carries on.', { score: ENDINGS }),
    inTime('Both endings, in time.', '|: C4 E4 G4:h | [1 F4:q E4 D4:h :| [2 F4:q D4 C4:h', 76, { bars: [1, 2, 1, 3] }),
    spot('You’ve played the first ending and gone back. Tap the first note of the bar you jump to after bar 1.', '|: C4 E4 G4 E4 | [1 F4 E4 D4:h :| [2 A4:q D4 C4:h', 7, 'The second time through, skip the bracket marked 1 and go to the one marked 2.', { skill: 'sheet-roadmap' }),
  ]),
  lesson('s11-l3', 'D.C., D.S. and coda', 'D.C.', 'Bigger jumps around the page.', () => [
    info('D.C. al Fine', 'D.C. is da capo, “from the head”: go back to the very start. Fine, said “fee-nay”, means the end. So go back, and stop at Fine.', { score: DA_CAPO, bars: [1, 2, 3, 4, 1, 2], numbers: true }),
    barOrder('In what order do you play these bars?', DA_CAPO, '1 2 3 4 1 2', ['1 2 3 4', '1 2 3 4 3 4'], 'At D.C., go back to bar 1. Stop at Fine, the end of bar 2.'),
    tune('From the top, and stop at Fine.', DA_CAPO, { bars: [1, 2, 3, 4, 1, 2] }),
    info('D.S. al Fine', 'D.S. is dal segno, “from the sign”. Go back to this fancy S, the segno, instead of the start.', { score: DAL_SEGNO, bars: [1, 2, 3, 4, 5, 2, 3], numbers: true }),
    barOrder('In what order do you play these bars?', DAL_SEGNO, '1 2 3 4 5 2 3', ['1 2 3 4 5 1 2 3', '1 2 3 4 5'], 'At D.S., go back to the segno at bar 2, then stop at Fine.'),
    term([['D.C.', 'from the start'], ['D.S.', 'from the sign'], ['Fine', 'the end']]),
    tune('Find the sign, and stop at Fine.', DAL_SEGNO, { bars: [1, 2, 3, 4, 5, 2, 3] }),
    info('The coda', 'A coda is a special ending. With D.C. al Coda, go back to the start. When you reach “To Coda”, jump to the coda sign, a circle with a cross.', { score: CODA, bars: [1, 2, 3, 4, 1, 2, 5, 6], numbers: true }),
    quiz('What is a coda?', 'An extra ending section', ['A repeat of the start', 'A pause'], 'Coda is Italian for “tail”.', { score: CODA }),
    barOrder('In what order do you play these bars?', CODA, '1 2 3 4 1 2 5 6', ['1 2 3 4 5 6', '1 2 3 4 1 2 3 4'], 'At D.C., go to the start. The second time, jump from the end of bar 2 to the coda at bar 5.'),
    tune('All the jumps: D.C. al Coda.', CODA, { bars: [1, 2, 3, 4, 1, 2, 5, 6] }),
    term([['Coda', 'an extra ending'], ['Segno', 'the sign you go back to'], ['Da capo', 'from the start'], ['Fine', 'the end']]),
  ]),
  lesson('s11-l4', 'Signposts', 'A', 'Bar numbers, letters and other help on the page.', () => [
    info('Bar numbers', 'Small numbers count the bars, often at the start of each line. They make it easy to say “let’s go from bar 3”. A pickup isn’t counted.', { score: 'G4 | C5 B4 A4 G4 | F4 E4 D4 G4 | C4:h.', pickup: 1, numbers: true }),
    spot('Tap the first note of bar 3.', 'C4 D4 E4 F4 | G4:h E4 | F4:q A4 G4 F4 | E4:w', 6, 'Count the bar lines. Bar 3 starts right after the second one.', { skill: 'sheet-roadmap' }),
    info('Rehearsal marks', 'Letters in boxes mark important places in longer pieces, so everyone can start from the same spot.', { score: 'C4!=A E4 G4 E4 | F4 D4 C4:h || E4:q!=B F4 G4 E4 | D4:w' }),
    quiz('What are boxed letters on a score for?', 'Finding a place quickly', ['Naming the chord', 'Showing the fingering'], 'They’re rehearsal marks: “Let’s go from B.”', { score: 'C4!=A E4 G4 E4 | F4!=B D4 C4:h' }),
    quiz('Is the pickup bar counted as bar 1?', 'No', ['Yes'], 'Bar 1 is the first full bar.', { score: 'G4 | C5:h G4 | E4 C4', pickup: 1, fixed: ['Yes', 'No'] }),
    info('Double bar lines', 'Two thin lines mark a join: a new section, or a change of key or time. Keep playing straight through.', { score: 'C4 E4 G4:h || D4:q F4 A4:h | C4:w' }),
    quiz('You reach two thin bar lines with no dots. What do you do?', 'Keep going', ['Stop', 'Go back'], 'They only mark the end of a section. Dots would mean repeat.', { score: 'C4 E4 G4:h || D4:q F4 A4:h' }),
    info('V.S. and tacet', 'V.S. at the bottom of a page means turn the page quickly. Tacet means stay silent for that whole section.'),
    term([['V.S.', 'turn the page quickly'], ['Tacet', 'stay silent'], ['Da capo', 'from the start'], ['Coda', 'an extra ending']]),
    info('Opus numbers', 'At the top you’ll see the title and composer, often with an opus number, such as Op. 27. Opus means “work”. Bach has BWV numbers and Mozart has K. numbers.'),
    quiz('Beethoven’s Op. 27 No. 2 is the Moonlight Sonata. What does “Op.” stand for?', 'Opus, a numbered work', ['Opera', 'Optional'], 'Opus is Latin for “work”.'),
    barOrder('In what order do you play these bars?', '|: C4 D4 E4 F4 | G4:h E4 :| D4:q F4 A4 F4 | E4 D4 C4:h', '1 2 1 2 3 4', ['1 2 3 4', '1 2 3 4 1 2'], 'Repeat bars 1 and 2, then go on to the end.'),
  ]),
]);

/* ---------- Unit 12: the whole page ---------- */

const MINUET = { score: 'D5 G4:e!( A4 B4 C5 | D5:q!) G4!stacc G4!stacc | E5 C5:e!( D5 E5 F#5 | G5:q!) G4!stacc G4!stacc', key: 'G', time: '3/4', bpm: 112 };
const ELISE = { score: 'E5:s!pp D#5 | E5 D#5 E5 B4 D5 C5 | A4:e r:s C4 E4 A4 | B4:e r:s E4 G#4 B4 | C5:e r:s', time: '3/8', pulse: 0.5, pickup: 0.5, bpm: 120, tempo: 'Poco moto' };
const JOY = { score: 'E4!mf,( E4 F4 G4 | G4 F4 E4 D4!) | C4!( C4 D4 E4 | E4:q. D4:e D4:h!)', left: 'C3:w | G3 | C3 | G3', tempo: 'Allegro assai', bpm: 126 };

const sheet12 = unit('s12', 'The whole page', '#2c4a66', [
  lesson('s12-l1', 'Ornaments', 'tr', 'Small signs that stand for extra, decorative notes.', () => [
    info('Trills', 'tr means a trill. Switch quickly between the written note and the next one up in the key, for as long as the note lasts.', { score: 'G4:h E4 | D4:w!trill | C4', bpm: 100 }),
    quiz('What does tr above a note mean?', 'Switch quickly with the note above', ['Play three times', 'Play a triplet'], 'A trill shakes between the note and its upper neighbor.', { score: 'D5:w!trill', ...bare }),
    info('Grace notes', 'A tiny note with a slash is a grace note, or acciaccatura. Flick it in just before the main note. It isn’t counted in the bar.', { score: 'G4!gA4 E4 G4!gA4 E4 | C4:w!gD4', bpm: 100 }),
    quiz('How many beats does a tiny note with a slash add to the bar?', 'None', ['Half a beat', 'One beat'], 'Grace notes are squeezed in. The bar’s beats are already full.', { score: 'G4!gA4 E4 C4:h' }),
    info('Mordents', 'A short zigzag is a mordent: play the note, the one above, and the note again, very fast. With a line through it, use the note below.', { score: 'G4:h!mord E4 | G4!lmord E4', bpm: 92 }),
    which('Which sign uses the note below?', 'Lower mordent', { 'Upper mordent': { score: 'G4:h!mord', ...bare }, 'Lower mordent': { score: 'G4:h!lmord', ...bare } }, 'The line through the zigzag means go to the note below.'),
    info('Turns', 'This sideways S is a turn. Play the note above, the note, the note below, then the note again.', { score: 'G4:h!turn E4 | C4:w', bpm: 80 }),
    heardWhich('Listen. Which ornament did you hear?', { Trill: { score: 'G4:w!trill', ...bare }, 'Grace note': { score: 'G4:w!gA4', ...bare } }, { Trill: 'It kept switching between two notes.', 'Grace note': 'One quick note flicked into a long one.' }),
    which('Which one is a turn?', 'Turn', { Turn: { score: 'G4:h!turn', ...bare }, Trill: { score: 'G4:h!trill', ...bare }, Mordent: { score: 'G4:h!mord', ...bare } }, 'A turn looks like an S lying on its side.'),
    term([['Trill', 'switch quickly between two notes'], ['Grace note', 'a tiny note flicked in'], ['Turn', 'above, note, below, note']]),
    quiz('What are trills, turns and mordents all called?', 'Ornaments', ['Accidentals', 'Dynamics'], 'They decorate the tune, as ornaments decorate a room.'),
    spot('Tap the note with a trill.', 'G4!stacc E4!mord F4 D4!trill | C4:w', 3, 'Look for the letters tr.'),
  ]),
  lesson('s12-l2', 'Piano markings', '1–5', 'Fingerings, two voices on one staff, and special effects.', () => [
    info('Fingering', 'Small numbers by the notes suggest fingers. 1 is the thumb and 5 is the pinky, on both hands. They’re advice: use them when your hand has to move.', { score: 'C4!1 D4!2 E4!3 F4!1 | G4!2 A4!3 B4!4 C5!5' }),
    quiz('What does the 3 above a single note mean?', 'Use your third finger', ['Play it three times', 'Hold it for three beats'], 'A small number by one note is a fingering. A 3 over a group is a triplet.', { score: 'E4:h!3 C4!1' }),
    tune('Follow the fingering.', 'C4!1 E4!3 G4!5 E4!3 | D4!2 F4!4 C4:h!1'),
    info('Two voices on one staff', 'Sometimes one hand plays two lines at once. Stems up belong to the upper voice, and stems down to the lower. Each voice fills the bar by itself.', { score: 'E5 D5 C5 D5', voice2: 'G4:w' }),
    quiz('In this bar, what does the lower voice do?', 'Holds one long note', ['Plays four notes', 'Rests'], 'The stems-up notes move while the whole note is held underneath.', { score: 'E5 D5 C5 D5', voice2: 'F4:w' }),
    tune('Hold the low note while the top moves.', 'G4 F4 E4 F4', { voice2: 'C4:w' }),
    info('Tremolo and glissando', 'Slashes through a stem mean repeat the note very fast: tremolo. A straight line between notes is a glissando: slide across the keys.', { score: 'C4:h!trem G4!trem | C4:h!gliss C5', bpm: 80 }),
    quiz('What does a straight line joining two notes mean?', 'Slide across the keys', ['Hold the first note', 'Play them together'], 'It’s a glissando. A curved line would be a slur or tie.', { score: 'C4:h!gliss C5' }),
    which('Which one shows tremolo?', 'Tremolo', { Tremolo: { score: 'G4:h!trem', ...bare }, Accent: { score: 'G4:h!accent', ...bare }, Trill: { score: 'G4:h!trill', ...bare } }, 'Tremolo has slashes through the stem.'),
    info('Which hand?', 'M.d. means right hand and m.s. means left hand. You’ll see them where hands cross, or where one hand borrows a note from the other’s staff.', { score: 'C5!"m.d. B4 G4:h', left: 'C3:h G3!"m.s.' }),
    term([['Glissando', 'slide across the keys'], ['Tremolo', 'repeat very fast'], ['M.d.', 'right hand'], ['M.s.', 'left hand']]),
    quiz('Two notes share a staff, one with its stem up and one with its stem down. What does that show?', 'Two separate voices', ['One is louder', 'One is a mistake'], 'Stems pointing apart keep the two lines clear.', { score: 'C5:h D5', voice2: 'E4:h F4' }),
  ]),
  lesson('s12-l3', 'Before you play', '?', 'A checklist for any new piece, tried on real music.', () => [
    info('The checklist', 'Before the first note, look for five things: clefs, key signature, time signature, tempo, and the hardest bar. Then set your speed by the hardest bar.', { ...JOY }),
    quiz('Beethoven’s Ode to Joy. How many beats are in each bar?', 'Four', ['Three', 'Two'], 'The time signature is 4/4.', { ...JOY }),
    quiz('How loud does this start?', 'Fairly loud', ['Very quiet', 'Very loud'], 'It’s marked mf, mezzo forte.', { ...JOY }),
    quiz('What does the curve over the first two bars mean?', 'Play it as one smooth phrase', ['Play it once and hold', 'Repeat it'], 'A curve over different notes is a slur, here marking a phrase.', { ...JOY }),
    quiz('A minuet from Bach’s family notebook. Which key is it in?', 'G major', ['F major', 'D major'], 'One sharp, F sharp. And it keeps coming home to G.', { ...MINUET }),
    quiz('In this minuet, what do the dots under the notes mean?', 'Play them short', ['Hold them longer', 'Repeat them'], 'A dot under the head is staccato.', { ...MINUET }),
    tune('Play the minuet’s first line. Check the key signature first.', MINUET.score, { key: 'G', time: '3/4', bpm: 112 }),
    quiz('Beethoven’s Für Elise. How does it begin?', 'With a pickup, very quietly', ['On beat one, loudly', 'With a rest'], 'Two sixteenth notes come before the first bar line, marked pp.', { ...ELISE }),
    quiz('In Für Elise, 3/8 means each bar holds…', 'Three eighth notes', ['Eight thirds', 'Three quarter notes'], 'Top: three. Bottom: 8 stands for eighth notes.', { ...ELISE }),
    quiz('Which should set your practice speed?', 'The hardest bar', ['The first bar', 'The title'], 'If you can play the hardest bar at that speed, the rest will be fine.'),
    info('Order of signs', 'At the start of a piece they always come in the same order: clef, key signature, time signature. Look for them in that order.', { score: 'D4 F#4 A4 F#4 | D4:w', key: 'D' }),
    quiz('Which comes first on the staff?', 'The clef', ['The time signature', 'The key signature'], 'Clef, key, time: they’re in alphabetical order too.', { score: 'Bb4:w', key: 'Bb', time: '4/4' }),
  ]),
  lesson('s12-l4', 'Sight-reading', '★', 'Music you’ve never seen, new every time.', () => [
    info('Three rules for sight-reading', 'Go slowly. Keep going, even after a mistake. Look ahead of where you’re playing. These tunes are made up fresh each time, so come back as often as you like.', { score: 'C4!p,( E4 D4 F4 | E4 D4 C4:h!)', tempo: 'Andante' }),
    freshTune({ pool: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4'], rhythms: ['q q h', 'h q q', 'q q q q'], bars: 3, last: 'h h' }),
    freshTune({ pool: ['G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F#5', 'G5'], key: 'G', rhythms: ['q q q q', 'q e e h'], bars: 3, prompt: 'A new tune in G major. Check the key signature.' }),
    freshTune({ pool: ['C3', 'D3', 'E3', 'F3', 'G3', 'A3'], clef: 'bass', rhythms: ['q q h', 'q q q q'], bars: 3, prompt: 'A new tune in the bass clef.' }),
    quiz('You hit a wrong note while sight-reading. What’s best?', 'Keep going', ['Start again', 'Fix it, then carry on'], 'Keeping the beat matters most. You can fix notes when you practice.'),
    freshTune({ pool: ['F4', 'G4', 'A4', 'Bb4', 'C5', 'D5'], key: 'F', time: '3/4', rhythms: ['q q q', 'h q', 'q e e q'], last: 'h.', bars: 4, prompt: 'A new waltz in F major.' }),
    freshTune({ pool: FIRST_FIVE, rhythms: ['q q h', 'h q q'], bars: 2, bpm: 66, prompt: 'A new tune, in time. Look it over first, then press Start.' }),
    freshTune({ pool: ['D4', 'E4', 'F#4', 'G4', 'A4', 'B4', 'C#5', 'D5'], key: 'D', rhythms: ['q. e h', 'q q q q', 'h e e q'], bars: 3, prompt: 'A new tune in D major.' }),
    tune('Two hands, with everything you know.', 'E4!p,( G4 C5 G4 | A4 F4 G4:h!) | F4:q!<,( D4 G4 F4!],) | E4:w!ferm', { left: 'C3:w | F3:h C3 | G2:w | C3!ferm', tempo: 'Andante' }),
    freshTune({ pool: ['A3', 'B3', 'C4', 'D4', 'E4', 'F4', 'G4', 'A4'], rhythms: ['q q q q', 'q e e h'], bars: 3, prompt: 'A new tune in A minor, starting below middle C.' }),
    info('You can read music', 'Clefs, rhythm, keys, intervals, chords, signs and words: that’s the whole language. From here it’s reading a little every day. Pick pieces that are easy for you, and read lots of them.', { ...MINUET }),
  ]),
]);
