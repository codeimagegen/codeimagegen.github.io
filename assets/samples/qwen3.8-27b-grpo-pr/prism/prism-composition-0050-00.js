async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rand = (() => {
    let s = 918273;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function ellipse(x, y, rx, ry, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#7e9db5");
  sky.addColorStop(0.45, "#b8c9d3");
  sky.addColorStop(1, "#e3e5df");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 340);

  // Soft clouds
  function cloud(x, y, scale, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.filter = "blur(5px)";
    ellipse(x, y, 38 * scale, 10 * scale, "#f4f4ef");
    ellipse(x + 25 * scale, y - 7 * scale, 28 * scale, 14 * scale, "#f7f7f3");
    ellipse(x + 52 * scale, y, 35 * scale, 11 * scale, "#eef0ed");
    ellipse(x + 78 * scale, y - 3 * scale, 22 * scale, 9 * scale, "#f5f5f1");
    ctx.restore();
  }
  cloud(45, 72, 1.0, 0.48);
  cloud(270, 55, 0.8, 0.42);
  cloud(385, 118, 1.15, 0.38);
  cloud(145, 145, 0.65, 0.28);

  // Distant tree line
  ctx.fillStyle = "#667b72";
  ctx.globalAlpha = 0.55;
  for (let i = 0; i < 45; i++) {
    const x = i * 13 - 10;
    const h = 18 + rand() * 35;
    ctx.beginPath();
    ctx.moveTo(x, 285);
    ctx.lineTo(x + 7, 285 - h);
    ctx.lineTo(x + 14, 285);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Snow ground
  const ground = ctx.createLinearGradient(0, 265, 0, 420);
  ground.addColorStop(0, "#e8e8e1");
  ground.addColorStop(1, "#c9d0cc");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 270, W, 160);

  // Snow mounds
  ellipse(80, 315, 105, 25, "#f4f4ef");
  ellipse(260, 320, 145, 30, "#f1f2ed");
  ellipse(445, 310, 90, 24, "#f5f5f0");

  // Frozen waterway foreground
  path([[0, 365], [90, 348], [190, 355], [285, 342], [390, 350], [512, 332], [512, 512], [0, 512]], "#9db8c2");
  const ice = ctx.createLinearGradient(0, 350, 0, 512);
  ice.addColorStop(0, "#dce4e2");
  ice.addColorStop(0.45, "#a9c3ca");
  ice.addColorStop(1, "#789ba9");
  path([[0, 378], [105, 365], [210, 372], [320, 354], [420, 365], [512, 350], [512, 512], [0, 512]], ice);

  // Ice cracks and reflections
  ctx.strokeStyle = "rgba(72,112,128,0.45)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 22; i++) {
    let x = rand() * 512, y = 385 + rand() * 125;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - 0.5) * 35, y + 8 + rand() * 18);
    ctx.lineTo(x + (rand() - 0.5) * 55, y + 22 + rand() * 30);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(255,255,255,0.65)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 12; i++) {
    let x = rand() * 512, y = 390 + rand() * 105;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 25 + rand() * 55, y - 3);
    ctx.stroke();
  }

  // Farmhouse shadow
  ellipse(267, 337, 125, 18, "rgba(65,75,72,0.25)");

  // House main brick body
  path([[166, 222], [326, 222], [354, 244], [354, 326], [166, 326]], "#704b3e", "#49372f", 1.5);
  // Brick courses
  ctx.save();
  ctx.beginPath();
  ctx.rect(167, 223, 187, 103);
  ctx.clip();
  ctx.strokeStyle = "rgba(210,174,145,0.35)";
  ctx.lineWidth = 0.7;
  for (let y = 230; y < 326; y += 9) {
    ctx.beginPath(); ctx.moveTo(165, y); ctx.lineTo(355, y); ctx.stroke();
    for (let x = 170 + ((Math.floor(y / 9) % 2) * 10); x < 355; x += 20) {
      ctx.beginPath(); ctx.moveTo(x, y - 9); ctx.lineTo(x, y); ctx.stroke();
    }
  }
  ctx.restore();

  // Side wing
  path([[326, 244], [393, 260], [393, 326], [354, 326]], "#604238", "#49372f", 1.5);
  ctx.strokeStyle = "rgba(205,168,140,0.3)";
  for (let y = 265; y < 326; y += 9) {
    ctx.beginPath(); ctx.moveTo(327, y); ctx.lineTo(393, y); ctx.stroke();
  }

  // Roof
  path([[145, 226], [207, 174], [326, 174], [365, 226], [354, 232], [322, 190], [210, 190], [166, 234]], "#3d4140", "#2e3332", 2);
  // Roof side
  path([[326, 174], [393, 207], [402, 264], [393, 260], [354, 226]], "#383d3c", "#292e2d", 2);

  // Snow on roof
  path([[143, 222], [204, 166], [329, 166], [369, 221], [359, 224], [324, 178], [208, 178], [151, 228]], "#f4f4ef");
  path([[326, 166], [397, 201], [405, 214], [393, 210], [334, 181]], "#f3f3ee");
  ctx.strokeStyle = "rgba(170,185,188,0.6)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(151, 225); ctx.quadraticCurveTo(205, 174, 324, 174); ctx.stroke();

  // Chimneys
  path([[224, 174], [224, 126], [244, 126], [244, 176]], "#67473c", "#43322c", 1.5);
  path([[220, 126], [248, 126], [246, 119], [222, 119]], "#4a3933");
  path([[222, 120], [247, 120], [245, 116], [224, 116]], "#f2f2ed");
  path([[344, 181], [344, 143], [361, 148], [361, 193]], "#65463b", "#43322c", 1.5);
  path([[341, 143], [364, 149], [362, 155], [340, 149]], "#493630");
  path([[341, 143], [363, 148], [360, 145], [343, 140]], "#f3f3ee");

  // Door
  ctx.fillStyle = "#3d4a45";
  ctx.fillRect(274, 267, 29, 59);
  ctx.strokeStyle = "#262d2b"; ctx.lineWidth = 2; ctx.strokeRect(274, 267, 29, 59);
  ctx.fillStyle = "#b89a62"; ctx.beginPath(); ctx.arc(297, 298, 2, 0, Math.PI * 2); ctx.fill();

  // Windows
  function windowPane(x, y, w, h) {
    ctx.fillStyle = "#263d47";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#e3e0d4"; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h);
    ctx.strokeStyle = "#c7c8bd"; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h);
    ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(255,235,174,0.35)";
    ctx.fillRect(x + 3, y + 3, w / 2 - 4, h / 2 - 4);
  }
  windowPane(188, 252, 31, 28);
  windowPane(315, 252, 25, 25);
  windowPane(365, 276, 18, 22);

  // Snow ledges under windows
  ctx.fillStyle = "#f3f3ee";
  ctx.fillRect(184, 279, 39, 4);
  ctx.fillRect(311, 276, 33, 4);

  // Fence
  ctx.strokeStyle = "#6b5542";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 326); ctx.lineTo(158, 316);
  ctx.moveTo(0, 345); ctx.lineTo(158, 335);
  ctx.stroke();
  for (let x = 8; x < 160; x += 27) {
    const y = 323 - x * 0.06;
    ctx.fillStyle = "#6a513e";
    ctx.fillRect(x, y - 14, 5, 31);
    ctx.fillStyle = "#e8e8e2";
    ctx.fillRect(x - 1, y - 16, 7, 4);
  }
  ctx.strokeStyle = "#6b5542"; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(394, 326); ctx.lineTo(512, 315);
  ctx.moveTo(394, 344); ctx.lineTo(512, 335);
  ctx.stroke();
  for (let x = 400; x < 520; x += 28) {
    ctx.fillStyle = "#654d3b"; ctx.fillRect(x, 313, 5, 31);
    ctx.fillStyle = "#ecece6"; ctx.fillRect(x - 1, 311, 7, 4);
  }

  // Bare trees
  function tree(x, base, scale) {
    ctx.save();
    ctx.translate(x, base);
    ctx.scale(scale, scale);
    ctx.strokeStyle = "#4a4038";
    ctx.lineCap = "round";
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(3, -75); ctx.lineTo(-4, -130); ctx.stroke();
    ctx.lineWidth = 2.5;
    const branches = [
      [2,-55,-35,-88], [1,-68,32,-101], [-2,-85,-30,-119],
      [0,-100,25,-132], [-4,-116,-20,-148], [2,-42,-20,-62],
      [0,-78,-5,-112], [28,-101,48,-119], [-30,-88,-48,-105]
    ];
    branches.forEach(b => {
      ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[2], b[3]); ctx.stroke();
    });
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 14; i++) {
      let bx = (rand() - 0.5) * 55, by = -50 - rand() * 90;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + (rand() - 0.5) * 25, by - 12 - rand() * 18); ctx.stroke();
    }
    ctx.restore();
  }
  tree(55, 342, 1.05);
  tree(112, 330, 0.72);
  tree(438, 337, 1.1);
  tree(480, 330, 0.75);
  tree(390, 326, 0.55);

  // Foreground snow banks
  path([[0, 370], [65, 360], [130, 372], [190, 365], [250, 378], [315, 365], [390, 375], [455, 358], [512, 365], [512, 393], [0, 400]], "rgba(244,245,240,0.72)");

  // Falling snow
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  for (let i = 0; i < 110; i++) {
    const x = rand() * W, y = rand() * 390;
    const r = 0.4 + rand() * 1.2;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 250, 390);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(25,38,42,0.22)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}