// The glyph field: raw sales on the left, one gate, checked months on the right.
// It settles for a few seconds and then holds still; moving the pointer stirs it again.
(() => {
  const RAMP = ' .:-=+*#%@';
  const CW = 8, CH = 16, SETTLE = 4500;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const token = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  const hash = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  const noise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi;
    const a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
    return (hash(xi, yi) * (1 - a) + hash(xi + 1, yi) * a) * (1 - b) + (hash(xi, yi + 1) * (1 - a) + hash(xi + 1, yi + 1) * a) * b;
  };

  document.querySelectorAll('canvas.glyphs').forEach((canvas) => {
    const host = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    const keep = [...host.querySelectorAll('[data-clear]')];
    const lanes = [...host.querySelectorAll('[data-raw]')];
    const inks = [1, 2, 3, 4].map((n) => token(`--color-glyph-${n}`)).concat(token('--color-accent-deep'));
    const red = token('--color-error'), font = token('--font-outlier');
    let w = 0, h = 0, clear = [], rows = [], gate = 0, start = performance.now(), frame = 0, last = 0, seen = true;
    let pointer = null;

    const measure = () => {
      const box = host.getBoundingClientRect();
      const ratio = Math.min(devicePixelRatio || 1, 2);
      w = box.width; h = box.height;
      canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const local = (el) => { const r = el.getBoundingClientRect(); return { x0: r.left - box.left, x1: r.right - box.left, y0: r.top - box.top, y1: r.bottom - box.top }; };
      clear = keep.map(local);
      rows = lanes.map((el) => { const r = local(el); return { x: r.x0, y: (r.y0 + r.y1) / 2, raw: el.dataset.raw, low: el.classList.contains('is-low') }; });
      gate = rows.length ? rows[0].x - Math.min(200, w * 0.2) : 0;
    };

    const density = (x, y, t) => {
      const n = noise(x / 90 - t * 0.5, y / 34) * 0.65 + noise(x / 30 - t * 0.9, y / 18) * 0.35;
      let d;
      if (rows.length) {
        if (x > gate - CW) return 0;
        const run = Math.max(0, Math.min(1, x / gate));
        let near = 0;
        rows.forEach((r) => { const s = 78 - 56 * run; near = Math.max(near, Math.exp(-((y - r.y) ** 2) / (2 * s * s))); });
        d = near * (0.45 + 0.75 * run) * (0.3 + 1.15 * n);
      } else {
        const mid = h * 0.5 + Math.sin(x / 210 + t * 0.35) * h * 0.26;
        const s = Math.max(18, h * 0.17);
        d = Math.exp(-((y - mid) ** 2) / (2 * s * s)) * (0.1 + 1.25 * n) * Math.min(1, 0.25 + x / w);
      }
      for (const c of clear) {
        const dx = Math.max(c.x0 - x, 0, x - c.x1), dy = Math.max(c.y0 - y, 0, y - c.y1);
        d *= Math.max(0, Math.min(1, (Math.hypot(dx, dy) - 10) / 48));
      }
      if (pointer) d += 0.45 * Math.exp(-((x - pointer.x) ** 2 + (y - pointer.y) ** 2) / 5000) * (d > 0.04 ? 1 : 0);
      return d;
    };

    const draw = (now) => {
      const t = still ? 2 : Math.min(now - start, 1e9) / 1000;
      ctx.clearRect(0, 0, w, h);
      ctx.font = `500 13px ${font}`;
      ctx.textBaseline = 'middle';
      for (let y = CH / 2; y < h; y += CH) for (let x = 0; x < w; x += CW) {
        const d = density(x, y, t);
        if (d < 0.1) continue;
        const i = Math.min(RAMP.length - 1, Math.floor(d * RAMP.length));
        ctx.fillStyle = inks[Math.min(4, Math.floor(i / 2))];
        ctx.fillText(RAMP[i], x, y);
      }
      if (!rows.length) return;
      ctx.fillStyle = inks[3];
      ctx.fillRect(gate, rows[0].y - 28, 2, rows[rows.length - 1].y - rows[0].y + 56);
      rows.forEach((r) => {
        ctx.fillStyle = r.low ? red : inks[3];
        ctx.fillRect(gate, r.y, r.x - gate, 2);
        ctx.fillRect(gate - 3, r.y - 3, 8, 8);
        const size = ctx.measureText(r.raw).width;
        const x = gate - size - 24;
        if (x < 8 || clear.some((c) => c.x0 < gate && x < c.x1 + 12 && r.y > c.y0 - 12 && r.y < c.y1 + 12)) return;
        ctx.fillStyle = token('--color-paper');
        ctx.fillRect(x - 8, r.y - 11, size + 16, 22);
        ctx.fillStyle = inks[4];
        ctx.fillText(r.raw, x, r.y + 1);
      });
    };

    const loop = (now) => {
      frame = 0;
      if (now - last > 40) { last = now; draw(now); }
      if (seen && !still && (now - start < SETTLE || pointer)) frame = requestAnimationFrame(loop);
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(loop); };
    const refresh = () => { measure(); draw(performance.now()); wake(); };

    let idle;
    if (!still) {
      host.addEventListener('pointermove', (e) => {
        const b = host.getBoundingClientRect();
        pointer = { x: e.clientX - b.left, y: e.clientY - b.top };
        clearTimeout(idle); idle = setTimeout(() => { pointer = null; }, 1200);
        wake();
      });
      host.addEventListener('pointerleave', () => { pointer = null; });
    }
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(host);
    new ResizeObserver(refresh).observe(host);
    document.fonts.ready.then(refresh);
  });
})();
