async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // --- Background: Aged, yellowed technical paper ---
  const bgGrad = ctx.createRadialGradient(256, 256, 50, 256, 256, 360);
  bgGrad.addColorStop(0, '#f9f6e8');
  bgGrad.addColorStop(0.7, '#f3eddb');
  bgGrad.addColorStop(1, '#e3d7bf');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Fine technical grid
  ctx.save();
  ctx.strokeStyle = 'rgba(180, 195, 185, 0.28)';
  ctx.lineWidth = 0.5;
  const gridStep = 8;
  for (let x = 12; x < 500; x += gridStep) {
    ctx.beginPath();
    ctx.moveTo(x, 12);
    ctx.lineTo(x, 500);
    ctx.stroke();
  }
  for (let y = 12; y < 500; y += gridStep) {
    ctx.beginPath();
    ctx.moveTo(12, y);
    ctx.lineTo(500, y);
    ctx.stroke();
  }

  // Major 40px grid lines
  ctx.strokeStyle = 'rgba(165, 180, 170, 0.45)';
  ctx.lineWidth = 0.75;
  for (let x = 12; x <= 500; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 12);
    ctx.lineTo(x, 500);
    ctx.stroke();
  }
  for (let y = 12; y <= 500; y += 40) {
    ctx.beginPath();
    ctx.moveTo(12, y);
    ctx.lineTo(500, y);
    ctx.stroke();
  }
  ctx.restore();

  // Paper age grain & subtle stains
  const imgData = ctx.getImageData(0, 0, 512, 512);
  const data = imgData.data;
  let seed = 491948;
  function rnd() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }
  for (let i = 0; i < data.length; i += 4) {
    const noise = (rnd() - 0.5) * 14;
    data[i] = Math.min(255, Math.max(0, data[i] + noise));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise * 1.2));
  }
  ctx.putImageData(imgData, 0, 0);

  // Outer framing / technical drawing border
  ctx.strokeStyle = '#1e1b18';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(14, 14, 484, 484);
  ctx.lineWidth = 0.6;
  ctx.strokeRect(17, 17, 478, 478);

  // --- Header ---
  ctx.fillStyle = '#1a1816';
  ctx.textAlign = 'left';
  ctx.font = 'bold 7px "Courier New", monospace';
  ctx.fillText('SECTION 2 — GROUP 6000', 22, 28);
  ctx.textAlign = 'right';
  ctx.fillText('FIG. 12 — EXPLODED CYLINDER & RECIPROCATING GROUP', 490, 28);

  ctx.textAlign = 'center';
  ctx.font = '900 13.5px "Franklin Gothic Heavy", "Arial Black", "Trebuchet MS", sans-serif';
  ctx.letterSpacing = '0.5px';
  ctx.fillText('FORD FLATHEAD V8 — 1949 MODEL — ASSEMBLY GUIDE', 256, 43);

  // Header dividing rule
  ctx.beginPath();
  ctx.moveTo(20, 48);
  ctx.lineTo(492, 48);
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // --- Right Side: Component List Box ---
  const legX = 352;
  const legY = 56;
  const legW = 140;
  const legH = 308;
  ctx.fillStyle = 'rgba(255, 253, 245, 0.75)';
  ctx.fillRect(legX, legY, legW, legH);
  ctx.strokeStyle = '#221f1c';
  ctx.lineWidth = 1;
  ctx.strokeRect(legX, legY, legW, legH);

  // Header of legend
  ctx.fillStyle = '#221f1c';
  ctx.fillRect(legX, legY, legW, 16);
  ctx.fillStyle = '#fbf8ee';
  ctx.font = 'bold 8.5px "Arial", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('COMPONENT LIST', legX + legW / 2, legY + 11.5);

  const parts = [
    { n: '1', name: 'Air Cleaner & Horn' },
    { n: '2', name: 'Carburetor 2-BBL' },
    { n: '3', name: 'Intake Manifold' },
    { n: '4', name: 'L.H. 24-Stud Head' },
    { n: '5', name: 'R.H. 24-Stud Head' },
    { n: '6', name: 'Engine Block (90°)' },
    { n: '7', name: 'Piston & Rings' },
    { n: '8', name: 'Connecting Rod' },
    { n: '9', name: 'Camshaft & Gear' },
    { n: '10', name: 'Crankshaft & Pins' },
    { n: '11', name: 'Dual Water Pump' },
    { n: '12', name: 'Flywheel & Ring' },
    { n: '13', name: 'Oil Pan & Baffle' },
    { n: '14', name: 'Starter & Drive' }
  ];

  ctx.fillStyle = '#1c1a17';
  ctx.textAlign = 'left';
  let curY = legY + 28;
  parts.forEach((p, idx) => {
    // Number badge
    ctx.beginPath();
    ctx.arc(legX + 12, curY - 3, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = '#26221d';
    ctx.fill();
    ctx.fillStyle = '#fcf8ec';
    ctx.font = 'bold 7px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(p.n, legX + 12, curY - 0.5);

    // Text
    ctx.fillStyle = '#1c1a17';
    ctx.textAlign = 'left';
    ctx.font = '8px "Courier New", monospace';
    ctx.fillText(p.name, legX + 22, curY);

    // Dotted separator
    if (idx < parts.length - 1) {
      ctx.save();
      ctx.setLineDash([1, 2]);
      ctx.strokeStyle = '#b0a690';
      ctx.beginPath();
      ctx.moveTo(legX + 6, curY + 5);
      ctx.lineTo(legX + legW - 6, curY + 5);
      ctx.stroke();
      ctx.restore();
    }
    curY += 20;
  });

  // --- Main Diagram Area (Isometric Exploded V8) ---
  ctx.save();
  ctx.strokeStyle = '#1a1815';
  ctx.fillStyle = '#f8f4e6';
  ctx.lineWidth = 1;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Helper for hatched shading
  function hatchRect(x, y, w, h, step = 3) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.strokeStyle = 'rgba(40, 36, 30, 0.35)';
    ctx.lineWidth = 0.5;
    for (let d = -h; d < w + h; d += step) {
      ctx.beginPath();
      ctx.moveTo(x + d, y);
      ctx.lineTo(x + d - h, y + h);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Helper for drawing ellipses
  function strokeEllipse(cx, cy, rx, ry, fill = true) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fill();
    ctx.stroke();
  }

  // --- 1. Air Cleaner (Top center: ~180, 68) ---
  const acX = 185;
  const acY = 66;
  ctx.beginPath();
  ctx.ellipse(acX, acY, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(acX, acY + 8, 26, 7, 0, 0, Math.PI);
  ctx.lineTo(acX - 26, acY);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(acX, acY, 8, 2.5, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Wingnut
  ctx.beginPath();
  ctx.moveTo(acX - 4, acY - 4);
  ctx.lineTo(acX + 4, acY - 4);
  ctx.moveTo(acX, acY - 5);
  ctx.lineTo(acX, acY - 1);
  ctx.stroke();

  // --- 2. Carburetor 2-BBL (185, 92) ---
  const cbX = 185;
  const cbY = 88;
  ctx.beginPath();
  ctx.rect(cbX - 14, cbY - 7, 28, 14);
  ctx.fill();
  ctx.stroke();
  hatchRect(cbX - 13, cbY - 6, 8, 12, 2.5);
  // Barrels
  strokeEllipse(cbX - 5, cbY - 7, 4, 2);
  strokeEllipse(cbX + 5, cbY - 7, 4, 2);
  // Float bowl & linkage
  ctx.strokeRect(cbX + 14, cbY - 3, 5, 8);
  ctx.beginPath();
  ctx.moveTo(cbX - 14, cbY + 2);
  ctx.lineTo(cbX - 18, cbY - 2);
  ctx.lineTo(cbX - 18, cbY + 5);
  ctx.stroke();
  // Flange base
  ctx.beginPath();
  ctx.ellipse(cbX, cbY + 9, 18, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // --- 3. Intake Manifold (185, 122) ---
  const imX = 185;
  const imY = 120;
  // Center carb pad
  strokeEllipse(imX, imY - 6, 16, 4.5);
  // Manifold runner body
  ctx.beginPath();
  ctx.moveTo(imX - 48, imY + 4);
  ctx.lineTo(imX - 16, imY - 3);
  ctx.lineTo(imX + 16, imY - 3);
  ctx.lineTo(imX + 48, imY + 4);
  ctx.lineTo(imX + 52, imY + 11);
  ctx.lineTo(imX + 18, imY + 6);
  ctx.lineTo(imX - 18, imY + 6);
  ctx.lineTo(imX - 52, imY + 11);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Runner branches (Flathead 8 runners)
  for (let i = -3; i <= 3; i += 2) {
    ctx.beginPath();
    ctx.moveTo(imX + i * 11, imY + 2);
    ctx.lineTo(imX + i * 13, imY + 9);
    ctx.stroke();
  }
  // Oil fill tube / breather at front
  ctx.strokeRect(imX - 46, imY - 14, 6, 16);
  strokeEllipse(imX - 43, imY - 14, 4, 2);

  // --- 4. Left Cylinder Head (Angled up-left, exploded: 95, 142) ---
  const lhX = 95;
  const lhY = 142;
  ctx.save();
  ctx.translate(lhX, lhY);
  ctx.rotate(-0.35); // V-angle exploded
  ctx.beginPath();
  ctx.rect(-38, -10, 76, 20);
  ctx.fill();
  ctx.stroke();
  // 24 Stud boss circles & spark plugs (3 rows)
  for (let row = -1; row <= 1; row++) {
    for (let c = -3; c <= 3; c++) {
      ctx.beginPath();
      ctx.arc(c * 9.5, row * 5.5, 1.4, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  // 4 Spark plug hexes & insulators
  for (let c = -3; c <= 3; c += 2) {
    ctx.beginPath();
    ctx.rect(c * 9 - 2.5, -15, 5, 5);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(c * 9, -15);
    ctx.lineTo(c * 9, -18);
    ctx.stroke();
  }
  // Dual water outlet at front
  ctx.strokeRect(-42, -5, 5, 10);
  strokeEllipse(-42, 0, 2, 4);
  // Casting lettering: "FORD"
  ctx.fillStyle = '#2d2822';
  ctx.font = 'bold 5px sans-serif';
  ctx.fillText('FORD', 2, 1);
  ctx.restore();

  // --- 5. Right Cylinder Head (Angled up-right, exploded: 275, 142) ---
  const rhX = 275;
  const rhY = 142;
  ctx.save();
  ctx.translate(rhX, rhY);
  ctx.rotate(0.35);
  ctx.beginPath();
  ctx.rect(-38, -10, 76, 20);
  ctx.fill();
  ctx.stroke();
  for (let row = -1; row <= 1; row++) {
    for (let c = -3; c <= 3; c++) {
      ctx.beginPath();
      ctx.arc(c * 9.5, row * 5.5, 1.4, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  for (let c = -3; c <= 3; c += 2) {
    ctx.beginPath();
    ctx.rect(c * 9 - 2.5, -15, 5, 5);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(c * 9, -15);
    ctx.lineTo(c * 9, -18);
    ctx.stroke();
  }
  ctx.strokeRect(37, -5, 5, 10);
  strokeEllipse(42, 0, 2, 4);
  ctx.fillStyle = '#2d2822';
  ctx.font = 'bold 5px sans-serif';
  ctx.fillText('MADE IN USA', -14, 1);
  ctx.restore();

  // --- 6. Cylinder Block (V-8 Flathead, center: 185, 204) ---
  const blkX = 185;
  const blkY = 205;
  // V8 valley & cylinder decks
  ctx.beginPath();
  // Left bank deck (angled ~45 deg)
  ctx.moveTo(blkX - 66, blkY - 14);
  ctx.lineTo(blkX - 16, blkY - 14);
  // Valley floor
  ctx.lineTo(blkX - 6, blkY - 6);
  ctx.lineTo(blkX + 6, blkY - 6);
  // Right bank deck
  ctx.lineTo(blkX + 16, blkY - 14);
  ctx.lineTo(blkX + 66, blkY - 14);
  // Outer block skirt
  ctx.lineTo(blkX + 70, blkY + 28);
  ctx.lineTo(blkX + 54, blkY + 36);
  // Rear bellhousing flange
  ctx.lineTo(blkX + 50, blkY + 44);
  ctx.lineTo(blkX - 50, blkY + 44);
  ctx.lineTo(blkX - 54, blkY + 36);
  ctx.lineTo(blkX - 70, blkY + 28);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cylinder Bores visible in isometric decks
  // Left bank: 4 bores
  for (let i = 0; i < 4; i++) {
    const bx = blkX - 58 + i * 12;
    const by = blkY - 14;
    strokeEllipse(bx, by, 4.5, 2.2);
    // Cylinder wall shading
    ctx.beginPath();
    ctx.arc(bx, by, 4.2, 0, Math.PI, false);
    ctx.stroke();
  }
  // Right bank: 4 bores
  for (let i = 0; i < 4; i++) {
    const bx = blkX + 22 + i * 12;
    const by = blkY - 14;
    strokeEllipse(bx, by, 4.5, 2.2);
    ctx.beginPath();
    ctx.arc(bx, by, 4.2, 0, Math.PI, false);
    ctx.stroke();
  }

  // Valley details: valve guide bores (flathead side-valves!)
  for (let v = -4; v <= 4; v++) {
    if (v === 0) continue;
    strokeEllipse(blkX + v * 3.2, blkY - 5, 1.2, 0.7);
  }

  // Block casting side ribs & core plugs (frost plugs)
  hatchRect(blkX - 62, blkY + 2, 24, 20, 2.5);
  hatchRect(blkX + 38, blkY + 2, 24, 20, 2.5);
  strokeEllipse(blkX - 38, blkY + 12, 5, 5);
  strokeEllipse(blkX - 22, blkY + 14, 5, 5);
  strokeEllipse(blkX + 22, blkY + 14, 5, 5);
  strokeEllipse(blkX + 38, blkY + 12, 5, 5);
  // Crankcase breather / side vent
  ctx.strokeRect(blkX - 10, blkY + 18, 20, 10);
  ctx.beginPath();
  ctx.arc(blkX, blkY + 23, 3, 0, Math.PI * 2);
  ctx.stroke();

  // --- 7. Piston & Rings (Exploded to the upper left: 52, 218) ---
  const pstX = 50;
  const pstY = 216;
  // Piston Crown & Skirt
  ctx.beginPath();
  ctx.ellipse(pstX, pstY - 12, 13, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.rect(pstX - 13, pstY - 12, 26, 20);
  ctx.fill();
  ctx.stroke();
  // Piston ring grooves (compression + oil scraper)
  for (let g = 0; g < 3; g++) {
    ctx.strokeRect(pstX - 14, pstY - 9 + g * 3.5, 28, 1.2);
  }
  // Wrist pin hole
  strokeEllipse(pstX, pstY + 1, 3.5, 3.5);
  // Floating wrist pin exploded to left
  strokeEllipse(pstX - 22, pstY + 1, 2, 4);
  ctx.beginPath();
  ctx.rect(pstX - 22, pstY - 1.5, 10, 5);
  ctx.stroke();

  // --- 8. Connecting Rod (Exploded below piston: 50, 256) ---
  const rodX = 50;
  const rodY = 258;
  // Small end
  strokeEllipse(rodX, rodY - 18, 4.5, 4.5);
  // I-beam beam
  ctx.beginPath();
  ctx.moveTo(rodX - 2.5, rodY - 14);
  ctx.lineTo(rodX - 3.5, rodY + 10);
  ctx.lineTo(rodX + 3.5, rodY + 10);
  ctx.lineTo(rodX + 2.5, rodY - 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Big end journal & rod cap separated
  strokeEllipse(rodX, rodY + 14, 9, 8);
  // Rod cap line / separation
  ctx.beginPath();
  ctx.moveTo(rodX - 11, rodY + 15);
  ctx.lineTo(rodX + 11, rodY + 15);
  ctx.stroke();
  // Cap bolts
  ctx.strokeRect(rodX - 8, rodY + 18, 2.5, 5);
  ctx.strokeRect(rodX + 5.5, rodY + 18, 2.5, 5);
  // Exploded rod bearings (two shell halves)
  ctx.beginPath();
  ctx.arc(rodX + 18, rodY + 14, 6, -1.3, 1.3);
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.lineWidth = 1;

  // --- 9. Camshaft & Timing Gear (Center-lower: 185, 266) ---
  const camX = 185;
  const camY = 264;
  // Camshaft shaft
  ctx.beginPath();
  ctx.rect(camX - 60, camY - 2.5, 120, 5);
  ctx.fill();
  ctx.stroke();
  // Cam lobes (16 lobes for flathead V8)
  for (let l = -50; l <= 50; l += 7) {
    ctx.beginPath();
    const lh = (l % 14 === 0) ? -5 : 5;
    ctx.ellipse(camX + l, camY + lh / 2, 2, 4.5, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  // Large helical timing gear on front (left)
  strokeEllipse(camX - 65, camY, 4, 16);
  // Gear teeth tick marks
  for (let t = -15; t <= 15; t += 3) {
    ctx.beginPath();
    ctx.moveTo(camX - 69, camY + t);
    ctx.lineTo(camX - 65, camY + t - 1.5);
    ctx.stroke();
  }

  // --- 10. Crankshaft (Exploded below camshaft: 185, 304) ---
  const crkX = 185;
  const crkY = 302;
  // Main journals & crank throws
  ctx.beginPath();
  ctx.moveTo(crkX - 70, crkY);
  ctx.lineTo(crkX + 70, crkY);
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.lineWidth = 1;
  // Counterweights (Flathead 3-main bearing crank)
  [-50, -25, 0, 25, 50].forEach((cw, idx) => {
    ctx.beginPath();
    const dir = (idx % 2 === 0) ? -1 : 1;
    ctx.rect(crkX + cw - 7, crkY + (dir > 0 ? 0 : -14), 14, 14);
    ctx.fill();
    ctx.stroke();
    hatchRect(crkX + cw - 6, crkY + (dir > 0 ? 2 : -12), 12, 10, 2);
    // Crankpin offset
    strokeEllipse(crkX + cw, crkY + dir * 8, 4.5, 3);
  });
  // Front snout / crank pulley hub
  strokeEllipse(crkX - 74, crkY, 3, 7);
  strokeEllipse(crkX - 78, crkY, 2.5, 5);

  // --- 11. Dual Water Pumps (Front accessories: 75, 175) ---
  const wpX = 64;
  const wpY = 175;
  ctx.beginPath();
  ctx.arc(wpX, wpY, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  strokeEllipse(wpX, wpY, 5, 5);
  // Pump outlet pipe & pulley
  ctx.beginPath();
  ctx.moveTo(wpX + 8, wpY - 8);
  ctx.lineTo(wpX + 20, wpY - 14);
  ctx.lineTo(wpX + 22, wpY - 10);
  ctx.lineTo(wpX + 11, wpY - 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Pulley groove
  strokeEllipse(wpX - 10, wpY, 3, 9);

  // --- 12. Flywheel & Ring Gear (Rear right: 305, 298) ---
  const fwX = 300;
  const fwY = 298;
  strokeEllipse(fwX, fwY, 7, 24);
  strokeEllipse(fwX + 5, fwY, 5, 21);
  strokeEllipse(fwX, fwY, 3, 8);
  // Clutch disc friction surface hatched
  hatchRect(fwX - 4, fwY - 18, 5, 36, 2.5);
  // Ring gear teeth
  for (let g = -23; g <= 23; g += 3) {
    ctx.beginPath();
    ctx.moveTo(fwX - 6, fwY + g);
    ctx.lineTo(fwX - 8, fwY + g);
    ctx.stroke();
  }

  // --- 13. Oil Pan & Drain (Bottom: 185, 345) ---
  const panX = 185;
  const panY = 345;
  // Flange
  ctx.beginPath();
  ctx.ellipse(panX, panY - 8, 62, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Pan bolt holes (approx 20 perimeter holes)
  for (let bh = -54; bh <= 54; bh += 10) {
    ctx.beginPath();
    ctx.arc(panX + bh, panY - 8 + Math.sin((bh + 54) / 108 * Math.PI) * 2, 0.9, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Sump reservoir
  ctx.beginPath();
  ctx.moveTo(panX - 58, panY - 6);
  ctx.lineTo(panX - 52, panY + 12);
  ctx.lineTo(panX + 20, panY + 12);
  ctx.lineTo(panX + 56, panY + 2);
  ctx.lineTo(panX + 58, panY - 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Deep rear sump step
  ctx.beginPath();
  ctx.rect(panX - 10, panY + 12, 32, 7);
  ctx.fill();
  ctx.stroke();
  // Drain plug hex
  ctx.strokeRect(panX + 16, panY + 15, 4, 4);

  // --- 14. Starter Motor (Exploded lower right: 290, 248) ---
  const stX = 290;
  const stY = 248;
  ctx.beginPath();
  ctx.rect(stX - 16, stY - 8, 28, 16);
  ctx.fill();
  ctx.stroke();
  strokeEllipse(stX + 12, stY, 3, 8);
  strokeEllipse(stX - 16, stY, 3, 8);
  // Bendix gear nose
  ctx.strokeRect(stX - 24, stY - 4, 8, 8);
  ctx.beginPath();
  ctx.moveTo(stX - 24, stY);
  ctx.lineTo(stX - 28, stY);
  ctx.stroke();
  ctx.restore();

  // --- Leader Lines and Callout Numbers (Vintage circular numbered balloons) ---
  const callouts = [
    { num: '1',  target: [185, 66],  textPos: [116, 62] },
    { num: '2',  target: [172, 88],  textPos: [116, 86] },
    { num: '3',  target: [175, 118], textPos: [116, 112] },
    { num: '4',  target: [90, 142],  textPos: [32, 134] },
    { num: '5',  target: [275, 140], textPos: [332, 118] },
    { num: '6',  target: [195, 204], textPos: [136, 172] },
    { num: '7',  target: [50, 214],  textPos: [24, 206] },
    { num: '8',  target: [50, 258],  textPos: [24, 256] },
    { num: '9',  target: [150, 264], textPos: [100, 276] },
    { num: '10', target: [170, 302], textPos: [112, 316] },
    { num: '11', target: [68, 175],  textPos: [26, 172] },
    { num: '12', target: [302, 298], textPos: [336, 286] },
    { num: '13', target: [185, 350], textPos: [108, 360] },
    { num: '14', target: [286, 248], textPos: [334, 238] }
  ];

  ctx.save();
  ctx.lineWidth = 0.8;
  ctx.strokeStyle = '#1e1c19';
  callouts.forEach(c => {
    // Leader line
    ctx.beginPath();
    ctx.moveTo(c.target[0], c.target[1]);
    // Dogleg connector
    const midX = (c.target[0] + c.textPos[0]) / 2;
    ctx.lineTo(midX, c.textPos[1]);
    ctx.lineTo(c.textPos[0], c.textPos[1]);
    ctx.stroke();

    // Target terminal dot
    ctx.beginPath();
    ctx.arc(c.target[0], c.target[1], 1.8, 0, Math.PI * 2);
    ctx.fillStyle = '#1e1c19';
    ctx.fill();

    // Number circle badge
    ctx.beginPath();
    ctx.arc(c.textPos[0], c.textPos[1], 6.5, 0, Math.PI * 2);
    ctx.fillStyle = '#f8f4e6';
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1e1c19';
    ctx.font = 'bold 7.5px "Franklin Gothic Medium", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(c.num, c.textPos[0], c.textPos[1] + 2.7);
  });
  ctx.restore();

  // --- Exploded Axis Centerlines (Fine dashed lines) ---
  ctx.save();
  ctx.setLineDash([4, 3, 1, 3]);
  ctx.strokeStyle = 'rgba(70, 60, 50, 0.45)';
  ctx.lineWidth = 0.7;
  // Vertical assembly axis carb -> block -> pan
  ctx.beginPath();
  ctx.moveTo(185, 54);
  ctx.lineTo(185, 366);
  ctx.stroke();
  // Horizontal crankshaft / cam axis
  ctx.beginPath();
  ctx.moveTo(100, 302);
  ctx.lineTo(315, 302);
  ctx.stroke();
  // Left angled head explosion line
  ctx.beginPath();
  ctx.moveTo(145, 185);
  ctx.lineTo(70, 125);
  ctx.stroke();
  // Right angled head explosion line
  ctx.beginPath();
  ctx.moveTo(225, 185);
  ctx.lineTo(300, 125);
  ctx.stroke();
  ctx.restore();

  // --- Lower Left: Torque Specifications Table Box ---
  const tqX = 22;
  const tqY = 376;
  const tqW = 265;
  const tqH = 104;

  ctx.fillStyle = 'rgba(255, 253, 245, 0.75)';
  ctx.fillRect(tqX, tqY, tqW, tqH);
  ctx.strokeStyle = '#221f1c';
  ctx.lineWidth = 1;
  ctx.strokeRect(tqX, tqY, tqW, tqH);

  // Table title banner
  ctx.fillStyle = '#221f1c';
  ctx.fillRect(tqX, tqY, tqW, 14);
  ctx.fillStyle = '#fbf8ee';
  ctx.font = 'bold 8px "Arial", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TORQUE SPECIFICATIONS', tqX + tqW / 2, tqY + 10);

  // Table Sub-header
  ctx.fillStyle = '#eee7d4';
  ctx.fillRect(tqX, tqY + 14, tqW, 11);
  ctx.strokeRect(tqX, tqY + 14, tqW, 11);

  ctx.fillStyle = '#221f1c';
  ctx.font = 'bold 7px "Courier New", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('FASTENER / ASSEMBLY LOCATION', tqX + 8, tqY + 22);
  ctx.textAlign = 'right';
  ctx.fillText('TIGHTENING TORQUE', tqX + tqW - 8, tqY + 22);

  // Column vertical separator
  const splitColX = tqX + 160;
  ctx.beginPath();
  ctx.moveTo(splitColX, tqY + 14);
  ctx.lineTo(splitColX, tqY + tqH);
  ctx.strokeStyle = '#b0a690';
  ctx.stroke();

  const torques = [
    { item: 'Cylinder Head Stud Nuts', val: '65 – 70 ft-lbs' },
    { item: 'Connecting Rod Cap Nuts', val: '45 – 50 ft-lbs' },
    { item: 'Main Bearing Cap Screws', val: '75 – 80 ft-lbs' },
    { item: 'Intake Manifold Screws', val: '23 – 28 ft-lbs' },
    { item: 'Flywheel to Crankshaft', val: '75 – 80 ft-lbs' },
    { item: 'Oil Pan Retaining Bolts', val: '12 – 15 ft-lbs' }
  ];

  let rY = tqY + 34;
  ctx.font = '7.5px "Courier New", monospace';
  torques.forEach((t, i) => {
    // Alternating faint shading
    if (i % 2 === 1) {
      ctx.fillStyle = 'rgba(230, 222, 204, 0.45)';
      ctx.fillRect(tqX + 1, rY - 8, tqW - 2, 11);
    }
    ctx.fillStyle = '#1c1916';
    ctx.textAlign = 'left';
    ctx.fillText(t.item, tqX + 8, rY);
    ctx.textAlign = 'right';
    ctx.font = 'bold 7.5px "Courier New", monospace';
    ctx.fillText(t.val, tqX + tqW - 8, rY);
    ctx.font = '7.5px "Courier New", monospace';

    ctx.beginPath();
    ctx.strokeStyle = '#ded5be';
    ctx.moveTo(tqX + 4, rY + 3);
    ctx.lineTo(tqX + tqW - 4, rY + 3);
    ctx.stroke();

    rY += 11.5;
  });

  // --- Lower Right: Engineering Notes / Firing Order Stamp Box ---
  const ntX = 296;
  const ntY = 376;
  const ntW = 196;
  const ntH = 104;

  ctx.fillStyle = 'rgba(255, 253, 245, 0.75)';
  ctx.fillRect(ntX, ntY, ntW, ntH);
  ctx.strokeStyle = '#221f1c';
  ctx.lineWidth = 1;
  ctx.strokeRect(ntX, ntY, ntW, ntH);

  // Box header
  ctx.fillStyle = '#221f1c';
  ctx.fillRect(ntX, ntY, ntW, 14);
  ctx.fillStyle = '#fbf8ee';
  ctx.font = 'bold 8px "Arial", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ENGINEERING NOTES & DATA', ntX + ntW / 2, ntY + 10);

  ctx.fillStyle = '#1d1b18';
  ctx.textAlign = 'left';
  ctx.font = '7px "Courier New", monospace';
  ctx.fillText('DISPLACEMENT: 239 CID (3.9 Liters)', ntX + 8, ntY + 27);
  ctx.fillText('BORE & STROKE: 3.1875" x 3.750"', ntX + 8, ntY + 37);
  ctx.fillText('COMPRESSION RATIO: 6.8 : 1', ntX + 8, ntY + 47);
  ctx.fillText('OIL CAPACITY: 5 U.S. QTS (W/ FILTER)', ntX + 8, ntY + 57);

  // Firing order schematic box
  ctx.strokeStyle = '#4a443a';
  ctx.strokeRect(ntX + 8, ntY + 63, ntW - 16, 23);
  ctx.fillStyle = '#1c1a17';
  ctx.font = 'bold 7px "Arial", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('FIRING ORDER: 1 - 5 - 4 - 8 - 6 - 3 - 7 - 2', ntX + ntW / 2, ntY + 74);
  ctx.font = '6.5px "Courier New", monospace';
  ctx.fillText('CYLINDERS: R.H. 1-2-3-4 / L.H. 5-6-7-8', ntX + ntW / 2, ntY + 83);

  // Inspector stamp simulation
  ctx.save();
  ctx.translate(ntX + 148, ntY + 36);
  ctx.rotate(-0.18);
  ctx.strokeStyle = 'rgba(175, 45, 35, 0.75)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(-24, -8, 48, 16);
  ctx.fillStyle = 'rgba(175, 45, 35, 0.75)';
  ctx.font = 'bold 6.5px "Arial", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('APPROVED', 0, -1);
  ctx.font = '5.5px monospace';
  ctx.fillText('DEARBORN QA', 0, 6);
  ctx.restore();

  // --- Footer ---
  ctx.fillStyle = '#1f1c19';
  ctx.font = 'bold 7px "Courier New", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('PAGE 48', 22, 494);

  // Exact requested text in bottom right corner
  ctx.textAlign = 'right';
  ctx.font = '6.5px "Courier New", monospace';
  ctx.fillText('Manual P/N 49-F-ENG-01, Copyright 1948, Dearborn Motor Company', 490, 494);

  // Subtle grease smudge on page for vintage authenticity
  ctx.save();
  const smudge = ctx.createRadialGradient(420, 220, 2, 420, 220, 28);
  smudge.addColorStop(0, 'rgba(80, 60, 30, 0.09)');
  smudge.addColorStop(0.6, 'rgba(80, 60, 30, 0.04)');
  smudge.addColorStop(1, 'rgba(80, 60, 30, 0)');
  ctx.fillStyle = smudge;
  ctx.beginPath();
  ctx.arc(420, 220, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}