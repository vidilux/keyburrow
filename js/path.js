/* path.js — the scrolling burrow. Each unit is a layer of earth, and each
   lesson is a chamber on a tunnel that winds its way down. */

const Path = (() => {
  const ROW = 148;             // height of one chamber's row
  const HEADER = 120;          // space for the unit's name
  // How far each chamber leans from the middle: -1 is left, 1 is right.
  const LEANS = [-0.55, 0.5, -0.35, 0.6, 0];

  /* Draw the whole path. `onPick(lesson, unit)` runs when a chamber is tapped. */
  function draw(host, onPick) {
    const width = host.clientWidth;
    const swing = Math.min(width * 0.3, 270);          // how wide the tunnel winds
    const current = ALL_LESSONS.find(l => !Store.isDone(l.id));

    host.replaceChildren(meadow(), ...UNITS.map((unit, n) => {
      const flip = n % 2 ? -1 : 1;                     // mirror every other unit
      const spots = unit.lessons.map((lesson, i) => ({
        lesson,
        x: width / 2 + LEANS[i % LEANS.length] * flip * swing,
        y: HEADER + ROW * (i + 0.5),
      }));
      const height = HEADER + ROW * unit.lessons.length + 30;

      const layer = make('section', { class: 'layer', style: `height:${height}px; --soil:${unit.color}` });
      layer.append(
        make('div', { class: 'layer-art', html: tunnel(width, height, spots, n) }),
        header(unit, n));
      spots.forEach(spot => layer.append(...chamber(spot, unit, width, spot.lesson === current, onPick)));
      return layer;
    }));
  }

  /* The evening sky above ground, with the way in. */
  function meadow() {
    return make('div', { class: 'meadow', html: `
      <svg viewBox="0 0 1200 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <g fill="#fff3d6"><circle cx="210" cy="50" r="2.5"/><circle cx="345" cy="92" r="2"/><circle cx="470" cy="36" r="2"/><circle cx="742" cy="60" r="2.5"/><circle cx="1010" cy="40" r="2"/><circle cx="905" cy="104" r="1.8"/></g>
        <circle cx="850" cy="66" r="27" fill="#ffe3a3"/><circle cx="861" cy="58" r="23" fill="#3b3565"/>
        <path d="M0 190Q200 110 420 168T820 150t380 24v66H0z" fill="#6d4a6b"/>
        <path d="M0 214Q300 150 600 186t600 12v42H0z" fill="#4d6250"/>
        <path d="M535 240v-18a65 58 0 0 1 130 0v18z" fill="#33222f"/>
      </svg>` });
  }

  function header(unit, n) {
    const done = unit.lessons.filter(l => Store.isDone(l.id)).length;
    const built = unit.lessons.some(isBuilt);
    return make('header', { class: 'layer-title' },
      make('h2', {}, `Unit ${n + 1}: ${unit.title}`),
      make('p', {}, built ? `${done} of ${unit.lessons.length} chambers lit` : 'Not built yet'));
  }

  /* The tunnel: one thick line through every chamber. It enters and leaves
     each layer in the middle, so the layers join up. */
  function tunnel(width, height, spots, n) {
    const points = [{ x: width / 2, y: -2 }, { x: width / 2, y: HEADER - 24 }, ...spots, { x: width / 2, y: height + 2 }];
    let line = `M${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i], mid = (a.y + b.y) / 2;
      line += ` C${a.x} ${mid} ${b.x} ${mid} ${b.x} ${b.y}`;
    }

    // Light the tunnel as far as the player has dug.
    const lit = spots.filter(s => Store.isDone(s.lesson.id));
    let glow = '';
    if (lit.length > 1) {
      glow = `M${lit[0].x} ${lit[0].y}`;
      for (let i = 1; i < lit.length; i++) {
        const a = lit[i - 1], b = lit[i], mid = (a.y + b.y) / 2;
        glow += ` C${a.x} ${mid} ${b.x} ${mid} ${b.x} ${b.y}`;
      }
    }

    // Pebbles in the soil. The "random" spots are worked out from the unit
    // number so they stay put each time the path is drawn.
    let pebbles = '';
    for (let i = 0; i < 26; i++) {
      const r = k => { const v = Math.sin((n + 1) * 91.7 + i * 37.3 + k * 11.9) * 1000; return v - Math.floor(v); };
      pebbles += `<ellipse cx="${(r(1) * width).toFixed()}" cy="${(40 + r(2) * (height - 70)).toFixed()}" rx="${(5 + r(3) * 15).toFixed()}" ry="${(4 + r(4) * 8).toFixed()}"/>`;
    }

    return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" aria-hidden="true">
      <g class="pebbles">${pebbles}</g>
      <path d="${line}" class="tunnel-edge"/><path d="${line}" class="tunnel"/>
      ${glow ? `<path d="${glow}" class="tunnel-lit"/>` : ''}
    </svg>`;
  }

  /* One lesson: a round chamber, its name, and Digby if it's next. */
  function chamber({ lesson, x, y }, unit, width, isCurrent, onPick) {
    const done = Store.isDone(lesson.id);
    const open = isUnlocked(lesson) && isBuilt(lesson);
    const state = done ? 'done' : open ? 'open' : 'locked';
    const glyph = !open ? Icons.lock : Icons[lesson.glyph] || null;

    const button = make('button', {
      class: `chamber ${state}${lesson.checkpoint ? ' gate' : ''}${isCurrent && open ? ' current' : ''}`,
      style: `left:${x}px; top:${y}px`,
      'aria-label': `${lesson.title}${done ? ', done' : open ? '' : ', locked'}`,
      onclick: () => onPick(lesson, unit),
    });
    if (glyph) button.innerHTML = glyph;
    else button.textContent = lesson.glyph;
    if (done) button.append(make('span', { class: 'tick', html: Icons.check }));

    // Put the name on whichever side has more room.
    const onRight = x <= width / 2;
    const name = make('div', {
      class: `chamber-name ${state}`,
      style: onRight ? `left:${x + 66}px; top:${y}px` : `right:${width - x + 66}px; top:${y}px; text-align:right`,
    }, lesson.title);

    const parts = [button, name];
    if (isCurrent && open) {
      parts.push(make('div', { class: 'path-digby', html: Digby('happy'),
        style: onRight ? `left:${x - 148}px; top:${y}px` : `left:${x + 58}px; top:${y}px` }));
    }
    return parts;
  }

  /* Bring the next lesson into view. */
  function showCurrent(host, smooth) {
    const spot = host.querySelector('.chamber.current') || [...host.querySelectorAll('.chamber.done')].pop();
    if (spot) spot.scrollIntoView({ block: 'center', behavior: smooth ? 'smooth' : 'auto' });
  }

  return { draw, showCurrent };
})();
