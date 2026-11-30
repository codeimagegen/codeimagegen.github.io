<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  html,body{margin:0;height:100%;background:#1b1b1b;display:flex;align-items:center;justify-content:center}
  #stage{width:512px;height:512px;position:relative;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.6)}
</style>
</head>
<body>
<div id="stage"></div>
<script>
async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const rnd = mulberry32(20250617);

  /* ================= SKY ================= */
  let sky = ctx.createLinearGradient(0, 0, 0, 355);
  sky.addColorStop(0, '#5f93bb');
  sky.addColorStop(0.45, '#a3c2d8');
  sky.addColorStop(0.8, '#ddd6bf');
  sky.addColorStop(1, '#f2e4c8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 356);

  let sun = ctx.createRadialGradient(392, 96, 8, 392, 96, 205);
  sun.addColorStop(0, 'rgba(255,250,232,0.95)');
  sun.addColorStop(0.22, 'rgba(255,240,205,0.42)');
  sun.addColorStop(1, 'rgba(255,240,205,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(150, 0, 380, 330);

  /* ================= DISTANT HILLS ================= */
  ctx.save();
  ctx.globalAlpha = 0.45; ctx.fillStyle = '#8fae9a';
  ctx.beginPath();
  ctx.moveTo(-20, 352);
  ctx.bezierCurveTo(70, 322, 150, 340, 240, 330);
  ctx.bezierCurveTo(330, 320, 430, 342, 532, 326);
  ctx.lineTo(532, 380); ctx.lineTo(-20, 380);
  ctx.closePath(); ctx.fill();

  ctx.globalAlpha = 0.55; ctx.fillStyle = '#aabf9c';
  ctx.beginPath();
  ctx.moveTo(-20, 362);
  ctx.bezierCurveTo(90, 344, 180, 364, 270, 356);
  ctx.bezierCurveTo(360, 348, 450, 366, 532, 352);
  ctx.lineTo(532, 392); ctx.lineTo(-20, 392);
  ctx.closePath(); ctx.fill();
  ctx.restore();

  /* ================= GROUND ================= */
  let gr = ctx.createLinearGradient(0, 350, 0, 512);
  gr.addColorStop(0, '#cfb98e');
  gr.addColorStop(0.3, '#c1a678');
  gr.addColorStop(0.75, '#a68a5c');
  gr.addColorStop(1, '#8a7146');
  ctx.fillStyle = gr;
  ctx.fillRect(0, 350, W, 162);

  // ground grain
  for (let i = 0; i < 3200; i++) {
    const x = rnd() * W, y = 352 + rnd() * 160;
    const a = 0.02 + rnd() * 0.055;
    ctx.fillStyle = rnd() < 0.5 ? `rgba(255,242,210,${a})` : `rgba(70,54,28,${a})`;
    ctx.fillRect(x, y, 1 + rnd() * 3, 1);
  }
  // warm patches on the ground
  for (let i = 0; i < 18; i++) {
    const x = rnd() * W, y = 360 + rnd() * 150;
    const r = 20 + rnd() * 70;
    const g2 = ctx.createRadialGradient(x, y, 0, x, y, r);
    g2.addColorStop(0, rnd() < 0.5 ? 'rgba(255,235,190,0.10)' : 'rgba(90,68,36,0.10)');
    g2.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g2;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }

  function groundShadow(cx, cy, rx, ry, alpha) {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx);
    g.addColorStop(0, `rgba(45,32,16,${alpha})`);
    g.addColorStop(0.55, `rgba(45,32,16,${alpha * 0.5})`);
    g.addColorStop(1, 'rgba(45,32,16,0)');
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    ctx.translate(-cx, -cy);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, rx, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  groundShadow(372, 380, 120, 18, 0.34);
  groundShadow(152, 388, 118, 18, 0.38);

  /* ================= GIRAFFE ================= */
  function legShape(p, x0, y0, w0, x1, y1, w1, bend) {
    const midY = y0 + (y1 - y0) * 0.5;
    p.moveTo(x0 - w0 / 2, y0);
    p.bezierCurveTo(x0 - w0 / 2 + bend * 0.5, midY,
                    x1 - w1 / 2 + bend, y0 + (y1 - y0) * 0.85,
                    x1 - w1 / 2, y1);
    p.lineTo(x1 + w1 / 2, y1);
    p.bezierCurveTo(x1 + w1 / 2 + bend, y0 + (y1 - y0) * 0.85,
                    x0 + w0 / 2 + bend * 0.5, midY,
                    x0 + w0 / 2, y0);
    p.closePath();
  }

  function paintAnimal(path, lightCol, darkCol, patchCol, patchA, shadeDark) {
    ctx.save();
    ctx.clip(path);
    const bg = ctx.createLinearGradient(300, 110, 460, 410);
    bg.addColorStop(0, lightCol);
    bg.addColorStop(1, darkCol);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    for (let gy = 100; gy < 412; gy += 23) {
      for (let gx = 300; gx < 500; gx += 23) {
        const px = gx + (rnd() - 0.5) * 12;
        const py = gy + (rnd() - 0.5) * 12;
        if (!ctx.isPointInPath(path, px, py)) continue;
        const r = 8 + rnd() * 4.5;
        const n = 6 + ((rnd() * 3) | 0);
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          const a = i / n * Math.PI * 2;
          const rr = r * (0.75 + rnd() * 0.5);
          const X = px + Math.cos(a) * rr;
          const Y = py + Math.sin(a) * rr * 0.92;
          if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
        }
        ctx.closePath();
        ctx.globalAlpha = patchA * (0.82 + rnd() * 0.25);
        ctx.fillStyle = patchCol;
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    const sh = ctx.createLinearGradient(305, 120, 455, 410);
    sh.addColorStop(0, 'rgba(255,250,235,0.28)');
    sh.addColorStop(0.4, 'rgba(255,255,255,0)');
    sh.addColorStop(1, `rgba(45,26,10,${shadeDark})`);
    ctx.fillStyle = sh;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  // --- far legs ---
  const farLegs = new Path2D();
  legShape(farLegs, 336, 286, 15, 328, 392, 9, -2);
  legShape(farLegs, 392, 284, 15, 387, 392, 9, -1);
  paintAnimal(farLegs, '#c9a374', '#a1794a', 'rgba(96,58,26,0.9)', 0.85, 0.45);

  // --- tail (behind body) ---
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(328, 250);
  ctx.bezierCurveTo(319, 280, 314, 305, 313, 330);
  ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.strokeStyle = '#cfa471';
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(312, 336, 6, 11, 0.15, 0, Math.PI * 2);
  ctx.fillStyle = '#6b4a2a';
  ctx.fill();
  ctx.restore();

  // --- body ---
  const body = new Path2D();
  body.ellipse(370, 268, 56, 35, -0.07, 0, Math.PI * 2);
  body.ellipse(408, 264, 28, 30, -0.12, 0, Math.PI * 2);
  body.ellipse(332, 268, 27, 31, 0.1, 0, Math.PI * 2);
  paintAnimal(body, '#eac79c', '#c3935d', 'rgba(122,72,32,0.92)', 0.95, 0.32);

  // --- neck + head ---
  const neckHead = new Path2D();
  neckHead.moveTo(392, 254);
  neckHead.bezierCurveTo(398, 214, 414, 178, 426, 152);
  neckHead.lineTo(452, 142);
  neckHead.bezierCurveTo(444, 182, 432, 236, 424, 272);
  neckHead.closePath();
  neckHead.ellipse(452, 131, 22, 12, -0.42, 0, Math.PI * 2);
  neckHead.ellipse(470, 122, 9, 7.5, -0.42, 0, Math.PI * 2);
  paintAnimal(neckHead, '#efcda3', '#c08f5a', 'rgba(122,72,32,0.92)', 0.95, 0.30);

  // --- near legs ---
  const nearLegs = new Path2D();
  legShape(nearLegs, 354, 288, 17, 347, 392, 10, 1);
  legShape(nearLegs, 410, 284, 17, 412, 392, 10, 2);
  paintAnimal(nearLegs, '#eac79c', '#bb8a55', 'rgba(122,72,32,0.92)', 0.95, 0.34);

  // --- hooves ---
  function hoof(x, y, r) {
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.85, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#3b2c21';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x - r * 0.25, y - r * 0.3, r * 0.45, r * 0.3, -0.3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    ctx.fill();
  }
  hoof(328, 391, 6.5);
  hoof(387, 391, 6.5);
  hoof(347, 391, 7);
  hoof(412, 391, 7);

  // --- mane ---
  ctx.save();
  const mane = new Path2D();
  mane.moveTo(391, 256);
  mane.bezierCurveTo(397, 216, 413, 180, 425, 152);
  mane.lineTo(435, 149);
  mane.bezierCurveTo(422, 182, 405, 220, 399, 258);
  mane.closePath();
  const mg = ctx.createLinearGradient(390, 250, 435, 150);
  mg.addColorStop(0, 'rgba(96,62,32,0.85)');
  mg.addColorStop(1, 'rgba(120,80,42,0.95)');
  ctx.fillStyle = mg;
  ctx.fill(mane);
  ctx.strokeStyle = 'rgba(70,44,22,0.55)';
  ctx.lineWidth = 0.8;
  for (let i = 0; i < 22; i++) {
    const t = i / 21;
    const x = 392 + t * 33 + (rnd() - 0.5) * 4;
    const y = 256 - t * 104;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 6 + rnd() * 4, y + 3 - rnd() * 4);
    ctx.stroke();
  }
  ctx.restore();

  // --- ossicones & ears ---
  function ossicone(x0, y0, x1, y1, r) {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#c99a63';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x1, y1 - 1, r, 0, Math.PI * 2);
    ctx.fillStyle = '#7a5330';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x1 - r * 0.3, y1 - 1 - r * 0.3, r * 0.4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,240,215,0.35)';
    ctx.fill();
  }
  ossicone(441, 127, 437, 112, 4.4);
  ossicone(450, 130, 448, 115, 4.1);

  ctx.beginPath();
  ctx.moveTo(437, 130);
  ctx.quadraticCurveTo(423, 124, 421, 121);
  ctx.quadraticCurveTo(431, 132, 436, 137);
  ctx.closePath();
  ctx.fillStyle = '#d8ab77';
  ctx.fill();
  ctx.strokeStyle = 'rgba(110,70,35,0.5)';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // --- eye & nostril ---
  ctx.beginPath();
  ctx.ellipse(451, 124, 2.6, 3.1, -0.42, 0, Math.PI * 2);
  ctx.fillStyle = '#241a12';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(450.2, 122.8, 0.9, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(467, 124, 2.1, 1.5, -0.5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(60,38,22,0.75)';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(469, 128);
  ctx.quadraticCurveTo(463, 131, 458, 129);
  ctx.strokeStyle = 'rgba(70,45,25,0.5)';
  ctx.lineWidth = 1;
  ctx.stroke();

  /* ================= STONE MUSHROOM ================= */
  function paintStone(path, stops) {
    ctx.save();
    ctx.clip(path);
    const bg = ctx.createLinearGradient(50, 190, 270, 410);
    bg.addColorStop(0, stops[0]);
    bg.addColorStop(0.5, stops[1]);
    bg.addColorStop(1, stops[2]);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // mineral grain
    for (let i = 0; i < 4200; i++) {
      const x = 30 + rnd() * 250, y = 185 + rnd() * 235;
      if (!ctx.isPointInPath(path, x, y)) continue;
      const l = rnd();
      const s = 0.6 + rnd() * 2.0;
      ctx.fillStyle = l < 0.5
        ? `rgba(58,55,50,${0.05 + rnd() * 0.18})`
        : `rgba(248,246,238,${0.05 + rnd() * 0.20})`;
      ctx.fillRect(x, y, s, s);
    }
    // blotches
    for (let i = 0; i < 30; i++) {
      const x = 40 + rnd() * 225, y = 195 + rnd() * 215;
      const r = 6 + rnd() * 22;
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * (0.45 + rnd() * 0.7), rnd() * 3, 0, Math.PI * 2);
      ctx.fillStyle = rnd() < 0.5
        ? `rgba(66,63,57,${0.05 + rnd() * 0.08})`
        : `rgba(252,250,242,${0.05 + rnd() * 0.10})`;
      ctx.fill();
    }
    // lichen
    for (let i = 0; i < 16; i++) {
      const x = 40 + rnd() * 225, y = 195 + rnd() * 215;
      const r = 4 + rnd() * 13;
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * 0.7, rnd() * 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(126,142,96,${0.05 + rnd() * 0.12})`;
      ctx.fill();
    }
    // cracks
    for (let i = 0; i < 9; i++) {
      let x = 45 + rnd() * 215, y = 195 + rnd() * 205;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let k = 0; k < 4; k++) {
        x += (rnd() - 0.5) * 34;
        y += 4 + rnd() * 16;
        ctx.lineTo(x, y);
      }
      ctx.lineWidth = 0.6 + rnd() * 0.9;
      ctx.strokeStyle = 'rgba(44,41,37,0.32)';
      ctx.stroke();
    }
    ctx.restore();
  }

  // --- stem ---
  const stem = new Path2D();
  stem.moveTo(126, 280);
  stem.bezierCurveTo(120, 320, 116, 356, 112, 384);
  stem.bezierCurveTo(140, 402, 172, 402, 196, 384);
  stem.bezierCurveTo(188, 350, 184, 318, 180, 280);
  stem.closePath();
  paintStone(stem, ['#c2bdb4', '#a29d95', '#75706a']);

  // ambient shadow under cap onto stem
  ctx.save();
  ctx.clip(stem);
  const ao = ctx.createLinearGradient(0, 268, 0, 320);
  ao.addColorStop(0, 'rgba(28,26,23,0.55)');
  ao.addColorStop(1, 'rgba(28,26,23,0)');
  ctx.fillStyle = ao;
  ctx.fillRect(80, 265, 160, 80);
  ctx.restore();

  // --- cap ---
  const cap = new Path2D();
  cap.moveTo(50, 284);
  cap.bezierCurveTo(56, 230, 100, 204, 152, 204);
  cap.bezierCurveTo(204, 204, 248, 230, 254, 284);
  cap.bezierCurveTo(200, 300, 102, 300, 50, 284);
  cap.closePath();
  paintStone(cap, ['#d2cec6', '#b0aba3', '#86817a']);

  ctx.save();
  ctx.clip(cap);
  // rim shadow
  const rim = ctx.createLinearGradient(0, 252, 0, 300);
  rim.addColorStop(0, 'rgba(0,0,0,0)');
  rim.addColorStop(1, 'rgba(26,24,21,0.55)');
  ctx.fillStyle = rim;
  ctx.fillRect(30, 240, 250, 70);
  // top-left highlight
  const hl = ctx.createRadialGradient(118, 224, 6, 118, 224, 130);
  hl.addColorStop(0, 'rgba(255,255,250,0.38)');
  hl.addColorStop(1, 'rgba(255,255,250,0)');
  ctx.fillStyle = hl;
  ctx.fillRect(30, 185, 245, 125);
  // cool bounce light on the right
  const bl = ctx.createRadialGradient(232, 250, 5, 232, 250, 80);
  bl.addColorStop(0, 'rgba(190,210,225,0.20)');
  bl.addColorStop(1, 'rgba(190,210,225,0)');
  ctx.fillStyle = bl;
  ctx.fillRect(170, 200, 100, 105);
  ctx.restore();

  // chipped rim
  ctx.beginPath();
  ctx.moveTo(64, 288);
  ctx.quadraticCurveTo(72, 296, 82, 296);
  ctx.quadraticCurveTo(70, 291, 66, 285);
  ctx.closePath();
  ctx.fillStyle = 'rgba(96,92,86,0.75)';
  ctx.fill();

  // --- small stones around the base ---
  const spots = [[86, 394, 13, 7], [200, 400, 15, 8], [122, 405, 9, 5], [230, 407, 10, 6], [62, 406, 8, 5], [168, 402, 8, 5]];
  for (const [x, y, rx, ry] of spots) {
    const sg = ctx.createLinearGradient(x - rx, y - ry, x + rx, y + ry);
    sg.addColorStop(0, '#c9c4bb');
    sg.addColorStop(0.55, '#9d988f');
    sg.addColorStop(1, '#6d6862');
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, (rnd() - 0.5) * 0.4, 0, Math.PI * 2);
    ctx.fillStyle = sg;
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x - rx * 0.25, y - ry * 0.35, rx * 0.45, ry * 0.35, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,250,0.22)';
    ctx.fill();
  }

  /* ================= FOREGROUND GRASS ================= */
  for (let i = 0; i < 130; i++) {
    const x = rnd() * W;
    const y = 418 + rnd() * 94;
    const h = 5 + rnd() * 13;
    const lean = (rnd() - 0.5) * 10;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + lean * 0.4, y - h * 0.6, x + lean, y - h);
    ctx.lineWidth = 0.8 + rnd() * 1.2;
    ctx.strokeStyle = `rgba(${(74 + rnd() * 45) | 0},${(78 + rnd() * 40) | 0},${(42 + rnd() * 28) | 0},${0.20 + rnd() * 0.45})`;
    ctx.stroke();
  }
  // a few tall blades near the mushroom
  for (let i = 0; i < 12; i++) {
    const x = 40 + rnd() * 210;
    const y = 400 + rnd() * 18;
    const h = 12 + rnd() * 22;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rnd() - 0.5) * 12, y - h * 0.6, x + (rnd() - 0.5) * 22, y - h);
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = `rgba(${(86 + rnd() * 40) | 0},${(92 + rnd() * 36) | 0},${(48 + rnd() * 26) | 0},0.5)`;
    ctx.stroke();
  }

  /* ================= VIGNETTE ================= */
  const vg = ctx.createRadialGradient(256, 244, 170, 256, 244, 370);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(22,16,10,0.30)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
}

const stage = document.getElementById('stage');
render(stage);
</script>
</body>
</html>