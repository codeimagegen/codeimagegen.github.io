async function render(stage) {
  const S = 512;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  canvas.style.borderRadius = '14px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // deterministic RNG so the illustration is stable
  let seed = 987654321;
  const rng = () => {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  /* ---------------- background ---------------- */
  const bg = ctx.createRadialGradient(256, 215, 40, 256, 256, 390);
  bg.addColorStop(0, '#2a5060');
  bg.addColorStop(0.55, '#17323f');
  bg.addColorStop(1, '#0a151c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, S, S);

  const spot = ctx.createRadialGradient(256, 235, 10, 256, 235, 270);
  spot.addColorStop(0, 'rgba(255,240,228,0.12)');
  spot.addColorStop(1, 'rgba(255,240,228,0)');
  ctx.fillStyle = spot;
  ctx.fillRect(0, 0, S, S);

  // faint grain
  for (let i = 0; i < 350; i++) {
    ctx.fillStyle = `rgba(255,255,255,${0.015 + rng() * 0.03})`;
    ctx.fillRect(rng() * S, rng() * S, 1, 1);
  }

  /* ---------------- geometry ---------------- */
  function buildRightLung(p) { // viewer's left = anatomical right lung (larger, 3 lobes)
    if (p.beginPath) p.beginPath();
    p.moveTo(198, 206);
    p.bezierCurveTo(160, 210, 130, 240, 123, 290);
    p.bezierCurveTo(116, 342, 120, 398, 142, 428);
    p.bezierCurveTo(168, 456, 214, 458, 236, 434);
    p.bezierCurveTo(246, 410, 245, 372, 243, 332);
    p.bezierCurveTo(241, 288, 228, 240, 198, 206);
    p.closePath();
  }
  function buildLeftLung(p) { // viewer's right = anatomical left lung, cardiac notch
    if (p.beginPath) p.beginPath();
    p.moveTo(316, 208);
    p.bezierCurveTo(354, 212, 384, 242, 391, 292);
    p.bezierCurveTo(398, 344, 394, 396, 372, 426);
    p.bezierCurveTo(348, 452, 306, 456, 284, 432);
    p.bezierCurveTo(276, 396, 282, 366, 294, 344); // cardiac notch
    p.bezierCurveTo(280, 322, 270, 296, 272, 268);
    p.bezierCurveTo(274, 236, 292, 212, 316, 208);
    p.closePath();
  }
  function buildHeart(p) {
    if (p.beginPath) p.beginPath();
    p.moveTo(262, 302);
    p.bezierCurveTo(236, 280, 210, 302, 212, 332);
    p.bezierCurveTo(214, 364, 240, 394, 262, 412);
    p.bezierCurveTo(284, 394, 310, 364, 312, 332);
    p.bezierCurveTo(314, 302, 288, 280, 262, 302);
    p.closePath();
  }
  const rightLung = new Path2D(); buildRightLung(rightLung);
  const leftLung  = new Path2D(); buildLeftLung(leftLung);
  const heart     = new Path2D(); buildHeart(heart);

  /* ---------------- diaphragm ---------------- */
  const dg = ctx.createLinearGradient(0, 420, 0, S);
  dg.addColorStop(0, '#7c2534');
  dg.addColorStop(1, '#380e19');
  ctx.fillStyle = dg;
  ctx.beginPath();
  ctx.moveTo(0, S);
  ctx.lineTo(0, 488);
  ctx.quadraticCurveTo(256, 406, S, 488);
  ctx.lineTo(S, S);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,190,170,0.15)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 488);
  ctx.quadraticCurveTo(256, 406, S, 488);
  ctx.stroke();

  /* ---------------- heart peeking through the mediastinum ---------------- */
  const hg = ctx.createRadialGradient(252, 320, 10, 262, 350, 110);
  hg.addColorStop(0, '#a63a4c');
  hg.addColorStop(1, '#571626');
  ctx.fillStyle = hg;
  ctx.fill(heart);

  /* ---------------- soft drop shadow of the lungs ---------------- */
  ctx.save();
  ctx.translate(9, 15);
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  if ('filter' in ctx) ctx.filter = 'blur(10px)';
  ctx.fill(rightLung);
  ctx.fill(leftLung);
  ctx.restore();

  /* ---------------- bronchial tree (drawn clipped inside each lung) ---------------- */
  function drawTree(x, y, angle, len, w, depth) {
    if (depth <= 0 || len < 5) return;
    const x2 = x + Math.cos(angle) * len;
    const y2 = y + Math.sin(angle) * len;
    ctx.strokeStyle = `rgba(246,238,228,${Math.max(0.16, 0.82 - depth * 0.105)})`;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(
      x + Math.cos(angle) * len * 0.5 + (rng() - 0.5) * 9,
      y + Math.sin(angle) * len * 0.5 + (rng() - 0.5) * 9,
      x2, y2
    );
    ctx.stroke();
    const branches = depth > 4 ? 2 : (rng() < 0.72 ? 2 : 3);
    const spread = 0.5 + rng() * 0.3;
    for (let i = 0; i < branches; i++) {
      const t = branches === 1 ? 0 : i / (branches - 1) - 0.5;
      const na = angle + t * spread * 2 + (rng() - 0.5) * 0.35;
      drawTree(x2, y2, na, len * (0.66 + rng() * 0.14), Math.max(0.7, w * 0.62), depth - 1);
    }
  }

  function fissure(x1, y1, cx, cy, x2, y2) {
    ctx.strokeStyle = 'rgba(255,205,210,0.22)';
    ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(x1, y1 + 2.4); ctx.quadraticCurveTo(cx, cy + 2.4, x2, y2 + 2.4); ctx.stroke();
    ctx.strokeStyle = 'rgba(96,30,48,0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(cx, cy, x2, y2); ctx.stroke();
  }

  /* ---------------- render one lung ---------------- */
  function renderLung(path, hiX, hiY, treeStart, treeAngle, fissures, medialSide) {
    // base body with pink gradient + glow
    ctx.save();
    ctx.shadowColor = 'rgba(255,120,140,0.30)';
    ctx.shadowBlur = 28;
    const g = ctx.createRadialGradient(hiX, hiY - 20, 20, hiX - 10, hiY + 40, 195);
    g.addColorStop(0, '#f3b6be');
    g.addColorStop(0.45, '#cd6f80');
    g.addColorStop(0.8, '#9c4557');
    g.addColorStop(1, '#7c3346');
    ctx.fillStyle = g;
    ctx.fill(path);
    ctx.restore();

    ctx.save();
    ctx.clip(path);

    // depth: darker toward the base
    let sh = ctx.createLinearGradient(0, 330, 0, 470);
    sh.addColorStop(0, 'rgba(60,15,30,0)');
    sh.addColorStop(1, 'rgba(55,12,28,0.5)');
    ctx.fillStyle = sh;
    ctx.fillRect(0, 0, S, S);

    // mediastinal (inner) edge shadow
    let mg = medialSide === 'right'
      ? ctx.createLinearGradient(200, 0, 252, 0)
      : ctx.createLinearGradient(262, 0, 316, 0);
    if (medialSide === 'right') { mg.addColorStop(0, 'rgba(70,18,34,0)'); mg.addColorStop(1, 'rgba(70,18,34,0.4)'); }
    else { mg.addColorStop(0, 'rgba(70,18,34,0.4)'); mg.addColorStop(1, 'rgba(70,18,34,0)'); }
    ctx.fillStyle = mg;
    ctx.fillRect(0, 0, S, S);

    // top highlight
    let hl = ctx.createRadialGradient(hiX, hiY, 5, hiX, hiY, 115);
    hl.addColorStop(0, 'rgba(255,255,255,0.32)');
    hl.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = hl;
    ctx.fillRect(0, 0, S, S);

    // specular sheen
    let sp = ctx.createRadialGradient(hiX - 8, hiY - 18, 1, hiX - 8, hiY - 18, 34);
    sp.addColorStop(0, 'rgba(255,255,255,0.30)');
    sp.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sp;
    ctx.fillRect(0, 0, S, S);

    // alveolar speckle texture
    for (let i = 0; i < 1200; i++) {
      const x = 90 + rng() * 330, y = 190 + rng() * 285;
      if (!ctx.isPointInPath(path, x, y)) continue;
      const dark = rng() < 0.55;
      ctx.fillStyle = dark
        ? `rgba(110,35,55,${0.05 + rng() * 0.13})`
        : `rgba(255,205,210,${0.05 + rng() * 0.10})`;
      ctx.beginPath();
      ctx.arc(x, y, 0.4 + rng() * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    // mottled patches
    for (let i = 0; i < 40; i++) {
      const x = 100 + rng() * 320, y = 200 + rng() * 265;
      if (!ctx.isPointInPath(path, x, y)) continue;
      const r = 8 + rng() * 24;
      const light = rng() < 0.5;
      const pg = ctx.createRadialGradient(x, y, 1, x, y, r);
      pg.addColorStop(0, light ? 'rgba(255,190,195,0.10)' : 'rgba(115,38,58,0.11)');
      pg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }

    // fissures (lobe boundaries)
    fissures.forEach(f => fissure(f[0], f[1], f[2], f[3], f[4], f[5]));

    // bronchial tree
    drawTree(treeStart[0], treeStart[1], treeAngle, 36, 7, 6);

    // inner edge darkening
    ctx.strokeStyle = 'rgba(70,20,35,0.42)';
    ctx.lineWidth = 16;
    ctx.stroke(path);

    ctx.restore();

    // pleura outline
    ctx.strokeStyle = 'rgba(42,10,20,0.85)';
    ctx.lineWidth = 4;
    ctx.stroke(path);
    ctx.strokeStyle = 'rgba(255,226,230,0.5)';
    ctx.lineWidth = 1.5;
    ctx.stroke(path);
  }

  renderLung(rightLung, 168, 268, [238, 250], Math.PI / 2 + 0.38, [
    [126, 306, 182, 294, 241, 300],   // horizontal fissure
    [232, 252, 186, 305, 138, 400]    // oblique fissure
  ], 'right');

  renderLung(leftLung, 348, 272, [277, 252], Math.PI / 2 - 0.38, [
    [386, 258, 342, 322, 292, 406]    // oblique fissure
  ], 'left');

  /* ---------------- larynx + trachea ---------------- */
  // larynx
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 3;
  const lg = ctx.createLinearGradient(240, 0, 272, 0);
  lg.addColorStop(0, '#c4b0a4');
  lg.addColorStop(0.5, '#ead9cc');
  lg.addColorStop(1, '#ac968a');
  ctx.fillStyle = lg;
  ctx.beginPath();
  ctx.moveTo(243, 30);
  ctx.quadraticCurveTo(241, 8, 256, 7);
  ctx.quadraticCurveTo(271, 8, 269, 30);
  ctx.quadraticCurveTo(268, 36, 256, 36);
  ctx.quadraticCurveTo(244, 36, 243, 30);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(60,35,32,0.6)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // trachea
  const tr = new Path2D();
  tr.moveTo(239, 36);
  tr.quadraticCurveTo(239, 27, 249, 27);
  tr.lineTo(263, 27);
  tr.quadraticCurveTo(273, 27, 273, 36);
  tr.lineTo(269, 204);
  tr.quadraticCurveTo(268, 215, 256, 215);
  tr.quadraticCurveTo(244, 215, 243, 204);
  tr.closePath();

  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  const tg = ctx.createLinearGradient(239, 0, 273, 0);
  tg.addColorStop(0, '#c9b5aa');
  tg.addColorStop(0.5, '#f0e5db');
  tg.addColorStop(1, '#b09a8e');
  ctx.fillStyle = tg;
  ctx.fill(tr);
  ctx.restore();

  // cartilage rings
  ctx.save();
  ctx.clip(tr);
  for (let y = 35; y <= 205; y += 11) {
    const hw = 17 - (y - 27) * (4 / 178);
    ctx.strokeStyle = 'rgba(122,92,86,0.65)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(256 - hw, y);
    ctx.quadraticCurveTo(256, y + 3.5, 256 + hw, y);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(256 - hw, y - 1.6);
    ctx.quadraticCurveTo(256, y + 1.8, 256 + hw, y - 1.6);
    ctx.stroke();
  }
  // posterior membranous wall shading
  ctx.fillStyle = 'rgba(150,110,105,0.22)';
  ctx.fillRect(250, 27, 12, 188);
  ctx.restore();
  ctx.strokeStyle = 'rgba(60,35,32,0.7)';
  ctx.lineWidth = 2;
  ctx.stroke(tr);

  // main bronchi + carina
  function bronchus(x1, y1, cx, cy, x2, y2, w) {
    ctx.strokeStyle = '#cdb9ac';
    ctx.lineWidth = w + 2;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(cx, cy, x2, y2); ctx.stroke();
    const g = ctx.createLinearGradient(x1, y1, x2, y2);
    g.addColorStop(0, '#efe3d8');
    g.addColorStop(1, '#cbb5a8');
    ctx.strokeStyle = g;
    ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(cx, cy, x2, y2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = w * 0.32;
    ctx.beginPath(); ctx.moveTo(x1, y1 - w * 0.22); ctx.quadraticCurveTo(cx, cy - w * 0.22, x2, y2 - w * 0.22); ctx.stroke();
  }
  bronchus(256, 208, 246, 228, 233, 253, 13);
  bronchus(256, 208, 266, 228, 281, 253, 13);

  ctx.fillStyle = '#efe3d8';
  ctx.beginPath();
  ctx.moveTo(249, 205);
  ctx.lineTo(263, 205);
  ctx.lineTo(256, 218);
  ctx.closePath();
  ctx.fill();

  /* ---------------- vignette ---------------- */
  const vg = ctx.createRadialGradient(256, 250, 175, 256, 256, 405);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.5)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, S, S);

  return canvas;
}