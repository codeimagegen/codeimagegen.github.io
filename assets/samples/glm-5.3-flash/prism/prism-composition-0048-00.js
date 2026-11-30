async function render(stage) {
  stage.innerHTML = '';
  const S = 512;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  cv.style.width = '100%';
  cv.style.height = '100%';
  cv.style.display = 'block';
  stage.appendChild(cv);

  const ctx = cv.getContext('2d');
  const TAU = Math.PI * 2;

  let seed = 0x2f6f2f1;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const rr = (a, b) => a + (b - a) * rand();

  const rgba = (hex, a) => {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
  };

  function leaf(g, x, y, rot, len, wid, c1, c2, alpha = 1, veins = true) {
    g.save();
    g.translate(x, y);
    g.rotate(rot);
    g.globalAlpha = alpha;
    const grad = g.createLinearGradient(0, 0, len, 0);
    grad.addColorStop(0, c1);
    grad.addColorStop(.65, c2);
    grad.addColorStop(1, c1);
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(len * .45, -wid, len, 0);
    g.quadraticCurveTo(len * .45, wid, 0, 0);
    g.closePath();
    g.fill();
    if (veins) {
      g.strokeStyle = 'rgba(255,255,255,0.05)';
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(0, 0);
      g.quadraticCurveTo(len * .45, 0, len * .98, 0);
      g.stroke();
      g.strokeStyle = 'rgba(0,0,0,0.08)';
      for (let i = 0; i < 5; i++) {
        const p = .18 + i * .16;
        g.beginPath();
        g.moveTo(len * p, 0);
        g.lineTo(len * (p + .1), -wid * .55);
        g.moveTo(len * p, 0);
        g.lineTo(len * (p + .1), wid * .55);
        g.stroke();
      }
    }
    g.restore();
  }

  function strokeCurve(g, x0, y0, cx, cy, x1, y1, w, c1, c2, alpha = 1) {
    g.save();
    g.globalAlpha = alpha;
    const grad = g.createLinearGradient(x0, y0, x1, y1);
    grad.addColorStop(0, c1);
    grad.addColorStop(1, c2);
    g.strokeStyle = grad;
    g.lineWidth = w;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x0, y0);
    g.quadraticCurveTo(cx, cy, x1, y1);
    g.stroke();
    g.restore();
  }

  function drawBlurred(src, amt) {
    if ('filter' in ctx) {
      const old = ctx.filter;
      ctx.filter = `blur(${amt}px)`;
      ctx.drawImage(src, 0, 0);
      ctx.filter = old;
    } else {
      for (let y = -2; y <= 2; y++) {
        for (let x = -2; x <= 2; x++) {
          ctx.globalAlpha = .08;
          ctx.drawImage(src, x * amt * .4, y * amt * .4);
        }
      }
      ctx.globalAlpha = 1;
    }
  }

  const bg = document.createElement('canvas');
  bg.width = bg.height = S;
  const b = bg.getContext('2d');

  const bgGrad = b.createLinearGradient(0, -60, 0, S + 80);
  bgGrad.addColorStop(0, '#54793a');
  bgGrad.addColorStop(.35, '#35581f');
  bgGrad.addColorStop(.72, '#1e3813');
  bgGrad.addColorStop(1, '#0d1d08');
  b.fillStyle = bgGrad;
  b.fillRect(-60, -60, S + 120, S + 120);

  const greenCols = ['#4a7a2c', '#3b6821', '#5f8c34', '#2e5a1a', '#75a341', '#3c7b2a'];
  for (let i = 0; i < 80; i++) {
    const x = rr(-80, S + 80), y = rr(-80, S + 80), rad = rr(55, 210);
    const col = greenCols[Math.floor(rand() * greenCols.length)];
    const grad = b.createRadialGradient(x, y, 0, x, y, rad);
    grad.addColorStop(0, rgba(col, rr(.08, .18)));
    grad.addColorStop(1, rgba(col, 0));
    b.fillStyle = grad;
    b.beginPath();
    b.arc(x, y, rad, 0, TAU);
    b.fill();
  }

  for (let i = 0; i < 175; i++) {
    const c1 = greenCols[Math.floor(rand() * greenCols.length)];
    const c2 = greenCols[Math.floor(rand() * greenCols.length)];
    leaf(
      b,
      rr(-80, S + 80),
      rr(-80, S + 80),
      rr(0, TAU),
      rr(40, 135),
      rr(9, 32),
      c1,
      c2,
      rr(.12, .34),
      false
    );
  }

  for (let i = 0; i < 70; i++) {
    const x = rr(-50, S + 50), y = rr(-50, S + 50);
    b.strokeStyle = rgba(greenCols[Math.floor(rand() * greenCols.length)], rr(.14, .34));
    b.lineWidth = rr(.7, 3.5);
    b.lineCap = 'round';
    b.beginPath();
    b.moveTo(x, y);
    b.quadraticCurveTo(
      x + rr(-80, 80), y + rr(-100, 100),
      x + rr(-140, 140), y + rr(-180, 180)
    );
    b.stroke();
  }

  const bloomCols = ['#ffd54f', '#fff3b0', '#ffec79', '#f8e9b8', '#ffe082', '#ffd1dc'];
  for (let i = 0; i < 26; i++) {
    const x = rr(-30, S + 30), y = rr(-30, S + 30), r = rr(14, 48);
    const col = bloomCols[Math.floor(rand() * bloomCols.length)];
    const grad = b.createRadialGradient(x, y, 0, x, y, r * 2.3);
    grad.addColorStop(0, rgba(col, rr(.34, .64)));
    grad.addColorStop(.4, rgba(col, rr(.12, .24)));
    grad.addColorStop(1, rgba(col, 0));
    b.fillStyle = grad;
    b.beginPath();
    b.arc(x, y, r * 2.3, 0, TAU);
    b.fill();
    const n = Math.floor(rr(5, 10));
    for (let j = 0; j < n; j++) {
      const a = rr(0, TAU), d = r * rr(.18, .92);
      b.fillStyle = rgba(col, rr(.16, .46));
      b.beginPath();
      b.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, rr(2, 7), 0, TAU);
      b.fill();
    }
  }

  const mainGrad = ctx.createLinearGradient(0, 0, 0, S);
  mainGrad.addColorStop(0, '#54793a');
  mainGrad.addColorStop(.35, '#35581f');
  mainGrad.addColorStop(.72, '#1e3813');
  mainGrad.addColorStop(1, '#0d1d08');
  ctx.fillStyle = mainGrad;
  ctx.fillRect(0, 0, S, S);
  drawBlurred(bg, 20);

  const light = ctx.createRadialGradient(145, 95, 0, 145, 95, 380);
  light.addColorStop(0, 'rgba(255,248,220,0.16)');
  light.addColorStop(1, 'rgba(255,248,220,0)');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, S, S);

  strokeCurve(ctx, 262, 360, 240, 438, 248, S + 6, 10, '#4a8230', '#173a11');
  strokeCurve(ctx, 270, 365, 318, 448, 342, S + 6, 7, '#437731', '#143710');
  leaf(ctx, 225, 432, -2.45, 150, 40, '#3a7c2b', '#173c11', .95);
  leaf(ctx, 310, 455, -.5, 160, 42, '#346e26', '#143710', .92);

  function drawFlower(x, y, rad, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);

    const petals = 32;
    for (let i = 0; i < petals; i++) {
      ctx.save();
      ctx.rotate((i / petals) * TAU + rr(-.02, .02));
      const len = rad * rr(.82, 1.0);
      const w = rad * rr(.13, .20);
      const grad = ctx.createLinearGradient(0, rad * .03, 0, len);
      grad.addColorStop(0, '#d38200');
      grad.addColorStop(.16, '#f4b400');
      grad.addColorStop(.55, '#ffdc4a');
      grad.addColorStop(.9, '#ffcf30');
      grad.addColorStop(1, '#e9a300');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-w, len * .35, -w * .92, len * .76, 0, len);
      ctx.bezierCurveTo(w * .92, len * .76, w, len * .35, 0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(115,56,0,0.25)';
      ctx.lineWidth = .8;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = .6;
      ctx.beginPath();
      ctx.moveTo(0, len * .08);
      ctx.quadraticCurveTo(-w * .2, len * .55, -w * .05, len * .94);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, len * .08);
      ctx.quadraticCurveTo(w * .2, len * .