/* Headline: per-word reveal, real text stays intact for screen readers */
(() => {
  const h = document.getElementById('headline');
  h.setAttribute('aria-label', h.textContent.trim().replace(/\s+/g, ' '));
  let i = 0;
  const wrap = el => el.textContent.trim().split(/\s+/).map(w =>
    `<span class="w" aria-hidden="true" style="transition-delay:${i++ * 90}ms">${w}</span>`).join(' ');
  const lines = h.querySelectorAll('.hl');
  if (lines.length) lines.forEach(l => { l.innerHTML = wrap(l); }); else h.innerHTML = wrap(h);
  requestAnimationFrame(() => requestAnimationFrame(() => { document.querySelector('.lockup')?.classList.add('in'); h.classList.add('in'); }));
})();

/* Signature video loop: plays only while on screen (the player itself lives in the layout) */
(() => {
  const loop = document.getElementById('stageLoop');
  if (!loop || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(([en]) => { en.isIntersecting ? loop.play().catch(() => {}) : loop.pause(); }, { threshold: .25 }).observe(loop);
})();

/* Dawn ring: original Canvas 2D particle field (JurisBranded) */
(() => {
  const canvas = document.getElementById('dawn');
  const ctx = canvas.getContext('2d');
  const hero = canvas.parentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COLORS = ['#384676', '#D27232', '#6F7FC0'].map(hex =>
    [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)));

  let W = 0, H = 0, dpr = 1, pts = [], masks = [];
  const ring = { x: 0, y: 0, tx: 0, ty: 0, boost: 0 };
  let hasPointer = false, lastX = 0, lastY = 0, running = false, visible = true, t0 = performance.now();

  function build() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = hero.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const gap = W < 760 ? 40 : 32;
    pts = [];
    // jittered grid: even coverage, organic look
    for (let y = gap / 2; y < H; y += gap) {
      for (let x = gap / 2; x < W; x += gap) {
        pts.push({ x: x + (Math.random() - .5) * gap * .8, y: y + (Math.random() - .5) * gap * .8,
                   seed: Math.random() * Math.PI * 2 });
      }
    }
    if (!ring.x) { ring.x = ring.tx = W / 2; ring.y = ring.ty = H / 2; }
    // keep-clear zones: headline, subline, ask box (in hero coordinates)
    masks = ['.lockup', '#headline', '.sub', '.asklabel', '.ask', '.hint', '.alt'].map(sel => {
      const e = hero.querySelector(sel); if (!e) return null;
      const b = e.getBoundingClientRect();
      return { l: b.left - r.left, t: b.top - r.top, r: b.right - r.left, b: b.bottom - r.top };
    }).filter(Boolean);
  }

  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function colorAt(angle, time) {
    // angle -> 0..1 around the ring, slowly rotating
    let u = ((angle + time * 0.00012) / (Math.PI * 2)) % 1; if (u < 0) u += 1;
    const s = u * 3, i = Math.floor(s) % 3, f = s - Math.floor(s);
    return mix(COLORS[i], COLORS[(i + 1) % 3], f * f * (3 - 2 * f));
  }

  function frame(now) {
    if (!running) return;
    const time = now - t0;
    if (!hasPointer) { // idle drift around centre
      ring.tx = W / 2 + Math.cos(time * 0.00025) * W * 0.12;
      ring.ty = H / 2 + Math.sin(time * 0.0003) * H * 0.10;
    }
    ring.x += (ring.tx - ring.x) * 0.09;
    ring.y += (ring.ty - ring.y) * 0.09;
    ring.boost *= 0.94; // burst relaxes

    ctx.clearRect(0, 0, W, H);
    const R0 = Math.min(W, H) * 0.42;
    const band = R0 * 0.13 * (1 + ring.boost * 0.8);
    const push = 9 * (1 + ring.boost);
    ctx.lineCap = 'round';
    ctx.lineWidth = 2.4;

    for (let k = 0; k < pts.length; k++) {
      const p = pts[k];
      const dx = p.x - ring.x, dy = p.y - ring.y;
      const d = Math.hypot(dx, dy) || 1;
      const a = Math.atan2(dy, dx);
      const R = R0 * (1 + 0.05 * Math.sin(a * 3 + time * 0.0006) + 0.03 * Math.sin(a * 5 - time * 0.0004 + p.seed * 0.2));
      const z = (d - R) / band;
      const I = Math.exp(-z * z);
      if (I < 0.03) continue;
      let m = 1; // fade near text: 0 inside a zone, ramping to 1 over 28px outside it
      for (let q = 0; q < masks.length; q++) {
        const z2 = masks[q];
        const ox = Math.max(z2.l - p.x, 0, p.x - z2.r), oy = Math.max(z2.t - p.y, 0, p.y - z2.b);
        const dd = Math.hypot(ox, oy) - 8;
        if (dd < 28) m = Math.min(m, Math.max(0, dd / 28));
      }
      if (m <= 0) continue;
      const nx = dx / d, ny = dy / d;
      const off = push * I;
      const len = 6 + 9 * I;
      const cx = p.x + nx * off, cy = p.y + ny * off;
      const c = colorAt(a, time);
      ctx.strokeStyle = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${Math.min(1, I * 1.5 * m).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(cx - nx * len / 2, cy - ny * len / 2);
      ctx.lineTo(cx + nx * len / 2, cy + ny * len / 2);
      ctx.stroke();
    }
    if (!reduced) requestAnimationFrame(frame);
  }

  function start() { if (running || !visible) return; running = true; requestAnimationFrame(frame); }
  function stop() { running = false; }

  window.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const r = hero.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const v = Math.hypot(x - lastX, y - lastY);
    lastX = x; lastY = y;
    hasPointer = true;
    ring.tx = x; ring.ty = y;
    ring.boost = Math.min(1, Math.max(ring.boost, v / 60)); // speed -> burst
  }, { passive: true });
  document.addEventListener('pointerleave', () => { hasPointer = false; });

  new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? start() : stop(); }).observe(hero);
  document.addEventListener('visibilitychange', () => { document.hidden ? stop() : start(); });
  let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(build, 150); });

  build();
  document.fonts && document.fonts.ready.then(build);
  setTimeout(build, 900);
  if (reduced) { running = true; frame(performance.now()); running = false; } else { start(); }
})();
