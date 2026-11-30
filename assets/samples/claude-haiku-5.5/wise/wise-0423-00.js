async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';

  const W = 512, H = 512;
  const dpr = window.devicePixelRatio || 1;
  const canvas = document.createElement('canvas');
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  // Seeded random for a consistent garden
  let seed = 20240611;
  const rnd = () => {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const rr = (a, b) => a + (b - a) * rnd();

  // ---------- Static background (offscreen) ----------
  const bg = document.createElement('canvas');
  bg.width = W * dpr; bg.height = H * dpr;
  const g = bg.getContext('2d');
  g.scale(dpr, dpr);

  // Sky
  const sky = g.createLinearGradient(0, 0, 0, 280);
  sky.addColorStop(0, '#6fb0e6');
  sky.addColorStop(0.6, '#bfe0f5');
  sky.addColorStop(1, '#f7f2d8');
  g.fillStyle = sky;
  g.fillRect(0, 0, W, 280);

  // Sun glow
  const sun = g.createRadialGradient(410, 60, 2, 410, 60, 200);
  sun.addColorStop(0, 'rgba(255,252,220,0.95)');
  sun.addColorStop(0.2, 'rgba(255,248,200,0.5)');
  sun.addColorStop(1, 'rgba(255,248,200,0)');
  g.fillStyle = sun;
  g.fillRect(0, 0, W, 300);

  // Soft clouds
  for (let i = 0; i < 6; i++) {
    const cx = rr(0, W), cy = rr(30, 110), s = rr(30, 70);
    for (let k = 0; k < 6; k++) {
      g.fillStyle = 'rgba(255,255,255,0.18)';
      g.beginPath();
      g.ellipse(cx + rr(-s, s), cy + rr(-s * 0.2, s * 0.2), s * rr(0.4, 0.8), s * 0.28, 0, 0, Math.PI * 2);
      g.fill();
    }
  }

  // Distant hedges and trees (soft, hazy)
  for (let layer = 0; layer < 3; layer++) {
    const base = 225 + layer * 18;
    const shade = ['#8fbf8a', '#6aa66c', '#4f8b56'][layer];
    g.fillStyle = shade;
    g.globalAlpha = 0.55 + layer * 0.15;
    for (let x = -20; x < W + 40; x += rr(25, 45)) {
      const r = rr(18, 38);
      g.beginPath();
      g.arc(x, base - r * 0.6, r, Math.PI, 0);
      g.fill();
    }
    g.fillRect(0, base - 2, W, 60);
  }
  g.globalAlpha = 1;

  // Ground
  const ground = g.createLinearGradient(0, 255, 0, H);
  ground.addColorStop(0, '#9ccf6a');
  ground.addColorStop(0.5, '#6fae48');
  ground.addColorStop(1, '#3b7430');
  g.fillStyle = ground;
  g.fillRect(0, 255, W, H - 255);

  // Grass blades
  for (let i = 0; i < 900; i++) {
    const x = rr(0, W), y = rr(262, H);
    const depth = (y - 255) / (H - 255);
    const len = 6 + depth * 16 * rr(0.6, 1.2);
    const lean = rr(-6, 6);
    g.strokeStyle = `hsla(${rr(85, 115)}, ${rr(40, 60)}%, ${rr(25, 45) + depth * 10}%, 0.85)`;
    g.lineWidth = 0.6 + depth * 1.2;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + lean * 0.3, y - len * 0.6, x + lean, y - len);
    g.stroke();
  }

  // Dappled sunlight on the ground
  for (let i = 0; i < 25; i++) {
    g.fillStyle = 'rgba(255,255,220,0.06)';
    g.beginPath();
    g.ellipse(rr(0, W), rr(300, H), rr(20, 60), rr(6, 16), rr(-0.3, 0.3), 0, Math.PI * 2);
    g.fill();
  }

  // ---------- Flowers ----------
  const flowerPalette = {
    daisy: ['#ffffff', '#fff3f7', '#ffd1e0'],
    tulip: ['#e8405a', '#f5a623', '#ff7aa2', '#c23b8f'],
    cosmos: ['#e0557a', '#ff9bb5', '#b44ca8'],
    lavender: ['#8a6fd6', '#7a5cc8', '#a48be6'],
    poppy: ['#ff5a36', '#ff7b3d', '#e83a2c']
  };
  const types = ['daisy', 'tulip', 'cosmos', 'lavender', 'poppy'];
  const flowers = [];
  const headsForButterflies = [];

  const flowerList = [];
  for (let i = 0; i < 26; i++) {
    flowerList.push({
      x: rr(10, W - 10),
      y: rr(300, 470),
      type: types[Math.floor(rnd() * types.length)],
      h: rr(45, 110),
      r: rr(9, 16),
      lean: rr(-14, 14)
    });
  }
  flowerList.sort((a, b) => a.y - b.y);

  for (const f of flowerList) {
    const top = { x: f.x + f.lean, y: f.y - f.h };
    const cx = f.x + f.lean * 0.5, cy = f.y - f.h * 0.5;

    // Stem
    g.strokeStyle = '#2f6b2a';
    g.lineWidth = Math.max(1, f.r * 0.12);
    g.beginPath();
    g.moveTo(f.x, f.y);
    g.quadraticCurveTo(cx + f.lean * 0.2, cy, top.x, top.y);
    g.stroke();

    // Leaves
    for (let l = 0; l < 2; l++) {
      const side = l === 0 ? -1 : 1;
      const ly = f.y - f.h * rr(0.25, 0.5);
      const lx = f.x + f.lean * 0.2;
      g.save();
      g.translate(lx, ly);
      g.rotate(side * rr(0.5, 0.9));
      g.fillStyle = `hsl(${rr(95, 120)}, 45%, ${rr(28, 38)}%)`;
      g.beginPath();
      g.ellipse(side * f.r * 1.2, 0, f.r * 1.3, f.r * 0.45, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    // Flower head
    const pal = flowerPalette[f.type];
    const col = pal[Math.floor(rnd() * pal.length)];
    g.save();
    g.translate(top.x, top.y);
    const ang = rr(-0.3, 0.3);
    g.rotate(ang);

    if (f.type === 'daisy') {
      const n = 14;
      for (let i = 0; i < n; i++) {
        g.save();
        g.rotate((i / n) * Math.PI * 2);
        g.fillStyle = col;
        g.beginPath();
        g.ellipse(0, -f.r * 0.6, f.r * 0.22, f.r * 0.6, 0, 0, Math.PI * 2);
        g.fill();
        g.restore();
      }
      const c = g.createRadialGradient(0, 0, 0, 0, 0, f.r * 0.35);
      c.addColorStop(0, '#fff7a0'); c.addColorStop(1, '#f2b600');
      g.fillStyle = c;
      g.beginPath(); g.arc(0, 0, f.r * 0.35, 0, Math.PI * 2); g.fill();
    } else if (f.type === 'tulip') {
      g.fillStyle = col;
      g.beginPath();
      g.moveTo(-f.r * 0.6, 0);
      g.bezierCurveTo(-f.r * 0.7, -f.r * 1.1, -f.r * 0.2, -f.r * 1.4, 0, -f.r * 1.0);
      g.bezierCurveTo(f.r * 0.2, -f.r * 1.4, f.r * 0.7, -f.r * 1.1, f.r * 0.6, 0);
      g.closePath();
      g.fill();
      g.fillStyle = 'rgba(255,255,255,0.25)';
      g.beginPath();
      g.ellipse(-f.r * 0.2, -f.r * 0.6, f.r * 0.12, f.r * 0.3, 0.2, 0, Math.PI * 2);
      g.fill();
    } else if (f.type === 'cosmos' || f.type === 'poppy') {
      const n = f.type === 'poppy' ? 4 : 8;
      for (let i = 0; i < n; i++) {
        g.save();
        g.rotate((i / n) * Math.PI * 2 + 0.2);
        g.fillStyle = col;
        g.beginPath();
        g.ellipse(0, -f.r * 0.6, f.r * 0.38, f.r * 0.6, 0, 0, Math.PI * 2);
        g.fill();
        g.restore();
      }
      g.fillStyle = f.type === 'poppy' ? '#2a1410' : '#f5c542';
      g.beginPath(); g.arc(0, 0, f.r * 0.22, 0, Math.PI * 2); g.fill();
    } else { // lavender spike
      g.restore();
      g.save();
      g.translate(top.x, top.y);
      for (let i = 0; i < 16; i++) {
        const t = i / 15;
        const px = Math.sin(t * 3) * 1.5 * (1 - t * 0.5);
        const py = -t * f.r * 2.2;
        g.fillStyle = i % 2 ? col : '#b9a4ec';
        g.beginPath();
        g.ellipse(px + (i % 2 ? 2.5 : -2.5), py, f.r * 0.22, f.r * 0.17, 0, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.restore();

    flowers.push({ x: top.x, y: top.y, r: f.r });
    headsForButterflies.push({ x: top.x, y: top.y - (f.type === 'lavender' ? f.r : 0) });
  }

  // ---------- Butterflies ----------
  const butterflySpecies = [
    { wing: '#ff8c1a', edge: '#2b1a0a', spot: '#fff3d6', kind: 'monarch' },
    { wing: '#3aa0ff', edge: '#0d2a4d', spot: '#c7e8ff', kind: 'blue' },
    { wing: '#fffdf5', edge: '#4a4a40', spot: '#333', kind: 'white' },
    { wing: '#ffd93b', edge: '#222', spot: '#ffb300', kind: 'swallow' },
    { wing: '#ff5d8f', edge: '#4a0d26', spot: '#ffd1e0', kind: 'pink' },
    { wing: '#ff9d2e', edge: '#3a1a05', spot: '#ffe0a0', kind: 'monarch' },
    { wing: '#9b6cff', edge: '#1e0d40', spot: '#e4d7ff', kind: 'blue' }
  ];

  const butterflies = butterflySpecies.map((sp, i) => {
    const target = headsForButterflies[Math.floor(rnd() * headsForButterflies.length)];
    return {
      ...sp,
      x: rr(40, W - 40),
      y: rr(120, 300),
      vx: 0, vy: 0,
      target,
      hover: rr(0.6, 1.4),
      freq: rr(9, 13),
      phase: rnd() * 10,
      wanderSeed: rnd() * 100,
      restUntil: 0,
      size: rr(0.85, 1.15)
    };
  });

  function drawButterfly(b, t) {
    const flap = Math.cos(t * b.freq * Math.PI + b.phase); // flapping cycle
    const spread = 0.12 + 0.88 * Math.abs(flap);
    const heading = Math.atan2(b.vy, b.vx);
    const bob = Math.sin(t * 6 + b.phase) * 0.5;

    ctx.save();
    ctx.translate(b.x, b.y + bob);
    ctx.rotate(heading);
    ctx.scale(b.size, b.size);

    // Soft shadow on the ground
    ctx.save();
    ctx.rotate(-heading);
    ctx.fillStyle = 'rgba(20,50,20,0.12)';
    ctx.beginPath();
    ctx.ellipse(0, 14, 9 * spread + 3, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Wings (mirrored top & bottom)
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(1, side * spread);

      // Hindwing
      ctx.fillStyle = b.wing;
      ctx.strokeStyle = b.edge;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(-3, 6, 6.5, 8, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = b.spot;
      ctx.beginPath();
      ctx.arc(-3, 8, 1.6, 0, Math.PI * 2);
      ctx.fill();

      // Forewing
      ctx.fillStyle = b.wing;
      ctx.beginPath();
      ctx.moveTo(0, -1);
      ctx.bezierCurveTo(4, -10, 12, -14, 9, -6);
      ctx.bezierCurveTo(8, 0, 4, 4, 0, -1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Veins
      ctx.strokeStyle = b.edge;
      ctx.globalAlpha = 0.35;
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(7, -7);
      ctx.moveTo(0, 0); ctx.lineTo(-2, 6);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Spots
      ctx.fillStyle = b.spot;
      ctx.beginPath();
      ctx.arc(6, -6, 1.6, 0, Math.PI * 2);
      ctx.arc(3, -3, 1.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Body
    ctx.fillStyle = '#1d1a18';
    ctx.beginPath();
    ctx.ellipse(0, 0, 8, 1.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(7.5, 0, 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Antennae
    ctx.strokeStyle = '#1d1a18';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(8, 0); ctx.quadraticCurveTo(11, -4, 13, -6);
    ctx.moveTo(8, 0); ctx.quadraticCurveTo(11, 4, 13, 6);
    ctx.stroke();
    ctx.fillStyle = '#1d1a18';
    ctx.beginPath(); ctx.arc(13, -6, 0.8, 0, Math.PI * 2); ctx.arc(13, 6, 0.8, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }

  // Update butterfly flight: wander toward flowers, occasionally rest
  function updateButterfly(b, t, dt) {
    const dx = b.target.x - b.x;
    const dy = b.target.y - b.y;
    const dist = Math.hypot(dx, dy);

    if (dist < 14) {
      // Hover near flower, then pick a new one
      if (b.restUntil === 0) b.restUntil = t + rr(0.8, 2.5);
      if (t > b.restUntil) {
        b.target = headsForButterflies[Math.floor(rnd() * headsForButterflies.length)];
        b.restUntil = 0;
      }
    }

    // Wandering noise
    const n1 = Math.sin(t * 0.9 + b.wanderSeed) + Math.sin(t * 2.3 + b.wanderSeed * 2) * 0.5;
    const n2 = Math.cos(t * 0.7 + b.wanderSeed * 1.3) + Math.cos(t * 1.9 + b.wanderSeed) * 0.5;

    const speed = 38;
    const ax = (dx / (dist + 1)) * speed * 0.9 + n1 * 18;
    const ay = (dy / (dist + 1)) * speed * 0.9 + n2 * 14;

    b.vx += ax * dt * 1.4;
    b.vy += ay * dt * 1.4;

    // Damping and speed limit
    b.vx *= 0.96; b.vy *= 0.96;
    const sp = Math.hypot(b.vx, b.vy);
    const maxSp = 55;
    if (sp > maxSp) { b.vx *= maxSp / sp; b.vy *= maxSp / sp; }

    b.x += b.vx * dt;
    b.y += b.vy * dt;

    // Keep in garden bounds
    b.x = Math.max(12, Math.min(W - 12, b.x));
    b.y = Math.max(60, Math.min(H - 40, b.y));
  }

  // ---------- Animation loop ----------
  let last = performance.now();
  let elapsed = 0;

  function frame(now) {
    if (!stage.isConnected) return; // stop if removed
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    elapsed += dt;

    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(bg, 0, 0, W, H);

    // Gentle sun-warmed light overlay
    const warm = ctx.createLinearGradient(0, 0, 0, H);
    warm.addColorStop(0, 'rgba(255,240,200,0.05)');
    warm.addColorStop(1, 'rgba(0,40,0,0.08)');
    ctx.fillStyle = warm;
    ctx.fillRect(0, 0, W, H);

    // Sort butterflies by depth (y) for natural overlap
    const sorted = [...butterflies].sort((a, b) => a.y - b.y);
    for (const b of sorted) {
      updateButterfly(b, elapsed, dt);
      drawButterfly(b, elapsed);
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}