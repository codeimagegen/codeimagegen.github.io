async function render(stage) {
  const W = 512, H = 512;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  cv.style.cssText = 'display:block;width:512px;height:512px';
  stage.appendChild(cv);
  const ctx = cv.getContext('2d');

  const CX = 256, TOP = 268, BASE = 452, HW = 40;
  const FB = 258, FT = 200;

  /* ================= background ================= */
  let grd = ctx.createLinearGradient(0, 0, 0, 392);
  grd.addColorStop(0.00, '#0a0807');
  grd.addColorStop(0.45, '#171210');
  grd.addColorStop(1.00, '#2b2018');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, W, 392);

  grd = ctx.createLinearGradient(0, 378, 0, H);
  grd.addColorStop(0.00, '#3b2b1e');
  grd.addColorStop(0.18, '#241a12');
  grd.addColorStop(1.00, '#080605');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 378, W, H - 378);

  grd = ctx.createLinearGradient(0, 350, 0, 412);
  grd.addColorStop(0.00, 'rgba(43,32,24,0)');
  grd.addColorStop(0.55, 'rgba(50,37,27,0.85)');
  grd.addColorStop(1.00, 'rgba(43,32,24,0)');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 350, W, 62);

  /* ================= glass trumpet (behind) ================= */
  const makeTrumpet = () => {
    const c = document.createElement('canvas');
    c.width = 400; c.height = 160;
    const g = c.getContext('2d');
    const cy = 80;

    const cyl = (y0, y1, a) => {
      const gr = g.createLinearGradient(0, y0, 0, y1);
      gr.addColorStop(0.00, `rgba(165,200,220,${0.50 * a})`);
      gr.addColorStop(0.07, `rgba(242,253,255,${0.92 * a})`);
      gr.addColorStop(0.22, `rgba(108,148,172,${0.16 * a})`);
      gr.addColorStop(0.40, `rgba(205,232,245,${0.28 * a})`);
      gr.addColorStop(0.56, `rgba(255,255,255,${0.44 * a})`);
      gr.addColorStop(0.74, `rgba(140,180,205,${0.18 * a})`);
      gr.addColorStop(0.89, `rgba(236,250,255,${0.55 * a})`);
      gr.addColorStop(1.00, `rgba(118,158,183,${0.32 * a})`);
      return gr;
    };

    /* main tube */
    const tube = new Path2D();
    tube.moveTo(90, cy - 12);
    tube.lineTo(332, cy - 8);
    tube.lineTo(332, cy + 8);
    tube.lineTo(90, cy + 12);
    tube.closePath();
    g.fillStyle = cyl(cy - 12, cy + 12, 1);
    g.fill(tube);
    g.strokeStyle = 'rgba(222,245,255,0.42)';
    g.lineWidth = 1;
    g.stroke(tube);

    /* bell flare */
    const bell = new Path2D();
    bell.moveTo(14, cy - 48);
    bell.bezierCurveTo(40, cy - 46, 72, cy - 30, 98, cy - 12);
    bell.lineTo(98, cy + 12);
    bell.bezierCurveTo(72, cy + 30, 40, cy + 46, 14, cy + 48);
    bell.closePath();
    g.fillStyle = cyl(cy - 48, cy + 48, 1);
    g.fill(bell);

    /* bell interior refraction */
    g.save();
    g.clip(bell);
    g.globalCompositeOperation = 'lighter';
    g.strokeStyle = 'rgba(255,255,255,0.45)';
    g.lineWidth = 7;
    g.beginPath();
    g.moveTo(22, cy - 40);
    g.bezierCurveTo(36, cy - 36, 48, cy - 26, 56, cy - 14);
    g.stroke();
    g.globalCompositeOperation = 'source-over';
    const dg = g.createRadialGradient(98, cy, 3, 98, cy, 86);
    dg.addColorStop(0, 'rgba(8,18,28,0.40)');
    dg.addColorStop(1, 'rgba(8,18,28,0)');
    g.fillStyle = dg;
    g.fillRect(0, 0, 210, 160);
    g.restore();

    /* bell rim */
    g.beginPath();
    g.ellipse(14, cy, 6.5, 48, 0, 0, Math.PI * 2);
    g.fillStyle = 'rgba(220,240,255,0.26)';
    g.fill();
    g.strokeStyle = 'rgba(242,253,255,0.85)';
    g.lineWidth = 1.6;
    g.stroke();
    g.beginPath();
    g.ellipse(14, cy, 3.8, 40, 0, 0, Math.PI * 2);
    g.strokeStyle = 'rgba(255,255,255,0.45)';
    g.lineWidth = 1;
    g.stroke();

    /* valve casings */
    [168, 198, 228].forEach((x) => {
      const w = 16, top = cy - 38, bot = cy + 6, r = 6;
      const p = new Path2D();
      p.moveTo(x - w / 2, bot);
      p.lineTo(x - w / 2, top + r);
      p.quadraticCurveTo(x - w / 2, top, x - w / 2 + r, top);
      p.lineTo(x + w / 2 - r, top);
      p.quadraticCurveTo(x + w / 2, top, x + w / 2, top + r);
      p.lineTo(x + w / 2, bot);
      p.closePath();
      const gg = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
      gg.addColorStop(0.00, 'rgba(150,190,210,0.45)');
      gg.addColorStop(0.15, 'rgba(245,253,255,0.88)');
      gg.addColorStop(0.45, 'rgba(118,158,183,0.20)');
      gg.addColorStop(0.72, 'rgba(232,249,255,0.52)');
      gg.addColorStop(1.00, 'rgba(118,158,183,0.40)');
      g.fillStyle = gg;
      g.fill(p);
      g.strokeStyle = 'rgba(232,249,255,0.50)';
      g.lineWidth = 1;
      g.stroke(p);

      g.strokeStyle = 'rgba(220,242,255,0.70)';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(x, top);
      g.lineTo(x, top - 8);
      g.stroke();
      g.beginPath();
      g.ellipse(x, top - 9, 7, 3.5, 0, 0, Math.PI * 2);
      g.fillStyle = 'rgba(236,251,255,0.55)';
      g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.80)';
      g.lineWidth = 1;
      g.stroke();
    });

    /* mouthpiece */
    const mp = new Path2D();
    mp.moveTo(332, cy - 8);
    mp.lineTo(370, cy - 11);
    mp.lineTo(370, cy + 11);
    mp.lineTo(332, cy + 8);
    mp.closePath();
    g.fillStyle = cyl(cy - 11, cy + 11, 0.9);
    g.fill(mp);
    g.strokeStyle = 'rgba(225,245,255,0.45)';
    g.lineWidth = 1;
    g.stroke(mp);
    g.beginPath();
    g.ellipse(370, cy, 3.5, 11, 0, 0, Math.PI * 2);
    g.fillStyle = 'rgba(230,248,255,0.28)';
    g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.82)';
    g.lineWidth = 1.4;
    g.stroke();

    /* specular streaks */
    g.globalCompositeOperation = 'lighter';
    g.strokeStyle = 'rgba(255,255,255,0.32)';
    g.lineWidth = 2.6;
    g.beginPath();
    g.moveTo(98, cy - 8.5);
    g.lineTo(332, cy - 5);
    g.stroke();
    g.strokeStyle = 'rgba(180,220,240,0.16)';
    g.lineWidth = 1.2;
    g.beginPath();
    g.moveTo(98, cy + 9.5);
    g.lineTo(332, cy + 6);
    g.stroke();

    const warm = g.createLinearGradient(150, cy + 14, 340, cy + 2);
    warm.addColorStop(0.00, 'rgba(255,150,60,0)');
    warm.addColorStop(0.55, 'rgba(255,150,60,0.13)');
    warm.addColorStop(1.00, 'rgba(255,150,60,0)');
    g.strokeStyle = warm;
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(100, cy + 8);
    g.lineTo(334, cy + 5);
    g.stroke();
    g.globalCompositeOperation = 'source-over';

    return c;
  };

  ctx.save();
  ctx.translate(50, 95);
  ctx.rotate(0.32);
  ctx.drawImage(makeTrumpet(), 0, 0);
  ctx.restore();

  /* ================= candle ================= */
  ctx.save();
  const sh = ctx.createRadialGradient(CX, BASE + 4, 5, CX, BASE + 4, 132);
  sh.addColorStop(0.00, 'rgba(0,0,0,0.68)');
  sh.addColorStop(0.50, 'rgba(0,0,0,0.34)');
  sh.addColorStop(1.00, 'rgba(0,0,0,0)');
  ctx.fillStyle = sh;
  ctx.beginPath();
  ctx.ellipse(CX, BASE + 4, 132, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const body = new Path2D();
  body.moveTo(CX - HW, TOP);
  body.lineTo(CX - HW, BASE - 8);
  body.quadraticCurveTo(CX - HW, BASE, CX - HW + 9, BASE);
  body.lineTo(CX + HW - 9, BASE);
  body.quadraticCurveTo(CX + HW, BASE, CX + HW, BASE - 8);
  body.lineTo(CX + HW, TOP);
  body.closePath();

  grd = ctx.createLinearGradient(CX - HW, 0, CX + HW, 0);
  grd.addColorStop(0.00, '#7d6a4e');
  grd.addColorStop(0.12, '#c8b691');
  grd.addColorStop(0.34, '#f7eed7');
  grd.addColorStop(0.52, '#efe2c4');
  grd.addColorStop(0.72, '#d8c8a5');
  grd.addColorStop(0.90, '#a8946f');
  grd.addColorStop(1.00, '#6f5e45');
  ctx.fillStyle = grd;
  ctx.fill(body);

  ctx.save();
  ctx.clip(body);
  grd = ctx.createLinearGradient(0, TOP - 24, 0, TOP + 160);
  grd.addColorStop(0.00, 'rgba(255,196,120,0.55)');
  grd.addColorStop(0.35, 'rgba(255,170,90,0.20)');
  grd.addColorStop(1.00, 'rgba(255,150,70,0)');
  ctx.fillStyle = grd;
  ctx.fillRect(CX - HW, TOP - 30, HW * 2, 210);

  ctx.globalAlpha = 0.10;
  for (let i = 0; i < 6; i++) {
    const x = CX - HW + 8 + i * 13;
    const w = 1.5 + ((i * 37) % 5) * 0.6;
    const lg = ctx.createLinearGradient(0, TOP + 12, 0, BASE);
    lg.addColorStop(0, 'rgba(255,255,255,0.9)');
    lg.addColorStop(0.5, 'rgba(200,180,140,0.4)');
    lg.addColorStop(1, 'rgba(120,100,70,0)');
    ctx.fillStyle = lg;
    ctx.fillRect(x, TOP + 10, w, BASE - TOP - 14);
  }
  ctx.restore();

  /* candle top / melt pool */
  grd = ctx.createLinearGradient(CX - HW, 0, CX + HW, 0);
  grd.addColorStop(0.00, '#a08a67');
  grd.addColorStop(0.38, '#f4e9cf');
  grd.addColorStop(1.00, '#b9a582');
  ctx.beginPath();
  ctx.ellipse(CX, TOP, HW, 11, 0, 0, Math.PI * 2);
  ctx.fillStyle = grd;
  ctx.fill();

  const mg = ctx.createRadialGradient(CX, TOP + 3, 1, CX, TOP + 3, 32);
  mg.addColorStop(0.00, 'rgba(255,244,214,0.95)');
  mg.addColorStop(0.65, 'rgba(226,202,152,0.55)');
  mg.addColorStop(1.00, 'rgba(186,160,116,0.10)');
  ctx.beginPath();
  ctx.ellipse(CX, TOP + 1, HW * 0.66, 7.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = mg;
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(CX, TOP + 1, HW * 0.66, 7.5, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(178,148,108,0.55)';
  ctx.lineWidth = 1;
  ctx.stroke();

  /* wick */
  ctx.beginPath();
  ctx.moveTo(CX, TOP + 3);
  ctx.quadraticCurveTo(CX + 2.5, TOP - 7, CX - 1, FB - 3);
  ctx.strokeStyle = '#231a15';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,150,60,0.6)';
  ctx.lineWidth = 1;
  ctx.stroke();

  /* ================= warm bloom from the flame ================= */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const glow = ctx.createRadialGradient(CX, FB - 34, 2, CX, FB - 34, 152);
  glow.addColorStop(0.00, 'rgba(255,186,96,0.60)');
  glow.addColorStop(0.16, 'rgba(255,152,62,0.30)');
  glow.addColorStop(0.44, 'rgba(255,120,40,0.11)');
  glow.addColorStop(1.00, 'rgba(255,100,30,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  /* ================= flame ================= */
  const flame = new Path2D();
  flame.moveTo(CX, FT);
  flame.bezierCurveTo(CX + 13, FT + 20, CX + 14, FB - 16, CX, FB);
  flame.bezierCurveTo(CX - 14, FB - 16, CX - 13, FT + 20, CX, FT);
  flame.closePath();

  const fg = ctx.createLinearGradient(0, FT, 0, FB);
  fg.addColorStop(0.00, 'rgba(255,110,25,0)');
  fg.addColorStop(0.14, 'rgba(255,138,38,0.85)');
  fg.addColorStop(0.48, 'rgba(255,204,92,0.98)');
  fg.addColorStop(0.84, 'rgba(255,244,188,1)');
  fg.addColorStop(1.00, 'rgba(255,255,235,1)');
  ctx.fillStyle = fg;
  ctx.fill(flame);

  const core = new Path2D();
  core.moveTo(CX, FB - 46);
  core.bezierCurveTo(CX + 6, FB - 32, CX + 7, FB - 12, CX, FB - 4);
  core.bezierCurveTo(CX - 7, FB - 12, CX - 6, FB - 32, CX, FB - 46);
  core.closePath();
  ctx.fillStyle = 'rgba(255,255,242,0.95)';
  ctx.fill(core);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.beginPath();
  ctx.ellipse(CX, FB - 5, 7.5, 4.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(120,170,255,0.55)';
  ctx.fill();
  const hot = ctx.createRadialGradient(CX, FB - 12, 0, CX, FB - 12, 16);
  hot.addColorStop(0.00, 'rgba(255,255,255,0.85)');
  hot.addColorStop(1.00, 'rgba(255,240,190,0)');
  ctx.fillStyle = hot;
  ctx.beginPath();
  ctx.arc(CX, FB - 12, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  /* ================= table reflection of the candle ================= */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  grd = ctx.createLinearGradient(0, BASE, 0, H);
  grd.addColorStop(0.00, 'rgba(255,164,84,0.16)');
  grd.addColorStop(0.55, 'rgba(255,140,60,0.06)');
  grd.addColorStop(1.00, 'rgba(255,120,50,0)');
  ctx.fillStyle = grd;
  ctx.fillRect(CX - 96, BASE, 192, H - BASE);
  ctx.restore();

  /* ================= vignette ================= */
  const vg = ctx.createRadialGradient(256, 250, 110, 256, 265, 400);
  vg.addColorStop(0.00, 'rgba(0,0,0,0)');
  vg.addColorStop(1.00, 'rgba(0,0,0,0.58)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  /* ================= film grain ================= */
  const nz = document.createElement('canvas');
  nz.width = 128; nz.height = 128;
  const nctx = nz.getContext('2d');
  const id = nctx.createImageData(128, 128);
  for (let i = 0; i < id.data.length; i += 4) {
    const v = 128 + (Math.random() - 0.5) * 92;
    id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
    id.data[i + 3] = 255;
  }
  nctx.putImageData(id, 0, 0);
  ctx.save();
  ctx.globalAlpha = 0.055;
  ctx.globalCompositeOperation = 'overlay';
  ctx.fillStyle = ctx.createPattern(nz, 'repeat');
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}