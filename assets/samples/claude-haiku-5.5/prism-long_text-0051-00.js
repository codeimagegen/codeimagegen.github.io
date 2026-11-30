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

  // Seeded random for a stable composition
  let seed = 20240607;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const greens = ['#1f5a2a', '#2e7d32', '#3d9440', '#5fae4a', '#7cc35a', '#2a6b3a'];
  const pick = arr => arr[Math.floor(rnd() * arr.length)];

  // ---------- SKY ----------
  const sky = ctx.createLinearGradient(0, 0, 0, 340);
  sky.addColorStop(0, '#2c7bcf');
  sky.addColorStop(0.55, '#8ccff5');
  sky.addColorStop(1, '#e3f5ff');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // Sun glow
  const glow = ctx.createRadialGradient(400, 70, 4, 400, 70, 170);
  glow.addColorStop(0, 'rgba(255,255,240,0.95)');
  glow.addColorStop(0.3, 'rgba(255,250,220,0.35)');
  glow.addColorStop(1, 'rgba(255,255,240,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 512);

  // ---------- DISTANT CITY ----------
  function skyline(baseY, color, minH, maxH, spireChance) {
    let x = -10;
    ctx.fillStyle = color;
    while (x < 522) {
      const w = 10 + rnd() * 22;
      const h = minH + rnd() * (maxH - minH);
      ctx.fillRect(x, baseY - h, w, h + 220);
      if (rnd() < spireChance) {
        ctx.beginPath();
        ctx.moveTo(x + w * 0.35, baseY - h);
        ctx.lineTo(x + w * 0.5, baseY - h - 18 - rnd() * 22);
        ctx.lineTo(x + w * 0.65, baseY - h);
        ctx.fill();
      }
      x += w + rnd() * 3;
    }
  }
  // Traditional low rooftops (warm, soft)
  skyline(330, 'rgba(196,186,172,0.75)', 30, 70, 0.1);
  // Modern towers (cool, hazy)
  skyline(320, 'rgba(160,192,218,0.85)', 60, 130, 0.35);

  // Atmospheric haze
  const haze = ctx.createLinearGradient(0, 220, 0, 340);
  haze.addColorStop(0, 'rgba(225,242,255,0)');
  haze.addColorStop(1, 'rgba(225,242,255,0.7)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 220, 512, 120);

  // ---------- GREENERY HELPERS ----------
  function cascade(x0, x1, y, density, maxLen) {
    const count = Math.floor((x1 - x0) / density);
    for (let i = 0; i < count; i++) {
      const px = x0 + i * density + rnd() * density;
      const len = 10 + rnd() * maxLen;
      ctx.strokeStyle = '#1b4a22';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(px, y);
      ctx.quadraticCurveTo(px + (rnd() - 0.5) * 6, y + len * 0.5, px + (rnd() - 0.5) * 4, y + len);
      ctx.stroke();
      // leaf clusters along the tendril
      const leaves = 2 + Math.floor(rnd() * 3);
      for (let j = 0; j < leaves; j++) {
        ctx.fillStyle = pick(greens);
        ctx.beginPath();
        ctx.ellipse(
          px + (rnd() - 0.5) * 7,
          y + rnd() * len,
          2 + rnd() * 3.5,
          1.5 + rnd() * 2.5,
          rnd() * Math.PI,
          0, Math.PI * 2
        );
        ctx.fill();
      }
    }
  }

  function canopyBand(x0, x1, y, h) {
    const g = ctx.createLinearGradient(0, y - h, 0, y + h);
    g.addColorStop(0, '#5fae4a');
    g.addColorStop(0.5, '#2e7d32');
    g.addColorStop(1, '#1f5a2a');
    ctx.fillStyle = g;
    // ragged top edge
    ctx.beginPath();
    ctx.moveTo(x0, y);
    for (let x = x0; x <= x1; x += 6) {
      ctx.lineTo(x, y - h * 0.5 - rnd() * h * 0.6);
    }
    ctx.lineTo(x1, y + h);
    ctx.lineTo(x0, y + h);
    ctx.closePath();
    ctx.fill();
  }

  // ---------- TOWER BODY (mirrored glass) ----------
  function tower(x, topY, w, bottomY, tint, greenLevels) {
    const h = bottomY - topY;
    // Glass gradient: reflective, sky-colored, darker toward edges
    const gx = ctx.createLinearGradient(x, 0, x + w, 0);
    gx.addColorStop(0, tint[0]);
    gx.addColorStop(0.45, tint[1]);
    gx.addColorStop(0.55, tint[2]);
    gx.addColorStop(1, tint[3]);
    ctx.fillStyle = gx;
    ctx.fillRect(x, topY, w, h);

    // Vertical reflection of sky & clouds
    const vr = ctx.createLinearGradient(0, topY, 0, bottomY);
    vr.addColorStop(0, 'rgba(255,255,255,0.35)');
    vr.addColorStop(0.5, 'rgba(255,255,255,0)');
    vr.addColorStop(1, 'rgba(20,60,90,0.25)');
    ctx.fillStyle = vr;
    ctx.fillRect(x, topY, w, h);

    // Diagonal sunlight glints
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    for (let i = 0; i < 3; i++) {
      const gxp = x + w * (0.15 + i * 0.3);
      ctx.beginPath();
      ctx.moveTo(gxp, topY);
      ctx.lineTo(gxp + w * 0.12, topY);
      ctx.lineTo(gxp - h * 0.12 + w * 0.12, bottomY);
      ctx.lineTo(gxp - h * 0.12, bottomY);
      ctx.closePath();
      ctx.fill();
    }

    // Mullions and floor lines
    ctx.strokeStyle = 'rgba(40,80,110,0.28)';
    ctx.lineWidth = 0.8;
    for (let px = x + 4; px < x + w; px += 6) {
      ctx.beginPath();
      ctx.moveTo(px, topY);
      ctx.lineTo(px, bottomY);
      ctx.stroke();
    }
    for (let py = topY + 6; py < bottomY; py += 9) {
      ctx.beginPath();
      ctx.moveTo(x, py);
      ctx.lineTo(x + w, py);
      ctx.stroke();
    }

    // Terraces with cascading greenery
    greenLevels.forEach(ly => {
      // Terrace ledge
      ctx.fillStyle = 'rgba(230,236,240,0.85)';
      ctx.fillRect(x - 3, ly, w + 6, 3);
      canopyBand(x - 4, x + w + 4, ly + 2, 10);
      cascade(x - 3, x + w + 3, ly + 3, 3.2, 38);
    });
  }

  // ---------- MID-GROUND TOWERS ----------
  tower(60, 150, 70, 400,
    ['#5d8fb5', '#b9dcf0', '#8cb8d6', '#3f6d92'],
    [190, 240, 290, 340]);
  tower(150, 120, 52, 400,
    ['#7aa9c8', '#dcefff', '#a6cde3', '#4f7ea3'],
    [160, 215, 270, 325]);
  tower(330, 130, 60, 400,
    ['#6a9dbf', '#d1e9f8', '#9cc6e0', '#44729a'],
    [175, 230, 285, 335]);
  tower(410, 170, 80, 400,
    ['#5486ad', '#c4e4f7', '#7fb0cf', '#3a6284'],
    [205, 260, 315, 365]);

  // ---------- HERO TOWERS ----------
  tower(-10, 60, 120, 410,
    ['#4b82ad', '#cde9fa', '#8dbedb', '#2f5f86'],
    [110, 165, 225, 285, 345]);
  tower(190, 40, 96, 410,
    ['#5e94bc', '#e2f3ff', '#9ac7e2', '#3b6d95'],
    [90, 150, 210, 270, 330, 380]);
  // Tall slender sustainable tower
  tower(300, 20, 72, 410,
    ['#6b9fc2', '#f0f9ff', '#a9d3ea', '#416f98'],
    [70, 125, 185, 245, 305, 360]);

  // Upper crown canopies on hero towers
  canopyBand(-10, 110, 70, 14);
  canopyBand(190, 286, 30, 14);
  canopyBand(300, 372, 10, 12);

  // ---------- GROUND PLANE ----------
  const ground = ctx.createLinearGradient(0, 380, 0, 512);
  ground.addColorStop(0, '#7fb86a');
  ground.addColorStop(1, '#2f6a33');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 395, 512, 117);

  // Dense tree canopy (background rows)
  for (let row = 0; row < 3; row++) {
    const baseY = 400 + row * 18;
    for (let x = -10; x < 530; x += 14 + rnd() * 8) {
      const r = 14 + rnd() * 10 - row * 2;
      ctx.fillStyle = row === 0 ? '#2a6b3a' : pick(greens);
      ctx.beginPath();
      ctx.arc(x, baseY - r * 0.4, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pick(greens);
      ctx.beginPath();
      ctx.arc(x + (rnd() - 0.5) * 6, baseY - r * 0.9, r * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Winding pathway connecting the structures
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(232,214,180,0.95)';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(-5, 500);
  ctx.bezierCurveTo(100, 470, 160, 430, 240, 445);
  ctx.bezierCurveTo(330, 462, 380, 430, 530, 415);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,245,220,0.6)';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Scattered trees along the path
  const trees = [[40, 470], [120, 455], [205, 418], [290, 440], [360, 425], [455, 470], [495, 445]];
  trees.forEach(([tx, ty]) => {
    ctx.fillStyle = '#4a3a2a';
    ctx.fillRect(tx - 2, ty, 4, 18);
    for (let k = 0; k < 6; k++) {
      ctx.fillStyle = pick(greens);
      ctx.beginPath();
      ctx.arc(tx + (rnd() - 0.5) * 16, ty - 4 + (rnd() - 0.5) * 12, 6 + rnd() * 6, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // ---------- ATMOSPHERE ----------
  // Soft warm light wash
  const wash = ctx.createLinearGradient(0, 0, 512, 512);
  wash.addColorStop(0, 'rgba(255,255,255,0)');
  wash.addColorStop(0.7, 'rgba(255,250,230,0.08)');
  wash.addColorStop(1, 'rgba(255,240,200,0.18)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, 512, 512);

  // Gentle vignette for depth
  const vig = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
  vig.addColorStop(0, 'rgba(0,30,50,0)');
  vig.addColorStop(1, 'rgba(0,30,50,0.25)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);

  return canvas;
}