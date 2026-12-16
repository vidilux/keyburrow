/* celebrate.js — notes and sparks that fly up from Digby's burrow.
   Celebrate.burst() draws them on a see-through canvas above everything. */

const Celebrate = (() => {
  const COLORS = ['#ffc044', '#ff8b5c', '#5fd6c0', '#f7f0ff', '#f07a92'];
  const SHAPES = ['♪', '♫', '●', '●', '◆'];
  let bits = [];
  let running = false;

  function burst(amount = 70) {
    // Respect the iPad's "Reduce Motion" setting.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.getElementById('sparks');
    canvas.width = innerWidth;
    canvas.height = innerHeight;

    for (let i = 0; i < amount; i++) {
      bits.push({
        x: innerWidth / 2 + (Math.random() - 0.5) * 160,
        y: innerHeight * 0.45,
        vx: (Math.random() - 0.5) * 13,
        vy: -6 - Math.random() * 11,
        size: 12 + Math.random() * 22,
        spin: (Math.random() - 0.5) * 0.15,
        angle: 0,
        life: 1,
        color: pick(COLORS),
        shape: pick(SHAPES),
      });
    }
    if (!running) { running = true; requestAnimationFrame(frame); }
  }

  let last = 0;
  function frame(time) {
    const canvas = document.getElementById('sparks');
    const g = canvas.getContext('2d');
    // `step` is 1 at 60 frames a second, so iPads with 120Hz screens match.
    const step = Math.min(3, last ? (time - last) / 16.7 : 1);
    last = time;

    g.clearRect(0, 0, canvas.width, canvas.height);
    g.textAlign = 'center';
    for (const b of bits) {
      b.vy += 0.32 * step;
      b.x += b.vx * step;
      b.y += b.vy * step;
      b.angle += b.spin * step;
      b.life -= 0.009 * step;
      g.save();
      g.translate(b.x, b.y);
      g.rotate(b.angle);
      g.globalAlpha = Math.max(0, Math.min(1, b.life * 2));
      g.fillStyle = b.color;
      g.font = `${b.size}px sans-serif`;
      g.fillText(b.shape, 0, 0);
      g.restore();
    }
    bits = bits.filter(b => b.life > 0 && b.y < canvas.height + 40);
    if (bits.length) return requestAnimationFrame(frame);
    g.clearRect(0, 0, canvas.width, canvas.height);
    running = false;
    last = 0;
  }

  return { burst };
})();
