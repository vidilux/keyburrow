/* score.js — written music: understanding it and drawing it.

   Tunes are typed as text, like this:   'E4:q D4 C4 D4 | E4 E4 E4:h'

     E4       a note and its octave. F#4 is F sharp, Bb4 is B flat.
     :q       how long it lasts: w whole, h half, q quarter, e eighth,
              s sixteenth. Add . for dotted (q.) or t for a triplet (et).
              The length carries on until you write a different one.
     C4+E4    notes played together
     r        a rest
     |        a bar line, just to help you read and to catch mistakes

   A step can have `score` (the right hand) and `left` (the left hand).
   `pickup` is how many beats come before the first full bar. */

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

const LENGTHS = { w: 4, h: 2, q: 1, e: 0.5, s: 0.25 };

function readLine(text) {
  let at = 0, kind = 'q', extra = '';
  const items = [];
  for (const token of text.split(/\s+/)) {
    if (!token || token === '|') continue;
    const [what, length] = token.split(':');
    if (length) { kind = length[0]; extra = length[1] || ''; }
    const beats = LENGTHS[kind] * (extra === '.' ? 1.5 : extra === 't' ? 2 / 3 : 1);
    items.push({ at, beats, kind, dotted: extra === '.', triplet: extra === 't', pitches: what === 'r' ? [] : what.split('+').map(pitch) });
    at += beats;
  }
  return { items, beats: at };
}

/* How many sharps (+) or flats (-) each key has. */
const KEY_SIGNS = { C: 0, G: 1, D: 2, A: 3, E: 4, F: -1, Bb: -2, Eb: -3, Ab: -4 };

/* Turn a step into music. `events` lists every moment a key goes down,
   with both hands merged, in order. */
function readMusic(step) {
  const [top, bottom] = (step.time || '4/4').split('/').map(Number);
  const bar = top * 4 / bottom;                                  // quarter notes in a bar
  const pulse = step.pulse || (bottom === 8 ? 1.5 : 1);          // what the foot taps
  const staves = [];
  // A rhythm has no pitches, so draw every note in one place.
  if (step.rhythm) staves.push({ clef: null, ...readLine(step.rhythm.replace(/(^|\s)([whqes][.t]?)(?=\s|$)/g, '$1B4:$2')) });
  if (step.note) staves.push({ clef: step.clef || 'treble', ...readLine(step.note + ':w') });
  if (step.score) staves.push({ clef: step.clef || 'treble', ...readLine(step.score) });
  if (step.left) staves.push({ clef: step.leftClef || 'bass', ...readLine(step.left) });

  const events = [];
  for (const staff of staves) for (const item of staff.items) {
    if (!item.pitches.length) continue;
    let event = events.find(e => Math.abs(e.at - item.at) < 0.001);
    if (!event) events.push(event = { at: item.at, beats: item.beats, pitches: [] });
    event.beats = Math.max(event.beats, item.beats);
    event.pitches.push(...item.pitches.map(p => ({ ...p, beats: item.beats })));
  }
  events.sort((a, b) => a.at - b.at);
  events.forEach(e => { e.midis = [...new Set(e.pitches.map(p => p.midi))]; });
  return { staves, events, top, bottom, bar, pulse, pickup: step.pickup || 0, beats: Math.max(...staves.map(s => s.beats)),
    key: KEY_SIGNS[step.key || 'C'], plain: !!step.note, letters: step.letters };
}

/* Where a note sits, in words: "on the second line". Used in explanations. */
function whereOnStaff(name, clef) {
  const d = pitch(name).step - (clef === 'bass' ? 18 : 30);      // 0 is the bottom line
  const line = ['the bottom line', 'the second line', 'the middle line', 'the fourth line', 'the top line'];
  const space = ['the bottom space', 'the second space', 'the third space', 'the top space'];
  if (d === -1) return 'just below the bottom line';
  if (d === 9) return 'just above the top line';
  if (d < -1) return ['on the short line below the staff', 'just under the first short line below the staff',
    'on the second short line below the staff', 'just under the second short line below the staff'][-2 - d] || 'far below the staff';
  if (d > 9) return d === 10 ? 'on a short line above the staff' : 'above the staff';
  return d % 2 ? 'in ' + space[(d - 1) / 2] : 'on ' + line[d / 2];
}

