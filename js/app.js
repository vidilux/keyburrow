/* app.js — joins everything up: which screen is showing, the pop-up sheets,
   the top bar and the results. It loads last and starts the app. */

const App = (() => {
  const $ = id => document.getElementById(id);

  /* ---------- Screens ---------- */

  let screen = 'start';
  function show(name) {
    screen = name;
    document.querySelectorAll('.screen').forEach(s => { s.hidden = s.id !== name + '-screen'; });
  }

  /* ---------- Opening the app ---------- */

  async function begin() {
    Sound.start();                         // must happen inside the tap, or iPads stay silent
    Sound.note(60, { hold: 0.8 });
    Sound.note(64, { when: 0.12, hold: 0.8 });
    Sound.note(67, { when: 0.24, hold: 0.8 });
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    if (!Store.goal) chooseLevel(true);
    else openPath();
  }

  /* There are two paths: Piano and Sheet Music. `smooth` is for coming back from a lesson. */
  let track = TRACKS[0];
  const scrolls = {};                      // how far down each path was when you left it
  function openTrack(next) {
    if (next === track) return Path.showCurrent($('path'), true);
    scrolls[track.id] = $('path').scrollTop;
    track = next;
    refreshPath();
    if (track.id in scrolls) $('path').scrollTop = scrolls[track.id];
    else Path.showCurrent($('path'));
  }

  function openPath(smooth = false) {
    show('path');
    refreshPath();
    Path.showCurrent($('path'), smooth);
    tellStreakNews();
    offerUpdate();
  }

  let drawnWidth = 0;                      // how wide the window was when the path was drawn
  function refreshPath() {
    drawnWidth = innerWidth;
    drawTopBar();
    Path.draw($('path'), track, pickLesson);
  }

  /* If days were missed, say what happened to the streak. */
  function tellStreakNews() {
    const news = Store.checkStreak();
    if (!news) return;
    drawTopBar();
    if (news.type === 'saved') {
      sheet('happy', 'Your streak is safe',
        `You missed ${news.missed === 1 ? 'a day' : news.missed + ' days'}, so a streak freeze kept your ${news.count}-day streak lit.`,
        [{ text: 'Phew!' }]);
    } else if (news.lost > 1) {
      sheet('think', 'Time for a new streak',
        `Your ${news.lost}-day streak ended, but everything you learned is still here. One lesson lights the lantern again.`,
        [{ text: 'Let’s go' }]);
    }
  }

  /* ---------- Top bar ---------- */

  function drawTopBar() {
    $('tracks').replaceChildren(...TRACKS.map(t =>
      make('button', { class: 'track', 'aria-pressed': String(t === track), onclick: () => openTrack(t) }, t.name)));
    const s = Store.streak, today = Store.todayXp, goal = Store.goalXp();
    const part = Math.min(1, today / goal);
    $('stats').replaceChildren(
      stat('streak' + (s.doneToday ? ' lit' : ''), Icons.lantern, s.count, `${s.count}-day streak`),
      stat('freezes', Icons.freeze, s.freezes, `${s.freezes} streak freezes`),
      make('span', { class: 'stat goal' + (part === 1 ? ' full' : ''), 'aria-label': `${today} of ${goal} XP today` },
        make('span', { class: 'goal-track' }, make('span', { class: 'goal-fill', style: `width:${part * 100}%` })),
        make('b', {}, `${today}/${goal} XP`)));
  }
  const stat = (cls, svg, value, label) => make('span', { class: 'stat ' + cls, 'aria-label': label },
    make('span', { class: 'stat-icon', html: svg }), make('b', {}, String(value)));

  /* ---------- Sheets (pop-ups) ---------- */

  /* sheet(mood, title, body, buttons). Each button is { text, quiet, onTap }.
     `body` can be text or a page element. */
  function sheet(mood, title, body, buttons, canClose = true) {
    const box = $('sheet');
    box.replaceChildren(
      mood ? make('div', { class: 'sheet-digby', html: Digby(mood) }) : '',
      make('h2', {}, title),
      typeof body === 'string' ? make('p', {}, body) : body,
      make('div', { class: 'sheet-buttons' }, ...buttons.map(b =>
        make('button', { class: 'btn' + (b.quiet ? ' quiet' : ''), onclick() { box.close(); if (b.onTap) b.onTap(); } }, b.text))));
    box.oncancel = e => { if (!canClose) e.preventDefault(); };
    box.onclick = e => {                   // tap outside to close
      const r = box.getBoundingClientRect();
      const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      if (canClose && e.target === box && outside) box.close();
    };
    if (!box.open) box.showModal();
  }

  /* ---------- Starting level and daily goal ---------- */

  /* A list where you pick one. `items` are { id, name, about, extra }.
     Returns the list, with the picked id in `list.chosen`. */
  function pickList(items, chosen) {
    const list = make('div', { class: 'goal-options' });
    list.chosen = chosen;
    const options = items.map(item => make('button', { class: 'goal-option', 'aria-pressed': String(item.id === chosen), onclick() {
      list.chosen = item.id;
      options.forEach(o => o.setAttribute('aria-pressed', String(o === this)));
    } }, make('b', {}, item.name), make('span', {}, item.about), item.extra ? make('span', { class: 'goal-xp' }, item.extra) : null));
    list.append(...options);
    return list;
  }

  /* How good are you already? This decides where on the path you begin.
     Starting or moving higher up takes a test. New players begin at the first
     level, and are offered the test once they've picked a daily goal. */
  function chooseLevel(firstTime = false) {
    if (firstTime) Store.setLevel(LEVELS[0].id);
    const needsTest = level => unitsToProve(level).length > 0;
    const list = pickList(LEVELS.map(l => ({ ...l, extra: needsTest(l) ? 'Test' : '' })), Store.level || LEVELS[0].id);
    const save = () => {
      const level = LEVELS.find(l => l.id === list.chosen);
      if (firstTime) return chooseGoal(true, needsTest(level) ? () => offerTest(level, true) : null);
      if (needsTest(level)) return offerTest(level);
      const move = () => { Store.setLevel(level.id); track = TRACKS[0]; openPath(); };
      // Moving down is free, but say so if coming back up would take a test.
      const now = LEVELS.find(l => l.id === Store.level) || LEVELS[0];
      const downTo = UNITS.findIndex(u => u.id === level.start);
      if (!unitsToProve(now, downTo).length) return move();
      sheet('think', `Move down to ${level.name}?`,
        `Coming back up to ${now.name} will take a test. Earlier units are already open, so you can play them without changing level.`,
        [{ text: 'Move down', quiet: true, onTap: move }, { text: `Stay ${now.name}` }]);
    };
    sheet(null, firstTime ? 'Hi, I’m Digby! How well do you play?' : 'Your level',
      make('div', {}, make('p', {}, firstTime ? 'Already play? Pick your level. Those marked “Test” need a short test first.' :
        'This moves your starting point on the Piano path. For levels marked “Test”, pass a short test first.'), list),
      firstTime ? [{ text: 'Next', onTap: save }] : [{ text: 'Cancel', quiet: true }, { text: 'Choose level', onTap: save }], !firstTime);
  }

  /* The level only changes once the test is passed. */
  function offerTest(level, firstTime = false) {
    const test = levelTest(level), count = unitsToProve(level).length;
    sheet('think', `Ready for the ${level.name} test?`,
      `It has ${test.questions} questions on the ${count === 1 ? 'unit' : count + ' units'} you’d skip. Each is asked once, with no hints. Get at least ${test.passMark} right to ${firstTime ? `start at Unit ${UNITS.findIndex(u => u.id === level.start) + 1}. Otherwise you’ll begin at Unit 1, and you can try again any time` : 'move up'}.`,
      [{ text: 'Not now', quiet: true }, { text: 'Start the test', onTap: () => play(test) }]);
  }

  // `next` runs after the goal is saved, if there's more to ask.
  function chooseGoal(firstTime = false, next = null) {
    const list = pickList(Object.entries(Store.GOALS).map(([id, g]) => ({ ...g, id, extra: `${g.xp} XP` })), Store.goal || 'regular');
    sheet(firstTime ? 'happy' : null, firstTime ? 'How much shall we dig each day?' : 'Your daily goal', list,
      [{ text: next ? 'Next' : firstTime ? 'Start digging' : 'Save goal', onTap() { Store.setGoal(list.chosen); openPath(); if (next) next(); } }],
      !firstTime);
  }

  /* ---------- Streak and goal details ---------- */

  function showProgress() {
    const s = Store.streak, goal = Store.GOALS[Store.goal] || Store.GOALS.regular;
    const days = Store.week().map(d => make('div', { class: `day${d.xp ? ' lit' : ''}${d.frozen ? ' frozen' : ''}${d.today ? ' today' : ''}`,
        'aria-label': d.frozen ? 'Freeze used' : `${d.xp} XP` },
      make('span', { class: 'day-icon', html: d.frozen ? Icons.freeze : Icons.lantern }), make('span', {}, d.letter)));

    sheet(null, s.count ? `${s.count}-day streak` : 'Light your first lantern',
      make('div', {},
        make('div', { class: 'week' }, ...days),
        make('p', {}, 'Finish one lesson a day to keep your streak. Each 7 days in a row earns a streak freeze, and so does each checkpoint. A freeze covers one missed day.'),
        make('dl', { class: 'facts' },
          ...fact('Streak freezes', `${s.freezes} of ${Store.MAX_FREEZES}`),
          ...fact('Best streak', s.best === 1 ? '1 day' : `${s.best} days`),
          ...fact('Today', `${Store.todayXp} of ${goal.xp} XP`),
          ...fact('All time', `${Store.xp} XP`)),
        make('div', { class: 'links' },
          make('button', { class: 'link', onclick: () => chooseLevel() }, 'Change my level'),
          make('button', { class: 'link', onclick: confirmErase }, 'Erase my progress'))),
      [{ text: 'Change daily goal', quiet: true, onTap: () => chooseGoal() }, { text: 'Done' }]);
  }
  const fact = (name, value) => [make('dt', {}, name), make('dd', {}, value)];

  function confirmErase() {
    sheet('sad', 'Erase everything?', 'This removes your XP, streak and lessons from this device. It can’t be undone.', [
      { text: 'Erase', quiet: true, onTap() { Store.erase(); track = TRACKS[0]; chooseLevel(true); } },
      { text: 'Keep my progress' },
    ]);
  }

  /* ---------- Choosing and playing a lesson ---------- */

  function pickLesson(lesson) {
    if (!isUnlocked(lesson)) {
      const before = track.lessons[track.lessons.indexOf(lesson) - 1];
      const canSkip = track === TRACKS[0] && LEVELS.some(l => unitsToProve(l).length);      // levels are only for the piano path
      return toast(`Finish “${before.title}” first.${canSkip ? ' Too easy? Tap your streak to test for a higher level.' : ''}`);
    }
    const done = Store.isDone(lesson.id);
    sheet(null, lesson.title, lesson.blurb, [
      { text: 'Not now', quiet: true },
      { text: done ? 'Play again' : 'Start', onTap: () => play(lesson) },
    ]);
  }

  function play(lesson) {
    show('lesson');
    Lesson.start(lesson, {
      onFinish: result => showResults(lesson, result),
      onQuit: () => sheet('sad', lesson.levelTest ? 'Leave this test?' : 'Leave this lesson?',
        lesson.levelTest ? 'Your level will stay as it is.' : 'You’ll lose your progress in it.', [
        { text: 'Leave', quiet: true, onTap() { Lesson.stop(); openPath(); } },
        { text: 'Keep going' },
      ]),
    });
  }

  /* ---------- Results ---------- */

  function showResults(lesson, result) {
    const level = lesson.levelTest;        // only set for a level test
    if (level) track = TRACKS[0];
    if (level && result.passed) Store.setLevel(level.id);
    const r = Store.finishLesson(result);
    show('results');

    const title = !result.passed ? (level ? 'Not quite yet' : 'So close!') : level ? 'Level up!' : lesson.checkpoint ? 'Checkpoint passed!' :
      result.mistakes === 0 ? 'Perfect lesson!' : 'Chamber lit!';
    const line = !result.passed ? `You got ${result.right} of ${result.questions}. You need ${result.passMark} to pass. ${level ? 'Your level stays as it is for now. Keep digging, or try again with new questions.' : 'Replay any lesson to warm up, then try again.'}` :
      level ? `You got ${result.right} of ${result.questions}. You’re now a ${level.name}, starting at Unit ${startUnit() + 1}.` :
      lesson.checkpoint ? `You got ${result.right} of ${result.questions}. Unit complete!` :
      result.mistakes === 0 ? 'Not a single slip.' :
      `You worked through ${result.mistakes} ${result.mistakes === 1 ? 'slip' : 'slips'} and got there.`;

    const total = make('strong', { class: 'xp-total' }, '+0 XP');
    const fill = make('span', { class: 'goal-fill', style: `width:${Math.min(100, 100 * (r.todayXp - r.earned) / r.goal)}%` });

    const news = [];
    if (r.streakNews && r.streakNews.type === 'saved') news.push([Icons.freeze, 'A streak freeze covered the time you were away.']);
    if (r.streakNews && r.streakNews.type === 'lost') news.push([Icons.lantern, `Your ${r.streakNews.lost}-day streak ended while you were away.`]);
    if (r.streakGrew) news.push([Icons.lantern, r.streak === 1 ? 'Your streak has begun: day 1.' : `${r.streak}-day streak!`]);
    if (r.goalHit) news.push([Icons.nugget, 'Daily goal reached!']);
    if (r.freezeEarned) news.push([Icons.freeze, 'You earned a streak freeze. It covers one missed day.']);
    if (!r.saved) news.push([Icons.close, 'Your browser blocked saving, so this progress will be lost. Turn off Private Browsing.']);

    $('results').replaceChildren(
      make('div', { class: 'results-digby', html: Digby(result.passed ? 'cheer' : 'think') }),
      make('h1', {}, title),
      make('p', {}, line),
      total,
      make('ul', { class: 'rewards' }, ...r.rewards.map(([name, xp]) => make('li', {}, name, make('b', {}, `+${xp}`)))),
      make('div', { class: 'results-goal' },
        make('span', { class: 'goal-track' }, fill),
        make('span', {}, `${r.todayXp} of ${r.goal} XP today`)),
      make('ul', { class: 'news' }, ...news.map(([svg, text]) => make('li', {}, make('span', { class: 'stat-icon', html: svg }), text))),
      make('div', { class: 'sheet-buttons' },
        result.passed ? null : make('button', { class: 'btn quiet', onclick: () => play(lesson) }, 'Try again'),
        make('button', { class: 'btn', onclick: () => openPath(true) }, 'Continue')));
    $('results-screen').scrollTop = 0;

    // Celebrate: count up the XP, fill the bar, then a second cheer for the goal.
    countUp(total, r.earned);
    setTimeout(() => { fill.style.width = Math.min(100, 100 * r.todayXp / r.goal) + '%'; }, 400);
    if (!result.passed) return Sound.effects.tryAgain();
    Sound.effects.finish();
    Celebrate.burst(lesson.checkpoint || result.mistakes === 0 ? 110 : 60);
    if (r.goalHit || r.freezeEarned) setTimeout(() => {
      if (screen !== 'results') return;
      Sound.effects.goal();
      Celebrate.burst(70);
    }, 1400);
  }

  function countUp(node, to) {
    let n = 0;
    const timer = setInterval(() => {
      n = Math.min(to, n + 1);
      node.textContent = `+${n} XP`;
      if (n === to) clearInterval(timer);
    }, 40);
  }

  /* ---------- Small messages ---------- */

  let toastTimer;
  function toast(text) {
    const t = $('toast');
    t.textContent = text;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), Math.max(3400, text.length * 65));
  }

  /* ---------- New versions ---------- */

  /* sw.js downloads a new version in full, then it waits here for a good
     moment. A lesson is never interrupted. */
  let newVersion = null, updating = false;
  function offerUpdate() {
    if (!newVersion || $('sheet').open) return;
    const switchOver = () => { updating = true; newVersion.postMessage('switch'); };
    if (screen === 'start') return switchOver();
    if (screen !== 'path') return;
    sheet('cheer', 'Keyburrow has been updated', 'It takes a second to load. Your progress stays.', [
      { text: 'Later', quiet: true, onTap() { newVersion = null; } },      // it'll switch next time you open the app
      { text: 'Update now', onTap: switchOver },
    ]);
  }

  /* ---------- Start up ---------- */

  $('start-digby').innerHTML = Digby('happy');
  $('lesson-quit').innerHTML = Icons.close;
  $('start-button').onclick = begin;
  // Only iPad Safari has `standalone`. It's false in a tab, true from the Home Screen.
  $('install-hint').hidden = navigator.standalone !== false;
  $('stats').onclick = showProgress;

  // Redraw the path when the iPad is turned or the window changes size.
  window.addEventListener('resize', () => {
    if (screen !== 'path' || innerWidth === drawnWidth) return;
    refreshPath();
    Path.showCurrent($('path'));
  });

  // Coming back to the app on a new day.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden || screen !== 'path' || $('sheet').open) return;
    drawTopBar();
    tellStreakNews();
  });

  // Offline support. It needs a web address, so it's skipped if you open the file directly.
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
      const ready = worker => { newVersion = worker; offerUpdate(); };
      if (reg.waiting && navigator.serviceWorker.controller) ready(reg.waiting);
      reg.addEventListener('updatefound', () => {
        const worker = reg.installing;
        worker.addEventListener('statechange', () => {
          if (worker.state === 'installed' && navigator.serviceWorker.controller) ready(worker);
        });
      });
      document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
    }).catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (updating) location.reload(); });
  }

  return { openPath, openTrack, toast };
})();
