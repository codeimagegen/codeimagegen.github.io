async function render(stage) {
  const S = 512;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const canvas = document.createElement('canvas');
  canvas.width = S * dpr;
  canvas.height = S * dpr;
  canvas.style.width = S + 'px';
  canvas.style.height = S + 'px';
  canvas.style.display = 'block';
  canvas.style.borderRadius = '10px';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  let _s = 24681357;
  const rnd = () => { _s = (_s * 1664525 + 1013904223) % 4294967296; return _s / 4294967296; };

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  /* ---------------- SKY ---------------- */
  const sky = ctx.createLinearGradient(0, 0, 0, 360);
  sky.addColorStop(0, '#3d8fc7');
  sky.addColorStop(0.45, '#8ec7e6');
  sky.addColorStop(1, '#e8f4fb');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, S, S);

  const sun = ctx.createRadialGradient(430, 52, 5, 430, 52, 160);
  sun.addColorStop(0, 'rgba(255,250,215,0.95)');
  sun.addColorStop(0.35, 'rgba(255,246,200,0.35)');
  sun.addColorStop(1, 'rgba(255,246,200,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, S, 320);

  function puff(x, y, r, a) {
    const g = ctx.createRadialGradient(x, y, r * 0.08, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,' + a + ')');
    g.addColorStop(0.55, 'rgba(255,255,255,' + (a * 0.5) + ')');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.62, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  puff(92, 64, 62, 0.95); puff(58, 74, 42, 0.75); puff(128, 76, 40, 0.75);
  puff(412, 38, 55, 0.9); puff(380, 48, 34, 0.65); puff(446, 52, 32, 0.65);
  puff(250, 22, 38, 0.45);

  // birds
  ctx.strokeStyle = 'rgba(60,80,95,0.45)';
  ctx.lineWidth = 1.4;
  [[180, 60], [196, 52], [340, 76]].forEach(function (b) {
    ctx.beginPath();
    ctx.moveTo(b[0] - 5, b[1]);
    ctx.quadraticCurveTo(b[0] - 2, b[1] - 4, b[0], b[1]);
    ctx.quadraticCurveTo(b[0] + 2, b[1] - 4, b[0] + 5, b[1]);
    ctx.stroke();
  });

  /* ---------------- DISTANT TREES ---------------- */
  for (let x = -24; x < 540; x += 24) {
    const h = 32 + rnd() * 34;
    const cy = 338 - h * 0.45;
    const g = ctx.createLinearGradient(0, cy - h, 0, 342);
    g.addColorStop(0, '#3f7f49');
    g.addColorStop(1, '#26522e');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x + rnd() * 10, cy, 18 + rnd() * 13, h * 0.58, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  /* ---------------- GROUND ---------------- */
  const grass = ctx.createLinearGradient(0, 330, 0, S);
  grass.addColorStop(0, '#7cbb58');
  grass.addColorStop(0.35, '#5fa544');
  grass.addColorStop(1, '#3b7629');
  ctx.fillStyle = grass;
  ctx.fillRect(0, 334, S, S - 334);

  for (let i = 0; i < 1100; i++) {
    const x = rnd() * S;
    const y = 338 + rnd() * (S - 338);
    const t = (y - 338) / (S - 338);
    const len = 2 + rnd() * 4.5;
    ctx.strokeStyle = rnd() > 0.5
      ? 'rgba(160,215,120,' + (0.18 + t * 0.18) + ')'
      : 'rgba(38,88,28,' + (0.15 + t * 0.22) + ')';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rnd() - 0.5) * 3, y - len);
    ctx.stroke();
  }

  // little flowers
  for (let i = 0; i < 26; i++) {
    const x = rnd() * S;
    const y = 360 + rnd() * (S - 370);
    const c = ['#fdfbf0', '#ffe98a', '#f5a6c0'][Math.floor(rnd() * 3)];
    ctx.fillStyle = c;
    ctx.globalAlpha = 0.75;
    ctx.beginPath();
    ctx.arc(x, y, 1.5 + rnd() * 1.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  /* ---------------- PATH ---------------- */
  ctx.beginPath();
  ctx.moveTo(226, 344);
  ctx.lineTo(288, 344);
  ctx.lineTo(332, S);
  ctx.lineTo(180, S);
  ctx.closePath();
  const pg = ctx.createLinearGradient(0, 344, 0, S);
  pg.addColorStop(0, '#d2c5a9');
  pg.addColorStop(0.6, '#c3b394');
  pg.addColorStop(1, '#a89madd'.replace('madd', '878'));
  ctx.fillStyle = pg;
  ctx.fill();

  for (let i = 0; i < 60; i++) {
    const t = rnd();
    const y = 350 + t * 158;
    const halfW = 31 + t * 52;
    const x = 257 + (rnd() - 0.5) * 2 * halfW * 0.9;
    ctx.fillStyle = 'rgba(150,135,110,' + (0.12 + rnd() * 0.18) + ')';
    ctx.beginPath();
    ctx.ellipse(x, y, 3 + rnd() * 7, 1.5 + rnd() * 3, rnd(), 0, Math.PI * 2);
    ctx.fill();
  }

  /* ---------------- HOUSE SHADOW ---------------- */
  const hs = ctx.createRadialGradient(258, 348, 20, 258, 348, 215);
  hs.addColorStop(0, 'rgba(18,42,12,0.38)');
  hs.addColorStop(1, 'rgba(18,42,12,0)');
  ctx.fillStyle = hs;
  ctx.beginPath();
  ctx.ellipse(258, 348, 215, 34, 0, 0, Math.PI * 2);
  ctx.fill();

  /* ---------------- CHIMNEY ---------------- */
  ctx.fillStyle = '#a9664e';
  ctx.fillRect(330, 114, 34, 62);
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1;
  for (let y = 124; y < 176; y += 8) {
    ctx.beginPath(); ctx.moveTo(330, y); ctx.lineTo(364, y); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.15)';
  for (let x = 338; x < 364; x += 9) {
    ctx.beginPath(); ctx.moveTo(x, 114); ctx.lineTo(x, 176); ctx.stroke();
  }
  ctx.fillStyle = '#8a5340';
  ctx.fillRect(325, 108, 44, 9);

  /* ---------------- WALLS ---------------- */
  const wall = ctx.createLinearGradient(105, 0, 410, 0);
  wall.addColorStop(0, '#fdea90');
  wall.addColorStop(0.32, '#f9dc60');
  wall.addColorStop(0.72, '#efcd48');
  wall.addColorStop(1, '#d5ad35');
  ctx.fillStyle = wall;
  ctx.beginPath();
  ctx.moveTo(105, 344);
  ctx.lineTo(105, 198);
  ctx.lineTo(410, 198);
  ctx.lineTo(410, 344);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.rect(105, 198, 305, 146);
  ctx.clip();
  for (let y = 206; y < 346; y += 11) {
    ctx.strokeStyle = 'rgba(150,110,20,0.17)';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(105, y); ctx.lineTo(410, y); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,235,0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(105, y + 2); ctx.lineTo(410, y + 2); ctx.stroke();
  }
  ctx.restore();

  // ground/foundation
  ctx.fillStyle = '#b7ab97';
  ctx.fillRect(103, 340, 309, 6);

  /* ---------------- ROOF ---------------- */
  ctx.beginPath();
  ctx.moveTo(86, 203);
  ctx.lineTo(257, 91);
  ctx.lineTo(429, 203);
  ctx.closePath();
  const roofG = ctx.createLinearGradient(86, 91, 429, 203);
  roofG.addColorStop(0, '#6f6975');
  roofG.addColorStop(0.5, '#514b58');
  roofG.addColorStop(1, '#38333e');
  ctx.fillStyle = roofG;
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(86, 203);
  ctx.lineTo(257, 91);
  ctx.lineTo(429, 203);
  ctx.closePath();
  ctx.clip();
  for (let i = 0; i < 15; i++) {
    const y = 94 + i * 8;
    ctx.strokeStyle = i % 2 ? 'rgba(0,0,0,0.20)' : 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(460, y); ctx.stroke();
  }
  for (let i = 0; i < 44; i++) {
    const x = 56 + i * 12 + (i % 2) * 6;
    ctx.strokeStyle = 'rgba(0,0,0,0.13)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, 90); ctx.lineTo(x, 212); ctx.stroke();
  }
  // roof sheen
  const sheen = ctx.createLinearGradient(240, 95, 320, 200);
  sheen.addColorStop(0, 'rgba(255,255,255,0.16)');
  sheen.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(86, 91, 350, 115);
  ctx.restore();

  // fascia
  ctx.strokeStyle = '#efe9db';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(88, 203);
  ctx.lineTo(427, 203);
  ctx.stroke();

  const rs = ctx.createLinearGradient(0, 203, 0, 244);
  rs.addColorStop(0, 'rgba(70,45,10,0.34)');
  rs.addColorStop(1, 'rgba(70,45,10,0)');
  ctx.fillStyle = rs;
  ctx.fillRect(105, 203, 305, 42);

  /* ---------------- WINDOWS ---------------- */
  function drawWindow(cx, cy, w, h) {
    const x = cx - w / 2, y = cy - h / 2;
    ctx.fillStyle = '#fdfbf3';
    ctx.fillRect(x - 6, y - 6, w + 12, h + 12);
    ctx.fillStyle = 'rgba(0,0,0,0.10)';
    ctx.fillRect(x - 6, y + h + 6, w + 12, 3);

    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, '#c8e6f4');
    g.addColorStop(0.45, '#8fc2de');
    g.addColorStop(1, '#5a91b6');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);

    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,0.38)';
    ctx.beginPath();
    ctx.moveTo(x - 12, y + h * 0.95);
    ctx.lineTo(x + w * 0.62, y - 12);
    ctx.lineTo(x + w * 0.94, y - 12);
    ctx.lineTo(x - 12, y + h * 1.25);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fillRect(x, y, w, h * 0.22);
    ctx.restore();

    ctx.fillStyle = '#fdfbf3';
    ctx.fillRect(cx - 2.5, y, 5, h);
    ctx.fillRect(x, cy - 2.5, w, 5);

    const sh = ctx.createLinearGradient(0, y, 0, y + 13);
    sh.addColorStop(0, 'rgba(20,40,60,0.35)');
    sh.addColorStop(1, 'rgba(20,40,60,0)');
    ctx.fillStyle = sh;
    ctx.fillRect(x, y, w, 13);

    ctx.fillStyle = '#f2ecdc';
    ctx.fillRect(x - 9, y + h + 6, w + 18, 6);
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.fillRect(x - 9, y + h + 12, w + 18, 3);
  }
  drawWindow(161, 250, 58, 62);
  drawWindow(353, 250, 58, 62);

  /* ---------------- DOOR ---------------- */
  ctx.fillStyle = '#fdfbf3';
  ctx.fillRect(224, 242, 64, 102);
  const dg = ctx.createLinearGradient(231, 0, 281, 0);
  dg.addColorStop(0, '#a84b3b');
  dg.addColorStop(0.6, '#8c3a2e');
  dg.addColorStop(1, '#6b2820');
  ctx.fillStyle = dg;
  ctx.fillRect(231, 249, 50, 95);

  ctx.strokeStyle = 'rgba(0,0,0,0.30)';
  ctx.lineWidth = 2;
  ctx.strokeRect(239, 258, 34, 28);
  ctx.strokeRect(239, 294, 34, 40);
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.strokeRect(240.5, 259.5, 31, 25);

  ctx.fillStyle = '#e8c15a';
  ctx.beginPath(); ctx.arc(275, 300, 3.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.beginPath(); ctx.arc(274, 299, 1.1, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#bdb6a6';
  ctx.fillRect(218, 344, 76, 8);
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.fillRect(218, 352, 76, 3);

  // porch lamp
  ctx.fillStyle = '#e8c15a';
  ctx.beginPath(); ctx.arc(300, 268, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,240,180,0.35)';
  ctx.beginPath(); ctx.arc(300, 268, 9, 0, Math.PI * 2); ctx.fill();

  /* ---------------- BUSHES ---------------- */
  function bush(cx, cy, r) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const bx = cx + Math.cos(a) * r * 0.55;
      const by = cy + Math.sin(a) * r * 0.3;
      const g = ctx.createRadialGradient(bx - r * 0.25, by - r * 0.3, r * 0.08, bx, by, r * 0.9);
      g.addColorStop(0, '#6aac52');
      g.addColorStop(0.6, '#468039');
      g.addColorStop(1, '#2a5c2e');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(bx, by, r * 0.78, r * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  bush(126, 343, 34);
  bush(392, 345, 32);
  bush(304, 348, 20);

  /* ---------------- WOMAN ---------------- */
  const wsh = ctx.createRadialGradient(256, 474, 4, 256, 474, 72);
  wsh.addColorStop(0, 'rgba(18,34,10,0.42)');
  wsh.addColorStop(1, 'rgba(18,34,10,0)');
  ctx.fillStyle = wsh;
  ctx.beginPath();
  ctx.ellipse(256, 474, 72, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  const denim = ctx.createLinearGradient(228, 0, 288, 0);
  denim.addColorStop(0, '#465a82');
  denim.addColorStop(0.4, '#33456b');
  denim.addColorStop(1, '#233050');

  // hips
  ctx.fillStyle = denim;
  ctx.beginPath();
  ctx.moveTo(228, 328);
  ctx.lineTo(284, 328);
  ctx.lineTo(282, 368);
  ctx.lineTo(230, 368);
  ctx.closePath();
  ctx.fill();

  // legs
  ctx.beginPath();
  ctx.moveTo(231, 360);
  ctx.lineTo(254, 360);
  ctx.lineTo(251, 458);
  ctx.lineTo(235, 458);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(258, 360);
  ctx.lineTo(281, 360);
  ctx.lineTo(277, 458);
  ctx.lineTo(261, 458);
  ctx.closePath();
  ctx.fill();

  // denim shading
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(233, 362, 5, 94);
  ctx.fillRect(260, 362, 5, 94);
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(248, 362, 4, 94);

  // shoes
  ctx.fillStyle = '#2b2e37';
  roundRect(229, 454, 29, 19, 7); ctx.fill();
  roundRect(255, 454, 29, 19, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  roundRect(231, 456, 25, 6, 3); ctx.fill();
  roundRect(257, 456, 25, 6, 3); ctx.fill();

  // torso
  const shirt = ctx.createLinearGradient(214, 250, 300, 342);
  shirt.addColorStop(0, '#528cc9');
  shirt.addColorStop(0.5, '#37699f');
  shirt.addColorStop(1, '#20415f');
  ctx.fillStyle = shirt;
  ctx.beginPath();
  ctx.moveTo(219, 254);
  ctx.quadraticCurveTo(256, 237, 293, 254);
  ctx.lineTo(287, 296);
  ctx.lineTo(283, 334);
  ctx.lineTo(229, 334);
  ctx.lineTo(225, 296);
  ctx.closePath();
  ctx.fill();

  // shirt folds
  ctx.strokeStyle = 'rgba(0,0,0,0.16)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(240, 300);
  ctx.quadraticCurveTo(248, 316, 244, 332);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(272, 302);
  ctx.quadraticCurveTo(266, 318, 270, 332);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.moveTo(256, 262);
  ctx.quadraticCurveTo(254, 296, 256, 328);
  ctx.stroke();

  // collar
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.moveTo(243, 250);
  ctx.quadraticCurveTo(256, 262, 269, 250);
  ctx.quadraticCurveTo(256, 254, 243, 250);
  ctx.fill();

  // necklace
  ctx.strokeStyle = 'rgba(232,193,90,0.85)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(256, 252, 7, 0.25, Math.PI - 0.25);
  ctx.stroke();

  // neck
  ctx.fillStyle = '#dda87f';
  ctx.fillRect(247, 222, 18, 28);
  const nsh = ctx.createLinearGradient(0, 222, 0, 244);
  nsh.addColorStop(0, 'rgba(120,70,40,0.45)');
  nsh.addColorStop(1, 'rgba(120,70,40,0)');
  ctx.fillStyle = nsh;
  ctx.fillRect(247, 222, 18, 22);

  // hair back
  const hairG = ctx.createLinearGradient(224, 172, 292, 250);
  hairG.addColorStop(0, '#8d5c36');
  hairG.addColorStop(0.5, '#6b4226');
  hairG.addColorStop(1, '#452818');
  ctx.fillStyle = hairG;
  ctx.beginPath();
  ctx.ellipse(256, 202, 31, 34, 0, 0, Math.PI * 2);
  ctx.fill();

  // face
  const skinG = ctx.createRadialGradient(247, 195, 4, 256, 212, 32);
  skinG.addColorStop(0, '#fce2c8');
  skinG.addColorStop(0.55, '#f1c69f');
  skinG.addColorStop(1, '#d69c74');
  ctx.fillStyle = skinG;
  ctx.beginPath();
  ctx.ellipse(256, 208, 21.5, 25, 0, 0, Math.PI * 2);
  ctx.fill();

  // side hair strands
  ctx.fillStyle = hairG;
  ctx.beginPath();
  ctx.ellipse(231, 220, 8, 27, 0.13, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(281, 220, 8, 27, -0.13, 0, Math.PI * 2);
  ctx.fill();

  // bangs
  ctx.fillStyle = hairG;
  ctx.beginPath();
  ctx.moveTo(234, 201);
  ctx.quadraticCurveTo(237, 175, 256, 175);
  ctx.quadraticCurveTo(275, 175, 278, 201);
  ctx.quadraticCurveTo(271, 189, 256, 189);
  ctx.quadraticCurveTo(241, 189, 234, 201);
  ctx.closePath();
  ctx.fill();

  // hair highlight
  ctx.strokeStyle = 'rgba(255,220,170,0.28)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(240, 182);
  ctx.quadraticCurveTo(250, 177, 262, 180);
  ctx.stroke();

  // eyes
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.ellipse(247, 209, 4.6, 3.4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(265, 209, 4.6, 3.4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a3423';
  ctx.beginPath(); ctx.arc(247.6, 209.4, 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(265.6, 209.4, 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.beginPath(); ctx.arc(246.6, 208.3, 0.95, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(264.6, 208.3, 0.95, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#3a2418';
  ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(247, 209, 4.6, Math.PI * 1.06, Math.PI * 1.94); ctx.stroke();
  ctx.beginPath(); ctx.arc(265, 209, 4.6, Math.PI * 1.06, Math.PI * 1.94); ctx.stroke();

  // eyebrows
  ctx.strokeStyle = 'rgba(92,56,30,0.85)';
  ctx.lineWidth = 1.9;
  ctx.beginPath(); ctx.moveTo(242, 201); ctx.quadraticCurveTo(247, 197.5, 252, 201); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(260, 201); ctx.quadraticCurveTo(265, 197.5, 270, 201); ctx.stroke();

  // nose
  ctx.strokeStyle = 'rgba(178,118,88,0.65)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(256, 211);
  ctx.quadraticCurveTo(254, 216, 257.5, 216);
  ctx.stroke();

  // smile
  ctx.fillStyle = '#a8463f';
  ctx.beginPath();
  ctx.moveTo(247, 221);
  ctx.quadraticCurveTo(256, 231, 265, 221);
  ctx.quadraticCurveTo(256, 224.5, 247, 221);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(249, 221.6);
  ctx.quadraticCurveTo(256, 225.6, 263, 221.6);
  ctx.quadraticCurveTo(256, 223.4, 249, 221.6);
  ctx.closePath();
  ctx.fill();

  // blush
  [[240, 217], [272, 217]].forEach(function (c) {
    const b = ctx.createRadialGradient(c[0], c[1], 1, c[0], c[1], 7.5);
    b.addColorStop(0, 'rgba(236,124,112,0.45)');
    b.addColorStop(1, 'rgba(236,124,112,0)');
    ctx.fillStyle = b;
    ctx.beginPath(); ctx.arc(c[0], c[1], 7.5, 0, Math.PI * 2); ctx.fill();
  });

  // earrings
  ctx.fillStyle = '#e8c15a';
  ctx.beginPath(); ctx.arc(233, 220, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(279, 220, 2.2, 0, Math.PI * 2); ctx.fill();

  /* ---------------- ARMS ---------------- */
  ctx.strokeStyle = '#efc09a';
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.moveTo(222, 258);
  ctx.quadraticCurveTo(186, 292, 150, 272);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(290, 258);
  ctx.quadraticCurveTo(326, 292, 362, 272);
  ctx.stroke();

  // arm shading
  ctx.strokeStyle = 'rgba(180,120,90,0.22)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(220, 265);
  ctx.quadraticCurveTo(188, 296, 154, 278);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(292, 265);
  ctx.quadraticCurveTo(324, 296, 358, 278);
  ctx.stroke();

  // sleeves
  ctx.strokeStyle = '#3d70a4';
  ctx.lineWidth = 20;
  ctx.beginPath(); ctx.moveTo(223, 256); ctx.lineTo(206, 270); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(289, 256); ctx.lineTo(306, 270); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(221, 254); ctx.lineTo(208, 266); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(291, 254); ctx.lineTo(304, 266); ctx.stroke();

  /* ---------------- SIGNS ---------------- */
  function board(cx, cy, w, h, angle, text, color, fs) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);

    ctx.shadowColor = 'rgba(30,20,5,0.35)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 5;
    roundRect(-w / 2, -h / 2, w, h, 7);
    const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.55, '#f8f3e7');
    g.addColorStop(1, '#e2dac8');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    ctx.lineWidth = 4;
    ctx.strokeStyle = '#c3b89f';
    ctx.stroke();

    ctx.strokeStyle = 'rgba(150,140,115,0.13)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      const yy = -h / 2 + 11 + i * (h - 22) / 5;
      ctx.beginPath();
      ctx.moveTo(-w / 2 + 9, yy);
      ctx.lineTo(w / 2 - 9, yy);
      ctx.stroke();
    }

    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold ' + fs + 'px Georgia, "Times New Roman", serif';
    ctx.fillText(text, 0, 1);

    ctx.fillStyle = '#8a8172';
    ctx.beginPath(); ctx.arc(-w / 2 + 10, -h / 2 + 10, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(w / 2 - 10, -h / 2 + 10, 2, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }
  board(99, 246, 104, 88, -0.06, 'BUY', '#1f6b3a', 34);
  board(412, 246, 112, 88, 0.05, 'RENT', '#1d3f7a', 30);

  /* ---------------- HANDS ---------------- */
  function hand(x, y, flip) {
    ctx.save();
    ctx.translate(x, y);
    if (flip) ctx.scale(-1, 1);
    ctx.fillStyle = '#efc09a';
    ctx.beginPath();
    ctx.ellipse(0, 0, 9, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(150,95,65,0.45)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    // fingers
    ctx.strokeStyle = 'rgba(160,105,75,0.55)';
    ctx.lineWidth = 1.3;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-5 + i * 4, -6);
      ctx.lineTo(-6 + i * 4, -10);
      ctx.stroke();
    }
    ctx.restore();
  }
  hand(150, 271, false);
  hand(362, 271, true);

  /* ---------------- GRADE ---------------- */
  const warm = ctx.createLinearGradient(0, 0, 0, S);
  warm.addColorStop(0, 'rgba(255,225,160,0.07)');
  warm.addColorStop(0.6, 'rgba(255,225,160,0)');
  warm.addColorStop(1, 'rgba(40,60,20,0.10)');
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, S, S);

  const vig = ctx.createRadialGradient(256, 240, 150, 256, 260, 380);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(18,28,10,0.30)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, S, S);
}