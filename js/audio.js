/* audio.js — every sound in the app, made live with the Web Audio API.
   There are no sound files to download, so it all works offline.

   Notes are "MIDI numbers": middle C is 60, and each step of 1 is the next
   key to the right, counting black keys. So C# is 61, D is 62, and so on. */

const Sound = (() => {
  let ctx = null;      // the AudioContext: the browser's sound engine
  let master = null;   // everything plays through this volume knob

  /* Browsers only allow sound after a tap, so the "Tap to start" button
     calls this. It is safe to call again at any time. */
  function start() {
    if (!ctx) {
      // On newer iPads this lets us play even when the iPad is set to silent.
      try { navigator.audioSession.type = 'playback'; } catch (e) { /* older iPad */ }

      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = 0.55;
      // A compressor stops chords from crackling when many notes add up.
      const squash = ctx.createDynamicsCompressor();
      master.connect(squash);
      squash.connect(ctx.destination);
    }
    return wake();
  }

  /* iPadOS pauses sound when you switch apps. This turns it back on. */
  function wake() {
    if (ctx && ctx.state !== 'running') return ctx.resume().catch(() => {});
    return Promise.resolve();
  }
  ['pointerup', 'touchend', 'click', 'keydown'].forEach(type =>
    window.addEventListener(type, wake, { capture: true, passive: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });

  const now = () => (ctx ? ctx.currentTime : 0);
  const isRunning = () => !!ctx && ctx.state === 'running';
  // How long sound takes to get from the app to your ears, in seconds.
  const latency = () => (ctx && (ctx.outputLatency || ctx.baseLatency)) || 0;

  const frequency = midi => 440 * Math.pow(2, (midi - 69) / 12);

  /* A piano string rings at its main pitch plus quieter, higher "partials"
     that fade faster. Each row is [multiple of the pitch, loudness, fade]. */
  const PARTIALS = [[1, 1, 1], [2, 0.5, 0.75], [3, 0.26, 0.55], [4, 0.14, 0.4], [5, 0.08, 0.3], [6, 0.04, 0.22]];

  /* Play one note. Returns a function that lets go of the key.
     `when` is seconds from now. `hold` releases the key automatically. */
  function note(midi, { when = 0, hold = null, volume = 0.5 } = {}) {
    if (!ctx) return () => {};
    const t = ctx.currentTime + when;
    const f = frequency(midi);
    const ring = 3.2 * Math.pow(2, (60 - midi) / 24);   // low strings ring for longer

    const out = ctx.createGain();
    out.gain.value = volume;
    out.connect(master);

    const strings = PARTIALS.filter(([n]) => n * f < 9000).map(([n, loud, fade]) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.frequency.value = n * f * Math.sqrt(1 + 0.0004 * n * n); // real strings are slightly stretched
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(loud, t + 0.005);        // the hammer strikes
      g.gain.exponentialRampToValueAtTime(0.0001, t + ring * fade); // the string fades
      osc.connect(g).connect(out);
      osc.start(t);
      osc.stop(t + ring * fade + 0.05);
      return osc;
    });
    strings[0].onended = () => out.disconnect();

    let releaseAt = Infinity;              // a held note can still be let go early
    function release(at) {
      const r = typeof at === 'number' ? at : ctx.currentTime;
      if (r >= releaseAt) return;
      releaseAt = r;
      out.gain.cancelScheduledValues(r);
      out.gain.setTargetAtTime(0, r, 0.07);
      strings.forEach(o => { try { o.stop(r + 0.5); } catch (e) { /* already stopped */ } });
    }
    if (hold !== null) release(t + hold);
    return release;
  }

  /* Play notes one after another. A `null` is a silence, and a list inside
     the list, like [60, 64, 67], is a chord.
     `onNote(midi)` runs as each note sounds, so keys can light up in time.
     Returns a function that stops the tune. */
  function sequence(notes, { gap = 0.6, onNote = null, onEnd = null } = {}) {
    const timers = [], letGo = [];
    notes.forEach((item, i) => {
      if (item === null) return;
      timers.push(setTimeout(() => [].concat(item).forEach(midi => {
        letGo.push(note(midi, { hold: gap * 0.95 }));
        if (onNote) onNote(midi);
      }), 80 + i * gap * 1000));
    });
    timers.push(setTimeout(() => onEnd && onEnd(), 80 + notes.length * gap * 1000));
    return () => { timers.forEach(clearTimeout); letGo.forEach(stop => stop()); };
  }

  /* Play written music (see score.js). `bpm` counts the music's own pulse.
     score.js has already worked out how loud, how short and how decorated each
     note is. `onEvent(i)` runs as each moment sounds. Returns a function to stop it. */
  function tune(music, bpm, { onEvent = null, onEnd = null } = {}) {
    const second = 60 / bpm / music.pulse;                 // seconds in a quarter note
    const letGo = [];
    const timers = music.events.map((event, i) => setTimeout(() => {
      const beat = second * event.stretch;                 // longer when the music slows down
      event.pitches.forEach(p => {
        letGo.push(note(p.midi, { when: (p.delay || 0) * beat, hold: p.hold * beat, volume: p.volume }));
        (p.extras || []).forEach(([midi, when, length]) => letGo.push(note(midi, { when: when * beat, hold: length * beat, volume: p.volume })));
      });
      if (onEvent) onEvent(i);
    }, 80 + event.playAt * second * 1000));
    timers.push(setTimeout(() => onEnd && onEnd(), 80 + music.playBeats * second * 1000));
    return () => { timers.forEach(clearTimeout); letGo.forEach(stop => stop()); };
  }

  /* A short wooden tick for counting beats. `at` is an exact AudioContext time. */
  function tick(at, strong) {
    if (!ctx) return () => {};
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = strong ? 1500 : 1000;
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(0.5, at + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, at + 0.07);
    osc.connect(g).connect(master);
    osc.start(at);
    osc.stop(at + 0.1);
    return () => { try { osc.stop(); } catch (e) { /* already stopped */ } };
  }

  /* Little reward sounds: lists of [note, start time]. */
  function jingle(list, volume) {
    list.forEach(([midi, when]) => note(midi, { when, hold: 0.35, volume }));
  }
  const effects = {
    right:   () => jingle([[79, 0.22], [84, 0.31]], 0.2),
    wrong:   () => jingle([[51, 0.22], [50, 0.36]], 0.25),
    finish:  () => jingle([[60, 0], [64, 0.12], [67, 0.24], [72, 0.36], [67, 0.54], [72, 0.66], [76, 0.66]], 0.35),
    goal:    () => jingle([[72, 0], [76, 0.1], [79, 0.2], [84, 0.3], [88, 0.4]], 0.28),
    tryAgain: () => jingle([[64, 0], [62, 0.18], [60, 0.36]], 0.3),
  };

  return { start, wake, now, isRunning, latency, note, sequence, tune, tick, effects };
})();
