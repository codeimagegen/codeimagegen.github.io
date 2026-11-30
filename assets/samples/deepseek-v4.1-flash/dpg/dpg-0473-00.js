async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.style.display = 'block';
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // deterministic pseudo random
  let _s = 42;
  const rnd = () => {
    _s = (_s * 1664525 + 1013904223) & 0x7fffffff;
    return _s / 0x7fffffff;
  };

  const HORIZON = 188;

  /* ---------------------------------------------------------- SKY */
  const skyGrad = ctx.createLinearGradient(0, 0, 0, HORIZON + 6);
  skyGrad.addColorStop(0, '#68aadb');
  skyGrad.addColorStop(0.38, '#a7d3eb');
  skyGrad.addColorStop(0.74, '#d5ebf7');
  skyGrad.addColorStop(1, '#eef8fd');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, W, HORIZON + 6);

  // sun glow (upper right)
  const sun = ctx.createRadialGradient(408, 18, 0, 408, 18, 240);
  sun.addColorStop(0, 'rgba(255,252,232,0.9)');
  sun.addColorStop(0.35, 'rgba(255,250,228,0.28)');
  sun.addColorStop(1, 'rgba(255,250,228,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, W, HORIZON + 6);

  // soft clouds
  function puff(cx, cy, r, h, a) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, h / r);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    g.addColorStop(0, `rgba(255,255,255,${a})`);
    g.addColorStop(0.5, `rgba(255,255,255,${a * 0.5})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  [
    [100, 66, 48, 16, 0.85], [146, 60, 34, 12, 0.7], [64, 72, 30, 11, 0.6],
    [330, 96, 54, 14, 0.6], [378, 90, 34, 11, 0.5], [252, 38, 40, 11, 0.42],
    [30, 30, 34, 10, 0.5], [470, 52, 30, 9, 0.4]
  ].forEach(c => puff(c[0], c[1], c[2], c[3], c[4]));

  // distant hazy hills
  ctx.fillStyle = '#b7d2c5';
  ctx.beginPath();
  ctx.moveTo(0, HORIZON);
  for (let x = 0; x <= W; x += 4) {
    const y = 149 + Math.sin(x * 0.012 + 0.5) * 9 + Math.sin(x * 0.031) * 4;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, HORIZON);
  ctx.closePath();
  ctx.fill();

  /* --------------------------------------------------------- WATER */
  const waterGrad = ctx.createLinearGradient(0, HORIZON, 0, H);
  waterGrad.addColorStop(0, '#a9d9ea');
  waterGrad.addColorStop(0.28, '#66b1d9');
  waterGrad.addColorStop(0.65, '#2e82b4');
  waterGrad.addColorStop(1, '#1b5a83');
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, HORIZON, W, H - HORIZON);

  const glint = ctx.createLinearGradient(0, HORIZON, 0, HORIZON + 44);
  glint.addColorStop(0, 'rgba(255,255,255,0.6)');
  glint.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glint;
  ctx.fillRect(0, HORIZON, W, 44);

  /* --------------------------------------------------- FAR BANK TREES */
  function canopy(yBase, color, rMin, rMax, step, wob) {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let x = -30; x <= W + 30; x += step) {
      const r = rMin + rnd() * (rMax - rMin);
      const y = yBase + Math.sin(x * 0.013 + wob) * 7 - r * 0.72;
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, Math.PI * 2);
    }
    ctx.fill();
  }
  canopy(HORIZON - 17, '#9ec2a6', 9, 17, 13, 0.4);
  canopy(HORIZON - 9, '#78a77d', 7, 13, 11, 2.1);

  // a few taller trees
  [[62, 46, 27, '#3c6b48'], [188, 36, 21, '#43724e'], [420, 42, 25, '#3c6b48'], [482, 32, 19, '#43724e']]
    .forEach(t => {
      const [tx, th, tw, col] = t;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(tx, HORIZON - th * 0.6, tw, th * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#3a2a1c';
      ctx.fillRect(tx - 1.5, HORIZON - 7, 3, 7);
    });

  canopy(HORIZON - 1, '#4f8158', 5, 10, 9, 4.3);
  canopy(HORIZON + 3, '#33603f', 3.5, 7, 8, 1.2);

  /* ------------------------------------------------ TREE REFLECTIONS */
  for (let i = 0; i < 230; i++) {
    const x = rnd() * W;
    const h = 12 + rnd() * 82;
    const a = 0.09 + rnd() * 0.18;
    const g = ctx.createLinearGradient(0, HORIZON, 0, HORIZON + h);
    g.addColorStop(0, `rgba(44,86,64,${a})`);
    g.addColorStop(1, 'rgba(44,86,64,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, HORIZON, 1 + rnd() * 3.5, h);
  }
  // soft green band just below the bank
  const rBand = ctx.createLinearGradient(0, HORIZON, 0, HORIZON + 70);
  rBand.addColorStop(0, 'rgba(38,78,58,0.30)');
  rBand.addColorStop(1, 'rgba(38,78,58,0)');
  ctx.fillStyle = rBand;
  ctx.fillRect(0, HORIZON, W, 70);

  /* ------------------------------------------------------ WATER RIPPLES */
  for (let i = 0; i < 520; i++) {
    const d = Math.pow(rnd(), 0.7);
    const y = HORIZON + 4 + d * (H - HORIZON);
    const x = rnd() * W;
    const len = 5 + rnd() * (10 + d * 70);
    ctx.globalAlpha = 0.04 + rnd() * 0.11;
    ctx.strokeStyle = rnd() > 0.32 ? '#e2f4fc' : '#0d4568';
    ctx.lineWidth = 0.7 + rnd() * 1.3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y + (rnd() - 0.5) * 1.6);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  /* --------------------------------------------------------- NEAR BANK */
  const bankY = x => 482 - x * 0.08 + Math.sin(x * 0.028) * 4 + Math.sin(x * 0.011 + 2) * 5;
  ctx.beginPath();
  ctx.moveTo(0, H);
  const bankPts = [];
  for (let x = 0; x <= W; x += 4) {
    const y = bankY(x);
    bankPts.push([x, y]);
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, H);
  ctx.closePath();
  const bankGrad = ctx.createLinearGradient(0, 445, 0, H);
  bankGrad.addColorStop(0, '#8dab66');
  bankGrad.addColorStop(0.3, '#6d8c4b');
  bankGrad.addColorStop(1, '#395527');
  ctx.fillStyle = bankGrad;
  ctx.fill();

  // wet sandy rim
  ctx.beginPath();
  bankPts.forEach(([x, y], i) => i ? ctx.lineTo(x, y + 2) : ctx.moveTo(x, y + 2));
  ctx.strokeStyle = 'rgba(206,196,158,0.6)';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.beginPath();
  bankPts.forEach(([x, y], i) => i ? ctx.lineTo(x, y + 1) : ctx.moveTo(x, y + 1));
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // grass tufts
  for (let i = 0; i < 260; i++) {
    const x = rnd() * W;
    const yb = bankY(x);
    const y = yb + 2 + rnd() * Math.max(2, (H - yb) * 0.92);
    const h = 3 + rnd() * 8;
    ctx.strokeStyle = `rgba(${40 + rnd() * 55 | 0},${72 + rnd() * 62 | 0},${30 + rnd() * 42 | 0},${0.35 + rnd() * 0.5})`;
    ctx.lineWidth = 0.9 + rnd();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rnd() - 0.5) * 4, y - h * 0.6, x + (rnd() - 0.5) * 8, y - h);
    ctx.stroke();
  }

  // pebbles at the water edge
  for (let i = 0; i < 46; i++) {
    const x = rnd() * W;
    const y = bankY(x) + 3 + rnd() * 6;
    const r = 1 + rnd() * 2.6;
    ctx.fillStyle = `rgba(${150 + rnd() * 60 | 0},${140 + rnd() * 55 | 0},${115 + rnd() * 45 | 0},${0.4 + rnd() * 0.4})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.62, rnd() * 3, 0, Math.PI * 2);
    ctx.fill();
  }

  /* ------------------------------------------------------------- BOATS */
  function drawBoat(cx, cy, L, Wd, ang) {
    const N = 44;
    const top = [], bot = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const x = -L / 2 + L * t;
      const s = Math.sin(Math.PI * t);
      const w = Wd * Math.pow(s, 0.68);
      top.push([x, -w * 0.86]);
      bot.push([x, w * 1.02]);
    }
    const depth = Wd * 0.34;

    const buildOuter = () => {
      ctx.beginPath();
      ctx.moveTo(top[0][0], top[0][1]);
      for (let i = 1; i <= N; i++) ctx.lineTo(top[i][0], top[i][1]);
      for (let i = N; i >= 0; i--) {
        const t = i / N;
        const d = depth * Math.pow(Math.sin(Math.PI * t), 0.7);
        ctx.lineTo(bot[i][0], bot[i][1] + d);
      }
      ctx.closePath();
    };
    const buildInner = () => {
      ctx.beginPath();
      ctx.moveTo(top[0][0], top[0][1]);
      for (let i = 1; i <= N; i++) ctx.lineTo(top[i][0], top[i][1]);
      for (let i = N; i >= 0; i--) ctx.lineTo(bot[i][0], bot[i][1]);
      ctx.closePath();
    };

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);

    // outer hull
    buildOuter();
    const hullGrad = ctx.createLinearGradient(0, -Wd, 0, Wd * 1.45);
    hullGrad.addColorStop(0, '#754c2c');
    hullGrad.addColorStop(0.42, '#432a1a');
    hullGrad.addColorStop(1, '#1b0f08');
    ctx.fillStyle = hullGrad;
    ctx.fill();

    // planking hints on the outer side
    ctx.save();
    buildOuter();
    ctx.clip();
    for (let k = 1; k <= 3; k++) {
      const off = 0.25 + k * 0.22;
      ctx.beginPath();
      for (let i = 0; i <= N; i++) {
        const t = i / N;
        const d = depth * Math.pow(Math.sin(Math.PI * t), 0.7);
        const y = bot[i][1] + d * off;
        i ? ctx.lineTo(bot[i][0], y) : ctx.moveTo(bot[i][0], y);
      }
      ctx.strokeStyle = 'rgba(0,0,0,0.32)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }
    // sheen along the near hull
    ctx.beginPath();
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const d = depth * Math.pow(Math.sin(Math.PI * t), 0.7);
      const y = bot[i][1] + d * 0.45;
      i ? ctx.lineTo(bot[i][0], y) : ctx.moveTo(bot[i][0], y);
    }
    ctx.strokeStyle = 'rgba(190,150,105,0.18)';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.restore();

    // interior
    buildInner();
    const inGrad = ctx.createLinearGradient(0, -Wd * 0.92, 0, Wd * 1.06);
    inGrad.addColorStop(0, '#150c07');
    inGrad.addColorStop(0.42, '#241509');
    inGrad.addColorStop(0.8, '#3a2213');
    inGrad.addColorStop(1, '#4b2e1a');
    ctx.fillStyle = inGrad;
    ctx.fill();

    // contents clipped to the interior
    ctx.save();
    buildInner();
    ctx.clip();

    // floor planks
    for (let k = 1; k < 5; k++) {
      const y = -Wd * 0.9 + (Wd * 1.92) * (k / 5);
      ctx.beginPath();
      ctx.moveTo(-L * 0.44, y);
      ctx.lineTo(L * 0.44, y);
      ctx.strokeStyle = 'rgba(0,0,0,0.38)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }

    // thwarts
    [0.24, 0.5, 0.76].forEach(t => {
      const x = -L / 2 + L * t;
      const s = Math.sin(Math.PI * t);
      const w = Wd * Math.pow(s, 0.68);
      const yTop = -w * 0.86, yBot = w * 1.02;
      const g = ctx.createLinearGradient(x - 4, 0, x + 4, 0);
      g.addColorStop(0, '#94693d');
      g.addColorStop(0.55, '#7b5330');
      g.addColorStop(1, '#472d1a');
      ctx.fillStyle = g;
      ctx.fillRect(x - 3.5, yTop, 7, yBot - yTop);
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(x - 5.5, yTop, 2, yBot - yTop);
    });

    // oars tucked inside
    function drawOar(yOff, tilt) {
      ctx.save();
      ctx.translate(0, yOff);
      ctx.rotate(tilt);
      ctx.strokeStyle = '#a97e49';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-L * 0.26, 0);
      ctx.lineTo(L * 0.30, 0);
      ctx.stroke();
      const bg = ctx.createLinearGradient(0, -4, 0, 4);
      bg.addColorStop(0, '#c69d67');
      bg.addColorStop(1, '#7a5531');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.ellipse(L * 0.375, 0, L * 0.085, 3.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    drawOar(-Wd * 0.44, -0.05);
    drawOar(Wd * 0.32, 0.045);

    ctx.restore(); // end clip

    // gunwale rim
    buildInner();
    ctx.strokeStyle = 'rgba(158,118,74,0.6)';
    ctx.lineWidth = 1.7;
    ctx.stroke();

    // light catching the far gunwale
    ctx.beginPath();
    for (let i = 0; i <= N; i++) {
      i ? ctx.lineTo(top[i][0], top[i][1]) : ctx.moveTo(top[i][0], top[i][1]);
    }
    ctx.strokeStyle = 'rgba(226,198,156,0.4)';
    ctx.lineWidth = 2.1;
    ctx.stroke();

    ctx.restore();
  }

  const boats = [
    { x: 96, y: 402, L: 172, Wd: 26, a: -0.13 },
    { x: 272, y: 371, L: 164, Wd: 25, a: -0.13 },
    { x: 444, y: 341, L: 156, Wd: 24, a: -0.13 }
  ];

  for (const b of boats) {
    // dark contact shadow on the water
    ctx.save();
    ctx.translate(b.x + 8, b.y + b.Wd * 1.2);
    ctx.rotate(b.a);
    ctx.scale(1, 0.3);
    const sg = ctx.createRadialGradient(0, 0, 0, 0, 0, b.L * 0.6);
    sg.addColorStop(0, 'rgba(8,32,48,0.5)');
    sg.addColorStop(0.55, 'rgba(8,32,48,0.24)');
    sg.addColorStop(1, 'rgba(8,32,48,0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(0, 0, b.L * 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // mirrored reflection
    const wy = b.y + b.Wd * 1.36;
    ctx.save();
    ctx.globalAlpha = 0.42;
    ctx.translate(0, wy);
    ctx.scale(1, -0.5);
    ctx.translate(0, -wy);
    drawBoat(b.x, b.y, b.L, b.Wd, b.a);
    ctx.restore();

    // the boat itself
    drawBoat(b.x, b.y, b.L, b.Wd, b.a);

    // broken ripples across the reflection
    for (let i = 0; i < 22; i++) {
      const t = rnd();
      const ry = wy + t * b.Wd * 1.9;
      const rx = b.x - b.L * 0.45 + rnd() * b.L * 0.9;
      const len = 6 + rnd() * 34;
      ctx.globalAlpha = 0.06 + rnd() * 0.14;
      ctx.strokeStyle = '#cfeeff';
      ctx.lineWidth = 1 + rnd();
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + len, ry + (rnd() - 0.5) * 1.2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // waterline highlight
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.a);
    ctx.beginPath();
    ctx.moveTo(-b.L * 0.46, b.Wd * 1.34);
    ctx.lineTo(b.L * 0.46, b.Wd * 1.34);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();
  }

  /* --------------------------------------------------- FOREGROUND REEDS */
  for (let i = 0; i < 26; i++) {
    const side = rnd() > 0.5;
    const x = side ? 6 + rnd() * 70 : W - 80 + rnd() * 74;
    const y = H - rnd() * 26;
    const h = 22 + rnd() * 60;
    const bend = (rnd() - 0.5) * 26;
    ctx.strokeStyle = `rgba(${52 + rnd() * 50 | 0},${88 + rnd() * 55 | 0},${44 + rnd() * 36 | 0},${0.5 + rnd() * 0.4})`;
    ctx.lineWidth = 1.2 + rnd() * 1.1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + bend * 0.4, y - h * 0.6, x + bend, y - h);
    ctx.stroke();
  }

  /* ------------------------------------------------------------ VIGNETTE */
  const vig = ctx.createRadialGradient(W / 2, H * 0.44, H * 0.26, W / 2, H * 0.44, H * 0.86);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(10,26,42,0.34)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  await new Promise(r => requestAnimationFrame(r));
}