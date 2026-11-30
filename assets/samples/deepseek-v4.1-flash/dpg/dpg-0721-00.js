async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.style.cssText = 'width:100%;height:100%;display:block;';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ---- deterministic pseudo random -------------------------------------
  let _s = 987654321;
  const rnd = () => {
    _s = (_s * 1664525 + 1013904223) >>> 0;
    return _s / 4294967296;
  };

  // =====================================================================
  //  WATER
  // =====================================================================
  const base = ctx.createLinearGradient(0, 0, 0, H);
  base.addColorStop(0.00, '#dcf0fb');
  base.addColorStop(0.08, '#b3ddf2');
  base.addColorStop(0.26, '#66bbe4');
  base.addColorStop(0.50, '#3795cc');
  base.addColorStop(0.74, '#2178ae');
  base.addColorStop(1.00, '#14598b');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);

  // reflected sky (bright, glassy patch)
  const sky = ctx.createRadialGradient(215, 5, 15, 215, 5, 380);
  sky.addColorStop(0.00, 'rgba(255,255,255,0.62)');
  sky.addColorStop(0.32, 'rgba(226,246,255,0.30)');
  sky.addColorStop(1.00, 'rgba(255,255,255,0)');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const sky2 = ctx.createRadialGradient(442, 132, 8, 442, 132, 250);
  sky2.addColorStop(0, 'rgba(255,255,255,0.24)');
  sky2.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sky2;
  ctx.fillRect(0, 0, W, H);

  // caustic ripples / light bands
  ctx.lineCap = 'round';
  for (let i = 0; i < 180; i++) {
    const y = Math.pow(rnd(), 0.85) * H;
    const amp = 0.8 + rnd() * 4.5;
    const wl = 55 + rnd() * 195;
    const ph = rnd() * Math.PI * 2;
    const light = rnd() > 0.42;
    const a = (light ? 0.032 : 0.028) * (0.4 + rnd());
    ctx.strokeStyle = light
      ? `rgba(255,255,255,${a.toFixed(3)})`
      : `rgba(8,58,96,${a.toFixed(3)})`;
    ctx.lineWidth = 0.7 + rnd() * 2.4;
    ctx.beginPath();
    for (let x = -12; x <= W + 12; x += 6) {
      const yy = y + Math.sin((x / wl) * Math.PI * 2 + ph) * amp;
      if (x === -12) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  // sparkles on the surface
  for (let i = 0; i < 150; i++) {
    const x = rnd() * W;
    const y = Math.pow(rnd(), 0.8) * H;
    const r = 0.5 + rnd() * 1.9;
    ctx.fillStyle = `rgba(255,255,255,${(0.09 + rnd() * 0.34).toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r * (1 + rnd()), r * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // =====================================================================
  //  SCENE LAYOUT
  // =====================================================================
  const lilies = [
    { x: 356, y: 208, R: 48, rot: 2.10 },
    { x: 150, y: 350, R: 64, rot: 0.45 },
    { x: 300, y: 442, R: 40, rot: 3.60 }
  ].sort((a, b) => a.y - b.y);

  const pads = [
    { x: 88,  y: 268, r: 48, rot: 1.9, squash: 0.55 },
    { x: 196, y: 300, r: 34, rot: 4.4, squash: 0.52 },
    { x: 348, y: 148, r: 40, rot: 0.8, squash: 0.50 },
    { x: 424, y: 268, r: 34, rot: 2.7, squash: 0.50 },
    { x: 118, y: 452, r: 52, rot: 3.3, squash: 0.58 },
    { x: 228, y: 500, r: 44, rot: 5.6, squash: 0.60 },
    { x: 392, y: 400, r: 36, rot: 0.3, squash: 0.52 },
    { x: 162, y: 388, r: 58, rot: 2.4, squash: 0.58 },
    { x: 372, y: 236, r: 46, rot: 5.0, squash: 0.55 },
    { x: 288, y: 470, r: 38, rot: 1.1, squash: 0.56 }
  ].sort((a, b) => a.y - b.y);

  // =====================================================================
  //  LILY PADS
  // =====================================================================
  function drawPad(p) {
    ctx.save();
    ctx.translate(p.x, p.y);

    // soft shadow / reflection in the water
    ctx.save();
    ctx.scale(1, p.squash * 1.08);
    ctx.beginPath();
    ctx.arc(0, p.r * 0.14, p.r * 1.02, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(6,48,78,0.26)';
    try { ctx.filter = 'blur(4px)'; } catch (e) {}
    ctx.fill();
    ctx.filter = 'none';
    ctx.restore();

    ctx.rotate(p.rot);
    ctx.scale(1, p.squash);

    const notch = 0.17;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, p.r, notch, Math.PI * 2 - notch);
    ctx.closePath();

    const g = ctx.createRadialGradient(0, -p.r * 0.18, p.r * 0.05, 0, 0, p.r);
    g.addColorStop(0.00, '#3f8d43');
    g.addColorStop(0.45, '#337f40');
    g.addColorStop(0.85, '#4d9c4b');
    g.addColorStop(1.00, '#6fb85e');
    ctx.fillStyle = g;
    ctx.fill();

    ctx.strokeStyle = 'rgba(186,230,166,0.50)';
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // veins
    ctx.save();
    ctx.clip();
    for (let i = 0; i <= 15; i++) {
      const a = notch + (i / 15) * (Math.PI * 2 - notch * 2);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * p.r, Math.sin(a) * p.r);
      ctx.strokeStyle = 'rgba(152,216,142,0.22)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    // subtle sheen
    const sh = ctx.createRadialGradient(-p.r * 0.35, -p.r * 0.45, 2, -p.r * 0.2, -p.r * 0.2, p.r * 1.1);
    sh.addColorStop(0, 'rgba(230,255,220,0.16)');
    sh.addColorStop(1, 'rgba(230,255,220,0)');
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.arc(0, 0, p.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  // =====================================================================
  //  RIPPLES
  // =====================================================================
  function drawRipples(L) {
    for (let i = 0; i < 5; i++) {
      const rr = L.R * (1.15 + i * 0.38);
      const a = 0.26 * (1 - i / 5.6);
      ctx.save();
      ctx.translate(L.x, L.y + L.R * 0.06);
      ctx.scale(1, 0.40);

      ctx.beginPath();
      ctx.arc(0, 0, rr, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(242,252,255,${a.toFixed(3)})`;
      ctx.lineWidth = 2.5 - i * 0.34;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, rr + 2.4, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(10,60,100,${(a * 0.55).toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.restore();
    }
  }

  // =====================================================================
  //  FLOWER BODY  (petals + stamens + centre)
  // =====================================================================
  function drawFlowerBody(R, rot) {
    // local deterministic rng so the reflection matches exactly
    let s = 12345 + Math.round(R * 100) + Math.round(rot * 1000);
    const rr = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };

    const rings = [
      { n: 11, len: 1.00, wid: 0.30, phase: 0.00, tip: 'rgba(220,235,246,1)' },
      { n: 10, len: 0.80, wid: 0.28, phase: 0.30, tip: 'rgba(237,247,252,1)' },
      { n: 8,  len: 0.60, wid: 0.26, phase: 0.62, tip: 'rgba(250,253,255,1)' },
      { n: 7,  len: 0.42, wid: 0.24, phase: 0.95, tip: 'rgba(255,255,255,1)' },
      { n: 5,  len: 0.28, wid: 0.22, phase: 1.30, tip: 'rgba(255,255,255,1)' }
    ];

    for (const ring of rings) {
      for (let i = 0; i < ring.n; i++) {
        const ang = rot + ring.phase + (i / ring.n) * Math.PI * 2 + (rr() - 0.5) * 0.10;
        const len = R * ring.len * (0.93 + rr() * 0.14);
        const wid = R * ring.wid * (0.90 + rr() * 0.20);

        ctx.save();
        ctx.rotate(ang);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-wid, -len * 0.26, -wid * 0.92, -len * 0.80, 0, -len);
        ctx.bezierCurveTo(wid * 0.92, -len * 0.80, wid, -len * 0.26, 0, 0);
        ctx.closePath();

        const pg = ctx.createLinearGradient(0, 0, 0, -len);
        pg.addColorStop(0.00, 'rgba(186,206,220,1)');
        pg.addColorStop(0.22, 'rgba(235,244,250,1)');
        pg.addColorStop(0.55, 'rgba(255,255,255,1)');
        pg.addColorStop(1.00, ring.tip);
        ctx.fillStyle = pg;
        ctx.fill();

        ctx.strokeStyle = 'rgba(146,178,199,0.28)';
        ctx.lineWidth = 0.6;
        ctx.stroke();

        ctx.restore();
      }
    }

    // stamens
    for (let i = 0; i < 24; i++) {
      const a = rot + (i / 24) * Math.PI * 2 + (rr() - 0.5) * 0.12;
      const r1 = R * (0.20 + rr() * 0.13);
      ctx.save();
      ctx.rotate(a);
      ctx.strokeStyle = 'rgba(246,180,36,0.85)';
      ctx.lineWidth = Math.max(0.9, R * 0.020);
      ctx.beginPath();
      ctx.moveTo(0, -R * 0.10);
      ctx.lineTo(0, -r1);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,228,106,0.95)';
      ctx.beginPath();
      ctx.arc(0, -r1, Math.max(1, R * 0.024), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // golden centre
    const cg = ctx.createRadialGradient(-R * 0.03, -R * 0.03, R * 0.01, 0, 0, R * 0.15);
    cg.addColorStop(0.00, '#fff4b4');
    cg.addColorStop(0.60, '#ffd949');
    cg.addColorStop(1.00, '#e9a117');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.135, 0, Math.PI * 2);
    ctx.fill();
  }

  // =====================================================================
  //  FLOWER + REFLECTION
  // =====================================================================
  function drawFlower(L) {
    ctx.save();
    ctx.translate(L.x, L.y);

    // contact shadow on the water
    ctx.save();
    ctx.scale(1, 0.62);
    const sh = ctx.createRadialGradient(0, 0, L.R * 0.5, 0, 0, L.R * 1.75);
    sh.addColorStop(0.00, 'rgba(6,44,74,0.42)');
    sh.addColorStop(0.55, 'rgba(6,44,74,0.18)');
    sh.addColorStop(1.00, 'rgba(6,44,74,0)');
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.arc(0, 0, L.R * 1.75, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    drawFlowerBody(L.R, L.rot);
    ctx.restore();
  }

  function drawFlowerReflection(L) {
    ctx.save();
    ctx.globalAlpha = 0.26;
    try { ctx.filter = 'blur(2.5px)'; } catch (e) {}
    ctx.translate(L.x, L.y + L.R * 0.95);
    ctx.scale(1, -0.62);
    drawFlowerBody(L.R, L.rot);
    ctx.filter = 'none';
    ctx.restore();
  }

  // =====================================================================
  //  PAINT ORDER
  // =====================================================================
  pads.forEach(drawPad);
  lilies.forEach(drawRipples);
  lilies.forEach(drawFlowerReflection);
  lilies.forEach(drawFlower);

  // ---- final atmosphere -------------------------------------------------
  const haze = ctx.createLinearGradient(0, 0, 0, H * 0.45);
  haze.addColorStop(0, 'rgba(200,236,255,0.22)');
  haze.addColorStop(1, 'rgba(200,236,255,0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, W, H);

  const vg = ctx.createRadialGradient(W * 0.5, H * 0.45, H * 0.30, W * 0.5, H * 0.5, H * 0.82);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(3,26,46,0.30)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
}