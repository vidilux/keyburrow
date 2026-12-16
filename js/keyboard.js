/* keyboard.js — the on-screen piano.
   Every finger is tracked separately, so chords work. */

/* ---------- Note helpers, used all over the app ---------- */

const NOTE_NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
const FLAT_NAMES = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];
const noteName = (midi, flats) => (flats ? FLAT_NAMES : NOTE_NAMES)[midi % 12];
const isBlack = midi => [1, 3, 6, 8, 10].includes(midi % 12);

/* All the keys from one note to another, e.g. keysBetween(48, 72). */
const keysBetween = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

/* A tiny helper for making page elements:
   make('button', { class: 'big', onclick: go }, 'Start') */
function make(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (value === null || value === undefined || value === false) continue;
    if (name === 'html') node.innerHTML = value;               // only for our own drawings
    else if (name.startsWith('on')) node[name] = value;
    else node.setAttribute(name, value);
  }
  node.append(...children.filter(c => c !== null && c !== undefined));
  return node;
}

/* Draw a piano inside `host`.
     from, to   first and last key (both must be white keys)
     labels     list of keys that show their letter
     flats      true to call black keys flats instead of sharps
     fingers    which finger plays which key, e.g. { 60: 1 } puts a 1 on middle C
     onPress(midi, viaMouse) and onRelease(midi, viaMouse) */
function createKeyboard(host, { from, to, labels = [], fingers: fingerFor = {}, flats = false, onPress = () => {}, onRelease = () => {} }) {
  const all = keysBetween(from, to);
  const whites = all.filter(m => !isBlack(m));
  const width = 100 / whites.length;                  // width of a white key, in %

  const board = make('div', { class: 'keyboard', role: 'group', 'aria-label': 'Piano keyboard' });
  const keys = {};                                    // midi number -> element

  for (const midi of all) {
    const black = isBlack(midi);
    const key = make('div', { class: 'key ' + (black ? 'black' : 'white'), 'data-midi': midi },
      make('span', { class: 'key-label' }, labels.includes(midi) ? noteName(midi, flats) : ''),
      fingerFor[midi] ? make('span', { class: 'key-finger' }, String(fingerFor[midi])) : null);
    if (black) {
      // A black key sits over the line between two white keys.
      const whitesBefore = whites.filter(w => w < midi).length;
      key.style.width = width * 0.62 + '%';
      key.style.left = width * (whitesBefore - 0.31) + '%';
    } else {
      key.style.width = width + '%';
      key.style.left = width * whites.indexOf(midi) + '%';
    }
    keys[midi] = key;
    board.append(key);
  }
  host.replaceChildren(board);

  /* One entry per finger: pointer id -> the note it is holding. */
  const fingers = new Map();

  function down(event) {
    const key = event.target.closest('.key');
    if (!key || event.button > 0 || fingers.has(event.pointerId)) return;
    event.preventDefault();
    const midi = Number(key.dataset.midi);
    const mouse = event.pointerType === 'mouse';
    fingers.set(event.pointerId, { midi, mouse, release: Sound.note(midi) });
    key.classList.add('down');
    onPress(midi, mouse);
  }

  function up(event) {
    const finger = fingers.get(event.pointerId);
    if (!finger) return;
    fingers.delete(event.pointerId);
    letGo(finger);
  }

  function letGo(finger) {
    finger.release();
    // Two fingers may share a key. Only lift it when the last one leaves.
    if ([...fingers.values()].some(f => f.midi === finger.midi)) return;
    keys[finger.midi].classList.remove('down');
    onRelease(finger.midi, finger.mouse);
  }

  function letGoOfEverything() {
    const held = [...fingers.values()];
    fingers.clear();
    held.forEach(letGo);
  }

  board.addEventListener('pointerdown', down);
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', up);
  window.addEventListener('blur', letGoOfEverything);
  // Stops Safari from zooming, selecting text or showing its menu on the keys.
  board.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
  board.addEventListener('contextmenu', e => e.preventDefault());

  return {
    /* Styles: 'glow' (look here), 'right', 'wrong' */
    mark(list, style) { list.forEach(m => keys[m] && keys[m].classList.add(style)); },
    unmark(style) { Object.values(keys).forEach(k => k.classList.remove(style)); },
    flash(midi, style, ms = 450) {
      if (!keys[midi]) return;
      keys[midi].classList.add(style);
      setTimeout(() => keys[midi].classList.remove(style), ms);
    },
    label(list) { list.forEach(m => { if (keys[m]) keys[m].firstChild.textContent = noteName(m, flats); }); },
    destroy() {
      letGoOfEverything();
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      window.removeEventListener('blur', letGoOfEverything);
      board.remove();
    },
  };
}

/* A small picture of a full 88-key piano. The lit part shows which keys
   are on screen. `dot` can point out one key, such as middle C. */
function miniPiano(from, to, dot = null) {
  const whites = keysBetween(21, 108).filter(m => !isBlack(m));
  const x = m => isBlack(m) ? whites.filter(w => w < m).length * 10 - 3 : whites.indexOf(m) * 10;
  const whiteKeys = whites.map(m =>
    `<rect x="${x(m)}" width="9.3" height="44" rx="1.5" class="${m >= from && m <= to ? 'lit' : 'dim'}"/>`).join('');
  const blackKeys = keysBetween(21, 108).filter(isBlack).map(m =>
    `<rect x="${x(m)}" width="6" height="27" rx="1" class="ebony"/>`).join('');
  const marker = dot ? `<circle cx="${x(dot) + 4.6}" cy="36" r="4.4" class="dot"/>` : '';
  return make('div', { class: 'mini-piano', html:
    `<svg viewBox="0 0 520 44" role="img" aria-label="Where these keys sit on a full piano">${whiteKeys}${blackKeys}${marker}</svg>` },
    make('p', {}, 'The lit part of this full-size piano is what you see below.'));
}
