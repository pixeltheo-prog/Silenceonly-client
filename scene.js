'use strict';
// The mountains of the client's menu, layer by layer as in IntroPlan.java: [picture, x, y, w, h, speed, offset, source w, source h, opacity]
(() => {
  const FOG = [211, 206, 227], W = 1920, H = 1080;
  const LAYERS = [['sky', -2, -2, 1924, 1084], ['stratus', -20, 215, 1960, 400, 4, 0, 1250, 254, .24], ['r5', -240, 300, 2400, 520], ['fog_b', -20, 330, 1960, 560, -5, 200, 1250, 382, .32],
    ['r4', -240, 380, 2400, 540], ['fog_a', -20, 420, 1960, 720, 9, 0, 1045, 382, .72], ['r3', -240, 465, 2400, 600], ['fog_b', -20, 610, 1960, 720, -14, 0, 1045, 382, .82],
    ['slope', -290, 690, 2500, 430], ['front', -290, 735, 2500, 420]];
  window.silenceScene = (canvas, { base = 'img/', calm = .86, fps = 30, still = false, ready = () => {} } = {}) => {
    const g = canvas.getContext('2d', { alpha: false }), pics = {}, names = [...new Set(LAYERS.map(l => l[0]))];
    let last = 0, start = 0, w = 0, h = 0, raf = 0;
    const tint = img => {   // the fog pictures are white: in the fog's colour, twice side by side to drift without a seam
      const c = document.createElement('canvas'); c.width = img.width * 3; c.height = img.height; const k = c.getContext('2d');
      for (let i = 0; i < 3; i++) k.drawImage(img, i * img.width, 0);
      k.globalCompositeOperation = 'source-in'; k.fillStyle = 'rgb(' + FOG + ')'; k.fillRect(0, 0, c.width, c.height); return c;
    };
    const fog = ([n, x, y, dw, dh, speed, off, sw, sh, a], t) => { const p = pics[n], tw = p.width / 3; let u = (t * speed + off) % tw; if (u < 0) u += tw; g.globalAlpha = a; g.drawImage(p, u, 1, sw, sh, x, y, dw, dh); g.globalAlpha = 1; };
    const paint = now => {
      if (!still) raf = requestAnimationFrame(paint);
      if (now - last < 1000 / fps - 2 && !still) return;
      last = now;
      const r = canvas.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1), cw = Math.round(r.width * d), ch = Math.round(r.height * d);
      if (!cw || !ch) return;
      if (cw !== w || ch !== h) { canvas.width = w = cw; canvas.height = h = ch; }
      const t = 40 + (now - start) / 1000, s = Math.max(w / W, h / H);
      g.setTransform(s, 0, 0, s, (w - W * s) / 2, (h - H * s) / 2);
      for (const l of LAYERS) l.length > 5 ? fog(l, t) : g.drawImage(pics[l[0]], ...l.slice(1));
      const top = 800 + Math.sin(t * .11) * 18, max = .58;
      fog(['fog_a', -20, top - 60, 1960, 900, 22, 400, 1000, 382, max], t); fog(['fog_b', -20, top + 30, 1960, 760, -13, 90, 1100, 382, max * .8], t);
      if (calm) { const c = g.createRadialGradient(0, 0, 0, 0, 0, 1); c.addColorStop(0, 'rgba(23,20,31,' + calm * .62 + ')'); c.addColorStop(.45, 'rgba(23,20,31,' + calm * .4 + ')'); c.addColorStop(1, 'rgba(23,20,31,0)'); g.save(); g.translate(960, 490); g.scale(760, 560); g.fillStyle = c; g.fillRect(-1, -1, 2, 2); g.restore(); }
      const v = g.createLinearGradient(0, -20, 0, 240); v.addColorStop(0, 'rgba(10,8,14,.43)'); v.addColorStop(1, 'rgba(10,8,14,0)'); g.fillStyle = v; g.fillRect(-1000, -600, 3920, 840);
    };
    Promise.all(names.map(n => new Promise((ok, no) => { const i = new Image(); i.onload = () => { pics[n] = n.startsWith('fog') || n === 'stratus' ? tint(i) : i; ok(); }; i.onerror = no; i.src = base + n + '.webp'; })))
      .then(() => { start = performance.now(); raf = requestAnimationFrame(paint); canvas.classList.add('in'); ready(); if (still) window.addEventListener('resize', () => requestAnimationFrame(paint)); }, () => {});
    // nobody is looking: no work
    let seen = true;
    const run = () => { cancelAnimationFrame(raf); if (seen && !document.hidden && !still && start) raf = requestAnimationFrame(paint); };
    document.addEventListener('visibilitychange', run);
    new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; run(); }).observe(canvas);
  };
})();
