<script>
async function render(stage) {
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.borderRadius = '4px';

  const cv = document.createElement('canvas');
  cv.width = 512; cv.height = 512;
  cv.style.display = 'block';
  stage.appendChild(cv);
  const ctx = cv.getContext('2d');

  // seeded PRNG for consistent detail
  let seed = 20240117;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  const rr = (a, b) => a + rnd() * (b - a);

  // ---------- SKY ----------
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, '#8fb6d9');
  sky.addColorStop(0.45, '#b9d3e6');
  sky.addColorStop(0.8, '#dde8ee');
  sky.addColorStop(1, '#eef2f2');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 330);

  // sun glow (soft, low)
  let g = ctx.createRadialGradient(400, 90, 5, 400, 90, 140);
  g.addColorStop(0, 'rgba(255,252,240,0.55)');
  g.addColorStop(1, 'rgba(255,252,240,0)');
  ctx.fillStyle = g;
  ctx.fillRect(260, 0, 252, 260);

  // ---------- CLOUDS ----------
  function cloud(cx, cy, s, alpha) {
    ctx.save();
    ctx.filter = 'blur(' + (s * 0.22) + 'px)';
    for (let i = 0; i < 9; i++) {
      const px = cx + rr(-s, s) * 0.9, py = cy + rr(-s * 0.25, s * 0.25);
      const r = rr(s * 0.28, s * 0.6);
      const cg = ctx.createRadialGradient(px, py - r * 0.3, 1, px, py, r);
      cg.addColorStop(0, 'rgba(255,255,255,' + alpha + ')');
      cg.addColorStop(1, 'rgba(240,244,248,0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.ellipse(px, py, r, r * 0.6, 0, 0, 7);
      ctx.fill();
    }
    ctx.restore();
  }
  cloud(120, 70, 55, 0.9);
  cloud(330, 45, 45, 0.8);
  cloud(430, 120, 40, 0.7);
  cloud(220, 130, 65, 0.55);
  cloud(60, 170, 45, 0.5);
  cloud(480, 60, 35, 0.75);

  // ---------- DISTANT TREE LINE ----------
  ctx.save();
  ctx.filter = 'blur(1.5px)';
  ctx.fillStyle = 'rgba(150,165,180,0.55)';
  for (let x = 0; x < 512; x += 6) {
    const h = 8 + Math.sin(x * 0.05) * 5 + rr(-3, 4);
    ctx.fillRect(x, 296 - h, 6, h + 4);
  }
  ctx.restore();

  // ---------- SNOW FIELD ----------
  const field = ctx.createLinearGradient(0, 295, 0, 400);
  field.addColorStop(0, '#eef4f7');
  field.addColorStop(0.5, '#e2ebf1');
  field.addColorStop(1, '#d7e2ea');
  ctx.fillStyle = field;
  ctx.fillRect(0, 293, 512, 115);

  // drift shadows
  function drift(y, amp, col) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 8)
      ctx.lineTo(x, y + Math.sin(x * 0.02 + y) * amp + Math.sin(x * 0.07 + y * 2) * amp * 0.4);
    ctx.lineTo(512, y + 60); ctx.lineTo(0, y + 60); ctx.closePath();
    ctx.fillStyle = col; ctx.fill();
  }
  drift(310, 5, 'rgba(255,255,255,0.5)');
  drift(345, 7, 'rgba(190,205,216,0.35)');
  drift(370, 6, 'rgba(255,255,255,0.45)');

  // ---------- FARMHOUSE ----------
  const hx = 210, hy = 218, hw = 110, hh = 90; // main body
  // side wing
  ctx.fillStyle = '#6e4436';
  ctx.fillRect(hx - 62, hy + 26, 62, hh - 26);
  // wing roof
  ctx.beginPath();
  ctx.moveTo(hx - 70, hy + 30); ctx.lineTo(hx - 2, hy + 2); ctx.lineTo(hx - 2, hy + 32); ctx.closePath();
  ctx.fillStyle = '#4c3a38'; ctx.fill();
  // main wall with bricks
  function bricks(x0, y0, w, h, base) {
    ctx.save();
    ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
    ctx.fillStyle = base; ctx.fillRect(x0, y0, w, h);
    const bh = 7, bw = 16;
    for (let row = 0; row * bh < h; row++) {
      for (let col = -1; col * bw < w + bw; col++) {
        const bx = x0 + col * bw + (row % 2 ? bw / 2 : 0);
        const by = y0 + row * bh;
        const v = rr(-14, 14);
        ctx.fillStyle = 'rgb(' + Math.max(0, 128 + v) + ',' + (72 + v * 0.6 | 0) + ',' + (58 + v * 0.5 | 0) + ')';
        ctx.fillRect(bx + 0.7, by + 0.7, bw - 1.4, bh - 1.4);
      }
    }
    // shading
    const sh = ctx.createLinearGradient(x0, 0, x0 + w, 0);
    sh.addColorStop(0, 'rgba(40,30,40,0.25)');
    sh.addColorStop(0.5, 'rgba(0,0,0,0)');
    sh.addColorStop(1, 'rgba(255,240,230,0.15)');
    ctx.fillStyle = sh; ctx.fillRect(x0, y0, w, h);
    ctx.restore();
  }
  bricks(hx, hy, hw, hh, '#8a4f3c');
  bricks(hx - 62, hy + 26, 62, hh - 26, '#7d4a39');

  // main gable roof
  ctx.beginPath();
  ctx.moveTo(hx - 16, hy);
  ctx.lineTo(hx + hw / 2, hy - 52);
  ctx.lineTo(hx + hw + 16, hy);
  ctx.lineTo(hx + hw + 16, hy + 6);
  ctx.lineTo(hx - 16, hy + 6);
  ctx.closePath();
  const roofG = ctx.createLinearGradient(hx, hy - 52, hx + hw, hy);
  roofG.addColorStop(0, '#3d3238');
  roofG.addColorStop(1, '#5a4a4e');
  ctx.fillStyle = roofG; ctx.fill();
  // roof snow cap
  ctx.beginPath();
  ctx.moveTo(hx - 16, hy + 2);
  ctx.lineTo(hx + hw / 2, hy - 56);
  ctx.lineTo(hx + hw + 16, hy + 2);
  ctx.lineTo(hx + hw + 10, hy + 2);
  ctx.lineTo(hx + hw / 2, hy - 48);
  ctx.lineTo(hx - 10, hy + 2);
  ctx.closePath();
  ctx.fillStyle = '#f6fafc'; ctx.fill();

  // chimneys (two)
  function chimney(cx0, topY, w, h) {
    bricks(cx0, topY, w, h, '#7a4536');
    ctx.fillStyle = '#4a3a3a'; ctx.fillRect(cx0 - 2, topY - 4, w + 4, 5);
    // snow on cap
    ctx.fillStyle = '#f4f8fb';
    ctx.fillRect(cx0 - 3, topY - 6, w + 6, 3);
  }
  chimney(hx + 14, hy - 46, 13, 48);
  chimney(hx + 76, hy - 32, 13, 34);

  // smoke
  function smoke(sx, sy) {
    ctx.save();
    ctx.filter = 'blur(3px)';
    for (let i = 0; i < 14; i++) {
      const t = i / 14;
      const px = sx + t * 26 + rr(-4, 4), py = sy - t * 58 + rr(-3, 3);
      const r = 4 + t * 9;
      ctx.fillStyle = 'rgba(225,228,232,' + (0.35 * (1 - t)) + ')';
      ctx.beginPath(); ctx.arc(px, py, r, 0, 7); ctx.fill();
    }
    ctx.restore();
  }
  smoke(hx + 20, hy - 50);
  smoke(hx + 82, hy - 36);

  // windows (warm glow)
  function win(x, y, w, h) {
    const wg = ctx.createLinearGradient(x, y, x, y + h);
    wg.addColorStop(0, '#ffd98a');
    wg.addColorStop(1, '#e8a94e');
    ctx.fillStyle = wg;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#3a2c28'; ctx.lineWidth = 1.6;
    ctx.strokeRect(x, y, w, h);
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h);
    ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2);
    ctx.stroke();
    // sill snow
    ctx.fillStyle = '#f4f8fb';
    ctx.fillRect(x - 3, y + h + 1, w + 6, 3.5);
    // glow
    const gl = ctx.createRadialGradient(x + w / 2, y + h / 2, 2, x + w / 2, y + h / 2, w * 2);
    gl.addColorStop(0, 'rgba(255,210,130,0.28)');
    gl.addColorStop(1, 'rgba(255,210,130,0)');
    ctx.fillStyle = gl;
    ctx.fillRect(x - w, y - h, w * 3, h * 3);
  }
  win(hx + 16, hy + 18, 18, 22);
  win(hx + 52, hy + 18, 18, 22);
  win(hx + 16, hy + 58, 18, 22);
  win(hx - 46, hy + 40, 15, 18);

  // door
  ctx.fillStyle = '#3c2a20';
  ctx.fillRect(hx + 47, hy + 60, 17, 30);
  ctx.fillStyle = '#e8c06a';
  ctx.beginPath(); ctx.arc(hx + 61, hy + 76, 1.6, 0, 7); ctx.fill();
  // snow at base of house
  ctx.fillStyle = '#f2f7fa';
  ctx.beginPath();
  ctx.ellipse(hx + hw / 2 - 20, hy + hh + 4, hw / 2 + 30, 9, 0, 0, 7);
  ctx.fill();

  // ---------- FENCE ----------
  function fence(x0, y0, x1, y1, scale0, scale1) {
    const n = 9;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
      const s = scale0 + (scale1 - scale0) * t;
      // rails first (behind look)
      ctx.strokeStyle = '#6b5138'; ctx.lineWidth = Math.max(1, s * 2.2);
      ctx.beginPath();
      ctx.moveTo(x0 + (x1 - x0) * Math.max(0, t - 0.15), y0 + (y1 - y0) * (t - 0.15) - s * 3);
      ctx.lineTo(x + s * 2, y - s * 3); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x0 + (x1 - x0) * Math.max(0, t - 0.15), y0 + (y1 - y0) * (t - 0.15) - s * 7);
      ctx.lineTo(x + s * 2, y - s * 7); ctx.stroke();
      // post
      ctx.fillStyle = '#5d452f';
      ctx.fillRect(x - s * 0.8, y - s * 10, s * 1.8, s * 10);
      // snow on post
      ctx.fillStyle = '#f2f7fa';
      ctx.fillRect(x - s * 1.1, y - s * 11, s * 2.4, s * 1.6);
    }
  }
  fence(18, 372, 175, 348, 3.4, 2.2);
  fence(350, 349, 500, 380, 2.2, 3.6);

  // ---------- LEAFLESS TREES ----------
  function tree(x, y, len, ang, w, depth) {
    if (depth === 0 || len < 3) return;
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
    ctx.strokeStyle = depth > 2 ? '#4a3a30' : '#55443a';
    ctx.lineWidth = Math.max(0.6, w);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke();
    // snow dusting on upper branches
    if (depth <= 3 && rnd() > 0.4) {
      ctx.strokeStyle = 'rgba(245,250,253,0.85)';
      ctx.lineWidth = Math.max(0.5, w * 0.5);
      ctx.beginPath();
      ctx.moveTo(x + (y - y2) * 0.15, y - Math.abs(ang) * 0.02);
      ctx.lineTo(x2, y2); ctx.stroke();
    }
    const nb = depth > 4 ? 2 : (rnd() > 0.3 ? 3 : 2);
    for (let i = 0; i < nb; i++)
      tree(x2, y2, len * rr(0.6, 0.78), ang + rr(-0.55, 0.55), w * 0.62, depth - 1);
  }
  // big tree left
  tree(70, 350, 62, -Math.PI / 2 - 0.08, 6, 6);
  tree(48, 352, 40, -Math.PI / 2 + 0.35, 3.5, 5);
  // trees right
  tree(455, 358, 55, -Math.PI / 2 + 0.05, 5, 6);
  tree(492, 352, 38, -Math.PI / 2 - 0.2, 3, 5);
  // far small trees
  tree(330, 322, 26, -Math.PI / 2, 2.2, 4);
  tree(160, 320, 22, -Math.PI / 2 + 0.1, 1.8, 4);

  // ---------- FROZEN WATERWAY ----------
  const ice = ctx.createLinearGradient(0, 398, 0, 512);
  ice.addColorStop(0, '#c9d9e4');
  ice.addColorStop(0.25, '#dbe7ee');
  ice.addColorStop(0.7, '#eef4f8');
  ice.addColorStop(1, '#d5e1e9');
  ctx.fillStyle = ice;
  ctx.fillRect(0, 396, 512, 116);

  // bank snow edge
  ctx.fillStyle = '#f4f9fc';
  ctx.beginPath();
  ctx.moveTo(0, 396);
  for (let x = 0; x <= 512; x += 16)
    ctx.lineTo(x, 396 + rr(-2, 3));
  ctx.lineTo(512, 402); ctx.lineTo(512, 394); ctx.lineTo(0, 394);
  ctx.closePath(); ctx.fill();

  // reflections (soft, blurred)
  ctx.save();
  ctx.filter = 'blur(4px)';
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = '#6e4436';
  ctx.fillRect(hx - 10, 410, 100, 26);
  ctx.fillStyle = '#3a2c28';
  ctx.fillRect(52, 414, 30, 20);
  ctx.fillRect(445, 414, 26, 18);
  ctx.restore();

  // ice cracks & sheen
  ctx.strokeStyle = 'rgba(160,185,205,0.55)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 16; i++) {
    const x = rr(0, 512), y = rr(410, 505);
    ctx.beginPath(); ctx.moveTo(x, y);
    let px = x, py = y;
    for (let s = 0; s < 3; s++) {
      px += rr(-30, 30); py += rr(2, 14);
      ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  // horizontal sheen bands
  for (let i = 0; i < 6; i++) {
    const y = rr(415, 500);
    const shg = ctx.createLinearGradient(0, y, 512, y);
    shg.addColorStop(0, 'rgba(255,255,255,0)');
    shg.addColorStop(rr(0.3, 0.7), 'rgba(255,255,255,0.35)');
    shg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = shg;
    ctx.fillRect(0, y, 512, rr(2, 5));
  }
  // snow patches on ice
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = 'rgba(250,253,255,' + rr(0.3, 0.6) + ')';
    ctx.beginPath();
    ctx.ellipse(rr(0, 512), rr(420, 500), rr(10, 40), rr(2, 5), 0, 0, 7);
    ctx.fill();
  }

  // ---------- FALLING SNOW / SPARKLE ----------
  for (let i = 0; i < 130; i++) {
    const x = rr(0, 512), y = rr(0, 512), r = rr(0.6, 1.8);
    ctx.fillStyle = 'rgba(255,255,255,' + rr(0.25, 0.85) + ')';
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }
  // foreground snow sparkles on field
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = 'rgba(255,255,255,' + rr(0.4, 0.9) + ')';
    ctx.fillRect(rr(0, 512), rr(300, 394), 1.4, 1.4);
  }

  // gentle vignette
  const vg = ctx.createRadialGradient(256, 256, 200, 256, 256, 380);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(30,40,55,0.18)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, 512, 512);
}
</script>