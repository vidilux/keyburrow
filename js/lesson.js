/* lesson.js — runs one lesson from start to finish.

   Lesson.start(lesson, { onFinish, onQuit }) works through the steps that
   build() returned. A wrong answer sends that step to the back of the line,
   so it comes round again before the lesson ends. Checkpoints and level tests
   ask each question once and need a pass mark instead. */

const Lesson = (() => {
  const PASS_MARK = 10;          // right answers needed in a 12-question checkpoint

  const $ = id => document.getElementById(id);
  let run = null;                // everything about the lesson being played
  let cleanups = [];             // things to stop when the step changes

  const onCleanup = fn => cleanups.push(fn);
  function cleanUp() { cleanups.forEach(fn => fn()); cleanups = []; }
  function later(fn, ms) { const t = setTimeout(fn, ms); onCleanup(() => clearTimeout(t)); }

  /* ---------- The lesson loop ---------- */

  function start(lesson, { onFinish, onQuit }) {
    const steps = lesson.build();
    run = {
      lesson, onFinish, onQuit,
      queue: steps,
      total: steps.length,
      done: 0,
      questions: steps.filter(s => s.type !== 'learn').length,
      mistakes: 0,
      startedAt: Date.now(),
      awayMs: 0,                 // time spent in other apps doesn't count
    };
    $('lesson-quit').onclick = () => {
      if (run.restartBeat) run.restartBeat();   // don't let a beat play on behind the pop-up
      run.onQuit();
    };
    nextStep();
  }

  function stop() { cleanUp(); run = null; }

  // Pause the lesson timer while the app is in the background.
  let hiddenAt = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) hiddenAt = Date.now();
    else if (run && hiddenAt > run.startedAt) run.awayMs += Date.now() - hiddenAt;
  });

  let shownAt = 0;               // when the current step appeared

  function nextStep() {
    cleanUp();
    shownAt = Date.now();
    drawProgress();
    if (!run.queue.length) return finish();

    const step = run.queue[0];
    const stage = $('lesson-stage');
    stage.replaceChildren();
    stage.scrollTop = 0;
    $('lesson-piano').replaceChildren();
    $('lesson-piano').className = 'lesson-piano';
    $('lesson-piano').hidden = true;
    setBar();
    STEPS[step.type](step, stage);
  }

  function drawProgress() {
    const pct = Math.round(100 * run.done / run.total);
    $('lesson-progress-fill').style.width = pct + '%';
    $('lesson-progress').setAttribute('aria-valuenow', pct);
  }

  /* Every question ends here, once, with a right or wrong answer. */
  function answer(step, right, message) {
    if (step.answered) return;
    step.answered = true;
    Store.recordAnswer(step.skill, right);

    run.queue.shift();
    if (right || run.lesson.checkpoint) run.done += 1;
    if (!right) {
      run.mistakes += 1;
      // A copy, so the step starts fresh when it comes back.
      // Listening questions are remade, so you can't just remember the answer.
      if (!run.lesson.checkpoint) run.queue.push({ ...(step.remake ? step.remake() : step), answered: false, again: true });
    }
    drawProgress();

    if (right) Sound.effects.right(); else Sound.effects.wrong();
    const title = right ? pick(['Yes!', 'Got it!', 'Nice one!', 'Spot on!']) : 'Not quite';
    const extra = right ? (message || '') :
      (message || step.why || '') + (run.lesson.checkpoint ? '' : ' You’ll see this one again.');
    setBar({ mood: right ? 'right' : 'wrong', title, text: extra, button: 'Continue', onTap: nextStep });
  }

  function finish() {
    const { lesson, questions, mistakes, startedAt, awayMs, onFinish } = run;
    const passMark = lesson.passMark || PASS_MARK;         // level tests bring their own
    const result = {
      id: lesson.id, checkpoint: !!lesson.checkpoint, levelTest: !!lesson.levelTest, passMark, questions, mistakes,
      right: questions - mistakes,
      passed: !lesson.checkpoint || questions - mistakes >= passMark,
      seconds: Math.round((Date.now() - startedAt - awayMs) / 1000),
    };
    stop();
    onFinish(result);
  }

  /* ---------- Shared pieces of the screen ---------- */

  /* The strip between the question and the piano: feedback and the main button. */
  function setBar({ mood = '', title = '', text = '', button = null, onTap = null } = {}) {
    const bar = $('lesson-bar');
    bar.className = 'lesson-bar ' + mood;
    bar.replaceChildren(make('div', { class: 'bar-words', role: 'status' },
      title ? make('strong', {}, title) : null, text ? make('span', {}, text) : null));
    // A quick double tap on Continue must not also press the next step's button.
    const careful = () => { if (Date.now() - shownAt > 400) onTap(); };
    if (button) bar.append(make('button', { class: 'btn', ...onAnyFinger(careful) }, button));
  }

  /* iPads only send "click" for the first finger. If another finger is still
     resting on the piano, we need to notice this one ourselves. */
  function onAnyFinger(action) {
    return {
      onclick: action,
      onpointerup: e => {
        if (e.pointerType !== 'touch' || e.isPrimary) return;
        // Sliding off the button before lifting cancels, as it does for a normal tap.
        const r = e.currentTarget.getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) action();
      },
    };
  }

  /* Digby with a speech bubble holding the question, and any picture that goes
     with it. `extra` is a button to put beside the bubble. Returns the staff. */
  function ask(stage, step, extra = null) {
    stage.append(make('div', { class: 'ask' + (hasMusic(step) ? ' compact' : '') },
      make('div', { class: 'ask-digby', html: Digby('think') }),
      make('div', { class: 'bubble' },
        step.again ? make('span', { class: 'again' }, 'Try again') : null,
        make('h2', {}, step.prompt)),
      extra));
    return pictures(stage, step);
  }

  const hasMusic = step => !!(step.score || step.left || step.rhythm || step.note) && step.type !== 'spot';
  function pictures(stage, step) {
    if (step.map) stage.append(miniPiano(step.keys[0], step.keys[1], step.dot));
    if (step.hand && step.type !== 'learn') stage.append(hand(step));
    if (!hasMusic(step)) return null;
    const staff = drawStaff(step);
    stage.append(staff.element);
    return staff;
  }

  /* A picture of a hand, with some fingers lit up. */
  const hand = step => make('div', { class: 'hand', html: Hand(step.hand, !step.hideNumbers, step.leftHand) });

  /* Put the piano on screen for this step. */
  function showPiano(step, handlers = {}) {
    const host = $('lesson-piano');
    host.hidden = false;
    const kb = createKeyboard(host, { from: step.keys[0], to: step.keys[1], labels: step.labels, fingers: step.fingers, flats: step.flats, ...handlers });
    if (step.glow) kb.mark(step.glow, 'glow');
    onCleanup(kb.destroy);
    return kb;
  }

  /* A button that plays something. `start(onEnd)` begins the sound and returns
     a way to stop it. It also plays once by itself, unless `auto` is false. */
  function listenButton(text, start, auto = true) {
    let cancel = () => {};
    const button = make('button', { class: 'btn listen', onclick: play },
      make('span', { class: 'btn-icon', html: Icons.sound }), text);
    function play() {
      cancel();
      button.classList.add('playing');
      cancel = start(() => button.classList.remove('playing'));
    }
    if (auto) later(play, 350);
    onCleanup(() => cancel());
    button.stopPlaying = () => { cancel(); button.classList.remove('playing'); };
    return button;
  }
  // The two things a listen button can play: a list of keys, or written music.
  const playKeys = (notes, gap = 0.6, kb = null) => onEnd =>
    Sound.sequence(notes, { gap, onEnd, onNote: midi => kb && kb.flash(midi, 'sounding', gap * 800) });
  const playMusic = (step, music, onEvent, onDone) => onEnd =>
    Sound.tune(music, step.bpm || 92, { onEvent, onEnd() { onEnd(); onDone(); } });

  /* After a question, show which keys were right. Black keys are only named
     once the learner has met sharps and flats. */
  const namesBlackKeys = step => step.flats !== undefined;
  function reveal(kb, accept, step) {
    kb.unmark('glow');
    kb.mark(accept, 'right');
    kb.label(accept.filter(m => !isBlack(m) || namesBlackKeys(step)));
  }

  /* ---------- The kinds of step ---------- */

  const STEPS = {

    learn(step, stage) {
      const card = make('div', { class: 'learn' + (hasMusic(step) ? ' compact' : '') },
        step.hand ? hand(step) : make('div', { class: 'learn-digby', html: Digby('happy') }),
        make('div', { class: 'learn-words' }, make('h2', {}, step.title), make('p', {}, step.text)));
      stage.append(card);
      const staff = pictures(stage, step);
      const kb = step.keys ? showPiano(step) : null;
      const sound = step.play ? playKeys(step.play, 0.6, kb) :
        staff ? playMusic(step, staff.music, i => {
          staff.now(i);
          if (kb) staff.music.events[i].midis.forEach(m => kb.flash(m, 'sounding', 350));
        }, () => staff.clear()) : null;
      if (sound) (staff ? card : card.lastChild).append(listenButton('Hear it again', sound));
      setBar({ text: kb ? 'Try the keys if you like.' : '', button: 'Continue', onTap: () => {
        run.queue.shift();
        run.done += 1;
        nextStep();
      } });
    },

    tap(step, stage) {
      ask(stage, step);
      const found = new Set();           // for "tap them all"
      const held = new Set();            // for "press together"
      const listen = step.listen ? listenButton('Play it again', playKeys([].concat(step.listen), 0.8)) : null;
      if (listen) stage.append(listen);

      const kb = showPiano(step, {
        onPress(midi) {
          if (step.answered) return;
          if (listen) listen.stopPlaying();

          if (!step.accept.includes(midi)) {
            kb.flash(midi, 'wrong', 1200);
            if (!isBlack(midi) || namesBlackKeys(step)) kb.label([midi]);      // say which key that was
            reveal(kb, step.accept, step);
            const octaves = step.note && step.accept.length === 1 && midi % 12 === step.accept[0] % 12;
            return answer(step, false, octaves ? `Right letter, but you need the one ${midi > step.accept[0] ? 'lower down' : 'higher up'}. Use middle C to find your place.` : '');
          }
          if (step.together) {
            held.add(midi);
            if (held.size < step.accept.length) return setBar({ text: 'Keep holding that one and add the other.' });
          } else if (step.all) {
            found.add(midi);
            kb.mark([midi], 'right');
            const left = step.accept.length - found.size;
            if (left) return setBar({ text: `${found.size} found, ${left} to go.` });
          }
          reveal(kb, step.all || step.together ? step.accept : [midi], step);
          answer(step, true);
        },
        onRelease(midi, viaMouse) {
          // A mouse has only one pointer, so on a laptop a click counts as "held" for 2 seconds.
          if (viaMouse) later(() => held.delete(midi), 2000);
          else held.delete(midi);
        },
      });
    },

    choice(step, stage) {
      ask(stage, step);
      let kb = null;
      if (step.keys) kb = showPiano(step);
      const sound = step.play ? playKeys(step.play, step.gap) :
        step.heard ? playMusic(step.heard, readMusic(step.heard), () => {}, () => {}) : null;
      const listen = sound ? listenButton('Play it again', sound) : null;
      if (listen) stage.append(listen);

      const order = step.fixed ? step.options : [...step.options].sort(() => Math.random() - 0.5);
      // With `pictures`, each button shows written music. Its name appears once you've answered.
      const buttons = order.map((option, i) => {
        const picture = step.pictures && drawStaff(step.pictures[option]).element;
        return make('button', { class: 'option' + (picture ? ' picture' : ''), 'data-option': option, 'aria-label': picture ? `Picture ${i + 1}` : null,
          ...onAnyFinger(() => choose(option)) }, picture || option);
      });
      stage.append(make('div', { class: 'options' }, ...buttons));

      function choose(option) {
        // The second half of a double tap must not pick an answer.
        if (step.answered || Date.now() - shownAt < 400) return;
        if (listen) listen.stopPlaying();
        const right = option === step.answer;
        buttons[order.indexOf(option)].classList.add(right ? 'right' : 'wrong');
        buttons.forEach((b, i) => {
          if (order[i] === step.answer) b.classList.add('right');
          if (step.pictures) b.append(make('span', { class: 'picture-name' }, order[i]));
          b.disabled = true;
        });
        if (kb && step.glow) kb.label(step.glow.filter(m => !isBlack(m) || namesBlackKeys(step)));
        answer(step, right);
      }
    },

    /* Find something on the page: tap a note in the written music. `accept`
       lists the right notes, counting from 0. Fingers are wider than notes, so
       the note nearest the tap is the one that counts. */
    spot(step, stage) {
      ask(stage, step);
      const staff = drawStaff(step);
      staff.element.classList.add('tappable');
      stage.append(staff.element);
      setBar({ text: 'Tap a note in the music.' });
      staff.element.onclick = e => {
        if (step.answered || Date.now() - shownAt < 400) return;
        const far = g => {
          const r = g.getBoundingClientRect();
          const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right), dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
          return Math.hypot(dx, dy) + Math.abs((r.left + r.right) / 2 - e.clientX) * 0.01;
        };
        const nearest = [...staff.element.querySelectorAll('.note')].sort((a, b) => far(a) - far(b))[0];
        if (!nearest || far(nearest) > 60) return;
        const i = Number(nearest.dataset.event), right = step.accept.includes(i);
        step.accept.forEach(n => staff.color(n, 'done'));
        if (!right) staff.color(i, 'missed');
        answer(step, right);
      };
    },

    /* Play notes or chords in order, at your own speed. The music is either
       `notes` (shown as letters) or `score` (shown on a staff). About one slip
       in ten is forgiven. Nothing shows which key comes next. If you keep
       missing the same one, the question ends and the answer is shown.
       If the step has `bass`, its chords can be played in any octave and any
       order, but a key listed in `bass` must be the lowest. */
    melody(step, stage) {
      const written = hasMusic(step) ? readMusic(step) : null;
      const groups = written ? written.events.map(e => e.midis) : step.notes.map(n => [].concat(n));
      // In a level test, a single chord must be right first time.
      const allowed = step.strict && groups.length === 1 ? 0 : Math.max(1, Math.floor(groups.length / 10));
      const listen = listenButton(written ? 'Hear it' : 'Hear the tune',
        written ? playMusic(step, written, i => staff.look(i), () => staff.now(at)) : playKeys(step.notes, step.gap || 0.5), !step.hide);
      const staff = ask(stage, step, written ? listen : null);

      // Without a staff, each note shows its letter, its finger, or a chord name.
      let chips = [];
      if (!written) {
        if (!step.hide || step.chips) {
          const text = (g, i) => step.chips ? step.chips[i] : step.byFinger ? RIGHT_HAND[g[0]] :
            isBlack(g[0]) && !namesBlackKeys(step) ? '♪' : noteName(g[0], step.flats);
          chips = groups.map((g, i) => make('span', { class: 'chip' + (step.byFinger ? ' finger' : '') }, String(text(g, i))));
          stage.append(make('div', { class: 'chips' }, ...chips));
        }
        stage.append(listen);
      }

      let at = 0, slips = 0, misses = 0, wrongBottom = false;
      const down = new Map();            // keys held right now, each with the press it came from
      const kb = showPiano(step, {
        onPress(midi) {
          if (step.answered) return;
          listen.stopPlaying();
          if (staff) staff.now(at);      // the demo may have turned the page
          const want = groups[at];
          const letter = m => m % 12;    // the same for a note in every octave
          if (step.bass ? !want.map(letter).includes(letter(midi)) : !want.includes(midi)) {
            slips += 1;
            misses += 1;                 // wrong keys since the last right note or chord
            kb.flash(midi, 'wrong');
            // A level test stops at the first slip too many. Elsewhere you get a few tries.
            if (step.strict ? slips > allowed : misses >= want.length + 2) {
              reveal(kb, want, step);
              return answer(step, false, want.length > 1 ? 'The right keys are lit up now.' : 'The right key is lit up now.');
            }
            const named = !step.strict && (!isBlack(midi) || namesBlackKeys(step));
            // Right letter, wrong octave: say which way to go.
            const twin = step.strict ? undefined : want.find(m => m % 12 === midi % 12);
            setBar({ text: twin !== undefined ? `Right letter, but you need the one ${midi > twin ? 'lower down' : 'higher up'}.` : named ? `Oops! That was ${noteName(midi, step.flats)}. Look again.` : 'Oops! Not that one. Look again.' });
            return;
          }
          kb.flash(midi, 'right', 300);
          down.set(midi, {});
          check();
        },
        onRelease(midi, viaMouse) {
          const press = down.get(midi);  // a mouse click counts as held for 2 seconds
          const letGo = () => {
            if (down.get(midi) === press) down.delete(midi);
            if (wrongBottom && !step.answered) check(true);      // lifting the low key can put it right
          };
          if (viaMouse) later(letGo, 2000); else letGo();
        },
      });

      // Is the chord or note we're waiting for complete? lifting is true when
      // a key went up, so an unfinished chord keeps its hint on screen.
      function check(lifting = false) {
        const want = groups[at], letter = m => m % 12;
        // A key still held from the last chord counts, so fingers can stay put.
        const held = [...down.keys()].sort((a, b) => a - b);
        const got = step.bass ? held.filter(m => want.map(letter).includes(letter(m))) : held;
        if (!want.every(m => (step.bass ? got.map(letter).includes(letter(m)) : got.includes(m)))) {
          if (!lifting) setBar({ text: 'Hold that and add the rest.' });
          return;
        }
        if (step.bass && step.bass[at] !== null && letter(got[0]) !== letter(step.bass[at])) {
          if (step.strict && !wrongBottom) slips += 1;     // in a level test this is a slip
          wrongBottom = true;
          if (step.strict) {
            if (slips > allowed) { reveal(kb, want, step); return answer(step, false, 'Check which note goes at the bottom.'); }
            return setBar({ text: 'Not quite. Look again.' });
          }
          return setBar({ text: `Those are the right notes. Now play them with ${noteName(step.bass[at], step.flats)} at the bottom.` });
        }
        wrongBottom = false;
        setBar();                      // clear any message
        if (chips[at]) chips[at].classList.add('played');
        if (staff) staff.color(at, 'done');
        at += 1;
        misses = 0;
        showNext();
        if (at === groups.length) {
          const right = slips <= allowed;
          answer(step, right, right ? (groups.length > 1 ? 'You played it all the way through.' : step.praise || '') :
            `You got to the end with ${slips} slips. Up to ${allowed} is fine.`);
        }
      }

      function showNext() {
        chips.forEach((c, i) => c.classList.toggle('next', i === at));
        if (staff) staff.now(at);
      }
      showNext();
    },

    /* Anything played in time with a ticking beat:
         beats    tap on every tick
         rhythm   tap a written rhythm
         score    play written music, right keys at the right moment */
    beat(step, stage) {
      const music = hasMusic(step) ? readMusic(step) : null;
      const pitched = !!(step.score || step.left);
      const listen = music ? listenButton('Hear it', playMusic(step, music, i => staff.look(i), () => staff.clear()), false) : null;
      const staff = ask(stage, step, listen);
      const count = make('div', { class: 'count' + (music ? ' small' : '') }, 'Ready?');
      const dots = music ? [] : Array.from({ length: step.beats }, () => make('span', { class: 'beat-dot' }));
      (music ? stage.querySelector('.ask') : stage).append(count);
      if (dots.length) stage.append(make('div', { class: 'beats' }, ...dots));

      // Work everything out in ticks. `gap` is the seconds between ticks.
      const gap = 60 / step.bpm;
      const pulse = music ? music.pulse : 1;
      const perBar = music ? music.bar / pulse : 4;
      let countIn = perBar;
      while (countIn < 3) countIn += perBar;
      // A pickup comes just before beat one, so count most of another bar first.
      if (music && music.pickup) countIn += perBar - music.pickup / pulse;
      const length = music ? music.beats / pulse : step.beats;
      const moments = music ? music.events.map(e => ({ tick: e.at / pulse, midis: pitched ? e.midis : null }))
                            : dots.map((_, i) => ({ tick: i, midis: null }));

      let targets = null;          // when each moment should be played. null until you press Start
      let taps = [], kb = null, wrongKey = false;

      // Runs for every tap, from a piano key or from the big pad.
      function onTap(midi = null) {
        if (!targets || step.answered) return;
        const t = Sound.now() - Sound.latency();
        if (t < targets[0].t - gap * 0.4) return;        // still counting in
        taps.push({ t, midi, until: Infinity });
        const i = targets.findIndex(x => Math.abs(x.t - t) < Math.min(0.2, gap * 0.4) && (!x.midis || x.midis.includes(midi)));
        if (i >= 0) paint(i, true);
        else if (pitched) kb.flash(midi, 'wrong', 250);
      }
      function paint(i, good) {
        if (staff) staff.color(i, good ? 'done' : 'missed');
        else { dots[i].classList.toggle('hit', good); dots[i].classList.toggle('miss', !good); }
      }

      if (step.keys) {
        kb = showPiano(step, { onPress(midi) {
          if (step.answered) return;
          if (listen) listen.stopPlaying();
          if (pitched) return onTap(midi);
          if (step.accept.includes(midi)) return onTap();
          kb.flash(midi, 'wrong');
          wrongKey = true;
        }, onRelease(midi) {
          const tap = taps.filter(x => x.midi === midi).pop();
          if (tap) tap.until = Sound.now() - Sound.latency();
        } });
      } else {
        const host = $('lesson-piano');
        host.hidden = false;
        const pad = make('div', { class: 'pad' }, 'Tap here');
        pad.addEventListener('pointerdown', e => {
          e.preventDefault();
          Sound.note(60, { hold: 0.2 });
          pad.classList.add('down');
          setTimeout(() => pad.classList.remove('down'), 110);
          onTap();
        });
        pad.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
        host.append(pad);
      }

      const invite = text => setBar({ text, button: 'Start', onTap: begin });
      invite(`${music && music.pickup ? 'You’ll hear a count-in. The first notes come just before beat one, so' : `You’ll hear ${countIn} ticks to count you in. Then`} ${pitched ? 'play along in time.' : music ? 'tap the rhythm you see.' : 'tap on every tick.'}`);

      async function begin() {
        if (listen) listen.stopPlaying();
        if (staff) staff.clear();
        setBar({ text: 'Listen for the count…' });
        // Wait for the sound to wake up, but not forever.
        await Promise.race([Sound.wake(), new Promise(done => setTimeout(done, 1000))]);
        if (!run || run.queue[0] !== step) return;       // left the step while waiting
        if (!Sound.isRunning()) return invite('The sound is paused. Tap Start to try again.');
        if ($('sheet').open) return invite('Ready when you are.');
        const first = Sound.now() + 0.5;
        const ticks = Array.from({ length: Math.ceil(countIn + length - 0.001) }, (_, i) => Sound.tick(first + i * gap, i % perBar === 0));
        targets = moments.map(m => ({ t: first + (countIn + m.tick) * gap, midis: m.midis }));
        taps = [];
        wrongKey = false;

        const timer = setInterval(() => {
          const now = Sound.now() - Sound.latency();
          const tick = Math.floor((now - first) / gap);   // the count-in comes first
          if (tick >= 0 && tick < countIn) count.textContent = tick % perBar + 1;
          else if (tick >= countIn) count.textContent = pitched ? 'Play!' : 'Tap!';
          const at = targets.filter(x => x.t <= now + 0.02).length - 1;
          if (staff) { if (at >= 0) staff.now(at); }
          else dots.forEach((d, i) => d.classList.toggle('now', i === at));
          if (now >= first + (countIn + length) * gap) { stopTicking(); judge(); }
        }, 25);
        function stopTicking() {
          clearInterval(timer);
          ticks.forEach(stopTick => stopTick());
          document.removeEventListener('visibilitychange', interrupted);
          if (run) run.restartBeat = null;
        }
        // If you switch apps or open the Leave pop-up partway, start again instead of failing.
        function interrupted() { if (document.hidden) restart(); }
        function restart() {
          stopTicking();
          targets = null;
          count.textContent = 'Ready?';
          dots.forEach(d => d.classList.remove('now', 'hit'));
          if (staff) staff.clear();
          invite('Let’s take that from the top.');
        }
        document.addEventListener('visibilitychange', interrupted);
        run.restartBeat = restart;
        onCleanup(stopTicking);
      }

      function judge() {
        const result = judgeTiming(targets, taps);
        if (staff) staff.clear();
        // In repeated music, a miss either time round should show, so paint the misses last.
        [true, false].forEach(kind => result.hits.forEach((hit, i) => { if (!!hit === kind) paint(i, hit); }));
        if (staff && result.hits.includes(false)) staff.look(result.hits.indexOf(false));   // turn to the first miss
        count.textContent = `${result.hits.filter(Boolean).length} of ${targets.length}`;
        dots.forEach(d => d.classList.remove('now'));
        if (kb && !pitched) reveal(kb, step.accept, step);
        answer(step, result.passed, result.passed ? (pitched ? 'Right notes, right time.' : 'You kept good time.') :
          !taps.length && wrongKey ? 'That was a different key. The right one is lit up now.' :
          !taps.length ? (pitched ? 'Start playing right after the count.' : 'Start tapping right after the count.') :
          result.extras > 2 && taps.length > result.notes + 2 ? 'There were some extra taps. Play each note just once.' :
          pitched ? 'Aim for the right keys first, and let the ticks carry you.' : 'Try to land right on time. Counting out loud helps.');
      }
    },
  };

  /* ---------- Judging timing ---------- */

  /* Compare taps with targets. Times are in seconds. A target with `midis`
     needs those exact keys. Someone who plays steadily but always a touch
     late (slow speakers, for instance) is still keeping time, so first we
     work out that usual lateness and take it away. In a chord, a key still
     held from the chord before counts too. `until` is when a key was let go. */
  function judgeTiming(targets, taps) {
    const wanted = targets.flatMap((x, i) => (x.midis || [null]).map(midi => ({ t: x.t, midi, i })));
    const gaps = targets.slice(1).map((x, i) => x.t - targets[i].t);
    const reach = Math.min(0.16, 0.45 * Math.min(1, ...gaps));      // how far off still counts

    const offsets = taps.map(tap => {
      const same = wanted.filter(w => w.midi === tap.midi).map(w => tap.t - w.t);
      return same.sort((a, b) => Math.abs(a) - Math.abs(b))[0];
    }).filter(o => o !== undefined && Math.abs(o) < 0.4).sort((a, b) => a - b);
    const middle = offsets.length ? offsets[Math.floor(offsets.length / 2)] : 0;
    const late = Math.max(-0.1, Math.min(0.22, middle));

    const unused = taps.map(tap => ({ ...tap, t: tap.t - late }));
    const hits = targets.map(() => true), struck = new Set();
    const missing = [];
    for (const w of wanted) {
      const i = unused.findIndex(tap => tap.midi === w.midi && Math.abs(tap.t - w.t) <= reach);
      if (i < 0) missing.push(w);
      else { unused.splice(i, 1); struck.add(w.i); }
    }
    for (const w of missing) {
      const held = w.midi !== null && taps.some(tap => tap.midi === w.midi && tap.t < w.t && tap.until > w.t);
      if (!held || !struck.has(w.i)) hits[w.i] = false;
    }
    // Three quarters must be right. Short ones always allow one miss.
    const enough = hits.filter(Boolean).length >= Math.min(Math.ceil(targets.length * 0.75), Math.max(2, targets.length - 1));
    return { hits, extras: unused.length, notes: wanted.length, passed: enough && unused.length <= Math.max(2, Math.floor(wanted.length / 4)) };
  }

  return { start, stop, judgeTiming };
})();
