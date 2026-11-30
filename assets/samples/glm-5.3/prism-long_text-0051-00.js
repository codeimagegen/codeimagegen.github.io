async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  canvas.style.width = '100%'; canvas.style.height = '100%';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // helpers
  const rnd = (() => { let s = 42; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })();
  const lerp = (a, b, t) => a + (b - a) * t;

  // --- Sky: clear blue with subtle gradient and haze near horizon ---
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#1b6fd6');
  sky.addColorStop(0.55, '#8ec9f2');
  sky.addColorStop(0.78, '#dff0fb');
  sky.addColorStop(1, '#f4f2e6');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Sun glow
  const sun = ctx.createRadialGradient(430, 90, 5, 430, 90, 160);
  sun.addColorStop(0, 'rgba(255,255,240,0.95)');
  sun.addColorStop(0.3, 'rgba(255,250,215,0.35)');
  sun.addColorStop(1, 'rgba(255,250,215,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(230, 0, 282, 300);

  // --- Distant skyline (hazy, mix of traditional + modern) ---
  function distantSkyline(baseY, alpha, scale, colorTop, colorBot) {
    let x = -20;
    while (x < W + 20) {
      const bw = lerp(12, 45, rnd()) * scale;
      const bh = lerp(20, 110, rnd()) * scale;
      const g = ctx.createLinearGradient(x, baseY - bh, x, baseY);
      g.addColorStop(0, colorTop);
      g.addColorStop(1, colorBot);
      ctx.fillStyle = g;
      ctx.globalAlpha = alpha;
      ctx.fillRect(x, baseY - bh, bw, bh);
      // spires / traditional roofs occasionally
      if (rnd() < 0.18) {
        ctx.beginPath();
        ctx.moveTo(x + bw / 2, baseY - bh - 14 * scale);
        ctx.lineTo(x + bw * 0.2, baseY - bh);
        ctx.lineTo(x + bw * 0.8, baseY - bh);
        ctx.fill();
      }
      if (rnd() < 0.12) {
        ctx.fillRect(x + bw / 2 - 1, baseY - bh - 10 * scale, 2, 10 * scale);
      }
      x += bw + lerp(2, 14, rnd()) * scale;
    }
    ctx.globalAlpha = 1;
  }
  distantSkyline(352, 0.35, 1.4, 'rgba(120,160,200,0.9)', 'rgba(180,205,225,0.9)');
  distantSkyline(362, 0.5, 1.1, 'rgba(95,135,180,0.9)', 'rgba(150,180,205,0.9)');
  distantSkyline(374, 0.7, 0.9, 'rgba(70,105,150,0.95)', 'rgba(120,150,180,0.95)');

  // --- Ground: park with trees and winding paths ---
  const ground = ctx.createLinearGradient(0, 368, 0, H);
  ground.addColorStop(0, '#7fae5c');
  ground.addColorStop(0.4, '#4d8a3a');
  ground.addColorStop(1, '#2f5e28');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 368, W, H - 368);

  // winding pathway
  ctx.save();
  ctx.strokeStyle = '#e8dcc0';
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-10, 470);
  ctx.bezierCurveTo(140, 420, 200, 500, 320, 460);
  ctx.bezierCurveTo(400, 435, 460, 470, 530, 445);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(200,185,150,0.5)';
  ctx.lineWidth = 28;
  ctx.stroke();
  ctx.restore();

  // small tree blobs across ground
  function treeBlob(x, y, r, hue) {
    for (let i = 0; i < 6; i++) {
      const ox = (rnd() - 0.5) * r, oy = (rnd() - 0.5) * r * 0.7;
      const rr = r * lerp(0.4, 0.7, rnd());
      const g = ctx.createRadialGradient(x + ox - rr * 0.3, y + oy - rr * 0.4, 1, x + ox, y + oy, rr);
      g.addColorStop(0, `hsl(${hue + rnd() * 15},55%,52%)`);
      g.addColorStop(1, `hsl(${hue},50%,30%)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x + ox, y + oy, rr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#5a4632';
    ctx.fillRect(x - 1.5, y, 3, r * 0.8);
  }
  for (let i = 0; i < 60; i++) {
    const y = 375 + rnd() * 135;
    const depth = (y - 375) / 137;
    treeBlob(rnd() * W, y, lerp(4, 14, depth) * (rnd() * 0.5 + 0.75), 100 + rnd() * 25);
  }

  // --- Vertical-forest skyscrapers ---
  // Each building: mirrored glass facade w/ sky+city reflections + green balconies
  function drawFacade(x, w, top, bot) {
    // mirrored gradient (sky reflection at top, city at bottom)
    const g = ctx.createLinearGradient(x, top, x + w, bot);
    const r = () => lerp(top, bot, 0);
    // diagonal-ish glass look
    const stops = [
      [0.00, '#9fd4f5'], [0.15, '#5fa8e0'], [0.35, '#bfe3f7'],
      [0.55, '#3c6f9e'], [0.75, '#8fc0dd'], [1.00, '#2a4a6e']
    ];
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    ctx.fillStyle = g;
    ctx.fillRect(x, top, w, bot - top);
    // horizontal mullions
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1;
    for (let yy = top; yy < bot; yy += 10) {
      ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke();
    }
    // window grid reflections
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    for (let yy = top + 3; yy < bot - 4; yy += 10) {
      for (let xx = x + 3; xx < x + w - 4; xx += 8) {
        if (rnd() < 0.35) ctx.fillRect(xx, yy, 4, 5);
      }
    }
    // gleam highlight
    const gl = ctx.createLinearGradient(x, top, x + w * 0.5, bot);
    gl.addColorStop(0, 'rgba(255,255,255,0.35)');
    gl.addColorStop(0.4, 'rgba(255,255,255,0.05)');
    gl.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gl;
    ctx.fillRect(x, top, w, bot - top);
  }

  function drawFoliage(x, y, w, density) {
    for (let i = 0; i < density; i++) {
      const fx = x + rnd() * w;
      const fy = y + (rnd() - 0.5) * 6;
      const rr = lerp(3, 7, rnd());
      const g = ctx.createRadialGradient(fx - 1, fy - 2, 0.5, fx, fy, rr);
      const hue = lerp(95, 135, rnd());
      g.addColorStop(0, `hsl(${hue},60%,55%)`);
      g.addColorStop(1, `hsl(${hue},55%,28%)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      // slightly irregular blobs
      ctx.moveTo(fx, fy - rr);
      ctx.quadraticCurveTo(fx + rr, fy - rr * 0.6, fx + rr * 0.8, fy + rr * 0.4);
      ctx.quadraticCurveTo(fx + rr * 0.3, fy + rr, fx - rr * 0.5, fy + rr * 0.8);
      ctx.quadraticCurveTo(fx - rr, fy, fx, fy - rr);
      ctx.fill();
    }
  }

  function tower(x, w, topY, botY, terraceStep) {
    // shadow side
    ctx.fillStyle = 'rgba(20,35,55,0.35)';
    ctx.fillRect(x - 3, topY, 5, botY - topY);

    drawFacade(x, w, topY, botY);

    // green terraces cascading down
    for (let yy = topY + 14; yy < botY - 10; yy += terraceStep) {
      const inset = Math.max(2, (yy - topY) / (botY - topY) * (w * 0.18));
      const tw = w - inset * 2;
      // balcony slab
      ctx.fillStyle = 'rgba(235,235,235,0.85)';
      ctx.fillRect(x + inset - 2, yy - 1, tw + 4, 3);
      // cascading canopy spilling over edges
      drawFoliage(x + inset, yy, tw, Math.round(tw / 4));
      // drooping spill on the shadow side
      drawFoliage(x + inset - 3, yy + 3, 8, 4);
    }
    // dense crown of green at top
    drawFoliage(x - 4, topY, w + 8, 26);
    drawFoliage(x + 2, topY - 6, w - 4, 20);
  }

  // Back towers
  tower(60, 70, 70, 372, 26);
  tower(300, 64, 100, 372, 28);

  // Main foreground towers
  tower(150, 88, 40, 376, 22);
  tower(255, 76, 78, 374, 24);
  tower(378, 58, 118, 372, 25);

  // fractal-like vine pattern climbing a facade
  ctx.strokeStyle = 'rgba(40,90,40,0.5)';
  function vine(x, y, len, ang, depth) {
    if (depth === 0 || len < 2) return;
    const nx = x + Math.cos(ang) * len, ny = y + Math.sin(ang) * len;
    ctx.lineWidth = depth * 0.5;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.stroke();
    if (depth % 2 === 0) drawFoliage(nx, ny, 6, 3);
    vine(nx, ny, len * 0.72, ang - 0.5, depth - 1);
    vine(nx, ny, len * 0.72, ang + 0.5, depth - 1);
  }
  vine(160, 370, 22, -Math.PI / 2 + 0.2, 5);
  vine(236, 370, 20, -Math.PI / 2 - 0.15, 5);
  vine(300, 370, 18, -Math.PI / 2 + 0.3, 4);

  // --- Atmospheric light rays & haze ---
  ctx.globalCompositeOperation = 'screen';
  const ray = ctx.createLinearGradient(430, 60, 100, 500);
  ray.addColorStop(0, 'rgba(255,255,230,0.22)');
  ray.addColorStop(0.5, 'rgba(255,255,230,0.07)');
  ray.addColorStop(1, 'rgba(255,255,230,0)');
  ctx.fillStyle = ray;
  ctx.beginPath();
  ctx.moveTo(390, 40); ctx.lineTo(470, 40); ctx.lineTo(180, 512); ctx.lineTo(20, 512);
  ctx.closePath(); ctx.fill();
  ctx.globalCompositeOperation = 'source-over';

  // horizon haze band
  const haze = ctx.createLinearGradient(0, 340, 0, 390);
  haze.addColorStop(0, 'rgba(225,240,250,0)');
  haze.addColorStop(0.5, 'rgba(225,240,250,0.4)');
  haze.addColorStop(1, 'rgba(225,240,250,0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 340, W, 50);

  // subtle vignette
  const vg = ctx.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 380);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,10,30,0.22)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
}