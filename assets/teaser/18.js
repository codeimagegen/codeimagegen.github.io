async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#b8d5df";

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  const W = 512, H = 512;
  const TAU = Math.PI * 2;

  function rect(x, y, w, h, fill, stroke, sw = 1) {
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = sw;
      ctx.stroke();
    }
  }

  function line(x1, y1, x2, y2, color, width = 1) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function poly(points, fill, stroke, sw = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = sw;
      ctx.stroke();
    }
  }

  function ellipse(x, y, rx, ry, fill, stroke, sw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = sw;
      ctx.stroke();
    }
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, "#78b8d5");
  sky.addColorStop(0.48, "#b9dce5");
  sky.addColorStop(1, "#e6dfd0");
  rect(0, 0, W, 310, sky);

  // Soft clouds
  ctx.globalAlpha = 0.34;
  ellipse(72, 70, 66, 14, "#f7fbf7");
  ellipse(125, 67, 47, 18, "#f7fbf7");
  ellipse(180, 73, 70, 12, "#f7fbf7");
  ellipse(370, 104, 82, 15, "#f7fbf7");
  ellipse(425, 99, 52, 18, "#f7fbf7");
  ellipse(462, 108, 42, 11, "#f7fbf7");
  ctx.globalAlpha = 1;

  // Distant shore
  rect(0, 253, 512, 20, "#78949a");
  for (let x = 0; x < 512; x += 13) {
    const h = 5 + ((x * 7) % 11);
    rect(x, 247 - h, 8, h, "#647f83");
  }
  line(0, 271, 512, 271, "#526f75", 1);

  // Main apartment complex shadow/body
  ctx.shadowColor = "rgba(24,47,55,.28)";
  ctx.shadowBlur = 15;
  ctx.shadowOffsetY = 8;
  rect(22, 91, 468, 210, "#e8e5dc");
  ctx.shadowColor = "transparent";

  // Left tower
  rect(22, 61, 121, 240, "#d8d8d0");
  rect(22, 61, 121, 10, "#f3f0e8");
  rect(27, 71, 111, 229, "#c4c9c4");

  // Central glass facade
  const glassBase = ctx.createLinearGradient(0, 92, 0, 270);
  glassBase.addColorStop(0, "#527f93");
  glassBase.addColorStop(0.45, "#8db8c3");
  glassBase.addColorStop(1, "#315e72");
  rect(147, 91, 292, 181, glassBase);

  // Building right slab
  rect(439, 77, 51, 195, "#c8c9c2");
  rect(439, 77, 51, 9, "#f1eee5");

  // Vertical architectural ribs
  for (let x = 157; x <= 430; x += 34) {
    rect(x, 91, 5, 181, "rgba(236,239,232,.58)");
    rect(x + 5, 91, 2, 181, "rgba(30,68,80,.22)");
  }

  // Floors
  for (let y = 119; y <= 266; y += 37) {
    line(148, y, 438, y, "rgba(240,242,235,.8)", 3);
    line(148, y + 3, 438, y + 3, "rgba(25,58,69,.35)", 1);
  }

  // Windows and balconies
  for (let row = 0; row < 4; row++) {
    const y = 101 + row * 37;
    for (let col = 0; col < 8; col++) {
      const x = 162 + col * 34;
      const glass = ctx.createLinearGradient(x, y, x, y + 29);
      glass.addColorStop(0, row === 0 ? "#b8d9de" : "#7ca9b8");
      glass.addColorStop(1, "#386b7d");
      rect(x, y, 25, 28, glass, "rgba(235,244,240,.35)", 0.7);
      line(x + 12.5, y, x + 12.5, y + 28, "rgba(220,235,232,.35)", 0.7);
      if ((row + col) % 2 === 0) {
        rect(x + 2, y + 3, 9, 6, "rgba(247,222,155,.28)");
      }
      // balcony
      rect(x - 3, y + 28, 31, 3, "#edf0e9");
      line(x - 1, y + 28, x - 1, y + 20, "#d8dfdc", 1);
      line(x + 27, y + 28, x + 27, y + 20, "#d8dfdc", 1);
      for (let r = 0; r < 3; r++) {
        line(x + r * 10, y + 22, x + r * 10, y + 28, "rgba(230,235,229,.8)", 0.7);
      }
    }
  }

  // Left tower windows
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 3; col++) {
      const x = 34 + col * 34;
      const y = 82 + row * 35;
      rect(x, y, 24, 23, row % 2 ? "#789fac" : "#a4c4ca", "#edf1ec", 1);
      line(x + 12, y, x + 12, y + 23, "rgba(240,245,241,.45)", 0.7);
      if ((row + col) % 3 === 0) rect(x + 3, y + 3, 7, 5, "rgba(255,220,143,.35)");
    }
  }

  // Right windows
  for (let row = 0; row < 5; row++) {
    rect(447, 91 + row * 32, 32, 23, row % 2 ? "#7898a5" : "#9cb9bd", "#eef0e9", 1);
    line(463, 91 + row * 32, 463, 114 + row * 32, "rgba(240,245,241,.45)", 0.7);
  }

  // Rooftop details
  rect(39, 48, 65, 13, "#aeb6b2");
  rect(48, 41, 29, 7, "#d8ddd7");
  line(80, 41, 80, 61, "#718387", 2);
  rect(213, 76, 91, 15, "#b6bcb5");
  rect(231, 67, 37, 9, "#d7d9d0");
  rect(349, 61, 57, 30, "#c6c9c2");
  rect(360, 53, 17, 8, "#eef0e8");
  line(405, 58, 405, 91, "#718387", 2);

  // Entrance / podium
  rect(108, 258, 306, 43, "#f1eee5");
  rect(108, 258, 306, 5, "#c7c8bf");
  rect(244, 268, 72, 33, "#315968");
  rect(252, 272, 27, 29, "#7ea8b2");
  rect(282, 272, 27, 29, "#729da9");
  line(281, 268, 281, 301, "#e9ece5", 2);
  rect(180, 273, 37, 8, "#d2c5a9");
  rect(351, 273, 37, 8, "#d2c5a9");

  // Quay
  const quay = ctx.createLinearGradient(0, 299, 0, 350);
  quay.addColorStop(0, "#ddd8c8");
  quay.addColorStop(1, "#a99f8d");
  rect(0, 299, 512, 48, quay);
  line(0, 300, 512, 300, "#f3eee0", 3);
  line(0, 344, 512, 344, "#766f65", 2);
  for (let x = 0; x < 512; x += 42) {
    line(x, 304, x + 10, 344, "rgba(115,108,96,.25)", 1);
  }

  // Bollards
  for (const x of [24, 137, 270, 400, 488]) {
    ellipse(x, 310, 5, 3, "#5f625d");
    rect(x - 4, 309, 8, 15, "#77766e");
    ellipse(x, 324, 5, 2, "#4d514d");
  }

  // Water
  const water = ctx.createLinearGradient(0, 346, 0, 512);
  water.addColorStop(0, "#5d9eaf");
  water.addColorStop(0.45, "#377f99");
  water.addColorStop(1, "#195e7d");
  rect(0, 346, 512, 166, water);

  // Water reflections
  ctx.globalAlpha = 0.22;
  for (let y = 354; y < 512; y += 8) {
    const offset = ((y * 17) % 35) - 17;
    line(offset, y, 90 + offset, y, "#d9e8df", 1);
    line(260 + offset, y + 2, 350 + offset, y + 2, "#d9e8df", 1);
    line(430 - offset, y, 512, y, "#d9e8df", 1);
  }
  ctx.globalAlpha = 1;

  for (let y = 358; y < 512; y += 14) {
    for (let x = (y % 29); x < 512; x += 58) {
      line(x, y, x + 22 + ((x + y) % 13), y, "rgba(184,224,225,.28)", 1);
    }
  }

  // Building reflections
  ctx.globalAlpha = 0.12;
  for (let x = 30; x < 480; x += 26) {
    const h = 40 + ((x * 13) % 55);
    rect(x, 349, 12, h, x % 52 ? "#dce8dd" : "#5b98aa");
  }
  ctx.globalAlpha = 1;

  function drawYacht(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    // Reflection
    ctx.globalAlpha = 0.16;
    poly([[7, 31], [78, 31], [64, 43], [17, 43]], "#eaf5ef");
    ctx.globalAlpha = 1;

    // Hull
    poly([[0, 12], [76, 12], [67, 29], [51, 34], [16, 33], [5, 25]], "#f5f4ed", "#d2d8d3", 1);
    poly([[0, 12], [76, 12], [68, 19], [8, 19]], "#ffffff", "#c8d0cc", 0.8);
    line(9, 27, 61, 27, "#8aa5a9", 1);
    line(18, 31, 55, 31, "#c4ccca", 1);

    // Cabin
    poly([[17, 10], [25, -4], [49, -4], [62, 10]], "#f7f7f1", "#c7cfcb", 1);
    poly([[27, -1], [48, -1], [53, 8], [23, 8]], "#578495", "#eef2ed", 0.8);
    line(35, -1, 35, 8, "#e7eeee", 1);
    line(44, -1, 44, 8, "#e7eeee", 1);
    rect(29, -8, 17, 4, "#f4f4ec");
    line(37, -8, 37, -13, "#d8dddd", 1);
    line(37, -13, 45, -13, "#d8dddd", 1);

    // Bow details
    line(70, 12, 76, 8, "#c4cfca", 1);
    ellipse(10, 15, 2, 1.5, "#537d8c");
    ellipse(64, 15, 2, 1.5, "#537d8c");
    ctx.restore();
  }

  // Yacht mooring lines
  for (const p of [[45, 365, 25, 323], [165, 370, 137, 323], [286, 373, 270, 323], [421, 366, 400, 323]]) {
    ctx.beginPath();
    ctx.moveTo(p[0], p[1]);
    ctx.quadraticCurveTo((p[0] + p[2]) / 2, p[1] - 10, p[2], p[3]);
    ctx.strokeStyle = "rgba(42,66,70,.65)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Yachts, rear to front
  drawYacht(373, 365, 0.78);
  drawYacht(244, 374, 0.82);
  drawYacht(112, 370, 0.86);
  drawYacht(275, 397, 1.05);
  drawYacht(39, 414, 1.18);

  // Foreground ripples around hulls
  ctx.globalAlpha = 0.4;
  line(17, 449, 111, 449, "#b9dfe0", 1);
  line(231, 452, 344, 452, "#b9dfe0", 1);
  line(218, 459, 356, 459, "#7eb8c4", 1);
  line(65, 468, 170, 468, "#8ec3cd", 1);
  ctx.globalAlpha = 1;

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 240, 180, 256, 250, 390);
  vignette.addColorStop(0.7, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(16,43,54,.18)");
  rect(0, 0, W, H, vignette);

  await new Promise(resolve => requestAnimationFrame(resolve));
}