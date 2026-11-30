async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rand = (() => {
    let s = 918273;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function rect(x, y, w, h, fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
  }

  function ellipse(x, y, rx, ry, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }

  // Warm aged mortar base
  const mortar = ctx.createLinearGradient(0, 0, W, H);
  mortar.addColorStop(0, '#9b6045');
  mortar.addColorStop(.5, '#8d523b');
  mortar.addColorStop(1, '#744331');
  rect(0, 0, W, H, mortar);

  // Brickwork
  const rows = [];
  const brickH = 22;
  for (let r = 0, y = -8; y < H + 30; r++, y += brickH) {
    const offset = r % 2 ? -38 : -5;
    for (let x = offset; x < W + 50; x += 62 + rand() * 14) {
      rows.push({ x, y, w: 54 + rand() * 18, h: brickH - 3 });
    }
  }

  const brickColors = [
    '#a95e42', '#b46a48', '#9d5239', '#c07850', '#8e4935',
    '#b86b4a', '#a3563d', '#c47a52', '#914832', '#aa6044'
  ];

  rows.forEach((b, i) => {
    const c = brickColors[i % brickColors.length];
    const g = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.h);
    g.addColorStop(0, c);
    g.addColorStop(1, i % 3 === 0 ? '#7e402f' : '#8c4734');
    ctx.fillStyle = g;
    ctx.fillRect(b.x, b.y, b.w, b.h);

    ctx.fillStyle = 'rgba(255,210,160,.12)';
    ctx.fillRect(b.x + 1, b.y + 1, b.w - 2, 2);
    ctx.fillStyle = 'rgba(50,20,15,.18)';
    ctx.fillRect(b.x + 1, b.y + b.h - 2, b.w - 2, 2);

    for (let k = 0; k < 5; k++) {
      ctx.fillStyle = `rgba(255,220,180,${.025 + rand() * .04})`;
      ctx.fillRect(b.x + rand() * b.w, b.y + rand() * b.h, 1 + rand() * 3, 1);
    }
  });

  // Mortar seams
  ctx.strokeStyle = 'rgba(75,42,31,.55)';
  ctx.lineWidth = 2;
  for (let y = 0; y < H; y += brickH) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  // Window shadow
  ctx.save();
  ctx.shadowColor = 'rgba(20,12,8,.65)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 6;
  ctx.beginPath();
  ctx.moveTo(374, 407);
  ctx.lineTo(374, 190);
  ctx.arc(421, 190, 47, Math.PI, 0);
  ctx.lineTo(468, 407);
  ctx.closePath();
  ctx.fillStyle = '#3a2a22';
  ctx.fill();
  ctx.restore();

  // Window outer stone trim
  ctx.beginPath();
  ctx.moveTo(367, 410);
  ctx.lineTo(367, 188);
  ctx.arc(421, 188, 54, Math.PI, 0);
  ctx.lineTo(475, 410);
  ctx.closePath();
  ctx.fillStyle = '#c18a62';
  ctx.fill();
  ctx.strokeStyle = '#6e3d2d';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Window glass
  ctx.beginPath();
  ctx.moveTo(378, 402);
  ctx.lineTo(378, 192);
  ctx.arc(421, 192, 43, Math.PI, 0);
  ctx.lineTo(464, 402);
  ctx.closePath();
  const glass = ctx.createLinearGradient(378, 150, 464, 402);
  glass.addColorStop(0, '#293d3d');
  glass.addColorStop(.45, '#172b2c');
  glass.addColorStop(1, '#0d1c20');
  ctx.fillStyle = glass;
  ctx.fill();

  // Interior warm glow
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(378, 402);
  ctx.lineTo(378, 192);
  ctx.arc(421, 192, 43, Math.PI, 0);
  ctx.lineTo(464, 402);
  ctx.closePath();
  ctx.clip();
  const glow = ctx.createRadialGradient(421, 310, 5, 421, 310, 100);
  glow.addColorStop(0, 'rgba(235,166,83,.45)');
  glow.addColorStop(1, 'rgba(235,166,83,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(370, 145, 105, 265);

  // Lattice
  ctx.strokeStyle = 'rgba(194,157,112,.8)';
  ctx.lineWidth = 3;
  for (let x = 350; x < 500; x += 18) {
    ctx.beginPath(); ctx.moveTo(x, 145); ctx.lineTo(x + 100, 410); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 100, 145); ctx.lineTo(x, 410); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(220,185,135,.35)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(421, 150); ctx.lineTo(421, 405); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(376, 285); ctx.lineTo(466, 285); ctx.stroke();
  ctx.restore();

  // Window sill
  ctx.fillStyle = '#d09a6e';
  ctx.fillRect(359, 405, 124, 10);
  ctx.fillStyle = 'rgba(60,30,20,.45)';
  ctx.fillRect(359, 415, 124, 5);

  // Clock cast shadow
  ctx.save();
  ctx.shadowColor = 'rgba(20,12,8,.75)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetX = 8;
  ctx.shadowOffsetY = 10;
  ellipse(207, 267, 143, 143, '#3b2a20');
  ctx.restore();

  // Outer clock rim
  const rim = ctx.createRadialGradient(180, 230, 20, 207, 267, 148);
  rim.addColorStop(0, '#d4a34a');
  rim.addColorStop(.35, '#8c5c22');
  rim.addColorStop(.62, '#c49237');
  rim.addColorStop(.82, '#5e3d1c');
  rim.addColorStop(1, '#3b2818');
  ellipse(207, 260, 145, 145, rim, '#2e2015', 3);

  // Gold beaded rim
  for (let i = 0; i < 48; i++) {
    const a = i / 48 * Math.PI * 2;
    const x = 207 + Math.cos(a) * 132;
    const y = 260 + Math.sin(a) * 132;
    ellipse(x, y, 2.2, 2.2, i % 2 ? '#e2b95c' : '#80551e');
  }

  // Inner face
  const face = ctx.createRadialGradient(175, 220, 10, 207, 260, 125);
  face.addColorStop(0, '#78985a');
  face.addColorStop(.55, '#527344');
  face.addColorStop(1, '#314d35');
  ellipse(207, 260, 121, 121, face, '#d3a847', 4);

  // Face patina
  for (let i = 0; i < 350; i++) {
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(rand()) * 115;
    const x = 207 + Math.cos(a) * r, y = 260 + Math.sin(a) * r;
    ctx.fillStyle = rand() > .5 ? 'rgba(220,235,170,.035)' : 'rgba(20,45,25,.045)';
    ctx.fillRect(x, y, 1 + rand() * 2, 1 + rand() * 2);
  }

  // Tick marks
  for (let i = 0; i < 60; i++) {
    const a = i / 60 * Math.PI * 2 - Math.PI / 2;
    const outer = 111, inner = i % 5 === 0 ? 101 : 106;
    ctx.strokeStyle = i % 5 === 0 ? '#d9b35a' : 'rgba(218,188,105,.65)';
    ctx.lineWidth = i % 5 === 0 ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(207 + Math.cos(a) * inner, 260 + Math.sin(a) * inner);
    ctx.lineTo(207 + Math.cos(a) * outer, 260 + Math.sin(a) * outer);
    ctx.stroke();
  }

  // Roman numerals
  const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 22px Georgia, serif';
  numerals.forEach((n, i) => {
    const a = i / 12 * Math.PI * 2 - Math.PI / 2;
    const x = 207 + Math.cos(a) * 82;
    const y = 260 + Math.sin(a) * 82;
    ctx.fillStyle = 'rgba(30,25,12,.55)';
    ctx.fillText(n, x + 1.5, y + 2);
    ctx.fillStyle = '#e3c36a';
    ctx.fillText(n, x, y);

    // tiny gold ornamental dot
    const dx = Math.cos(a) * 94, dy = Math.sin(a) * 94;
    ellipse(207 + dx, 260 + dy, 1.8, 1.8, '#f0d27a');
  });

  // Center ornament
  ellipse(207, 260, 14, 14, '#a8782b', '#e4bd60', 2);
  ellipse(207, 260, 7, 7, '#4a3218');

  // Hands: roughly 10:10
  function hand(angle, length, width, color) {
    ctx.save();
    ctx.translate(207, 260);
    ctx.rotate(angle);
    ctx.fillStyle = 'rgba(25,20,12,.5)';
    ctx.fillRect(-width / 2 + 2, -length + 3, width, length);
    ctx.fillStyle = color;
    ctx.fillRect(-width / 2, -length, width, length);
    ctx.fillStyle = '#f0d27a';
    ctx.fillRect(-1, -length + 4, 2, length - 8);
    ctx.restore();
  }
  hand(-Math.PI / 3, 62, 7, '#3a2a17');
  hand(Math.PI / 3, 78, 5, '#3a2a17');

  // Second hand
  ctx.save();
  ctx.translate(207, 260);
  ctx.rotate(Math.PI * 1.18);
  ctx.strokeStyle = '#c99d3e';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(0, -91); ctx.stroke();
  ctx.restore();

  ellipse(207, 260, 5, 5, '#d9b052', '#4a3218', 1);

  // Glass reflection
  ctx.save();
  ctx.beginPath();
  ctx.arc(207, 260, 118, 0, Math.PI * 2);
  ctx.clip();
  const shine = ctx.createLinearGradient(110, 145, 285, 350);
  shine.addColorStop(0, 'rgba(255,255,220,.22)');
  shine.addColorStop(.25, 'rgba(255,255,220,.04)');
  shine.addColorStop(.5, 'rgba(255,255,220,0)');
  shine.addColorStop(1, 'rgba(255,255,220,.06)');
  ctx.fillStyle = shine;
  ctx.fillRect(85, 135, 245, 250);
  ctx.restore();

  // Final vignette
  const vignette = ctx.createRadialGradient(256, 256, 180, 256, 256, 390);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(30,15,10,.28)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}