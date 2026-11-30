async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.innerHTML = '';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  let _seed = 13572468;
  const rand = () => {
    _seed ^= _seed << 13;
    _seed ^= _seed >>> 17;
    _seed ^= _seed << 5;
    return ((_seed >>> 0) / 4294967296);
  };
  const rr = (a, b) => a + rand() * (b - a);

  function roundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function softEllipse(x, y, rx, ry, color, blur = 0) {
    ctx.save();
    if (blur) ctx.filter = `blur(${blur}px)`;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ---------- SKY ----------
  const sky = ctx.createLinearGradient(0, 0, 0, 315);
  sky.addColorStop(0, '#6f9dbc');
  sky.addColorStop(0.32, '#9fc1d8');
  sky.addColorStop(0.66, '#d4e4ee');
  sky.addColorStop(1, '#f0f3ef');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 330);

  // low winter sun glow
  const sun = ctx.createRadialGradient(404, 76, 2, 404, 76, 220);
  sun.addColorStop(0, 'rgba(255,252,235,0.9)');
  sun.addColorStop(0.07, 'rgba(255,246,215,0.55)');
  sun.addColorStop(0.35, 'rgba(255,240,205,0.18)');
  sun.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, W, 330);

  ctx.save();
  ctx.globalAlpha = 0.8;
  ctx.fillStyle = 'rgba(255,253,240,0.65)';
  ctx.beginPath();
  ctx.arc(404, 76, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // ---------- CLOUDS ----------
  function drawCloud(cx, cy, s, a) {
    const puffs = [];
    for (let i = 0; i < 10; i++) {
      puffs.push({
        x: cx + rr(-55, 55) * s,
        y: cy + rr(-10, 8) * s,
        rx: rr(18, 44) * s,
        ry: rr(6, 15) * s
      });
    }
    ctx.save();
    ctx.filter = 'blur(6px)';
    ctx.globalAlpha = a * 0.42;
    ctx.fillStyle = '#9fb3c4';
    ctx.beginPath();
    puffs.forEach(p => ctx.ellipse(p.x, p.y + 6 * s, p.rx, p.ry, 0, 0, Math.PI * 2));
    ctx.fill();

    ctx.globalAlpha = a;
    ctx.fillStyle = '#fbfdff';
    ctx.beginPath();
    puffs.forEach(p => ctx.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, Math.PI * 2));
    ctx.fill();

    ctx.globalAlpha = a * 0.9;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    puffs.slice(0, 5).forEach(p => ctx.ellipse(p.x, p.y - 3 * s, p.rx * 0.7, p.ry * 0.8, 0, 0, Math.PI * 2));
    ctx.fill();
    ctx.restore();
  }

  drawCloud(94, 78, 1.2, 0.78);
  drawCloud(212, 56, 0.82, 0.68);
  drawCloud(394, 102, 1.45, 0.86);
  drawCloud(474, 54, 0.7, 0.62);
  drawCloud(315, 142, 1.05, 0.5);

  // ---------- DISTANT HILLS / TREELINE ----------
  ctx.save();
  ctx.fillStyle = 'rgba(205,222,233,0.85)';
  ctx.beginPath();
  ctx.moveTo(0, 246);
  ctx.bezierCurveTo(100, 230, 190, 244, 280, 238);
  ctx.bezierCurveTo(380, 231, 450, 240, 512, 234);
  ctx.lineTo(512, 280);
  ctx.lineTo(0, 280);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.filter = 'blur(0.9px)';
  for (let x = -6; x < 520; x += 2.2) {
    const h = rr(5, 22);
    const base = 241 + rr(-2, 4);
    ctx.strokeStyle = `rgba(82,103,118,${rr(0.14, 0.36)})`;
    ctx.lineWidth = rr(0.8, 1.9);
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(x + rr(-1.2, 1.2), base - h);
    ctx.stroke();
    if (rand() < 0.22) {
      ctx.beginPath();
      ctx.moveTo(x, base - h * 0.6);
      ctx.lineTo(x + rr(-4, 4), base - h * rr(0.7, 0.95));
      ctx.stroke();
    }
  }
  ctx.restore();

  // atmospheric haze near horizon
  const haze = ctx.createLinearGradient(0, 205, 0, 275);
  haze.addColorStop(0, 'rgba(245,249,250,0)');
  haze.addColorStop(0.45, 'rgba(245,249,250,0.35)');
  haze.addColorStop(1, 'rgba(245,249,250,0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 205, W, 80);

  // ---------- SNOW FIELD ----------
  const ground = ctx.createLinearGradient(0, 232, 0, 512);
  ground.addColorStop(0, '#e6eff4');
  ground.addColorStop(0.28, '#f3f7f8');
  ground.addColorStop(0.62, '#dde9ef');
  ground.addColorStop(1, '#c9dbe5');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 232, W, H - 232);

  // soft drifts / shadows
  softEllipse(126, 366, 110, 12, 'rgba(157,184,203,0.28)', 8);
  softEllipse(402, 358, 95, 10, 'rgba(157,184,203,0.26)', 8);
  softEllipse(258, 398, 175, 13, 'rgba(157,184,203,0.24)', 9);
  softEllipse(45, 330, 65, 7, 'rgba(157,184,203,0.22)', 6);
  softEllipse(480, 372, 55, 8, 'rgba(157,184,203,0.22)', 6);

  softEllipse(132, 361, 105, 8, 'rgba(255,255,255,0.55)', 7);
  softEllipse(405, 352, 88, 7, 'rgba(255,255,255,0.5)', 7);
  softEllipse(260, 389, 160, 8, 'rgba(255,255,255,0.45)', 8);

  ctx.save();
  ctx.strokeStyle = 'rgba(160,187,204,0.28)';
  ctx.lineWidth = 2;
  ctx.filter = 'blur(2px)';
  for (let i = 0; i < 6; i++) {
    const y = 300 + i * 17;
    ctx.beginPath();
    ctx.moveTo(0, y + rr(-4, 4));
    ctx.bezierCurveTo(160, y - 6, 350, y + 8, 512, y - 2);
    ctx.stroke();
  }
  ctx.restore();

  // ---------- BARE TREES ----------
  function branch(x, y, angle, len, width, depth) {
    const x2 = x + Math.sin(angle) * len;
    const y2 = y - Math.cos(angle) * len;
    const px = Math.cos(angle);
    const py = Math.sin(angle);
    const bend = (rand() - 0.5) * len * 0.3;
    const mx = (x + x2) / 2 + px * bend;
    const my = (y + y2) / 2 + py * bend;

    ctx.strokeStyle = '#463a31';
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(mx, my, x2, y2);
    ctx.stroke();

    if (width > 1.35) {
      ctx.save();
      ctx.translate(-0.55, -1.1);
      ctx.globalAlpha = 0.16;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = width * 0.42;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(mx, my, x2, y2);
      ctx.stroke();
      ctx.restore();
    }

    if (depth <= 0) return;

    const n = depth >= 3 ? 2 : (rand() < 0.4 ? 3 : 2);
    for (let i = 0; i < n; i++) {
      const spread = rr(0.35, 0.65);
      const a = angle + (i - (n - 1) / 2) * spread + rr(-0.08, 0.08);
      const l = len * rr(0.6, 0.76);
      branch(x2, y2, a, l, Math.max(0.55, width * rr(0.58, 0.72)), depth - 1);
    }

    if (rand() < 0.34) {
      branch(x2, y2, angle + rr(-0.1, 0.1), len * rr(0.6, 0.74), Math.max(0.5, width * 0.6), depth - 1);
    }
  }

  function drawTree(x, baseY, h, w, depth) {
    softEllipse(x, baseY + 2, w * 4.5, 5, 'rgba(96,125,145,0.22)', 5);
    branch(x, baseY, (rand() - 0.5) * 0.08, h * 0.36, w, depth);
  }

  // house shadow first
  softEllipse(240, 344, 108, 10, 'rgba(89,118,143,0.28)', 6);

  drawTree(58, 392, 175, 10, 5);
  drawTree(112, 386, 118, 6, 4);
  drawTree(30, 390, 96, 5, 4);
  drawTree(372, 392, 165, 9, 5);
  drawTree(438, 388, 195, 11, 5);
  drawTree(486, 394, 126, 7, 4);

  // ---------- FARMHOUSE ----------
  const hx = 150, hy = 238, hw = 180, hh = 104;

  // brick body
  ctx.save();
  ctx.beginPath();
  ctx.rect(hx, hy, hw, hh);
  ctx.clip();
  ctx.fillStyle = '#8f5042';
  ctx.fillRect(hx, hy, hw, hh);

  const bw = 16, bh = 6;
  for (let row = 0, yy = hy; yy < hy + hh; yy += bh, row++) {
    const off = row % 2 ? bw / 2 : 0;
    for (let xx = hx - bw + off; xx < hx + hw; xx += bw) {
      const s = rr(-17, 14);
      const r = Math.max(80, Math.round(156 + s));
      const g = Math.max(45, Math.round(88 + s * 0.6));
      const b = Math.max(38, Math.round(74 + s * 0.5));
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(xx + 1, yy + 1, bw - 2, bh - 2);
    }
  }

  ctx.strokeStyle = 'rgba(228,218,208,0.28)';
  ctx.lineWidth = 1;
  for (let yy = hy; yy <= hy + hh; yy += bh) {
    ctx.beginPath();
    ctx.moveTo(hx, yy);
    ctx.lineTo(hx + hw, yy);
    ctx.stroke();
  }
  for (let row = 0, yy = hy; yy < hy + hh; yy += bh, row++) {
    const off = row % 2 ? bw / 2 : 0;
    for (let xx = hx - bw + off; xx < hx + hw; xx += bw) {
      ctx.beginPath();
      ctx.moveTo(xx, yy);
      ctx.lineTo(xx, Math.min(yy + bh, hy + hh));
      ctx.stroke();
    }
  }

  const wallShade = ctx.createLinearGradient(hx, hy, hx + hw, hy);
  wallShade.addColorStop(0, 'rgba(40,25,20,0.25)');
  wallShade.addColorStop(0.2, 'rgba(255,255,255,0.03)');
  wallShade.addColorStop(0.78, 'rgba(255,255,255,0.04)');
  wallShade.addColorStop(1, 'rgba(30,20,15,0.28)');
  ctx.fillStyle = wallShade;
  ctx.fillRect(hx, hy, hw, hh);

  const lowerShade = ctx.createLinearGradient(0, hy + hh * 0.55, 0, hy + hh);
  lowerShade.addColorStop(0, 'rgba(50,30,25,0)');
  lowerShade.addColorStop(1, 'rgba(50,30,25,0.18)');
  ctx.fillStyle = lowerShade;
  ctx.fillRect(hx, hy + hh * 0.55, hw, hh * 0.45);
  ctx.restore();

  // foundation stones
  ctx.save();
  ctx.beginPath();
  ctx.rect(hx, hy + hh - 9, hw, 9);
  ctx.clip();
  ctx.fillStyle = '#8e8b82';
  ctx.fillRect(hx, hy + hh - 9, hw, 9);
  for (let xx = hx - 8; xx < hx + hw; xx += 18) {
    ctx.fillStyle = `rgba(${Math.round(rr(120, 160))},${Math.round(rr(118, 152))},${Math.round(rr(110, 140))},0.85)`;
    ctx.fillRect(xx + 1, hy + hh - 8, 16, 7);
  }
  ctx.fillStyle = 'rgba(248,252,255,0.55)';
  ctx.fillRect(hx, hy + hh - 2, hw, 2);
  ctx.restore();

  // ---------- CHIMNEYS ----------
  function drawChimney(x, top, w, bottom) {
    ctx.fillStyle = '#7f4539';
    ctx.fillRect(x, top, w, bottom - top);

    ctx.save();
    ctx.beginPath();
    ctx.rect(x, top, w, bottom - top);
    ctx.clip();
    for (let yy = top + 4; yy < bottom; yy += 6) {
      ctx.strokeStyle = 'rgba(228,218,208,0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, yy);
      ctx.lineTo(x + w, yy);
      ctx.stroke();
      for (let xx = x + ((yy / 6) % 2 ? 0 : 7); xx < x + w; xx += 14) {
        ctx.beginPath();
        ctx.moveTo(xx, yy);
        ctx.lineTo(xx, yy + 6);
        ctx.stroke();
      }
    }
    const shade = ctx.createLinearGradient(x, 0, x + w, 0);
    shade.addColorStop(0, 'rgba(30,18,15,0.28)');
    shade.addColorStop(0.35, 'rgba(255,255,255,0.03)');
    shade.addColorStop(1, 'rgba(30,18,15,0.35)');
    ctx.fillStyle = shade;
    ctx.fillRect(x, top, w, bottom - top);
    ctx.restore();

    // stone cap
    ctx.fillStyle = '#a09182';
    ctx.fillRect(x - 3, top - 3, w + 6, 5);
    ctx.fillStyle = 'rgba(60,45,40,0.25)';
    ctx.fillRect(x - 3, top + 2, w + 6, 2);

    // snow cap
    ctx.fillStyle = '#f7fbfd';
    roundedRect(x - 5, top - 10, w + 10, 8, 4);
    ctx.fill();
    ctx.fillStyle = 'rgba(168,194,210,0.45)';
    ctx.fillRect(x - 4, top - 3, w + 8, 1.5);

    // little icicle
    ctx.fillStyle = 'rgba(228,244,251,0.75)';
    ctx.beginPath();
    ctx.moveTo(x + w - 2, top + 2);
    ctx.lineTo(x + w + 1, top + 2);
    ctx.lineTo(x + w, top + rr(5, 11));
    ctx.closePath();
    ctx.fill();
  }

  drawChimney(174, 164, 16, 228);
  drawChimney(300, 150, 16, 224);

  // smoke from right chimney
  ctx.save();
  ctx.filter = 'blur(3px)';
  ctx.strokeStyle = 'rgba(190,202,211,0.26)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(310, 138);
  ctx.bezierCurveTo(302, 116, 326, 102, 317, 78);
  ctx.bezierCurveTo(310, 58, 332, 48, 326, 30);
  ctx.stroke();
  ctx.restore();

  // ---------- SNOWY ROOF ----------
  function roofPath() {
    ctx.beginPath();
    ctx.moveTo(130, 252);
    ctx.bezierCurveTo(150, 236, 170, 212, 190, 196);
    ctx.bezierCurveTo(225, 185, 255, 185, 290, 196);
    ctx.bezierCurveTo(310, 212, 330, 236, 352, 252);
    ctx.bezierCurveTo(300, 261, 180, 261, 130, 252);
    ctx.closePath();
  }

  ctx.save();
  roofPath();
  const roofGrad = ctx.createLinearGradient(0, 186, 0, 260);
  roofGrad.addColorStop(0, '#ffffff');
  roofGrad.addColorStop(0.45, '#eef6fa');
  roofGrad.addColorStop(0.8, '#d7e5ee');
  roofGrad.addColorStop(1, '#bcd1df');
  ctx.fillStyle = roofGrad;
  ctx.fill();

  roofPath();
  ctx.clip();

  const roofShade = ctx.createLinearGradient(0, 222, 0, 260);
  roofShade.addColorStop(0, 'rgba(120,155,180,0)');
  roofShade.addColorStop(1, 'rgba(116,148,173,0.35)');
  ctx.fillStyle = roofShade;
  ctx.fillRect(120, 220, 240, 45);

  ctx.globalAlpha = 0.13;
  ctx.strokeStyle = '#9cb9cc';
  ctx.lineWidth = 2;
  for (let i = 0; i < 22; i++) {
    const x = 135 + i * 10 + rr(-3, 3);
    ctx.beginPath();
    ctx.moveTo(x, 198 + rr(-3, 3));
    ctx.lineTo(x - rr(12, 26), 258);
    ctx.stroke();
  }
  ctx.restore();

  // ridge lumpy snow
  ctx.save();
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 14; i++) {
    const t = i / 13;
    const x = 190 + t * 100;
    const y = 195 - Math.sin(t * Math.PI) * 8;
    ctx.beginPath();
    ctx.ellipse(x, y, rr(5, 11), rr(2.5, 5), 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // eave shadow + edge
  ctx.save();
  ctx.strokeStyle = 'rgba(73,60,52,0.6)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(130, 252);
  ctx.bezierCurveTo(190, 260, 290, 260, 352, 252);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(132, 249);
  ctx.bezierCurveTo(190, 257, 292, 257, 350, 249);
  ctx.stroke();
  ctx.restore();

  // icicles
  ctx.save();
  for (let x = 138; x < 348; x += rr(6, 15)) {
    if (rand() < 0.68) {
      const len = rr(2.5, 10);
      ctx.fillStyle = 'rgba(228,244,251,0.85)';
      ctx.beginPath();
      ctx.moveTo(x - 1.2, 254);
      ctx.lineTo(x + 1.2, 254);
      ctx.lineTo(x, 254 + len);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(x + 0.5, 255);
      ctx.lineTo(x + 0.2, 254 + len * 0.8);
      ctx.stroke();
    }
  }
  ctx.restore();

  // chimney shadows on roof
  softEllipse(184, 207, 15, 5, 'rgba(65,48,42,0.22)', 3);
  softEllipse(310, 218, 15, 5, 'rgba(65,48,42,0.2)', 3);

  // ---------- WINDOWS / DOOR ----------
  function drawWindow(x, y, w, h) {
    const bloom = ctx.createRadialGradient(x + w / 2, y + h / 2, 1, x + w / 2, y + h / 2, w * 1.5);
    bloom.addColorStop(0, 'rgba(255,214,150,0.42)');
    bloom.addColorStop(0.55, 'rgba(255,200,130,0.12)');
    bloom.addColorStop(1, 'rgba(255,200,130,0)');
    ctx.fillStyle = bloom;
    ctx.fillRect(x - 18, y - 18, w + 36, h + 36);

    ctx.fillStyle = '#3b2e28';
    ctx.fillRect(x - 2, y - 2, w + 4, h + 4);

    const glass = ctx.createLinearGradient(x, y, x, y + h);
    glass.addColorStop(0, '#ffe3aa');
    glass.addColorStop(0.55, '#f2c47f');
    glass.addColorStop(1, '#b98245');
    ctx.fillStyle = glass;
    ctx.fillRect(x, y, w, h);

    ctx.fillStyle = 'rgba(120,70,40,0.25)';
    ctx.fillRect(x, y, w, 3);

    ctx.strokeStyle = 'rgba(55,40,32,0.9)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y);
    ctx.lineTo(x + w / 2, y + h);
    ctx.moveTo(x, y + h / 2);
    ctx.lineTo(x + w, y + h / 2);
    ctx.stroke();

    // snowy sill
    ctx.fillStyle = '#f6fafc';
    ctx.fillRect(x - 4, y + h + 1, w + 8, 5);
    ctx.fillStyle = 'rgba(164,190,209,0.55)';
    ctx.fillRect(x - 4, y + h + 6, w + 8, 1.5);

    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(x - 2 + rr(0, w + 4), y + h + 1, rr(2, 5), rr(1, 2), 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawWindow(168, 260, 20, 20);
  drawWindow(222, 260, 20, 20);
  drawWindow(276, 260, 20, 20);
  drawWindow(172, 298, 20, 22);
  drawWindow(288, 298, 20, 22);

  // door
  const dx = 226, dy = 294, dw = 24, dh = 48;
  ctx.fillStyle = '#392b23';
  ctx.fillRect(dx - 3, dy - 3, dw + 6, dh + 3);
  ctx.fillStyle = '#4d3a2c';
  ctx.fillRect(dx, dy, dw, dh);

  ctx.strokeStyle = 'rgba(28,20,16,0.55)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(dx + 4, dy + 5, dw - 8, 14);
  ctx.strokeRect(dx + 4, dy + 24, dw - 8, 18);

  const doorGlass = ctx.createLinearGradient(dx, dy + 3, dx, dy + 14);
  doorGlass.addColorStop(0, '#ffe4ae');
  doorGlass.addColorStop(1, '#d39d5e');
  ctx.fillStyle = doorGlass;
  ctx.fillRect(dx + 6, dy + 3, dw - 12, 9);

  ctx.fillStyle = '#c9a25d';
  ctx.beginPath();
  ctx.arc(dx + dw - 5, dy + 25, 1.6, 0, Math.PI * 2);
  ctx.fill();

  // porch light
  ctx.save();
  const lampGlow = ctx.createRadialGradient(dx + dw + 9, dy + 12, 0, dx + dw + 9, dy + 12, 24);
  lampGlow.addColorStop(0, 'rgba(255,220,150,0.5)');
  lampGlow.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = lampGlow;
  ctx.fillRect(dx + dw - 15, dy - 12, 48, 48);
  ctx.fillStyle = '#ffd58c';
  ctx.beginPath();
  ctx.arc(dx + dw + 9, dy + 12, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // snow at house base / stoop
  softEllipse(240, 343, 92, 6, 'rgba(255,255,255,0.8)', 3);
  ctx.fillStyle = '#d9e5eb';
  ctx.fillRect(dx - 7, dy + dh, dw + 14, 3);
  ctx.fillStyle = '#f7fbfd';
  ctx.fillRect(dx - 8, dy + dh - 1, dw + 16, 3);

  // ---------- WOODEN FENCE ----------
  function drawFenceRail(y) {
    ctx.fillStyle = '#6f5a45';
    ctx.fillRect(0, y, W, 7);
    ctx.fillStyle = '#8a745c';
    ctx.fillRect(0, y, W, 2);
    ctx.fillStyle = '#513f31';
    ctx.fillRect(0, y + 6, W, 2);

    ctx.save();
    ctx.strokeStyle = 'rgba(55,42,32,0.22)';
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 22) {
      ctx.beginPath();
      ctx.moveTo(x + rr(-4, 4), y + 2);
      ctx.lineTo(x + rr(-2, 2), y + 5);
      ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = 'rgba(249,253,255,0.95)';
    for (let x = -4; x < W + 4; x += rr(10, 24)) {
      ctx.beginPath();
      ctx.ellipse(x, y - 1.5, rr(4, 11), rr(1.5, 3), 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawFenceRail(362);
  drawFenceRail(380);

  ctx.save();
  for (let x = -12; x < 524; x += 38) {
    const px = x + rr(-2, 2);
    const top = rr(350, 356);
    const base = rr(390, 397);

    // post shadow
    ctx.fillStyle = 'rgba(58,46,37,0.35)';
    ctx.fillRect(px + 4, top + 1, 6, base - top);

    ctx.fillStyle = '#7d6750';
    ctx.fillRect(px, top, 5.5, base - top);
    ctx.fillStyle = '#554536';
    ctx.fillRect(px + 4, top, 2.5, base - top);
    ctx.fillStyle = '#9a8267';
    ctx.fillRect(px, top, 1.3, base - top);

    ctx.strokeStyle = 'rgba(55,42,32,0.22)';
    ctx.lineWidth = 0.8;
    for (let yy = top + 5; yy < base; yy += rr(8, 14)) {
      ctx.beginPath();
      ctx.moveTo(px + rr(0.5, 2), yy);
      ctx.lineTo(px + rr(3, 5), yy + rr(-1, 1));
      ctx.stroke();
    }

    // snow cap
    ctx.fillStyle = '#f7fbfd';
    roundedRect(px - 2.5, top - 5, 10.5, 5.5, 2.5);
    ctx.fill();
    ctx.fillStyle = 'rgba(168,194,210,0.5)';
    ctx.fillRect(px - 2, top, 9.5, 1.2);

    // snow at base
    softEllipse(px + 2.7, base + 1, 7, 2.5, 'rgba(249,253,255,0.8)', 1);
  }
  ctx.restore();

  // ---------- FROZEN WATERWAY ----------
  const waterTop = 404;
  const ice = ctx.createLinearGradient(0, waterTop, 0, H);
  ice.addColorStop(0, '#c7dbe6');
  ice.addColorStop(0.3, '#b4cedc');
  ice.addColorStop(0.72, '#a6c3d4');
  ice.addColorStop(1, '#90b0c4');
  ctx.fillStyle = ice;
  ctx.fillRect(0, waterTop, W, H - waterTop);

  // reflection hints
  ctx.save();
  ctx.filter = 'blur(5px)';
  ctx.globalAlpha = 0.2;
  ctx.fillStyle = '#7d5548';
  ctx.beginPath();
  ctx.ellipse(240, 431, 72, 26, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f2bf7f';
  [181, 236, 291].forEach(x => {
    ctx.beginPath();
    ctx.ellipse(x, 432, 10, 21, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#4f5d63';
  [58, 112, 30, 372, 438, 486].forEach(x => {
    ctx.beginPath();
    ctx.ellipse(x, 439, 7, 32, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // horizontal ice sheen
  ctx.save();
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 26; i++) {
    const y = waterTop + rr(4, 105);
    ctx.fillRect(rr(-40, 60), y, rr(90, 320), rr(0.7, 2.4));
  }
  ctx.restore();

  // ice cracks
  function drawCrack(sx, sy, len, angle, color, width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    let x = sx, y = sy;
    const steps = Math.floor(rr(3, 7));
    for (let i = 0; i < steps; i++) {
      const a = angle + rr(-0.55, 0.55);
      const l = len / steps;
      x += Math.cos(a) * l;
      y += Math.sin(a) * l * 0.55;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  for (let i = 0; i < 18; i++) {
    drawCrack(
      rr(0, W), rr(waterTop + 4, H - 8),
      rr(28, 105), rr(-0.35, 0.35),
      `rgba(255,255,255,${rr(0.22, 0.55)})`,
      rr(0.5, 0.9)
    );
  }
  for (let i = 0; i < 12; i++) {
    drawCrack(
      rr(0, W), rr(waterTop + 8, H - 10),
      rr(20, 80), rr(-0.4, 0.4),
      'rgba(86,116,138,0.24)',
      rr(0.4, 0.8)
    );
  }

  // snow patches on ice
  ctx.save();
  ctx.filter = 'blur(1.2px)';
  for (let i = 0; i < 48; i++) {
    const x = rr(0, W);
    const y = rr(waterTop + 8, H - 4);
    const rx = rr(3, 18);
    const ry = rr(1.3, 4.8);
    ctx.fillStyle = `rgba(255,255,255,${rr(0.35, 0.78)})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rr(-0.15, 0.15), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // sparkles
  for (let i = 0; i < 210; i++) {
    ctx.fillStyle = `rgba(255,255,255,${rr(0.18, 0.8)})`;
    ctx.fillRect(rr(0, W), rr(waterTop + 4, H), rr(0.5, 1.5), rr(0.5, 1.5));
  }

  // irregular snow lip along the bank
  ctx.save();
  ctx.filter = 'blur(1px)';
  for (let x = -10; x < 522; x += rr(5.5, 14)) {
    const yy = 402.5 + Math.sin(x * 0.045) * 2.4 + rr(-1.8, 1.8);
    ctx.fillStyle = `rgba(250,253,255,${rr(0.7, 0.96)})`;
    ctx.beginPath();
    ctx.ellipse(x, yy, rr(6, 15), rr(2, 4.5), 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // subtle blue shade under snow lip
  ctx.save();
  ctx.filter = 'blur(3px)';
  ctx.fillStyle = 'rgba(120,150,170,0.22)';
  ctx.beginPath();
  ctx.ellipse(256, 410, 260, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // ---------- FINAL ATMOSPHERE ----------
  const warmHaze = ctx.createRadialGradient(430, 50, 0, 430, 50, 480);
  warmHaze.addColorStop(0, 'rgba(255,244,218,0.10)');
  warmHaze.addColorStop(0.5, 'rgba(255,244,218,0.03)');
  warmHaze.addColorStop(1, 'rgba(255,244,218,0)');
  ctx.fillStyle = warmHaze;
  ctx.fillRect(0, 0, W, H);

  const vignette = ctx.createRadialGradient(256, 260, 150, 256, 260, 390);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(27,42,56,0.28)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  // fine grain
  const noise = document.createElement('canvas');
  noise.width = 128;
  noise.height = 128;
  const nctx = noise.getContext('2d');
  const id = nctx.createImageData(128, 128);
  for (let i = 0; i < id.data.length; i += 4) {
    const v = Math.floor(Math.random() * 255);
    id.data[i] = v;
    id.data[i + 1] = v;
    id.data[i + 2] = v;
    id.data[i + 3] = Math.floor(Math.random() * 22);
  }
  nctx.putImageData(id, 0, 0);

  ctx.save();
  ctx.globalAlpha = 0.4;
  ctx.globalCompositeOperation = 'overlay';
  ctx.fillStyle = ctx.createPattern(noise, 'repeat');
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}