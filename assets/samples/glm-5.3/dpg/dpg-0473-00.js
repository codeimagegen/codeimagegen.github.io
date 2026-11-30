async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const W = 512, H = 512;

  // --- Sky gradient (reflected later in water) ---
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.5);
  sky.addColorStop(0, '#8ec9e8');
  sky.addColorStop(0.6, '#aadcf0');
  sky.addColorStop(1, '#cdeef7');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H * 0.5);

  // Distant treeline haze
  ctx.fillStyle = 'rgba(120,170,150,0.45)';
  for (let x = 0; x < W; x += 30) {
    const h = 20 + Math.sin(x * 0.05) * 8 + Math.random() * 10;
    ctx.beginPath();
    ctx.ellipse(x + 15, H * 0.5 - 5, 22, h, 0, Math.PI, 0);
    ctx.fill();
  }

  // Far bank lush greenery
  ctx.fillStyle = '#3f7a3a';
  ctx.beginPath();
  ctx.moveTo(0, H * 0.5);
  ctx.lineTo(0, H * 0.44);
  for (let x = 0; x <= W; x += 8) {
    const y = H * 0.44 + Math.sin(x * 0.04) * 6 + Math.sin(x * 0.11) * 4;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, H * 0.5);
  ctx.closePath();
  ctx.fill();
  // Bushy texture
  for (let i = 0; i < 220; i++) {
    const x = Math.random() * W;
    const y = H * 0.44 + Math.random() * (H * 0.06);
    ctx.fillStyle = ['#356b32', '#4b8a42', '#5c9a4e'][i % 3];
    ctx.beginPath();
    ctx.arc(x, y, 3 + Math.random() * 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- Water: azure lake with sky reflection ---
  const water = ctx.createLinearGradient(0, H * 0.5, 0, H);
  water.addColorStop(0, '#5fb4d8');
  water.addColorStop(0.4, '#2f8fc0');
  water.addColorStop(1, '#1b6fa3');
  ctx.fillStyle = water;
  ctx.fillRect(0, H * 0.5, W, H * 0.5);

  // Reflected sky band near horizon
  const refl = ctx.createLinearGradient(0, H * 0.5, 0, H * 0.62);
  refl.addColorStop(0, 'rgba(200,235,245,0.7)');
  refl.addColorStop(1, 'rgba(200,235,245,0)');
  ctx.fillStyle = refl;
  ctx.fillRect(0, H * 0.5, W, H * 0.12);

  // Reflected greenery
  ctx.fillStyle = 'rgba(45,95,50,0.35)';
  ctx.beginPath();
  ctx.moveTo(0, H * 0.5);
  for (let x = 0; x <= W; x += 8) {
    const y = H * 0.5 + Math.sin(x * 0.04) * 6 + Math.sin(x * 0.11) * 4;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, H * 0.56);
  ctx.lineTo(0, H * 0.56);
  ctx.closePath();
  ctx.fill();

  // Ripple lines
  for (let i = 0; i < 90; i++) {
    const y = H * 0.52 + Math.random() * (H * 0.46);
    const x = Math.random() * W;
    const len = 15 + Math.random() * 60;
    const a = 0.06 + Math.random() * 0.12;
    ctx.strokeStyle = Math.random() > 0.5
      ? `rgba(255,255,255,${a})` : `rgba(20,60,90,${a})`;
    ctx.lineWidth = 1 + Math.random();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len / 2, y - 2, x + len, y);
    ctx.stroke();
  }

  // Reflection of boats (soft dark smudges below boats)
  const boatY = 330; // base waterline for boats
  const boatPositions = [110, 256, 400];
  const boatScales = [0.9, 1.1, 0.85];
  boatPositions.forEach((cx, i) => {
    const s = boatScales[i];
    ctx.save();
    ctx.translate(cx, boatY + 14 * s);
    ctx.scale(1, -0.35);
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = '#1a1410';
    ctx.beginPath();
    ctx.moveTo(-95 * s, 0);
    ctx.quadraticCurveTo(0, 26 * s, 95 * s, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });

  // --- Near banks (grassy edges, bottom corners) ---
  function bank(side) {
    ctx.save();
    if (side === 'right') { ctx.translate(W, 0); ctx.scale(-1, 1); }
    const g = ctx.createLinearGradient(0, H * 0.82, 0, H);
    g.addColorStop(0, '#4a8a3d');
    g.addColorStop(1, '#2e5c28');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, H * 0.86);
    for (let x = 0; x <= W * 0.45; x += 10) {
      const y = H * 0.86 + Math.sin(x * 0.06) * 14 + Math.sin(x * 0.02) * 10;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W * 0.45, H);
    ctx.closePath();
    ctx.fill();
    // grass blades
    for (let i = 0; i < 120; i++) {
      const x = Math.random() * W * 0.45;
      const base = H * 0.86 + Math.sin(x * 0.06) * 14 + Math.sin(x * 0.02) * 10;
      if (base > H - 4) continue;
      ctx.strokeStyle = ['#3d7a33', '#569a48', '#2c5a26'][i % 3];
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x, base + 14);
      ctx.quadraticCurveTo(x + (Math.random() * 10 - 5), base + 2, x + (Math.random() * 16 - 8), base - 12);
      ctx.stroke();
    }
    ctx.restore();
  }
  bank('left');
  bank('right');

  // --- Boats ---
  function drawBoat(cx, y, s, flip) {
    ctx.save();
    ctx.translate(cx, y);
    ctx.scale(flip ? -s : s, s);

    // Hull: sleek dark wooden boat (side view)
    const hullG = ctx.createLinearGradient(0, -14, 0, 16);
    hullG.addColorStop(0, '#4a3527');
    hullG.addColorStop(0.5, '#2e1f16');
    hullG.addColorStop(1, '#171009');
    ctx.fillStyle = hullG;
    ctx.beginPath();
    ctx.moveTo(-100, -12);
    ctx.quadraticCurveTo(-112, 2, -104, 10);        // bow curve
    ctx.quadraticCurveTo(0, 24, 100, 8);             // keel line
    ctx.quadraticCurveTo(112, 0, 106, -14);         // stern
    ctx.quadraticCurveTo(0, -22, -100, -12);
    ctx.closePath();
    ctx.fill();

    // Gunwale highlight (smooth sheen)
    ctx.strokeStyle = 'rgba(160,120,80,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-100, -12);
    ctx.quadraticCurveTo(0, -22, 106, -14);
    ctx.stroke();

    // Interior rim
    ctx.strokeStyle = '#5c4229';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-92, -10);
    ctx.quadraticCurveTo(0, -18, 98, -12);
    ctx.stroke();

    // Interior shadow
    ctx.fillStyle = 'rgba(10,6,4,0.8)';
    ctx.beginPath();
    ctx.moveTo(-92, -10);
    ctx.quadraticCurveTo(0, -18, 98, -12);
    ctx.quadraticCurveTo(0, -8, -92, -10);
    ctx.closePath();
    ctx.fill();

    // Wooden plank lines
    ctx.strokeStyle = 'rgba(90,65,40,0.35)';
    ctx.lineWidth = 1;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 36, -10);
      ctx.quadraticCurveTo(i * 36, 6, i * 34, 12);
      ctx.stroke();
    }

    // Oars tucked inside (two per boat, angled, blades resting inside)
    function oar(x0, angle, len) {
      ctx.save();
      ctx.translate(x0, -8);
      ctx.rotate(angle);
      ctx.strokeStyle = '#6b4e2e';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(len, 0);
      ctx.stroke();
      // handle grip
      ctx.strokeStyle = '#7d5c38';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(len - 14, 0);
      ctx.lineTo(len, 0);
      ctx.stroke();
      // blade
      ctx.fillStyle = '#8a6636';
      ctx.beginPath();
      ctx.ellipse(-16, 0, 20, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(40,25,10,0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }
    oar(-50, -0.12, 60);
    oar(20, 0.14, 62);

    // Sheen on hull
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.beginPath();
    ctx.moveTo(-60, -10);
    ctx.quadraticCurveTo(0, -16, 60, -11);
    ctx.quadraticCurveTo(0, -6, -60, -10);
    ctx.closePath();
    ctx.fill();

    // Water contact shadow
    ctx.fillStyle = 'rgba(10,40,60,0.35)';
    ctx.beginPath();
    ctx.moveTo(-102, 9);
    ctx.quadraticCurveTo(0, 25, 102, 7);
    ctx.quadraticCurveTo(0, 19, -102, 9);
    ctx.fill();

    ctx.restore();
  }

  drawBoat(256, 352, 1.15, false);   // middle, closest
  drawBoat(110, 322, 0.85, true);     // left, slightly farther
  drawBoat(402, 310, 0.7, false);    // right, farthest

  // Subtle sun glints on water
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * W;
    const y = H * 0.55 + Math.random() * (H * 0.4);
    ctx.fillStyle = `rgba(255,255,255,${0.08 + Math.random() * 0.15})`;
    ctx.beginPath();
    ctx.arc(x, y, 1 + Math.random() * 2, 0, Math.PI * 2);
    ctx.fill();
  }
}