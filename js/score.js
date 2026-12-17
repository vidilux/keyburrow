/* score.js — written music: understanding it and drawing it.

   Tunes are typed as text, like this:   'E4:q D4 C4 D4 | E4 E4 E4:h'

     E4       a note and its octave. F#4 is F sharp, Bb4 is B flat.
     :q       how long it lasts: w whole, h half, q quarter, e eighth,
              s sixteenth, t thirty-second. Add . for dotted (q.), .. for
              double dotted, or t for a triplet (et).
              The length carries on until you write a different one.
     C4+E4    notes played together
     r        a rest
     _        an empty space (to show a clef or key signature on its own)
     |        a bar line, just to help you read and to catch mistakes
     || |: :| a double bar line, and the start and end of a repeat
     [1 [2    a first or second ending starts here

   Signs go after a "!", with commas between them: 'C4:q!p,( D4 E4!) F4!stacc'

     stacc ten accent marc    staccato, tenuto, accent, marcato
     ( )  ~                   a slur starts, a slur ends, tie to the next note
     p mf ff sfz ...          how loud      < > ]   hairpin opens, closes, ends
     ferm trill mord lmord turn arp trem gliss      (lmord is the lower mordent)
     gD5                      a quick grace note before this one
     8va 8vb loco             play an octave up or down, until the note with loco
     ped *                    pedal down, pedal up
     1 to 5                   a finger number
     @Am7                     a chord symbol above the staff
     "dolce                   words above the staff. Use _ for a space
     segno coda =A            signs for finding your way. =A is a boxed letter

   A step can have `score` (the right hand) and `left` (the left hand).
   `voice2` is a second line of music on the top staff, with its stems down.
   `pickup` is how many beats come before the first full bar.
   `time` is '3/4', or 'C' for common time, or 'cut' for cut time.
   `tempo` is written at the start, such as 'Allegro'. `numbers` counts the bars.
   `bars` is the order the bars are played in, e.g. [1, 2, 1, 2] for a repeat.
   `bare` leaves out the time signature and bar lines. */

/* ---------- Pitches ---------- */

const LETTERS = 'CDEFGAB';
const LETTER_SEMITONES = [0, 2, 4, 5, 7, 9, 11];

