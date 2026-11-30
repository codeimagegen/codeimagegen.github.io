async function render(stage) {
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // soft round brush
  function softDot(x, y, r, color, alpha) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.globalAlpha = alpha;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  // sky gradient (twilight)
  const sky = ctx.createLinearGradient(0, 0, 0, 380);
  sky.addColorStop(0, '#1a2740');
  sky.addColorStop(0.5, '#3d5a80');
  sky.addColorStop(0.85, '#9db4c9');
  sky.addColorStop(1, '#dfe8ef');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 380);

  // faint sun glow low on horizon
  softDot(380, 360, 140, 'rgba(255,230,200,0.5)', 0.7);
  softDot(380, 360, 70, 'rgba(255,245,225,0.7)', 0.8);

  // distant hills
  function hill(baseY, amp, freq, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, baseY);
    for (let x = 0; x <= 512; x += 8) {
      ctx.lineTo(x, baseY + Math.sin(x * freq) * amp + Math.sin(x * freq * 2.7 + 2) * amp * 0.4);
    }
    ctx.lineTo(512, 512); ctx.lineTo(0, 512); ctx.closePath(); ctx.fill();
  }
  hill(330, 18, 0.012, '#c6d3dd');
  hill(365, 12, 0.02, '#dde6ec');

  // snow ground
  const ground = ctx.createLinearGradient(0, 380, 0, 512);
  ground.addColorStop(0, '#f2f6f9');
  ground.addColorStop(1, '#cdd9e2');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 370, 512, 142);
  // ground undulation
  hill(400, 10, 0.015, '#f7fafc');

  // snow drift mound under fox
  softDot(250, 430, 130, '#ffffff', 0.5);

  // falling snow
  for (let i = 0; i < 220; i++) {
    const x = Math.random() * 512, y = Math.random() * 512;
    const r = Math.random() * 2.2 + 0.5;
    ctx.globalAlpha = Math.random() * 0.6 + 0.2;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;

  // ---- FOX ----
  const cx = 240, cy = 400; // body center

  function furStroke(x1, y1, x2, y2, w, color, alpha) {
    ctx.strokeStyle = color;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2 + (Math.random() - 0.5) * 6, (y1 + y2) / 2, x2, y2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // shadow
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = '#8fa3b5';
  ctx.beginPath();
  ctx.ellipse(cx + 30, cy + 62, 130, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // tail (big fluffy, curled around)
  softDot(cx - 95, cy + 5, 58, '#ffffff', 0.95);
  softDot(cx - 115, cy + 20, 45, '#ffffff', 0.95);
  softDot(cx - 120, cy + 35, 34, '#e8eef3', 0.9);
  for (let i = 0; i < 60; i++) {
    const a = Math.random() * Math.PI * 2;
    const rr = Math.random() * 48;
    const x = cx - 100 + Math.cos(a) * rr, y = cy + 15 + Math.sin(a) * rr * 0.8;
    furStroke(x, y, x + (Math.random() - 0.5) * 14, y + 10 + Math.random() * 10, 2.5, Math.random() > 0.3 ? '#ffffff' : '#dfe7ee', 0.5);
  }

  // body
  softDot(cx, cy, 78, '#ffffff', 0.95);
  softDot(cx + 20, cy + 15, 60, '#ffffff', 0.9);
  softDot(cx + 35, cy + 30, 48, '#f0f4f8', 0.9);
  for (let i = 0; i < 70; i++) {
    const x = cx + (Math.random() - 0.5) * 130, y = cy + (Math.random() - 0.5) * 90;
    furStroke(x, y, x + (Math.random() - 0.5) * 8, y + 8 + Math.random() * 8, 2.5, Math.random() > 0.25 ? '#ffffff' : '#e3eaf0', 0.55);
  }

  // legs
  function leg(x, y, h, w) {
    softDot(x, y, w * 1.6, '#f6f9fb', 0.95);
    furStroke(x, y - 5, x + 2, y + h, w, '#eef3f7', 0.9);
    softDot(x + 2, y + h, w * 1.2, '#e6edf2', 0.9);
  }
  leg(cx + 25, cy + 45, 55, 9);
  leg(cx + 55, cy + 40, 52, 9);
  leg(cx - 20, cy + 50, 52, 8);

  // head
  const hx = cx + 75, hy = cy - 45;
  softDot(hx, hy, 44, '#ffffff', 0.95);
  softDot(hx + 18, hy + 8, 30, '#ffffff', 0.9);

  // ears
  function ear(ex, ey, rot) {
    ctx.save();
    ctx.translate(ex, ey);
    ctx.rotate(rot);
    ctx.fillStyle = '#f4f8fb';
    ctx.beginPath();
    ctx.moveTo(-14, 12); ctx.quadraticCurveTo(-6, -30, 4, -22);
    ctx.quadraticCurveTo(12, -16, 14, 10); ctx.closePath(); ctx.fill();
    // inner dark
    ctx.fillStyle = '#4a4a52';
    ctx.beginPath();
    ctx.moveTo(-8, 8); ctx.quadraticCurveTo(-2, -18, 4, -14);
    ctx.quadraticCurveTo(8, -10, 8, 7); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ear(hx - 18, hy - 26, -0.25);
  ear(hx + 16, hy - 30, 0.35);

  // muzzle
  softDot(hx + 26, hy + 8, 20, '#ffffff', 0.95);
  // nose
  ctx.fillStyle = '#2b2b30';
  ctx.beginPath();
  ctx.ellipse(hx + 40, hy + 2, 6.5, 5, 0.1, 0, Math.PI * 2);
  ctx.fill();
  softDot(hx + 40, hy, 3, 'rgba(255,255,255,0.5)', 0.6);

  // eye
  ctx.fillStyle = '#26262c';
  ctx.beginPath();
  ctx.ellipse(hx + 16, hy - 4, 5.5, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  softDot(hx + 17.5, hy - 6, 2, '#ffffff', 0.9);
  // eye highlight glow
  softDot(hx + 16, hy - 3, 8, 'rgba(255,255,255,0.25)', 0.5);

  // cheek fur tufts
  for (let i = 0; i < 25; i++) {
    const x = hx + (Math.random() - 0.5) * 60, y = hy + (Math.random() - 0.5) * 55;
    furStroke(x, y, x + (Math.random() - 0.5) * 6, y + 5 + Math.random() * 6, 2, Math.random() > 0.3 ? '#ffffff' : '#e6edf3', 0.6);
  }

  // subtle rim light on fox (warm from sun)
  softDot(cx + 90, cy - 40, 60, 'rgba(255,225,190,0.18)', 0.5);

  // foreground snow blur blobs
  softDot(60, 500, 90, '#ffffff', 0.55);
  softDot(460, 495, 100, '#f4f8fb', 0.5);
  softDot(300, 510, 80, '#ffffff', 0.4);

  // vignette
  const v = ctx.createRadialGradient(256, 256, 180, 256, 256, 380);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(20,30,50,0.35)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, 512, 512);
}