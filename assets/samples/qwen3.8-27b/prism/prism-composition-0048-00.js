async function render(stage) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ---------- helpers ----------
  function rand(a, b) { return a + Math.random() * (b - a); }

  function blurBlob(cx, cy, r, col, alpha) {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, col);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ---------- background: green foliage ----------
  const bg = ctx.createLinearGradient(0, 0, 0, size);
  bg.addColorStop(0, '#2d4a22');
  bg.addColorStop(0.5, '#3c5f2e');
  bg.addColorStop(1, '#25401c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // soft out-of-focus foliage blobs
  const greens = ['#4a7c36', '#5a8f3a', '#6ba344', '#3d6e2c', '#7bb04e', '#2e5220', '#88bf58'];
  for (let i = 0; i < 40; i++) {
    const col = greens[(Math.random() * greens.length) | 0];
    blurBlob(rand(0, size), rand(0, size), rand(30, 110), col, rand(0.25, 0.6));
  }
  // extra dark patches for depth
  for (let i = 0; i < 12; i++) {
    blurBlob(rand(0, size), rand(0, size), rand(20, 60), '#1c3514', rand(0.3, 0.55));
  }
  // light bokeh specks
  for (let i = 0; i < 30; i++) {
    blurBlob(rand(0, size), rand(0, size), rand(8, 26), '#9ecb6a', rand(0.15, 0.4));
  }

  // a few distant extra blooms (blurred yellow)
  const bloomPos = [
    [70, 90, 26], [430, 120, 30], [60, 400, 24],
    [450, 380, 28], [480, 250, 20], [30, 250, 18]
  ];
  bloomPos.forEach(([x, y, r]) => drawDistantFlower(x, y, r));

  function drawDistantFlower(x, y, r) {
    ctx.save();
    ctx.globalAlpha = 0.7;
    for (let p = 0; p < 8; p++) {
      const a = (p / 8) * Math.PI * 2;
      const px = x + Math.cos(a) * r * 0.7;
      const py = y + Math.sin(a) * r * 0.7;
      blurBlob(px, py, r * 0.6, '#e8c82a', 0.8);
    }
    blurBlob(x, y, r * 0.5, '#c99a1a', 0.9);
    ctx.restore();
  }

  // subtle vignette
  const vig = ctx.createRadialGradient(size / 2, size / 2, size * 0.3, size / 2, size / 2, size * 0.75);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, size, size);

  // ---------- flower stem ----------
  const stemX = 300;
  const topY = 250;
  const baseY = 512;
  ctx.save();
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#3f6b2a';
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(stemX, baseY);
  ctx.quadraticCurveTo(stemX - 20, 400, stemX, topY);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#5a8f3a';
  ctx.beginPath();
  ctx.moveTo(stemX - 2, baseY);
  ctx.quadraticCurveTo(stemX - 22, 400, stemX - 2, topY);
  ctx.stroke();
  ctx.restore();

  // leaves on stem
  function leaf(x, y, angle, len) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const g = ctx.createLinearGradient(0, 0, len, 0);
    g.addColorStop(0, '#3a6b28');
    g.addColorStop(0.5, '#5f9a3d');
    g.addColorStop(1, '#3a6b28');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(len * 0.5, -len * 0.45, len, 0);
    ctx.quadraticCurveTo(len * 0.5, len * 0.45, 0, 0);
    ctx.fill();
    ctx.strokeStyle = '#2f571f';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(len * 0.9, 0);
    ctx.stroke();
    ctx.restore();
  }
  leaf(stemX - 6, 360, -0.9, 55);
  leaf(stemX + 2, 300, 2.4, 45);

  // ---------- main yellow flower ----------
  const fcx = stemX;
  const fcy = 235;
  drawFlower(fcx, fcy, 92);

  function drawFlower(cx, cy, R) {
    // outer glow
    blurBlob(cx, cy, R * 1.2, '#f5e05a', 0.35);
    // petals
    const petals = 9;
    for (let i = 0; i < petals; i++) {
      const a = (i / petals) * Math.PI * 2 - Math.PI / 2;
      drawPetal(cx, cy, R, a);
    }
    // center
    const cg = ctx.createRadialGradient(cx - 12, cy - 12, 4, cx, cy, R * 0.5);
    cg.addColorStop(0, '#ffe87a');
    cg.addColorStop(0.6, '#f2c918');
    cg.addColorStop(1, '#b8860b');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 0.5, 0, Math.PI * 2);
    ctx.fill();
    // center texture dots
    for (let i = 0; i < 90; i++) {
      const rr = Math.sqrt(Math.random()) * R * 0.45;
      const aa = Math.random() * Math.PI * 2;
      const px = cx + Math.cos(aa) * rr;
      const py = cy + Math.sin(aa) * rr;
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(120,80,10,0.5)' : 'rgba(255,240,150,0.5)';
      ctx.beginPath();
      ctx.arc(px, py, rand(1, 3), 0, Math.PI * 2);
      ctx.fill();
    }
    // center highlight
    ctx.fillStyle = 'rgba(255,255,210,0.35)';
    ctx.beginPath();
    ctx.arc(cx - R * 0.15, cy - R * 0.15, R * 0.22, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawPetal(cx, cy, R, angle) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    const len = R;
    const w = R * 0.42;
    const g = ctx.createLinearGradient(0, 0, len, 0);
    g.addColorStop(0, '#f4d224');
    g.addColorStop(0.5, '#ffe23a');
    g.addColorStop(0.85, '#fff07a');
    g.addColorStop(1, '#e8c318');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(len * 0.3, -w, len * 0.85, -w * 0.8, len, 0);
    ctx.bezierCurveTo(len * 0.85, w * 0.8, len * 0.3, w, 0, 0);
    ctx.fill();
    // petal shading near base
    const sh = ctx.createLinearGradient(0, 0, len * 0.4, 0);
    sh.addColorStop(0, 'rgba(180,130,10,0.5)');
    sh.addColorStop(1, 'rgba(180,130,10,0)');
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(len * 0.3, -w, len * 0.5, -w * 0.8, len * 0.55, 0);
    ctx.bezierCurveTo(len * 0.5, w * 0.8, len * 0.3, w, 0, 0);
    ctx.fill();
    // subtle highlight
    ctx.fillStyle = 'rgba(255,255,220,0.25)';
    ctx.beginPath();
    ctx.moveTo(len * 0.15, -w * 0.2);
    ctx.bezierCurveTo(len * 0.45, -w * 0.55, len * 0.75, -w * 0.4, len * 0.9, -w * 0.1);
    ctx.lineTo(len * 0.9, 0);
    ctx.lineTo(len * 0.15, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // ---------- shadow of butterfly on flower ----------
  ctx.save();
  ctx.globalAlpha = 0.25;
  blurBlob(fcx + 8, fcy - 30, 70, '#2a2010', 0.5);
  ctx.restore();

  // ---------- butterfly ----------
  const bcx = fcx - 6;
  const bcy = fcy - 95;
  ctx.save();
  ctx.translate(bcx, bcy);
  // slight body tilt
  ctx.rotate(-0.08);

  // wing dimensions
  const fw = 82;   // forward (x)
  const fh = 105;  // fore height
  const hw = 62;   // hind width
  const hh = 70;   // hind height

  // draw wing pair
  function wing(scaleX, flip) {
    ctx.save();
    ctx.scale(flip ? -1 : 1, 1);
    drawWing(scaleX);
    ctx.restore();
  }

  function drawWing(s) {
    // forewing shape
    ctx.save();
    ctx.scale(s, 1);
    // forewing
    const fg = ctx.createLinearGradient(0, -fh, fw, 0);
    fg.addColorStop(0, '#0a0a0a');
    fg.addColorStop(0.5, '#1a1a1a');
    fg.addColorStop(1, '#262626');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(2, -4);
    ctx.bezierCurveTo(fw * 0.3, -fh * 0.85, fw * 0.85, -fh * 0.95, fw, -fh * 0.55);
    ctx.bezierCurveTo(fw * 1.02, -fh * 0.25, fw * 0.7, -fh * 0.05, fw * 0.45, fh * 0.12);
    ctx.bezierCurveTo(fw * 0.2, fh * 0.2, 4, fh * 0.05, 2, -4);
    ctx.fill();

    // white band near apex
    ctx.save();
    ctx.clip();
    const whiteG = ctx.createLinearGradient(0, -fh, fw, -fh * 0.4);
    whiteG.addColorStop(0, 'rgba(245,245,235,0)');
    whiteG.addColorStop(0.45, 'rgba(245,245,235,0.95)');
    whiteG.addColorStop(0.6, 'rgba(240,240,230,0.95)');
    whiteG.addColorStop(0.75, 'rgba(245,245,235,0)');
    ctx.fillStyle = whiteG;
    ctx.beginPath();
    ctx.moveTo(fw * 0.35, -fh * 0.95);
    ctx.lineTo(fw * 1.05, -fh * 0.5);
    ctx.lineTo(fw * 0.95, -fh * 0.35);
    ctx.lineTo(fw * 0.45, -fh * 0.75);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // blue patch
    const blueG = ctx.createLinearGradient(0, -fh * 0.6, fw * 0.4, -fh * 0.3);
    blueG.addColorStop(0, '#1a3a8c');
    blueG.addColorStop(0.5, '#3a5fc8');
    blueG.addColorStop(1, '#5a7fd8');
    ctx.fillStyle = blueG;
    ctx.beginPath();
    ctx.ellipse(fw * 0.32, -fh * 0.45, fw * 0.18, fh * 0.22, -0.4, 0, Math.PI * 2);
    ctx.fill();

    // hindwing
    const hg = ctx.createLinearGradient(0, 0, 0, hh);
    hg.addColorStop(0, '#0d0d0d');
    hg.addColorStop(1, '#1f1f1f');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.moveTo(2, fh * 0.05);
    ctx.bezierCurveTo(hw * 0.9, fh * 0.15, hw * 0.95, hh * 0.7, hw * 0.5, hh);
    ctx.bezierCurveTo(hw * 0.2, hh * 1.05, -hw * 0.1, hh * 0.7, 0, hh * 0.35);
    ctx.bezierCurveTo(1, fh * 0.2, 1, fh * 0.1, 2, fh * 0.05);
    ctx.fill();

    // hindwing white spots
    ctx.fillStyle = 'rgba(240,240,228,0.9)';
    ctx.beginPath(); ctx.arc(hw * 0.62, hh * 0.72, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(hw * 0.4, hh * 0.85, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(hw * 0.75, hh * 0.5, 4, 0, Math.PI * 2); ctx.fill();

    // hindwing blue
    ctx.fillStyle = 'rgba(50,80,170,0.85)';
    ctx.beginPath();
    ctx.ellipse(hw * 0.35, hh * 0.55, hw * 0.16, hh * 0.18, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // wing veins (thin lighter lines)
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(4, -fh * 0.05);
      ctx.lineTo(fw * (0.3 + i * 0.12), -fh * (0.5 - i * 0.05));
      ctx.stroke();
    }
    ctx.restore();
  }

  // draw both wings
  wing(1, false);
  wing(1, true);

  // body
  // abdomen
  const abG = ctx.createLinearGradient(0, -10, 0, 55);
  abG.addColorStop(0, '#2a2a2a');
  abG.addColorStop(1, '#101010');
  ctx.fillStyle = abG;
  ctx.beginPath();
  ctx.ellipse(0, 30, 10, 32, 0, 0, Math.PI * 2);
  ctx.fill();
  // abdomen segment lines
  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(-9, 14 + i * 9);
    ctx.lineTo(9, 14 + i * 9);
    ctx.stroke();
  }
  // thorax
  const thG = ctx.createRadialGradient(-3, 0, 2, 0, 0, 14);
  thG.addColorStop(0, '#3a3a3a');
  thG.addColorStop(1, '#141414');
  ctx.fillStyle = thG;
  ctx.beginPath();
  ctx.ellipse(0, -2, 11, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  // head
  ctx.fillStyle = '#1c1c1c';
  ctx.beginPath();
  ctx.arc(0, -16, 7, 0, Math.PI * 2);
  ctx.fill();
  // head highlight
  ctx.fillStyle = 'rgba(255,255,255,0.2)';
  ctx.beginPath();
  ctx.arc(-2, -18, 2.5, 0, Math.PI * 2);
  ctx.fill();
  // antennae
  ctx.strokeStyle = '#222';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-2, -21);
  ctx.quadraticCurveTo(-18, -40, -26, -38);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(2, -21);
  ctx.quadraticCurveTo(18, -40, 26, -38);
  ctx.stroke();
  // antennae tips
  ctx.fillStyle = '#222';
  ctx.beginPath(); ctx.arc(-26, -38, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(26, -38, 2.2, 0, Math.PI * 2); ctx.fill();
  // tiny eyes
  ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.arc(-3, -16, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(3, -16, 1.8, 0, Math.PI * 2); ctx.fill();
  // legs (tucked)
  ctx.strokeStyle = '#1a1a1a';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-3, 8 + i * 4);
    ctx.quadraticCurveTo(-10, 20 + i * 4, -8, 28 + i * 4);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(3, 8 + i * 4);
    ctx.quadraticCurveTo(10, 20 + i * 4, 8, 28 + i * 4);
    ctx.stroke();
  }

  ctx.restore();

  // soft light overlay for atmosphere
  const light = ctx.createRadialGradient(size * 0.3, size * 0.25, 20, size * 0.3, size * 0.25, size * 0.9);
  light.addColorStop(0, 'rgba(255,255,230,0.08)');
  light.addColorStop(1, 'rgba(255,255,230,0)');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, size, size);
}