async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.style.display = 'block';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ------------------------------------------------------------------
  // deterministic RNG
  // ------------------------------------------------------------------
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  const rand = mulberry32(982451653);

  const HORIZON = 338;

  // ------------------------------------------------------------------
  // precomputed scenery data
  // ------------------------------------------------------------------
  const stars = [];
  for (let i = 0; i < 320; i++) {
    stars.push({
      x: rand() * W,
      y: Math.pow(rand(), 1.3) * (HORIZON - 26),
      r: 0.25 + rand() * rand() * 1.35,
      a: 0.15 + rand() * 0.85,
      tw: rand() * 6.283,
      sp: 0.4 + rand() * 1.7
    });
  }

  const snowflakes = [];
  for (let i = 0; i < 150; i++) {
    snowflakes.push({
      x: rand() * W,
      y: rand() * H,
      r: 0.4 + rand() * 1.5,
      sp: 7 + rand() * 24,
      drift: 6 + rand() * 16,
      a: 0.12 + rand() * 0.55,
      ph: rand() * 6.283
    });
  }

  const dunes = [];
  for (let i = 0; i < 8; i++) {
    dunes.push({
      x: rand() * W,
      y: HORIZON + 14 + rand() * (H - HORIZON - 40),
      rx: 60 + rand() * 130,
      ry: 7 + rand() * 16,
      a: 0.025 + rand() * 0.05
    });
  }

  const ranges = [];
  for (let i = 0; i < 2; i++) {
    const pts = [];
    const baseY = HORIZON - (i === 0 ? 3 : -3);
    const amp = i === 0 ? 56 : 32;
    const n = i === 0 ? 17 : 23;
    for (let k = 0; k <= n; k++) {
      const x = -25 + (W + 50) * (k / n);
      let hgt = 0.2 + 0.8 * rand();
      if (i === 0) hgt *= 0.55 + 0.45 * Math.abs(Math.sin(k * 1.31 + 0.7));
      else hgt *= 0.6 + 0.4 * Math.abs(Math.sin(k * 0.83));
      pts.push([x, baseY - amp * hgt]);
    }
    ranges.push({ pts, col: i === 0 ? '#0a1727' : '#0c1f31' });
  }

  // footprints trail (precomputed)
  const prints = [];
  for (let i = 0; i < 10; i++) {
    const u = i / 9;
    prints.push({
      x: 62 + u * 138 + Math.sin(u * 3.1) * 14 + (i % 2 ? 4 : -4),
      y: 492 - u * 100,
      s: 1 - u * 0.35
    });
  }

  // ------------------------------------------------------------------
  // igloo geometry + block layout
  // ------------------------------------------------------------------
  const ig = { cx: 352, baseY: 358, rx: 88, ry: 84 };
  const doorX = ig.cx - 26;
  const doorW = 42;

  const courses = [];
  (function buildCourses() {
    const rng = mulberry32(1337);
    const rows = 7;
    const ys = [];
    for (let i = 0; i <= rows + 1; i++) {
      const f = i / (rows + 1);
      const ang = f * Math.PI / 2;
      ys.push({ y: ig.baseY - ig.ry * Math.cos(ang), hw: ig.rx * Math.sin(ang) });
    }
    for (let i = 0; i < rows; i++) {
      const top = ys[i], bot = ys[i + 1];
      const mhw = (top.hw + bot.hw) / 2;
      const n = Math.max(2, Math.round((2 * mhw) / 21));
      const blocks = [];
      for (let k = 0; k < n; k++) {
        blocks.push({
          x0: -mhw + (2 * mhw) * (k / n),
          x1: -mhw + (2 * mhw) * ((k + 1) / n),
          tint: rng()
        });
      }
      courses.push({ top, bot, blocks });
    }
  })();

  // ------------------------------------------------------------------
  // drawing helpers
  // ------------------------------------------------------------------
  function domePath() {
    ctx.beginPath();
    ctx.ellipse(ig.cx, ig.baseY, ig.rx, ig.ry, 0, Math.PI, Math.PI * 2);
    ctx.closePath();
  }

  function drawSky() {
    const g = ctx.createLinearGradient(0, 0, 0, HORIZON + 26);
    g.addColorStop(0, '#04070f');
    g.addColorStop(0.32, '#071427');
    g.addColorStop(0.62, '#0a2038');
    g.addColorStop(0.86, '#103048');
    g.addColorStop(1, '#163a52');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, HORIZON + 30);
  }

  function drawStars(t) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const s of stars) {
      const tw = 0.62 + 0.38 * Math.sin(t * 0.001 * s.sp + s.tw);
      const a = s.a * tw;
      if (a < 0.02) continue;
      ctx.globalAlpha = a;
      ctx.fillStyle = s.r > 0.85 ? '#eaf6ff' : '#c9e0ff';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, 6.2832);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawAurora(t) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, HORIZON + 6);
    ctx.clip();
    ctx.globalCompositeOperation = 'lighter';

    const layers = [
      { base: 86,  amp: 30, freq: 0.0115, ph: 0.7, h: 178, col: [120, 255, 190], a: 0.34, spd: 0.00021 },
      { base: 130, amp: 44, freq: 0.0082, ph: 2.4, h: 148, col: [92, 226, 214], a: 0.26, spd: 0.00033 },
      { base: 64,  amp: 22, freq: 0.0170, ph: 4.3, h: 108, col: [176, 142, 255], a: 0.17, spd: 0.00027 },
      { base: 160, amp: 26, freq: 0.0135, ph: 5.6, h: 112, col: [72, 255, 166], a: 0.18, spd: 0.00018 }
    ];

    for (const L of layers) {
      const c = L.col;
      const ug = ctx.createLinearGradient(0, 0, 0, 100);
      ug.addColorStop(0.00, `rgba(${c[0]},${c[1]},${c[2]},0)`);
      ug.addColorStop(0.10, `rgba(${c[0]},${c[1]},${c[2]},0.60)`);
      ug.addColorStop(0.36, `rgba(${c[0]},${c[1]},${c[2]},1)`);
      ug.addColorStop(0.72, `rgba(${c[0]},${c[1]},${c[2]},0.32)`);
      ug.addColorStop(1.00, `rgba(${c[0]},${c[1]},${c[2]},0)`);

      const step = 3;
      for (let x = -6; x < W + 6; x += step) {
        const s1 = Math.sin(x * L.freq + L.ph + t * L.spd);
        const s2 = Math.sin(x * L.freq * 2.3 + L.ph * 1.9 + t * L.spd * 1.6);
        const s3 = Math.sin(x * L.freq * 0.42 + L.ph * 0.6 - t * L.spd * 0.7);

        const top = L.base + L.amp * s1 + L.amp * 0.35 * s2;
        const hh = L.h * (0.6 + 0.45 * (0.5 + 0.5 * s3)) * (0.85 + 0.3 * (0.5 + 0.5 * s2));

        let edge = Math.min(x + 52, W + 52 - x) / 132;
        edge = Math.max(0, Math.min(1, edge));
        const pulse = 0.55 + 0.45 * Math.sin(x * 0.021 + t * 0.0007 + L.ph * 2);
        const alpha = L.a * edge * pulse;
        if (alpha < 0.004 || hh < 4) continue;

        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha);
        ctx.translate(x, top);
        ctx.scale(1, hh / 100);
        ctx.fillStyle = ug;
        ctx.fillRect(0, 0, step + 0.7, 100);
        ctx.restore();
      }
    }
    ctx.restore();
  }

  function drawHaze() {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(0, HORIZON - 90, 0, HORIZON + 8);
    g.addColorStop(0, 'rgba(60,150,160,0)');
    g.addColorStop(0.7, 'rgba(70,170,175,0.10)');
    g.addColorStop(1, 'rgba(110,200,190,0.16)');
    ctx.fillStyle = g;
    ctx.fillRect(0, HORIZON - 90, W, 100);
    ctx.restore();
  }

  function drawMountains() {
    for (const r of ranges) {
      ctx.beginPath();
      ctx.moveTo(r.pts[0][0], HORIZON + 24);
      for (const p of r.pts) ctx.lineTo(p[0], p[1]);
      ctx.lineTo(W + 25, HORIZON + 24);
      ctx.closePath();
      ctx.fillStyle = r.col;
      ctx.fill();

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = 'rgba(95,205,195,0.10)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i < r.pts.length; i++) {
        const p = r.pts[i];
        if (i === 0) ctx.moveTo(p[0], p[1]);
        else ctx.lineTo(p[0], p[1]);
      }
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawGround() {
    const g = ctx.createLinearGradient(0, HORIZON - 22, 0, H);
    g.addColorStop(0, '#14314a');
    g.addColorStop(0.16, '#0e2439');
    g.addColorStop(0.55, '#081524');
    g.addColorStop(1, '#04090f');
    ctx.fillStyle = g;
    ctx.fillRect(0, HORIZON - 22, W, H - HORIZON + 22);

    // aurora sheen on the snow field
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const sh = ctx.createRadialGradient(206, HORIZON + 6, 4, 206, HORIZON + 6, 270);
    sh.addColorStop(0, 'rgba(58,190,172,0.16)');
    sh.addColorStop(0.5, 'rgba(48,150,160,0.06)');
    sh.addColorStop(1, 'rgba(40,130,150,0)');
    ctx.fillStyle = sh;
    ctx.fillRect(0, HORIZON - 22, W, H - HORIZON + 22);
    ctx.restore();

    // snow dune highlights
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const d of dunes) {
      const gg = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.rx);
      gg.addColorStop(0, `rgba(150,218,232,${d.a})`);
      gg.addColorStop(0.55, `rgba(120,190,215,${d.a * 0.4})`);
      gg.addColorStop(1, 'rgba(120,190,215,0)');
      ctx.save();
      ctx.translate(d.x, d.y);
      ctx.scale(1, d.ry / d.rx);
      ctx.translate(-d.x, -d.y);
      ctx.fillStyle = gg;
      ctx.fillRect(d.x - d.rx, d.y - d.rx, d.rx * 2, d.rx * 2);
      ctx.restore();
    }
    ctx.restore();

    // footprints
    ctx.save();
    for (const p of prints) {
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, 5.2 * p.s, 2.4 * p.s, 0.12, 0, 6.2832);
      ctx.fillStyle = 'rgba(6,14,24,0.42)';
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(p.x, p.y - 1.4 * p.s, 4.4 * p.s, 1.1 * p.s, 0.12, 0, 6.2832);
      ctx.fillStyle = 'rgba(150,205,225,0.06)';
      ctx.fill();
    }
    ctx.restore();

    // faint bright rim at the horizon
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const rim = ctx.createLinearGradient(0, HORIZON - 6, 0, HORIZON + 10);
    rim.addColorStop(0, 'rgba(120,205,205,0)');
    rim.addColorStop(0.45, 'rgba(120,205,205,0.13)');
    rim.addColorStop(1, 'rgba(120,205,205,0)');
    ctx.fillStyle = rim;
    ctx.fillRect(0, HORIZON - 6, W, 16);
    ctx.restore();
  }

  function drawWarmPool() {
    const dx = doorX, dy = ig.baseY + 8;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.translate(dx, dy);
    ctx.scale(1, 0.34);
    ctx.translate(-dx, -dy);
    const g = ctx.createRadialGradient(dx, dy, 2, dx, dy, 155);
    g.addColorStop(0, 'rgba(255,178,92,0.38)');
    g.addColorStop(0.32, 'rgba(255,144,62,0.16)');
    g.addColorStop(0.7, 'rgba(240,120,50,0.05)');
    g.addColorStop(1, 'rgba(230,110,40,0)');
    ctx.fillStyle = g;
    ctx.fillRect(dx - 170, dy - 170, 340, 340);
    ctx.restore();
  }

  function drawIgloo() {
    const { cx, baseY, rx, ry } = ig;

    // contact shadow
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, baseY + 5, rx + 14, 15, 0, 0, 6.2832);
    ctx.fillStyle = 'rgba(3,9,16,0.55)';
    ctx.fill();
    ctx.restore();

    // dome base fill
    ctx.save();
    domePath();
    const g = ctx.createLinearGradient(cx - rx, baseY - ry, cx + rx * 0.75, baseY);
    g.addColorStop(0, '#7fb3c6');
    g.addColorStop(0.22, '#4a7891');
    g.addColorStop(0.55, '#264359');
    g.addColorStop(0.82, '#16293c');
    g.addColorStop(1, '#0d1c2b');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();

    // interior work, clipped to the dome
    ctx.save();
    domePath();
    ctx.clip();

    // warm light bleeding through the ice
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const wg = ctx.createRadialGradient(doorX, baseY - 24, 4, doorX, baseY - 24, 135);
    wg.addColorStop(0, 'rgba(255,196,120,0.34)');
    wg.addColorStop(0.35, 'rgba(255,160,80,0.15)');
    wg.addColorStop(1, 'rgba(255,140,60,0)');
    ctx.fillStyle = wg;
    ctx.fillRect(cx - rx, baseY - ry, rx * 2, ry + 6);
    ctx.restore();

    // block texture
    for (const c of courses) {
      for (const b of c.blocks) {
        if (b.tint > 0.80) {
          ctx.fillStyle = `rgba(196,238,252,${(0.02 + (b.tint - 0.8) * 0.22).toFixed(3)})`;
          ctx.fillRect(cx + b.x0, c.top.y, b.x1 - b.x0, c.bot.y - c.top.y + 0.8);
        }
      }
      // horizontal course
      ctx.beginPath();
      ctx.moveTo(cx - c.bot.hw - 3, c.bot.y);
      ctx.lineTo(cx + c.bot.hw + 3, c.bot.y);
      ctx.strokeStyle = 'rgba(206,240,252,0.17)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx - c.bot.hw - 3, c.bot.y + 1.15);
      ctx.lineTo(cx + c.bot.hw + 3, c.bot.y + 1.15);
      ctx.strokeStyle = 'rgba(4,12,22,0.30)';
      ctx.stroke();

      // vertical joints
      for (const b of c.blocks) {
        ctx.beginPath();
        ctx.moveTo(cx + b.x0, c.top.y - 1.5);
        ctx.lineTo(cx + b.x0, c.bot.y + 1.5);
        ctx.strokeStyle = 'rgba(206,240,252,0.12)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // aurora sheen sweeping the upper-left of the dome
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const ag = ctx.createRadialGradient(cx - rx * 0.55, baseY - ry * 0.78, 4, cx - rx * 0.55, baseY - ry * 0.78, rx * 1.15);
    ag.addColorStop(0, 'rgba(150,255,225,0.20)');
    ag.addColorStop(0.45, 'rgba(110,220,215,0.07)');
    ag.addColorStop(1, 'rgba(90,200,210,0)');
    ctx.fillStyle = ag;
    ctx.fillRect(cx - rx, baseY - ry, rx * 2, ry + 6);
    ctx.restore();

    ctx.restore(); // end clip

    // crisp aurora rim along the dome edge
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.beginPath();
    ctx.ellipse(cx, baseY, rx, ry, 0, Math.PI * 1.08, Math.PI * 1.92);
    ctx.strokeStyle = 'rgba(150,240,225,0.28)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();

    // ---------------- entrance ----------------
    const archTopY = baseY - 52;
    const archCenterY = archTopY + doorW / 2;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(doorX - doorW / 2, baseY + 2);
    ctx.lineTo(doorX - doorW / 2, archCenterY);
    ctx.arc(doorX, archCenterY, doorW / 2, Math.PI, 0);
    ctx.lineTo(doorX + doorW / 2, baseY + 2);
    ctx.closePath();

    const dg = ctx.createRadialGradient(doorX, baseY - 16, 2, doorX, baseY - 10, 44);
    dg.addColorStop(0, '#fffaea');
    dg.addColorStop(0.35, '#ffdca4');
    dg.addColorStop(0.72, '#ffab54');
    dg.addColorStop(1, '#d9762a');
    ctx.fillStyle = dg;
    ctx.fill();

    ctx.strokeStyle = 'rgba(168,214,228,0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // light bloom from the entrance
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const bg = ctx.createRadialGradient(doorX, baseY - 22, 2, doorX, baseY - 22, 125);
    bg.addColorStop(0, 'rgba(255,214,150,0.45)');
    bg.addColorStop(0.28, 'rgba(255,164,86,0.17)');
    bg.addColorStop(1, 'rgba(255,140,60,0)');
    ctx.fillStyle = bg;
    ctx.fillRect(doorX - 140, baseY - 160, 280, 280);
    ctx.restore();
  }

  function figurePaths() {
    const fx = 198, fy = 388;
    ctx.beginPath();
    // head
    ctx.arc(fx, fy - 87, 6.6, 0, Math.PI * 2);
    // parka body
    ctx.moveTo(fx - 11, fy - 73);
    ctx.quadraticCurveTo(fx - 16.5, fy - 52, fx - 13.5, fy - 28);
    ctx.lineTo(fx + 13.5, fy - 28);
    ctx.quadraticCurveTo(fx + 16.5, fy - 52, fx + 11, fy - 73);
    ctx.quadraticCurveTo(fx + 6, fy - 80, fx, fy - 80);
    ctx.quadraticCurveTo(fx - 6, fy - 80, fx - 11, fy - 73);
    ctx.closePath();
    // legs
    ctx.moveTo(fx - 9.5, fy - 29);
    ctx.lineTo(fx - 3.2, fy - 29);
    ctx.lineTo(fx - 4.2, fy - 1);
    ctx.lineTo(fx - 10.5, fy - 1);
    ctx.closePath();
    ctx.moveTo(fx + 3.2, fy - 29);
    ctx.lineTo(fx + 9.5, fy - 29);
    ctx.lineTo(fx + 10.5, fy - 1);
    ctx.lineTo(fx + 4.2, fy - 1);
    ctx.closePath();
    return { fx, fy };
  }

  function figureArms(fx, fy) {
    ctx.beginPath();
    ctx.moveTo(fx - 10.5, fy - 70);
    ctx.quadraticCurveTo(fx - 15.8, fy - 56, fx - 14, fy - 40);
    ctx.moveTo(fx + 10.5, fy - 70);
    ctx.quadraticCurveTo(fx + 15.8, fy - 56, fx + 14, fy - 40);
  }

  function drawFigure() {
    // shadow on the snow
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(198, 388.5, 17, 3.6, 0, 0, 6.2832);
    ctx.fillStyle = 'rgba(3,9,16,0.5)';
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const { fx, fy } = figurePaths();

    // solid silhouette
    ctx.fillStyle = '#050a12';
    ctx.fill();

    ctx.strokeStyle = '#050a12';
    ctx.lineWidth = 5.6;
    figureArms(fx, fy);
    ctx.stroke();

    // rim light: cool from the aurora on the left, warm from the igloo on the right
    const rg = ctx.createLinearGradient(fx - 18, 0, fx + 20, 0);
    rg.addColorStop(0, 'rgba(140,240,228,0.60)');
    rg.addColorStop(0.42, 'rgba(120,200,220,0.10)');
    rg.addColorStop(1, 'rgba(255,186,112,0.85)');

    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = rg;
    ctx.lineWidth = 1.2;
    figurePaths();
    ctx.stroke();

    ctx.lineWidth = 1.2;
    figureArms(fx, fy);
    ctx.stroke();

    // breath vapour
    const bx = fx + 8, by = fy - 84;
    const bgr = ctx.createRadialGradient(bx, by, 0, bx, by, 11);
    bgr.addColorStop(0, 'rgba(220,240,255,0.10)');
    bgr.addColorStop(1, 'rgba(220,240,255,0)');
    ctx.fillStyle = bgr;
    ctx.fillRect(bx - 12, by - 12, 24, 24);
    const bgr2 = ctx.createRadialGradient(bx + 8, by - 5, 0, bx + 8, by - 5, 13);
    bgr2.addColorStop(0, 'rgba(220,240,255,0.06)');
    bgr2.addColorStop(1, 'rgba(220,240,255,0)');
    ctx.fillStyle = bgr2;
    ctx.fillRect(bx - 6, by - 18, 28, 28);

    ctx.restore();
  }

  function drawSnow(t) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const p of snowflakes) {
      const y = (p.y + t * 0.001 * p.sp) % (H + 20) - 10;
      const x = p.x + Math.sin(t * 0.0006 + p.ph) * p.drift;
      const a = p.a * (0.65 + 0.35 * Math.sin(t * 0.0012 + p.ph * 2));
      if (a <= 0.01) continue;
      ctx.globalAlpha = a;
      ctx.fillStyle = '#dff1ff';
      ctx.beginPath();
      ctx.arc(x, y, p.r, 0, 6.2832);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawVignette() {
    const g = ctx.createRadialGradient(W * 0.5, H * 0.44, H * 0.24, W * 0.5, H * 0.5, H * 0.86);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(0.65, 'rgba(2,6,14,0.22)');
    g.addColorStop(1, 'rgba(1,4,10,0.62)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  // ------------------------------------------------------------------
  // frame loop
  // ------------------------------------------------------------------
  function draw(t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, W, H);

    drawSky();
    drawStars(t);
    drawAurora(t);
    drawHaze();
    drawMountains();
    drawGround();
    drawWarmPool();
    drawIgloo();
    drawFigure();
    drawSnow(t);
    drawVignette();
  }

  const start = performance.now();
  let last = -1e9;

  function frame(now) {
    requestAnimationFrame(frame);
    if (now - last < 33) return;
    last = now;
    draw(now - start);
  }

  draw(0);
  requestAnimationFrame(frame);
}