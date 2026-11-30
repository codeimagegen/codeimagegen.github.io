async function render(stage) {
  stage.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Deterministic pseudo-random generator
  let seed = 20240607;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const lerp = (a, b, t) => a + (b - a) * t;

  // ---------- SKY ----------
  const sky = ctx.createLinearGradient(0, 0, 0, 320);
  sky.addColorStop(0, '#3f78b8');
  sky.addColorStop(0.55, '#8fb9d9');
  sky.addColorStop(1, '#f1e6c8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // Sun glow
  const glow = ctx.createRadialGradient(410, 70, 4, 410, 70, 140);
  glow.addColorStop(0, 'rgba(255,250,225,0.95)');
  glow.addColorStop(0.2, 'rgba(255,240,200,0.45)');
  glow.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 512);

  // Soft clouds
  for (let i = 0; i < 7; i++) {
    const cx = rnd() * 512, cy = 30 + rnd() * 110, s = 30 + rnd() * 40;
    for (let k = 0; k < 6; k++) {
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.beginPath();
      ctx.ellipse(cx + (k - 3) * s * 0.35, cy + rnd() * 8, s * 0.6, s * 0.22, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // ---------- DISTANT HILLS ----------
  function ridge(baseY, amp, color, phase, freq) {
    ctx.beginPath();
    ctx.moveTo(0, 512);
    for (let x = 0; x <= 512; x += 4) {
      const y = baseY
        + Math.sin(x * freq + phase) * amp
        + Math.sin(x * freq * 2.7 + phase * 1.9) * amp * 0.35;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(512, 512);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }
  ridge(235, 22, '#b7c3b0', 0.4, 0.012);
  ridge(265, 18, '#8fa488', 2.1, 0.018);

  // ---------- TERRACED MID HILL WITH GROVES ----------
  ctx.beginPath();
  ctx.moveTo(0, 300);
  for (let x = 0; x <= 512; x += 4) {
    ctx.lineTo(x, 292 + Math.sin(x * 0.02 + 1) * 10 + Math.sin(x * 0.05) * 3);
  }
  ctx.lineTo(512, 340);
  ctx.lineTo(0, 340);
  ctx.closePath();
  const hillGrad = ctx.createLinearGradient(0, 280, 0, 340);
  hillGrad.addColorStop(0, '#7f9469');
  hillGrad.addColorStop(1, '#8c9a62');
  ctx.fillStyle = hillGrad;
  ctx.fill();

  // Stone terrace walls
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 6; i++) {
    const y = 302 + i * 6;
    ctx.strokeStyle = `rgba(230,220,195,${0.35 - i * 0.03})`;
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(i) * 2);
    for (let x = 0; x <= 512; x += 16) {
      ctx.lineTo(x, y + Math.sin(x * 0.03 + i) * 2);
    }
    ctx.stroke();
  }

  // Tiny distant olive trees on terraces
  for (let i = 0; i < 90; i++) {
    const x = rnd() * 512;
    const y = 305 + rnd() * 30;
    const s = 2 + (y - 300) * 0.07;
    ctx.fillStyle = `rgba(70,90,60,${0.5 + rnd() * 0.3})`;
    ctx.beginPath();
    ctx.ellipse(x, y, s * 1.4, s * 0.9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(190,200,170,0.5)';
    ctx.fillRect(x - 0.4, y + s * 0.6, 0.8, s * 0.8);
  }

  // ---------- GROUND ----------
  const ground = ctx.createLinearGradient(0, 330, 0, 512);
  ground.addColorStop(0, '#a99a68');
  ground.addColorStop(0.5, '#8a8254');
  ground.addColorStop(1, '#5f5a33');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 330, 512, 182);

  // Dry grass strokes
  for (let i = 0; i < 900; i++) {
    const x = rnd() * 512;
    const y = 335 + rnd() * 177;
    const h = 3 + rnd() * 6 * ((y - 330) / 180);
    ctx.strokeStyle = `hsla(${50 + rnd() * 20},${35 + rnd() * 15}%,${40 + rnd() * 25}%,0.7)`;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rnd() - 0.5) * 3, y - h * 0.5, x + (rnd() - 0.5) * 4, y - h);
    ctx.stroke();
  }

  // ---------- TREE ----------
  const trunkBase = { x: 238, y: 420 };

  // Ground shadow under canopy
  ctx.save();
  ctx.fillStyle = 'rgba(30,30,15,0.28)';
  ctx.beginPath();
  ctx.ellipse(270, 425, 150, 32, -0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Gnarled limbs (recursive tapered segments)
  const limbs = [];
  function limb(x, y, angle, len, w, depth) {
    const bend = (rnd() - 0.5) * 0.5;
    const a = angle + bend;
    const x2 = x + Math.cos(a) * len;
    const y2 = y + Math.sin(a) * len;
    const nx = -Math.sin(a), ny = Math.cos(a);
    const w2 = w * 0.62;

    limbs.push({ x, y, x2, y2, w, w2, depth });

    if (depth <= 0 || w < 1.6) {
      limbs[limbs.length - 1].tip = true;
      return;
    }
    const kids = depth > 3 ? 2 : (rnd() < 0.5 ? 2 : 3);
    for (let k = 0; k < kids; k++) {
      const spread = (k - (kids - 1) / 2) * (0.55 + rnd() * 0.3);
      limb(x2, y2, a + spread, len * (0.68 + rnd() * 0.2), w2 * 0.85, depth - 1);
    }
  }

  // Main multi-stemmed trunk
  limb(trunkBase.x, trunkBase.y, -Math.PI / 2 + 0.08, 70, 30, 1);
  limb(trunkBase.x, trunkBase.y, -Math.PI / 2 - 0.25, 60, 20, 1);
  limb(trunkBase.x, trunkBase.y, -Math.PI / 2 + 0.35, 55, 18, 1);
  // Sub-branches
  const trunkLimbs = limbs.slice();
  limbs.length = 0;
  const seg = [];

  function drawLimb(L) {
    const { x, y, x2, y2, w, w2 } = L;
    const a = Math.atan2(y2 - y, x2 - x);
    const nx = -Math.sin(a), ny = Math.cos(a);
    // Dark bark base
    ctx.beginPath();
    ctx.moveTo(x + nx * w / 2, y + ny * w / 2);
    ctx.quadraticCurveTo(
      (x + x2) / 2 + nx * (w + w2) / 4 + (rnd() - 0.5) * 2,
      (y + y2) / 2 + ny * (w + w2) / 4,
      x2 + nx * w2 / 2, y2 + ny * w2 / 2
    );
    ctx.lineTo(x2 - nx * w2 / 2, y2 - ny * w2 / 2);
    ctx.quadraticCurveTo(
      (x + x2) / 2 - nx * (w + w2) / 4,
      (y + y2) / 2 - ny * (w + w2) / 4,
      x - nx * w / 2, y - ny * w / 2
    );
    ctx.closePath();
    const g = ctx.createLinearGradient(x - nx * w, y - ny * w, x + nx * w, y + ny * w);
    g.addColorStop(0, '#c9bba0');
    g.addColorStop(0.35, '#8c7760');
    g.addColorStop(1, '#3f3328');
    ctx.fillStyle = g;
    ctx.fill();

    // Bark fissures
    if (w > 4) {
      ctx.strokeStyle = 'rgba(30,22,15,0.45)';
      ctx.lineWidth = 0.8;
      for (let f = 0; f < 2; f++) {
        const t0 = 0.2 + rnd() * 0.4;
        const t1 = t0 + 0.2;
        const off = (rnd() - 0.5) * w * 0.5;
        ctx.beginPath();
        ctx.moveTo(lerp(x, x2, t0) + nx * off, lerp(y, y2, t0) + ny * off);
        ctx.lineTo(lerp(x, x2, t1) + nx * off * 0.6, lerp(y, y2, t1) + ny * off * 0.6);
        ctx.stroke();
      }
    }
  }

  // Draw limbs bottom-up so upper limbs overlap correctly
  trunkLimbs.sort((p, q) => q.depth - p.depth);
  for (const L of trunkLimbs) drawLimb(L);

  // Hollow / root flare at base
  ctx.fillStyle = 'rgba(60,45,32,0.9)';
  ctx.beginPath();
  ctx.ellipse(trunkBase.x + 4, trunkBase.y + 4, 36, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // ---------- CANOPY ----------
  const canopyClusters = [
    { x: 215, y: 150, r: 75 },
    { x: 290, y: 140, r: 70 },
    { x: 255, y: 105, r: 65 },
    { x: 170, y: 190, r: 55 },
    { x: 330, y: 200, r: 60 },
    { x: 250, y: 200, r: 70 },
    { x: 200, y: 110, r: 45 },
    { x: 310, y: 90, r: 40 },
  ];

  // Shadow layer first
  for (const c of canopyClusters) {
    for (let i = 0; i < 160; i++) {
      const a = rnd() * Math.PI * 2;
      const d = Math.sqrt(rnd()) * c.r;
      const x = c.x + Math.cos(a) * d;
      const y = c.y + Math.sin(a) * d * 0.85;
      const light = 0.5 + ((c.x - x) * -0.003 + (c.y - y) * -0.004);
      leaf(x, y, rnd() * Math.PI * 2, 9 + rnd() * 4, 2.2 + rnd(),
        `hsl(${88 + rnd() * 18}, ${12 + rnd() * 10}%, ${28 + light * 12}%)`);
    }
  }

  // Lit layer, brighter toward the upper-left sun direction
  for (const c of canopyClusters) {
    for (let i = 0; i < 230; i++) {
      const a = rnd() * Math.PI * 2;
      const d = Math.sqrt(rnd()) * c.r;
      const x = c.x + Math.cos(a) * d;
      const y = c.y + Math.sin(a) * d * 0.85;
      const facing = ((x - c.x) * -0.6 + (y - c.y) * -0.8) / (c.r || 1);
      const light = Math.min(1, Math.max(0, 0.55 + facing * 0.25 + rnd() * 0.12));
      leaf(x, y, -0.6 + rnd() * 1.2 + (rnd() < 0.5 ? Math.PI : 0),
        9 + rnd() * 5, 2.4 + rnd() * 1.2,
        `hsl(${84 + rnd() * 20}, ${14 + rnd() * 12}%, ${42 + light * 28}%)`);
    }
  }

  // Silver highlights where wind flips leaves
  for (let i = 0; i < 160; i++) {
    const c = canopyClusters[Math.floor(rnd() * canopyClusters.length)];
    const a = rnd() * Math.PI * 2;
    const d = Math.sqrt(rnd()) * c.r * 0.9;
    leaf(c.x + Math.cos(a) * d, c.y + Math.sin(a) * d * 0.85,
      rnd() * Math.PI * 2, 8 + rnd() * 3, 2, 'rgba(230,240,225,0.6)');
  }

  // Olives (ripening, mix of green and dark purple)
  for (let i = 0; i < 70; i++) {
    const c = canopyClusters[Math.floor(rnd() * canopyClusters.length)];
    const a = rnd() * Math.PI * 2;
    const d = Math.sqrt(rnd()) * c.r * 0.95;
    const x = c.x + Math.cos(a) * d;
    const y = c.y + Math.sin(a) * d * 0.85 + 6;
    ctx.fillStyle = rnd() < 0.55 ? '#4a3a5c' : '#6f7a3a';
    ctx.beginPath();
    ctx.arc(x, y, 1.6 + rnd() * 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // ---------- OWL OF ATHENA (wisdom) ----------
  function owl(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    // Body
    ctx.fillStyle = '#5a4632';
    ctx.beginPath();
    ctx.ellipse(0, 0, 9, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    // Belly
    ctx.fillStyle = '#c9b48f';
    ctx.beginPath();
    ctx.ellipse(0, 3, 5.5, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    // Head
    ctx.fillStyle = '#6b5439';
    ctx.beginPath();
    ctx.ellipse(0, -11, 8, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    // Ear tufts
    ctx.beginPath();
    ctx.moveTo(-6, -16); ctx.lineTo(-8, -22); ctx.lineTo(-2, -17);
    ctx.moveTo(6, -16); ctx.lineTo(8, -22); ctx.lineTo(2, -17);
    ctx.fill();
    // Eyes
    ctx.fillStyle = '#f5c04a';
    ctx.beginPath();
    ctx.arc(-3.2, -11, 2.8, 0, Math.PI * 2);
    ctx.arc(3.2, -11, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1e1810';
    ctx.beginPath();
    ctx.arc(-3.2, -11, 1.2, 0, Math.PI * 2);
    ctx.arc(3.2, -11, 1.2, 0, Math.PI * 2);
    ctx.fill();
    // Beak
    ctx.fillStyle = '#7a6a4a';
    ctx.beginPath();
    ctx.moveTo(-1.2, -8); ctx.lineTo(1.2, -8); ctx.lineTo(0, -5);
    ctx.fill();
    // Feet
    ctx.fillStyle = '#4a3a28';
    ctx.fillRect(-4, 11, 2, 3);
    ctx.fillRect(2, 11, 2, 3);
    ctx.restore();
  }
  owl(186, 112, 0.9);

  // ---------- OLIVE BRANCH (peace) ----------
  ctx.strokeStyle = '#6b5a3c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(395, 410);
  ctx.quadraticCurveTo(360, 360, 330, 340);
  ctx.stroke();
  for (let i = 0; i < 14; i++) {
    const t = i / 14;
    const px = lerp(395, 330, t) + (rnd() - 0.5) * 4;
    const py = lerp(410, 340, t) - Math.sin(t * Math.PI) * 14;
    const side = i % 2 ? 1 : -1;
    leaf(px, py, -Math.PI / 2 + side * 1.1 + (rnd() - 0.5) * 0.3, 14, 3.2,
      `hsl(88,16%,${52 + rnd() * 12}%)`);
  }
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = '#4a3a5c';
    ctx.beginPath();
    ctx.arc(352 + i * 5, 368 - i * 3, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // ---------- ATMOSPHERE ----------
  // Warm light haze near horizon
  const haze = ctx.createLinearGradient(0, 260, 0, 360);
  haze.addColorStop(0, 'rgba(255,240,210,0)');
  haze.addColorStop(1, 'rgba(255,240,210,0.18)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 260, 512, 100);

  // Subtle vignette
  const vig = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(20,15,5,0.35)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);

  // ---- helper used above ----
  function leaf(x, y, a, l, w, col) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(l / 2, -w, l, 0);
    ctx.quadraticCurveTo(l / 2, w, 0, 0);
    ctx.fillStyle = col;
    ctx.fill();
    ctx.restore();
  }
}