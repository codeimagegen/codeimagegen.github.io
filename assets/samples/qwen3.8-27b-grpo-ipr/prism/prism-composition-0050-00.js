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
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function line(x1, y1, x2, y2, color, width = 1) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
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
  sky.addColorStop(0, "#a8c4d4");
  sky.addColorStop(0.45, "#c9d9df");
  sky.addColorStop(1, "#e8eeee");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft cloud banks
  function cloud(x, y, scale, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.filter = "blur(5px)";
    ellipse(x, y, 42 * scale, 11 * scale, "#f4f7f7");
    ellipse(x + 28 * scale, y - 7 * scale, 30 * scale, 15 * scale, "#f7f9f9");
    ellipse(x + 58 * scale, y - 2 * scale, 38 * scale, 13 * scale, "#f1f5f5");
    ellipse(x + 88 * scale, y + 3 * scale, 32 * scale, 9 * scale, "#eef3f4");
    ctx.restore();
  }
  cloud(35, 72, 1.15, 0.55);
  cloud(245, 48, 0.85, 0.42);
  cloud(370, 105, 1.25, 0.48);
  cloud(145, 135, 0.7, 0.3);
  cloud(420, 30, 0.65, 0.35);

  // Distant tree line
  ctx.fillStyle = "#718087";
  ctx.globalAlpha = 0.45;
  for (let i = 0; i < 45; i++) {
    const x = i * 12 - 10;
    const h = 18 + rand() * 35;
    ctx.beginPath();
    ctx.moveTo(x, 278);
    ctx.lineTo(x + 6, 278 - h);
    ctx.lineTo(x + 12, 278);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Snow field behind house
  const field = ctx.createLinearGradient(0, 260, 0, 410);
  field.addColorStop(0, "#dfe7e8");
  field.addColorStop(1, "#f5f7f6");
  ctx.fillStyle = field;
  ctx.fillRect(0, 265, W, 150);

  // Distant snow drifts
  ctx.fillStyle = "#c7d4d7";
  ctx.globalAlpha = 0.5;
  ctx.beginPath();
  ctx.moveTo(0, 302);
  ctx.quadraticCurveTo(70, 280, 145, 302);
  ctx.quadraticCurveTo(235, 320, 310, 294);
  ctx.quadraticCurveTo(410, 270, 512, 300);
  ctx.lineTo(512, 330);
  ctx.lineTo(0, 330);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Tree function
  function tree(x, base, height, width, darkness) {
    const top = base - height;
    ctx.save();
    ctx.strokeStyle = darkness;
    ctx.lineCap = "round";

    // trunk
    ctx.lineWidth = Math.max(2, height / 28);
    line(x, base, x + (rand() - 0.5) * 5, top + height * 0.28, darkness, Math.max(2, height / 25));

    // main branches
    const branches = [
      [0.72, -0.42], [0.65, 0.42], [0.55, -0.5], [0.48, 0.46],
      [0.38, -0.38], [0.32, 0.35], [0.24, -0.28], [0.18, 0.22]
    ];
    branches.forEach((b, i) => {
      const sy = base - height * (1 - b[0]);
      const ex = x + width * b[1] * (0.7 + rand() * 0.5);
      const ey = sy - height * (0.08 + rand() * 0.12);
      line(x + (rand() - 0.5) * 3, sy, ex, ey, darkness, Math.max(1, height / 45));
      // twigs
      if (i < 6) {
        line(ex, ey, ex + (rand() - 0.5) * width * 0.25, ey - height * 0.08, darkness, Math.max(0.7, height / 70));
        line(ex, ey + 3, ex + (rand() - 0.5) * width * 0.2, ey + height * 0.04, darkness, Math.max(0.7, height / 70));
      }
    });
    ctx.restore();
  }

  // Background trees
  tree(28, 310, 115, 55, "#59666a");
  tree(72, 305, 88, 42, "#687579");
  tree(455, 307, 125, 62, "#536166");
  tree(490, 310, 95, 48, "#657277");
  tree(415, 305, 75, 38, "#738085");

  // Farmhouse shadow
  ellipse(258, 347, 137, 18, "#9aa8ab", 0.35);

  // House main brick body
  path([[157, 238], [337, 238], [337, 344], [157, 344]], "#8b5140", "#5e3d35", 1.5);

  // Side wing
  path([[337, 263], [397, 278], [397, 344], [337, 344]], "#754638", "#56372f", 1.5);

  // Brick courses
  ctx.save();
  ctx.beginPath();
  ctx.rect(158, 239, 178, 104);
  ctx.clip();
  for (let y = 246; y < 342; y += 9) {
    line(158, y, 336, y, "rgba(55,35,31,.38)", 0.7);
    const offset = ((y / 9) % 2) * 11;
    for (let x = 158 - offset; x < 340; x += 22) {
      line(x, y - 8, x, y, "rgba(55,35,31,.28)", 0.7);
    }
  }
  // brick highlights
  for (let i = 0; i < 90; i++) {
    const x = 160 + rand() * 174, y = 242 + rand() * 98;
    ctx.fillStyle = rand() > 0.5 ? "rgba(205,137,108,.18)" : "rgba(45,28,25,.15)";
    ctx.fillRect(x, y, 5 + rand() * 8, 1.5);
  }
  ctx.restore();

  // Side wing bricks
  ctx.save();
  ctx.beginPath();
  ctx.rect(338, 264, 58, 79);
  ctx.clip();
  for (let y = 272; y < 343; y += 9) {
    line(338, y, 397, y, "rgba(45,28,25,.35)", 0.7);
    for (let x = 338 + ((y / 9) % 2) * 10; x < 400; x += 20) line(x, y - 8, x, y, "rgba(45,28,25,.25)", 0.7);
  }
  ctx.restore();

  // Main roof
  path([[143, 241], [218, 181], [302, 181], [350, 241]], "#3d474a", "#2e3739", 2);
  path([[151, 237], [219, 188], [298, 188], [341, 237]], "#596265");

  // Roof snow
  path([[137, 237], [216, 174], [304, 174], [356, 237], [347, 240], [300, 184], [220, 184], [148, 241]], "#f3f6f5");
  path([[148, 241], [220, 184], [299, 184], [347, 240], [341, 242], [298, 190], [221, 190], [153, 243]], "#dce5e5");

  // Side roof
  path([[302, 181], [350, 241], [405, 273], [397, 280], [337, 253], [294, 190]], "#424c4f", "#2e3739", 1.5);
  path([[307, 181], [351, 235], [408, 268], [403, 273], [347, 244], [299, 187]], "#eef3f2");

  // Chimneys
  ctx.fillStyle = "#6b4036";
  ctx.fillRect(232, 143, 18, 48);
  ctx.fillStyle = "#4e302c";
  ctx.fillRect(230, 140, 22, 6);
  ctx.fillStyle = "#f0f4f3";
  ctx.fillRect(228, 137, 26, 6);
  ctx.fillStyle = "#704339";
  ctx.fillRect(294, 157, 16, 34);
  ctx.fillStyle = "#4e302c";
  ctx.fillRect(292, 154, 20, 5);
  ctx.fillStyle = "#eef3f2";
  ctx.fillRect(290, 151, 24, 5);

  // Chimney brick lines
  for (let y = 151; y < 190; y += 7) line(233, y, 249, y, "rgba(40,25,22,.4)", 0.6);
  for (let y = 163; y < 190; y += 7) line(295, y, 309, y, "rgba(40,25,22,.4)", 0.6);

  // Door
  ctx.fillStyle = "#3e4a4a";
  ctx.fillRect(244, 286, 31, 58);
  ctx.fillStyle = "#2e3839";
  ctx.fillRect(247, 289, 25, 55);
  ctx.fillStyle = "#c5a65e";
  ctx.beginPath();
  ctx.arc(267, 318, 2, 0, Math.PI * 2);
  ctx.fill();

  // Windows
  function windowBox(x, y, w, h) {
    ctx.fillStyle = "#e8ece8";
    ctx.fillRect(x - 3, y - 3, w + 6, h + 6);
    ctx.fillStyle = "#263c45";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "rgba(174,211,220,.55)";
    ctx.fillRect(x + 2, y + 2, w / 2 - 3, h / 2 - 2);
    ctx.fillRect(x + w / 2 + 1, y + 2, w / 2 - 3, h / 2 - 2);
    ctx.fillStyle = "rgba(100,151,164,.35)";
    ctx.fillRect(x + 2, y + h / 2 + 1, w / 2 - 3, h / 2 - 3);
    ctx.fillRect(x + w / 2 + 1, y + h / 2 + 1, w / 2 - 3, h / 2 - 3);
    line(x + w / 2, y, x + w / 2, y + h, "#d8dfdc", 2);
    line(x, y + h / 2, x + w, y + h / 2, "#d8dfdc", 2);
  }
  windowBox(177, 270, 30, 28);
  windowBox(285, 268, 29, 28);
  windowBox(354, 291, 25, 25);

  // Snow ledges under windows
  ctx.fillStyle = "#f4f7f6";
  ctx.fillRect(173, 299, 38, 4);
  ctx.fillRect(281, 297, 37, 4);
  ctx.fillRect(350, 317, 33, 4);

  // Foundation snow
  ctx.fillStyle = "#f2f5f4";
  ctx.fillRect(151, 340, 250, 9);
  ctx.beginPath();
  ctx.moveTo(145, 347);
  ctx.quadraticCurveTo(205, 354, 260, 348);
  ctx.quadraticCurveTo(330, 342, 405, 350);
  ctx.lineTo(405, 359);
  ctx.lineTo(145, 359);
  ctx.fill();

  // Foreground trees framing scene
  tree(18, 390, 175, 85, "#3d484a");
  tree(92, 365, 125, 65, "#4b5759");
  tree(447, 375, 155, 78, "#3e4a4c");
  tree(493, 390, 130, 65, "#4a5557");

  // Frozen waterway
  const water = ctx.createLinearGradient(0, 370, 0, 512);
  water.addColorStop(0, "#b8ccd1");
  water.addColorStop(0.5, "#d4e1e2");
  water.addColorStop(1, "#a9c2ca");
  ctx.fillStyle = water;
  ctx.beginPath();
  ctx.moveTo(0, 375);
  ctx.quadraticCurveTo(90, 365, 170, 382);
  ctx.quadraticCurveTo(270, 400, 350, 378);
  ctx.quadraticCurveTo(430, 360, 512, 382);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.fill();

  // Ice reflections and cracks
  ctx.globalAlpha = 0.45;
  for (let i = 0; i < 35; i++) {
    const y = 390 + rand() * 118;
    const x = rand() * 512;
    line(x, y, x + 20 + rand() * 70, y + (rand() - 0.5) * 4, "#ffffff", 0.8);
  }
  ctx.globalAlpha = 0.35;
  for (let i = 0; i < 12; i++) {
    const x = rand() * 512, y = 400 + rand() * 100;
    line(x, y, x + 8, y + 14, "#7195a0", 0.8);
    line(x + 8, y + 14, x + 22, y + 17, "#7195a0", 0.7);
  }
  ctx.globalAlpha = 1;

  // Snow banks along water
  ctx.fillStyle = "#f4f7f6";
  ctx.beginPath();
  ctx.moveTo(0, 365);
  ctx.quadraticCurveTo(55, 355, 112, 370);
  ctx.quadraticCurveTo(155, 382, 205, 376);
  ctx.quadraticCurveTo(260, 368, 310, 382);
  ctx.quadraticCurveTo(390, 397, 512, 370);
  ctx.lineTo(512, 390);
  ctx.quadraticCurveTo(400, 410, 310, 394);
  ctx.quadraticCurveTo(230, 382, 160, 393);
  ctx.quadraticCurveTo(70, 400, 0, 383);
  ctx.fill();

  // Wooden fence
  function fencePost(x, y, h) {
    ctx.fillStyle = "#5a4437";
    ctx.fillRect(x - 3, y - h, 6, h);
    ctx.fillStyle = "#76594a";
    ctx.fillRect(x - 2, y - h, 2, h);
    ctx.fillStyle = "#e8eeee";
    ctx.beginPath();
    ctx.moveTo(x - 5, y - h);
    ctx.lineTo(x, y - h - 5);
    ctx.lineTo(x + 5, y - h);
    ctx.lineTo(x + 4, y - h + 3);
    ctx.lineTo(x - 4, y - h + 3);
    ctx.fill();
  }

  fencePost(22, 407, 35);
  fencePost(67, 402, 31);
  fencePost(112, 397, 28);
  fencePost(407, 397, 30);
  fencePost(452, 402, 34);
  fencePost(497, 408, 38);

  line(22, 383, 112, 378, "#674c3e", 4);
  line(22, 394, 112, 389, "#674c3e", 4);
  line(407, 383, 497, 389, "#674c3e", 4);
  line(407, 394, 497, 400, "#674c3e", 4);

  // Fence snow
  line(20, 381, 113, 376, "#eef3f2", 2);
  line(405, 381, 499, 387, "#eef3f2", 2);

  // Foreground snow texture
  ctx.globalAlpha = 0.35;
  for (let i = 0; i < 180; i++) {
    const x = rand() * 512, y = 350 + rand() * 162;
    ellipse(x, y, 1 + rand() * 3, 0.4 + rand() * 1.2, "#ffffff");
  }
  ctx.globalAlpha = 1;

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 256, 390);
  vignette.addColorStop(0, "rgba(255,255,255,0)");
  vignette.addColorStop(1, "rgba(35,52,58,.18)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}