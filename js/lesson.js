/* lesson.js — runs one lesson from start to finish.

   Lesson.start(lesson, { onFinish, onQuit }) works through the steps that
   build() returned. A wrong answer sends that step to the back of the line,
   so it comes round again before the lesson ends. Checkpoints ask each
   question once and need a pass mark instead. */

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
    const result = {
      id: lesson.id, checkpoint: !!lesson.checkpoint, questions, mistakes,
      right: questions - mistakes,
      passed: !lesson.checkpoint || questions - mistakes >= PASS_MARK,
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

  /* Digby with a speech bubble holding the question. */
  function ask(stage, step, mood = 'think') {
    stage.append(make('div', { class: 'ask' },
      make('div', { class: 'ask-digby', html: Digby(mood) }),
      make('div', { class: 'bubble' },
        step.again ? make('span', { class: 'again' }, 'Try again') : null,
        make('h2', {}, step.prompt))));
    if (step.map) stage.append(miniPiano(step.keys[0], step.keys[1], step.dot));
    if (step.hand) stage.append(hand(step));
  }

  /* A picture of the right hand, with some fingers lit up. */
  const hand = step => make('div', { class: 'hand', html: RightHand(step.hand, !step.hideNumbers) });

  /* Put the piano on screen for this step. */
  function showPiano(step, handlers = {}) {
    const host = $('lesson-piano');
    host.hidden = false;
    const kb = createKeyboard(host, { from: step.keys[0], to: step.keys[1], labels: step.labels, fingers: step.fingers, ...handlers });
    if (step.glow) kb.mark(step.glow, 'glow');
    onCleanup(kb.destroy);
    return kb;
  }

  /* A button that plays some notes, and plays them once by itself. */
  function listenButton(text, notes, kb = null, gap = 0.6) {
    let cancel = () => {};
    const button = make('button', { class: 'btn listen', onclick: play },
      make('span', { class: 'btn-icon', html: Icons.sound }), text);
    function play() {
      cancel();
      button.classList.add('playing');
      cancel = Sound.sequence(notes, {
        gap,
        onNote: midi => kb && kb.flash(midi, 'sounding', gap * 800),
        onEnd: () => button.classList.remove('playing'),
      });
    }
    later(play, 350);
    onCleanup(() => cancel());
    button.stopPlaying = () => { cancel(); button.classList.remove('playing'); };
    return button;
  }

  /* After a question, show which keys were right. */
  function reveal(kb, accept) {
    kb.unmark('glow');
    kb.mark(accept, 'right');
    kb.label(accept.filter(m => !isBlack(m)));
  }

  /* ---------- The kinds of step ---------- */

  const STEPS = {

    learn(step, stage) {
      const card = make('div', { class: 'learn' },
        step.hand ? hand(step) : make('div', { class: 'learn-digby', html: Digby('happy') }),
        make('div', { class: 'learn-words' }, make('h2', {}, step.title), make('p', {}, step.text)));
      stage.append(card);
      if (step.map) stage.append(miniPiano(step.keys[0], step.keys[1], step.dot));
      const kb = step.keys ? showPiano(step) : null;
      if (step.play) card.lastChild.append(listenButton('Hear it again', step.play, kb));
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
      const listen = step.listen ? listenButton('Play it again', [].concat(step.listen), null, 0.8) : null;
      if (listen) stage.append(listen);

      const kb = showPiano(step, {
        onPress(midi) {
          if (step.answered) return;
          if (listen) listen.stopPlaying();

          if (!step.accept.includes(midi)) {
            kb.flash(midi, 'wrong', 1200);
            if (!isBlack(midi)) kb.label([midi]);      // say which key that was
            reveal(kb, step.accept);
            return answer(step, false);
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
          if (step.all || step.together || step.accept.length === 1) reveal(kb, step.accept);
          else reveal(kb, [midi]);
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
      const listen = step.play ? listenButton('Play it again', step.play) : null;
      if (listen) stage.append(listen);

      const order = step.fixed ? step.options : [...step.options].sort(() => Math.random() - 0.5);
      const buttons = order.map(option => make('button', { class: 'option', ...onAnyFinger(() => choose(option)) }, option));
      stage.append(make('div', { class: 'options' }, ...buttons));

      function choose(option) {
        if (step.answered) return;
        if (listen) listen.stopPlaying();
        const right = option === step.answer;
        buttons[order.indexOf(option)].classList.add(right ? 'right' : 'wrong');
        buttons.forEach((b, i) => {
          if (order[i] === step.answer) b.classList.add('right');
          b.disabled = true;
        });
        if (kb && step.glow) kb.label(step.glow.filter(m => !isBlack(m)));
        answer(step, right);
      }
    },

    /* One slip is forgiven. After a slip the right key lights up to help. */
    melody(step, stage) {
      ask(stage, step);
      let at = 0, slips = 0;
      // Each note shows its letter, or which finger to use if the step asks for that.
      const chipText = m => step.byFinger ? RIGHT_HAND[m] : isBlack(m) ? '♪' : noteName(m);
      const chips = step.notes.map(m => make('span', { class: 'chip' + (step.byFinger ? ' finger' : '') }, String(chipText(m))));
      stage.append(make('div', { class: 'chips' }, ...chips));
      const listen = listenButton('Hear the tune', step.notes, null, 0.5);
      stage.append(listen);

      const kb = showPiano(step, {
        onPress(midi) {
          if (step.answered) return;
          listen.stopPlaying();
          if (midi !== step.notes[at]) {
            slips += 1;
            kb.flash(midi, 'wrong');
            kb.mark([step.notes[at]], 'glow');
            setBar({ text: 'Oops! The glowing key comes next.' });
            return;
          }
          kb.flash(midi, 'right', 300);
          setBar();                     // clear any "Oops" message
          chips[at].classList.add('played');
          at += 1;
          showNext();
          if (at === step.notes.length) {
            const right = slips <= 1;
            answer(step, right, right ? 'You played the whole tune.' : `You got to the end with ${slips} slips. One is fine.`);
          }
        },
      });

      function showNext() {
        kb.unmark('glow');
        chips.forEach((c, i) => c.classList.toggle('next', i === at));
        if (step.guided && at < step.notes.length) kb.mark([step.notes[at]], 'glow');
      }
      showNext();
    },

    beat(step, stage) {
      ask(stage, step);
      const dots = Array.from({ length: step.beats }, () => make('span', { class: 'beat-dot' }));
      const count = make('div', { class: 'count', 'aria-live': 'polite' }, 'Ready?');
      stage.append(count, make('div', { class: 'beats' }, ...dots));

      const gap = 60 / step.bpm;
      let beatTimes = null;        // null until you press Start
      let taps = [];
      let kb = null, wrongKey = false;

      // Runs for every tap, from a piano key or from the big pad.
      function onTap() {
        if (!beatTimes || step.answered) return;
        const t = Sound.now() - Sound.latency();
        if (t < beatTimes[0] - gap * 0.4) return;        // still counting in
        taps.push(t);
        const near = nearest(beatTimes, t);
        if (Math.abs(beatTimes[near] - t) < 0.2) dots[near].classList.add('hit');
      }

      if (step.keys) {
        kb = showPiano(step, { onPress(midi) {
          if (step.answered) return;
          if (step.accept.includes(midi)) return onTap();
          kb.flash(midi, 'wrong');
          wrongKey = true;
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
      invite('You’ll hear four ticks to count you in. Then tap on every tick.');

      async function begin() {
        setBar({ text: 'Listen for the count…' });
        // Wait for the sound to wake up, but not forever.
        await Promise.race([Sound.wake(), new Promise(done => setTimeout(done, 1000))]);
        if (!run || run.queue[0] !== step) return;       // left the step while waiting
        if (!Sound.isRunning()) return invite('The sound is paused. Tap Start to try again.');
        if ($('sheet').open) return invite('Ready when you are.');
        const first = Sound.now() + 0.5;
        const ticks = Array.from({ length: 4 + step.beats }, (_, i) => Sound.tick(first + i * gap, i % 4 === 0));
        beatTimes = dots.map((_, i) => first + (4 + i) * gap);
        taps = [];
        wrongKey = false;

        const timer = setInterval(() => {
          const beat = Math.floor((Sound.now() - Sound.latency() - first) / gap);   // 0-3 is the count-in
          if (beat >= 0 && beat < 4) count.textContent = beat + 1;
          else if (beat >= 4) count.textContent = 'Tap!';
          dots.forEach((d, i) => d.classList.toggle('now', i === beat - 4));
          if (beat >= 4 + step.beats) { stopTicking(); judge(); }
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
          beatTimes = null;
          count.textContent = 'Ready?';
          dots.forEach(d => d.classList.remove('now', 'hit'));
          invite('Let’s take that from the top.');
        }
        document.addEventListener('visibilitychange', interrupted);
        run.restartBeat = restart;
        onCleanup(stopTicking);
      }

      function judge() {
        const result = judgeBeat(beatTimes, taps);
        count.textContent = `${result.hits.filter(Boolean).length} of ${step.beats}`;
        dots.forEach((d, i) => { d.classList.remove('now'); d.classList.toggle('hit', result.hits[i]); d.classList.toggle('miss', !result.hits[i]); });
        if (kb) reveal(kb, step.accept);
        answer(step, result.passed, result.passed ? 'You kept a steady beat.' :
          !taps.length && wrongKey ? 'That was a different key. The right one is lit up now.' :
          !taps.length ? 'Tap once on every tick after the count.' :
          taps.length > step.beats + 2 ? 'Tap just once for each tick.' : 'Try to land right on the ticks. Counting out loud helps.');
      }
    },
  };

  /* ---------- Judging rhythm ---------- */

  const nearest = (beats, t) => beats.reduce((best, b, i) => Math.abs(b - t) < Math.abs(beats[best] - t) ? i : best, 0);

  /* Compare taps with beats (all in seconds). Someone who taps steadily but
     always a touch late (slow speakers, for instance) is still keeping time,
     so first we work out that usual lateness and take it away. */
  function judgeBeat(beats, taps) {
    const offsets = taps.map(t => t - beats[nearest(beats, t)]).sort((a, b) => a - b);
    const middle = offsets.length ? offsets[Math.floor(offsets.length / 2)] : 0;
    const late = Math.max(-0.1, Math.min(0.22, middle));

    const unused = taps.map(t => t - late);
    const hits = beats.map(b => {
      const i = unused.findIndex(t => Math.abs(t - b) <= 0.15);
      if (i < 0) return false;
      unused.splice(i, 1);
      return true;
    });
    const enough = hits.filter(Boolean).length >= Math.ceil(beats.length * 0.75);
    return { hits, extras: unused.length, passed: enough && unused.length <= 2 };
  }

  return { start, stop, judgeBeat, PASS_MARK };
})();
