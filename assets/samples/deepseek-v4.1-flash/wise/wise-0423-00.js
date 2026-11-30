async function render(stage) {
  const W = 512, H = 512;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  /* ---------------- deterministic RNG ---------------- */
  let _seed = 13579;
  const rnd = () => { _seed = (_seed * 1664525 + 1013904223) >>> 0; return _seed / 4294967296; };
  const rand = (a, b) => a + (b - a) * rnd();

  /* ---------------- palettes ---------------- */
  const PAL = {
    daisyW: { type: 'daisy', p1: '#e6e3cf', p2: '#ffffff', k1: '#ffe89a', k2: '#d99314' },
    daisyY: { type: 'daisy', p1: '#e08a0a', p2: '#ffe066', k1: '#a35c12', k2: '#5c3410' },
    pinkC:  { type: 'daisy', p1: '#c9427c', p2: '#ffc9e0', k1: '#ffe9a0', k2: '#c2740e' },
    blue:   { type: 'daisy', p1: '#2b4a9c', p2: '#bcd1ff', k1: '#fff6c0', k2: '#c9a41a' },
    poppyR: { type: 'poppy', p1: '#8f1208', p2: '#ff6242', k1: '#3a1d16', k2: '#0d0604' },
    poppyO: { type: 'poppy', p1: '#a83a06', p2: '#ffb35c', k1: '#4a2a12', k2: '#150a03' },
    coneP:  { type: 'cone',  p1: '#5a2f9a', p2: '#c9a2f2', k1: '#f5c96a', k2: '#a86a20' },
    purp:   { type: 'poppy', p1: '#4a2482', p2: '#c9a2f2', k1: '#f2c46a', k2: '#7a4a10' }
  };

  /* ---------------- floral primitives ---------------- */
  function petalPath(g, len, wid) {
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(-wid * 1.15, -len * 0.22, -wid * 0.92, -len * 0.86, 0, -len);
    g.bezierCurveTo(wid * 0.92, -len * 0.86, wid * 1.15, -len * 0.22, 0, 0);
    g.closePath();
  }

  function drawPetal(g, len, wid, c1, c2) {
    petalPath(g, len, wid);
    const grd = g.createLinearGradient(0, 0, 0, -len);
    grd.addColorStop(0, c1);
    grd.addColorStop(1, c2);
    g.fillStyle = grd;
    g.fill();
    g.strokeStyle = 'rgba(0,0,0,0.055)';
    g.lineWidth = Math.max(0.35, len * 0.02);
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, -len * 0.9);
    g.stroke();
  }

  function makeHead(r, pal) {
    const pad = 1.16;
    const D = Math.ceil(r * 2 * pad);
    const ss = 2;
    const cv = document.createElement('canvas');
    cv.width = Math.ceil(D * ss);
    cv.height = Math.ceil(D * ss);
    const g = cv.getContext('2d');
    g.scale(ss, ss);
    g.translate(D / 2, D / 2);

    let n, len, wid, layers;
    if (pal.type === 'poppy') { n = 6; len = r * 0.95; wid = r * 0.44; layers = 1; }
    else if (pal.type === 'cone') { n = 18; len = r * 0.95; wid = r * 0.105; layers = 2; }
    else { n = 16; len = r * 0.93; wid = r * 0.135; layers = 2; }

    for (let L = 0; L < layers; L++) {
      const off = L * (Math.PI / n);
      const sc = L === 0 ? 1 : 0.88;
      for (let i = 0; i < n; i++) {
        g.save();
        g.rotate(off + (i / n) * Math.PI * 2 + (pal.type === 'poppy' ? 0.3 : 0));
        drawPetal(g, len * sc, wid * sc, pal.p1, pal.p2);
        g.restore();
      }
    }

    if (pal.type === 'poppy') {
      const cg = g.createRadialGradient(-r * 0.04, -r * 0.04, 0, 0, 0, r * 0.26);
      cg.addColorStop(0, pal.k1);
      cg.addColorStop(1, pal.k2);
      g.beginPath(); g.arc(0, 0, r * 0.24, 0, 7); g.fillStyle = cg; g.fill();
      g.fillStyle = 'rgba(28,18,10,0.75)';
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2 + rand(-0.12, 0.12);
        const rr = r * 0.26 + rand(0, r * 0.11);
        g.beginPath();
        g.arc(Math.cos(a) * rr, Math.sin(a) * rr, Math.max(0.4, r * 0.022), 0, 7);
        g.fill();
      }
    } else if (pal.type === 'cone') {
      const cg = g.createRadialGradient(-r * 0.09, -r * 0.11, r * 0.02, 0, 0, r * 0.36);
      cg.addColorStop(0, pal.k1);
      cg.addColorStop(0.72, pal.k2);
      cg.addColorStop(1, '#5a3208');
      g.beginPath(); g.arc(0, 0, r * 0.34, 0, 7); g.fillStyle = cg; g.fill();
      g.strokeStyle = 'rgba(96,54,8,0.55)';
      g.lineWidth = Math.max(0.4, r * 0.018);
      for (let i = 0; i < 44; i++) {
        const a = rand(0, Math.PI * 2);
        const rr = Math.sqrt(rnd()) * r * 0.32;
        g.beginPath();
        g.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
        g.lineTo(Math.cos(a) * (rr + r * 0.065), Math.sin(a) * (rr + r * 0.065));
        g.stroke();
      }
    } else {
      const cg = g.createRadialGradient(-r * 0.06, -r * 0.06, 0, 0, 0, r * 0.30);
      cg.addColorStop(0, pal.k1);
      cg.addColorStop(1, pal.k2);
      g.beginPath(); g.arc(0, 0, r * 0.27, 0, 7); g.fillStyle = cg; g.fill();
      g.fillStyle = 'rgba(140,80,10,0.42)';
      for (let i = 0; i < 26; i++) {
        const a = rand(0, Math.PI * 2);
        const rr = Math.sqrt(rnd()) * r * 0.23;
        g.beginPath();
        g.arc(Math.cos(a) * rr, Math.sin(a) * rr, Math.max(0.35, r * 0.026), 0, 7);
        g.fill();
      }
    }
    return { cv, D };
  }

  function leafShape(g, x, y, len, w, ang, c1, c2) {
    g.save();
    g.translate(x, y);
    g.rotate(ang);
    const grd = g.createLinearGradient(0, 0, 0, -len);
    grd.addColorStop(0, c1);
    grd.addColorStop(1, c2);
    g.fillStyle = grd;
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(w, -len * 0.45, 0, -len);
    g.quadraticCurveTo(-w, -len * 0.45, 0, 0);
    g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.16)';
    g.lineWidth = Math.max(0.4, len * 0.03);
    g.beginPath(); g.moveTo(0, -len * 0.06); g.lineTo(0, -len * 0.92); g.stroke();
    g.restore();
  }

  function makeFlower(spec) {
    const pal = PAL[spec.pal];
    const head = makeHead(spec.r, pal);
    const leaves = [];
    const nl = spec.r > 34 ? 3 : spec.r > 19 ? 2 : 1;
    for (let i = 0; i < nl; i++) {
      const side = rnd() < 0.5 ? -1 : 1;
      leaves.push({
        t: rand(0.22, 0.72),
        len: spec.r * rand(0.9, 1.55),
        w: spec.r * rand(0.18, 0.30),
        ang: side * rand(0.55, 1.15)
      });
    }
    return {
      x: spec.x, baseY: spec.baseY, headY: spec.headY, r: spec.r,
      rot: rand(-0.12, 0.12),
      swAmp: spec.r * rand(0.06, 0.13),
      swSpeed: rand(0.5, 1.05),
      swPhase: rand(0, Math.PI * 2),
      stemW: Math.max(1.4, spec.r * 0.10),
      stemColor: `hsl(${rand(92, 112).toFixed(0)}, ${rand(35, 52).toFixed(0)}%, ${rand(24, 34).toFixed(0)}%)`,
      leafC1: `hsl(${rand(95, 118).toFixed(0)}, 48%, 34%)`,
      leafC2: `hsl(${rand(95, 118).toFixed(0)}, 56%, 21%)`,
      head, leaves
    };
  }

  function drawFlower(g, f, t) {
    let sway = 0, tipRot = f.rot;
    if (t !== null) {
      sway = Math.sin(t * f.swSpeed + f.swPhase) * f.swAmp;
      tipRot += sway * 0.010;
    }
    const hx = f.x + sway;
    const hy = f.headY + Math.abs(sway) * 0.05;

    // soft ground shadow at stem base
    const sgr = g.createRadialGradient(f.x, f.baseY, 0, f.x, f.baseY, Math.max(4, f.r * 0.7));
    sgr.addColorStop(0, 'rgba(18,38,10,0.34)');
    sgr.addColorStop(1, 'rgba(18,38,10,0)');
    g.save();
    g.translate(f.x, f.baseY);
    g.scale(1, 0.34);
    g.translate(-f.x, -f.baseY);
    g.fillStyle = sgr;
    g.beginPath();
    g.arc(f.x, f.baseY, Math.max(4, f.r * 0.7), 0, 7);
    g.fill();
    g.restore();

    // stem
    g.save();
    g.lineCap = 'round';
    g.strokeStyle = f.stemColor;
    g.lineWidth = f.stemW;
    g.beginPath();
    g.moveTo(f.x, f.baseY);
    g.quadraticCurveTo(f.x + sway * 0.4, (f.baseY + hy) * 0.5, hx, hy);
    g.stroke();
    g.restore();

    // leaves
    for (const lf of f.leaves) {
      const px = f.x + (hx - f.x) * lf.t;
      const py = f.baseY + (hy - f.baseY) * lf.t;
      leafShape(g, px, py, lf.len, lf.w, lf.ang + sway * 0.006, f.leafC1, f.leafC2);
    }

    // head
    g.save();
    g.translate(hx, hy);
    g.rotate(tipRot);
    g.drawImage(f.head.cv, -f.head.D / 2, -f.head.D / 2, f.head.D, f.head.D);
    g.restore();
  }

  /* ---------------- flower layout ---------------- */
  const BACK_SPECS = [
    { x: 30,  baseY: 342, headY: 300, r: 13, pal: 'daisyW' },
    { x: 88,  baseY: 352, headY: 306, r: 11, pal: 'pinkC'  },
    { x: 143, baseY: 336, headY: 292, r: 12, pal: 'daisyY' },
    { x: 202, baseY: 350, headY: 303, r: 14, pal: 'coneP'  },
    { x: 259, baseY: 338, headY: 296, r: 11, pal: 'blue'   },
    { x: 315, baseY: 353, headY: 308, r: 13, pal: 'poppyO' },
    { x: 371, baseY: 340, headY: 298, r: 12, pal: 'daisyW' },
    { x: 427, baseY: 352, headY: 307, r: 14, pal: 'purp'   },
    { x: 480, baseY: 338, headY: 295, r: 11, pal: 'pinkC'  }
  ];

  const FRONT_SPECS = [
    // mid ground
    { x: 45,  baseY: 452, headY: 368, r: 24, pal: 'poppyR' },
    { x: 118, baseY: 468, headY: 378, r: 27, pal: 'daisyW' },
    { x: 190, baseY: 448, headY: 360, r: 23, pal: 'blue'   },
    { x: 263, baseY: 472, headY: 383, r: 26, pal: 'daisyY' },
    { x: 334, baseY: 452, headY: 366, r: 24, pal: 'coneP'  },
    { x: 404, baseY: 468, headY: 376, r: 27, pal: 'pinkC'  },
    { x: 470, baseY: 448, headY: 358, r: 22, pal: 'poppyO' },
    // small fillers
    { x: 10,  baseY: 505, headY: 430, r: 18, pal: 'blue'   },
    { x: 300, baseY: 480, headY: 415, r: 16, pal: 'pinkC'  },
    { x: 385, baseY: 520, headY: 440, r: 19, pal: 'purp'   },
    // foreground
    { x: -5,  baseY: 590, headY: 478, r: 48, pal: 'daisyW' },
    { x: 95,  baseY: 615, headY: 498, r: 54, pal: 'poppyR' },
    { x: 215, baseY: 625, headY: 505, r: 50, pal: 'coneP'  },
    { x: 340, baseY: 620, headY: 500, r: 52, pal: 'daisyY' },
    { x: 460, baseY: 605, headY: 482, r: 46, pal: 'pinkC'  }
  ];

  const backFlowers = BACK_SPECS.map(makeFlower);
  const frontFlowers = FRONT_SPECS.map(makeFlower).sort((a, b) => a.baseY - b.baseY);

  /* ---------------- static background ---------------- */
  const BG = document.createElement('canvas');
  BG.width = Math.round(W * dpr);
  BG.height = Math.round(H * dpr);
  const bg = BG.getContext('2d');
  bg.scale(dpr, dpr);

  // sky
  const sky = bg.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, '#6fbde4');
  sky.addColorStop(0.4, '#a9d8ec');
  sky.addColorStop(0.75, '#dcead9');
  sky.addColorStop(1, '#f2efc8');
  bg.fillStyle = sky;
  bg.fillRect(0, 0, W, 305);

  // sun glow
  const sun = bg.createRadialGradient(392, 58, 0, 392, 58, 235);
  sun.addColorStop(0, 'rgba(255,252,222,0.98)');
  sun.addColorStop(0.2, 'rgba(255,246,190,0.60)');
  sun.addColorStop(0.55, 'rgba(255,242,175,0.18)');
  sun.addColorStop(1, 'rgba(255,240,170,0)');
  bg.fillStyle = sun;
  bg.fillRect(0, 0, W, 330);

  // clouds
  const cloud = (cx, cy, s, a) => {
    for (let i = 0; i < 6; i++) {
      const ox = (i - 2.5) * s * 0.45 + rand(-5, 5);
      const oy = rand(-s * 0.12, s * 0.12);
      const rr = s * (0.45 + rnd() * 0.45);
      const cg = bg.createRadialGradient(cx + ox, cy + oy, 0, cx + ox, cy + oy, rr);
      cg.addColorStop(0, `rgba(255,255,255,${a})`);
      cg.addColorStop(0.6, `rgba(255,255,255,${a * 0.45})`);
      cg.addColorStop(1, 'rgba(255,255,255,0)');
      bg.fillStyle = cg;
      bg.beginPath(); bg.arc(cx + ox, cy + oy, rr, 0, 7); bg.fill();
    }
  };
  cloud(110, 55, 62, 0.9);
  cloud(300, 38, 44, 0.6);
  cloud(432, 96, 52, 0.55);
  cloud(196, 112, 38, 0.4);

  // distant tree line
  for (let i = 0; i < 95; i++) {
    const x = rand(-30, W + 30);
    const y = 236 + rand(-16, 12);
    const r = rand(12, 36);
    bg.fillStyle = `hsla(${rand(96, 118).toFixed(0)}, ${rand(24, 40).toFixed(0)}%, ${rand(22, 34).toFixed(0)}%, 0.9)`;
    bg.beginPath(); bg.arc(x, y, r, 0, 7); bg.fill();
  }
  const haze = bg.createLinearGradient(0, 195, 0, 265);
  haze.addColorStop(0, 'rgba(226,240,225,0)');
  haze.addColorStop(0.6, 'rgba(226,240,225,0.42)');
  haze.addColorStop(1, 'rgba(226,240,225,0)');
  bg.fillStyle = haze;
  bg.fillRect(0, 195, W, 70);

  // lawn
  const gr = bg.createLinearGradient(0, 238, 0, H);
  gr.addColorStop(0, '#7fae52');
  gr.addColorStop(0.22, '#639441');
  gr.addColorStop(0.6, '#4a7c33');
  gr.addColorStop(1, '#2c5320');
  bg.fillStyle = gr;
  bg.fillRect(0, 236, W, H - 236);

  const patch = bg.createRadialGradient(250, 330, 10, 250, 330, 260);
  patch.addColorStop(0, 'rgba(214,240,150,0.30)');
  patch.addColorStop(1, 'rgba(214,240,150,0)');
  bg.fillStyle = patch;
  bg.fillRect(0, 236, W, H - 236);

  // grass blades
  for (let i = 0; i < 3400; i++) {
    const y = 240 + Math.pow(rnd(), 0.75) * (H - 236);
    const tt = (y - 240) / (H - 240);
    const x = rand(-10, W + 10);
    const len = 3 + tt * 17 + rand(0, 7);
    const bend = rand(-1, 1) * (1.5 + tt * 7);
    bg.strokeStyle = `hsla(${rand(88, 112).toFixed(0)}, ${rand(38, 62).toFixed(0)}%, ${(rand(16, 26) + tt * 17).toFixed(0)}%, ${rand(0.35, 0.85).toFixed(2)})`;
    bg.lineWidth = 0.6 + tt * 1.2;
    bg.beginPath();
    bg.moveTo(x, y);
    bg.quadraticCurveTo(x + bend * 0.5, y - len * 0.55, x + bend, y - len);
    bg.stroke();
  }

  // darker clumps for texture
  for (let i = 0; i < 22; i++) {
    const x = rand(0, W), y = rand(300, H), r = rand(20, 70);
    const cg = bg.createRadialGradient(x, y, 0, x, y, r);
    cg.addColorStop(0, `rgba(20,52,14,${rand(0.08, 0.22).toFixed(2)})`);
    cg.addColorStop(1, 'rgba(20,52,14,0)');
    bg.fillStyle = cg;
    bg.beginPath(); bg.arc(x, y, r, 0, 7); bg.fill();
  }

  // background flowers (soft / distant)
  bg.save();
  try { bg.filter = 'blur(0.9px)'; } catch (e) {}
  for (const f of backFlowers) drawFlower(bg, f, null);
  bg.restore();

  /* ---------------- pollen sprite ---------------- */
  const dot = document.createElement('canvas');
  dot.width = dot.height = 32;
  {
    const dg = dot.getContext('2d');
    const dgr = dg.createRadialGradient(16, 16, 0, 16, 16, 16);
    dgr.addColorStop(0, 'rgba(255,255,238,1)');
    dgr.addColorStop(0.35, 'rgba(255,250,200,0.62)');
    dgr.addColorStop(1, 'rgba(255,245,180,0)');
    dg.fillStyle = dgr;
    dg.fillRect(0, 0, 32, 32);
  }

  const pollen = [];
  for (let i = 0; i < 48; i++) {
    pollen.push({
      x: rand(0, W), y: rand(40, H),
      r: rand(0.9, 3.0),
      ph: rand(0, Math.PI * 2),
      sp: rand(0.4, 1.3),
      drift: rand(-10, 10),
      rise: rand(2, 11),
      a: rand(0.25, 0.85)
    });
  }

  /* ---------------- butterflies ---------------- */
  const BFLY_COLORS = [
    { c1: '#ffd27a', c2: '#ff9b2f', c3: '#3a1a08' },
    { c1: '#a8e6ff', c2: '#2f7fe0', c3: '#0a1a3a' },
    { c1: '#fff2a8', c2: '#f2c62a', c3: '#3a2606' },
    { c1: '#ffd6e8', c2: '#f06aa0', c3: '#4a1030' },
    { c1: '#f6faff', c2: '#c8d2e0', c3: '#5a6470' },
    { c1: '#e0c8ff', c2: '#9b6ae0', c3: '#2a1040' }
  ];

  const flyDefs = [
    [150, 240, 70, 38, 0.62, 22, 0],
    [330, 285, 82, 44, 0.52, 19, 1],
    [235, 170, 95, 30, 0.80, 16, 2],
    [420, 225, 55, 36, 0.68, 20, 3],
    [85,  330, 48, 26, 0.90, 17, 4],
    [468, 345, 44, 32, 0.74, 16, 5]
  ];

  const flies = flyDefs.map(d => ({
    cx: d[0], cy: d[1], rx: d[2], ry: d[3], sp: d[4], size: d[5],
    col: BFLY_COLORS[d[6]],
    p1: rand(0, 6.283), p2: rand(0, 6.283), p3: rand(0, 6.283), p4: rand(0, 6.283),
    flapSp: rand(11, 16), ph: rand(0, 6.283), ang: null
  }));

  function flyPos(f, t) {
    return {
      x: f.cx + Math.sin(t * f.sp + f.p1) * f.rx + Math.sin(t * f.sp * 2.6 + f.p2) * f.rx * 0.25,
      y: f.cy + Math.sin(t * f.sp * 1.55 + f.p3) * f.ry + Math.cos(t * f.sp * 0.85 + f.p4) * f.ry * 0.4
    };
  }

  function drawButterfly(g, x, y, S, ang, flap, c) {
    g.save();
    g.translate(x, y);
    g.rotate(ang);

    const k = 0.20 + 0.80 * Math.abs(Math.cos(flap));

    // soft halo (motion / light bloom)
    g.save();
    g.globalAlpha = 0.22;
    const gg = g.createRadialGradient(0, 0, 0, 0, 0, S * 0.95);
    gg.addColorStop(0, c.c2);
    gg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gg;
    g.beginPath(); g.arc(0, 0, S * 0.95, 0, 7); g.fill();
    g.restore();

    for (const side of [1, -1]) {
      g.save();
      g.scale(1, side * k);

      const wg = g.createRadialGradient(0, 0, S * 0.05, 0, 0, S * 0.9);
      wg.addColorStop(0, c.c1);
      wg.addColorStop(0.55, c.c2);
      wg.addColorStop(1, c.c3);
      g.fillStyle = wg;
      g.strokeStyle = c.c3;
      g.lineWidth = S * 0.028;

      // forewing
      g.beginPath();
      g.ellipse(S * 0.24, -S * 0.38, S * 0.46, S * 0.23, -0.88, 0, Math.PI * 2);
      g.fill(); g.stroke();

      // hindwing
      g.beginPath();
      g.ellipse(-S * 0.10, -S * 0.34, S * 0.33, S * 0.20, -1.93, 0, Math.PI * 2);
      g.fill(); g.stroke();

      // spots
      g.fillStyle = 'rgba(255,255,255,0.62)';
      g.beginPath(); g.ellipse(S *