/* 'F#4' -> its piano key (midi) and its height on the staff (step). */
function pitch(name) {
  const [, letter, signs, octave] = /^([A-G])([#b]*)(\d)$/.exec(name);
  const i = LETTERS.indexOf(letter);
  const shift = signs.length * (signs[0] === 'b' ? -1 : 1) || 0;
  return { name, letter, shift, step: octave * 7 + i, midi: 12 * (Number(octave) + 1) + LETTER_SEMITONES[i] + shift };
}
const midiOf = name => pitch(name).midi;
// 'Bb4' -> 'B♭', for showing to people
const pretty = name => name.replace(/\d/, '').replace(/#/g, '♯').replace(/b/g, '♭');

/* ---------- Reading the text ---------- */

const LENGTHS = { w: 4, h: 2, q: 1, e: 0.5, s: 0.25, t: 0.125 };
const STRETCH = { '.': 1.5, '..': 1.75, t: 2 / 3 };

function readLine(text) {
  let at = 0, kind = 'q', extra = '', octave = 0, tieFrom = null;
  const items = [], lines = [];
  for (const token of text.split(/\s+/)) {
    if (!token) continue;
    if (/^(\|[|:]?|:\||\[\d)$/.test(token)) { lines.push({ at, type: token }); continue; }
    const [body, signs] = token.split('!');
    const marks = signs ? signs.split(',') : [];
    const [what, length] = body.split(':');
    if (length) { kind = length[0]; extra = length.slice(1); }
    if (marks.includes('8va')) octave = 12;
    if (marks.includes('8vb')) octave = -12;
    const pitches = what === 'r' || what === '_' ? [] : what.split('+').map(pitch);
    pitches.forEach(p => {
      p.midi += octave;
      if (tieFrom) p.tiedTo = tieFrom.pitches.find(o => o.midi === p.midi);     // the same sound, carrying on
    });
    const beats = LENGTHS[kind] * (STRETCH[extra] || 1);
    const item = { at, beats, kind, dots: extra[0] === '.' ? extra.length : 0, triplet: extra === 't', blank: what === '_', pitches, marks };
    items.push(item);
    tieFrom = marks.includes('~') ? item : null;
    if (marks.includes('loco')) octave = 0;
    at += beats;
  }
  return { items, lines, beats: at };
}

/* How many sharps (+) or flats (-) each major key has. */
const KEY_SIGNS = { C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, 'F#': 6, 'C#': 7, F: -1, Bb: -2, Eb: -3, Ab: -4, Db: -5, Gb: -6, Cb: -7 };
const SHARP_ORDER = 'FCGDAEB', FLAT_ORDER = 'BEADGCF';
// What a key signature does to a letter: 1 sharp, -1 flat, 0 nothing.
const keyShift = (key, letter) => key > 0 && SHARP_ORDER.slice(0, key).includes(letter) ? 1 : key < 0 && FLAT_ORDER.slice(0, -key).includes(letter) ? -1 : 0;

// '3/4' -> [3, 4]. C is another way to write 4/4, and cut time is 2/2.
const readTime = time => ({ C: [4, 4], cut: [2, 2] }[time] || (time || '4/4').split('/').map(Number));

/* Turn a step into music. `written` lists every moment a key goes down, with
   both hands merged, in order. `events` is the same list in playing order,
   which only differs when the step has `bars`. */
function readMusic(step) {
  const [top, bottom] = readTime(step.time);
  const bar = top * 4 / bottom;                                  // quarter notes in a bar
  const threes = bottom === 8 && top % 3 === 0;                  // 6/8 and its family
  const pulse = step.pulse || (threes ? 1.5 : bottom === 8 ? 0.5 : bottom === 2 ? 2 : 1);      // what the foot taps
  const key = KEY_SIGNS[step.key || 'C'];
  const staves = [];
  const clef = step.clef || 'treble';
  // A rhythm has no pitches, so draw every note in one place.
  if (step.rhythm) staves.push({ clef: null, ...readLine(step.rhythm.replace(/(^|\s)([whqest](?:\.\.|[.t])?)(?=[\s!]|$)/g, '$1B4:$2')) });
  if (step.note) staves.push({ clef, ...readLine(step.note + ':' + (step.noteLength || 'w')) });
  if (step.score) staves.push({ clef, stems: step.voice2 && 'up', ...readLine(step.score) });
  if (step.voice2) staves.push({ clef, stems: 'down', shares: true, ...readLine(step.voice2) });
  if (step.left) staves.push({ clef: step.leftClef || 'bass', ...readLine(step.left) });

  const written = [];
  for (const staff of staves) for (const item of staff.items) {
    const fresh = item.pitches.filter(p => !p.tiedTo);
    let event = written.find(e => Math.abs(e.at - item.at) < 0.001);
    if (!event && fresh.length) written.push(event = { at: item.at, beats: 0, pitches: [] });
    for (const p of item.pitches) {
      if (p.tiedTo) {                                            // a tie makes the first note longer
        p.sound = p.tiedTo.sound;
        p.sound.beats += item.beats;
        item.event = item.event || p.sound.event;
      } else {
        p.sound = { ...p, beats: item.beats, event, item };
        event.pitches.push(p.sound);
        item.event = event;
      }
    }
  }
  written.sort((a, b) => a.at - b.at);
  written.forEach((e, i) => {
    e.src = i;
    e.midis = [...new Set(e.pitches.map(p => p.midi))];
    e.beats = Math.max(...e.pitches.map(p => p.beats));
  });
  const length = Math.max(...staves.map(s => s.beats));
  express(staves, written, length, key);

  // Follow the repeats.
  let events = written, beats = length;
  if (step.bars) {
    events = [];
    step.bars.forEach((n, i) => written.filter(e => e.at >= (n - 1) * bar - 0.001 && e.at < n * bar - 0.001)
      .forEach(e => events.push({ ...e, at: e.at - (n - 1) * bar + i * bar })));
    beats = step.bars.length * bar;
  }
  const playBeats = setSpeed(events, beats, staves);
  return { staves, events, written, top, bottom, bar, pulse, threes, key, beats, length, playBeats, pickup: step.pickup || 0,
    time: step.time, tempo: step.tempo, numbers: step.numbers, beams: step.beams, plain: !!step.note || !!step.bare, bare: !!step.bare, letters: step.letters };
}

/* ---------- How the signs sound, for the "Hear it" button ---------- */

const VOLUMES = { ppp: 0.08, pp: 0.13, p: 0.2, mp: 0.3, mf: 0.42, f: 0.62, ff: 0.85, fff: 1 };
const ACCENTS = ['sf', 'sfz', 'fz', 'rf', 'rfz'];
const isDynamic = m => m in VOLUMES || m === 'fp' || ACCENTS.includes(m);

function express(staves, written, length, key) {
  // Loudness: a list of moments where it changes, then hairpins between them.
  const levels = [{ at: -1, v: VOLUMES.mf }], hairpins = [], pedals = [];
  for (const staff of staves) {
    let open = null, down = null;
    for (const { at, marks } of staff.items) for (const m of marks) {
      if (m in VOLUMES) levels.push({ at, v: VOLUMES[m] });
      if (m === 'fp') levels.push({ at, v: VOLUMES.f }, { at: at + 0.01, v: VOLUMES.p });
      if (m === '<' || m === '>') open = { from: at, grow: m === '<' };
      if (m === ']' && open) { hairpins.push({ ...open, to: at }); open = null; }
      if (m === 'ped') down = at;
      if (m === '*' && down !== null) { pedals.push([down, at]); down = null; }
    }
    if (down !== null) pedals.push([down, length]);
  }
  const before = t => levels.filter(l => l.at <= t + 0.001).sort((a, b) => a.at - b.at).pop().v;
  for (const h of hairpins) {
    h.a = before(h.from);
    const goal = levels.find(l => Math.abs(l.at - h.to) < 0.002);
    h.b = goal ? goal.v : h.grow ? Math.min(1, h.a * 2.2) : h.a / 2.2;
    if (!goal) levels.push({ at: h.to, v: h.b });
  }
  const loudness = t => {
    const h = hairpins.find(x => t >= x.from && t < x.to);
    return h ? h.a + (h.b - h.a) * (t - h.from) / (h.to - h.from) : before(t);
  };

  const neighbor = (p, by) => {                                  // the next note up or down in this key
    const step = p.step + by, i = step % 7;
    return 12 * (Math.floor(step / 7) + 1) + LETTER_SEMITONES[i] + keyShift(key, LETTERS[i]) + p.midi - midiOf(p.name);
  };
  for (const staff of staves) staff.items.forEach((item, n) => {
    const has = m => item.marks.includes(m);
    item.pitches.forEach((written, k) => {
      if (written.tiedTo) return;
      const p = written.sound;
      let v = loudness(item.at);
      if (has('accent')) v = Math.min(1, v * 1.6);
      if (has('marc')) v = Math.min(1, v * 1.9);
      if (item.marks.some(m => ACCENTS.includes(m))) v = Math.max(0.9, v);
      p.volume = v;
      p.hold = p.beats * (has('stacc') ? 0.35 : has('marc') ? 0.7 : 0.95);
      const pedal = pedals.find(([from, to]) => item.at >= from - 0.001 && item.at < to - 0.001);
      if (pedal) p.hold = Math.max(p.hold, pedal[1] - item.at);
      if (has('arp')) p.delay = k * 0.11;

      // Ornaments are extra little notes. Each is [midi, start, length].
      const up = neighbor(written, 1), low = neighbor(written, -1), grace = item.marks.find(m => /^g[A-G]/.test(m));
      const quick = list => {                                    // a few fast notes, then the main one
        p.extras = list.map((m, i) => [m, i * 0.13, 0.13]);
        p.delay = list.length * 0.13;
        p.hold = Math.max(0.15, p.beats - p.delay);
      };
      const rapid = list => {                                    // fast notes all the way through
        const count = Math.round(p.beats / 0.125);
        p.extras = Array.from({ length: count - 1 }, (_, i) => [list[(i + 1) % list.length], (i + 1) * 0.125, 0.125]);
        p.hold = 0.125;
      };
      if (grace) quick([midiOf(grace.slice(1))]);
      if (has('mord')) quick([p.midi, up]);
      if (has('lmord')) quick([p.midi, low]);
      if (has('turn')) quick([up, p.midi, low]);
      if (has('trill')) rapid([p.midi, up]);
      if (has('trem')) rapid([p.midi]);
      const next = staff.items[n + 1];
      if (has('gliss') && next && next.pitches[0]) {
        const goal = next.pitches[0].midi, way = Math.sign(goal - p.midi), slide = [];
        for (let m = p.midi + way; m !== goal; m += way) if (!isBlack(m)) slide.push(m);
        const half = p.beats / 2;
        p.extras = slide.map((m, i) => [m, half + half * i / slide.length, half / slide.length]);
        p.hold = half;
      }
    });
    if (item.event && has('ferm')) {
      item.event.pause = item.beats * 0.8;
      item.pitches.forEach(p => { p.hold += item.event.pause; });    // keep the note sounding while the beat waits
    }
    const words = item.marks.filter(m => m[0] === '"').join(' ');
    if (item.event && /rit|rall|accel|tempo/.test(words)) item.event.speed = /tempo/.test(words) ? 'normal' : /accel/.test(words) ? 'faster' : 'slower';
  });
}

/* When each moment sounds, in beats. Slowing down, speeding up and fermatas
   move things about. Returns how long the whole tune takes. */
function setSpeed(events, beats) {
  let time = events.length ? events[0].at : 0, stretch = 1, mode = 'normal';
  events.forEach((e, i) => {
    if (e.speed) mode = e.speed;
    if (mode === 'normal') stretch = 1;
    const gap = (i + 1 < events.length ? events[i + 1].at : beats) - e.at;
    e.playAt = time;
    e.stretch = stretch;
    time += gap * stretch + (e.pause || 0);
    if (mode === 'slower') stretch = Math.min(2.2, stretch * Math.pow(1.16, gap));
    if (mode === 'faster') stretch = Math.max(0.5, stretch * Math.pow(0.88, gap));
  });
  return time;
}

/* ---------- Describing the staff ---------- */

// The height of each clef's bottom line: E4, G2 and F3.
const BOTTOM_LINE = { treble: 30, bass: 18, alto: 24 };
const bottomOf = clef => BOTTOM_LINE[clef] || 30;

/* Where a note sits, in words: "on the second line". Used in explanations. */
function whereOnStaff(name, clef) {
  const d = pitch(name).step - bottomOf(clef);                   // 0 is the bottom line
  const line = ['the bottom line', 'the second line', 'the middle line', 'the fourth line', 'the top line'];
  const space = ['the bottom space', 'the second space', 'the third space', 'the top space'];
  if (d === -1) return 'just below the bottom line';
  if (d === 9) return 'just above the top line';
  if (d < -1) return ['on the short line below the staff', 'just under the first short line below the staff',
    'on the second short line below the staff', 'just under the second short line below the staff'][-2 - d] || 'far below the staff';
  if (d > 9) return ['on the short line above the staff', 'just over the first short line above the staff',
    'on the second short line above the staff', 'just over the second short line above the staff'][d - 10] || 'far above the staff';
  return d % 2 ? 'in ' + space[(d - 1) / 2] : 'on ' + line[d / 2];
}

/* ---------- Drawing ---------- */

/* Draws the music and returns its element, plus ways to color the notes:
     now(i)         mark event i as the one to play
     color(i, name) 'done' or 'missed'
     look(i)        turn to event i without marking it
   Long music is split into pages that turn by themselves. Each page starts
   with the last bar of the page before, so you can always read ahead.
   In a question with buttons, or one where you tap a note, nothing plays to
   turn the pages. There, the lines sit one under another, as on real paper. */
function drawStaff(step) {
  const music = readMusic(step);
  const GAP = 12;                                                // space between two staff lines
  const LANE = 25;                                               // height of one row of signs above or below
  const allLines = step.type === 'choice' || step.type === 'spot';
  const PAGE = Math.max(520, Math.min(900, innerWidth * 0.8));   // how wide a page may get
  const { staves, events, written, bar, pickup, key } = music;
  const barOf = at => (music.bare ? 0 : Math.floor((at - pickup) / bar + 0.0001) + (pickup ? 1 : 0));
  const lineAt = (at, type) => staves.some(s => s.lines.some(l => l.type === type && Math.abs(l.at - at) < 0.002));
  const has = (item, m) => item.marks.includes(m);
  const graceOf = item => item.marks.filter(m => /^g[A-G]/.test(m)).map(m => pitch(m.slice(1)))[0];

  /* 1. Give every moment in time its own column. */
  const times = [...new Set(staves.flatMap(s => s.items.map(i => i.at.toFixed(3))))].map(Number).sort((a, b) => a - b);
  const columns = times.map((at, i) => {
    const next = times[i + 1] === undefined ? music.length : times[i + 1];
    return { at, bar: barOf(at), width: 24 + 28 * Math.sqrt(next - at), signs: 0, extra: 0 };
  });
  const columnAt = at => columns.find(c => Math.abs(c.at - at) < 0.002);

  /* 2. Decide which notes need a sharp, flat or natural sign beside them. */
  for (const staff of staves) {
    let memory = {}, inBar = -1;
    for (const item of staff.items) {
      if (barOf(item.at) !== inBar) { memory = {}; inBar = barOf(item.at); }   // signs last for one bar
      const column = columnAt(item.at);
      for (const p of item.pitches) {
        if (p.tiedTo) { p.sign = null; continue; }               // a tied note keeps its sign
        const expected = p.step in memory ? memory[p.step] : keyShift(key, p.letter);
        p.sign = p.shift === expected ? null : p.shift;
        memory[p.step] = p.shift;
        if (p.sign !== null) column.signs = Math.max(column.signs, Math.abs(p.sign) === 2 ? 20 : 13);
      }
      if (graceOf(item)) column.extra = Math.max(column.extra, 20);
      if (has(item, 'arp')) column.extra = Math.max(column.extra, 14);
      if (has(item, '8va') || has(item, '8vb')) column.extra = Math.max(column.extra, 4);
    }
  }
  const startsBar = (c, i) => !i || columns[i - 1].bar !== c.bar;
  columns.forEach((c, i) => {
    c.opens = startsBar(c, i) && lineAt(c.at, '|:');             // a repeat starts here
    c.closes = !!i && startsBar(c, i) && lineAt(c.at, ':|');     // a repeat ends just before here
    c.lead = c.signs + c.extra + (i && startsBar(c, i) ? 14 : 0) + (c.opens ? 16 : 0) + (c.closes ? 12 : 0);
  });

  /* 3. Split into pages, only at bar lines. */
  const pages = [[]];
  let used = 0, before = { inBar: [], size: 0 };
  for (const b of [...new Set(columns.map(c => c.bar))]) {
    const inBar = columns.filter(c => c.bar === b);
    const size = inBar.reduce((sum, c) => sum + c.width + c.lead, 0);
    if (used && used + size > PAGE) {
      const repeat = !allLines && before.size + size <= PAGE && before.size < used;     // is there room for the last bar again?
      pages.push(repeat ? [...before.inBar] : []);
      used = repeat ? before.size : 0;
    }
    pages[pages.length - 1].push(...inBar);
    used += size;
    before = { inBar, size };
  }
  const pageOf = i => pages.map(p => p.includes(columnAt(written[events[i].src].at))).lastIndexOf(true);

  const host = make('div', { class: allLines && pages.length > 1 ? 'staff lines' : 'staff' });
  const colors = {};                                             // by place on the page
  let current = -1, page = -1;

  function showPage(n) {
    page = n;
    if (allLines) host.innerHTML = pages.map((p, i) => draw(p, i === pages.length - 1, i === 0)).join('').replace(/<svg/g, '<svg preserveAspectRatio="xMinYMid"');
    else host.innerHTML = draw(pages[n], n === pages.length - 1, n === 0) +
      (pages.length > 1 ? `<p>Page ${n + 1} of ${pages.length}</p>` : '');
    paint();
  }
  function paint() {
    const here = events[current] ? events[current].src : -1;
    host.querySelectorAll('.note').forEach(g => {
      const i = Number(g.dataset.event);
      g.setAttribute('class', 'note ' + (i === here && step.bars ? 'now' : colors[i] || (i === here ? 'now' : '')));
    });
  }

  /* 4. Draw one page as SVG. */
  function draw(cols, isLast, isFirst) {
    let out = '';
    const signs = Math.abs(key);
    const hasClef = !!staves[0].clef;
    const first = isFirst && !music.plain;                       // show the time signature
    let x = (hasClef ? 50 : 14) + (hasClef ? signs * 11 : 0) + (first ? 30 : 0) + 14;
    const barLines = [];
    cols.forEach((c, i) => {
      if (i && cols[i - 1].bar !== c.bar) barLines.push({ x: x + 2 + (c.closes ? 12 : 0), at: c.at, opens: c.opens, closes: c.closes });
      else if (!i && c.opens) barLines.push({ x: x - 8, at: c.at, opens: true });
      x += c.lead;
      c.x = x + 8;
      x += c.width;
    });
    const after = columns[columns.indexOf(cols[cols.length - 1]) + 1];
    const endAt = isLast ? music.length : after.at;
    const endsRepeat = lineAt(endAt, ':|');
    const right = x + (endsRepeat ? 16 : 6);

    /* Leave room for notes far above or below the lines, and a row for each kind of sign. */
    const tops = [], lanes = [];
    let y = 0;
    staves.forEach((staff, s) => {
      if (staff.shares) { tops.push(tops[s - 1]); lanes.push(lanes[s - 1]); return; }
      const items = [...staff.items, ...(staves[s + 1] && staves[s + 1].shares ? staves[s + 1].items : [])];
      const any = test => items.some(i => i.marks.some(test));
      const steps = items.flatMap(i => [...i.pitches, ...(graceOf(i) ? [graceOf(i)] : [])].map(p => p.step - bottomOf(staff.clef)));
      const slurs = any(m => m === '(') ? 10 : 0;
      const stacked = Math.max(0, ...items.map(i => i.marks.filter(m => STACKED.includes(m) || /^[1-5]$/.test(m)).length));
      const noteTop = Math.max(26, (Math.max(8, ...steps) - 8) * 6 + 22, Math.max(...steps, 0) < 4 ? 0 : 30) + stacked * 17 + slurs;
      const noteBottom = Math.max(26, (0 - Math.min(0, ...steps)) * 6 + 20) + slurs + (any(m => ['stacc', 'ten', 'accent'].includes(m)) ? 10 : 0);
      // Rows above, from the top down, then rows below.
      const above = [['words', any(m => /^["=]|^segno$|^coda$/.test(m)) || (!s && music.tempo)], ['endings', staff.lines.some(l => l.type[0] === '[')],
        ['symbols', any(m => m[0] === '@')], ['numbers', !s && music.numbers], ['octave', any(m => m === '8va')]].filter(l => l[1]).map(l => l[0]);
      const below = [['octaveLow', any(m => m === '8vb')], ['dynamics', any(m => isDynamic(m) || m === '<' || m === '>')], ['pedal', any(m => m === 'ped')]].filter(l => l[1]).map(l => l[0]);
      const top = y + above.length * LANE + noteTop;
      const lane = {};
      above.forEach((name, i) => { lane[name] = y + i * LANE + 19; });
      below.forEach((name, i) => { lane[name] = top + 48 + noteBottom + i * LANE + 14; });
      tops.push(top);
      lanes.push(lane);
      y = top + 48 + noteBottom + below.length * LANE + (music.letters ? 24 : 0);
      lane.letters = y - 8;
    });

    staves.forEach((staff, s) => {
      const top = tops[s], base = top + 48, lane = lanes[s];      // y of the top and bottom lines
      const bottomStep = bottomOf(staff.clef);
      const yOf = step => base - (step - bottomStep) * 6;
      if (!staff.shares) {
        const lines = staff.clef ? [0, 1, 2, 3, 4] : [2];
        lines.forEach(l => { out += `<path d="M4 ${top + l * GAP}H${right}" class="line"/>`; });
        if (staff.clef === 'treble') out += trebleClef(24, base - GAP);
        if (staff.clef === 'bass') out += bassClef(24, top + GAP);
        if (staff.clef === 'alto') out += altoClef(12, top);
        if (staff.clef) out += keySignature(staff.clef, yOf);
        if (first) out += timeSignature((hasClef ? 50 + signs * 11 : 14) + 10, top);
      }
      const onPage = staff.items.filter(i => cols.includes(columnAt(i.at)));
      beamGroups(onPage).forEach(group => { out += drawGroup(group, yOf, top, staff); });
      onPage.forEach(i => { out += attached(i, yOf, top); });
      out += curves(staff, onPage, right) + rows(staff, onPage, lane, right, cols, s === 0);
      if (music.letters) onPage.forEach(i => {
        const names = i.pitches.filter(p => !p.tiedTo).map(p => pretty(p.name));
        if (names.length) out += `<text x="${columnAt(i.at).x}" y="${lane.letters}" class="letter">${names.join(' ')}</text>`;
      });
    });

    const high = tops[0], low = tops[tops.length - 1] + 48;
    const wall = (bx, w) => `<path d="M${bx} ${high}V${low}" stroke="currentColor" stroke-width="${w}"/>`;
    const dots = bx => tops.filter((t, i) => !staves[i].shares).map(t => `<circle cx="${bx}" cy="${t + 18}" r="2.7" fill="currentColor"/><circle cx="${bx}" cy="${t + 30}" r="2.7" fill="currentColor"/>`).join('');
    if (!music.plain) {
      barLines.forEach(b => {
        if (b.opens && b.closes) out += dots(b.x - 9) + wall(b.x - 2, 4) + wall(b.x + 4, 4) + dots(b.x + 11);
        else if (b.opens) out += wall(b.x, 4) + wall(b.x + 5, 1.6) + dots(b.x + 11);
        else if (b.closes) out += dots(b.x - 11) + wall(b.x - 5, 1.6) + wall(b.x, 4);
        else if (lineAt(b.at, '||')) out += wall(b.x - 3, 1.6) + wall(b.x + 1.5, 1.6);
        else out += wall(b.x, 1.6);
      });
      if (isLast && lineAt(music.length, '|')) out += wall(right - 1, 1.6);                       // the music carries on
      else if (lineAt(endAt, '||')) out += wall(right - 6, 1.6) + wall(right - 1, 1.6);
      else if (isLast || endsRepeat) out += (endsRepeat ? dots(right - 13) : '') + wall(right - 7, 1.6) + wall(right - 1.5, 4);
      else out += wall(right - 1, 1.6);
    }
    const grand = staves.filter(s => !s.shares).length > 1;
    if (grand) {
      const mid = (high + low) / 2;                               // the curly brace that joins two staves
      out += wall(4, 2) + `<path d="M0 ${high}C-11 ${high + 16} 2 ${mid - 14} -10 ${mid}C2 ${mid + 14} -11 ${low - 16} 0 ${low}C-6 ${low - 22} 6 ${mid + 16} -10 ${mid}C6 ${mid - 16} -6 ${high + 22} 0 ${high}z" fill="currentColor" stroke="currentColor"/>`;
    }
    const from = grand ? -14 : 0, size = right + 4 - from;
    return `<svg viewBox="${from} 0 ${size} ${y}" style="width:${Math.round(size * 1.12)}px" role="img" aria-label="Written music">${out}</svg>`;
  }

  function timeSignature(x, top) {
    if (music.time === 'C' || music.time === 'cut') return `<path d="M${x + 8} ${top + 18}C${x + 4} ${top + 8} ${x - 10} ${top + 11} ${x - 9} ${top + 24}C${x - 10} ${top + 37} ${x + 4} ${top + 40} ${x + 8} ${top + 30}" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><circle cx="${x + 6}" cy="${top + 18}" r="3" fill="currentColor"/>` +
      (music.time === 'cut' ? `<path d="M${x} ${top + 4}V${top + 44}" stroke="currentColor" stroke-width="2.4"/>` : '');
    return `<text x="${x}" y="${top + 22}" class="time">${music.top}</text><text x="${x}" y="${top + 46}" class="time">${music.bottom}</text>`;
  }

  /* Short notes in the same beat are joined by a beam. `beams` can say how a
     bar is shared out, e.g. [1, 1, 1.5] for 7/8. */
  function beamGroups(items) {
    const shares = music.beams || [music.threes ? 1.5 : 1];
    const beatOf = at => {
      let left = (((at - pickup) % bar) + bar) % bar + 0.001, n = 0;
      while (left >= shares[n % shares.length]) left -= shares[n++ % shares.length];
      return Math.floor((at - pickup) / bar + 0.0001) + '-' + n;
    };
    const groups = [];
    for (const item of items) {
      const last = groups[groups.length - 1];
      const beat = beatOf(item.at), joins = item.beats < 1 && item.kind !== 'q' && item.pitches.length > 0;
      if (last && last.beat === beat && joins && last.joins) last.items.push(item);
      else groups.push({ beat, joins, items: [item] });
    }
    return groups.map(g => g.items);
  }

  const BEAMS = { e: 1, s: 2, t: 3 };                            // how many flags or beams each has
  function drawGroup(items, yOf, top, staff) {
    const rhythmOnly = !staff.clef;
    if (items[0].blank) return '';
    if (!items[0].pitches.length) return rest(items[0], columnAt(items[0].at).x, top + (staff.stems === 'down' ? 12 : 0), !staff.clef);
    const middle = top + 24;
    const ys = items.map(i => i.pitches.map(p => rhythmOnly ? middle : yOf(p.step)));
    const all = ys.flat();
    const up = staff.stems ? staff.stems === 'up' : rhythmOnly || all.reduce((a, b) => a + b, 0) / all.length > middle;
    const beamed = items.length > 1;
    const beamY = up ? Math.min(...all) - 35 : Math.max(...all) + 35;
    let out = '';

    const stems = items.map((item, n) => {
      const x = columnAt(item.at).x;
      const sx = up ? x + 6.6 : x - 6.6;
      let g = '';
      const sorted = item.pitches.map((p, k) => ({ p, y: ys[n][k] })).sort((a, b) => b.y - a.y);   // lowest first
      const close = sorted.some((o, j) => j && Math.abs(sorted[j - 1].y - o.y) < 7);
      let shifted = false;
      sorted.forEach(({ p, y }, k) => {
        // Two notes next to each other can't share a spot, so one moves over.
        shifted = k > 0 && Math.abs(sorted[k - 1].y - y) < 7 && !shifted;
        const hx = shifted ? x + 13 : x;
        if (!rhythmOnly) g += shortLines(hx, y, top, 12);
        const hollow = item.kind === 'w' || item.kind === 'h';
        g += `<ellipse cx="${hx}" cy="${y}" rx="${item.kind === 'w' ? 8 : 7}" ry="5.2" transform="rotate(-20 ${hx} ${y})" ${hollow ? 'fill="none" stroke="currentColor" stroke-width="2.6"' : 'fill="currentColor"'}/>`;
        for (let d = 0; d < item.dots; d++) g += `<circle cx="${x + (close ? 27 : 14) + d * 7}" cy="${(y - top) % GAP === 0 ? y - 5 : y}" r="2.3" fill="currentColor"/>`;
        if (!rhythmOnly && p.sign !== null) g += sign(p.sign, x - 17 - (k % 2 && Math.abs(sorted[k - 1].y - y) < 16 && sorted[k - 1].p.sign !== null ? 9 : 0), y);
      });
      const low = sorted[0].y, high = sorted[sorted.length - 1].y;
      const end = beamed ? beamY : up ? high - 35 : low + 35;
      if (item.kind !== 'w') g += `<path d="M${sx} ${up ? low : high}V${end}" stroke="currentColor" stroke-width="1.8"/>`;
      if (!beamed) for (let f = 0; f < (BEAMS[item.kind] || 0); f++) {
        const fy = end + (up ? f * 8 : -f * 8), d = up ? 1 : -1;
        g += `<path d="M${sx} ${fy}q2 ${8 * d} 8 ${12 * d}q3 ${6 * d} 0 ${13 * d}" fill="none" stroke="currentColor" stroke-width="2.4"/>`;
      }
      if (has(item, 'trem')) for (let t = 0; t < 3; t++) g += `<path d="M${(item.kind === 'w' ? x : sx) - 7} ${(item.kind === 'w' ? high - 26 : (up ? high - 24 : low + 14)) + t * 7}l14 -5" stroke="currentColor" stroke-width="3.2"/>`;
      out += `<g class="note" data-event="${item.event.src}">${g}</g>`;
      // Remember the shape, so signs and slurs can keep out of the way.
      Object.assign(item, { x, up, headTop: high, headBottom: low, sx,
        inkTop: up && item.kind !== 'w' ? end : high, inkBottom: up || item.kind === 'w' ? low : end });
      return sx;
    });

    if (beamed) {
      const slab = (a, b, level) => `<path d="M${a} ${beamY + (up ? 1 : -1) * level * 8}H${b}" stroke="currentColor" stroke-width="5"/>`;
      out += slab(stems[0] - 0.9, stems[stems.length - 1] + 0.9, 0);
      // Shorter notes get more beams. One on its own gets a short stub.
      for (const level of [1, 2]) items.forEach((item, n) => {
        const short = i => i && BEAMS[i.kind] > level;
        if (!short(item)) return;
        if (short(items[n + 1])) out += slab(stems[n], stems[n + 1], level);
        else if (!short(items[n - 1])) out += n ? slab(stems[n] - 10, stems[n], level) : slab(stems[n], stems[n] + 10, level);
      });
    }
    if (items[0].triplet) out += `<text x="${(stems[0] + stems[stems.length - 1]) / 2}" y="${up ? beamY - 7 : beamY + 19}" class="letter">3</text>`;
    return out;
  }

  // Short lines for notes above or below the staff.
  function shortLines(x, y, top, half) {
    let out = '';
    for (let l = top + 60; l <= y + 1; l += GAP) out += `<path d="M${x - half} ${l}h${half * 2}" class="line"/>`;
    for (let l = top - 12; l >= y - 1; l -= GAP) out += `<path d="M${x - half} ${l}h${half * 2}" class="line"/>`;
    return out;
  }

  /* Signs that belong to one note. */
  function attached(item, yOf, top) {
    if (!item.pitches.length) return has(item, 'ferm') ? fermata(columnAt(item.at).x, top - 8) : '';
    const ink = 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
    const { x, up } = item;
    let out = '', high = item.inkTop - 12;

    // Staccato, tenuto and accents go beside the head, away from the stem.
    let away = up ? item.headBottom + 13 : item.headTop - 13;
    for (const m of ['stacc', 'ten', 'accent']) if (has(item, m)) {
      if (away > top - 2 && away < top + 50 && Math.abs((away - top) % GAP - (up ? 1 : 11)) < 0.5) away += up ? 5 : -5;       // not on a line
      if (m === 'stacc') out += `<circle cx="${x}" cy="${away}" r="2.8" fill="currentColor"/>`;
      if (m === 'ten') out += `<path d="M${x - 7} ${away}h14" ${ink}/>`;
      if (m === 'accent') out += `<path d="M${x - 8} ${away - 4}l16 4l-16 4" ${ink}/>`;
      away += up ? 11 : -11;
    }
    if (!up) high = Math.min(high, away);
    // Everything else stacks up above the note.
    for (const m of item.marks) {
      if (STACKED.includes(m)) high = Math.min(high, top - 8);          // these always sit above the staff
      if (/^[1-5]$/.test(m)) out += `<text x="${x}" y="${high + 4}" class="finger">${m}</text>`;
      else if (m === 'marc') out += `<path d="M${x - 6} ${high + 4}l6 -12l6 12" ${ink}/>`;
      else if (m === 'ferm') out += fermata(x, high + 3);
      else if (m === 'trill') out += `<text x="${x}" y="${high + 4}" class="dyn">tr</text>`;
      else if (m === 'mord' || m === 'lmord') out += `<path d="M${x - 11} ${high + 1}l4 -5l5 6l5 -6l5 6l4 -5" ${ink}/>` + (m === 'lmord' ? `<path d="M${x + 0.5} ${high - 8}v14" ${ink} stroke-width="1.8"/>` : '');
      else if (m === 'turn') out += `<path d="M${x - 8} ${high}c-4 -8 5 -9 8 -2s12 6 8 -2" ${ink}/><circle cx="${x - 7}" cy="${high}" r="2.2" fill="currentColor"/><circle cx="${x + 7}" cy="${high - 4}" r="2.2" fill="currentColor"/>`;
      else continue;
      high -= 17;
    }
    const signRoom = item.pitches.some(p => p.sign) ? 13 : 0;
    if (has(item, 'arp')) {
      let wave = `M${x - 16 - signRoom} ${item.headBottom + 5}`;
      for (let y = item.headBottom + 5; y > item.headTop - 4; y -= 8) wave += 'q-5 -2 0 -4q5 -2 0 -4';
      out += `<path d="${wave}" ${ink}/>`;
    }
    const grace = graceOf(item);
    if (grace) {
      const gx = x - 21 - signRoom, gy = yOf(grace.step);
      out += shortLines(gx, gy, top, 8) + `<ellipse cx="${gx}" cy="${gy}" rx="4.6" ry="3.5" transform="rotate(-20 ${gx} ${gy})" fill="currentColor"/><path d="M${gx + 4.2} ${gy}v-25q1 5 6 9M${gx - 3} ${gy - 11}l13 -8" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
    }
    return out;
  }
  const fermata = (x, y) => `<path d="M${x - 11} ${y}a11 11 0 0 1 22 0" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="${x}" cy="${y - 2.5}" r="2.4" fill="currentColor"/>`;

  /* Ties, slurs and slides. */
  function curves(staff, onPage, right) {
    let out = '';
    const arc = (x1, y1, x2, y2, peak) => `<path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${peak} ${x2} ${y2}" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>`;
    staff.items.forEach((item, n) => {
      const next = staff.items[n + 1];
      const here = onPage.includes(item), there = next && onPage.includes(next);
      if (has(item, '~') && next) for (const p of next.pitches) {
        if (!p.tiedTo || !(here || there)) continue;
        const own = here ? item : next, way = own.up ? 1 : -1;
        const y = own.headBottom - (p.step - Math.min(...own.pitches.map(o => o.step))) * (staff.clef ? 6 : 0) + 8 * way;
        const x1 = here ? item.x + 5 : next.x - 26, x2 = there ? next.x - 5 : right - 5;
        out += arc(x1, y, x2, y, y + 11 * way);
      }
      if (has(item, 'gliss') && here && there) out += `<path d="M${item.x + 12} ${item.headTop + (next.headTop < item.headTop ? -3 : 3)}L${next.x - 13} ${next.headTop + (next.headTop < item.headTop ? 3 : -3)}" stroke="currentColor" stroke-width="2"/>`;
    });
    let open = null;
    for (const item of staff.items) {
      if (has(item, ')') && open) {
        const inside = onPage.filter(i => i.at >= open.at && i.at <= item.at && i.pitches.length);
        if (inside.length) {
          const under = inside.filter(i => i.up).length > inside.length / 2;
          const a = inside[0], b = inside[inside.length - 1];
          const edge = i => (under ? i.inkBottom + 11 : i.inkTop - 11) + (i.marks.some(m => ['stacc', 'ten', 'accent'].includes(m)) && i.up === under ? (under ? 10 : -10) : 0);
          const far = under ? Math.max(...inside.map(edge)) : Math.min(...inside.map(edge));
          const bend = 8 + Math.min(14, (b.x - a.x) * 0.07);
          const peak = far + (under ? bend : -bend) + (far - (edge(a) + edge(b)) / 2);
          out += arc(onPage.includes(open) ? a.x : a.x - 24, edge(a), onPage.includes(item) ? b.x : right - 5, edge(b), peak);
        }
        open = null;
      }
      if (has(item, '(')) open = item;
    }
    return out;
  }

  /* Signs that sit in rows above or below the whole staff. */
  function rows(staff, onPage, lane, right, cols, isTop) {
    let out = '';
    const xOf = item => columnAt(item.at).x;
    const text = (x, y, cls, words, anchor = 'start') => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${words}</text>`;
    const visible = item => onPage.includes(item);
    const first = onPage[0];
    if (isTop && music.tempo && first && staff.items[0] === first) out += text(8, lane.words, 'words', music.tempo);

    let swell = null, octave = null;
    for (const item of staff.items) {
      const x = xOf(item);
      const loud = item.marks.find(isDynamic);
      if (has(item, ']') && swell) {
        if (onPage.some(i => i.at >= swell.at && i.at <= item.at)) {
          const x1 = visible(swell) ? xOf(swell) + (swell.marks.some(isDynamic) ? 18 : 0) : 60, x2 = visible(item) ? x - (loud ? 18 : -4) : right - 8;
          const y = lane.dynamics - 6, grow = has(swell, '<');
          out += `<path d="M${grow ? x2 : x1} ${y - 7}L${grow ? x1 : x2} ${y}L${grow ? x2 : x1} ${y + 7}" fill="none" stroke="currentColor" stroke-width="2"/>`;
        }
        swell = null;
      }
      if (has(item, '<') || has(item, '>')) swell = item;
      if (has(item, '8va') || has(item, '8vb')) octave = item;
      if (has(item, 'loco') && octave) {
        const shown = onPage.filter(i => i.at >= octave.at && i.at <= item.at);
        if (shown.length) {
          const high = has(octave, '8va'), y = high ? lane.octave : lane.octaveLow;
          const x1 = xOf(shown[0]) - 8, x2 = xOf(shown[shown.length - 1]) + 12;
          out += text(x1, y, 'dyn left', high ? '8va' : '8vb') + `<path d="M${x1 + 36} ${y - 6}H${Math.max(x2, x1 + 42)}" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M${Math.max(x2, x1 + 42)} ${y - 7}v${high ? 11 : -11}" stroke="currentColor" stroke-width="1.8"/>`;
        }
        octave = null;
      }
      if (!visible(item)) continue;
      if (loud) out += text(x, lane.dynamics, 'dyn', loud);
      // Words beside a segno or coda sign. Near the right edge they end at the edge, and the sign moves left of them.
      const said = item.marks.filter(m => m[0] === '"').map(m => m.slice(1).replace(/_/g, ' '))[0] || '';
      const sideways = said && (has(item, 'segno') || has(item, 'coda')) ? 24 : 0;
      const tooLong = x + sideways + said.length * 9 > right;
      const signX = sideways && tooLong ? Math.min(x, right - said.length * 9.6 - 25) : x;
      for (const m of item.marks) {
        if (m === 'ped') out += text(x - 8, lane.pedal, 'dyn left', 'Ped.');
        if (m === '*') out += text(x + 10, lane.pedal + 7, 'star', '✱');
        if (m[0] === '@') out += text(x - 7, lane.symbols, 'symbol', chordSymbol(m.slice(1)));
        if (m === 'segno') out += segnoSign(signX, lane.words - 6);
        if (m === 'coda') out += codaSign(signX, lane.words - 6);
        if (m[0] === '=') out += `<rect x="${x - 12}" y="${lane.words - 17}" width="24" height="23" fill="none" stroke="currentColor" stroke-width="2"/>` + text(x, lane.words + 1, 'symbol', m.slice(1), 'middle');
        if (m[0] === '"') {
          out += tooLong ? text(right - 2, lane.words, 'words', said, 'end') : text(x - 7 + sideways, lane.words, 'words', said);
        }
      }
    }
    staff.lines.filter(l => l.type[0] === '[').forEach(l => {
      const stop = staff.lines.filter(o => o.at > l.at + 0.01 && o.type !== '|').map(o => o.at)[0] || music.length;
      const inside = cols.filter(c => c.at >= l.at - 0.001 && c.at < stop - 0.001);
      if (!inside.length) return;
      const x1 = inside[0].x - 14, x2 = inside[inside.length - 1].x + inside[inside.length - 1].width - 14, y = lane.endings - 15;
      out += `<path d="M${x1} ${y + 18}V${y}H${x2}${l.type === '[1' ? `V${y + 18}` : ''}" fill="none" stroke="currentColor" stroke-width="1.8"/>` + text(x1 + 6, y + 17, 'symbol', l.type[1] + '.');
    });
    if (isTop && music.numbers) cols.forEach((c, i) => {
      if (pickup && !c.bar) return;                                // a pickup isn't counted
      if (!i || cols[i - 1].bar !== c.bar) out += text(c.x, lane.numbers, 'finger', c.bar + (pickup ? 0 : 1));
    });
    return out;
  }
  // 'Bb7' -> 'B♭7', leaving the b in words alone
  const chordSymbol = name => name.replace(/^([A-G])b/, '$1♭').replace(/\/([A-G])b/, '/$1♭').replace(/b(\d)/g, '♭$1').replace(/#/g, '♯');
  const segnoSign = (x, y) => `<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M${x + 5} ${y - 6}q-4 -5 -8 -2q-4 4 2 7l4 3q6 4 1 8q-5 3 -9 -3"/><path d="M${x - 8} ${y + 9}L${x + 9} ${y - 9}" stroke-width="1.8"/></g><circle cx="${x - 8}" cy="${y - 1}" r="1.9" fill="currentColor"/><circle cx="${x + 9}" cy="${y + 2}" r="1.9" fill="currentColor"/>`;
  const codaSign = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="6.5" ry="8" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M${x - 11} ${y}h22M${x} ${y - 12}v24" stroke="currentColor" stroke-width="1.8"/>`;

  function rest(item, x, top, oneLine) {
    const ink = 'fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
    let dot = '';
    for (let d = 0; d < item.dots; d++) dot += `<circle cx="${x + 13 + d * 7}" cy="${top + 18}" r="2.3" fill="currentColor"/>`;
    if (item.kind === 'w') return `<rect x="${x - 8}" y="${top + (oneLine ? 24 : 12)}" width="17" height="7" fill="currentColor"/>` + dot;
    if (item.kind === 'h') return `<rect x="${x - 8}" y="${top + 17}" width="17" height="7" fill="currentColor"/>` + dot;
    if (item.kind === 'q') return `<path d="M${x - 3} ${top + 8}l7 9q-8 6 0 14q-9 -3 -8 3q1 4 5 6" ${ink}/>` + dot;
    const count = BEAMS[item.kind];                              // one hook for each flag the note would have
    const one = dy => `<circle cx="${x - 4}" cy="${top + 17 + dy}" r="3" fill="currentColor"/><path d="M${x - 3} ${top + 19 + dy}q5 1 9 -4" ${ink} stroke-width="2"/>`;
    return Array.from({ length: count }, (_, i) => one(i * 10)).join('') + `<path d="M${x + 6} ${top + 15}L${x} ${top + 25 + count * 9}" ${ink} stroke-width="2"/>` + dot;
  }

  function sign(shift, x, y) {
    if (shift === 1) return `<path d="M${x - 2.5} ${y - 10}v21M${x + 2.5} ${y - 12}v21" stroke="currentColor" stroke-width="1.6"/><path d="M${x - 6} ${y - 2}l12 -4M${x - 6} ${y + 6}l12 -4" stroke="currentColor" stroke-width="3.4"/>`;
    if (shift === -1) return `<path d="M${x - 4} ${y - 16}V${y + 6}q9 -5 9 -10q-1 -4 -9 1" fill="none" stroke="currentColor" stroke-width="2"/>`;
    if (shift === 2) return `<path d="M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10" stroke="currentColor" stroke-width="2.6"/>` + [[-5, -5], [5, -5], [-5, 5], [5, 5]].map(([a, b]) => `<rect x="${x + a - 2}" y="${y + b - 2}" width="4" height="4" fill="currentColor"/>`).join('');
    if (shift === -2) return sign(-1, x - 8, y) + sign(-1, x + 1, y);
    return `<path d="M${x - 3.5} ${y - 13}V${y + 5}l7 -3M${x + 3.5} ${y + 12}V${y - 6}l-7 3" fill="none" stroke="currentColor" stroke-width="2"/>`;
  }

  function keySignature(clef, yOf) {
    const order = key > 0 ? [38, 35, 39, 36, 33, 37, 34] : [34, 37, 33, 36, 32, 35, 31];      // F5 C5 G5... or B4 E5 A4...
    const down = { treble: 0, bass: 14, alto: 7 }[clef];
    return order.slice(0, Math.abs(key)).map((s, i) => sign(Math.sign(key), 52 + i * 11, yOf(s - down))).join('');
  }

  // The treble clef curls around the G line. The bass clef's dots hug the F line.
  // The alto clef points at middle C.
  const trebleClef = (x, y) => `<g transform="translate(${x} ${y})" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M2 5C-5 5 -7 -2 -3 -6C2 -12 12 -8 12 1C12 9 5 13 -2 12C-12 11 -16 2 -13 -8C-10 -20 5 -27 7 -41C8 -50 3 -55 0 -51C-5 -45 -3 -34 -1 -24L6 18C8 28 -2 33 -7 27"/><circle cx="-5" cy="25" r="3.5" fill="currentColor" stroke="none"/></g>`;
  const bassClef = (x, y) => `<g transform="translate(${x} ${y})" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"><path d="M-10 0C-11 -9 -3 -13 2 -12C13 -10 12 4 6 13C2 20 -4 25 -12 29"/><circle cx="-7.5" cy="0" r="4" fill="currentColor" stroke="none"/><circle cx="18" cy="-6" r="2.6" fill="currentColor" stroke="none"/><circle cx="18" cy="6" r="2.6" fill="currentColor" stroke="none"/></g>`;
  const altoClef = (x, y) => `<path d="M${x} ${y}v48" stroke="currentColor" stroke-width="5"/><path d="M${x + 6} ${y}v48" stroke="currentColor" stroke-width="1.8"/><path d="M${x + 13} ${y + 7}q2 -6 8 -6q7 1 6 11q-2 10 -10 8q-3 -1 -4 -5q0 6 -6 9q6 3 6 9q1 -4 4 -5q8 -2 10 8q1 10 -6 11q-6 0 -8 -6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>`;

  showPage(0);
  return {
    element: host, music,
    now(i) {
      // Going back to repeat something: clear it, so it can be played again.
      if (i !== current && events[i] && events[i - 1] && events[i].src <= events[i - 1].src) {
        Object.keys(colors).forEach(src => { if (Number(src) >= events[i].src) delete colors[src]; });
      }
      current = i;
      if (events[i] && pageOf(i) !== page) showPage(pageOf(i));
      else paint();
    },
    look(i) { if (pageOf(i) !== page) showPage(pageOf(i)); },
    color(i, name) { colors[events[i].src] = name; paint(); },
    clear() { Object.keys(colors).forEach(i => delete colors[i]); current = -1; showPage(0); },
  };
}
// Signs that stack up above a note.
const STACKED = ['marc', 'ferm', 'trill', 'mord', 'lmord', 'turn'];
