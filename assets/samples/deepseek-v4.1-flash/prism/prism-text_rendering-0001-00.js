async function render(stage) {
  const SIZE = 512;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const canvas = document.createElement('canvas');
  canvas.width = SIZE * dpr;
  canvas.height = SIZE * dpr;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const TAU = Math.PI * 2;

  function roundRectPath(x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    const p = new Path2D();
    p.moveTo(x + r, y);
    p.arcTo(x + w, y, x + w, y + h, r);
    p.arcTo(x + w, y + h, x, y + h, r);
    p.arcTo(x, y + h, x, y, r);
    p.arcTo(x, y, x + w, y, r);
    p.closePath();
    return p;
  }

  function makeBottlePath() {
    const p = new Path2D();
    p.moveTo(134, 434);
    p.lineTo(134, 276);
    p.bezierCurveTo(134, 250, 150, 238, 166, 218);
    p.lineTo(166, 128);
    p.lineTo(214, 128);
    p.lineTo(214, 218);
    p.bezierCurveTo(230, 238, 246, 250, 246, 276);
    p.lineTo(246, 434);
    p.quadraticCurveTo(246, 440, 240, 440);
    p.lineTo(140, 440);
    p.quadraticCurveTo(134, 440, 134, 434);
    p.closePath();
    return p;
  }

  const bottlePath = makeBottlePath();

  // ---------- background ----------
  let bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, '#050403');
  bg.addColorStop(0.28, '#0d0906');
  bg.addColorStop(0.68, '#160e08');
  bg.addColorStop(1, '#080503');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // warm spotlight
  let spot = ctx.createRadialGradient(180, 105, 10, 180, 105, 330);
  spot.addColorStop(0, 'rgba(255,196,120,0.16)');
  spot.addColorStop(0.35, 'rgba(255,160,80,0.07)');
  spot.addColorStop(1, 'rgba(255,150,70,0)');
  ctx.fillStyle = spot;
  ctx.fillRect(0, 0, 512, 512);

  // subtle glow behind bottle
  let bglow = ctx.createRadialGradient(190, 280, 10, 190, 280, 150);
  bglow.addColorStop(0, 'rgba(255,180,90,0.07)');
  bglow.addColorStop(1, 'rgba(255,180,90,0)');
  ctx.fillStyle = bglow;
  ctx.fillRect(30, 130, 330, 330);

  // ---------- table ----------
  let table = ctx.createLinearGradient(0, 405, 0, 512);
  table.addColorStop(0, '#2b1a0f');
  table.addColorStop(0.16, '#22140b');
  table.addColorStop(0.55, '#130a05');
  table.addColorStop(1, '#050302');
  ctx.fillStyle = table;
  ctx.fillRect(0, 405, 512, 107);

  // table edge highlight
  let edge = ctx.createLinearGradient(0, 404, 0, 407);
  edge.addColorStop(0, 'rgba(255,190,120,0.0)');
  edge.addColorStop(0.5, 'rgba(255,180,100,0.11)');
  edge.addColorStop(1, 'rgba(255,180,100,0)');
  ctx.fillStyle = edge;
  ctx.fillRect(0, 403, 512, 5);

  // wood grain
  ctx.save();
  for (let i = 0; i < 18; i++) {
    const y = 410 + i * 5.7;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(140, y + Math.sin(i * 1.7) * 2.2, 360, y - 1.5, 512, y + Math.sin(i * 0.8) * 1.2);
    ctx.strokeStyle = `rgba(${92 + i * 3},${52 + i * 2},${24 + i},0.055)`;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
  // warm table reflection
  let tref = ctx.createRadialGradient(210, 465, 10, 210, 465, 190);
  tref.addColorStop(0, 'rgba(210,120,45,0.11)');
  tref.addColorStop(0.5, 'rgba(160,80,30,0.04)');
  tref.addColorStop(1, 'rgba(160,80,30,0)');
  ctx.fillStyle = tref;
  ctx.fillRect(0, 405, 512, 107);
  ctx.restore();

  // ---------- shadows ----------
  function softEllipse(cx, cy, rx, ry, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(0,0,0,${alpha})`);
    g.addColorStop(0.45, `rgba(0,0,0,${alpha * 0.62})`);
    g.addColorStop(0.78, `rgba(0,0,0,${alpha * 0.18})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  softEllipse(190, 443, 86, 13, 0.78);
  softEllipse(320, 447, 46, 8, 0.66);
  softEllipse(405, 450, 42, 7, 0.62);

  // ---------- bottle ----------
  ctx.save();
  ctx.clip(bottlePath);

  // liquid body
  let liquid = ctx.createLinearGradient(0, 218, 0, 440);
  liquid.addColorStop(0, '#e9aa55');
  liquid.addColorStop(0.09, '#d78a39');
  liquid.addColorStop(0.3, '#b96822');
  liquid.addColorStop(0.62, '#8a4514');
  liquid.addColorStop(0.86, '#5b2809');
  liquid.addColorStop(1, '#321403');
  ctx.fillStyle = liquid;
  ctx.fillRect(120, 220, 140, 224);

  // liquid surface
  ctx.beginPath();
  ctx.ellipse(190, 222, 35, 5.2, 0, 0, TAU);
  ctx.fillStyle = 'rgba(245,180,92,0.95)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,230,180,0.42)';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // darker meniscus ring
  ctx.beginPath();
  ctx.ellipse(190, 223.5, 35, 4.4, 0, 0, Math.PI);
  ctx.strokeStyle = 'rgba(70,30,8,0.55)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // horizontal glass edge shading
  let hedge = ctx.createLinearGradient(134, 0, 246, 0);
  hedge.addColorStop(0, 'rgba(8,4,1,0.72)');
  hedge.addColorStop(0.055, 'rgba(255,226,170,0.12)');
  hedge.addColorStop(0.16, 'rgba(0,0,0,0)');
  hedge.addColorStop(0.52, 'rgba(0,0,0,0)');
  hedge.addColorStop(0.84, 'rgba(0,0,0,0)');
  hedge.addColorStop(0.955, 'rgba(255,232,190,0.14)');
  hedge.addColorStop(1, 'rgba(8,4,1,0.68)');
  ctx.fillStyle = hedge;
  ctx.fillRect(130, 210, 120, 235);

  // central warm glow
  let glow = ctx.createRadialGradient(176, 305, 4, 176, 305, 82);
  glow.addColorStop(0, 'rgba(255,206,130,0.20)');
  glow.addColorStop(0.45, 'rgba(255,150,55,0.07)');
  glow.addColorStop(1, 'rgba(255,150,55,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(134, 220, 112, 220);

  // left vertical highlight
  let vh = ctx.createLinearGradient(146, 0, 172, 0);
  vh.addColorStop(0, 'rgba(255,255,255,0)');
  vh.addColorStop(0.45, 'rgba(255,238,205,0.18)');
  vh.addColorStop(0.7, 'rgba(255,238,205,0.06)');
  vh.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = vh;
  ctx.fillRect(146, 228, 28, 210);

  // right inner dark strip
  let rdark = ctx.createLinearGradient(226, 0, 246, 0);
  rdark.addColorStop(0, 'rgba(20,8,2,0)');
  rdark.addColorStop(0.75, 'rgba(20,8,2,0.18)');
  rdark.addColorStop(1, 'rgba(20,8,2,0.42)');
  ctx.fillStyle = rdark;
  ctx.fillRect(226, 220, 20, 220);

  // neck glass tint above liquid
  let neckTint = ctx.createLinearGradient(166, 128, 214, 226);
  neckTint.addColorStop(0, 'rgba(220,240,235,0.055)');
  neckTint.addColorStop(0.5, 'rgba(200,220,215,0.03)');
  neckTint.addColorStop(1, 'rgba(200,150,90,0.08)');
  ctx.fillStyle = neckTint;
  ctx.fillRect(160, 120, 60, 108);

  // neck highlight
  let nh = ctx.createLinearGradient(168, 0, 184, 0);
  nh.addColorStop(0, 'rgba(255,255,255,0)');
  nh.addColorStop(0.5, 'rgba(235,250,245,0.24)');
  nh.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = nh;
  ctx.fillRect(168, 132, 16, 88);

  // neck right shade
  ctx.fillStyle = 'rgba(20,8,2,0.24)';
  ctx.fillRect(207, 130, 7, 92);

  // overall inner glass tint
  let gt = ctx.createLinearGradient(0, 130, 0, 440);
  gt.addColorStop(0, 'rgba(255,255,255,0.05)');
  gt.addColorStop(0.42, 'rgba(255,255,255,0.012)');
  gt.addColorStop(0.82, 'rgba(160,210,200,0.02)');
  gt.addColorStop(1, 'rgba(160,210,200,0.05)');
  ctx.fillStyle = gt;
  ctx.fillRect(130, 125, 120, 315);

  // bottom glass highlight
  let bhl = ctx.createRadialGradient(190, 434, 2, 190, 434, 50);
  bhl.addColorStop(0, 'rgba(255,200,120,0.12)');
  bhl.addColorStop(1, 'rgba(255,200,120,0)');
  ctx.fillStyle = bhl;
  ctx.fillRect(140, 405, 100, 35);

  ctx.restore();

  // bottle lip
  ctx.beginPath();
  ctx.ellipse(190, 128, 26, 4.2, 0, 0, TAU);
  ctx.fillStyle = 'rgba(210,235,230,0.10)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(235,250,245,0.32)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // ---------- cork ----------
  {
    const cp = roundRectPath(161, 94, 58, 33, 6);
    let cg = ctx.createLinearGradient(0, 94, 0, 128);
    cg.addColorStop(0, '#d3ac75');
    cg.addColorStop(0.3, '#bd9258');
    cg.addColorStop(0.72, '#99703f');
    cg.addColorStop(1, '#6d4a24');
    ctx.fillStyle = cg;
    ctx.fill(cp);
    ctx.strokeStyle = 'rgba(52,30,12,0.68)';
    ctx.lineWidth = 1.2;
    ctx.stroke(cp);

    // cork top
    ctx.beginPath();
    ctx.ellipse(190, 96, 29, 6.5, 0, 0, TAU);
    let ctg = ctx.createLinearGradient(160, 90, 220, 102);
    ctg.addColorStop(0, '#e3c08a');
    ctg.addColorStop(0.6, '#c89b62');
    ctg.addColorStop(1, '#8d6334');
    ctx.fillStyle = ctg;
    ctx.fill();
    ctx.strokeStyle = 'rgba(70,42,18,0.7)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // cork grain lines
    for (let i = 0; i < 6; i++) {
      const y = 102 + i * 4.6;
      ctx.beginPath();
      ctx.moveTo(164 + Math.sin(i) * 2, y);
      ctx.quadraticCurveTo(190, y + 1.6, 216 - Math.cos(i) * 2, y);
      ctx.strokeStyle = `rgba(80,48,20,${0.16 + (i % 2) * 0.05})`;
      ctx.lineWidth = 0.7;
      ctx.stroke();
    }

    // cork side highlight
    ctx.fillStyle = 'rgba(255,240,210,0.12)';
    ctx.fillRect(167, 100, 4, 24);
  }

  // ---------- label ----------
  {
    const lx = 142, ly = 282, lw = 96, lh = 126;

    // label shadow
    ctx.fillStyle = 'rgba(0,0,0,0.40)';
    ctx.fill(roundRectPath(lx + 2, ly + 3, lw, lh, 2));

    // label paper
    let pg = ctx.createLinearGradient(lx, ly, lx + lw, ly + lh);
    pg.addColorStop(0, '#f5eedc');
    pg.addColorStop(0.38, '#ebdfc6');
    pg.addColorStop(0.72, '#e1d1b2');
    pg.addColorStop(1, '#cdbb97');
    ctx.fillStyle = pg;
    ctx.fill(roundRectPath(lx, ly, lw, lh, 2));

    // paper border
    ctx.strokeStyle = 'rgba(116,94,58,0.55)';
    ctx.lineWidth = 0.9;
    ctx.stroke(roundRectPath(lx + 0.5, ly + 0.5, lw - 1, lh - 1, 2));

    // inner gold rule
    ctx.strokeStyle = 'rgba(146,113,56,0.5)';
    ctx.lineWidth = 0.6;
    ctx.stroke(roundRectPath(lx + 4, ly + 4, lw - 8, lh - 8, 1));

    // paper texture speckles
    ctx.save();
    ctx.clip(roundRectPath(lx, ly, lw, lh, 2));
    for (let i = 0; i < 180; i++) {
      const px = lx + Math.random() * lw;
      const py = ly + Math.random() * lh;
      ctx.fillStyle = `rgba(${90 + Math.random() * 60},${75 + Math.random() * 50},${45 + Math.random() * 35},0.045)`;
      ctx.fillRect(px, py, 1, 1);
    }
    ctx.restore();

    // label text
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = '#17120c';
    ctx.font = '700 13px Georgia, "Times New Roman", serif';
    ctx.letterSpacing = '0.8px';
    ctx.fillText('WHISTLEPIG', 190, 309);
    ctx.letterSpacing = '0px';

    // pig emblem
    ctx.save();
    ctx.translate(190, 332);
    ctx.scale(0.92, 0.92);
    ctx.fillStyle = '#241b12';

    ctx.beginPath();
    ctx.ellipse(-2, 0, 13.5, 6.8, 0, 0, TAU);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(12.5, -1.2, 6.4, 0, TAU);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(18.2, 1.2, 3.7, 2.7, 0.15, 0, TAU);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(9.2, -6.2);
    ctx.lineTo(11.2, -11.7);
    ctx.lineTo(14.3, -6.4);
    ctx.closePath();
    ctx.fill();

    ctx.fillRect(-8.5, 3.6, 2.5, 6.2);
    ctx.fillRect(-1.5, 4.4, 2.4, 5.4);
    ctx.fillRect(5.8, 3.8, 2.5, 5.8);

    ctx.strokeStyle = '#241b12';
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.arc(-15.4, -3.2, 3.1, 0.5, 4.0);
    ctx.stroke();

    ctx.fillStyle = '#efe4cd';
    ctx.beginPath();
    ctx.arc(14.4, -3.0, 0.9, 0, TAU);
    ctx.fill();
    ctx.restore();

    // divider
    ctx.beginPath();
    ctx.moveTo(158, 350);
    ctx.lineTo(222, 350);
    ctx.strokeStyle = 'rgba(77,55,30,0.42)';
    ctx.lineWidth = 0.7;
    ctx.stroke();

    // small diamond
    ctx.save();
    ctx.translate(190, 350);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = 'rgba(125,92,42,0.65)';
    ctx.fillRect(-1.7, -1.7, 3.4, 3.4);
    ctx.restore();

    ctx.fillStyle = '#2a2117';
    ctx.font = '700 7.4px Arial, Helvetica, sans-serif';
    ctx.letterSpacing = '1.15px';
    ctx.fillText('SMOKED', 190, 364);
    ctx.letterSpacing = '0px';

    ctx.fillStyle = '#21190f';
    ctx.font = '700 7px Georgia, "Times New Roman", serif';
    ctx.letterSpacing = '0.25px';
    ctx.fillText('BARREL-AGED RYE', 190, 376);
    ctx.letterSpacing = '0px';

    ctx.fillStyle = 'rgba(65,48,26,0.8)';
    ctx.font = '600 5.2px Arial, Helvetica, sans-serif';
    ctx.letterSpacing = '1px';
    ctx.fillText('WHISKEY', 190, 389);
    ctx.letterSpacing = '0px';

    // bottom small mark
    ctx.fillStyle = 'rgba(90,68,38,0.55)';
    ctx.font = '600 4.8px Arial, Helvetica, sans-serif';
    ctx.letterSpacing = '0.7px';
    ctx.fillText('SMALL BATCH', 190, 399);
    ctx.letterSpacing = '0px';
  }

  // ---------- bottle outline / glass edges ----------
  {
    let lg = ctx.createLinearGradient(134, 0, 246, 0);
    lg.addColorStop(0, 'rgba(225,245,240,0.35)');
    lg.addColorStop(0.12, 'rgba(255,255,255,0.10)');
    lg.addColorStop(0.55, 'rgba(180,220,215,0.06)');
    lg.addColorStop(0.88, 'rgba(255,240,210,0.22)');
    lg.addColorStop(1, 'rgba(255,245,220,0.42)');
    ctx.strokeStyle = lg;
    ctx.lineWidth = 1.1;
    ctx.stroke(bottlePath);

    // outer dark contact line
    ctx.strokeStyle = 'rgba(0,0,0,0.38)';
    ctx.lineWidth = 2.2;
    ctx.stroke(bottlePath);

    // shoulder light glint
    ctx.beginPath();
    ctx.moveTo(146, 247);
    ctx.bezierCurveTo(150, 232, 158, 224, 166, 218);
    ctx.strokeStyle = 'rgba(255,248,225,0.18)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // ---------- glasses ----------
  function drawCube(x, y, s, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const p = roundRectPath(-s / 2, -s / 2, s, s, s * 0.18);
    let ig = ctx.createLinearGradient(-s / 2, -s / 2, s / 2, s / 2);
    ig.addColorStop(0, 'rgba(255,255,255,0.55)');
    ig.addColorStop(0.38, 'rgba(230,248,255,0.24)');
    ig.addColorStop(0.7, 'rgba(195,225,240,0.20)');
    ig.addColorStop(1, 'rgba(235,250,255,0.35)');
    ctx.fillStyle = ig;
    ctx.fill(p);
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 0.8;
    ctx.stroke(p);

    ctx.beginPath();
    ctx.moveTo(-s * 0.28, -s * 0.34);
    ctx.lineTo(s * 0.10, -s * 0.04);
    ctx.lineTo(-s * 0.16, s * 0.22);
    ctx.strokeStyle = 'rgba(255,255,255,0.34)';
    ctx.lineWidth = 0.7;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-s * 0.05, -s * 0.28);
    ctx.lineTo(s * 0.28, s * 0.12);
    ctx.strokeStyle = 'rgba(255,255,255,0.20)';
    ctx.lineWidth = 0.6;
    ctx.stroke();
    ctx.restore();
  }

  function drawGlass(cx, topY, bottomY, topW, botW, fillFrac) {
    const topL = cx - topW / 2;
    const topR = cx + topW / 2;
    const botL = cx - botW / 2;
    const botR = cx + botW / 2;
    const br = 9;

    const gp = new Path2D();
    gp.moveTo(topL, topY);
    gp.lineTo(botL, bottomY - br);
    gp.quadraticCurveTo(botL, bottomY, botL + br, bottomY);
    gp.lineTo(botR - br, bottomY);
    gp.quadraticCurveTo(botR, bottomY, botR, bottomY - br);
    gp.lineTo(topR, topY);
    gp.closePath();

    ctx.save();

    // glass body tint
    let bglass = ctx.createLinearGradient(topL, 0, topR, 0);
    bglass.addColorStop(0, 'rgba(215,240,250,0.115)');
    bglass.addColorStop(0.16, 'rgba(215,240,250,0.028)');
    bglass.addColorStop(0.5, 'rgba(255,255,255,0.012)');
    bglass.addColorStop(0.84, 'rgba(215,240,250,0.03)');
    bglass.addColorStop(1, 'rgba(215,240,250,0.12)');
    ctx.fillStyle = bglass;
    ctx.fill(gp);

    ctx.clip(gp);

    const liquidTop = bottomY - (bottomY - topY) * fillFrac;

    // liquid
    let lq = ctx.createLinearGradient(0, liquidTop, 0, bottomY);
    lq.addColorStop(0, '#e6a24c');
    lq.addColorStop(0.16, '#cf8130');
    lq.addColorStop(0.55, '#a85c1d');
    lq.addColorStop(0.88, '#6d330c');
    lq.addColorStop(1, '#3d1803');
    ctx.fillStyle = lq;
    ctx.fillRect(topL, liquidTop, topW, bottomY - liquidTop);

    // liquid edge shading
    let lh = ctx.createLinearGradient(topL, 0, topR, 0);
    lh.addColorStop(0, 'rgba(38,14,3,0.52)');
    lh.addColorStop(0.14, 'rgba(38,14,3,0)');
    lh.addColorStop(0.82, 'rgba(38,14,3,0)');
    lh.addColorStop(1, 'rgba(38,14,3,0.5)');
    ctx.fillStyle = lh;
    ctx.fillRect(topL, liquidTop, topW, bottomY - liquidTop);

    // liquid surface
    const surfW = botW + (topW - botW) * ((bottomY - liquidTop) / (bottomY - topY));
    ctx.beginPath();
    ctx.ellipse(cx, liquidTop, surfW / 2, 4.2, 0, 0, TAU);
    ctx.fillStyle = '#efb567';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,232,184,0.55)';
    ctx.lineWidth = 0.7;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx, liquidTop + 1.1, surfW / 2 - 2, 3.3, 0, 0, Math.PI);
    ctx.strokeStyle = 'rgba(80,35,10,0.42)';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // ice cubes clipped to liquid
    ctx.save();
    ctx.beginPath();
    ctx.rect(topL, liquidTop, topW, bottomY - liquidTop);
    ctx.clip();

    drawCube(cx - 4, liquidTop + 18, 23, -0.14);
    drawCube(cx + 10, liquidTop + 34, 14, 0.27);

    ctx.restore();

    // bottom caustic
    let caustic = ctx.createRadialGradient(cx, bottomY - 12, 2, cx, bottomY - 12, topW * 0.52);
    caustic.addColorStop(0, 'rgba(255,205,130,0.17)');
    caustic.addColorStop(0.5, 'rgba(255,170,80,0.06)');
    caustic.addColorStop(1, 'rgba(255,170,80,0)');
    ctx.fillStyle = caustic;
    ctx.fillRect(topL, bottomY - 33, topW, 33);

    // vertical glass highlights
    let hlg = ctx.createLinearGradient(0, topY, 0, bottomY);
    hlg.addColorStop(0, 'rgba(255,255,255,0.42)');
    hlg.addColorStop(0.3, 'rgba(255,255,255,0.18)');
    hlg.addColorStop(0.72, 'rgba(255,255,255,0.06)');
    hlg.addColorStop(1, 'rgba(255,255,255,0.015)');
    ctx.fillStyle = hlg;
    ctx.fillRect(topL + 6, topY + 7, 4.2, bottomY - topY - 19);
    ctx.fillRect(topR - 10, topY + 9, 2.6, bottomY - topY - 24);

    // left edge bright line
    ctx.beginPath();
    ctx.moveTo(topL + 1.2, topY + 3);
    ctx.lineTo(botL + 4, bottomY - 11);
    ctx.strokeStyle = 'rgba(235,252,255,0.32)';
    ctx.lineWidth = 1.15;
    ctx.stroke();

    // right edge faint line
    ctx.beginPath();
    ctx.moveTo(topR - 1.2, topY + 4);
    ctx.lineTo(botR - 4, bottomY - 10);
    ctx.strokeStyle = 'rgba(225,248,255,0.18)';
    ctx.lineWidth = 0.9;
    ctx.stroke();

    // inner bottom shadow
    let ibs = ctx.createLinearGradient(0, bottomY - 18, 0, bottomY);
    ibs.addColorStop(0, 'rgba(0,0,0,0)');
    ibs.addColorStop(1, 'rgba(0,0,0,0.18)');
    ctx.fillStyle = ibs;
    ctx.fillRect(topL, bottomY - 18, topW, 18);

    ctx.restore(); // unclip

    // rim
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, topY, topW / 2, 5.5, 0, 0, TAU);
    ctx.fillStyle = 'rgba(215,242,250,0.045)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(232,250,255,0.6)';
    ctx.lineWidth = 1.15;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx, topY, topW / 2 - 3, 4.1, 0, 0, TAU);
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 0.7;
    ctx.stroke();

    // outline
    let og = ctx.createLinearGradient(topL, 0, topR, 0);
    og.addColorStop(0, 'rgba(225,250,255,0.46)');
    og.addColorStop(0.5, 'rgba(180,222,240,0.10)');
    og.addColorStop(1, 'rgba(225,250,255,0.42)');
    ctx.strokeStyle = og;
    ctx.lineWidth = 1;
    ctx.stroke(gp);

    // base ellipse
    ctx.beginPath();
    ctx.ellipse(cx, bottomY - 1, botW / 2 - 1, 4.2, 0, 0, TAU);
    ctx.strokeStyle = 'rgba(195,232,245,0.30)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  // far glass
  drawGlass(405, 361, 449, 62, 54, 0.42);

  // near glass
  drawGlass(320, 349, 444, 66, 58, 0.46);

  // ---------- reflections ----------
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 440, 512, 72);
  ctx.clip();
  ctx.globalAlpha = 0.16;
  ctx.translate(0, 880);
  ctx.scale(1, -1);

  let refl = ctx.createLinearGradient(0, 220, 0, 440);
  refl.addColorStop(0, '#d28a38');
  refl.addColorStop(0.55, '#8b4515');
  refl.addColorStop(1, '#3c1804');
  ctx.fillStyle = refl;
  ctx.fill(bottlePath);

  // glass reflections as soft color masses
  ctx.globalAlpha = 0.13;
  ctx.fillStyle = '#b96a24';
  ctx.beginPath();
  ctx.moveTo(287, 444);
  ctx.lineTo(287, 510);
  ctx.lineTo(353, 510);
  ctx.lineTo(353, 444);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(374, 449);
  ctx.lineTo(374, 510);
  ctx.lineTo(436, 510);
  ctx.lineTo(436, 449);
  ctx.closePath();
  ctx.fill();

  ctx.restore();

  // fade reflections into table
  let fade = ctx.createLinearGradient(0, 440, 0, 512);
  fade.addColorStop(0, 'rgba(12,7,4,0)');
  fade.addColorStop(0.42, 'rgba(12,7,4,0.55)');
  fade.addColorStop(0.78, 'rgba(12,7,4,0.9)');
  fade.addColorStop(1, 'rgba(12,7,4,0.98)');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 440, 512, 72);

  // ---------- final atmosphere ----------
  // warm edge light
  let rim = ctx.createRadialGradient(110, 150, 40, 110, 150, 380);
  rim.addColorStop(0, 'rgba(255,210,150,0.06)');
  rim.addColorStop(0.5, 'rgba(255,180,110,0.02)');
  rim.addColorStop(1, 'rgba(255,180,110,0)');
  ctx.fillStyle = rim;
  ctx.fillRect(0, 0, 512, 512);

  // vignette
  let vig = ctx.createRadialGradient(256, 248, 120, 256, 248, 380);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(0.55, 'rgba(0,0,0,0.12)');
  vig.addColorStop(1, 'rgba(0,0,0,0.62)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);

  // light film grain
  ctx.save();
  ctx.globalAlpha = 0.45;
  for (let i = 0; i < 1100; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const v = Math.random() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},0.018)`;
    ctx.fillRect(x, y, 1, 1);
  }
  ctx.restore();
}