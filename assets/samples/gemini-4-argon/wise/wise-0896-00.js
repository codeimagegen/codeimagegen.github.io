async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Helper for deterministic pseudo-random numbers
  let seed = 42;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  // --- 1. BACKGROUND & LAB TABLE ---
  // Dark moody studio lighting to make glass and white salt pop
  const bgGrad = ctx.createRadialGradient(256, 200, 50, 256, 256, 400);
  bgGrad.addColorStop(0, '#2a3540');
  bgGrad.addColorStop(1, '#0e1318');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Table surface
  const tableY = 390;
  const tableGrad = ctx.createLinearGradient(0, tableY, 0, 512);
  tableGrad.addColorStop(0, '#182026');
  tableGrad.addColorStop(0.1, '#222b34');
  tableGrad.addColorStop(1, '#0c1014');
  ctx.fillStyle = tableGrad;
  ctx.fillRect(0, tableY, 512, 512 - tableY);

  // Table horizon highlight
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, tableY);
  ctx.lineTo(512, tableY);
  ctx.stroke();

  // --- 2. CAUSTICS & SHADOWS ---
  // Drop shadow
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(260, 425, 130, 32, 0, 0, Math.PI * 2);
  const shadowGrad = ctx.createRadialGradient(260, 425, 40, 260, 425, 130);
  shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.85)');
  shadowGrad.addColorStop(0.7, 'rgba(0, 5, 10, 0.5)');
  shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.fill();

  // Caustic glow (light refracted through the liquid)
  ctx.globalCompositeOperation = 'screen';
  ctx.beginPath();
  ctx.ellipse(275, 430, 95, 22, 0.05, 0, Math.PI * 2);
  const causticGrad = ctx.createRadialGradient(275, 430, 10, 275, 430, 95);
  causticGrad.addColorStop(0, 'rgba(210, 240, 255, 0.35)');
  causticGrad.addColorStop(0.5, 'rgba(160, 210, 230, 0.15)');
  causticGrad.addColorStop(1, 'rgba(160, 210, 230, 0)');
  ctx.fillStyle = causticGrad;
  ctx.fill();
  ctx.restore();

  // Beaker dimensions
  const bLeft = 156;
  const bRight = 356;
  const bWidth = bRight - bLeft;
  const bTop = 120;
  const bBottom = 415;
  const rx = bWidth / 2;
  const ryTop = 18;
  const ryBottom = 26;
  const liquidY = 210;
  const ryLiquid = 21;

  // --- 3. BACK OF BEAKER ---
  // Glass body base (subtle transparency)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(bLeft, bTop);
  ctx.lineTo(bLeft, bBottom);
  ctx.ellipse(256, bBottom, rx, ryBottom, 0, Math.PI, 0, true);
  ctx.lineTo(bRight, bTop);
  ctx.ellipse(256, bTop, rx, ryTop, 0, 0, Math.PI, true);
  ctx.closePath();

  const glassGrad = ctx.createLinearGradient(bLeft, 0, bRight, 0);
  glassGrad.addColorStop(0, 'rgba(200, 230, 255, 0.18)');
  glassGrad.addColorStop(0.15, 'rgba(200, 230, 255, 0.05)');
  glassGrad.addColorStop(0.5, 'rgba(200, 230, 255, 0.02)');
  glassGrad.addColorStop(0.85, 'rgba(200, 230, 255, 0.06)');
  glassGrad.addColorStop(1, 'rgba(180, 220, 250, 0.22)');
  ctx.fillStyle = glassGrad;
  ctx.fill();

  // Thick glass bottom base
  ctx.beginPath();
  ctx.ellipse(256, bBottom, rx, ryBottom, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(210, 240, 255, 0.15)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(256, bBottom - 6, rx - 4, ryBottom - 3, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(160, 210, 235, 0.2)';
  ctx.stroke();
  ctx.restore();

  // --- 4. SUPERSATURATED LIQUID ---
  ctx.save();
  // Clip to liquid volume (accounting for glass thickness)
  const inLeft = bLeft + 5;
  const inRight = bRight - 5;
  const inRx = rx - 5;
  const inBottom = bBottom - 6;

  ctx.beginPath();
  ctx.moveTo(inLeft, liquidY);
  ctx.lineTo(inLeft, inBottom);
  ctx.ellipse(256, inBottom, inRx, ryBottom - 3, 0, Math.PI, 0, true);
  ctx.lineTo(inRight, liquidY);
  ctx.ellipse(256, liquidY, inRx, ryLiquid, 0, 0, Math.PI, false);
  ctx.closePath();
  ctx.clip();

  // Dense, slightly viscous brine look
  const liqGrad = ctx.createLinearGradient(0, liquidY, 0, inBottom);
  liqGrad.addColorStop(0, 'rgba(215, 235, 242, 0.25)');
  liqGrad.addColorStop(0.7, 'rgba(225, 242, 248, 0.45)');
  liqGrad.addColorStop(0.9, 'rgba(240, 250, 255, 0.75)');
  liqGrad.addColorStop(1, 'rgba(255, 255, 255, 0.95)');
  ctx.fillStyle = liqGrad;
  ctx.fillRect(inLeft, liquidY, inRx * 2, inBottom - liquidY + ryBottom);

  // Horizontal refraction shading in liquid
  const liqHoriz = ctx.createLinearGradient(inLeft, 0, inRight, 0);
  liqHoriz.addColorStop(0, 'rgba(100, 140, 160, 0.25)');
  liqHoriz.addColorStop(0.15, 'rgba(255, 255, 255, 0.1)');
  liqHoriz.addColorStop(0.5, 'rgba(200, 230, 240, 0)');
  liqHoriz.addColorStop(0.85, 'rgba(255, 255, 255, 0.12)');
  liqHoriz.addColorStop(1, 'rgba(80, 120, 140, 0.3)');
  ctx.fillStyle = liqHoriz;
  ctx.fillRect(inLeft, liquidY, inRx * 2, inBottom - liquidY + ryBottom);

  // --- 5. SODIUM CHLORIDE (NaCl) CRYSTALS ---
  // Function to draw a 3D isometric-like cube (characteristic of Halite/NaCl)
  function drawSaltCube(cx, cy, size, rot, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);

    const s = size;
    // Isometric projection vertices
    const p = [
      { x: 0, y: -s },
      { x: s * 0.866, y: -s * 0.5 },
      { x: s * 0.866, y: s * 0.5 },
      { x: 0, y: s },
      { x: -s * 0.866, y: s * 0.5 },
      { x: -s * 0.866, y: -s * 0.5 }
    ];

    // Top face (brightest)
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(p[5].x, p[5].y);
    ctx.lineTo(p[0].x, p[0].y);
    ctx.lineTo(p[1].x, p[1].y);
    ctx.closePath();
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.95})`;
    ctx.fill();

    // Left face (medium)
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(p[3].x, p[3].y);
    ctx.lineTo(p[4].x, p[4].y);
    ctx.lineTo(p[5].x, p[5].y);
    ctx.closePath();
    ctx.fillStyle = `rgba(230, 242, 248, ${alpha * 0.85})`;
    ctx.fill();

    // Right face (shadowed)
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(p[1].x, p[1].y);
    ctx.lineTo(p[2].x, p[2].y);
    ctx.lineTo(p[3].x, p[3].y);
    ctx.closePath();
    ctx.fillStyle = `rgba(190, 212, 225, ${alpha * 0.8})`;
    ctx.fill();

    // Internal hopper-crystal step (authentic NaCl detail) for larger crystals
    if (s > 5) {
      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(p[5].x, p[5].y);
      ctx.moveTo(0, 0); ctx.lineTo(p[1].x, p[1].y);
      ctx.moveTo(0, 0); ctx.lineTo(p[3].x, p[3].y);
      ctx.stroke();

      // Inner square recess on top face
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.25);
      ctx.lineTo(p[5].x * 0.5, p[5].y * 0.5 - s * 0.25);
      ctx.lineTo(0, p[0].y * 0.5 - s * 0.25);
      ctx.lineTo(p[1].x * 0.5, p[1].y * 0.5 - s * 0.25);
      ctx.closePath();
      ctx.strokeStyle = `rgba(180, 200, 215, ${alpha * 0.7})`;
      ctx.stroke();
    }

    // Outer specular edge
    ctx.beginPath();
    ctx.moveTo(p[0].x, p[0].y);
    ctx.lineTo(p[1].x, p[1].y);
    ctx.lineTo(p[2].x, p[2].y);
    ctx.lineTo(p[3].x, p[3].y);
    ctx.lineTo(p[4].x, p[4].y);
    ctx.lineTo(p[5].x, p[5].y);
    ctx.closePath();
    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.6})`;
    ctx.lineWidth = 0.5;
    ctx.stroke();

    ctx.restore();
  }

  // A. Base undissolved salt mound at the bottom
  ctx.beginPath();
  ctx.moveTo(inLeft, inBottom);
  ctx.bezierCurveTo(inLeft + 40, inBottom - 45, inRight - 50, inBottom - 35, inRight, inBottom);
  ctx.lineTo(inRight, inBottom + 30);
  ctx.lineTo(inLeft, inBottom + 30);
  ctx.closePath();
  const moundGrad = ctx.createLinearGradient(0, inBottom - 40, 0, inBottom + 20);
  moundGrad.addColorStop(0, '#e8f1f5');
  moundGrad.addColorStop(0.5, '#ffffff');
  moundGrad.addColorStop(1, '#c5d6e0');
  ctx.fillStyle = moundGrad;
  ctx.fill();

  // B. Fine granular texture in the mound
  for (let i = 0; i < 1200; i++) {
    const x = inLeft + rand() * (inRx * 2);
    // Curve height calculation
    const normX = (x - 256) / inRx;
    const maxH = (1 - normX * normX * 0.6) * 35;
    const y = inBottom + ryBottom * 0.8 - rand() * (maxH + 20);

    const shade = 215 + Math.floor(rand() * 40);
    const alpha = 0.4 + rand() * 0.6;
    ctx.fillStyle = `rgba(${shade}, ${shade + 3}, 255, ${alpha})`;
    const sz = 1 + rand() * 2;
    ctx.fillRect(x, y, sz, sz);
  }

  // C. Macro NaCl cubic crystals clustered on the bottom pile
  // Sort by Y so lower ones draw in front
  const crystals = [];
  for (let i = 0; i < 240; i++) {
    const angle = rand() * Math.PI;
    const dist = Math.pow(rand(), 0.7); // bias slightly outward
    const x = 256 + Math.cos(angle) * dist * (inRx - 8);
    const normX = (x - 256) / inRx;
    const moundY = inBottom - (1 - normX * normX) * 24 + (rand() - 0.5) * 28;
    
    // Larger crystals near the center/top of the pile
    const size = 2.5 + Math.pow(rand(), 2.2) * 9.5;
    const rot = (rand() - 0.5) * 0.7; // Slight tilt, mostly flat-ish
    const alpha = 0.65 + rand() * 0.35;
    crystals.push({ x, y: moundY, size, rot, alpha });
  }

  // Also add crystals clinging to the glass walls (nucleation on walls)
  for (let i = 0; i < 45; i++) {
    const side = rand() > 0.5 ? 1 : -1;
    const x = 256 + side * (inRx - 4 - rand() * 12);
    const y = liquidY + 30 + Math.pow(rand(), 1.5) * (inBottom - liquidY - 40);
    const size = 2 + rand() * 4.5;
    const rot = rand() * Math.PI;
    crystals.push({ x, y, size, rot, alpha: 0.5 + rand() * 0.4 });
  }

  crystals.sort((a, b) => a.y - b.y);
  for (const c of crystals) {
    drawSaltCube(c.x, c.y, c.size, c.rot, c.alpha);
  }

  // D. Active precipitation (tiny micro-crystals & Tyndall effect suspended in solution)
  for (let i = 0; i < 400; i++) {
    const x = inLeft + 6 + rand() * (inRx * 2 - 12);
    // Denser towards the bottom
    const y = liquidY + 10 + Math.pow(rand(), 0.65) * (inBottom - liquidY - 25);
    const r = rand();
    if (r > 0.92) {
      // Tiny distinct floating cube
      drawSaltCube(x, y, 1.5 + rand() * 2, rand() * Math.PI, 0.3 + rand() * 0.4);
    } else {
      // Sparkling suspended mote
      ctx.fillStyle = `rgba(255, 255, 255, ${0.15 + rand() * 0.45})`;
      const sz = 0.8 + rand() * 1.5;
      ctx.fillRect(x, y, sz, sz);
    }
  }

  ctx.restore(); // End liquid clip

  // --- 6. LIQUID MENISCUS & SURFACE ---
  ctx.save();
  // Meniscus thickness (concave water edge hugging glass)
  ctx.beginPath();
  ctx.ellipse(256, liquidY, inRx, ryLiquid, 0, 0, Math.PI * 2);
  const surfGrad = ctx.createRadialGradient(256, liquidY, 10, 256, liquidY, inRx);
  surfGrad.addColorStop(0, 'rgba(200, 230, 240, 0.15)');
  surfGrad.addColorStop(0.8, 'rgba(220, 245, 255, 0.35)');
  surfGrad.addColorStop(1, 'rgba(255, 255, 255, 0.75)');
  ctx.fillStyle = surfGrad;
  ctx.fill();

  // Bright meniscus rim highlight
  ctx.beginPath();
  ctx.ellipse(256, liquidY - 2, inRx, ryLiquid, 0, 0, Math.PI);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(256, liquidY, inRx, ryLiquid, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(210, 240, 255, 0.45)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Floating salt crust islands on the surface (classic supersaturated feature)
  for (let i = 0; i < 18; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = 0.7 + rand() * 0.27; // mostly near the meniscus edge
    const x = 256 + Math.cos(angle) * inRx * dist;
    const y = liquidY + Math.sin(angle) * ryLiquid * dist;
    drawSaltCube(x, y, 1.8 + rand() * 2.2, rand(), 0.75);
  }
  ctx.restore();

  // --- 7. BEAKER FRONT DETAILS, RIM & SPOUT ---
  // Top rim with pouring spout on the left
  ctx.save();
  
  // Back half of top rim
  ctx.beginPath();
  ctx.ellipse(256, bTop, rx, ryTop, 0, Math.PI, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Front half of top rim with spout deformation on the left
  ctx.beginPath();
  // Start from left spout
  ctx.moveTo(bLeft - 9, bTop - 4);
  ctx.quadraticCurveTo(bLeft - 2, bTop + 6, bLeft + 15, bTop + 10);
  // Follow ellipse to the right side
  for (let a = 0.25; a <= Math.PI; a += 0.05) {
    const px = 256 - Math.cos(a) * rx;
    const py = bTop + Math.sin(a) * ryTop;
    ctx.lineTo(px, py);
  }
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Spout upper lip connect
  ctx.beginPath();
  ctx.moveTo(bLeft + 8, bTop - 6);
  ctx.quadraticCurveTo(bLeft - 6, bTop - 7, bLeft - 9, bTop - 4);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Left and Right outer glass walls
  ctx.beginPath();
  ctx.moveTo(bLeft - 9, bTop - 4);
  ctx.quadraticCurveTo(bLeft, bTop + 15, bLeft, bTop + 35);
  ctx.lineTo(bLeft, bBottom);
  ctx.strokeStyle = 'rgba(220, 245, 255, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(bRight, bTop);
  ctx.lineTo(bRight, bBottom);
  ctx.strokeStyle = 'rgba(220, 245, 255, 0.5)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Dried salt crust creep (efflorescence) along the inner glass above water line
  for (let i = 0; i < 90; i++) {
    const isLeft = rand() > 0.5;
    const xBase = isLeft ? inLeft : inRight;
    const spread = (rand() - 0.5) * 6;
    const y = liquidY - Math.pow(rand(), 2) * 18;
    ctx.fillStyle = `rgba(255, 255, 255, ${0.3 + rand() * 0.5})`;
    ctx.fillRect(xBase + spread, y, 1.5, 1.5);
  }

  // --- 8. VOLUMETRIC GRADUATION MARKS & LABEL ---
  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.font = '600 11px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'left';

  // Draw curved tick marks on the right-front side
  const mlLevels = [
    { y: 365, label: '100' },
    { y: 330, label: '' },
    { y: 295, label: '200' },
    { y: 260, label: '' },
    { y: 225, label: '300' },
    { y: 190, label: '' },
    { y: 155, label: '400' }
  ];

  mlLevels.forEach(lvl => {
    const isMajor = lvl.label !== '';
    const tickLen = isMajor ? 22 : 12;
    ctx.lineWidth = isMajor ? 1.8 : 1.2;
    ctx.beginPath();
    // Curve slightly with cylinder
    ctx.moveTo(285, lvl.y + 3);
    ctx.quadraticCurveTo(285 + tickLen / 2, lvl.y + 2, 285 + tickLen, lvl.y);
    ctx.stroke();

    if (isMajor) {
      ctx.fillText(lvl.label, 285 + tickLen + 5, lvl.y + 3);
    }
  });

  // Beaker capacity & chemical markings on the left-front
  ctx.save();
  ctx.translate(205, 185);
  ctx.transform(1, 0.08, 0, 1, 0, 0); // perspective skew following cylinder curve
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.font = 'bold 15px "Segoe UI", Arial, sans-serif';
  ctx.fillText('500 ml', 0, 0);
  ctx.font = 'bold 11px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.fillText('BORO 3.3', 0, 15);
  
  // Translucent matte white patch
  ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
  ctx.fillRect(0, 24, 52, 22);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.lineWidth = 1;
  ctx.strokeRect(0, 24, 52, 22);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.font = 'bold 12px "Courier New", monospace';
  ctx.fillText('NaCl(aq)', 3, 39);
  ctx.restore();

  // --- 9. SPECULAR GLASS HIGHLIGHTS ---
  // Left primary vertical studio light reflection
  const hlLeft = ctx.createLinearGradient(0, bTop + 20, 0, bBottom - 10);
  hlLeft.addColorStop(0, 'rgba(255, 255, 255, 0)');
  hlLeft.addColorStop(0.1, 'rgba(255, 255, 255, 0.55)');
  hlLeft.addColorStop(0.5, 'rgba(255, 255, 255, 0.45)');
  hlLeft.addColorStop(0.9, 'rgba(255, 255, 255, 0.6)');
  hlLeft.addColorStop(1, 'rgba(255, 255, 255, 0)');

  ctx.fillStyle = hlLeft;
  ctx.beginPath();
  ctx.moveTo(bLeft + 14, bTop + 25);
  ctx.lineTo(bLeft + 24, bTop + 27);
  ctx.lineTo(bLeft + 24, bBottom - 15);
  ctx.lineTo(bLeft + 14, bBottom - 18);
  ctx.closePath();
  ctx.fill();

  // Secondary thin streak next to primary highlight
  ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.fillRect(bLeft + 28, bTop + 35, 3, bBottom - bTop - 60);

  // Right rim backlight reflection
  const hlRight = ctx.createLinearGradient(0, bTop + 20, 0, bBottom - 10);
  hlRight.addColorStop(0, 'rgba(255, 255, 255, 0)');
  hlRight.addColorStop(0.15, 'rgba(255, 255, 255, 0.35)');
  hlRight.addColorStop(0.85, 'rgba(255, 255, 255, 0.4)');
  hlRight.addColorStop(1, 'rgba(255, 255, 255, 0)');

  ctx.fillStyle = hlRight;
  ctx.fillRect(bRight - 14, bTop + 20, 5, bBottom - bTop - 35);

  // Curved bottom glass thickness reflection
  ctx.beginPath();
  ctx.ellipse(256, bBottom, rx, ryBottom, 0, 0.15, Math.PI - 0.15);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.restore();

  // --- 10. SPILLED SALT CRYSTALS ON THE LAB TABLE ---
  // Adds scale, context, and realism
  const tableCrystals = [
    { x: 125, y: 432, s: 5.5, r: 0.2 },
    { x: 133, y: 435, s: 3.8, r: 0.8 },
    { x: 118, y: 437, s: 3.0, r: -0.4 },
    { x: 145, y: 442, s: 2.5, r: 0.1 },
    { x: 168, y: 448, s: 4.2, r: 0.5 },
    { x: 382, y: 428, s: 4.8, r: -0.3 },
    { x: 390, y: 431, s: 3.2, r: 0.6 },
    { x: 374, y: 435, s: 2.5, r: 0.2 },
    { x: 355, y: 446, s: 3.5, r: -0.5 }
  ];

  for (const tc of tableCrystals) {
    // Tiny shadow under each spilled crystal
    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.beginPath();
    ctx.ellipse(tc.x + 2, tc.y + tc.s * 0.8, tc.s * 0.9, tc.s * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();

    drawSaltCube(tc.x, tc.y, tc.s, tc.r, 0.95);
  }

  // Fine spilled salt grains around the clusters
  for (let i = 0; i < 45; i++) {
    const cluster = rand() > 0.4 ? { x: 135, y: 438 } : { x: 378, y: 434 };
    const gx = cluster.x + (rand() - 0.5) * 55;
    const gy = cluster.y + (rand() - 0.5) * 18;
    const sz = 1 + rand() * 1.8;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(gx + 1, gy + 1, sz, sz);
    ctx.fillStyle = `rgba(240, 248, 255, ${0.6 + rand() * 0.4})`;
    ctx.fillRect(gx, gy, sz, sz);
  }
}