async function render(stage) {
  const W = 512, H = 512;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const canvas = document.createElement('canvas');
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  canvas.style.display = 'block';
  stage.style.overflow = 'hidden';
  stage.style.background = '#0e0a07';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  let seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawSpaced(text, cx, y, font, color, spacing) {
    ctx.save();
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const chars = [...text];
    const widths = chars.map(c => ctx.measureText(c).width);
    const total = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
    let x = cx - total / 2;
    chars.forEach((c, i) => { ctx.fillText(c, x, y); x += widths[i] + spacing; });
    ctx.restore();
  }

  function softShadow(cx, cy, rx, ry, alpha) {
    ctx.save();
    ctx.translate(cx, cy); ctx.scale(1, ry / rx); ctx.translate(-cx, -cy);
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx);
    g.addColorStop(0, 'rgba(0,0,0,' + alpha + ')');
    g.addColorStop(0.7, 'rgba(0,0,0,' + (alpha * 0.5) + ')');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, rx, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function caustic(cx, cy, rx, ry, a) {
    ctx.save();
    ctx.translate(cx, cy); ctx.scale(1, ry / rx); ctx.translate(-cx, -cy);
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx);
    g.addColorStop(0, 'rgba(255,200,120,' + a + ')');
    g.addColorStop(1, 'rgba(255,200,120,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, rx, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function bokeh(x, y, r, a) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,205,140,' + a + ')');
    g.addColorStop(1, 'rgba(255,205,140,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }

  function drawPig(x, y, s, color) {
    ctx.save();
    ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.beginPath(); ctx.ellipse(0, 0, 10, 6.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(9, -2, 4.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(13.4, -1.4, 2.1, 1.7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(6.5, -5.5); ctx.lineTo(8.5, -9); ctx.lineTo(10.5, -5.2); ctx.closePath(); ctx.fill();
    ctx.fillRect(-6.5, 4.5, 2.4, 4.5);
    ctx.fillRect(2.5, 4.5, 2.4, 4.5);
    ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(-10.8, -0.5, 2.1, 0.4, Math.PI * 1.8); ctx.stroke();
    ctx.restore();
  }

  function iceCube(x, y, s, rot) {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(rot);
    rr(-s / 2, -s / 2, s, s, s * 0.2);
    ctx.fillStyle = 'rgba(235,243,255,0.30)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-s / 2 + 3, s * 0.08); ctx.lineTo(-s * 0.05, -s / 2 + 3); ctx.lineTo(s / 2 - 3, s * 0.02);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 0.8; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-s / 2 + 3, -s / 2 + 2.5); ctx.lineTo(s / 2 - 3, -s / 2 + 2.5);
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.restore();
  }

  function tumbler(cx, topY, botY, topW, botW, liqY, ices) {
    const h = botY - topY;
    const widthAt = y => topW + (botW - topW) * ((y - topY) / h);
    function outer() {
      ctx.beginPath();
      ctx.moveTo(cx - topW / 2, topY);
      ctx.lineTo(cx - botW / 2, botY - 9);
      ctx.quadraticCurveTo(cx - botW / 2, botY, cx - botW / 2 + 9, botY);
      ctx.lineTo(cx + botW / 2 - 9, botY);
      ctx.quadraticCurveTo(cx + botW / 2, botY, cx + botW / 2, botY - 9);
      ctx.lineTo(cx + topW / 2, topY);
      ctx.closePath();
    }
    outer();
    const bg2 = ctx.createLinearGradient(cx - topW / 2, 0, cx + topW / 2, 0);
    bg2.addColorStop(0, 'rgba(255,255,255,0.13)');
    bg2.addColorStop(0.35, 'rgba(255,255,255,0.02)');
    bg2.addColorStop(0.75, 'rgba(255,255,255,0.03)');
    bg2.addColorStop(1, 'rgba(255,255,255,0.11)');
    ctx.fillStyle = bg2; ctx.fill();

    const wL = widthAt(liqY) - 9;
    const wB = botW - 13;
    ctx.beginPath();
    ctx.moveTo(cx - wL / 2, liqY);
    ctx.lineTo(cx - wB / 2, botY - 7);
    ctx.quadraticCurveTo(cx - wB / 2, botY - 2, cx - wB / 2 + 7, botY - 2);
    ctx.lineTo(cx + wB / 2 - 7, botY - 2);
    ctx.quadraticCurveTo(cx + wB / 2, botY - 2, cx + wB / 2, botY - 7);
    ctx.lineTo(cx + wL / 2, liqY);
    ctx.closePath();
    const lg = ctx.createLinearGradient(0, liqY, 0, botY);
    lg.addColorStop(0, '#e09a3a');
    lg.addColorStop(0.2, '#c47a1f');
    lg.addColorStop(0.6, '#8a4a10');
    lg.addColorStop(1, '#4a2406');
    ctx.fillStyle = lg; ctx.fill();
    const ig = ctx.createRadialGradient(cx - wL * 0.2, liqY + 8, 2, cx - wL * 0.2, liqY + 8, wL * 0.7);
    ig.addColorStop(0, 'rgba(255,220,150,0.35)');
    ig.addColorStop(1, 'rgba(255,220,150,0)');
    ctx.fillStyle = ig; ctx.fill();

    ctx.beginPath();
    ctx.ellipse(cx, liqY, wL / 2, wL * 0.075, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#f2b558'; ctx.fill();
    ctx.strokeStyle = 'rgba(80,35,5,0.55)'; ctx.lineWidth = 1; ctx.stroke();

    for (const c of ices) iceCube(c[0], c[1], c[2], c[3]);

    ctx.beginPath();
    ctx.ellipse(cx, liqY, wL / 2, wL * 0.075, 0, 0, Math.PI);
    ctx.strokeStyle = 'rgba(60,26,6,0.45)'; ctx.lineWidth = 1.2; ctx.stroke();

    outer();
    const fg = ctx.createLinearGradient(cx - topW / 2, 0, cx + topW / 2, 0);
    fg.addColorStop(0, 'rgba(255,255,255,0.10)');
    fg.addColorStop(0.5, 'rgba(255,255,255,0.01)');
    fg.addColorStop(1, 'rgba(255,255,255,0.07)');
    ctx.fillStyle = fg; ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx - botW / 2 + 2, botY - 11);
    ctx.lineTo(cx + botW / 2 - 2, botY - 11);
    ctx.lineTo(cx + botW / 2 - 1, botY - 8);
    ctx.quadraticCurveTo(cx + botW / 2, botY, cx + botW / 2 - 9, botY);
    ctx.lineTo(cx - botW / 2 + 9, botY);
    ctx.quadraticCurveTo(cx - botW / 2, botY, cx - botW / 2, botY - 8);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(cx - botW / 2 + 3, botY - 10.5); ctx.lineTo(cx + botW / 2 - 3, botY - 10.5); ctx.stroke();

    ctx.lineCap = 'round';
    const eg = ctx.createLinearGradient(0, topY, 0, botY);
    eg.addColorStop(0, 'rgba(255,255,255,0.75)');
    eg.addColorStop(1, 'rgba(255,255,255,0.25)');
    ctx.strokeStyle = eg; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cx - topW / 2, topY + 1); ctx.lineTo(cx - botW / 2, botY - 9); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.30)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(cx + topW / 2, topY + 1); ctx.lineTo(cx + botW / 2, botY - 9); ctx.stroke();

    ctx.beginPath(); ctx.ellipse(cx, topY, topW / 2, topW * 0.075, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx, topY, topW / 2, topW * 0.075, 0, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.4; ctx.stroke();

    ctx.save();
    outer(); ctx.clip();
    const sx = cx - topW / 2 + 7;
    const sg = ctx.createLinearGradient(sx, 0, sx + 7, 0);
    sg.addColorStop(0, 'rgba(255,255,255,0)');
    sg.addColorStop(0.5, 'rgba(255,255,255,0.4)');
    sg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sg;
    ctx.fillRect(sx, topY + 3, 7, h - 8);
    ctx.restore();
  }

  function bottlePath() {
    ctx.beginPath();
    ctx.moveTo(136, 392);
    ctx.lineTo(136, 250);
    ctx.bezierCurveTo(136, 206, 158, 190, 178, 168);
    ctx.lineTo(178, 116);
    ctx.lineTo(222, 116);
    ctx.lineTo(222, 168);
    ctx.bezierCurveTo(242, 190, 264, 206, 264, 250);
    ctx.lineTo(264, 392);
    ctx.quadraticCurveTo(264, 404, 252, 404);
    ctx.lineTo(148, 404);
    ctx.quadraticCurveTo(136, 404, 136, 392);
    ctx.closePath();
  }

  // ---------- backdrop ----------
  let bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0e0a07');
  bg.addColorStop(0.45, '#1c130c');
  bg.addColorStop(0.75, '#241810');
  bg.addColorStop(1, '#140d08');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  let glow = ctx.createRadialGradient(205, 215, 10, 205, 225, 240);
  glow.addColorStop(0, 'rgba(255,196,120,0.30)');
  glow.addColorStop(0.45, 'rgba(255,170,90,0.12)');
  glow.addColorStop(1, 'rgba(255,160,80,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);

  bokeh(438, 84, 30, 0.10);
  bokeh(474, 158, 18, 0.08);
  bokeh(392, 52, 14, 0.07);
  bokeh(70, 120, 22, 0.05);

  // ---------- wooden table ----------
  const tableY = 348;
  let wood = ctx.createLinearGradient(0, tableY, 0, H);
  wood.addColorStop(0, '#54391f');
  wood.addColorStop(0.12, '#452e1a');
  wood.addColorStop(0.5, '#2e1d10');
  wood.addColorStop(1, '#180f08');
  ctx.fillStyle = wood; ctx.fillRect(0, tableY, W, H - tableY);
  ctx.fillStyle = 'rgba(255,205,150,0.14)'; ctx.fillRect(0, tableY, W, 1.5);

  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 1;
  for (const py of [392, 442, 494]) {
    ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(W, py); ctx.stroke();
  }

  ctx.save();
  ctx.beginPath(); ctx.rect(0, tableY, W, H - tableY); ctx.clip();
  for (let i = 0; i < 46; i++) {
    const y = tableY + rnd() * (H - tableY);
    const dark = rnd() > 0.5;
    ctx.strokeStyle = dark ? 'rgba(15,8,4,' + (0.10 + rnd() * 0.15) + ')' : 'rgba(190,130,70,' + (0.05 + rnd() * 0.08) + ')';
    ctx.lineWidth = 0.5 + rnd() * 1.3;
    ctx.beginPath();
    let yy = y;
    ctx.moveTo(0, yy);
    for (let x = 0; x <= W; x += 24) {
      yy = y + Math.sin(x * 0.015 + i * 1.7) * 2.5 + (rnd() - 0.5) * 2;
      ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  for (let i = 0; i < 3; i++) {
    const kx = rnd() * W, ky = tableY + 20 + rnd() * (H - tableY - 40);
    const g = ctx.createRadialGradient(kx, ky, 0, kx, ky, 8 + rnd() * 8);
    g.addColorStop(0, 'rgba(20,10,5,0.5)');
    g.addColorStop(1, 'rgba(20,10,5,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(kx, ky, 10, 5, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  let pool = ctx.createRadialGradient(215, 415, 5, 215, 415, 150);
  pool.addColorStop(0, 'rgba(255,185,105,0.16)');
  pool.addColorStop(1, 'rgba(255,185,105,0)');
  ctx.fillStyle = pool; ctx.fillRect(0, tableY, W, H - tableY);

  // ---------- reflections & shadows ----------
  function smear(cx, y, w, h, color) {
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(cx - w / 2, y, w, h);
  }
  smear(200, 406, 110, 46, 'rgba(120,80,35,0.30)');
  smear(330, 420, 60, 26, 'rgba(150,100,45,0.22)');
  smear(420, 467, 70, 30, 'rgba(150,100,45,0.25)');
  const bs = ctx.createLinearGradient(0, 406, 0, 440);
  bs.addColorStop(0, 'rgba(255,220,170,0.20)');
  bs.addColorStop(1, 'rgba(255,220,170,0)');
  ctx.fillStyle = bs; ctx.fillRect(168, 406, 10, 34);

  softShadow(200, 406, 86, 13, 0.6);
  softShadow(230, 410, 70, 9, 0.25);
  softShadow(330, 420, 50, 8, 0.55);
  softShadow(420, 467, 58, 9, 0.6);

  caustic(348, 432, 26, 5, 0.25);
  caustic(445, 482, 30, 6, 0.30);

  // ---------- back glass ----------
  tumbler(330, 296, 418, 78, 64, 332, [[326, 338, 16, 0.25]]);

  // ---------- bottle ----------
  bottlePath();
  const gg = ctx.createLinearGradient(136, 0, 264, 0);
  gg.addColorStop(0, '#0a0b07');
  gg.addColorStop(0.15, '#1d1a10');
  gg.addColorStop(0.32, '#4a3a1a');
  gg.addColorStop(0.45, '#2c2412');
  gg.addColorStop(0.7, '#141209');
  gg.addColorStop(0.9, '#070705');
  gg.addColorStop(1, '#030302');
  ctx.fillStyle = gg; ctx.fill();

  ctx.save();
  bottlePath(); ctx.clip();
  const lg2 = ctx.createLinearGradient(0, 180, 0, 404);
  lg2.addColorStop(0, 'rgba(170,105,35,0.30)');
  lg2.addColorStop(0.5, 'rgba(120,72,22,0.38)');
  lg2.addColorStop(1, 'rgba(60,34,10,0.55)');
  ctx.fillStyle = lg2; ctx.fillRect(130, 170, 140, 240);

  ctx.save();
  ctx.translate(200, 280); ctx.rotate(-0.5);
  const lb = ctx.createLinearGradient(-70, 0, 70, 0);
  lb.addColorStop(0, 'rgba(255,230,180,0)');
  lb.addColorStop(0.35, 'rgba(255,230,180,0.14)');
  lb.addColorStop(0.5, 'rgba(255,240,200,0.05)');
  lb.addColorStop(1, 'rgba(255,230,180,0)');
  ctx.fillStyle = lb; ctx.fillRect(-80, -140, 160, 300);
  ctx.restore();

  const ls = ctx.createLinearGradient(140, 0, 150, 0);
  ls.addColorStop(0, 'rgba(255,245,220,0)');
  ls.addColorStop(0.5, 'rgba(255,245,220,0.55)');
  ls.addColorStop(1, 'rgba(255,245,220,0)');
  ctx.fillStyle = ls; ctx.fillRect(139, 130, 10, 272);

  ctx.fillStyle = 'rgba(255,245,220,0.35)'; ctx.fillRect(180, 118, 3, 48);
  ctx.fillStyle = 'rgba(255,225,180,0.20)'; ctx.fillRect(217, 118, 3, 48);

  const rs = ctx.createLinearGradient(256, 0, 264, 0);
  rs.addColorStop(0, 'rgba(255,225,180,0)');
  rs.addColorStop(1, 'rgba(255,225,180,0.30)');
  ctx.fillStyle = rs; ctx.fillRect(255, 200, 9, 204);

  const bsh = ctx.createRadialGradient(200, 398, 4, 200, 398, 62);
  bsh.addColorStop(0, 'rgba(0,0,0,0.55)');
  bsh.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = bsh;
  ctx.beginPath(); ctx.ellipse(200, 398, 62, 10, 0, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = 'rgba(255,240,210,0.35)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(140, 246); ctx.bezierCurveTo(141, 208, 160, 192, 178, 172); ctx.stroke();
  ctx.restore();

  bottlePath();
  ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 1; ctx.stroke();

  // cap
  ctx.fillStyle = '#0c0c0a'; ctx.fillRect(176, 112, 48, 8);
  const cg = ctx.createLinearGradient(175, 0, 225, 0);
  cg.addColorStop(0, '#000');
  cg.addColorStop(0.25, '#262626');
  cg.addColorStop(0.45, '#3d3d3d');
  cg.addColorStop(0.6, '#1c1c1c');
  cg.addColorStop(1, '#000');
  rr(175, 74, 50, 40, 5); ctx.fillStyle = cg; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 1;
  for (let i = 0; i < 8; i++) { const x = 180 + i * 5.5; ctx.beginPath(); ctx.moveTo(x, 77); ctx.lineTo(x, 111); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(0,0,0,0.5)';
  for (let i = 0; i < 8; i++) { const x = 182.5 + i * 5.5; ctx.beginPath(); ctx.moveTo(x, 77); ctx.lineTo(x, 111); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(178, 78); ctx.lineTo(178, 108); ctx.stroke();
  const gb = ctx.createLinearGradient(0, 106, 0, 113);
  gb.addColorStop(0, '#8a6a2a');
  gb.addColorStop(0.5, '#d9b45a');
  gb.addColorStop(1, '#7a5a20');
  ctx.fillStyle = gb; ctx.fillRect(175, 106, 50, 7);
  ctx.beginPath(); ctx.ellipse(200, 75, 25, 5.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#161616'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(200, 75, 25, 5.5, 0, Math.PI * 1.05, Math.PI * 1.95);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.stroke();

  // neck tag
  rr(180, 124, 40, 22, 2);
  const ng = ctx.createLinearGradient(0, 124, 0, 146);
  ng.addColorStop(0, '#e9dfc6');
  ng.addColorStop(1, '#cfc0a0');
  ctx.fillStyle = ng; ctx.fill();
  ctx.strokeStyle = 'rgba(40,30,15,0.7)'; ctx.lineWidth = 0.8; ctx.stroke();
  drawSpaced('WHISTLEPIG', 200, 135, 'bold 5px Georgia', '#241c10', 0.5);

  // main label
  const lx = 144, ly = 250, lw = 112, lh = 128;
  rr(lx, ly, lw, lh, 2);
  const lab = ctx.createLinearGradient(0, ly, 0, ly + lh);
  lab.addColorStop(0, '#f0e7d2');
  lab.addColorStop(0.5, '#e6dabf');
  lab.addColorStop(1, '#d3c5a4');
  ctx.fillStyle = lab; ctx.fill();
  ctx.strokeStyle = '#2a2115'; ctx.lineWidth = 1.6; ctx.strokeRect(lx + 3, ly + 3, lw - 6, lh - 6);
  ctx.strokeStyle = 'rgba(42,33,21,0.8)'; ctx.lineWidth = 0.6; ctx.strokeRect(lx + 5.5, ly + 5.5, lw - 11, lh - 11);

  drawSpaced('STRAIGHT RYE WHISKEY', 200, ly + 16, '5px Georgia', '#6f5f42', 1);
  drawSpaced('WHISTLEPIG', 200, ly + 34, 'bold 13.5px Georgia', '#1d1710', 1.5);
  ctx.strokeStyle = '#2a2115'; ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.moveTo(lx + 14, ly + 45); ctx.lineTo(lx + lw - 14, ly + 45); ctx.stroke();
  ctx.save(); ctx.translate(200, ly + 45); ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#2a2115'; ctx.fillRect(-2.2, -2.2, 4.4, 4.4); ctx.restore();
  drawPig(200, ly + 60, 1.15, '#1d1710');
  drawSpaced('SMOKED', 200, ly + 84, 'bold 11px Georgia', '#1d1710', 2.5);
  drawSpaced('BARREL-AGED RYE', 200, ly + 97, 'bold 7.5px Georgia', '#33291a', 1);
  ctx.strokeStyle = 'rgba(42,33,21,0.7)'; ctx.lineWidth = 0.6;
  ctx.beginPath(); ctx.moveTo(lx + 20, ly + 106); ctx.lineTo(lx + lw - 20, ly + 106); ctx.stroke();
  drawSpaced('45% ALC/VOL • 750 mL', 200, ly + 115, '5px Georgia', '#6f5f42', 0.5);

  const lsh = ctx.createLinearGradient(lx, 0, lx + lw, 0);
  lsh.addColorStop(0, 'rgba(0,0,0,0.28)');
  lsh.addColorStop(0.18, 'rgba(0,0,0,0.05)');
  lsh.addColorStop(0.5, 'rgba(255,255,255,0.08)');
  lsh.addColorStop(0.85, 'rgba(0,0,0,0.08)');
  lsh.addColorStop(1, 'rgba(0,0,0,0.32)');
  ctx.fillStyle = lsh; ctx.fillRect(lx, ly, lw, lh);
  ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(lx, ly, lw, 2);

  // ---------- front glass ----------
  tumbler(420, 330, 465, 92, 76, 372, [[404, 378, 22, 0.2], [434, 404, 17, -0.35]]);

  // ---------- smoke wisps ----------
  ctx.save();
  if ('filter' in ctx) ctx.filter = 'blur(2.5px)';
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(210,210,220,0.10)';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(416, 326);
  ctx.bezierCurveTo(402, 300, 432, 282, 418, 254);
  ctx.bezierCurveTo(408, 232, 430, 214, 420, 188);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(210,210,220,0.07)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(432, 330);
  ctx.bezierCurveTo(444, 306, 424, 288, 436, 262);
  ctx.bezierCurveTo(444, 242, 428, 226, 436, 204);
  ctx.stroke();
  if ('filter' in ctx) ctx.filter = 'none';
  ctx.restore();

  // ---------- light beam & vignette ----------
  const beam = ctx.createLinearGradient(0, 0, 300, 420);
  beam.addColorStop(0, 'rgba(255,214,150,0.08)');
  beam.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(180, 0); ctx.lineTo(400, 512); ctx.lineTo(120, 512);
  ctx.closePath(); ctx.fill();

  const vg = ctx.createRadialGradient(256, 240, 180, 256, 256, 380);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(0.7, 'rgba(0,0,0,0.18)');
  vg.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
}