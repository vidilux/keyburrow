/* store.js — everything the app remembers, saved in the browser's localStorage.
   This file also holds the rules for XP, the daily goal and the streak.
   It never touches the screen. */

const Store = (() => {
  const KEY = 'keyburrow.v1';
  const MAX_FREEZES = 2;
  const FREEZE_EVERY = 7;   // earn a freeze each time the streak reaches another 7 days

  const GOALS = {
    casual:  { name: 'Casual',  xp: 10, about: 'One new lesson a day' },
    regular: { name: 'Regular', xp: 30, about: 'Two or three lessons a day' },
    serious: { name: 'Serious', xp: 50, about: 'About four lessons a day' },
  };

  // What a brand new player starts with.
  const fresh = () => ({
    level: null,         // which starting level was picked, e.g. 'tunnel' (see units.js)
    goal: null,          // 'casual', 'regular' or 'serious'
    xp: 0,               // all-time XP
    days: {},            // '2026-01-31': { xp: 25, frozen: false }
    streak: { count: 0, best: 0, lastDay: null, freezes: 0 },
    lessons: {},         // 'u1-l1': { plays: 1, perfect: true }. Passed level tests are here too, as 'test-tunnel'
    skills: {},          // 'find-C': { right: 5, wrong: 1 }  (for the Practice button, later)
  });

  let data = load();

  function load() {
    const base = fresh();
    try {
      const saved = JSON.parse(localStorage.getItem(KEY)) || {};
      // Copy over the blank version, so new features get their default values.
      return { ...base, ...saved, streak: { ...base.streak, ...saved.streak } };
    } catch (e) {
      return base;       // nothing saved yet, or the save was unreadable
    }
  }

  let canSave = true;    // false if the browser refuses, e.g. storage is turned off
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); canSave = true; }
    catch (e) { canSave = false; }
    return canSave;
  }

  /* ---------- Dates. Always the player's own local day. ---------- */

  let clock = () => new Date();   // tests can swap this to pretend it is another day

  const toKey = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()]
    .map(n => String(n).padStart(2, '0')).join('-');
  const today = () => toKey(clock());
  // Turn a day into a plain count of days, so daylight saving can't confuse us.
  const dayNumber = key => { const [y, m, d] = key.split('-').map(Number); return Date.UTC(y, m - 1, d) / 86400000; };
  const fromNumber = n => new Date(n * 86400000).toISOString().slice(0, 10);

  function day(key = today()) {
    return data.days[key] || { xp: 0, frozen: false };
  }
  function changeDay(key, changes) {
    data.days[key] = { ...day(key), ...changes };
  }

  /* ---------- Streak ---------- */

  /* Run when the app opens. Works out whether any days were missed, and
     spends freezes if there are enough to cover all of them. */
  function checkStreak() {
    const s = data.streak;
    if (!s.count || !s.lastDay) return null;
    const gap = dayNumber(today()) - dayNumber(s.lastDay);
    if (gap < -1) { s.lastDay = today(); save(); return null; }  // the iPad's clock was wrong before
    const missed = gap - 1;
    if (missed <= 0) return null;

    if (missed <= s.freezes) {
      for (let i = 1; i <= missed; i++) changeDay(fromNumber(dayNumber(s.lastDay) + i), { frozen: true });
      s.freezes -= missed;
      s.lastDay = fromNumber(dayNumber(today()) - 1);
      save();
      return { type: 'saved', missed, count: s.count };
    }
    const lost = s.count;
    s.count = 0;
    save();
    return { type: 'lost', lost };
  }

  function extendStreak() {
    const s = data.streak;
    if (s.count && s.lastDay && dayNumber(today()) <= dayNumber(s.lastDay)) return false; // already counted today
    s.count += 1;
    s.lastDay = today();
    s.best = Math.max(s.best, s.count);
    return true;
  }

  function addFreeze() {
    if (data.streak.freezes >= MAX_FREEZES) return false;
    data.streak.freezes += 1;
    return true;
  }

  /* ---------- Finishing a lesson ---------- */

  /* `run` is { id, checkpoint, levelTest, passed, mistakes, seconds, questions }.
     Returns everything the results screen needs to celebrate. */
  function finishLesson(run) {
    const streakNews = checkStreak();   // in case days passed with the lesson left open
    const firstTime = !data.lessons[run.id];
    const before = day().xp;

    const rewards = [];
    if (!run.passed) {
      rewards.push(['Good effort', 5]);
    } else {
      const base = run.checkpoint ? 20 : 10;
      rewards.push([firstTime ? (run.levelTest ? 'Test passed' : run.checkpoint ? 'Checkpoint passed' : 'Lesson complete') : 'Replay', firstTime ? base : base / 2]);
      if (run.mistakes === 0) rewards.push(['No mistakes', 5]);
      if (run.seconds <= run.questions * 10) rewards.push(['Quick paws', 5]);

      const old = data.lessons[run.id] || { plays: 0, perfect: false };
      data.lessons[run.id] = { plays: old.plays + 1, perfect: old.perfect || run.mistakes === 0 };
    }

    const earned = rewards.reduce((sum, [, xp]) => sum + xp, 0);
    data.xp += earned;
    changeDay(today(), { xp: before + earned });

    const streakGrew = extendStreak();
    let freezeEarned = false;
    if (streakGrew && data.streak.count % FREEZE_EVERY === 0) freezeEarned = addFreeze();
    if (run.checkpoint && !run.levelTest && run.passed && firstTime) freezeEarned = addFreeze() || freezeEarned;

    const goal = goalXp();
    const saved = save();
    return {
      rewards, earned, firstTime, streakNews, streakGrew, freezeEarned, saved,
      streak: data.streak.count, todayXp: before + earned, goal,
      goalHit: before < goal && before + earned >= goal,
    };
  }

  /* Remember right and wrong answers for each skill. */
  function recordAnswer(skill, right) {
    if (!skill) return;
    const s = data.skills[skill] || { right: 0, wrong: 0 };
    s[right ? 'right' : 'wrong'] += 1;
    data.skills[skill] = s;
    save();
  }

  const goalXp = () => (GOALS[data.goal] || GOALS.regular).xp;

  /* The last 7 days, oldest first, for the little week chart. */
  function week() {
    const end = dayNumber(today());
    return Array.from({ length: 7 }, (_, i) => {
      const n = end - 6 + i;
      const info = day(fromNumber(n));
      return { letter: 'SMTWTFS'[new Date(n * 86400000).getUTCDay()], xp: info.xp, frozen: info.frozen, today: n === end };
    });
  }

  return {
    GOALS, MAX_FREEZES, checkStreak, finishLesson, recordAnswer, goalXp, week,
    get level() { return data.level; },
    setLevel(id) { data.level = id; return save(); },
    get goal() { return data.goal; },
    setGoal(name) { data.goal = name; return save(); },
    get xp() { return data.xp; },
    get todayXp() { return day().xp; },
    get streak() { return { ...data.streak, doneToday: day().xp > 0 }; },
    isDone: id => !!data.lessons[id],
    lesson: id => data.lessons[id],
    get skills() { return data.skills; },
    erase() { data = fresh(); save(); },
    setClock(fn) { clock = fn; },     // only used for testing
  };
})();
