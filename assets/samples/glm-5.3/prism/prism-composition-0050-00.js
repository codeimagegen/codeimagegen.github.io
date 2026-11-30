async function render(stage) {
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const W = 512, H = 512;

  // ---------- helpers ----------
  function lerp(a, b, t) { return a + (b - a) * t; }
  function rnd(seed) {
    let s = seed;
    return function () {
      s = (s * 1664525 + 1013904223) % 4294967296;
      return s / 4294967296;
    };
  }

  // ---------- sky ----------
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.55);
  sky.addColorStop(0, '#9fc4dd');
  sky.addColorStop(0.5, '#c8dce9');
  sky.addColorStop(1, '#e8eef1');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // sun glow
  const sunX = 400, sunY = 90;
  let g = ctx.createRadialGradient(sunX, sunY, 5, sunX, sunY, 130);
  g.addColorStop(0, 'rgba(255,250,235,0.95)');
  g.addColorStop(0.25, 'rgba(255,248,225,0.45)');
  g.addColorStop(1, 'rgba(255,248,225,0)');
  ctx.fillStyle = g;
  ctx.fillRect(sunX - 130, sunY - 130, 260, 260);
  ctx.fillStyle = '#fffbee';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 18, 0, Math.PI * 2);
  ctx.fill();

  // ---------- clouds ----------
  function cloud(x, y, s, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#ffffff';
    const puff = (px, py, r) => {
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    };
    puff(x, y, 22 * s);
    puff(x + 26 * s, y + 6 * s, 17 * s);
    puff(x - 26 * s, y + 7 * s, 15 * s);
    puff(x + 10 * s, y - 12 * s, 16 * s);
    puff(x - 14 * s, y - 8 * s, 14 * s);
    // soft shadow underneath
    ctx.globalAlpha = alpha * 0.25;
    ctx.fillStyle = '#b9cede';
    ctx.beginPath();
    ctx.ellipse(x, y + 16 * s, 40 * s, 8 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  cloud(90, 70, 1.4, 0.9);
  cloud(250, 45, 1.0, 0.8);
  cloud(330, 130, 0.8, 0.7);
  cloud(160, 140, 0.6, 0.6);
  cloud(60, 180, 0.7, 0.5);

  // ---------- distant tree line ----------
  const horizonY = 300;
  ctx.fillStyle = '#c3ccd3';
  for (let x = -10; x < W + 20; x += 14) {
    const h = 25 + Math.sin(x * 0.13) * 12 + Math.sin(x * 0.05) * 8;
    ctx.beginPath();
    ctx.moveTo(x - 10, horizonY);
    ctx.quadraticCurveTo(x, horizonY - h, x + 10, horizonY);
    ctx.closePath();
    ctx.fill();
  }
  // snowy haze at horizon
  g = ctx.createLinearGradient(0, horizonY - 40, 0, horizonY + 10);
  g.addColorStop(0, 'rgba(232,238,241,0)');
  g.addColorStop(1, 'rgba(232,238,241,0.9)');
  ctx.fillStyle = g;
  ctx.fillRect(0, horizonY - 40, W, 50);

  // ---------- snowy ground ----------
  const ground = ctx.createLinearGradient(0, horizonY, 0, H);
  ground.addColorStop(0, '#eef3f6');
  ground.addColorStop(0.35, '#f7fafc');
  ground.addColorStop(1, '#e4ecf1');
  ctx.fillStyle = ground;
  ctx.fillRect(0, horizonY, W, H - horizonY);

  // snow undulation + drifts
  const rand = rnd(7);
  ctx.save();
  ctx.globalAlpha = 0.5;
  for (let i = 0; i < 24; i++) {
    const x = rand() * W, y = horizonY + rand() * (H - horizonY);
    const r = 20 + rand() * 45;
    ctx.fillStyle = rand() > 0.5 ? '#ffffff' : '#dde6ec';
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  // ground contour shadows
  ctx.strokeStyle = 'rgba(170,190,205,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    const y0 = horizonY + 20 + i * 32;
    ctx.moveTo(-10, y0);
    for (let x = 0; x <= W + 10; x += 32) {
      ctx.quadraticCurveTo(x + 16, y0 + Math.sin(x * 0.05 + i) * 6, x + 32, y0);
    }
    ctx.stroke();
  }

  // ---------- frozen waterway (foreground) ----------
  const iceTop = 408;
  g = ctx.createLinearGradient(0, iceTop, 0, H);
  g.addColorStop(0, '#bcd2de');
  g.addColorStop(0.2, '#a9c3d4');
  g.addColorStop(0.6, '#9db8cc');
  g.addColorStop(1, '#89a8bf');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-10, iceTop + 8);
  ctx.quadraticCurveTo(W * 0.3, iceTop - 8, W * 0.55, iceTop + 4);
  ctx.quadraticCurveTo(W * 0.8, iceTop + 12, W + 10, iceTop + 2);
  ctx.lineTo(W + 10, H + 10);
  ctx.lineTo(-10, H + 10);
  ctx.closePath();
  ctx.fill();

  // ice edge snow lip
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(-10, iceTop + 8);
  ctx.quadraticCurveTo(W * 0.3, iceTop - 8, W * 0.55, iceTop + 4);
  ctx.quadraticCurveTo(W * 0.8, iceTop + 12, W + 10, iceTop + 2);
  ctx.lineTo(W + 10, iceTop + 10);
  ctx.quadraticCurveTo(W * 0.8, iceTop + 20, W * 0.55, iceTop + 12);
  ctx.quadraticCurveTo(W * 0.3, iceTop + 0, -10, iceTop + 18);
  ctx.closePath();
  ctx.fill();

  // cracks in ice
  ctx.strokeStyle = 'rgba(230,240,246,0.55)';
  ctx.lineWidth = 1.2;
  const ir = rnd(42);
  for (let i = 0; i < 14; i++) {
    let x = ir() * W, y = iceTop + 15 + ir() * (H - iceTop - 25);
    ctx.beginPath();
    ctx.moveTo(x, y);
    let ang = ir() * Math.PI * 2;
    for (let s = 0; s < 5; s++) {
      const len = 10 + ir() * 22;
      ang += (ir() - 0.5) * 1.4;
      x += Math.cos(ang) * len;
      y += Math.sin(ang) * len * 0.5;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // sheen streaks on ice
  ctx.save();
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.ellipse(60 + i * 75, iceTop + 30 + (i % 3) * 28, 55, 7, -0.15, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // ---------- leafless trees ----------
  function branch(x, y, ang, len, w, depth, r) {
    if (depth <= 0 || len < 3) return;
    const x2 = x + Math.cos(ang) * len;
    const y2 = y + Math.sin(ang) * len;
    ctx.strokeStyle = depth > 3 ? '#4a3a30' : '#5c4a3d';
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    const n = depth > 4 ? 3 : 2;
    for (let i = 0; i < n; i++) {
      const spread = 0.45 + r() * 0.5;
      branch(x2, y2, ang + (r() - 0.5) * spread * 2, len * (0.62 + r() * 0.15), w * 0.65, depth - 1, r);
    }
  }
  function tree(x, groundY, scale, seed) {
    const r = rnd(seed);
    ctx.save();
    // trunk
    ctx.fillStyle = '#4a382e';
    ctx.beginPath();
    ctx.moveTo(x - 5 * scale, groundY);
    ctx.quadraticCurveTo(x - 3 * scale, groundY - 20 * scale, x - 2 * scale, groundY - 40 * scale);
    ctx.lineTo(x + 2 * scale, groundY - 40 * scale);
    ctx.quadraticCurveTo(x + 3 * scale, groundY - 20 * scale, x + 5 * scale, groundY);
    ctx.closePath();
    ctx.fill();
    branch(x, groundY - 36 * scale, -Math.PI / 2, 22 * scale, 5 * scale, 6, r);
    // snow at base
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(x, groundY + 2, 26 * scale, 7 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  tree(70, 305, 1.0, 11);
  tree(455, 310, 0.9, 23);
  tree(490, 300, 0.7, 31);
  tree(30, 295, 0.65, 55);
  // small distant trees
  tree(150, 300, 0.5, 71);
  tree(370, 302, 0.45, 83);

  // ---------- wooden fence ----------
  function fence(x0, y0, x1, y1, n, h, seed) {
    const r = rnd(seed);
    ctx.save();
    const posts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const x = lerp(x0, x1, t);
      const y = lerp(y0, y1, t);
      posts.push({ x, y });
    }
    // rails (draw behind posts)
    ctx.strokeStyle = '#7a6248';
    ctx.lineWidth = 4;
    for (const off of [0.25, 0.65]) {
      ctx.beginPath();
      for (let i = 0; i < posts.length; i++) {
        const p = posts[i];
        const ry = p.y - h * off;
        if (i === 0) ctx.moveTo(p.x, ry);
        else ctx.lineTo(p.x, ry);
      }
      ctx.stroke();
    }
    // posts
    for (const p of posts) {
      const ph = h * (0.9 + r() * 0.2);
      ctx.fillStyle = '#8b6f52';
      ctx.fillRect(p.x - 3, p.y - ph, 6, ph + 4);
      ctx.fillStyle = 'rgba(60,40,25,0.35)';
      ctx.fillRect(p.x - 3, p.y - ph, 2, ph + 4);
      ctx.fillStyle = '#a6876a';
      ctx.fillRect(p.x - 3, p.y - ph, 6, 3);
      // snow caps
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(p.x, p.y - ph, 5, 3, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // rail snow
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    for (const off of [0.25]) {
      ctx.beginPath();
      for (let i = 0; i < posts.length; i++) {
        const p = posts[i];
        const ry = p.y - h * off - 3.5;
        if (i === 0) ctx.moveTo(p.x, ry);
        else ctx.lineTo(p.x, ry);
      }
      ctx.stroke();
    }
    ctx.restore();
  }
  fence(40, 340, 200, 348, 8, 34, 101);
  fence(300, 350, 490, 336, 8, 32, 137);

  // ---------- farmhouse ----------
  const hx = 150, hy = 235; // top-left of main body
  const hw = 220, hh = 105; // main body

  // slight perspective ground shadow
  ctx.fillStyle = 'rgba(160,180,195,0.4)';
  ctx.beginPath();
  ctx.ellipse(hx + hw / 2, hy + hh + 4, hw * 0.55, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // --- main brick body ---
  g = ctx.createLinearGradient(0, hy, 0, hy + hh);
  g.addColorStop(0, '#9c5a44');
  g.addColorStop(1, '#7e4534');
  ctx.fillStyle = g;
  ctx.fillRect(hx, hy, hw, hh);

  // brick texture
  ctx.save();
  ctx.beginPath();
  ctx.rect(hx, hy, hw, hh);
  ctx.clip();
  const br = rnd(5);
  for (let row = 0; row * 8 < hh; row++) {
    for (let col = -1; col * 18 < hw + 18; col++) {
      const bx = hx + col * 18 + (row % 2 ? 9 : 0) + (br() - 0.5) * 2;
      const by = hy + row * 8 + 1;
      const shade = 0.75 + br() * 0.5;
      ctx.fillStyle = `rgba(${Math.floor(190 * shade)},${Math.floor(105 * shade)},${Math.floor(80 * shade)},0.7)`;
      ctx.fillRect(bx + 1, by, 15.5, 6);
      // mortar lines
      ctx.fillStyle = 'rgba(225,220,215,0.35)';
      ctx.fillRect(bx, by + 6, 18, 1);
      ctx.fillRect(bx, by, 1, 7);
    }
  }
  // subtle wall shading
  const wg = ctx.createLinearGradient(hx, 0, hx + hw, 0);
  wg.addColorStop(0, 'rgba(255,235,220,0.18)');
  wg.addColorStop(1, 'rgba(0,0,0,0.18)');
  ctx.fillStyle = wg;
  ctx.fillRect(hx, hy, hw, hh);
  ctx.restore();

  // --- side wing (right, slightly darker) ---
  const sx = hx + hw - 6, sy = hy + 26, sw = 80, sh = hh - 26;
  g = ctx.createLinearGradient(0, sy, 0, sy + sh);
  g.addColorStop(0, '#8a4f3c');
  g.addColorStop(1, '#6d3b2c');
  ctx.fillStyle = g;
  ctx.fillRect(sx, sy, sw, sh);
  ctx.save();
  ctx.beginPath();
  ctx.rect(sx, sy, sw, sh);
  ctx.clip();
  for (let row = 0; row * 8 < sh; row++) {
    for (let col = 0; col * 18 < sw + 18; col++) {
      const bx2 = sx + col * 18 + (row % 2 ? 9 : 0);
      const by2 = sy + row * 8 + 1;
      const s2 = 0.7 + br() * 0.4;
      ctx.fillStyle = `rgba(${Math.floor(170 * s2)},${Math.floor(95 * s2)},${Math.floor(72 * s2)},0.7)`;
      ctx.fillRect(bx2 + 1, by2, 15.5, 6);
    }
  }
  ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.fillRect(sx, sy, sw, sh);

  // --- windows (warm light) ---
  function windowPane(x, y, w, h) {
    // frame
    ctx.fillStyle = '#e8e2d5';
    ctx.fillRect(x - 3, y - 3, w + 6, h + 6);
    ctx.fillStyle = '#5b4632';
    ctx.fillRect(x - 2, y - 2, w + 4, h + 4);
    // glow
    const glow = ctx.createRadialGradient(x + w / 2, y + h / 2, 2, x + w / 2, y + h / 2, w * 1.2);
    glow.addColorStop(0, '#ffe9a8');
    glow.addColorStop(0.6, '#ffd479');
    glow.addColorStop(1, '#c98f3a');
    ctx.fillStyle = glow;
    ctx.fillRect(x, y, w, h);
    // panes
    ctx.strokeStyle = '#5b4632';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h);
    ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2);
    ctx.stroke();
    // glass shine
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x + w * 0.45, y);
    ctx.lineTo(x + w * 0.7, y);
    ctx.lineTo(x + w * 0.25, y + h);
    ctx.closePath();
    ctx.fill();
    // light spill
    ctx.fillStyle = 'rgba(255,220,140,0.15)';
    ctx.fillRect(x - 5, y + h + 3, w + 10, 22);
    // sill + snow
    ctx.fillStyle = '#e8e2d5';
    ctx.fillRect(x - 4, y + h + 3, w + 8, 4);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x - 4, y + h + 1, w + 8, 3);
  }
  windowPane(hx + 22, hy + 24, 26, 32);
  windowPane(hx + hw - 60, hy + 24, 26, 32);
  windowPane(hx + 70, hy + 58, 22, 26); // door window area
  windowPane(sx + 26, sy + 22, 22, 24);

  // --- door ---
  ctx.fillStyle = '#4b3527';
  ctx.fillRect(hx + 66, hy + 52, 30, hh - 52);
  ctx.strokeStyle = '#3a281e';
  ctx.lineWidth = 2;
  ctx.strokeRect(hx + 66, hy + 52, 30, hh - 52);
  ctx.strokeRect(hx + 69, hy + 55, 24, hh - 58);
  ctx.fillStyle = '#d8b56a';
  ctx.beginPath();
  ctx.arc(hx + 90, hy + 84, 2.2, 0, Math.PI * 2);
  ctx.fill();
  // steps with snow
  ctx.fillStyle = '#cfd6da';
  ctx.fillRect(hx + 60, hy + hh, 42, 6);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(hx + 58, hy + hh - 2, 46, 5);

  // --- roof (main) ---
  const roofPeakY = hy - 62;
  const roofOverhang = 12;
  g = ctx.createLinearGradient(0, roofPeakY, 0, hy + 6);
  g.addColorStop(0, '#f4f8fa');
  g.addColorStop(1, '#d3dde4');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(hx + hw / 2, roofPeakY);
  ctx.lineTo(hx - roofOverhang, hy + 6);
  ctx.lineTo(hx + hw + roofOverhang, hy + 6);
  ctx.closePath();
  ctx.fill();
  // ridge highlight
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(hx + hw / 2 - 4, roofPeakY + 2);
  ctx.lineTo(hx + hw / 2 + 4, roofPeakY + 2);
  ctx.stroke();
  // roof shading (right face darker)
  ctx.fillStyle = 'rgba(150,170,185,0.28)';
  ctx.beginPath();
  ctx.moveTo(hx + hw / 2, roofPeakY);
  ctx.lineTo(hx + hw + roofOverhang, hy + 6);
  ctx.lineTo(hx + hw / 2, hy + 6);
  ctx.closePath();
  ctx.fill();
  // eave snow drips
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(hx - roofOverhang, hy + 6);
  for (let x = hx - roofOverhang; x <= hx + hw + roofOverhang; x += 8) {
    ctx.quadraticCurveTo(x + 4, hy + 10 + Math.sin(x) * 3, x + 8, hy + 6);
  }
  ctx.lineTo(hx + hw + roofOverhang, hy + 2);
  ctx.lineTo(hx - roofOverhang, hy + 2);
  ctx.closePath();
  ctx.fill();

  // --- wing roof ---
  const wrY = sy - 30;
  g = ctx.createLinearGradient(0, wrY, 0, sy + 4);
  g.addColorStop(0, '#e9eff3');
  g.addColorStop(1, '#c3ced6');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(sx + sw / 2, wrY);
  ctx.lineTo(sx - 10, sy + 4);
  ctx.lineTo(sx + sw + 10, sy + 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(sx + sw / 2 - 3, wrY + 2);
  ctx.lineTo(sx + sw / 2 + 3, wrY + 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(150,170,185,0.28)';
  ctx.beginPath();
  ctx.moveTo(sx + sw / 2, wrY);
  ctx.lineTo(sx + sw + 10, sy + 4);
  ctx.lineTo(sx + sw / 2, sy + 4);
  ctx.closePath();
  ctx.fill();

  // --- chimneys (two) ---
  function chimney(x, topY, w, h) {
    // brick body
    g = ctx.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, '#94543f');
    g.addColorStop(1, '#6e3c2d');
    ctx.fillStyle = g;
    ctx.fillRect(x, topY, w, h);
    // brick lines
    ctx.strokeStyle = 'rgba(230,220,210,0.3)';
    ctx.lineWidth = 1;
    for (let y = topY + 5; y < topY + h; y += 5) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
    }
    // cap
    ctx.fillStyle = '#5f3326';
    ctx.fillRect(x - 3, topY - 4, w + 6, 5);
    // snow cap
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(x - 3, topY - 4);
    ctx.quadraticCurveTo(x + w / 2, topY - 12, x + w + 3, topY - 4);
    ctx.closePath();
    ctx.fill();
    // smoke
    ctx.save();
    for (let i = 0; i < 5; i++) {
      const t = i / 5;
      const puffs = [
        [x + w / 2 - 2 + t * 14, topY - 18 - t * 55, 7 + t * 10],
        [x + w / 2 + 4 + t * 16, topY - 26 - t * 58, 5 + t * 8],
      ];
      for (const [px, py, pr] of puffs) {
        ctx.fillStyle = `rgba(240,244,247,${0.4 - t * 0.32})`;
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }
  chimney(hx + 34, roofPeakY + 16, 18, 46);
  chimney(hx + hw - 66, roofPeakY + 26, 15, 40);

  // smoke shadows softening
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.filter = 'blur(2px)';
  ctx.restore();

  // ---------- falling / resting snow sparkles ----------
  const sr = rnd(99);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 60; i++) {
    const x = sr() * W, y = sr() * H;
    ctx.globalAlpha = 0.3 + sr() * 0.5;
    ctx.fillRect(x, y, 1.5, 1.5);
  }
  ctx.globalAlpha = 1;

  // ---------- subtle falling snowflakes ----------
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  const fr = rnd(3);
  for (let i = 0; i < 70; i++) {
    const x = fr() * W, y = fr() * H;
    const r2 = 0.8 + fr() * 1.4;
    ctx.globalAlpha = 0.3 + fr() * 0.4;
    ctx.beginPath();
    ctx.arc(x, y, r2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // vignette
  g = ctx.createRadialGradient(W / 2, H / 2, W * 0.35, W / 2, H / 2, W * 0.75);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(30,45,60,0.18)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}