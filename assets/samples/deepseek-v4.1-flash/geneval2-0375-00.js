async function render(stage) {
  const W = 512, H = 512;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const canvas = document.createElement('canvas');
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  /* ---------------- helpers ---------------- */

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const rand = mulberry32(20240613);

  function softShadow(x, y, rx, ry, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, 'rgba(58,44,10,' + alpha + ')');
    g.addColorStop(0.55, 'rgba(58,44,10,' + (alpha * 0.5) + ')');
    g.addColorStop(1, 'rgba(58,44,10,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawLeg(x, tw, bw, topY, c1, c2, hoof) {
    ctx.beginPath();
    ctx.moveTo(x - tw / 2, topY);
    ctx.quadraticCurveTo(x - tw / 2 - 4, topY * 0.5, x - bw / 2, -9);
    ctx.lineTo(x + bw / 2, -9);
    ctx.quadraticCurveTo(x + tw / 2 + 4, topY * 0.5, x + tw / 2, topY);
    ctx.closePath();
    const g = ctx.createLinearGradient(x - tw / 2, 0, x + tw / 2, 0);
    g.addColorStop(0, c2);
    g.addColorStop(0.34, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.fill();

    ctx.fillStyle = hoof;
    ctx.beginPath();
    ctx.moveTo(x - bw / 2, -9);
    ctx.lineTo(x + bw / 2, -9);
    ctx.lineTo(x + bw / 2, -0.5);
    ctx.quadraticCurveTo(x, 1.8, x - bw / 2, -0.5);
    ctx.closePath();
    ctx.fill();
  }

  /* ---------------- shapes ---------------- */

  function zebraSilhouette() {
    const p = new Path2D();
    p.ellipse(0, -86, 52, 32, -0.05, 0, Math.PI * 2);

    const n = new Path2D();
    n.moveTo(30, -118);
    n.quadraticCurveTo(54, -148, 78, -164);
    n.lineTo(100, -150);
    n.quadraticCurveTo(76, -124, 54, -84);
    n.closePath();
    p.addPath(n);

    p.ellipse(90, -156, 21, 13.5, 0.45, 0, Math.PI * 2);
    p.ellipse(112, -144, 15, 9, 0.5, 0, Math.PI * 2);
    return p;
  }

  function dogSilhouette() {
    const p = new Path2D();
    p.ellipse(0, -46, 34, 21, -0.05, 0, Math.PI * 2);

    const n = new Path2D();
    n.moveTo(24, -64);
    n.quadraticCurveTo(34, -80, 46, -86);
    n.lineTo(60, -74);
    n.quadraticCurveTo(46, -62, 40, -34);
    n.closePath();
    p.addPath(n);

    p.ellipse(56, -74, 16, 14, 0.15, 0, Math.PI * 2);
    p.ellipse(74, -66, 13, 8.5, 0.3, 0, Math.PI * 2);
    return p;
  }

  /* ---------------- animals ---------------- */

  function drawZebra(px, py, s, facing) {
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(facing * s, s);

    // legs
    drawLeg(-36, 13, 8, -78, '#C9A43A', '#8C711E', '#3d330e');
    drawLeg(26, 13, 8, -78, '#C9A43A', '#8C711E', '#3d330e');
    drawLeg(-24, 16, 9.5, -78, '#F0CD52', '#A98A26', '#4a3d12');
    drawLeg(40, 16, 9.5, -78, '#F0CD52', '#A98A26', '#4a3d12');

    // tail
    ctx.strokeStyle = '#D8B23A';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-44, -100);
    ctx.quadraticCurveTo(-64, -88, -63, -58);
    ctx.stroke();
    ctx.fillStyle = '#7C6214';
    ctx.beginPath();
    ctx.ellipse(-63, -50, 7, 12, 0.08, 0, Math.PI * 2);
    ctx.fill();

    // body
    const body = zebraSilhouette();
    const zg = ctx.createLinearGradient(0, -185, 0, -40);
    zg.addColorStop(0, '#FDEE97');
    zg.addColorStop(0.35, '#F5D452');
    zg.addColorStop(0.7, '#DFB232');
    zg.addColorStop(1, '#B78E26');

    ctx.save();
    ctx.shadowColor = 'rgba(70,52,8,0.45)';
    ctx.shadowBlur = 9 / s;
    ctx.shadowOffsetY = 2 / s;
    ctx.fillStyle = zg;
    ctx.fill(body);
    ctx.restore();

    // stripes + shading
    ctx.save();
    ctx.clip(body);
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(122,92,14,0.82)';

    for (let i = 0; i < 9; i++) {
      const x = -48 + i * 12;
      ctx.lineWidth = 7.5;
      ctx.beginPath();
      ctx.moveTo(x, -126);
      ctx.bezierCurveTo(x - 10, -104, x + 8, -80, x - 6, -48);
      ctx.stroke();
    }

    const ax = 44, ay = -100, bx = 88, by = -156;
    const dx = bx - ax, dy = by - ay;
    const L = Math.hypot(dx, dy);
    const nx = -(dy / L), ny = dx / L;
    for (let i = 0; i <= 5; i++) {
      const t = i / 5;
      const ccx = ax + dx * t, ccy = ay + dy * t;
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.moveTo(ccx - nx * 18, ccy - ny * 18);
      ctx.lineTo(ccx + nx * 18, ccy + ny * 18);
      ctx.stroke();
    }

    ctx.lineWidth = 5.5;
    ctx.beginPath(); ctx.moveTo(103, -170); ctx.lineTo(93, -150); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(116, -163); ctx.lineTo(106, -143); ctx.stroke();

    const sh = ctx.createLinearGradient(0, -180, 0, -40);
    sh.addColorStop(0, 'rgba(255,255,240,0.22)');
    sh.addColorStop(0.45, 'rgba(255,255,255,0)');
    sh.addColorStop(1, 'rgba(70,50,6,0.38)');
    ctx.fillStyle = sh;
    ctx.fill(body);
    ctx.restore();

    // mane
    ctx.strokeStyle = '#8A6C16';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(30, -122);
    ctx.quadraticCurveTo(54, -152, 78, -168);
    ctx.stroke();
    ctx.strokeStyle = '#C9A32E';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(32, -124);
    ctx.quadraticCurveTo(55, -152, 78, -167);
    ctx.stroke();

    // ears
    ctx.fillStyle = '#D9B63C';
    ctx.beginPath(); ctx.ellipse(82, -172, 6.5, 12, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#C9A32E';
    ctx.beginPath(); ctx.ellipse(95, -174, 6, 10.5, 0.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8A6C16';
    ctx.beginPath(); ctx.ellipse(82, -172, 3, 7, -0.4, 0, Math.PI * 2); ctx.fill();

    // eye
    ctx.fillStyle = '#3b2d08';
    ctx.beginPath(); ctx.ellipse(100, -162, 3.4, 2.8, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath(); ctx.arc(101, -163, 1.1, 0, Math.PI * 2); ctx.fill();

    // nose
    ctx.fillStyle = '#4a3a10';
    ctx.beginPath(); ctx.ellipse(124, -138, 5.5, 4.5, 0.5, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }

  function drawDog(px, py, s, facing) {
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(facing * s, s);

    // legs
    drawLeg(-22, 12, 9, -40, '#E7BF5E', '#A9791F', '#4a3410');
    drawLeg(14, 12, 9, -40, '#E7BF5E', '#A9791F', '#4a3410');
    drawLeg(-12, 13, 9.5, -40, '#F5D375', '#BD8C2A', '#54390f');
    drawLeg(26, 13, 9.5, -40, '#F5D375', '#BD8C2A', '#54390f');

    // tail
    ctx.strokeStyle = '#E7BF5E';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-32, -54);
    ctx.quadraticCurveTo(-52, -66, -50, -90);
    ctx.stroke();
    ctx.fillStyle = '#F7DA84';
    ctx.beginPath(); ctx.ellipse(-50, -92, 6, 8, 0.3, 0, Math.PI * 2); ctx.fill();

    // body
    const body = dogSilhouette();
    const dg = ctx.createLinearGradient(0, -95, 0, -10);
    dg.addColorStop(0, '#FCE99B');
    dg.addColorStop(0.35, '#F2CA5E');
    dg.addColorStop(0.75, '#D9A93E');
    dg.addColorStop(1, '#B0812A');

    ctx.save();
    ctx.shadowColor = 'rgba(70,52,8,0.45)';
    ctx.shadowBlur = 9 / s;
    ctx.shadowOffsetY = 2 / s;
    ctx.fillStyle = dg;
    ctx.fill(body);
    ctx.restore();

    // fur shading
    ctx.save();
    ctx.clip(body);
    const sh = ctx.createLinearGradient(0, -95, 0, -10);
    sh.addColorStop(0, 'rgba(255,255,235,0.25)');
    sh.addColorStop(0.5, 'rgba(255,255,255,0)');
    sh.addColorStop(1, 'rgba(70,50,6,0.35)');
    ctx.fillStyle = sh;
    ctx.fill(body);
    ctx.restore();

    // floppy ear
    ctx.fillStyle = '#D9A93E';
    ctx.beginPath();
    ctx.moveTo(48, -86);
    ctx.quadraticCurveTo(32, -92, 30, -66);
    ctx.quadraticCurveTo(38, -54, 48, -74);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(150,100,20,0.45)';
    ctx.beginPath();
    ctx.moveTo(46, -82);
    ctx.quadraticCurveTo(36, -84, 35, -68);
    ctx.quadraticCurveTo(40, -62, 46, -74);
    ctx.closePath();
    ctx.fill();

    // eye
    ctx.fillStyle = '#33260a';
    ctx.beginPath(); ctx.ellipse(62, -80, 3.2, 2.9, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.beginPath(); ctx.arc(63, -81, 1.1, 0, Math.PI * 2); ctx.fill();

    // nose
    ctx.fillStyle = '#3a2a0c';
    ctx.beginPath(); ctx.ellipse(85, -64, 5, 4, 0.35, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }

  /* ---------------- background ---------------- */

  const sky = ctx.createLinearGradient(0, 0, 0, 320);
  sky.addColorStop(0, '#6fa9d6');
  sky.addColorStop(0.45, '#a9cde0');
  sky.addColorStop(0.78, '#e3ddc0');
  sky.addColorStop(1, '#f4e9c4');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 320);

  const sun = ctx.createRadialGradient(398, 78, 2, 398, 78, 155);
  sun.addColorStop(0, 'rgba(255,251,224,0.95)');
  sun.addColorStop(0.12, 'rgba(255,242,188,0.6)');
  sun.addColorStop(0.45, 'rgba(255,228,160,0.18)');
  sun.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(200, 0, 312, 270);

  function cloud(cx, cy, sc, al) {
    ctx.fillStyle = 'rgba(255,255,255,' + al + ')';
    for (let i = 0; i < 5; i++) {
      const ox = (i - 2) * 18 * sc;
      const oy = Math.sin(i * 1.7) * 6 * sc;
      const r = (16 + Math.cos(i * 2.1) * 7) * sc;
      ctx.beginPath();
      ctx.ellipse(cx + ox, cy + oy, r * 1.7, r * 0.75, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  cloud(108, 68, 1.0, 0.42);
  cloud(292, 44, 0.75, 0.32);
  cloud(438, 112, 0.55, 0.22);

  // far hills
  ctx.fillStyle = '#b3c0a0';
  ctx.beginPath();
  ctx.moveTo(0, 306);
  ctx.bezierCurveTo(70, 268, 150, 296, 220, 280);
  ctx.bezierCurveTo(290, 264, 350, 292, 430, 276);
  ctx.bezierCurveTo(470, 268, 500, 282, 512, 278);
  ctx.lineTo(512, 330);
  ctx.lineTo(0, 330);
  ctx.closePath();
  ctx.fill();

  // nearer hills
  ctx.fillStyle = '#a2b088';
  ctx.beginPath();
  ctx.moveTo(0, 322);
  ctx.bezierCurveTo(60, 298, 140, 318, 210, 304);
  ctx.bezierCurveTo(280, 292, 340, 314, 420, 302);
  ctx.bezierCurveTo(470, 296, 500, 308, 512, 304);
  ctx.lineTo(512, 345);
  ctx.lineTo(0, 345);
  ctx.closePath();
  ctx.fill();

  // ground
  const grd = ctx.createLinearGradient(0, 298, 0, 512);
  grd.addColorStop(0, '#c8b878');
  grd.addColorStop(0.18, '#b6a45e');
  grd.addColorStop(0.5, '#a08e4a');
  grd.addColorStop(0.8, '#877638');
  grd.addColorStop(1, '#6d5f2c');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 298, W, 214);

  // horizon haze
  const hz = ctx.createLinearGradient(0, 292, 0, 334);
  hz.addColorStop(0, 'rgba(240,232,200,0.55)');
  hz.addColorStop(1, 'rgba(240,232,200,0)');
  ctx.fillStyle = hz;
  ctx.fillRect(0, 292, W, 42);

  // ground mottling
  for (let i = 0; i < 26; i++) {
    const gx = rand() * W;
    const gy = 310 + rand() * 200;
    const rx = 30 + rand() * 90;
    softShadow(gx, gy, rx, rx * 0.28, 0.05 + rand() * 0.07);
  }

  // grass texture
  for (let i = 0; i < 2800; i++) {
    const gx = rand() * W;
    const t = Math.pow(rand(), 0.65);
    const gy = 300 + t * 212;
    const len = 1.5 + t * 7;
    ctx.strokeStyle = 'rgba(' + ((96 + t * 42) | 0) + ',' + ((84 + t * 28) | 0) + ',44,' + (0.08 + t * 0.3) + ')';
    ctx.lineWidth = 0.6 + t * 1.4;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + (rand() - 0.5) * 4 * t, gy - len);
    ctx.stroke();
  }

  /* ---------------- the herd ---------------- */

  const zebras = [
    { x: 252, y: 318, s: 0.35, f: 1 },
    { x: 82, y: 330, s: 0.40, f: 1 },
    { x: 424, y: 334, s: 0.40, f: -1 },
    { x: 148, y: 398, s: 0.55, f: 1 },
    { x: 356, y: 406, s: 0.57, f: -1 }
  ];
  const dogs = [
    { x: 96, y: 464, s: 0.62, f: 1 },
    { x: 404, y: 474, s: 0.66, f: -1 }
  ];

  for (const z of zebras) {
    softShadow(z.x, z.y + 1, 64 * z.s, 12 * z.s, 0.42);
    drawZebra(z.x, z.y, z.s, z.f);
  }
  for (const d of dogs) {
    softShadow(d.x, d.y + 1, 42 * d.s, 8 * d.s, 0.42);
    drawDog(d.x, d.y, d.s, d.f);
  }

  // foreground grass over the feet
  for (let i = 0; i < 260; i++) {
    const gx = rand() * W;
    const gy = 430 + rand() * 82;
    const t = (gy - 430) / 82;
    ctx.strokeStyle = 'rgba(' + ((110 + t * 42) | 0) + ',' + ((96 + t * 30) | 0) + ',48,' + (0.28 + t * 0.35) + ')';
    ctx.lineWidth = 1 + t * 1.6;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.quadraticCurveTo(gx + 1, gy - 6 - t * 8, gx + (rand() - 0.5) * 10, gy - 10 - t * 14);
    ctx.stroke();
  }

  /* ---------------- finishing ---------------- */

  const vg = ctx.createRadialGradient(256, 250, 170, 256, 250, 380);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(46,34,8,0.34)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  const warm = ctx.createLinearGradient(0, 0, 0, 512);
  warm.addColorStop(0, 'rgba(255,226,150,0.10)');
  warm.addColorStop(0.6, 'rgba(255,200,120,0.04)');
  warm.addColorStop(1, 'rgba(90,70,20,0.10)');
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, W, H);
}