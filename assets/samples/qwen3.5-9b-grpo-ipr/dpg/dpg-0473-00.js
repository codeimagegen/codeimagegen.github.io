async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#80aeb6";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const W = 512, H = 512;

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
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
  const sky = ctx.createLinearGradient(0, 0, 0, 255);
  sky.addColorStop(0, "#75b6d2");
  sky.addColorStop(0.58, "#b5d8df");
  sky.addColorStop(1, "#d9e5dc");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 260);

  // Fine high clouds
  ctx.globalAlpha = 0.22;
  ellipse(92, 83, 55, 10, "#ffffff");
  ellipse(142, 82, 34, 8, "#ffffff");
  ellipse(370, 108, 68, 11, "#ffffff");
  ellipse(413, 105, 35, 8, "#ffffff");
  ctx.globalAlpha = 1;

  // Distant shoreline
  path([
    [0, 211], [42, 207], [82, 210], [123, 200], [169, 207],
    [212, 198], [256, 204], [304, 196], [354, 207], [403, 201],
    [449, 209], [512, 198], [512, 275], [0, 275]
  ], "#3d7660");

  // Far trees
  for (let i = -10; i < 530; i += 18) {
    const h = 18 + ((i * 17) % 27);
    ctx.fillStyle = i % 3 ? "#477d5e" : "#5b8d65";
    ctx.fillRect(i, 224 - h * .45, 12, h);
    ellipse(i + 6, 219 - h * .45, 18, 15, ctx.fillStyle);
  }

  // Water
  const water = ctx.createLinearGradient(0, 220, 0, 512);
  water.addColorStop(0, "#468c9c");
  water.addColorStop(0.38, "#277f9b");
  water.addColorStop(1, "#145f83");
  ctx.fillStyle = water;
  ctx.fillRect(0, 224, W, 288);

  // Reflected sky and distant light
  ctx.globalAlpha = 0.16;
  for (let y = 230; y < 510; y += 10) {
    const x = (y * 19) % 540 - 20;
    ctx.strokeStyle = y < 330 ? "#b8d9d5" : "#76b9c3";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 22 + ((y / 10) % 40), y + Math.sin(y) * 1.5);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Reflections under boats
  ellipse(102, 356, 95, 18, "rgba(4,39,56,.28)");
  ellipse(270, 363, 122, 22, "rgba(4,39,56,.3)");
  ellipse(426, 360, 90, 17, "rgba(4,39,56,.28)");

  // Shore vegetation foreground
  path([[0, 253], [0, 221], [17, 214], [35, 220], [48, 197], [68, 206],
        [86, 185], [107, 200], [123, 212], [143, 207], [160, 246]], "#235a49");
  path([[348, 248], [366, 213], [381, 214], [395, 185], [411, 199],
        [429, 179], [447, 196], [463, 211], [481, 190], [512, 202],
        [512, 275]], "#205b48");

  // Grass blades
  ctx.strokeStyle = "#477d56";
  ctx.lineWidth = 2;
  for (let i = 0; i < 85; i++) {
    const x = (i * 31) % 520;
    const y = 238 + ((i * 19) % 30);
    ctx.beginPath();
    ctx.moveTo(x, y + 13);
    ctx.lineTo(x + Math.sin(i) * 5, y - 7);
    ctx.stroke();
  }

  function boat(x, y, scale, flip = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale * flip, scale);

    // shadow beneath hull
    ellipse(0, 58, 103, 15, "rgba(3,24,31,.35)");

    // hull outer dark wood
    path([
      [-96, 0], [-83, 25], [-65, 43], [-35, 57], [29, 61],
      [68, 51], [91, 28], [99, 2], [78, -8], [-76, -11]
    ], "#180f10", "#090b0c", 2);

    // bright upper rim
    path([
      [-93, -3], [-78, -14], [-45, -18], [40, -17], [83, -7],
      [94, 0], [76, 6], [29, 9], [-45, 9], [-76, 5]
    ], "#3c2019", "#100d0e", 2);

    // inner wooden cavity
    path([
      [-77, -3], [-52, -9], [47, -9], [75, -2], [60, 6],
      [-50, 8], [-71, 3]
    ], "#542c1d", "#85513a", 1);

    // hull planks
    ctx.globalAlpha = 0.75;
    ctx.strokeStyle = "#70432c";
    ctx.lineWidth = 1.2;
    for (let i = -70; i < 70; i += 22) {
      ctx.beginPath();
      ctx.moveTo(i, -8);
      ctx.lineTo(i + 7, 47);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // carved bow highlight
    ctx.strokeStyle = "#a77850";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-82, 0);
    ctx.quadraticCurveTo(-35, -8, 26, -5);
    ctx.stroke();

    // oars tucked inside
    function oar(a, b) {
      ctx.save();
      ctx.translate(a, b);
      ctx.rotate(-0.12);
      ctx.strokeStyle = "#2a1712";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(67, 12);
      ctx.stroke();
      ctx.strokeStyle = "#a3784d";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(4, 0);
      ctx.lineTo(65, 12);
      ctx.stroke();
      ctx.restore();
    }
    oar(-18, 3);
    oar(25, 8);

    // seat
    ellipse(0, -8, 20, 5, "#8a5a3b", 0.8);
    ctx.restore();
  }

  // rear boat first
  boat(105, 290, 0.78, 1);
  // middle boat
  boat(267, 311, 0.91, -1);
  // foreground boat
  boat(404, 304, 0.76, 1);

  // Foreground ripples
  ctx.globalAlpha = 0.3;
  for (let i = 0; i < 30; i++) {
    const y = 390 + (i * 13) % 110;
    const x = (i * 71) % 510;
    ctx.strokeStyle = i % 2 ? "#7eb7c0" : "#347d98";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 18, y - 2, x + 45, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // subtle water glints
  ctx.fillStyle = "rgba(211,238,225,.35)";
  for (let i = 0; i < 26; i++) {
    const x = (i * 47 + 12) % 512;
    const y = 245 + (i * 31) % 245;
    ctx.fillRect(x, y, 2 + (i % 4), 0.7);
  }
}