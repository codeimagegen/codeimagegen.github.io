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

  function path(points, close = true) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    if (close) ctx.closePath();
  }

  function ellipse(x, y, rx, ry, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }

  // Dark warm studio background
  let bg = ctx.createRadialGradient(270, 210, 20, 256, 256, 420);
  bg.addColorStop(0, '#4a3d35');
  bg.addColorStop(0.45, '#292522');
  bg.addColorStop(1, '#100f0e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle wall texture
  for (let i = 0; i < 1800; i++) {
    const x = rand() * W, y = rand() * H;
    const a = rand() * 0.035;
    ctx.fillStyle = `rgba(255,220,180,${a})`;
    ctx.fillRect(x, y, rand() * 2 + 0.3, rand() * 2 + 0.3);
  }

  // Table surface
  let table = ctx.createLinearGradient(0, 365, 0, 512);
  table.addColorStop(0, '#3a2b22');
  table.addColorStop(0.12, '#241b17');
  table.addColorStop(1, '#0e0c0b');
  ctx.fillStyle = table;
  ctx.fillRect(0, 365, W, 147);

  ctx.fillStyle = 'rgba(255,190,120,0.08)';
  ctx.fillRect(0, 365, W, 2);

  // Trumpet shadow behind candle
  ctx.save();
  ctx.filter = 'blur(14px)';
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.beginPath();
  ctx.ellipse(267, 355, 190, 28, -0.04, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Glass trumpet bell, behind candle
  ctx.save();
  ctx.translate(112, 248);
  ctx.rotate(-0.10);

  // Bell outer silhouette
  let bellGrad = ctx.createLinearGradient(-75, 0, 90, 0);
  bellGrad.addColorStop(0, 'rgba(180,225,235,0.10)');
  bellGrad.addColorStop(0.25, 'rgba(235,250,255,0.28)');
  bellGrad.addColorStop(0.55, 'rgba(100,170,190,0.12)');
  bellGrad.addColorStop(0.82, 'rgba(255,255,255,0.30)');
  bellGrad.addColorStop(1, 'rgba(120,200,220,0.10)');

  ctx.beginPath();
  ctx.moveTo(-78, -58);
  ctx.bezierCurveTo(-45, -52, -20, -38, 8, -22);
  ctx.bezierCurveTo(30, -10, 48, -5, 72, -3);
  ctx.lineTo(72, 3);
  ctx.bezierCurveTo(48, 5, 30, 10, 8, 22);
  ctx.bezierCurveTo(-20, 38, -45, 52, -78, 58);
  ctx.bezierCurveTo(-92, 35, -92, -35, -78, -58);
  ctx.closePath();
  ctx.fillStyle = bellGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(210,245,255,0.65)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Bell opening
  let rim = ctx.createRadialGradient(-78, 0, 5, -78, 0, 62);
  rim.addColorStop(0, 'rgba(8,20,25,0.75)');
  rim.addColorStop(0.55, 'rgba(35,75,85,0.35)');
  rim.addColorStop(0.82, 'rgba(200,245,255,0.45)');
  rim.addColorStop(1, 'rgba(255,255,255,0.75)');
  ellipse(-78, 0, 17, 58, rim, 'rgba(235,255,255,0.8)', 2);

  // Inner bell darkness
  ellipse(-80, 0, 10, 47, 'rgba(8,18,22,0.48)');
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(-78, 0, 14, 53, 0, -1.2, 1.2);
  ctx.stroke();

  // Glass reflections on bell
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-62, -43);
  ctx.bezierCurveTo(-30, -30, 5, -12, 55, -2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(130,220,240,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-60, 42);
  ctx.bezierCurveTo(-20, 25, 15, 10, 58, 2);
  ctx.stroke();

  // Main trumpet tube
  let tube = ctx.createLinearGradient(0, -12, 0, 14);
  tube.addColorStop(0, 'rgba(255,255,255,0.65)');
  tube.addColorStop(0.2, 'rgba(130,210,225,0.25)');
  tube.addColorStop(0.5, 'rgba(255,255,255,0.12)');
  tube.addColorStop(0.8, 'rgba(80,160,180,0.30)');
  tube.addColorStop(1, 'rgba(255,255,255,0.55)');
  ctx.fillStyle = tube;
  ctx.fillRect(55, -8, 245, 16);
  ctx.strokeStyle = 'rgba(220,250,255,0.7)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(55, -8, 245, 16);

  // Lower curved tube
  ctx.strokeStyle = 'rgba(190,240,250,0.55)';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(105, 8);
  ctx.lineTo(105, 48);
  ctx.bezierCurveTo(105, 68, 125, 75, 145, 75);
  ctx.lineTo(245, 75);
  ctx.bezierCurveTo(270, 75, 280, 62, 280, 42);
  ctx.lineTo(280, 8);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(108, 8);
  ctx.lineTo(108, 47);
  ctx.bezierCurveTo(108, 62, 125, 68, 145, 68);
  ctx.lineTo(244, 68);
  ctx.bezierCurveTo(263, 68, 273, 58, 273, 40);
  ctx.lineTo(273, 8);
  ctx.stroke();

  // Valve casings
  for (let i = 0; i < 3; i++) {
    const x = 145 + i * 38;
    let vg = ctx.createLinearGradient(x - 8, 0, x + 9, 0);
    vg.addColorStop(0, 'rgba(80,160,180,0.25)');
    vg.addColorStop(0.35, 'rgba(255,255,255,0.7)');
    vg.addColorStop(0.65, 'rgba(150,225,240,0.3)');
    vg.addColorStop(1, 'rgba(255,255,255,0.55)');
    ctx.fillStyle = vg;
    ctx.fillRect(x - 8, -28, 16, 52);
    ctx.strokeStyle = 'rgba(235,255,255,0.7)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x - 8, -28, 16, 52);

    ctx.fillStyle = 'rgba(220,250,255,0.55)';
    ctx.fillRect(x - 11, -34, 22, 7);
    ctx.strokeStyle = 'rgba(255,255,255,0.7)';
    ctx.strokeRect(x - 11, -34, 22, 7);

    ctx.fillStyle = 'rgba(200,245,255,0.45)';
    ctx.fillRect(x - 3, -48, 6, 14);
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.strokeRect(x - 3, -48, 6, 14);
    ellipse(x, -49, 7, 3, 'rgba(235,255,255,0.6)', 'rgba(255,255,255,0.7)', 1);
  }

  // Mouthpiece
  ctx.fillStyle = 'rgba(200,245,255,0.45)';
  ctx.fillRect(298, -5, 42, 10);
  ctx.strokeStyle = 'rgba(240,255,255,0.7)';
  ctx.strokeRect(298, -5, 42, 10);
  ctx.beginPath();
  ctx.moveTo(340, -8);
  ctx.lineTo(355, -13);
  ctx.lineTo(355, 13);
  ctx.lineTo(340, 8);
  ctx.closePath();
  ctx.fillStyle = 'rgba(180,235,245,0.35)';
  ctx.fill();
  ctx.stroke();

  ctx.restore();

  // Candle cast glow
  ctx.save();
  ctx.filter = 'blur(28px)';
  let glow = ctx.createRadialGradient(270, 245, 5, 270, 245, 145);
  glow.addColorStop(0, 'rgba(255,180,70,0.35)');
  glow.addColorStop(0.5, 'rgba(255,130,40,0.12)');
  glow.addColorStop(1, 'rgba(255,100,20,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(100, 80, 340, 330);
  ctx.restore();

  // Candle shadow
  ctx.save();
  ctx.filter = 'blur(8px)';
  ellipse(270, 438, 72, 14, 'rgba(0,0,0,0.65)');
  ctx.restore();

  // Candle body
  let wax = ctx.createLinearGradient(218, 0, 322, 0);
  wax.addColorStop(0, '#b87838');
  wax.addColorStop(0.12, '#e9a957');
  wax.addColorStop(0.35, '#f5c878');
  wax.addColorStop(0.58, '#d99143');
  wax.addColorStop(0.82, '#a85e2c');
  wax.addColorStop(1, '#714020');

  ctx.beginPath();
  ctx.moveTo(220, 278);
  ctx.bezierCurveTo(220, 267, 238, 260, 270, 260);
  ctx.bezierCurveTo(302, 260, 320, 267, 320, 278);
  ctx.lineTo(320, 425);
  ctx.bezierCurveTo(318, 440, 300, 447, 270, 447);
  ctx.bezierCurveTo(240, 447, 222, 440, 220, 425);
  ctx.closePath();
  ctx.fillStyle = wax;
  ctx.fill();

  // Candle top
  let topWax = ctx.createRadialGradient(265, 273, 5, 270, 278, 55);
  topWax.addColorStop(0, '#f8d995');
  topWax.addColorStop(0.55, '#d99143');
  topWax.addColorStop(1, '#8a4a25');
  ellipse(270, 278, 50, 18, topWax, 'rgba(255,210,130,0.5)', 1);

  // Melted wax rim and drips
  ctx.fillStyle = '#f0b967';
  ctx.beginPath();
  ctx.moveTo(224, 280);
  ctx.bezierCurveTo(232, 286, 238, 284, 244, 281);
  ctx.bezierCurveTo(250, 278, 254, 286, 260, 287);
  ctx.bezierCurveTo(268, 289, 273, 280, 280, 281);
  ctx.bezierCurveTo(290, 283, 294, 290, 302, 285);
  ctx.bezierCurveTo(309, 281, 315, 282, 317, 278);
  ctx.lineTo(317, 294);
  ctx.bezierCurveTo(307, 299, 300, 294, 294, 296);
  ctx.bezierCurveTo(285, 300, 278, 293, 270, 295);
  ctx.bezierCurveTo(258, 298, 252, 291, 244, 294);
  ctx.bezierCurveTo(235, 297, 228, 291, 224, 290);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(255,210,125,0.7)';
  ctx.beginPath();
  ctx.moveTo(232, 286);
  ctx.bezierCurveTo(235, 302, 232, 318, 238, 326);
  ctx.bezierCurveTo(243, 331, 247, 324, 246, 315);
  ctx.lineTo(246, 290);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(298, 288);
  ctx.bezierCurveTo(300, 302, 297, 311, 302, 316);
  ctx.bezierCurveTo(307, 320, 310, 313, 309, 304);
  ctx.lineTo(309, 287);
  ctx.closePath();
  ctx.fill();

  // Wax highlights
  ctx.strokeStyle = 'rgba(255,230,160,0.45)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(238, 302);
  ctx.bezierCurveTo(235, 340, 238, 390, 242, 418);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(100,45,20,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(307, 302);
  ctx.bezierCurveTo(311, 345, 307, 395, 303, 425);
  ctx.stroke();

  // Wick
  ctx.strokeStyle = '#2a1710';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(270, 273);
  ctx.bezierCurveTo(269, 263, 273, 255, 270, 247);
  ctx.stroke();

  // Flame outer glow
  ctx.save();
  ctx.filter = 'blur(10px)';
  ellipse(270, 232, 22, 38, 'rgba(255,150,30,0.35)');
  ctx.restore();

  // Flame
  ctx.beginPath();
  ctx.moveTo(270, 258);
  ctx.bezierCurveTo(252, 244, 263, 228, 273, 211);
  ctx.bezierCurveTo(278, 226, 288, 237, 279, 252);
  ctx.bezierCurveTo(276, 257, 273, 259, 270, 258);
  ctx.closePath();
  let flame = ctx.createLinearGradient(270, 210, 270, 260);
  flame.addColorStop(0, '#fff5b0');
  flame.addColorStop(0.3, '#ffd34a');
  flame.addColorStop(0.7, '#f58a20');
  flame.addColorStop(1, '#c94a12');
  ctx.fillStyle = flame;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(270, 253);
  ctx.bezierCurveTo(264, 244, 270, 235, 274, 228);
  ctx.bezierCurveTo(280, 241, 276, 249, 270, 253);
  ctx.closePath();
  ctx.fillStyle = '#fff8d0';
  ctx.fill();

  // Foreground warm reflection
  let reflection = ctx.createLinearGradient(0, 430, 0, 512);
  reflection.addColorStop(0, 'rgba(255,150,60,0.12)');
  reflection.addColorStop(1, 'rgba(255,100,30,0)');
  ctx.fillStyle = reflection;
  ctx.fillRect(180, 430, 180, 82);

  // Vignette
  let vignette = ctx.createRadialGradient(256, 250, 180, 256, 256, 390);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}