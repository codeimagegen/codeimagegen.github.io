async function render(stage) {
  stage.style.position = 'relative';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const W = 512, H = 512;

  const fract = x => x - Math.floor(x);
  const rnd = i => fract(Math.sin(i * 127.1 + 311.7) * 43758.5453);

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function sparkle(x, y, r, color, glow) {
    ctx.save();
    ctx.shadowColor = glow || '#fff';
    ctx.shadowBlur = r * 1.8;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fill();
    ctx.restore();
  }

  // ---- sky ----
  let g = ctx.createLinearGradient(0, 0, 0, 380);
  g.addColorStop(0, '#5db4e6');
  g.addColorStop(0.55, '#a8dcf0');
  g.addColorStop(1, '#f6e7c1');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 380);

  // sun
  g = ctx.createRadialGradient(72, 66, 4, 72, 66, 72);
  g.addColorStop(0, 'rgba(255,252,230,1)');
  g.addColorStop(0.35, 'rgba(255,236,150,0.9)');
  g.addColorStop(1, 'rgba(255,236,150,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(72, 66, 72, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff6c8';
  ctx.beginPath(); ctx.arc(72, 66, 26, 0, Math.PI * 2); ctx.fill();

  // clouds
  function cloud(x, y, s) {
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    [[0, 0, 26], [22, -8, 20], [-24, -6, 18], [4, -14, 18]].forEach(([dx, dy, r]) => {
      ctx.beginPath();
      ctx.ellipse(x + dx * s, y + dy * s, r * s, r * 0.62 * s, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  cloud(150, 84, 1);
  cloud(392, 58, 0.85);
  cloud(300, 128, 0.6);

  // distant hills
  ctx.fillStyle = '#c9b271';
  ctx.beginPath();
  ctx.moveTo(0, 352);
  ctx.quadraticCurveTo(120, 312, 260, 344);
  ctx.quadraticCurveTo(400, 372, 512, 338);
  ctx.lineTo(512, 400); ctx.lineTo(0, 400);
  ctx.fill();

  // acacia tree
  ctx.save();
  ctx.translate(84, 348);
  ctx.strokeStyle = '#6d5326';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(-4, -26);
  ctx.moveTo(0, -14); ctx.lineTo(10, -26);
  ctx.moveTo(0, -18); ctx.lineTo(-12, -30);
  ctx.stroke();
  ctx.fillStyle = '#5c7a35';
  ctx.beginPath(); ctx.ellipse(0, -34, 34, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-18, -30, 16, 7, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // ---- ground ----
  g = ctx.createLinearGradient(0, 360, 0, H);
  g.addColorStop(0, '#d9b96f');
  g.addColorStop(1, '#9c7434');
  ctx.fillStyle = g;
  ctx.fillRect(0, 360, W, H - 360);

  for (let i = 0; i < 90; i++) {
    const x = rnd(i) * W, y = 372 + rnd(i + 50) * 132;
    const h = 5 + rnd(i + 90) * 9;
    ctx.strokeStyle = `rgba(${90 + rnd(i + 7) * 60 | 0},${110 + rnd(i + 13) * 50 | 0},40,0.7)`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rnd(i + 3) - 0.5) * 6, y - h * 0.6, x + (rnd(i + 5) - 0.5) * 10, y - h);
    ctx.stroke();
  }

  // shadows
  ctx.fillStyle = 'rgba(60,40,10,0.16)';
  ctx.beginPath(); ctx.ellipse(248, 452, 88, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(50,32,8,0.32)';
  ctx.beginPath(); ctx.ellipse(256, 462, 52, 9, 0, 0, Math.PI * 2); ctx.fill();

  // magical glow around dog
  g = ctx.createRadialGradient(256, 392, 10, 256, 392, 115);
  g.addColorStop(0, 'rgba(255,255,225,0.5)');
  g.addColorStop(0.5, 'rgba(255,240,180,0.22)');
  g.addColorStop(1, 'rgba(255,240,180,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(256, 392, 115, 0, Math.PI * 2); ctx.fill();

  // motion streaks behind lion
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineCap = 'round';
  [[150, 150, 70], [130, 185, 90], [155, 220, 60]].forEach(([x, y, len], i) => {
    ctx.lineWidth = 3.5 - i * 0.7;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.5, y - 6, x + len, y - 2);
    ctx.stroke();
  });

  // ---- LION (mid-jump) ----
  ctx.save();
  // tail
  ctx.strokeStyle = '#b97a2e';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(178, 186);
  ctx.quadraticCurveTo(130, 160, 112, 108);
  ctx.stroke();
  ctx.fillStyle = '#6e3f12';
  ctx.beginPath(); ctx.ellipse(110, 100, 9, 14, -0.6, 0, Math.PI * 2); ctx.fill();

  // far legs
  ctx.strokeStyle = '#9c5f1d';
  ctx.lineWidth = 15;
  ctx.beginPath(); ctx.moveTo(196, 208); ctx.quadraticCurveTo(160, 236, 138, 252); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(300, 204); ctx.quadraticCurveTo(340, 228, 366, 244); ctx.stroke();
  ctx.fillStyle = '#7c4a16';
  ctx.beginPath(); ctx.ellipse(136, 254, 11, 8, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(368, 246, 11, 8, 0.4, 0, Math.PI * 2); ctx.fill();

  // body
  const bg = ctx.createRadialGradient(238, 172, 12, 248, 198, 95);
  bg.addColorStop(0, '#e8b264');
  bg.addColorStop(0.6, '#cf8f3d');
  bg.addColorStop(1, '#a5661f');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.ellipse(246, 196, 78, 40, -0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(110,63,18,0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // belly
  ctx.fillStyle = 'rgba(246,222,170,0.85)';
  ctx.beginPath();
  ctx.ellipse(252, 214, 58, 20, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // near legs
  ctx.strokeStyle = '#d29a4a';
  ctx.lineWidth = 17;
  ctx.beginPath(); ctx.moveTo(206, 216); ctx.quadraticCurveTo(168, 248, 146, 266); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(308, 212); ctx.quadraticCurveTo(352, 240, 382, 256); ctx.stroke();
  ctx.fillStyle = '#8a5322';
  ctx.beginPath(); ctx.ellipse(143, 269, 12, 9, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(385, 259, 12, 9, 0.4, 0, Math.PI * 2); ctx.fill();

  // mane (fluffy)
  const mx = 330, my = 158;
  ctx.fillStyle = '#8a4f18';
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(mx + Math.cos(a) * 40, my + Math.sin(a) * 38, 22, 0, Math.PI * 2);
    ctx.fill();
  }
  const mg = ctx.createRadialGradient(mx - 14, my - 16, 8, mx, my, 52);
  mg.addColorStop(0, '#c07c2e');
  mg.addColorStop(1, '#6e3f12');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(mx, my, 46, 0, Math.PI * 2); ctx.fill();

  // face
  const fg = ctx.createRadialGradient(324, 148, 6, 332, 162, 34);
  fg.addColorStop(0, '#eec27f');
  fg.addColorStop(1, '#c98a3f');
  ctx.fillStyle = fg;
  ctx.beginPath(); ctx.arc(332, 162, 29, 0, Math.PI * 2); ctx.fill();

  // ear
  ctx.fillStyle = '#c98a3f';
  ctx.beginPath(); ctx.arc(314, 138, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7a4514';
  ctx.beginPath(); ctx.arc(314, 138, 5.5, 0, Math.PI * 2); ctx.fill();

  // muzzle + nose
  ctx.fillStyle = '#f0d3a0';
  ctx.beginPath(); ctx.ellipse(352, 174, 17, 12, 0.15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#33200e';
  ctx.beginPath();
  ctx.moveTo(362, 166);
  ctx.quadraticCurveTo(370, 168, 369, 174);
  ctx.quadraticCurveTo(366, 179, 360, 176);
  ctx.quadraticCurveTo(358, 170, 362, 166);
  ctx.fill();
  ctx.strokeStyle = 'rgba(60,35,10,0.6)';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(362, 177); ctx.quadraticCurveTo(356, 182, 349, 180); ctx.stroke();

  // eye
  ctx.fillStyle = '#2a1808';
  ctx.beginPath(); ctx.arc(334, 154, 4.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(335.5, 152.5, 1.4, 0, Math.PI * 2); ctx.fill();

  // whiskers
  ctx.strokeStyle = 'rgba(255,240,210,0.7)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(356, 172); ctx.lineTo(374, 168);
  ctx.moveTo(356, 176); ctx.lineTo(375, 177);
  ctx.stroke();
  ctx.restore();

  // ---- DOG (sitting below, sparkling) ----
  ctx.save();
  ctx.translate(256, 0);
  // tail
  ctx.strokeStyle = '#a06a30';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(36, 428); ctx.quadraticCurveTo(58, 414, 62, 392); ctx.stroke();
  ctx.fillStyle = '#8a5a28';
  ctx.beginPath(); ctx.ellipse(62, 388, 7, 10, 0.4, 0, Math.PI * 2); ctx.fill();

  // haunches
  const hg = ctx.createRadialGradient(-10, 408, 8, 0, 428, 42);
  hg.addColorStop(0, '#d9a35e');
  hg.addColorStop(1, '#9c6527');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.ellipse(0, 428, 40, 32, 0, 0, Math.PI * 2); ctx.fill();

  // chest
  ctx.fillStyle = '#e2b273';
  ctx.beginPath(); ctx.ellipse(0, 402, 24, 28, 0, 0, Math.PI * 2); ctx.fill();

  // front legs + paws
  ctx.fillStyle = '#d9a35e';
  roundRect(-14, 412, 11, 42, 5); ctx.fill();
  roundRect(4, 412, 11, 42, 5); ctx.fill();
  ctx.fillStyle = '#e8bd85';
  ctx.beginPath(); ctx.ellipse(-8.5, 454, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(9.5, 454, 9, 6, 0, 0, Math.PI * 2); ctx.fill();

  // head
  const hd = ctx.createRadialGradient(-8, 350, 6, 0, 366, 30);
  hd.addColorStop(0, '#eec088');
  hd.addColorStop(1, '#c08543');
  ctx.fillStyle = hd;
  ctx.beginPath(); ctx.arc(0, 366, 27, 0, Math.PI * 2); ctx.fill();

  // floppy ears
  ctx.fillStyle = '#8a5a28';
  ctx.beginPath(); ctx.ellipse(-22, 352, 9, 16, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(22, 352, 9, 16, -0.5, 0, Math.PI * 2); ctx.fill();

  // muzzle, nose, tongue
  ctx.fillStyle = '#f2d7ae';
  ctx.beginPath(); ctx.ellipse(0, 378, 13, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2e1c0c';
  ctx.beginPath(); ctx.ellipse(0, 372, 5, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e86f7a';
  ctx.beginPath(); ctx.ellipse(0, 388, 5, 7, 0, 0, Math.PI * 2); ctx.fill();

  // eyes
  ctx.fillStyle = '#2a1808';
  ctx.beginPath(); ctx.arc(-10, 360, 3.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(10, 360, 3.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(-9, 358.8, 1.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(11, 358.8, 1.2, 0, Math.PI * 2); ctx.fill();

  // collar + tag
  ctx.strokeStyle = '#c0392b';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(0, 388, 20, 0.35 * Math.PI, 0.65 * Math.PI); ctx.stroke();
  ctx.fillStyle = '#f1c40f';
  ctx.beginPath(); ctx.arc(0, 407, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // ---- sparkles around the dog ----
  const sp = [
    [196, 336, 10], [312, 326, 12], [226, 300, 7], [292, 292, 8],
    [256, 322, 6], [176, 384, 8], [338, 386, 9], [256, 282, 10],
    [206, 420, 6], [306, 424, 7], [330, 356, 6], [186, 352, 6]
  ];
  sp.forEach(([x, y, r], i) => sparkle(x, y, r, i % 3 === 0 ? '#fff7d6' : '#ffffff', '#ffe98a'));

  // floating glitter dots
  for (let i = 0; i < 26; i++) {
    const a = rnd(i + 200) * Math.PI * 2;
    const d = 40 + rnd(i + 300) * 85;
    const x = 256 + Math.cos(a) * d;
    const y = 388 + Math.sin(a) * d * 0.75;
    ctx.fillStyle = `rgba(255,${240 + rnd(i) * 15 | 0},200,${0.4 + rnd(i + 9) * 0.6})`;
    ctx.beginPath(); ctx.arc(x, y, 1 + rnd(i + 400) * 2, 0, Math.PI * 2); ctx.fill();
  }

  // sparkles on the dog itself
  [[244, 400, 5], [270, 396, 4], [256, 356, 5], [232, 420, 4], [282, 424, 4], [256, 440, 4]]
    .forEach(([x, y, r]) => sparkle(x, y, r, '#fffbe8', '#ffffff'));

  // vignette
  g = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(30,20,5,0.22)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}