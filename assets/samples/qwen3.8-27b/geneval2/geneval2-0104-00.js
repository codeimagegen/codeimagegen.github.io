async function render(stage) {
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';
  stage.style.background = '#000';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.position = 'absolute';
  canvas.style.top = '0';
  canvas.style.left = '0';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ---- Background: dark room with warm candle glow ----
  // deep base
  const bgGrad = ctx.createRadialGradient(350, 330, 20, 256, 256, 380);
  bgGrad.addColorStop(0, '#3a2410');
  bgGrad.addColorStop(0.35, '#1e1206');
  bgGrad.addColorStop(0.7, '#0c0704');
  bgGrad.addColorStop(1, '#050302');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 512);

  // subtle wall texture noise
  ctx.globalAlpha = 0.04;
  for (let i = 0; i < 2000; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? '#fff' : '#000';
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 1, 1);
  }
  ctx.globalAlpha = 1;

  // ---- Candle (behind the trumpet, to the right) ----
  const cx = 350, cyBase = 390; // candle center x, base y
  const candleW = 34, candleH = 120;
  const candleTop = cyBase - candleH;

  // candle body with warm gradient
  const bodyGrad = ctx.createLinearGradient(cx - candleW/2, 0, cx + candleW/2, 0);
  bodyGrad.addColorStop(0, '#e8d3a8');
  bodyGrad.addColorStop(0.3, '#fdf6e3');
  bodyGrad.addColorStop(0.5, '#fffdf7');
  bodyGrad.addColorStop(0.7, '#fdf6e3');
  bodyGrad.addColorStop(1, '#d9c293');
  ctx.fillStyle = bodyGrad;
  // rounded candle
  ctx.beginPath();
  ctx.moveTo(cx - candleW/2, cyBase);
  ctx.lineTo(cx - candleW/2, candleTop + 6);
  ctx.quadraticCurveTo(cx - candleW/2, candleTop, cx, candleTop);
  ctx.quadraticCurveTo(cx + candleW/2, candleTop, cx + candleW/2, candleTop + 6);
  ctx.lineTo(cx + candleW/2, cyBase);
  ctx.closePath();
  ctx.fill();

  // wax drips
  ctx.fillStyle = '#f5ead0';
  const drips = [[cx-candleW/2+4, 0, 22],[cx-candleW/2+9, 0, 14],[cx+candleW/2-5, 0, 30],[cx+candleW/2-10, 0, 18]];
  drips.forEach(([x,off,len])=>{
    ctx.beginPath();
    ctx.moveTo(x, candleTop+4);
    ctx.quadraticCurveTo(x+3, candleTop+len, x, candleTop+len+4);
    ctx.quadraticCurveTo(x-3, candleTop+len, x-1, candleTop+4);
    ctx.fill();
  });

  // candle rim ellipse
  ctx.strokeStyle = 'rgba(150,110,60,0.4)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(cx, candleTop, candleW/2, 5, 0, 0, Math.PI*2);
  ctx.stroke();

  // wick
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, candleTop);
  ctx.quadraticCurveTo(cx+2, candleTop-8, cx-1, candleTop-14);
  ctx.stroke();

  // Flame (drawn after glow base)
  const flameBase = candleTop - 12;
  const flameH = 46;

  // outer warm glow (additive)
  ctx.globalCompositeOperation = 'lighter';
  const glow = ctx.createRadialGradient(cx, flameBase - flameH/2, 5, cx, flameBase - flameH/2, 180);
  glow.addColorStop(0, 'rgba(255,180,80,0.55)');
  glow.addColorStop(0.3, 'rgba(255,140,50,0.25)');
  glow.addColorStop(0.7, 'rgba(200,80,20,0.06)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 512);
  ctx.globalCompositeOperation = 'source-over';

  // outer flame (orange)
  ctx.beginPath();
  const fw = 16;
  ctx.moveTo(cx, flameBase - flameH);
  ctx.quadraticCurveTo(cx + fw, flameBase - flameH*0.45, cx + fw*0.7, flameBase - flameH*0.15);
  ctx.quadraticCurveTo(cx + fw*0.5, flameBase, cx, flameBase + 2);
  ctx.quadraticCurveTo(cx - fw*0.5, flameBase, cx - fw*0.7, flameBase - flameH*0.15);
  ctx.quadraticCurveTo(cx - fw, flameBase - flameH*0.45, cx, flameBase - flameH);
  ctx.fill();
  const fGrad = ctx.createLinearGradient(0, flameBase - flameH, 0, flameBase);
  fGrad.addColorStop(0, 'rgba(255,120,30,0.95)');
  fGrad.addColorStop(0.5, 'rgba(255,160,50,0.95)');
  fGrad.addColorStop(1, 'rgba(255,220,150,0.9)');
  ctx.fillStyle = fGrad;
  ctx.fill();

  // inner flame (bright yellow/white)
  ctx.beginPath();
  const iw = fw*0.55;
  ctx.moveTo(cx, flameBase - flameH*0.72);
  ctx.quadraticCurveTo(cx + iw, flameBase - flameH*0.3, cx + iw*0.6, flameBase - flameH*0.08);
  ctx.quadraticCurveTo(cx + iw*0.4, flameBase, cx, flameBase + 1);
  ctx.quadraticCurveTo(cx - iw*0.4, flameBase, cx - iw*0.6, flameBase - flameH*0.08);
  ctx.quadraticCurveTo(cx - iw, flameBase - flameH*0.3, cx, flameBase - flameH*0.72);
  const iGrad = ctx.createLinearGradient(0, flameBase - flameH*0.72, 0, flameBase);
  iGrad.addColorStop(0, 'rgba(255,255,240,0.9)');
  iGrad.addColorStop(0.5, 'rgba(255,230,140,0.95)');
  iGrad.addColorStop(1, 'rgba(255,200,90,0.85)');
  ctx.fillStyle = iGrad;
  ctx.fill();

  // blue base of flame
  ctx.beginPath();
  ctx.ellipse(cx, flameBase, fw*0.5, 4, 0, 0, Math.PI*2);
  ctx.fillStyle = 'rgba(90,150,255,0.5)';
  ctx.fill();

  // light hitting the candle top
  ctx.globalCompositeOperation = 'lighter';
  ctx.beginPath();
  ctx.ellipse(cx, candleTop, candleW/2*1.05, 7, 0, 0, Math.PI*2);
  const topLight = ctx.createRadialGradient(cx, candleTop, 2, cx, candleTop, candleW/2);
  topLight.addColorStop(0, 'rgba(255,240,200,0.6)');
  topLight.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = topLight;
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';

  // candle saucer / holder
  ctx.fillStyle = 'rgba(60,40,20,0.8)';
  ctx.beginPath();
  ctx.ellipse(cx, cyBase, candleW*0.9, 8, 0, 0, Math.PI*2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,200,120,0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(cx, cyBase - 1, candleW*0.9, 8, 0, Math.PI, Math.PI*2);
  ctx.stroke();

  // ---- Glass Trumpet (in front, left-center, tilted) ----
  // We'll draw a trumpet with a semi-transparent glass body so candle light shows through.
  ctx.save();
  ctx.translate(200, 300);
  ctx.rotate(-0.35); // tilt

  // helper: draw a flared tube section (glass) between two points
  function drawGlassTube(x0, y0, r0, x1, y1, r1, highlight) {
    const len = Math.hypot(x1-x0, y1-y0);
    const ang = Math.atan2(y1-y0, x1-x0);
    ctx.save();
    ctx.translate(x0, y0);
    ctx.rotate(ang);
    // glass body
    const g = ctx.createLinearGradient(0, -r0, 0, r1);
    g.addColorStop(0, 'rgba(220,235,255,0.10)');
    g.addColorStop(0.2, 'rgba(255,255,255,0.28)');
    g.addColorStop(0.45, 'rgba(255,255,255,0.55)');
    g.addColorStop(0.6, 'rgba(200,220,250,0.20)');
    g.addColorStop(0.85, 'rgba(255,255,255,0.32)');
    g.addColorStop(1, 'rgba(180,200,235,0.10)');
    ctx.beginPath();
    ctx.moveTo(0, -r0);
    ctx.lineTo(len, -r1);
    ctx.lineTo(len, r1);
    ctx.lineTo(0, r0);
    ctx.closePath();
    ctx.fillStyle = g;
    ctx.fill();

    // rim highlight top edge
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, -r0);
    ctx.lineTo(len, -r1);
    ctx.stroke();

    // bright specular streak
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(2, -r0*0.55);
    ctx.lineTo(len-2, -r1*0.55);
    ctx.stroke();

    // rim highlight bottom (subtle)
    ctx.strokeStyle = 'rgba(180,200,235,0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, r0);
    ctx.lineTo(len, r1);
    ctx.stroke();

    ctx.restore();
    return len;
  }

  // Define trumpet geometry in local space (facing right)
  const mouthX = -150, mouthR = 11;
  // first valve section
  const s1x = -60, s1R = 11;
  // after valves to mid
  const s2x = 60, s2R = 13;
  // before bell flare
  const s3x = 130, s3R = 20;
  // bell opening
  const bellX = 240, bellR = 78;

  // main tube segments
  drawGlassTube(mouthX, 0, mouthR, s1x, 0, s1R);
  drawGlassTube(s1x, 0, s1R, s2x, 0, s2R);
  drawGlassTube(s2x, 0, s2R, s3x, 0, s3R);

  // Bell: a flared glass cone with a rim
  ctx.beginPath();
  ctx.moveTo(s3x, -s3R);
  ctx.quadraticCurveTo(bellX - 30, -bellR*0.6, bellX, -bellR);
  ctx.lineTo(bellX, bellR);
  ctx.quadraticCurveTo(bellX - 30, bellR*0.6, s3x, s3R);
  ctx.closePath();
  const bellG = ctx.createLinearGradient(0, -bellR, 0, bellR);
  bellG.addColorStop(0, 'rgba(200,220,255,0.12)');
  bellG.addColorStop(0.25, 'rgba(255,255,255,0.35)');
  bellG.addColorStop(0.5, 'rgba(255,255,255,0.55)');
  bellG.addColorStop(0.75, 'rgba(255,255,255,0.30)');
  bellG.addColorStop(1, 'rgba(180,200,235,0.12)');
  ctx.fillStyle = bellG;
  ctx.fill();

  // bell rim ellipse (front opening) - glass ring
  ctx.beginPath();
  ctx.ellipse(bellX, 0, bellR, bellR*0.32, 0, 0, Math.PI*2);
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(bellX, 0, bellR, bellR*0.32, 0, 0, Math.PI*2);
  ctx.strokeStyle = 'rgba(180,200,235,0.25)';
  ctx.lineWidth = 4;
  ctx.stroke();

  // inner bell highlight arc
  ctx.beginPath();
  ctx.ellipse(bellX - 6, -bellR*0.1, bellR*0.85, bellR*0.22, 0, -Math.PI*0.85, -Math.PI*0.15);
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Valve casing (middle): a wider glass block
  const vx = -20, vw = 60, vh = 46;
  ctx.save();
  const vc = ctx.createLinearGradient(0, -vh/2, 0, vh/2);
  vc.addColorStop(0, 'rgba(200,220,255,0.15)');
  vc.addColorStop(0.3, 'rgba(255,255,255,0.4)');
  vc.addColorStop(0.5, 'rgba(255,255,255,0.55)');
  vc.addColorStop(0.7, 'rgba(255,255,255,0.35)');
  vc.addColorStop(1, 'rgba(180,200,235,0.15)');
  ctx.fillStyle = vc;
  roundRect(ctx, vx, -vh/2, vw, vh, 10);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 1.5;
  roundRect(ctx, vx, -vh/2, vw, vh, 10);
  ctx.stroke();

  // Valve stems (3 vertical glass rods with small caps)
  for (let i = 0; i < 3; i++) {
    const sx = vx + 12 + i * 18;
    const topY = -vh/2 - 26;
    // stem
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, -vh/2 + 6);
    ctx.lineTo(sx, topY + 8);
    ctx.stroke();
    // specular on stem
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(sx-1, -vh/2 + 6);
    ctx.lineTo(sx-1, topY + 8);
    ctx.stroke();
    // button cap (glass)
    ctx.beginPath();
    ctx.ellipse(sx, topY, 8, 4.5, 0, 0, Math.PI*2);
    const capG = ctx.createLinearGradient(0, topY-4, 0, topY+4);
    capG.addColorStop(0, 'rgba(255,255,255,0.6)');
    capG.addColorStop(0.5, 'rgba(255,255,255,0.35)');
    capG.addColorStop(1, 'rgba(180,200,235,0.2)');
    ctx.fillStyle = capG;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();

  // Valve slide loops (small curved tubes near bottom) - subtle
  ctx.strokeStyle = 'rgba(220,235,255,0.3)';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(sx0(s1x), vh/2 + 2);
  // simple U-loop
  ctx.quadraticCurveTo(vx, vh/2 + 30, vx + vw, vh/2 + 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(sx0(s1x), vh/2);
  ctx.quadraticCurveTo(vx, vh/2 + 28, vx + vw, vh/2);
  ctx.stroke();

  // Mouthpiece (left end) - a small glass cup + shank
  ctx.save();
  ctx.translate(mouthX, 0);
  const cupW = 18, cupH = 26;
  ctx.beginPath();
  ctx.moveTo(0, -mouthR);
  ctx.quadraticCurveTo(-cupW, -mouthR-2, -cupW, -mouthR + cupH*0.4);
  ctx.quadraticCurveTo(-cupW, mouthR, 0, mouthR);
  ctx.closePath();
  const cupG = ctx.createLinearGradient(-cupW, 0, 0, 0);
  cupG.addColorStop(0, 'rgba(255,255,255,0.5)');
  cupG.addColorStop(0.5, 'rgba(255,255,255,0.7)');
  cupG.addColorStop(1, 'rgba(200,220,255,0.25)');
  ctx.fillStyle = cupG;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();

  // Big specular highlights across the whole trumpet (streaks)
  ctx.globalCompositeOperation = 'lighter';
  const streak = ctx.createLinearGradient(mouthX, -20, bellX, 20);
  streak.addColorStop(0, 'rgba(255,255,255,0)');
  streak.addColorStop(0.4, 'rgba(255,255,255,0.0)');
  streak.addColorStop(0.6, 'rgba(255,255,255,0.18)');
  streak.addColorStop(0.75, 'rgba(255,255,255,0)');
  streak.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = streak;
  ctx.fillRect(mouthX, -90, bellX - mouthX, 180);
  ctx.globalCompositeOperation = 'source-over';

  // Reflected warm candle light on the glass (right side of bell catches flame)
  ctx.globalCompositeOperation = 'lighter';
  const refl = ctx.createRadialGradient(bellX*0.6, 10, 10, bellX*0.6, 10, 120);
  refl.addColorStop(0, 'rgba(255,160,70,0.35)');
  refl.addColorStop(0.5, 'rgba(255,120,50,0.12)');
  refl.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = refl;
  ctx.fillRect(mouthX - 20, -120, bellX - mouthX + 40, 240);
  ctx.globalCompositeOperation = 'source-over';

  ctx.restore();

  // ---- Ground shadow of trumpet ----
  ctx.save();
  ctx.translate(160, 410);
  ctx.rotate(-0.35);
  const shG = ctx.createRadialGradient(0, 0, 5, 0, 0, 160);
  shG.addColorStop(0, 'rgba(0,0,0,0.5)');
  shG.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = shG;
  ctx.save();
  ctx.scale(1.6, 0.35);
  ctx.beginPath();
  ctx.arc(0, 0, 140, 0, Math.PI*2);
  ctx.fill();
  ctx.restore();
  ctx.restore();

  // warm rim light on the trumpet's right/bottom edge from candle
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = 'rgba(255,150,60,0.25)';
  ctx.lineWidth = 2;
  // draw a few accent arcs near the bell
  ctx.beginPath();
  ctx.arc(300, 300, 70, -0.4, 0.6);
  ctx.stroke();
  ctx.globalCompositeOperation = 'source-over';

  // vignette
  const vg = ctx.createRadialGradient(256, 256, 150, 256, 256, 380);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.6)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, 512, 512);

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function sx0(v){ return v; }
}