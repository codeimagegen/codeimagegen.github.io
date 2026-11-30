async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';

  const W = 512, H = 512;
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  cv.style.width = '100%';
  cv.style.height = '100%';
  cv.style.display = 'block';
  stage.appendChild(cv);
  const ctx = cv.getContext('2d');

  // Deterministic random for repeatable texture
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  /* ---------- SKY ---------- */
  const sky = ctx.createLinearGradient(0, 0, 0, 340);
  sky.addColorStop(0, '#5f8fc4');
  sky.addColorStop(0.6, '#cfe2ee');
  sky.addColorStop(1, '#f2e6c8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft clouds
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  for (let c = 0; c < 6; c++) {
    const cx = 60 + rnd() * 400, cy = 50 + rnd() * 120;
    for (let k = 0; k < 6; k++) {
      ctx.beginPath();
      ctx.ellipse(cx + (k - 3) * 14 + rnd() * 6, cy + rnd() * 8,
                  22 + rnd() * 14, 12 + rnd() * 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* ---------- DISTANT HILLS ---------- */
  ctx.fillStyle = '#9aa77c';
  ctx.beginPath();
  ctx.moveTo(0, 300);
  for (let x = 0; x <= W; x += 8) {
    ctx.lineTo(x, 288 + Math.sin(x * 0.02) * 10 + Math.sin(x * 0.07) * 4);
  }
  ctx.lineTo(W, 345);
  ctx.lineTo(0, 345);
  ctx.closePath();
  ctx.fill();

  /* ---------- GROUND ---------- */
  const ground = ctx.createLinearGradient(0, 320, 0, H);
  ground.addColorStop(0, '#8e9b4b');
  ground.addColorStop(1, '#55672a');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 318, W, H - 318);

  // Grass blades and dirt specks
  for (let i = 0; i < 2600; i++) {
    const x = rnd() * W;
    const y = 320 + rnd() * 192;
    const d = (y - 320) / 192;
    ctx.strokeStyle = `rgba(${(60 + rnd() * 60) | 0},${(80 + rnd() * 60) | 0},${(30 + rnd() * 20) | 0},0.55)`;
    ctx.lineWidth = 0.8 + d;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rnd() - 0.5) * 4, y - 3 - rnd() * 5);
    ctx.stroke();
  }
  for (let i = 0; i < 300; i++) {
    ctx.fillStyle = `rgba(${(90 + rnd() * 40) | 0},${(70 + rnd() * 30) | 0},40,0.6)`;
    ctx.fillRect(rnd() * W, 330 + rnd() * 180, 1 + rnd() * 2, 1 + rnd());
  }

  /* ---------- SHADOWS ---------- */
  const shadow = (x, y, rx, ry, a) => {
    ctx.save();
    ctx.fillStyle = `rgba(20,25,10,${a})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  shadow(345, 494, 125, 13, 0.4);
  shadow(150, 500, 115, 14, 0.4);

  /* ---------- GIRAFFE (offscreen, then composited) ---------- */
  const gc = document.createElement('canvas');
  gc.width = W;
  gc.height = H;
  const g2 = gc.getContext('2d');
  g2.setTransform(0.9, 0, 0, 0.9, 350, 490);

  const hide = '#c79a57';
  const hoof = '#3b2a1a';

  // Legs
  g2.strokeStyle = hide;
  g2.lineCap = 'round';
  g2.lineWidth = 18;
  const legs = [[-82, -90], [-56, -60], [52, 58], [76, 84]];
  for (const [x0, x1] of legs) {
    g2.beginPath();
    g2.moveTo(x0, -170);
    g2.lineTo(x1, -12);
    g2.stroke();
  }
  // Hooves
  g2.fillStyle = hoof;
  for (const [, x1] of legs) {
    g2.fillRect(x1 - 9, -16, 18, 16);
  }

  // Body
  g2.fillStyle = hide;
  g2.beginPath();
  g2.ellipse(0, -200, 105, 62, 0, 0, Math.PI * 2);
  g2.fill();

  // Neck
  g2.lineWidth = 46;
  g2.beginPath();
  g2.moveTo(60, -230);
  g2.lineTo(112, -355);
  g2.stroke();

  // Head & muzzle
  g2.beginPath();
  g2.ellipse(124, -366, 38, 22, -0.25, 0, Math.PI * 2);
  g2.fill();
  g2.beginPath();
  g2.ellipse(154, -352, 18, 14, -0.25, 0, Math.PI * 2);
  g2.fill();

  // Ears
  g2.beginPath();
  g2.ellipse(104, -372, 16, 6, 0.6, 0, Math.PI * 2);
  g2.fill();

  // Ossicones
  g2.strokeStyle = hide;
  g2.lineWidth = 5;
  g2.beginPath();
  g2.moveTo(112, -376); g2.lineTo(108, -400);
  g2.moveTo(124, -382); g2.lineTo(126, -404);
  g2.stroke();
  g2.fillStyle = hoof;
  g2.beginPath();
  g2.arc(108, -402, 4, 0, Math.PI * 2);
  g2.arc(126, -406, 4, 0, Math.PI * 2);
  g2.fill();

  // Tail
  g2.strokeStyle = hide;
  g2.lineWidth = 6;
  g2.beginPath();
  g2.moveTo(-100, -215);
  g2.quadraticCurveTo(-130, -190, -122, -120);
  g2.stroke();
  g2.fillStyle = '#4a3420';
  g2.beginPath();
  g2.ellipse(-120, -112, 8, 16, 0.1, 0, Math.PI * 2);
  g2.fill();

  // Spots: only paint where the silhouette already exists
  g2.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < 140; i++) {
    const sx = -120 + rnd() * 280;
    const sy = -410 + rnd() * 390;
    const r = 7 + rnd() * 11;
    g2.fillStyle = rnd() < 0.5 ? '#7a4a24' : '#6a3d1c';
    g2.globalAlpha = 0.85;
    g2.beginPath();
    g2.ellipse(sx, sy, r, r * (0.6 + rnd() * 0.4), rnd() * Math.PI, 0, Math.PI * 2);
    g2.fill();
  }
  g2.globalAlpha = 1;

  // Shading from light top-left to darker belly/legs
  const shade = g2.createLinearGradient(0, -420, 0, 0);
  shade.addColorStop(0, 'rgba(255,240,200,0.12)');
  shade.addColorStop(0.6, 'rgba(0,0,0,0)');
  shade.addColorStop(1, 'rgba(40,20,0,0.35)');
  g2.fillStyle = shade;
  g2.fillRect(-250, -450, 500, 470);

  g2.globalCompositeOperation = 'source-over';

  // Eye and nostril
  g2.setTransform(1, 0, 0, 1, 0, 0);
  g2.fillStyle = '#1d140c';
  g2.beginPath();
  g2.arc(0.9 * 128 + 350, 0.9 * -368 + 490, 3, 0, Math.PI * 2);
  g2.fill();
  g2.fillStyle = '#3a2516';
  g2.beginPath();
  g2.arc(0.9 * 160 + 350, 0.9 * -356 + 490, 2, 0, Math.PI * 2);
  g2.fill();

  ctx.drawImage(gc, 0, 0);

  /* ---------- STONE MUSHROOM ---------- */
  const mx = 150, capY = 378;

  // Stem
  const stemGrad = ctx.createLinearGradient(118, 0, 184, 0);
  stemGrad.addColorStop(0, '#5d5951');
  stemGrad.addColorStop(0.4, '#b3ada2');
  stemGrad.addColorStop(0.7, '#8f8a80');
  stemGrad.addColorStop(1, '#4e4a44');
  ctx.fillStyle = stemGrad;
  ctx.beginPath();
  ctx.moveTo(120, 380);
  ctx.lineTo(116, 468);
  ctx.quadraticCurveTo(mx, 492, 184, 468);
  ctx.lineTo(180, 380);
  ctx.closePath();
  ctx.fill();

  // Stem texture
  ctx.save();
  ctx.clip();
  for (let i = 0; i < 700; i++) {
    const v = (rnd() * 90 + 80) | 0;
    ctx.fillStyle = `rgba(${v},${v - 4},${v - 10},0.5)`;
    ctx.beginPath();
    ctx.arc(116 + rnd() * 70, 380 + rnd() * 110, 0.6 + rnd() * 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Cap underside (shadowed rim)
  ctx.fillStyle = '#4a4640';
  ctx.beginPath();
  ctx.ellipse(mx, capY + 4, 98, 46, 0, 0, Math.PI);
  ctx.fill();

  // Cap body
  const capGrad = ctx.createRadialGradient(mx - 35, capY - 30, 10, mx, capY - 5, 110);
  capGrad.addColorStop(0, '#d8d3c8');
  capGrad.addColorStop(0.45, '#9c978c');
  capGrad.addColorStop(0.85, '#5f5a53');
  capGrad.addColorStop(1, '#3f3b36');
  ctx.fillStyle = capGrad;
  ctx.beginPath();
  ctx.ellipse(mx, capY, 100, 48, 0, Math.PI, 2 * Math.PI);
  ctx.bezierCurveTo(mx + 100, capY + 20, mx + 60, capY + 46, mx, capY + 46);
  ctx.bezierCurveTo(mx - 60, capY + 46, mx - 100, capY + 20, mx - 100, capY);
  ctx.closePath();
  ctx.fill();

  // Stone speckle and mottling on cap
  ctx.save();
  ctx.clip();
  for (let i = 0; i < 1800; i++) {
    const x = mx - 100 + rnd() * 200;
    const y = capY - 50 + rnd() * 100;
    const v = (rnd() * 120 + 90) | 0;
    ctx.fillStyle = `rgba(${v},${v - 3},${v - 8},${0.25 + rnd() * 0.4})`;
    ctx.beginPath();
    ctx.arc(x, y, 0.5 + rnd() * 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Dark weathered patches
  for (let i = 0; i < 12; i++) {
    const x = mx - 80 + rnd() * 160;
    const y = capY - 35 + rnd() * 50;
    const r = 8 + rnd() * 16;
    const pg = ctx.createRadialGradient(x, y, 0, x, y, r);
    pg.addColorStop(0, 'rgba(50,46,40,0.25)');
    pg.addColorStop(1, 'rgba(50,46,40,0)');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Cracks
  ctx.strokeStyle = 'rgba(35,32,28,0.7)';
  ctx.lineWidth = 1;
  for (let c = 0; c < 6; c++) {
    let x = mx - 70 + rnd() * 140;
    let y = capY - 40 + rnd() * 20;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let s = 0; s < 6; s++) {
      x += (rnd() - 0.5) * 12;
      y += rnd() * 7;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();

  // Highlight on cap top
  const hl = ctx.createRadialGradient(mx - 40, capY - 32, 2, mx - 40, capY - 32, 50);
  hl.addColorStop(0, 'rgba(255,255,245,0.35)');
  hl.addColorStop(1, 'rgba(255,255,245,0)');
  ctx.fillStyle = hl;
  ctx.beginPath();
  ctx.ellipse(mx, capY, 100, 48, 0, Math.PI, 2 * Math.PI);
  ctx.fill();

  // Ambient light vignette
  const vig = ctx.createRadialGradient(W / 2, H / 2, 180, W / 2, H / 2, 380);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(20,15,5,0.35)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
}