async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.style.cssText = 'width:512px;height:512px;display:block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  /* ------------------------------------------------------------------ */
  /* helpers                                                             */
  /* ------------------------------------------------------------------ */
  const mulberry32 = (a) => () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const RAMP = [
    { p: 0.00, c: [24, 11, 42] },
    { p: 0.26, c: [62, 29, 106] },
    { p: 0.50, c: [104, 56, 166] },
    { p: 0.72, c: [148, 96, 210] },
    { p: 0.88, c: [188, 148, 238] },
    { p: 1.00, c: [228, 204, 254] }
  ];
  function rampColor(t, a) {
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    for (let i = 1; i < RAMP.length; i++) {
      if (t <= RAMP[i].p) {
        const A = RAMP[i - 1], B = RAMP[i];
        const f = (t - A.p) / (B.p - A.p);
        return 'rgba(' + Math.round(A.c[0] + (B.c[0] - A.c[0]) * f) + ',' +
                       Math.round(A.c[1] + (B.c[1] - A.c[1]) * f) + ',' +
                       Math.round(A.c[2] + (B.c[2] - A.c[2]) * f) + ',' + a + ')';
      }
    }
    return 'rgba(228,204,254,' + a + ')';
  }

  function softShadow(x, y, rx, ry, a) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, 'rgba(0,0,0,' + a + ')');
    g.addColorStop(0.55, 'rgba(0,0,0,' + (a * 0.5) + ')');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function rrect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  /* ------------------------------------------------------------------ */
  /* background                                                          */
  /* ------------------------------------------------------------------ */
  const wallG = ctx.createLinearGradient(0, 0, 0, H);
  wallG.addColorStop(0.00, '#160c24');
  wallG.addColorStop(0.40, '#26143c');
  wallG.addColorStop(0.72, '#180b26');
  wallG.addColorStop(1.00, '#06030b');
  ctx.fillStyle = wallG;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  let g0 = ctx.createRadialGradient(256, 120, 10, 256, 190, 340);
  g0.addColorStop(0, 'rgba(155,100,220,0.40)');
  g0.addColorStop(0.45, 'rgba(92,52,152,0.16)');
  g0.addColorStop(1, 'rgba(20,0,40,0)');
  ctx.fillStyle = g0;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  const floorY = 396;
  const floorG = ctx.createLinearGradient(0, floorY - 40, 0, H);
  floorG.addColorStop(0.00, 'rgba(52,28,80,0)');
  floorG.addColorStop(0.22, 'rgba(44,22,70,0.85)');
  floorG.addColorStop(0.62, 'rgba(22,10,36,0.98)');
  floorG.addColorStop(1.00, 'rgba(5,2,9,1)');
  ctx.fillStyle = floorG;
  ctx.fillRect(0, floorY - 40, W, H - floorY + 40);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.translate(256, 434);
  ctx.scale(1, 0.30);
  const pool = ctx.createRadialGradient(0, 0, 5, 0, 0, 250);
  pool.addColorStop(0, 'rgba(125,72,195,0.32)');
  pool.addColorStop(0.6, 'rgba(70,35,120,0.10)');
  pool.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = pool;
  ctx.beginPath(); ctx.arc(0, 0, 250, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  /* ------------------------------------------------------------------ */
  /* lion                                                                */
  /* ------------------------------------------------------------------ */
  function drawLion(px, py, s, flip, seed) {
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(s * flip, s);
    const rnd = mulberry32(seed);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    /* ---- body ---- */
    const bodyG = ctx.createLinearGradient(-88, 55, 96, 250);
    bodyG.addColorStop(0.00, '#8d55ca');
    bodyG.addColorStop(0.32, '#6b36a8');
    bodyG.addColorStop(0.66, '#45216f');
    bodyG.addColorStop(1.00, '#1c0b2e');
    ctx.fillStyle = bodyG;
    ctx.beginPath();
    ctx.ellipse(0, 148, 84, 102, 0, 0, Math.PI * 2);
    ctx.fill();

    /* ---- legs ---- */
    function leg(lx, w) {
      const lg = ctx.createLinearGradient(lx - w, 100, lx + w, 250);
      lg.addColorStop(0, '#8350bd');
      lg.addColorStop(0.55, '#583092');
      lg.addColorStop(1, '#291143');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.moveTo(lx - w, 105);
      ctx.bezierCurveTo(lx - w - 5, 160, lx - w - 7, 210, lx - w - 4, 236);
      ctx.quadraticCurveTo(lx, 252, lx + w + 4, 236);
      ctx.bezierCurveTo(lx + w + 7, 210, lx + w + 5, 160, lx + w, 105);
      ctx.closePath();
      ctx.fill();

      const pg = ctx.createLinearGradient(lx - 26, 230, lx + 26, 252);
      pg.addColorStop(0, '#6e3ba6');
      pg.addColorStop(1, '#31194f');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.ellipse(lx, 239, w + 9, 15, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(24,10,42,0.55)';
      ctx.lineWidth = 1.6;
      for (let k = -1; k <= 1; k++) {
        ctx.beginPath();
        ctx.moveTo(lx + k * 9.5, 234);
        ctx.quadraticCurveTo(lx + k * 9.5, 246, lx + k * 9.5 + 3.5, 251);
        ctx.stroke();
      }
    }
    leg(-42, 17);
    leg(45, 17);

    /* ---- body fur texture ---- */
    for (let i = 0; i < 220; i++) {
      let x, y, ok = false, tries = 0;
      while (!ok && tries++ < 12) {
        x = (rnd() - 0.5) * 158;
        y = 95 + rnd() * 140;
        ok = (x * x) / (79 * 79) + ((y - 148) * (y - 148)) / (97 * 97) < 1;
      }
      if (!ok) continue;
      const dx = x * 0.05 + (rnd() - 0.5) * 3;
      const dy = 6 + rnd() * 11;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + dx * 0.4, y + dy * 0.5, x + dx, y + dy);
      ctx.lineWidth = 0.9 + rnd() * 2.4;
      ctx.strokeStyle = rnd() > 0.48
        ? 'rgba(168,118,226,0.11)'
        : 'rgba(26,10,46,0.15)';
      ctx.stroke();
    }

    /* ---- chest ruff ---- */
    const chest = ctx.createRadialGradient(0, 78, 4, 0, 92, 62);
    chest.addColorStop(0, 'rgba(190,144,238,0.55)');
    chest.addColorStop(0.55, 'rgba(122,72,186,0.30)');
    chest.addColorStop(1, 'rgba(60,28,100,0)');
    ctx.fillStyle = chest;
    ctx.beginPath();
    ctx.ellipse(0, 96, 58, 52, 0, 0, Math.PI * 2);
    ctx.fill();

    /* ---- mane base ---- */
    ctx.beginPath();
    ctx.ellipse(0, 8, 99, 101, 0, 0, Math.PI * 2);
    const mg = ctx.createRadialGradient(-32, -26, 12, 0, 12, 120);
    mg.addColorStop(0.00, '#8b53c9');
    mg.addColorStop(0.42, '#5c2f94');
    mg.addColorStop(0.78, '#341657');
    mg.addColorStop(1.00, '#180929');
    ctx.fillStyle = mg;
    ctx.fill();

    /* ---- mane hair ---- */
    const LX = -0.55, LY = -0.83;
    for (let i = 0; i < 360; i++) {
      const a = rnd() * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      const elong = 1 + 0.30 * Math.abs(ca) + 0.14 * Math.max(0, sa);
      const r0 = 42 + rnd() * 20;
      const r1 = r0 + (22 + rnd() * 38) * elong;
      const x0 = ca * r0 * 1.03, y0 = sa * r0 * 0.98 + 8;
      const x1 = ca * r1 * 1.03, y1 = sa * r1 * 0.98 + 8;
      const bend = (rnd() - 0.5) * 0.55;
      const mx = Math.cos(a + bend) * (r0 + r1) * 0.5 * 1.10;
      const my = Math.sin(a + bend) * (r0 + r1) * 0.5 * 0.98 + 8;

      const lit = ca * LX + sa * LY;
      const t = 0.38 + 0.62 * lit + (rnd() - 0.5) * 0.26;

      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(mx, my, x1, y1);
      ctx.lineWidth = 2.4 + rnd() * 7;
      ctx.strokeStyle = rampColor(t, 0.42 + rnd() * 0.42);
      ctx.stroke();
    }

    /* ---- mane lighting pass ---- */
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 8, 100, 102, 0, 0, Math.PI * 2);
    ctx.clip();
    const maneLight = ctx.createRadialGradient(-42, -48, 8, -8, 4, 155);
    maneLight.addColorStop(0.00, 'rgba(214,176,255,0.24)');
    maneLight.addColorStop(0.45, 'rgba(140,90,200,0.05)');
    maneLight.addColorStop(1.00, 'rgba(8,0,22,0.48)');
    ctx.fillStyle = maneLight;
    ctx.fillRect(-115, -115, 230, 230);
    ctx.restore();

    /* ---- ears ---- */
    function ear(ex) {
      ctx.save();
      ctx.translate(ex, -48);
      ctx.rotate(ex < 0 ? -0.32 : 0.32);
      ctx.beginPath();
      ctx.ellipse(0, 0, 17, 20, 0, 0, Math.PI * 2);
      const eg0 = ctx.createLinearGradient(-14, -18, 14, 18);
      eg0.addColorStop(0, '#5a2b8c');
      eg0.addColorStop(1, '#2b1147');
      ctx.fillStyle = eg0;
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0, 2, 10, 13, 0, 0, Math.PI * 2);
      const eg1 = ctx.createRadialGradient(-2, -3, 2, 0, 2, 14);
      eg1.addColorStop(0, '#b981e0');
      eg1.addColorStop(1, '#5d2d8e');
      ctx.fillStyle = eg1;
      ctx.fill();
      ctx.restore();
    }
    ear(-45);
    ear(45);

    /* ---- face ---- */
    const fg = ctx.createRadialGradient(-17, -18, 5, 2, 8, 66);
    fg.addColorStop(0.00, '#cd97ef');
    fg.addColorStop(0.38, '#a569da');
    fg.addColorStop(0.76, '#7a41b4');
    fg.addColorStop(1.00, '#48206f');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.ellipse(0, 4, 50, 55, 0, 0, Math.PI * 2);
    ctx.fill();

    /* face fur */
    for (let i = 0; i < 90; i++) {
      const a = rnd() * Math.PI * 2;
      const r0 = 22 + rnd() * 18;
      const r1 = r0 + 8 + rnd() * 12;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r0 * 0.92, Math.sin(a) * r0 + 4);
      ctx.lineTo(Math.cos(a) * r1 * 0.92, Math.sin(a) * r1 + 4);
      ctx.lineWidth = 0.8 + rnd() * 1.6;
      ctx.strokeStyle = rnd() > 0.5
        ? 'rgba(226,196,252,0.10)'
        : 'rgba(50,22,80,0.12)';
      ctx.stroke();
    }

    /* ---- muzzle ---- */
    function muzzle(mx) {
      const g2 = ctx.createRadialGradient(mx - 5, 29, 3, mx, 36, 23);
      g2.addColorStop(0.00, '#e6d0f7');
      g2.addColorStop(0.55, '#c4a1e3');
      g2.addColorStop(1.00, '#8d62b6');
      ctx.beginPath();
      ctx.ellipse(mx, 34, 18, 15, 0, 0, Math.PI * 2);
      ctx.fillStyle = g2;
      ctx.fill();
    }
    muzzle(-13);
    muzzle(13);

    const chg = ctx.createRadialGradient(-3, 44, 2, 0, 49, 20);
    chg.addColorStop(0, '#c39fe0');
    chg.addColorStop(1, '#8a5cb5');
    ctx.fillStyle = chg;
    ctx.beginPath();
    ctx.ellipse(0, 48, 16, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    /* ---- nose ---- */
    ctx.beginPath();
    ctx.moveTo(-12, 14);
    ctx.quadraticCurveTo(0, 9, 12, 14);
    ctx.quadraticCurveTo(10, 28, 0, 32);
    ctx.quadraticCurveTo(-10, 28, -12, 14);
    ctx.closePath();
    const ng = ctx.createLinearGradient(0, 9, 0, 32);
    ng.addColorStop(0, '#552a5c');
    ng.addColorStop(1, '#1f0c27');
    ctx.fillStyle = ng;
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-3.5, 17, 4.5, 3, -0.3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(232,206,248,0.35)';
    ctx.fill();

    /* ---- mouth ---- */
    ctx.strokeStyle = 'rgba(38,15,48,0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 32);
    ctx.lineTo(0, 40);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 40);
    ctx.quadraticCurveTo(-9, 47, -17, 41);
    ctx.moveTo(0, 40);
    ctx.quadraticCurveTo(9, 47, 17, 41);
    ctx.stroke();

    /* ---- whisker dots ---- */
    ctx.fillStyle = 'rgba(46,20,64,0.55)';
    for (let i = 0; i < 4; i++) {
      for (const sx of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(sx * (20 + (i % 2) * 5), 30 + i * 4.5, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    /* ---- whiskers ---- */
    ctx.strokeStyle = 'rgba(238,224,255,0.42)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      const y0 = 29 + i * 5.5;
      ctx.beginPath();
      ctx.moveTo(-23, y0);
      ctx.quadraticCurveTo(-50, y0 - 10 + i * 4, -74, y0 - 18 + i * 6);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(23, y0);
      ctx.quadraticCurveTo(50, y0 - 10 + i * 4, 74, y0 - 18 + i * 6);
      ctx.stroke();
    }

    /* ---- eyes ---- */
    function eye(ex) {
      ctx.save();
      ctx.translate(ex, -9);

      ctx.beginPath();
      ctx.ellipse(0, 0, 15.5, 11.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(38,15,62,0.55)';
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(0, 0, 11.2, 8.8, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#130a1b';
      ctx.fill();

      const ig = ctx.createRadialGradient(-2.5, -2.5, 1, 0, 0, 8.5);
      ig.addColorStop(0.00, '#fff2bb');
      ig.addColorStop(0.42, '#f0b93c');
      ig.addColorStop(0.80, '#c07f18');
      ig.addColorStop(1.00, '#7d4a0c');
      ctx.beginPath();
      ctx.arc(0, 0, 7.6, 0, Math.PI * 2);
      ctx.fillStyle = ig;
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(0, 0, 3.4, 5.4, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#0d0508';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(-3, -3.2, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(2.6, 2.4, 1.1, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(0, 0, 11.6, 9.2, 0, Math.PI * 1.02, Math.PI * 1.98);
      ctx.strokeStyle = 'rgba(22,7,36,0.92)';
      ctx.lineWidth = 2.6;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 0, 11.6, 9.2, 0, Math.PI * 0.06, Math.PI * 0.94);
      ctx.strokeStyle = 'rgba(60,28,92,0.55)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.restore();
    }
    eye(-19.5);
    eye(19.5);

    /* brows */
    ctx.strokeStyle = 'rgba(48,20,74,0.55)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-30, -22);
    ctx.quadraticCurveTo(-20, -28, -9, -23);
    ctx.moveTo(30, -22);
    ctx.quadraticCurveTo(20, -28, 9, -23);
    ctx.stroke();

    ctx.restore();
  }

  /* ------------------------------------------------------------------ */
  /* guitar                                                              */
  /* ------------------------------------------------------------------ */
  function guitarBodyPath() {
    ctx.beginPath();
    ctx.moveTo(0, -95);
    ctx.bezierCurveTo(30, -95, 42, -78, 42, -55);
    ctx.bezierCurveTo(42, -35, 33, -20, 33, 0);
    ctx.bezierCurveTo(33, 15, 58, 25, 58, 50);
    ctx.bezierCurveTo(58, 85, 30, 108, 0, 108);
    ctx.bezierCurveTo(-30, 108, -58, 85, -58, 50);
    ctx.bezierCurveTo(-58, 25, -33, 15, -33, 0);
    ctx.bezierCurveTo(-33, -20, -42, -35, -42, -55);
    ctx.bezierCurveTo(-42, -78, -30, -95, 0, -95);
    ctx.closePath();
  }

  function drawGuitar(px, py, s, rot, pal) {
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rot);
    ctx.scale(s, s);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    /* ---- body ---- */
    const bodyGrad = ctx.createLinearGradient(-60, -70, 62, 92);
    bodyGrad.addColorStop(0.00, pal.light);
    bodyGrad.addColorStop(0.38, pal.base);
    bodyGrad.addColorStop(0.76, pal.mid);
    bodyGrad.addColorStop(1.00, pal.dark);
    guitarBodyPath();
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    /* ---- grain + sheen ---- */
    ctx.save();
    guitarBodyPath();
    ctx.clip();

    for (let i = 0; i < 28; i++) {
      const x = -58 + i * 4.3;
      ctx.beginPath();
      ctx.moveTo(x, -100);
      ctx.bezierCurveTo(x + 4, -40, x - 4, 30, x + 2, 116);
      ctx.strokeStyle = 'rgba(52,22,6,' + (0.05 + (i % 3) * 0.028) + ')';
      ctx.lineWidth = 1 + (i % 2) * 0.9;
      ctx.stroke();
    }

    const sheen = ctx.createRadialGradient(-24, -34, 4, -8, 12, 92);
    sheen.addColorStop(0.00, 'rgba(255,240,208,0.30)');
    sheen.addColorStop(0.45, 'rgba(255,220,170,0.10)');
    sheen.addColorStop(1.00, 'rgba(255,200,150,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(-72, -112, 144, 232);

    const shade = ctx.createLinearGradient(0, 10, 0, 116);
    shade.addColorStop(0, 'rgba(0,0,0,0)');
    shade.addColorStop(1, 'rgba(0,0,0,0.45)');
    ctx.fillStyle = shade;
    ctx.fillRect(-72, -112, 144, 232);

    ctx.restore();

    /* ---- rim ---- */
    const edge = ctx.createLinearGradient(-58, 0, 58, 0);
    edge.addColorStop(0.00, 'rgba(255,238,208,0.55)');
    edge.addColorStop(0.48, 'rgba(255,225,190,0.16)');
    edge.addColorStop(1.00, 'rgba(0,0,0,0.45)');
    guitarBodyPath();
    ctx.strokeStyle = edge;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    /* ---- pickguard ---- */
    ctx.beginPath();
    ctx.moveTo(8, -2);
    ctx.bezierCurveTo(33, 5, 47, 28, 41, 52);
    ctx.bezierCurveTo(37, 66, 23, 66, 15, 56);
    ctx.bezierCurveTo(7, 44, 4, 18, 8, -2);
    ctx.closePath();
    ctx.fillStyle = 'rgba(28,13,8,0.45)';
    ctx.fill();

    /* ---- rosette + soundhole ---- */
    ctx.beginPath(); ctx.arc(0, 14, 20.5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,228,186,0.28)'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 14, 18.0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,228,186,0.18)'; ctx.lineWidth = 1.2; ctx.stroke();

    const holeG = ctx.createRadialGradient(-4, 9, 2, 0, 14, 16.5);
    holeG.addColorStop(0.00, '#3d2618');
    holeG.addColorStop(0.45, '#150b06');
    holeG.addColorStop(1.00, '#040203');
    ctx.beginPath(); ctx.arc(0, 14, 16, 0, Math.PI * 2);
    ctx.fillStyle = holeG; ctx.fill();

    /* ---- bridge ---- */
    rrect(-17, 56, 34, 12, 3);
    const brG = ctx.createLinearGradient(0, 56, 0, 68);
    brG.addColorStop(0, '#3a1d10');
    brG.addColorStop(1, '#150803');
    ctx.fillStyle = brG;
    ctx.fill();

    ctx.fillStyle = 'rgba(245,235,220,0.85)';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.arc(-13.5 + i * 5.4, 63, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }

    /* ---- neck ---- */
    ctx.beginPath();
    ctx.moveTo(-9, -185);
    ctx.lineTo(-12, -68);
    ctx.lineTo(12, -68);
    ctx.lineTo(9, -185);
    ctx.closePath();
    const neckG = ctx.createLinearGradient(-12, 0, 12, 0);
    neckG.addColorStop(0.00, '#4a3122');
    neckG.addColorStop(0.45, '#2e1c12');
    neckG.addColorStop(1.00, '#150c07');
    ctx.fillStyle = neckG;
    ctx.fill();

    /* frets */
    ctx.strokeStyle = 'rgba(214,214,226,0.55)';
    ctx.lineWidth = 1.4;
    for (let y = -178; y <= -74; y += 9.6) {
      const hw = 9 + (12 - 9) * ((y + 185) / 117);
      ctx.beginPath();
      ctx.moveTo(-hw, y);
      ctx.lineTo(hw, y);
      ctx.stroke();
    }
    /* neck edge light */
    ctx.beginPath();
    ctx.moveTo(-9, -185);
    ctx.lineTo(-12, -68);
    ctx.strokeStyle = 'rgba(255,232,200,0.22)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    /* ---- headstock ---- */
    ctx.beginPath();
    ctx.moveTo(-9, -185);
    ctx.lineTo(-14.5, -228);
    ctx.lineTo(14.5, -228);
    ctx.lineTo(9, -185);
    ctx.closePath();
    const hsG = ctx.createLinearGradient(-14, -228, 14, -185);
    hsG.addColorStop(0, '#3a2418');
    hsG.addColorStop(1, '#160c07');
    ctx.fillStyle = hsG;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,232,200,0.20)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    /* tuners */
    for (let i = 0; i < 3; i++) {
      const y = -196 - i * 12;
      for (const sx of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(sx * 18, y, 3.4, 0, Math.PI * 2);
        ctx.fillStyle = '#c9c3b8';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(sx * 18 - 0.8, y - 0.8, 1.6, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.fill();
      }
    }

    /* ---- nut ---- */
    rrect(-9.5, -188, 19, 3.6, 1);
    ctx.fillStyle = '#e8e0cf';
    ctx.fill();

    /* ---- strings ---- */
    for (let i = 0; i < 6; i++) {
      const t = i / 5;
      const xb = -13.5 + 27 * t;
      const xn = -7.6 + 15.2 * t;
      ctx.beginPath();
      ctx.moveTo(xb, 62);
      ctx.lineTo(xn, -185);
      ctx.strokeStyle = 'rgba(5,5,8,0.35)';
      ctx.lineWidth = 1.5 - i * 0.1;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(xb - 0.6, 62);
      ctx.lineTo(xn - 0.6, -185);
      ctx.strokeStyle = 'rgba(232,228,238,' + (0.30 + i * 0.055) + ')';
      ctx.lineWidth = 1.1 - i * 0.08;
      ctx.stroke();
    }

    ctx.restore();
  }

  /* ------------------------------------------------------------------ */
  /* compose                                                             */
  /* ------------------------------------------------------------------ */
  const LION_S = 0.70;
  const LION_Y = 215;

  softShadow(122, 392, 98, 20, 0.55);
  softShadow(390, 392, 98, 20, 0.55);

  drawLion(120, LION_Y, LION_S, 1, 101);
  drawLion(392, LION_Y, LION_S, -1, 202);

  const amber = { light: '#e9b46b', base: '#b87834', mid: '#8a4f1c', dark: '#41210a' };
  const rose = { light: '#d07a56', base: '#8f3c2b', mid: '#5f2317', dark: '#2b0d07' };

  softShadow(224, 458, 58, 15, 0.6);
  softShadow(290, 458, 58, 15, 0.6);

  drawGuitar(216, 400, 0.52, -0.24, amber);
  drawGuitar(298, 400, 0.52, 0.24, rose);

  /* ------------------------------------------------------------------ */
  /* final lighting & grain                                              */
  /* ------------------------------------------------------------------ */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const glow = ctx.createRadialGradient(96, 62, 20, 150, 160, 400);
  glow.addColorStop(0.00, 'rgba(132,86,210,0.20)');
  glow.addColorStop(0.50, 'rgba(72,40,124,0.07)');
  glow.addColorStop(1.00, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  const vig = ctx.createRadialGradient(256, 248, 150, 256, 256, 372);
  vig.addColorStop(0.00, 'rgba(0,0,0,0)');
  vig.addColorStop(0.72, 'rgba(0,0,0,0.30)');
  vig.addColorStop(1.00, 'rgba(0,0,0,0.78)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  /* film grain */
  const nc = document.createElement('canvas');
  nc.width = 256; nc.height = 256;
  const nctx = nc.getContext('2d');
  const id = nctx.createImageData(256, 256);
  const nrnd = mulberry32(777);
  for (let i = 0; i < id.data.length; i += 4) {
    const v = 128 + (nrnd() - 0.5) * 96;
    id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
    id.data[i + 3] = 255;
  }
  nctx.putImageData(id, 0, 0);
  ctx.save();
  ctx.globalAlpha = 0.06;
  ctx.globalCompositeOperation = 'overlay';
  ctx.drawImage(nc, 0, 0, W, H);
  ctx.restore();
}