/* ---------- Drawing ---------- */

/* Draws the music and returns its element, plus ways to color the notes:
     now(i)         mark event i as the one to play
     color(i, name) 'done' or 'missed'
     look(i)        turn to event i without marking it
   Long music is split into pages that turn by themselves. Each page starts
   with the last bar of the page before, so you can always read ahead. */
function drawStaff(step) {
  const music = readMusic(step);
  const GAP = 12;                                                // space between two staff lines
  const PAGE = Math.max(520, Math.min(900, innerWidth * 0.8));   // how wide a page may get
  const { staves, events, bar, pickup, key } = music;
  const barOf = at => Math.floor((at - pickup) / bar + 0.0001) + (pickup ? 1 : 0);

  /* 1. Give every moment in time its own column. */
  const times = [...new Set(staves.flatMap(s => s.items.map(i => i.at.toFixed(3))))].map(Number).sort((a, b) => a - b);
  const columns = times.map((at, i) => {
    const next = times[i + 1] === undefined ? music.beats : times[i + 1];
    return { at, bar: barOf(at), width: 24 + 28 * Math.sqrt(next - at), signs: false };
  });
  const columnAt = at => columns.find(c => Math.abs(c.at - at) < 0.002);

  /* 2. Decide which notes need a sharp, flat or natural sign beside them. */
  const keyShift = letter => key > 0 && 'FCGDAEB'.slice(0, key).includes(letter) ? 1 : key < 0 && 'BEADGCF'.slice(0, -key).includes(letter) ? -1 : 0;
  for (const staff of staves) {
    let memory = {}, inBar = -1;
    for (const item of staff.items) {
      if (barOf(item.at) !== inBar) { memory = {}; inBar = barOf(item.at); }   // signs last for one bar
      for (const p of item.pitches) {
        const expected = p.step in memory ? memory[p.step] : keyShift(p.letter);
        p.sign = p.shift === expected ? null : p.shift;
        memory[p.step] = p.shift;
        if (p.sign !== null) columnAt(item.at).signs = true;
      }
    }
  }
  columns.forEach((c, i) => { c.lead = (c.signs ? 13 : 0) + (i && columns[i - 1].bar !== c.bar ? 14 : 0); });

  /* 3. Split into pages, only at bar lines. */
  const pages = [[]];
  let used = 0, before = { inBar: [], size: 0 };
  for (const b of [...new Set(columns.map(c => c.bar))]) {
    const inBar = columns.filter(c => c.bar === b);
    const size = inBar.reduce((sum, c) => sum + c.width + c.lead, 0);
    if (used && used + size > PAGE) {
      const repeat = before.size + size <= PAGE && before.size < used;     // is there room for the last bar again?
      pages.push(repeat ? [...before.inBar] : []);
      used = repeat ? before.size : 0;
    }
    pages[pages.length - 1].push(...inBar);
    used += size;
    before = { inBar, size };
  }
  const pageOf = i => pages.map(p => p.includes(columnAt(events[i].at))).lastIndexOf(true);

  const host = make('div', { class: 'staff' });
  const colors = {};
  let current = -1, page = -1;

  function showPage(n) {
    page = n;
    host.innerHTML = draw(pages[n], n === pages.length - 1, n === 0) +
      (pages.length > 1 ? `<p>Page ${n + 1} of ${pages.length}</p>` : '');
    paint();
  }
  function paint() {
    host.querySelectorAll('.note').forEach(g => {
      const i = Number(g.dataset.event);
      g.setAttribute('class', 'note ' + (colors[i] || (i === current ? 'now' : '')));
    });
  }

  /* 4. Draw one page as SVG. */
  function draw(cols, isLast, isFirst) {
    let out = '';
    const signs = Math.abs(key);
    const hasClef = !!staves[0].clef;
    let x = (hasClef ? 50 : 14) + (hasClef ? signs * 11 : 0) + (music.plain || !isFirst ? 0 : 30) + 14;
    const barLines = [];
    cols.forEach((c, i) => {
      if (i && cols[i - 1].bar !== c.bar) barLines.push(x + 2);
      x += c.lead;
      c.x = x + 8;
      x += c.width;
    });
    const right = x + 6;

    // Leave room for notes far above or below the lines.
    const tops = [];
    let y = 0;
    for (const staff of staves) {
      const bottomStep = staff.clef === 'bass' ? 18 : 30;
      const steps = staff.items.flatMap(i => i.pitches.map(p => p.step - bottomStep));
      const above = Math.max(26, (Math.max(8, ...steps) - 8) * 6 + 22, Math.max(...steps, 0) < 4 ? 0 : 30);
      const below = Math.max(26, (0 - Math.min(0, ...steps)) * 6 + 20) + (music.letters ? 24 : 0);
      tops.push(y + above);
      y += above + 48 + below;
    }

    staves.forEach((staff, s) => {
      const top = tops[s], base = top + 48;                       // y of the top and bottom lines
      const bottomStep = staff.clef === 'bass' ? 18 : 30;
      const yOf = step => base - (step - bottomStep) * 6;
      const lines = staff.clef ? [0, 1, 2, 3, 4] : [2];
      lines.forEach(l => { out += `<path d="M4 ${top + l * GAP}H${right}" class="line"/>`; });
      if (staff.clef === 'treble') out += trebleClef(24, base - GAP);
      if (staff.clef === 'bass') out += bassClef(24, top + GAP);
      if (staff.clef) out += keySignature(staff.clef, yOf);
      if (!music.plain && isFirst) {
        const tx = (hasClef ? 50 + signs * 11 : 14) + 10;
        out += `<text x="${tx}" y="${top + 22}" class="time">${music.top}</text><text x="${tx}" y="${top + 46}" class="time">${music.bottom}</text>`;
      }
      const onPage = staff.items.filter(i => cols.includes(columnAt(i.at)));
      beamGroups(onPage).forEach(group => { out += drawGroup(group, yOf, top, !staff.clef); });
      if (music.letters) onPage.forEach(i => i.pitches.forEach(p => {
        out += `<text x="${columnAt(i.at).x}" y="${y - 8}" class="letter">${pretty(p.name)}</text>`;
      }));
    });

    const first = tops[0], last = tops[tops.length - 1] + 48;
    const wall = (bx, w) => `<path d="M${bx} ${first}V${last}" stroke="currentColor" stroke-width="${w}"/>`;
    if (!music.plain) {
      barLines.forEach(bx => { out += wall(bx, 1.6); });
      if (isLast) out += wall(right - 7, 1.6) + wall(right - 1.5, 4);
      else out += wall(right - 1, 1.6);
    }
    if (staves.length > 1) out += wall(4, 3);
    return `<svg viewBox="0 0 ${right + 4} ${y}" style="width:${Math.round((right + 4) * 1.12)}px" role="img" aria-label="Written music">${out}</svg>`;
  }

  /* Short notes in the same beat are joined by a beam. */
  function beamGroups(items) {
    const unit = music.bottom === 8 ? 1.5 : 1;
    const groups = [];
    for (const item of items) {
      const last = groups[groups.length - 1];
      const beat = Math.floor((item.at - pickup) / unit + 0.001);
      if (last && last.beat === beat && item.beats < 1 && item.pitches.length && last.joins) last.items.push(item);
      else groups.push({ beat, joins: item.beats < 1 && item.pitches.length > 0, items: [item] });
    }
    return groups.map(g => g.items);
  }

  function drawGroup(items, yOf, top, rhythmOnly) {
    if (!items[0].pitches.length) return rest(items[0], columnAt(items[0].at).x, top);
    const middle = top + 24;
    const ys = items.map(i => i.pitches.map(p => rhythmOnly ? middle : yOf(p.step)));
    const all = ys.flat();
    const up = rhythmOnly || all.reduce((a, b) => a + b, 0) / all.length > middle;
    const beamed = items.length > 1;
    const beamY = up ? Math.min(...all) - 35 : Math.max(...all) + 35;
    let out = '';

    const stems = items.map((item, n) => {
      const x = columnAt(item.at).x;
      const event = events.findIndex(e => Math.abs(e.at - item.at) < 0.002);
      const sx = up ? x + 6.6 : x - 6.6;
      let g = '';
      const sorted = item.pitches.map((p, k) => ({ p, y: ys[n][k] })).sort((a, b) => b.y - a.y);   // lowest first
      let shifted = false;
      sorted.forEach(({ p, y }, k) => {
        // Two notes next to each other can't share a spot, so one moves over.
        shifted = k > 0 && Math.abs(sorted[k - 1].y - y) < 7 && !shifted;
        const hx = shifted ? x + (up ? 13 : 13) : x;
        for (let l = top + 60; l <= y + 1; l += GAP) g += `<path d="M${hx - 12} ${l}h24" class="line"/>`;
        for (let l = top - 12; l >= y - 1; l -= GAP) g += `<path d="M${hx - 12} ${l}h24" class="line"/>`;
        const hollow = item.kind === 'w' || item.kind === 'h';
        g += `<ellipse cx="${hx}" cy="${y}" rx="${item.kind === 'w' ? 8 : 7}" ry="5.2" transform="rotate(-20 ${hx} ${y})" ${hollow ? 'fill="none" stroke="currentColor" stroke-width="2.6"' : 'fill="currentColor"'}/>`;
        if (item.dotted) g += `<circle cx="${x + (sorted.some((o, j) => j && Math.abs(sorted[j - 1].y - o.y) < 7) ? 27 : 14)}" cy="${(y - top) % GAP === 0 ? y - 5 : y}" r="2.3" fill="currentColor"/>`;
        if (!rhythmOnly && p.sign !== null) g += sign(p.sign, x - 17 - (k % 2 && Math.abs(sorted[k - 1].y - y) < 16 && sorted[k - 1].p.sign !== null ? 9 : 0), y);
      });
      const low = sorted[0].y, high = sorted[sorted.length - 1].y;
      const end = beamed ? beamY : up ? high - 35 : low + 35;
      if (item.kind !== 'w') g += `<path d="M${sx} ${up ? low : high}V${end}" stroke="currentColor" stroke-width="1.8"/>`;
      if (!beamed) for (let f = 0; f < { e: 1, s: 2 }[item.kind]; f++) {
        const fy = end + (up ? f * 8 : -f * 8), d = up ? 1 : -1;
        g += `<path d="M${sx} ${fy}q2 ${8 * d} 8 ${12 * d}q3 ${6 * d} 0 ${13 * d}" fill="none" stroke="currentColor" stroke-width="2.4"/>`;
      }
      out += `<g class="note" data-event="${event}">${g}</g>`;
      return sx;
    });

    if (beamed) {
      const slab = (a, b, level) => `<path d="M${a} ${beamY + (up ? 1 : -1) * level * 8}H${b}" stroke="currentColor" stroke-width="5"/>`;
      out += slab(stems[0] - 0.9, stems[stems.length - 1] + 0.9, 0);
      // Sixteenths get a second beam. A lone one gets a short stub.
      items.forEach((item, n) => {
        if (item.kind !== 's') return;
        if (items[n + 1] && items[n + 1].kind === 's') out += slab(stems[n], stems[n + 1], 1);
        else if (!items[n - 1] || items[n - 1].kind !== 's') out += n ? slab(stems[n] - 10, stems[n], 1) : slab(stems[n], stems[n] + 10, 1);
      });
    }
    if (items[0].triplet) out += `<text x="${(stems[0] + stems[stems.length - 1]) / 2}" y="${up ? beamY - 7 : beamY + 19}" class="letter">3</text>`;
    return out;
  }

  function rest(item, x, top) {
    const ink = 'fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
    const dot = item.dotted ? `<circle cx="${x + 13}" cy="${top + 18}" r="2.3" fill="currentColor"/>` : '';
    if (item.kind === 'w') return `<rect x="${x - 8}" y="${top + 12}" width="17" height="7" fill="currentColor"/>` + dot;
    if (item.kind === 'h') return `<rect x="${x - 8}" y="${top + 17}" width="17" height="7" fill="currentColor"/>` + dot;
    if (item.kind === 'q') return `<path d="M${x - 3} ${top + 8}l7 9q-8 6 0 14q-9 -3 -8 3q1 4 5 6" ${ink}/>` + dot;
    const one = dy => `<circle cx="${x - 4}" cy="${top + 17 + dy}" r="3" fill="currentColor"/><path d="M${x - 3} ${top + 19 + dy}q5 1 9 -4" ${ink} stroke-width="2"/>`;
    return one(0) + (item.kind === 's' ? one(10) : '') + `<path d="M${x + 6} ${top + 15}L${x} ${top + (item.kind === 's' ? 42 : 35)}" ${ink} stroke-width="2"/>` + dot;
  }

  function sign(shift, x, y) {
    if (shift === 1) return `<path d="M${x - 2.5} ${y - 10}v21M${x + 2.5} ${y - 12}v21" stroke="currentColor" stroke-width="1.6"/><path d="M${x - 6} ${y - 2}l12 -4M${x - 6} ${y + 6}l12 -4" stroke="currentColor" stroke-width="3.4"/>`;
    if (shift === -1) return `<path d="M${x - 4} ${y - 16}V${y + 6}q9 -5 9 -10q-1 -4 -9 1" fill="none" stroke="currentColor" stroke-width="2"/>`;
    return `<path d="M${x - 3.5} ${y - 13}V${y + 5}l7 -3M${x + 3.5} ${y + 12}V${y - 6}l-7 3" fill="none" stroke="currentColor" stroke-width="2"/>`;
  }

  function keySignature(clef, yOf) {
    const order = key > 0 ? [38, 35, 39, 36, 33, 37, 34] : [34, 37, 33, 36, 32, 35, 31];      // F5 C5 G5... or B4 E5 A4...
    return order.slice(0, Math.abs(key)).map((s, i) => sign(Math.sign(key), 52 + i * 11, yOf(clef === 'bass' ? s - 14 : s))).join('');
  }

  // The treble clef curls around the G line. The bass clef's dots hug the F line.
  const trebleClef = (x, y) => `<g transform="translate(${x} ${y})" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M2 5C-5 5 -7 -2 -3 -6C2 -12 12 -8 12 1C12 9 5 13 -2 12C-12 11 -16 2 -13 -8C-10 -20 5 -27 7 -41C8 -50 3 -55 0 -51C-5 -45 -3 -34 -1 -24L6 18C8 28 -2 33 -7 27"/><circle cx="-5" cy="25" r="3.5" fill="currentColor" stroke="none"/></g>`;
  const bassClef = (x, y) => `<g transform="translate(${x} ${y})" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"><path d="M-10 0C-11 -9 -3 -13 2 -12C13 -10 12 4 6 13C2 20 -4 25 -12 29"/><circle cx="-7.5" cy="0" r="4" fill="currentColor" stroke="none"/><circle cx="18" cy="-6" r="2.6" fill="currentColor" stroke="none"/><circle cx="18" cy="6" r="2.6" fill="currentColor" stroke="none"/></g>`;

  showPage(0);
  return {
    element: host, music,
    now(i) {
      current = i;
      if (events[i] && pageOf(i) !== page) showPage(pageOf(i));
      else paint();
    },
    look(i) { if (pageOf(i) !== page) showPage(pageOf(i)); },
    color(i, name) { colors[i] = name; paint(); },
    clear() { Object.keys(colors).forEach(i => delete colors[i]); current = -1; showPage(0); },
  };
}
