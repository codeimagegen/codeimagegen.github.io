async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const W = 512, H = 512;

  // Background: warm dark room, candle-lit
  const bg = ctx.createRadialGradient(256, 300, 20, 256, 300, 340);
  bg.addColorStop(0, '#4a3826');
  bg.addColorStop(0.4, '#2b2015');
  bg.addColorStop(1, '#0d0a06');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle wall texture
  ctx.globalAlpha = 0.05;
  for (let i = 0; i < 2000; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? '#fff' : '#000';
    ctx.fillRect(Math.random() * W, Math.random() * H, 1, 1);
  }
  ctx.globalAlpha = 1;

  function glow(x, y, r, color, alpha) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = alpha;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  // Ambient candle light glow behind everything
  glow(256, 330, 260, '#ff9a2a', 0.55);

  // ---------- GLASS TRUMPET (behind candle) ----------
  ctx.save();
  ctx.translate(60, -10);

  function glassGrad(x0, y0, x1, y1) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, 'rgba(180,220,235,0.05)');
    g.addColorStop(0.25, 'rgba(220,245,255,0.28)');
    g.addColorStop(0.5, 'rgba(255,190,120,0.22)'); // candle-lit tint
    g.addColorStop(0.75, 'rgba(200,235,250,0.30)');
    g.addColorStop(1, 'rgba(150,190,210,0.06)');
    return g;
  }

  // Bell of trumpet (flared, pointing right)
  const bellPath = new Path2D();
  bellPath.moveTo(300, 190);
  bellPath.bezierCurveTo(370, 185, 415, 165, 432, 140);
  bellPath.bezierCurveTo(442, 175, 448, 215, 442, 255);
  bellPath.bezierCurveTo(438, 290, 428, 320, 418, 345);
  bellPath.bezierCurveTo(405, 318, 380, 300, 345, 295);
  bellPath.bezierCurveTo(320, 292, 305, 293, 300, 292);
  bellPath.closePath();
  ctx.fillStyle = glassGrad(290, 170, 440, 340);
  ctx.fill(bellPath);
  ctx.strokeStyle = 'rgba(230,250,255,0.75)';
  ctx.lineWidth = 2.5;
  ctx.stroke(bellPath);

  // Inner bell rim ellipse (opening facing viewer-ish)
  ctx.beginPath();
  ctx.ellipse(425, 240, 20, 52, 0.06, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(240,252,255,0.85)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,200,130,0.10)';
  ctx.fill();

  // Bell highlight streaks
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(320, 205);
  ctx.bezierCurveTo(370, 198, 405, 190, 420, 185);
  ctx.stroke();
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(325, 270);
  ctx.bezierCurveTo(370, 272, 400, 285, 412, 300);
  ctx.stroke();
  ctx.restore();

  // Main tube (loop of trumpet) — glass body
  const tubeGrad = ctx.createLinearGradient(0, 150, 0, 340);
  tubeGrad.addColorStop(0, 'rgba(190,230,245,0.10)');
  tubeGrad.addColorStop(0.3, 'rgba(235,250,255,0.35)');
  tubeGrad.addColorStop(0.55, 'rgba(255,185,110,0.28)');
  tubeGrad.addColorStop(1, 'rgba(170,210,225,0.12)');

  // Lead pipe: from bell back along top
  ctx.fillStyle = tubeGrad;
  ctx.strokeStyle = 'rgba(230,250,255,0.7)';
  ctx.lineWidth = 2;

  function tube(x0, y0, x1, y1) {
    const r = 11;
    const a = Math.atan2(y1 - y0, x1 - x0);
    ctx.beginPath();
    ctx.arc(x0, y0, r, a + Math.PI / 2, a - Math.PI / 2);
    ctx.arc(x1, y1, r, a - Math.PI / 2, a + Math.PI / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // specular highlight along tube
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    const ox = Math.sin(a) * -4, oy = Math.cos(a) * -4;
    ctx.moveTo(x0 + ox, y0 + oy);
    ctx.lineTo(x1 + ox, y1 + oy);
    ctx.stroke();
    ctx.restore();
  }

  // U-turn helper
  function bend(x, y, r, a0, a1) {
    ctx.beginPath();
    ctx.arc(x, y, r + 11, a0, a1);
    ctx.arc(x, y, Math.max(2, r - 11), a1, a0, true);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Lead pipe from mouthpiece to tuning slide
  tube(60, 245, 200, 245);
  // Tuning slide U bend (left side)
  bend(200, 245, 40, Math.PI / 2, Math.PI * 1.5);
  tube(200, 205, 130, 205);
  bend(130, 205, 0, Math.PI, Math.PI * 2); // small turn at 130,205
  tube(130, 205, 300, 205);
  // Bell-side connection
  tube(300, 205, 300, 210);

  // Lower loop (typical trumpet wrap): down and around
  tube(130, 245, 130, 285);
  bend(130, 285, 30, Math.PI, Math.PI * 2);
  tube(100, 285, 260, 285);
  bend(260, 285, 25, 0, Math.PI);
  tube(235, 310, 300, 310);
  tube(300, 310, 300, 292);

  // Valves (3 glass piston casings)
  for (let i = 0; i < 3; i++) {
    const vx = 165 + i * 42;
    ctx.save();
    const vg = ctx.createLinearGradient(vx - 10, 0, vx + 10, 0);
    vg.addColorStop(0, 'rgba(160,205,220,0.15)');
    vg.addColorStop(0.4, 'rgba(240,252,255,0.45)');
    vg.addColorStop(1, 'rgba(140,185,205,0.12)');
    ctx.fillStyle = vg;
    ctx.beginPath();
    ctx.roundRect(vx - 9, 215, 18, 95, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(235,250,255,0.8)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    // valve cap
    ctx.beginPath();
    ctx.roundRect(vx - 8, 208, 16, 8, 3);
    ctx.fillStyle = 'rgba(250,253,255,0.5)';
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Mouthpiece at left
  ctx.beginPath();
  ctx.ellipse(60, 245, 14, 11, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(245,252,255,0.5)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(235,250,255,0.9)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  tube(46, 245, 30, 245);
  ctx.beginPath();
  ctx.ellipse(28, 245, 7, 9, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(200,235,250,0.35)';
  ctx.fill();
  ctx.stroke();

  // Sparkle highlights on glass
  ctx.save();
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = '#fff';
  function sparkle(x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y - s);
    ctx.quadraticCurveTo(x, y, x + s, y);
    ctx.quadraticCurveTo(x, y, x, y + s);
    ctx.quadraticCurveTo(x, y, x - s, y);
    ctx.quadraticCurveTo(x, y, x, y - s);
    ctx.fill();
  }
  sparkle(215, 235, 7);
  sparkle(250, 280, 5);
  sparkle(370, 210, 6);
  sparkle(190, 250, 4);
  sparkle(415, 290, 5);
  ctx.restore();

  // Refraction caustic on wall from glass
  ctx.save();
  ctx.globalAlpha = 0.08;
  ctx.fillStyle = '#ffd9a0';
  ctx.beginPath();
  ctx.moveTo(430, 150);
  ctx.quadraticCurveTo(500, 200, 470, 320);
  ctx.lineTo(430, 300);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.restore(); // end trumpet

  // ---------- CANDLE (foreground) ----------
  const cx = 256, dripBase = 440;

  // Shadow under candle
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.ellipse(cx, dripBase + 14, 62, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Candle body — ivory wax with drips
  const bodyG = ctx.createLinearGradient(cx - 34, 0, cx + 34, 0);
  bodyG.addColorStop(0, '#7a6242');
  bodyG.addColorStop(0.2, '#d9c295');
  bodyG.addColorStop(0.45, '#f5e6c4');
  bodyG.addColorStop(0.7, '#e8d3a8');
  bodyG.addColorStop(1, '#6e5838');
  ctx.fillStyle = bodyG;

  // Body with wavy drips at top and bottom
  ctx.beginPath();
  ctx.moveTo(cx - 30, 392);
  ctx.lineTo(cx - 30, 200);
  // top edge with drips
  ctx.bezierCurveTo(cx - 30, 186, cx - 20, 178, cx - 12, 180);
  ctx.lineTo(cx - 12, 200);
  ctx.lineTo(cx - 6, 180);
  ctx.lineTo(cx - 6, 208);
  ctx.lineTo(cx + 2, 178);
  ctx.lineTo(cx + 3, 196);
  ctx.lineTo(cx + 10, 182);
  ctx.lineTo(cx + 12, 198);
  ctx.lineTo(cx + 20, 184);
  ctx.bezierCurveTo(cx + 28, 186, cx + 30, 192, cx + 30, 200);
  ctx.lineTo(cx + 30, 392);
  ctx.closePath();
  ctx.fill();

  // Long drips down the side
  ctx.fillStyle = '#f2e2bd';
  ctx.beginPath();
  ctx.moveTo(cx - 30, 210);
  ctx.quadraticCurveTo(cx - 22, 260, cx - 26, 300);
  ctx.lineTo(cx - 18, 300);
  ctx.quadraticCurveTo(cx - 16, 250, cx - 20, 208);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx + 22, 212);
  ctx.quadraticCurveTo(cx + 30, 270, cx + 25, 330);
  ctx.lineTo(cx + 17, 330);
  ctx.quadraticCurveTo(cx + 15, 270, cx + 15, 212);
  ctx.closePath();
  ctx.fill();

  // Wick
  ctx.strokeStyle = '#241a10';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, 186);
  ctx.quadraticCurveTo(cx + 2, 172, cx - 1, 160);
  ctx.stroke();

  // Flame
  const flicker = 0.95 + Math.random() * 0.1;
  glow(cx, 152, 130 * flicker, 'rgba(255,150,40,0.5)', 1);
  const flame = ctx.createRadialGradient(cx, 150, 2, cx, 150, 34 * flicker);
  flame.addColorStop(0, '#fff8e0');
  flame.addColorStop(0.25, '#ffd24a');
  flame.addColorStop(0.6, '#ff8c1a');
  flame.addColorStop(1, 'rgba(255,60,0,0)');
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.ellipse(cx, 148, 13 * flicker, 30 * flicker, 0, 0, Math.PI * 2);
  ctx.fill();
  // inner bright core
  const core = ctx.createRadialGradient(cx - 1, 146, 1, cx - 1, 146, 12);
  core.addColorStop(0, '#ffffff');
  core.addColorStop(0.5, '#ffeeb0');
  core.addColorStop(1, 'rgba(255,200,80,0)');
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.ellipse(cx - 1, 148, 7, 18 * flicker, 0, 0, Math.PI * 2);
  ctx.fill();
  // blue base of flame
  const blue = ctx.createRadialGradient(cx, 162, 0, cx, 162, 9);
  blue.addColorStop(0, 'rgba(90,140,255,0.7)');
  blue.addColorStop(1, 'rgba(90,140,255,0)');
  ctx.fillStyle = blue;
  ctx.beginPath();
  ctx.ellipse(cx, 162, 9, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Melting wax pool at top around wick
  ctx.fillStyle = '#efe0ba';
  ctx.beginPath();
  ctx.ellipse(cx, 190, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Candle holder / dish
  const dishG = ctx.createLinearGradient(0, 385, 0, 455);
  dishG.addColorStop(0, '#5a4520');
  dishG.addColorStop(0.3, '#a07a3a');
  dishG.addColorStop(0.6, '#6e5528');
  dishG.addColorStop(1, '#3d2f16');
  ctx.fillStyle = dishG;
  ctx.beginPath();
  ctx.moveTo(cx - 70, 400);
  ctx.quadraticCurveTo(cx - 80, 415, cx - 62, 428);
  ctx.lineTo(cx + 62, 428);
  ctx.quadraticCurveTo(cx + 80, 415, cx + 70, 400);
  ctx.quadraticCurveTo(cx, 440, cx - 70, 400);
  ctx.closePath();
  ctx.fill();
  // dish rim
  ctx.beginPath();
  ctx.ellipse(cx, 400, 70, 12, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#b8934e';
  ctx.fill();
  ctx.strokeStyle = '#4a3818';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(cx, 400, 52, 7, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#8a6c33';
  ctx.fill();

  // Handle on dish
  ctx.strokeStyle = '#94743a';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(cx + 66, 404);
  ctx.quadraticCurveTo(cx + 100, 415, cx + 92, 435);
  ctx.stroke();
  ctx.strokeStyle = '#5c4720';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Foreground vignette
  const vig = ctx.createRadialGradient(256, 256, 140, 256, 256, 340);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.75)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  // Gentle flame flicker animation
  let t = 0;
  function animate() {
    t += 0.1;
    const f = 1 + Math.sin(t * 3.1) * 0.04 + Math.sin(t * 7.7) * 0.02;
    // redraw flame region only
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);
    ctx.restore();
    // Simple approach: full redraw would be complex; instead overlay subtle flicker glow
    const fg = ctx.createRadialGradient(cx, 152, 5, cx, 152, 110 * f);
    fg.addColorStop(0, `rgba(255,150,40,${0.10 + 0.03 * Math.sin(t * 5)})`);
    fg.addColorStop(1, 'rgba(255,100,0,0)');
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(cx, 152, 115, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    requestAnimationFrame(animate);
  }
  animate();
}