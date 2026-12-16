/* mascot.js — the drawings: Digby the badger and the small icons.
   They are SVG text, so they stay sharp at any size and need no image files. */

/* Digby('happy' | 'cheer' | 'think' | 'sad') returns his picture. */
function Digby(mood = 'happy') {
  const dark = '#2a2230', fur = '#857b92', limb = '#5d5070', white = '#fffaf2', lamp = '#ffc044';

  const eyes = {
    happy: `<circle cx="70" cy="90" r="9" fill="${white}"/><circle cx="130" cy="90" r="9" fill="${white}"/>
            <circle cx="72" cy="91" r="5" fill="${dark}"/><circle cx="128" cy="91" r="5" fill="${dark}"/>`,
    cheer: `<path d="M60 93q10-13 20 0M120 93q10-13 20 0" fill="none" stroke="${white}" stroke-width="5" stroke-linecap="round"/>`,
    think: `<circle cx="70" cy="90" r="9" fill="${white}"/><circle cx="130" cy="90" r="9" fill="${white}"/>
            <circle cx="73" cy="86" r="5" fill="${dark}"/><circle cx="133" cy="86" r="5" fill="${dark}"/>`,
    sad:   `<circle cx="70" cy="92" r="9" fill="${white}"/><circle cx="130" cy="92" r="9" fill="${white}"/>
            <circle cx="71" cy="95" r="5" fill="${dark}"/><circle cx="129" cy="95" r="5" fill="${dark}"/>`,
  }[mood];

  const mouth = {
    happy: `<path d="M86 127q14 13 28 0" fill="none" stroke="${dark}" stroke-width="4" stroke-linecap="round"/>`,
    cheer: `<path d="M85 125q15 24 30 0z" fill="#c9415b" stroke="${dark}" stroke-width="4" stroke-linejoin="round"/>`,
    think: `<path d="M93 130h16" fill="none" stroke="${dark}" stroke-width="4" stroke-linecap="round"/>`,
    sad:   `<path d="M88 134q12-10 24 0" fill="none" stroke="${dark}" stroke-width="4" stroke-linecap="round"/>`,
  }[mood];

  // Arms go up when he is cheering.
  const arms = mood === 'cheer'
    ? `<path d="M50 165Q22 145 20 112M150 165q28-20 30-53" fill="none" stroke="${limb}" stroke-width="20" stroke-linecap="round"/>`
    : `<path d="M50 162q-12 16-4 32M150 162q12 16 4 32" fill="none" stroke="${limb}" stroke-width="20" stroke-linecap="round"/>`;

  // His scarf is a strip of piano keys.
  const scarfKeys = [62, 76, 99, 113, 127].map(x => `<rect x="${x}" y="143" width="8" height="11" rx="1.5" fill="${dark}"/>`).join('');

  return `<svg class="digby ${mood}" viewBox="0 0 200 210" aria-hidden="true">
    <ellipse cx="100" cy="178" rx="54" ry="32" fill="${fur}"/>
    ${arms}
    <ellipse cx="100" cy="184" rx="31" ry="23" fill="${dark}"/>
    <rect x="50" y="142" width="100" height="20" rx="9" fill="${white}" stroke="${dark}" stroke-width="3"/>${scarfKeys}
    <circle cx="48" cy="56" r="16" fill="${limb}"/><circle cx="48" cy="54" r="8" fill="${white}"/>
    <circle cx="152" cy="56" r="16" fill="${limb}"/><circle cx="152" cy="54" r="8" fill="${white}"/>
    <path d="M100 38c42 0 66 24 66 54 0 26-24 36-40 48-8 6-16 9-26 9s-18-3-26-9c-16-12-40-22-40-48 0-30 24-54 66-54z" fill="${white}"/>
    <path d="M62 49c-8 14-13 32-9 48 4 15 16 22 31 25 5-18 5-54-1-81-8 1-15 4-21 8z" fill="${dark}"/>
    <path d="M138 49c8 14 13 32 9 48-4 15-16 22-31 25-5-18-5-54 1-81 8 1 15 4 21 8z" fill="${dark}"/>
    ${eyes}
    <ellipse cx="100" cy="114" rx="11" ry="8" fill="${dark}"/><ellipse cx="97" cy="111" rx="3" ry="2" fill="#8d8499"/>
    ${mouth}
    <path d="M46 62Q100 34 154 62" fill="none" stroke="#e2683c" stroke-width="8"/>
    <circle cx="100" cy="46" r="19" fill="${lamp}" opacity=".3"/>
    <circle cx="100" cy="46" r="13" fill="#e2683c"/><circle cx="100" cy="46" r="9" fill="${lamp}"/><circle cx="97" cy="43" r="3" fill="#fff"/>
  </svg>`;
}

