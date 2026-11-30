async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ---------- Background: dim wooden table + wall ----------
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#1a120c');
  bg.addColorStop(0.55, '#241810');
  bg.addColorStop(0.56, '#3a2415');
  bg.addColorStop(1, '#241408');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // wood grain on table
  ctx.save();
  ctx.beginPath(); ctx.rect(0, H * 0.56, W, H); ctx.clip();
  for (let i = 0; i < 40; i++) {
    const y = H * 0.56 + i * 12 + Math.random() * 6;
    ctx.strokeStyle = `rgba(0,0,0,${0.04 + Math.random() * 0.07})`;
    ctx.lineWidth = 1 + Math.random() * 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= W; x += 32) {
      ctx.lineTo(x, y + Math.sin(x * 0.02 + i) * 2);
    }
    ctx.stroke();
  }
  ctx.restore();

  // warm light pool behind bottle
  const light = ctx.createRadialGradient(180, 200, 20, 180, 220, 340);
  light.addColorStop(0, 'rgba(255,190,110,0.22)');
  light.addColorStop(1, 'rgba(255,190,110,0)');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, W, H);

  // ---------- Bottle ----------
  const bx = 165, bw = 128, bodyTop = 190, bodyBot = 470, neckW = 44;
  const cx = bx + bw / 2;

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // body
  roundRect(bx, bodyTop, bw, bodyBot - bodyTop, 14);
  const bodyGrad = ctx.createLinearGradient(bx, 0, bx + bw, 0);
  bodyGrad.addColorStop(0, '#4a1e08');
  bodyGrad.addColorStop(0.08, '#7a3a10');
  bodyGrad.addColorStop(0.35, '#b06018');
  bodyGrad.addColorStop(0.5, '#d08a3a');
  bodyGrad.addColorStop(0.7, '#a45514');
  bodyGrad.addColorStop(0.92, '#6b300c');
  bodyGrad.addColorStop(1, '#3c1705');
  ctx.fillStyle = bodyGrad;
  ctx.fill();

  // shoulder + neck
  ctx.beginPath();
  ctx.moveTo(bx, bodyTop + 40);
  ctx.bezierCurveTo(bx + 8, bodyTop - 30, cx - neckW / 2, bodyTop - 55, cx - neckW / 2, bodyTop - 85);
  ctx.lineTo(cx + neckW / 2, bodyTop - 85);
  ctx.bezierCurveTo(cx + neckW / 2, bodyTop - 55, bx + bw - 8, bodyTop - 30, bx + bw, bodyTop + 40);
  ctx.closePath();
  ctx.fillStyle = bodyGrad;
  ctx.fill();

  // neck highlight
  ctx.save();
  ctx.globalAlpha = 0.5;
  const nh = ctx.createLinearGradient(cx - 22, 0, cx - 6, 0);
  nh.addColorStop(0, 'rgba(0,0,0,0.4)');
  nh.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = nh;
  ctx.fillRect(cx - 22, bodyTop - 85, 16, 85);
  ctx.restore();

  // cap
  roundRect(cx - 26, bodyTop - 128, 52, 46, 6);
  const capGrad = ctx.createLinearGradient(cx - 26, 0, cx + 26, 0);
  capGrad.addColorStop(0, '#1c0e04');
  capGrad.addColorStop(0.4, '#3d2410');
  capGrad.addColorStop(0.6, '#553218');
  capGrad.addColorStop(1, '#170b03');
  ctx.fillStyle = capGrad;
  ctx.fill();
  // cap ridges
  ctx.strokeStyle = 'rgba(0,0,0,0.5)';
  ctx.lineWidth = 1.5;
  for (let i = 1; i < 8; i++) {
    const y = bodyTop - 128 + i * 5.5;
    ctx.beginPath(); ctx.moveTo(cx - 26, y); ctx.lineTo(cx + 26, y); ctx.stroke();
  }
  // wax drip accent
  ctx.fillStyle = '#6e1414';
  ctx.beginPath();
  ctx.moveTo(cx - 26, bodyTop - 92);
  ctx.bezierCurveTo(cx - 30, bodyTop - 70, cx - 14, bodyTop - 60, cx - 22, bodyTop - 40);
  ctx.lineTo(cx - 26, bodyTop - 40);
  ctx.closePath();
  ctx.fill();

  // glass reflections on bottle body
  ctx.save();
  roundRect(bx, bodyTop, bw, bodyBot - bodyTop, 14);
  ctx.clip();
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(bx + 18, bodyTop, 10, bodyBot - bodyTop);
  ctx.globalAlpha = 0.12;
  ctx.fillRect(bx + 40, bodyTop, 4, bodyBot - bodyTop);
  ctx.globalAlpha = 0.10;
  ctx.fillRect(bx + bw - 34, bodyTop, 14, bodyBot - bodyTop);
  ctx.restore();

  // ---------- Label ----------
  const lx = bx + 12, lw = bw - 24, lt = 250, lh = 150;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 2;
  roundRect(lx, lt, lw, lh, 6);
  const lab = ctx.createLinearGradient(lx, lt, lx, lt + lh);
  lab.addColorStop(0, '#f4ead6');
  lab.addColorStop(1, '#dccfae');
  ctx.fillStyle = lab;
  ctx.fill();
  ctx.restore();
  // label border
  roundRect(lx + 5, lt + 5, lw - 10, lh - 10, 4);
  ctx.strokeStyle = '#8a7346';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = 'center';
  // small pig mark
  ctx.fillStyle = '#3a2a14';
  ctx.beginPath();
  ctx.ellipse(cx, lt + 24, 10, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath(); ctx.arc(cx - 10, lt + 22, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + 10, lt + 22, 3, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#26180a';
  ctx.font = 'bold 21px Georgia, serif';
  ctx.fillText('WHISTLEPIG', cx, lt + 58);

  ctx.font = 'italic 10px Georgia, serif';
  ctx.fillStyle = '#5a4520';
  ctx.fillText('SMOKED', cx, lt + 78);

  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillStyle = '#26180a';
  ctx.fillText('BARREL-AGED RYE', cx, lt + 96);

  ctx.strokeStyle = '#5a4520';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(lx + 26, lt + 106); ctx.lineTo(lx + lw - 26, lt + 106); ctx.stroke();

  ctx.font = '9px Georgia, serif';
  ctx.fillStyle = '#5a4520';
  ctx.fillText('SMALL BATCH · 100 PROOF', cx, lt + 122);
  ctx.fillText('CASK STRENGTH', cx, lt + 136);

  // neck tag
  ctx.fillStyle = '#e9dcc0';
  roundRect(cx - 22, bodyTop - 80, 44, 22, 3);
  ctx.fill();
  ctx.fillStyle = '#3a2a14';
  ctx.font = 'bold 8px Georgia, serif';
  ctx.fillText('RYE', cx, bodyTop - 66);

  // bottle base shadow
  const sh = ctx.createRadialGradient(cx, bodyBot + 4, 5, cx, bodyBot + 4, 90);
  sh.addColorStop(0, 'rgba(0,0,0,0.55)');
  sh.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sh;
  ctx.beginPath();
  ctx.ellipse(cx, bodyBot + 6, 90, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // ---------- Whiskey glass helper ----------
  function drawGlass(x, baseY, r) {
    const h = r * 2.1;
    const topY = baseY - h;
    const botR = r * 0.86;
    const fillH = h * 0.62;

    // shadow
    const gs = ctx.createRadialGradient(x, baseY + 3, 2, x, baseY + 3, r * 1.5);
    gs.addColorStop(0, 'rgba(0,0,0,0.5)');
    gs.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gs;
    ctx.beginPath();
    ctx.ellipse(x, baseY + 4, r * 1.5, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // whiskey fill (tumbler shape: narrower at bottom)
    ctx.beginPath();
    ctx.moveTo(x - botR, baseY - 4);
    ctx.lineTo(x - r, topY + (h - fillH));
    ctx.lineTo(x + r, topY + (h - fillH));
    ctx.lineTo(x + botR, baseY - 4);
    ctx.closePath();
    const wg = ctx.createLinearGradient(x - r, 0, x + r, 0);
    wg.addColorStop(0, '#5e2a06');
    wg.addColorStop(0.25, '#b35c0e');
    wg.addColorStop(0.45, '#e89b2e');
    wg.addColorStop(0.65, '#c46f12');
    wg.addColorStop(1, '#4d2104');
    ctx.fillStyle = wg;
    ctx.fill();
    // meniscus
    ctx.strokeStyle = 'rgba(255,220,140,0.6)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x - r + 1, topY + (h - fillH));
    ctx.lineTo(x + r - 1, topY + (h - fillH));
    ctx.stroke();

    // glass walls
    ctx.lineWidth = 2.5;
    const glassCol = 'rgba(220,235,245,0.55)';
    ctx.strokeStyle = glassCol;
    ctx.beginPath();
    ctx.moveTo(x - r, topY);
    ctx.lineTo(x - botR, baseY);
    ctx.moveTo(x + r, topY);
    ctx.lineTo(x + botR, baseY);
    ctx.stroke();
    // thick bottom
    ctx.beginPath();
    ctx.moveTo(x - botR, baseY);
    ctx.lineTo(x + botR, baseY);
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(230,240,250,0.5)';
    ctx.stroke();

    // highlight
    ctx.save();
    ctx.globalAlpha = 0.35;
    const hl = ctx.createLinearGradient(x - r + 6, 0, x - r + 16, 0);
    hl.addColorStop(0, 'rgba(255,255,255,0)');
    hl.addColorStop(0.5, 'rgba(255,255,255,0.9)');
    hl.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = hl;
    ctx.fillRect(x - r + 6, topY + 6, 12, h - 10);
    ctx.restore();
    // small specular dot
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.beginPath();
    ctx.ellipse(x - r + 10, topY + h * 0.45, 3, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    // right rim reflection
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x + r - 5, topY + 8);
    ctx.lineTo(x + botR - 4, baseY - 8);
    ctx.stroke();
  }

  drawGlass(330, 468, 42);
  drawGlass(424, 452, 34);

  // subtle vignette
  const vg = ctx.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 400);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
}