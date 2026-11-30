async function render(stage) {
  const W = 512, H = 512, S = 2;
  const canvas = document.createElement('canvas');
  canvas.width = W * S;
  canvas.height = H * S;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.scale(S, S);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  let _s = 2463534242 >>> 0;
  const rnd = () => {
    _s ^= _s << 13; _s >>>= 0;
    _s ^= _s >>> 17; _s >>>= 0;
    _s ^= _s << 5; _s >>>= 0;
    return _s / 4294967296;
  };
  const rr = (a, b) => a + (b - a) * rnd();

  function softPuff(x, y, rx, ry, alpha, rgb) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, 'rgba(' + rgb + ',' + alpha + ')');
    g.addColorStop(0.45, 'rgba(' + rgb + ',' + (alpha * 0.55) + ')');
    g.addColorStop(0.75, 'rgba(' + rgb + ',' + (alpha * 0.17) + ')');
    g.addColorStop(1, 'rgba(' + rgb + ',0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function cloud(cx, cy, w, h, alpha) {
    const n = 11;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const env = Math.sin(Math.PI * t);
      const x = cx + (t - 0.5) * w;
      const y = cy + (rnd() - 0.5) * h * 0.25;
      const rad = h * (0.45 + 0.55 * env) * rr(0.85, 1.15);
      softPuff(x, y + rad * 0.25, rad * 1.7, rad * 0.85, alpha * 0.5, '255,255,255');
    }
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const env = Math.sin(Math.PI * t);
      const x = cx + (t - 0.5) * w * 0.95;
      const rad = h * (0.3 + 0.45 * env);
      softPuff(x, cy - h * 0.25, rad * 1.5, rad * 0.7, alpha * 0.6, '255,255,255');
      softPuff(x, cy + h * 0.45, rad * 1.6, rad * 0.5, alpha * 0.35, '152,170,192');
    }
  }

  function ridgeY(pts, x) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if (x >= a[0] && x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
    return pts[pts.length - 1][1];
  }

  function fillRange(pts, baseY, topCol, botCol, gradTop) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.lineTo(pts[pts.length - 1][0], baseY);
    ctx.lineTo(pts[0][0], baseY);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, gradTop, 0, baseY);
    g.addColorStop(0, topCol);
    g.addColorStop(1, botCol);
    ctx.fillStyle = g;
    ctx.fill();
  }

  // ============ SKY ============
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0.00, '#1a4a7e');
  sky.addColorStop(0.28, '#4d8ac1');
  sky.addColorStop(0.55, '#8cbad7');
  sky.addColorStop(0.78, '#c2d9e0');
  sky.addColorStop(1.00, '#e3ece4');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 300);

  {
    const g = ctx.createRadialGradient(368, 60, 0, 368, 60, 250);
    g.addColorStop(0, 'rgba(255,252,232,0.95)');
    g.addColorStop(0.10, 'rgba(255,246,205,0.55)');
    g.addColorStop(0.45, 'rgba(255,238,190,0.15)');
    g.addColorStop(1, 'rgba(255,235,180,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, 330);
  }

  cloud(118, 74, 200, 30, 0.90);
  cloud(340, 44, 155, 22, 0.75);
  cloud(438, 118, 175, 25, 0.62);
  cloud(58, 138, 150, 19, 0.50);
  cloud(238, 156, 230, 15, 0.42);
  cloud(-20, 196, 200, 13, 0.34);

  // horizon haze
  {
    const hz = ctx.createLinearGradient(0, 176, 0, 246);
    hz.addColorStop(0, 'rgba(214,229,234,0)');
    hz.addColorStop(1, 'rgba(214,229,234,0.80)');
    ctx.fillStyle = hz;
    ctx.fillRect(0, 176, W, 70);
  }

  // ============ FAR MOUNTAINS ============
  const farPts = [[-10,206],[26,180],[58,194],[92,164],[126,188],[158,170],[196,194],[228,168],
                  [262,190],[296,172],[330,194],[364,176],[398,196],[432,182],[466,198],[500,184],[522,194]];
  fillRange(farPts, 232, '#7d9cb6', '#c2d2da', 150);

  // snow / light on high ridges
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.strokeStyle = 'rgba(240,247,252,0.9)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  let started = false;
  for (let x = 88; x < 240; x += 2) {
    const y = ridgeY(farPts, x);
    if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.beginPath();
  started = false;
  for (let x = 328; x < 420; x += 2) {
    const y = ridgeY(farPts, x);
    if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();

  // ============ MID FORESTED RIDGE ============
  const midPts = [[-10,248],[24,228],[56,240],[88,220],[120,238],[152,224],[184,242],[216,226],
                  [248,242],[280,228],[312,244],[344,230],[376,244],[408,232],[440,246],[472,234],[504,246],[522,238]];
  fillRange(midPts, 252, '#4a6d78', '#7e9b9a', 200);

  // conifer fringe on ridge
  for (let x = -6; x < 520; x += 2.4) {
    const y = ridgeY(midPts, x) + 3.5;
    const h = rr(3, 9.5);
    const w = rr(1.9, 3.4);
    const r = (18 + rnd() * 22) | 0;
    const g = (46 + rnd() * 26) | 0;
    const b = (46 + rnd() * 26) | 0;
    ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.5 + rnd() * 0.4) + ')';
    ctx.beginPath();
    ctx.moveTo(x, y - h);
    ctx.lineTo(x + w, y + 2);
    ctx.lineTo(x - w, y + 2);
    ctx.closePath();
    ctx.fill();
  }

  // ============ VALLEY FOREST ============
  const vg = ctx.createLinearGradient(0, 238, 0, 266);
  vg.addColorStop(0, '#3f6350');
  vg.addColorStop(0.5, '#33513e');
  vg.addColorStop(1, '#24392b');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 238, W, 28);

  for (let i = 0; i < 620; i++) {
    const x = rr(-12, 524);
    const y = rr(240, 266);
    const h = rr(4, 15) * (0.6 + (y - 240) / 40);
    const w = h * rr(0.26, 0.42);
    const l = rr(14, 34);
    ctx.fillStyle = 'hsla(' + rr(120, 155) + ',' + rr(16, 34) + '%,' + l + '%,' + rr(0.35, 0.85) + ')';
    ctx.beginPath();
    ctx.moveTo(x, y - h);
    ctx.lineTo(x + w, y + 1.5);
    ctx.lineTo(x - w, y + 1.5);
    ctx.closePath();
    ctx.fill();
  }

  // ============ LAKE ============
  const lakeTop = 259, lakeBot = 302;
  const lg = ctx.createLinearGradient(0, lakeTop, 0, lakeBot);
  lg.addColorStop(0, '#a9c9d3');
  lg.addColorStop(0.28, '#84b6c7');
  lg.addColorStop(0.68, '#5c96ae');
  lg.addColorStop(1, '#3f7590');
  ctx.fillStyle = lg;
  ctx.fillRect(0, lakeTop, W, lakeBot - lakeTop);

  // reflection of mountains in far water
  {
    const rf = ctx.createLinearGradient(0, lakeTop, 0, lakeTop + 22);
    rf.addColorStop(0, 'rgba(64,98,102,0.45)');
    rf.addColorStop(1, 'rgba(64,98,102,0)');
    ctx.fillStyle = rf;
    ctx.fillRect(0, lakeTop, W, 22);
  }

  // far shore treeline
  for (let i = 0; i < 260; i++) {
    const x = rr(-10, 522);
    const y = lakeTop + 3.5;
    const h = rr(3, 9);
    const w = h * rr(0.3, 0.5);
    ctx.fillStyle = 'hsla(' + rr(125, 155) + ',' + rr(14, 30) + '%,' + rr(12, 26) + '%,' + rr(0.35, 0.85) + ')';
    ctx.beginPath();
    ctx.moveTo(x, y - h);
    ctx.lineTo(x + w, y + 1);
    ctx.lineTo(x - w, y + 1);
    ctx.closePath();
    ctx.fill();
  }

  // shimmer on water
  for (let i = 0; i < 190; i++) {
    const y = rr(lakeTop + 4, lakeBot - 2);
    const t = (y - lakeTop) / (lakeBot - lakeTop);
    const x = rr(-20, 522);
    const len = rr(4, 34) * (0.4 + t);
    ctx.strokeStyle = 'rgba(232,246,250,' + rr(0.05, 0.22) * (1 - t * 0.5) + ')';
    ctx.lineWidth = rr(0.6, 1.6);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y);
    ctx.stroke();
  }
  // sun glitter path
  for (let i = 0; i < 70; i++) {
    const y = rr(lakeTop + 6, lakeBot);
    const x = 360 + rr(-46, 46) * (0.4 + (y - lakeTop) / 40);
    ctx.strokeStyle = 'rgba(255,252,232,' + rr(0.10, 0.5) + ')';
    ctx.lineWidth = rr(0.6, 2);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rr(2, 12), y);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(30,52,50,0.35)';
  ctx.fillRect(0, lakeBot - 2, W, 2);

  // ============ NEAR SHORE ============
  const shoreG = ctx.createLinearGradient(0, 294, 0, 323);
  shoreG.addColorStop(0, '#4d6045');
  shoreG.addColorStop(0.5, '#37482f');
  shoreG.addColorStop(1, '#243020');
  ctx.fillStyle = shoreG;
  ctx.fillRect(0, 294, W, 29);

  for (let i = 0; i < 280; i++) {
    const x = rr(-10, 522), y = rr(296, 322);
    const r = rr(0.8, 3.2);
    ctx.fillStyle = 'hsla(' + rr(70, 120) + ',' + rr(14, 34) + '%,' + rr(9, 30) + '%,' + rr(0.25, 0.8) + ')';
    ctx.beginPath();
    ctx.ellipse(x, y, r * rr(1, 2.2), r, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // ============ DECK ============
  const DECK_Y = 322, VPx = 256, VPy = 250;
  const tF = (DECK_Y - H) / (VPy - H);
  const tones = ['#7f5634', '#8b5f3a', '#734a2b', '#8f6440', '#6d452a', '#835939'];

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, DECK_Y, W, H - DECK_Y);
  ctx.clip();

  ctx.fillStyle = '#6b4a2e';
  ctx.fillRect(0, DECK_Y, W, H - DECK_Y);

  const step = 50;
  for (let i = -22; i < 24; i++) {
    const x0 = i * step, x1 = x0 + step;
    const a = x0 + tF * (VPx - x0);
    const b = x1 + tF * (VPx - x1);

    ctx.beginPath();
    ctx.moveTo(x0, H);
    ctx.lineTo(x1, H);
    ctx.lineTo(b, DECK_Y);
    ctx.lineTo(a, DECK_Y);
    ctx.closePath();

    const base = tones[((i % tones.length) + tones.length) % tones.length];
    const hue = rr(19, 30), sat = rr(28, 46), lit = rr(21, 38);
    const g = ctx.createLinearGradient(0, DECK_Y, 0, H);
    g.addColorStop(0, 'hsl(' + hue + ',' + sat + '%,' + (lit - 7) + '%)');
    g.addColorStop(0.45, 'hsl(' + hue + ',' + sat + '%,' + lit + '%)');
    g.addColorStop(1, 'hsl(' + hue + ',' + sat + '%,' + (lit + 5) + '%)');
    ctx.fillStyle = g;
    ctx.fill();

    // grain streaks
    for (let k = 0; k < 4; k++) {
      const u = rr(0.12, 0.88);
      const bx = x0 + u * step;
      const ex = a + u * (b - a);
      ctx.strokeStyle = 'rgba(0,0,0,' + rr(0.03, 0.1) + ')';
      ctx.lineWidth = rr(0.5, 1.6);
      ctx.beginPath();
      ctx.moveTo(bx, H);
      ctx.lineTo(ex, DECK_Y);
      ctx.stroke();
    }

    // seams
    ctx.strokeStyle = 'rgba(22,12,4,0.42)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x0, H);
    ctx.lineTo(a, DECK_Y);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255,224,186,0.09)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x0 + 1.7, H);
    ctx.lineTo(a + 0.5, DECK_Y);
    ctx.stroke();
  }

  // cross seams
  for (let k = 1; k <= 7; k++) {
    const y = DECK_Y + (H - DECK_Y) * Math.pow(k / 7, 1.9);
    ctx.strokeStyle = 'rgba(0,0,0,0.20)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,230,196,0.06)';
    ctx.beginPath();
    ctx.moveTo(0, y + 1.6);
    ctx.lineTo(W, y + 1.6);
    ctx.stroke();
  }

  // depth darkening near far edge
  {
    const dg = ctx.createLinearGradient(0, DECK_Y, 0, DECK_Y + 70);
    dg.addColorStop(0, 'rgba(18,10,4,0.45)');
    dg.addColorStop(1, 'rgba(18,10,4,0)');
    ctx.fillStyle = dg;
    ctx.fillRect(0, DECK_Y, W, 70);
  }
  ctx.restore();

  ctx.fillStyle = 'rgba(10,6,2,0.55)';
  ctx.fillRect(0, DECK_Y - 2, W, 3);
  ctx.fillStyle = 'rgba(200,170,130,0.25)';
  ctx.fillRect(0, DECK_Y + 1, W, 1);

  // ============ HOT TUB ============
  const cx = 256, cyTop = 402, rx = 142, ry = 52, baseY = 470;

  // shadow
  ctx.save();
  ctx.translate(cx - 26, baseY + 6);
  ctx.scale(1, 0.30);
  const shg = ctx.createRadialGradient(0, 0, 0, 0, 0, rx * 1.3);
  shg.addColorStop(0, 'rgba(0,0,0,0.60)');
  shg.addColorStop(0.6, 'rgba(0,0,0,0.26)');
  shg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = shg;
  ctx.beginPath();
  ctx.arc(0, 0, rx * 1.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // cabinet
  ctx.beginPath();
  ctx.ellipse(cx, cyTop, rx, ry, 0, 0, Math.PI, false);
  ctx.lineTo(cx - rx, baseY);
  ctx.ellipse(cx, baseY, rx, ry * 0.55, 0, Math.PI, 0, true);
  ctx.closePath();
  const cab = ctx.createLinearGradient(cx - rx, 0, cx + rx, 0);
  cab.addColorStop(0.00, '#341d0d');
  cab.addColorStop(0.18, '#5b371d');
  cab.addColorStop(0.44, '#7c4f2b');
  cab.addColorStop(0.72, '#a06c3e');
  cab.addColorStop(0.90, '#7a4c28');
  cab.addColorStop(1.00, '#432611');
  ctx.fillStyle = cab;
  ctx.fill();

  // cabinet vertical shading
  ctx.save();
  ctx.clip();
  const cv = ctx.createLinearGradient(0, cyTop, 0, baseY + ry * 0.55);
  cv.addColorStop(0, 'rgba(255,214,168,0.18)');
  cv.addColorStop(0.35, 'rgba(0,0,0,0)');
  cv.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = cv;
  ctx.fillRect(cx - rx, cyTop - ry, rx * 2, ry * 2 + baseY);

  // cedar slats
  for (let x = cx - rx + 3; x <= cx + rx - 3; x += 11) {
    const u = (x - cx) / rx;
    const s = Math.sqrt(Math.max(0, 1 - u * u));
    const topY = cyTop + ry * s;
    const botY = baseY + ry * 0.55 * s;
    ctx.strokeStyle = 'rgba(26,13,4,0.45)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x, topY + 1);
    ctx.lineTo(x, botY - 1);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,212,164,0.10)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x + 1.8, topY + 2);
    ctx.lineTo(x + 1.8, botY - 2);
    ctx.stroke();
  }
  ctx.restore();

  // badge
  ctx.save();
  const bg = ctx.createLinearGradient(cx - 24, 442, cx + 24, 456);
  bg.addColorStop(0, '#9aa1a6');
  bg.addColorStop(0.4, '#e6eaec');
  bg.addColorStop(0.6, '#c3c9cd');
  bg.addColorStop(1, '#7d858a');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.ellipse(cx, 449, 26, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(40,52,62,0.75)';
  ctx.beginPath();
  ctx.ellipse(cx, 449, 17, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // rim (top surface)
  ctx.beginPath();
  ctx.ellipse(cx, cyTop, rx, ry, 0, 0, Math.PI * 2);
  const rimG = ctx.createLinearGradient(cx - rx, cyTop - ry, cx + rx, cyTop + ry);
  rimG.addColorStop(0.00, '#7c5230');
  rimG.addColorStop(0.35, '#c19a67');
  rimG.addColorStop(0.62, '#e2bb88');
  rimG.addColorStop(0.85, '#b78a5c');
  rimG.addColorStop(1.00, '#7a5230');
  ctx.fillStyle = rimG;
  ctx.fill();

  // rim texture
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, cyTop, rx, ry, 0, 0, Math.PI * 2);
  ctx.clip();
  for (let i = 0; i < 60; i++) {
    const a0 = rr(0, Math.PI * 2);
    const rd = rr(0.82, 1.0);
    ctx.strokeStyle = 'rgba(90,58,28,' + rr(0.05, 0.16) + ')';
    ctx.lineWidth = rr(0.5, 1.4);
    ctx.beginPath();
    ctx.ellipse(cx, cyTop, rx * rd, ry * rd, 0, a0, a0 + rr(0.2, 1.1));
    ctx.stroke();
  }
  ctx.restore();

  // rim outer highlight
  ctx.strokeStyle = 'rgba(255,232,198,0.45)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(cx, cyTop, rx - 0.8, ry - 0.8, 0, -Math.PI * 0.95, Math.PI * 0.15);
  ctx.stroke();

  // ============ WATER ============
  const rxIn = rx - 20, ryIn = ry - 9;
  ctx.beginPath();
  ctx.ellipse(cx, cyTop, rxIn, ryIn, 0, 0, Math.PI * 2);
  const wg = ctx.createLinearGradient(0, cyTop - ryIn, 0, cyTop + ryIn);
  wg.addColorStop(0.00, '#1d5c6d');
  wg.addColorStop(0.32, '#2e8a94');
  wg.addColorStop(0.62, '#55c0be');
  wg.addColorStop(1.00, '#a3e9e1');
  ctx.fillStyle = wg;
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, cyTop, rxIn, ryIn, 0, 0, Math.PI * 2);
  ctx.clip();

  // back wall shadow on water
  const bs = ctx.createLinearGradient(0, cyTop - ryIn, 0, cyTop - ryIn + 20);
  bs.addColorStop(0, 'rgba(3,32,40,0.75)');
  bs.addColorStop(1, 'rgba(3,32,40,0)');
  ctx.fillStyle = bs;
  ctx.fillRect(cx - rxIn, cyTop - ryIn, rxIn * 2, 22);

  // sky reflection
  softPuff(cx - rxIn * 0.15, cyTop + ryIn * 0.35, 70, 22, 0.30, '220,245,250');
  // sun glint
  softPuff(cx + rxIn * 0.46, cyTop + ryIn * 0.10, 34, 13, 0.55, '255,255,240');

  // ripples
  for (let i = 0; i < 18; i++) {
    const t = rnd();
    const ex = rxIn * (0.14 + 0.86 * t) * rr(0.85, 1.15);
    const ey = ryIn * (0.14 + 0.86 * t) * rr(0.85, 1.15);
    ctx.strokeStyle = 'rgba(255,255,255,' + rr(0.04, 0.13) + ')';
    ctx.lineWidth = rr(0.6, 1.8);
    ctx.beginPath();
    ctx.ellipse(cx, cyTop, ex, ey, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // small sparkles
  for (let i = 0; i < 40; i++) {
    const px = cx + rr(-rxIn, rxIn) * 0.95;
    const py = cyTop + rr(-ryIn, ryIn) * 0.9;
    if (((px - cx) / rxIn) ** 2 + ((py - cyTop) / ryIn) ** 2 > 1) continue;
    ctx.fillStyle = 'rgba(255,255,255,' + rr(0.1, 0.5) + ')';
    ctx.beginPath();
    ctx.ellipse(px, py, rr(0.7, 2.4), rr(0.4, 1.1), 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // inner rim edge
  ctx.strokeStyle = 'rgba(12,48,54,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(cx, cyTop, rxIn + 1, ryIn + 1, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(210,255,250,0.25)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(cx, cyTop, rxIn - 1.5, ryIn - 1.5, 0, 0, Math.PI * 2);
  ctx.stroke();

  // ============ STEAM ============
  for (let i = 0; i < 34; i++) {
    const bx = cx + rr(-rxIn * 0.92, rxIn * 0.92);
    const by = cyTop + rr(-ryIn * 0.75, ryIn * 0.6);
    const rise = rr(45, 200);
    const sway = rr(-34, 34);
    const ph = rr(0, 6.28);
    const steps = 6;
    for (let k = 0; k < steps; k++) {
      const t = k / (steps - 1);
      const x = bx + Math.sin(t * 3.2 + ph) * 11 + sway * t * t;
      const y = by - rise * t;
      const r = 6 + 26 * t * rr(0.65, 1.3);
      const a = 0.13 * (1 - t * 0.72) * rr(0.5, 1.25);
      softPuff(x, y, r * 1.7, r, a, '255,255,255');
    }
  }
  // glow above water
  softPuff(cx, cyTop - 6, rxIn * 1.15, 26, 0.10, '235,255,255');

  // ============ TOWEL ============
  ctx.save();
  ctx.translate(64, 478);
  ctx.rotate(-0.07);
  // shadow
  ctx.save();
  ctx.scale(1, 0.35);
  const tg = ctx.createRadialGradient(4, 20, 0, 4, 20, 50);
  tg.addColorStop(0, 'rgba(0,0,0,0.45)');
  tg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = tg;
  ctx.beginPath();
  ctx.arc(4, 20, 50, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const tw = 84, th = 26, tr = 5;
  const tg2 = ctx.createLinearGradient(-tw / 2, -th / 2, tw / 2, th / 2);
  tg2.addColorStop(0, '#f3f1ea');
  tg2.addColorStop(0.5, '#e2dfd4');
  tg2.addColorStop(1, '#c4c2b6');
  ctx.fillStyle = tg2;
  ctx.beginPath();
  ctx.moveTo(-tw / 2 + tr, -th / 2);
  ctx.lineTo(tw / 2 - tr, -th / 2);
  ctx.quadraticCurveTo(tw / 2, -th / 2, tw / 2, -th / 2 + tr);
  ctx.lineTo(tw / 2, th / 2 - tr);
  ctx.quadraticCurveTo(tw / 2, th / 2, tw / 2 - tr, th / 2);
  ctx.lineTo(-tw / 2 + tr, th / 2);
  ctx.quadraticCurveTo(-tw / 2, th / 2, -tw / 2, th / 2 - tr);
  ctx.lineTo(-tw / 2, -th / 2 + tr);
  ctx.quadraticCurveTo(-tw / 2, -th / 2, -tw / 2 + tr, -th / 2);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(70,96,116,0.75)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-tw / 2 + 6, -4);
  ctx.lineTo(tw / 2 - 6, -4);
  ctx.moveTo(-tw / 2 + 6, 5);
  ctx.lineTo(tw / 2 - 6, 5);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-tw / 2 + 4, -th / 2 + 2);
  ctx.lineTo(tw / 2 - 4, -th / 2 + 2);
  ctx.stroke();
  ctx.restore();

  // ============ GRAIN ============
  const nc = document.createElement('canvas');
  nc.width = nc.height = 128;
  const nctx = nc.getContext('2d');
  const id = nctx.createImageData(128, 128);
  for (let i = 0; i < id.data.length; i += 4) {
    const v = 128 + (Math.random() - 0.5) * 210;
    id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
    id.data[i + 3] = 255;
  }
  nctx.putImageData(id, 0, 0);
  const pat = ctx.createPattern(nc, 'repeat');
  ctx.save();
  ctx.globalAlpha = 0.055;
  ctx.globalCompositeOperation = 'overlay';
  ctx.fillStyle = pat;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  // ============ VIGNETTE + GRADE ============
  {
    const warm = ctx.createLinearGradient(0, 300, 0, H);
    warm.addColorStop(0, 'rgba(255,190,120,0.05)');
    warm.addColorStop(1, 'rgba(255,170,90,0.10)');
    ctx.fillStyle = warm;
    ctx.fillRect(0, 300, W, H - 300);
  }
  {
    const vg2 = ctx.createRadialGradient(W * 0.5, H * 0.52, 120, W * 0.5, H * 0.52, 380);
    vg2.addColorStop(0, 'rgba(0,0,0,0)');
    vg2.addColorStop(0.7, 'rgba(0,0,0,0.12)');
    vg2.addColorStop(1, 'rgba(0,0,0,0.38)');
    ctx.fillStyle = vg2;
    ctx.fillRect(0, 0, W, H);
  }
}