/* A hand seen from above, as you see your own on the keys. It draws the right
   hand, or the left if `left` is true.
   `lit` lists the fingers to light up. 1 is the thumb, 5 is the pinky. */
function Hand(lit = [], showNumbers = true, left = false) {
  const flip = x => (left ? 188 - x : x);
  const tips = { 1: [30, 100], 2: [66, 40], 3: [98, 24], 4: [129, 34], 5: [157, 60] };
  const bases = { 1: [72, 146], 2: [78, 112], 3: [99, 108], 4: [120, 111], 5: [139, 120] };
  const fingers = [1, 2, 3, 4, 5].map(n => {
    const x = flip(tips[n][0]), y = tips[n][1], bx = flip(bases[n][0]), by = bases[n][1];
    const on = lit.includes(n);
    return `<path d="M${bx} ${by}L${x} ${y}" stroke="${on ? '#ffc044' : '#c3b4d2'}" stroke-width="25" stroke-linecap="round"/>` +
      (showNumbers ? `<text x="${x}" y="${y + 6}" text-anchor="middle" font-size="18" font-weight="800" fill="#2a2230">${n}</text>` : '');
  }).join('');
  return `<svg viewBox="8 4 172 188" role="img" aria-label="${left ? 'Left' : 'Right'} hand${lit.length === 1 && showNumbers ? `, finger ${lit[0]} lit` : ''}">
    <rect x="${left ? 36 : 65}" y="98" width="87" height="84" rx="32" fill="#a796b8"/>${fingers}</svg>`;
}

const icon = inner => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

const Icons = {
  sound:   icon('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>'),
  close:   icon('<path d="M6 6l12 12M18 6L6 18"/>'),
  lock:    icon('<rect x="5.5" y="11" width="13" height="9" rx="2.5" fill="currentColor"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>'),
  check:   icon('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  // The streak is a lantern that stays lit.
  lantern: icon('<path d="M8 7h8M9 7a3 3 0 0 1 6 0M7.5 19.5h9"/><path d="M8 7.5L7 19h10L16 7.5z"/><path d="M12 10.5c2 2 2 3 2 4a2 2 0 0 1-4 0c0-1 .8-1.7 2-4z" fill="currentColor" stroke="none"/>'),
  // A streak freeze is an ice crystal.
  freeze:  icon('<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/>'),
  // XP is a gold nugget.
  nugget:  icon('<path d="M7 5.5l7-1.5 6 5-1 7-6 4.5-8-2.5-2-7z" fill="currentColor"/>'),
  hand:    icon('<path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V11M11 10.5V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v8.5c0 3.5-2 6-5.5 6-2.5 0-4-1-5.2-3L4 13.5a1.4 1.4 0 0 1 2.3-1.5L8 14"/>'),
  lefthand: icon('<g transform="matrix(-1 0 0 1 24 0)"><path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V11M11 10.5V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v8.5c0 3.5-2 6-5.5 6-2.5 0-4-1-5.2-3L4 13.5a1.4 1.4 0 0 1 2.3-1.5L8 14"/></g>'),
  clef:    icon('<path transform="translate(12.5 15.5) scale(.25)" stroke-width="8" d="M2 5C-5 5 -7 -2 -3 -6C2 -12 12 -8 12 1C12 9 5 13 -2 12C-12 11 -16 2 -13 -8C-10 -20 5 -27 7 -41C8 -50 3 -55 0 -51C-5 -45 -3 -34 -1 -24L6 18C8 28 -2 33 -7 27"/>'),
  bass:    icon('<path transform="translate(9.5 8.5) scale(.48)" stroke-width="4.5" d="M-10 0C-11 -9 -3 -13 2 -12C13 -10 12 4 6 13C2 20 -4 25 -12 29M18 -6v.1M18 6v.1"/>'),
  half:    icon('<ellipse cx="9" cy="18" rx="4.2" ry="3" transform="rotate(-20 9 18)"/><path d="M13.2 17V3"/>'),
  whole:   icon('<ellipse cx="12" cy="12" rx="7" ry="4.6" transform="rotate(-15 12 12)"/>'),
  keys:    icon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M9 13v6M15 13v6"/><path d="M8 5h3v8H8zM13.5 5h3v8h-3z" fill="currentColor" stroke="none"/>'),
  gate:    icon('<path d="M5 20v-9a7 7 0 0 1 14 0v9M3 20h18"/><path d="M9.5 20v-8M14.5 20v-8M5 15h14"/>'),
};
