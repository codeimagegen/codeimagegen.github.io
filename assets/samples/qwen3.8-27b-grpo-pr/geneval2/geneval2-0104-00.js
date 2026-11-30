async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rand = (() => {
    let s = 918273;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function path(points) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
  }

  function glow(x, y, r, color) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Deep moody background
  const bg = ctx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, '#101b22');
  bg.addColorStop(0.45, '#1a272b');
  bg.addColorStop(1, '#080d11');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Soft atmospheric light
  glow(278, 205, 250, 'rgba(104,151,151,0.10)');
  glow(267, 390, 180, 'rgba(235,157,61,0.08)');

  // Subtle wall texture
  for (let i = 0; i < 1800; i++) {
    const x = rand() * W, y = rand() * H;
    const a = rand() * 0.035;
    ctx.fillStyle = `rgba(200,225,220,${a})`;
    ctx.fillRect(x, y, rand() * 1.5, rand() * 1.5);
  }

  // Table surface
  const table = ctx.createLinearGradient(0, 390, 0, 512);
  table.addColorStop(0, '#172024');
  table.addColorStop(0.12, '#242b2b');
  table.addColorStop(1, '#0b1012');
  ctx.fillStyle = table;
  ctx.fillRect(0, 390, 512, 122);

  ctx.fillStyle = 'rgba(210,180,125,0.08)';
  ctx.fillRect(0, 390, 512, 2);

  // Trumpet shadow behind candle
  ctx.save();
  ctx.filter = 'blur(10px)';
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.beginPath();
  ctx.ellipse(285, 355, 175, 28, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Trumpet bell, behind and left
  ctx.save();
  ctx.translate(137, 247);
  ctx.rotate(-0.38);

  // Bell outer glass silhouette
  const bell = ctx.createLinearGradient(-75, -75, 80, 80);
  bell.addColorStop(0, 'rgba(205,245,244,0.38)');
  bell.addColorStop(0.22, 'rgba(80,166,174,0.20)');
  bell.addColorStop(0.55, 'rgba(235,255,250,0.10)');
  bell.addColorStop(0.8, 'rgba(52,117,130,0.28)');
  bell.addColorStop(1, 'rgba(220,255,250,0.42)');
  ctx.fillStyle = bell;
  ctx.beginPath();
  ctx.moveTo(-52, -28);
  ctx.bezierCurveTo(-92, -62, -112, -48, -120, -8);
  ctx.bezierCurveTo(-127, 35, -92, 72, -48, 58);
  ctx.bezierCurveTo(-22, 50, -8, 28, -5, 5);
  ctx.lineTo(-5, -18);
  ctx.bezierCurveTo(-18, -14, -32, -20, -52, -28);
  ctx.closePath();
  ctx.fill();

  // Bell rim
  ctx.strokeStyle = 'rgba(218,255,252,0.72)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(-91, 5, 34, 57, -0.28, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(43,105,120,0.65)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.ellipse(-94, 5, 31, 52, -0.28, 0, Math.PI * 2);
  ctx.stroke();

  // Bell interior
  const inner = ctx.createRadialGradient(-94, 5, 4, -94, 5, 52);
  inner.addColorStop(0, 'rgba(5,25,31,0.75)');
  inner.addColorStop(0.55, 'rgba(35,83,91,0.42)');
  inner.addColorStop(1, 'rgba(170,235,232,0.18)');
  ctx.fillStyle = inner;
  ctx.beginPath();
  ctx.ellipse(-94, 5, 27, 47, -0.28, 0, Math.PI * 2);
  ctx.fill();

  // Bell highlights
  ctx.strokeStyle = 'rgba(255,255,250,0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-112, -25);
  ctx.bezierCurveTo(-126, 5, -112, 42, -88, 53);
  ctx.stroke();
  ctx.restore();

  // Main glass trumpet tubing, curved behind candle
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Outer transparent tube
  ctx.strokeStyle = 'rgba(35,105,120,0.42)';
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.moveTo(103, 218);
  ctx.bezierCurveTo(175, 175, 260, 177, 330, 207);
  ctx.bezierCurveTo(391, 233, 414, 282, 397, 329);
  ctx.bezierCurveTo(385, 363, 350, 375, 321, 359);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(185,244,241,0.35)';
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.moveTo(103, 218);
  ctx.bezierCurveTo(175, 175, 260, 177, 330, 207);
  ctx.bezierCurveTo(391, 233, 414, 282, 397, 329);
  ctx.bezierCurveTo(385, 363, 350, 375, 321, 359);
  ctx.stroke();

  // Bright glass edge
  ctx.strokeStyle = 'rgba(240,255,252,0.72)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(103, 211);
  ctx.bezierCurveTo(178, 168, 263, 170, 335, 201);
  ctx.bezierCurveTo(397, 228, 423, 281, 404, 332);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(31,83,98,0.7)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(103, 226);
  ctx.bezierCurveTo(175, 188, 258, 190, 326, 218);
  ctx.bezierCurveTo(380, 240, 403, 280, 389, 321);
  ctx.stroke();

  // Valve block
  ctx.fillStyle = 'rgba(145,220,220,0.28)';
  ctx.strokeStyle = 'rgba(220,255,252,0.65)';
  ctx.lineWidth = 2;
  ctx.fillRect(247, 177, 72, 58);
  ctx.strokeRect(247, 177, 72, 58);

  // Valves
  for (let i = 0; i < 3; i++) {
    const x = 258 + i * 21;
    const vg = ctx.createLinearGradient(x, 160, x + 10, 240);
    vg.addColorStop(0, 'rgba(245,255,252,0.75)');
    vg.addColorStop(0.4, 'rgba(72,157,166,0.45)');
    vg.addColorStop(1, 'rgba(220,255,250,0.3)');
    ctx.fillStyle = vg;
    ctx.fillRect(x, 164, 11, 78);
    ctx.strokeStyle = 'rgba(235,255,252,0.65)';
    ctx.strokeRect(x, 164, 11, 78);
    ctx.fillStyle = 'rgba(225,255,252,0.55)';
    ctx.fillRect(x - 3, 158, 17, 7);
    ctx.strokeRect(x - 3, 158, 17, 7);
  }

  // Mouthpiece on right
  ctx.strokeStyle = 'rgba(215,255,252,0.65)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(405, 337);
  ctx.bezierCurveTo(432, 347, 449, 342, 462, 329);
  ctx.stroke();
  ctx.fillStyle = 'rgba(205,250,247,0.45)';
  ctx.beginPath();
  ctx.ellipse(466, 326, 8, 14, -0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  // Candle cast shadow
  ctx.save();
  ctx.filter = 'blur(8px)';
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.beginPath();
  ctx.ellipse(286, 462, 72, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Candle body
  const candle = ctx.createLinearGradient(244, 0, 326, 0);
  candle.addColorStop(0, '#b9874e');
  candle.addColorStop(0.12, '#e8c487');
  candle.addColorStop(0.38, '#fff0c4');
  candle.addColorStop(0.68, '#d9ad6e');
  candle.addColorStop(1, '#8d5e35');
  ctx.fillStyle = candle;
  ctx.beginPath();
  ctx.moveTo(247, 292);
  ctx.lineTo(323, 292);
  ctx.lineTo(326, 449);
  ctx.bezierCurveTo(316, 462, 258, 463, 244, 449);
  ctx.closePath();
  ctx.fill();

  // Wax top
  const top = ctx.createRadialGradient(280, 288, 5, 285, 294, 45);
  top.addColorStop(0, '#fff5d0');
  top.addColorStop(0.55, '#dfb675');
  top.addColorStop(1, '#9a683d');
  ctx.fillStyle = top;
  ctx.beginPath();
  ctx.ellipse(285, 293, 39, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Melted wax details
  ctx.fillStyle = 'rgba(255,239,187,0.65)';
  ctx.beginPath();
  ctx.moveTo(253, 294);
  ctx.bezierCurveTo(260, 302, 260, 326, 266, 332);
  ctx.bezierCurveTo(272, 337, 273, 322, 276, 310);
  ctx.lineTo(278, 294);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(151,94,48,0.25)';
  ctx.beginPath();
  ctx.moveTo(307, 296);
  ctx.bezierCurveTo(301, 315, 310, 329, 305, 350);
  ctx.lineTo(316, 348);
  ctx.lineTo(318, 297);
  ctx.closePath();
  ctx.fill();

  // Candle highlight
  const hi = ctx.createLinearGradient(258, 0, 278, 0);
  hi.addColorStop(0, 'rgba(255,255,230,0)');
  hi.addColorStop(0.5, 'rgba(255,255,225,0.55)');
  hi.addColorStop(1, 'rgba(255,255,230,0)');
  ctx.fillStyle = hi;
  ctx.fillRect(256, 305, 24, 135);

  // Wick
  ctx.strokeStyle = '#2b1b12';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(285, 292);
  ctx.quadraticCurveTo(282, 278, 287, 268);
  ctx.stroke();

  // Flame glow
  glow(286, 247, 75, 'rgba(255,157,42,0.22)');
  glow(286, 252, 38, 'rgba(255,210,92,0.35)');

  // Flame outer
  const flame = ctx.createRadialGradient(286, 255, 2, 286, 250, 28);
  flame.addColorStop(0, '#fffde0');
  flame.addColorStop(0.25, '#fff3a0');
  flame.addColorStop(0.6, '#ffae28');
  flame.addColorStop(1, 'rgba(224,74,10,0)');
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.moveTo(286, 274);
  ctx.bezierCurveTo(267, 263, 274, 244, 289, 226);
  ctx.bezierCurveTo(288, 242, 302, 248, 296, 263);
  ctx.bezierCurveTo(293, 271, 290, 274, 286, 274);
  ctx.fill();

  // Flame core
  ctx.fillStyle = '#fffce8';
  ctx.beginPath();
  ctx.moveTo(286, 268);
  ctx.bezierCurveTo(279, 260, 285, 250, 290, 244);
  ctx.bezierCurveTo(294, 255, 292, 263, 286, 268);
  ctx.fill();

  // Foreground warm reflection
  const reflection = ctx.createRadialGradient(286, 455, 0, 286, 455, 80);
  reflection.addColorStop(0, 'rgba(244,166,67,0.18)');
  reflection.addColorStop(1, 'rgba(244,166,67,0)');
  ctx.fillStyle = reflection;
  ctx.fillRect(206, 420, 160, 92);

  // Fine vignette
  const vignette = ctx.createRadialGradient(256, 255, 180, 256, 255, 390);
  vignette.addColorStop(0.55, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}