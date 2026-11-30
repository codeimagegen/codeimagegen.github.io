async function render(stage) {
  const size = 512;
  const cvs = document.createElement('canvas');
  cvs.width = size;
  cvs.height = size;
  cvs.style.width = '100%';
  cvs.style.height = '100%';
  cvs.style.display = 'block';
  stage.appendChild(cvs);
  const ctx = cvs.getContext('2d');

  // ---------- helpers ----------
  function rand(a, b) { return a + Math.random() * (b - a); }
  function randInt(a, b) { return Math.floor(rand(a, b + 1)); }
  function gauss(mean, std) {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return mean + std * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  function hsl(h, s, l, a) { return `hsla(${h},${s}%,${l}%,${a})`; }
  function shade(hex, amt) {
    let r = parseInt(hex.slice(1, 3), 16);
    let g = parseInt(hex.slice(3, 5), 16);
    let b = parseInt(hex.slice(5, 7), 16);
    r = Math.max(0, Math.min(255, r + amt));
    g = Math.max(0, Math.min(255, g + amt));
    b = Math.max(0, Math.min(255, b + amt));
    return `rgb(${r},${g},${b})`;
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  // ---------- sky / water base ----------
  const skyTop = '#5fb8ef', skyBot = '#c9ecff';
  const g = ctx.createLinearGradient(0, 0, 0, size);
  g.addColorStop(0, skyTop);
  g.addColorStop(0.42, skyBot);
  g.addColorStop(0.5, '#a7e1fb');
  g.addColorStop(1, '#3479c2');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  // faint clouds reflected in water
  ctx.save();
  ctx.globalAlpha = 0.10;
  for (let i = 0; i < 7; i++) {
    const cx = rand(0, size), cy = rand(size * 0.55, size * 0.9);
    const rx = rand(40, 95), ry = rand(8, 16);
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // subtle vertical water shimmer
  ctx.save();
  ctx.globalAlpha = 0.05;
  ctx.fillStyle = 'white';
  for (let x = 0; x < size; x += 4) {
    if (Math.random() > 0.5) ctx.fillRect(x, size * 0.5, 2, size * 0.5);
  }
  ctx.restore();

  // ---------- ripple rings ----------
  function drawRings(x, y, maxR, color) {
    const n = randInt(5, 8);
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const r = 26 + t * maxR;
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(x, y, r * 1.12, r * 0.6, 0, 0, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.10 * (1 - t) + 0.02;
      ctx.lineWidth = 1.3 + t * 1.6;
      ctx.stroke();
      ctx.restore();
    }
  }
  function drawPads(x, y, r) {
    ctx.save();
    const pr = r * 0.66;
    const pg = ctx.createRadialGradient(x, y, r * 0.1, x, y, pr);
    pg.addColorStop(0, 'hsl(112, 30%, 60%, 0.92)');
    pg.addColorStop(1, 'hsl(126, 42%, 36%, 0.92)');
    ctx.fillStyle = pg;
    ctx.beginPath();
    const notch = 0.32; // opening
    ctx.moveTo(x + Math.cos(notch) * pr, y + Math.sin(notch) * pr);
    ctx.arc(x, y, pr, notch, Math.PI * 2 - notch);
    ctx.closePath();
    ctx.fill();
    // veins
    ctx.strokeStyle = 'hsl(130, 45%, 28%, 0.5)';
    ctx.lineWidth = 1;
    for (let a = notch; a < Math.PI * 2 - notch; a += (Math.PI * 2 - 2 * notch) / 7) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(a) * pr * 0.95, y + Math.sin(a) * pr * 0.95);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---------- water lily ----------
  function drawLily(x, y, R) {
    ctx.save();
    // glow
    const glow = ctx.createRadialGradient(x, y, R * 0.2, x, y, R * 1.55);
    glow.addColorStop(0, 'rgba(255,255,255,0.45)');
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(x, y, R * 1.55, 0, Math.PI * 2); ctx.fill();

    const layers = [
      { c: 12, len: R * 1.05, w: R * 0.30, fill: '#ffffff', edge: '#eef4f9' },
      { c: 10, len: R * 0.86, w: R * 0.30, fill: '#fdfefb', edge: '#ecf2f6' },
      { c: 8,  len: R * 0.66, w: R * 0.34, fill: '#fffef7', edge: '#e9f0f4' },
      { c: 6,  len: R * 0.48, w: R * 0.38, fill: '#fffdf0', edge: '#e6edf2' },
      { c: 5,  len: R * 0.32, w: R * 0.42, fill: '#fffbee', edge: '#e4ebf1' },
    ];

    layers.forEach((L, li) => {
      const offset = rand(-0.5, 0.5);
      for (let i = 0; i < L.c; i++) {
        const a = offset + (i / L.c) * Math.PI * 2 + rand(-0.05, 0.05);
        const tip = { x: x + Math.cos(a) * L.len, y: y + Math.sin(a) * L.len };
        const perp = a + Math.PI / 2;
        const baseW = L.w * rand(0.78, 1.0);
        const b1 = { x: x + Math.cos(perp) * baseW, y: y + Math.sin(perp) * baseW };
        const b2 = { x: x - Math.cos(perp) * baseW, y: y - Math.sin(perp) * baseW };
        const m1 = { x: (x + tip.x) / 2 + Math.cos(perp) * baseW * 0.95, y: (y + tip.y) / 2 + Math.sin(perp) * baseW * 0.95 };
        const m2 = { x: (x + tip.x) / 2 - Math.cos(perp) * baseW * 0.95, y: (y + tip.y) / 2 - Math.sin(perp) * baseW * 0.95 };

        const pg = ctx.createLinearGradient(x, y, tip.x, tip.y);
        pg.addColorStop(0, shade(L.fill, 0));
        pg.addColorStop(0.7, shade(L.fill, -4));
        pg.addColorStop(1, L.edge);
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(m1.x, m1.y, tip.x, tip.y);
        ctx.quadraticCurveTo(m2.x, m2.y, b2.x, b2.y);
        ctx.lineTo(b1.x, b1.y);
        ctx.quadraticCurveTo(m1.x, m1.y, x, y);
        ctx.closePath();
        ctx.fill();
        // faint petal edge
        ctx.strokeStyle = L.edge;
        ctx.globalAlpha = 0.35;
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    });

    // center / stamens
    const cg = ctx.createRadialGradient(x, y, 1, x, y, R * 0.22);
    cg.addColorStop(0, '#ffe066');
    cg.addColorStop(0.5, '#f5c518');
    cg.addColorStop(1, '#cf9f07');
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.arc(x, y, R * 0.20, 0, Math.PI * 2); ctx.fill();

    const R2 = mulberry32(4242);
    ctx.fillStyle = '#e8b40e';
    for (let i = 0; i < 46; i++) {
      const a = R2() * Math.PI * 2;
      const d = Math.sqrt(R2()) * R * 0.16;
      ctx.beginPath();
      ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, rand(0.9, 1.8), 0, Math.PI * 2);
      ctx.fill();
    }
    // highlight
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath(); ctx.ellipse(x - R * 0.05, y - R * 0.05, R * 0.07, R * 0.05, 0, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }

  // ---------- composition ----------
  const positions = [
    { x: 256, y: 158, R: 80 },
    { x: 118, y: 374, R: 70 },
    { x: 404, y: 350, R: 66 },
  ];

  positions.forEach((p) => {
    drawRings(p.x, p.y, p.R * 1.7, '#eaf6ff');
    drawPads(p.x, p.y, p.R);
  });

  positions.forEach((p) => drawLily(p.x, p.y, p.R));

  // sparkles on water
  ctx.save();
  for (let i = 0; i < 40; i++) {
    const x = rand(0, size), y = rand(0, size);
    const r = rand(0.4, 1.4);
    ctx.globalAlpha = rand(0.1, 0.5);
    ctx.fillStyle = 'white';
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  // gentle vignette
  const vg = ctx.createRadialGradient(size / 2, size / 2, size * 0.3, size / 2, size / 2, size * 0.72);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(8,40,72,0.22)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, size, size);
}