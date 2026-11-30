async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";
  stage.style.background = "#d8b477";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const W = 512, H = 512;

  let seed = 48271;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function ellipse(x, y, rx, ry, fill, rot = 0, alpha = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function path(points, fill, stroke, width = 1) {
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
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 360);
  sky.addColorStop(0, "#9bb8bb");
  sky.addColorStop(0.42, "#d8c99f");
  sky.addColorStop(0.78, "#efc981");
  sky.addColorStop(1, "#d89a57");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Fine atmospheric haze
  const haze = ctx.createRadialGradient(260, 235, 15, 260, 235, 270);
  haze.addColorStop(0, "rgba(255,237,179,.62)");
  haze.addColorStop(1, "rgba(255,225,145,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, W, 370);

  // Sun
  const sun = ctx.createRadialGradient(373, 105, 2, 373, 105, 74);
  sun.addColorStop(0, "rgba(255,246,197,.95)");
  sun.addColorStop(.18, "rgba(255,226,142,.72)");
  sun.addColorStop(1, "rgba(255,200,100,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(290, 25, 180, 180);
  ellipse(373, 105, 18, 18, "#fff0b2", 0, .85);

  // Distant mountains
  path([[0, 273], [52, 240], [93, 257], [143, 218], [203, 258], [264, 221], [319, 256], [377, 206], [439, 245], [512, 220], [512, 342], [0, 342]], "#9d9275");
  path([[0, 296], [77, 259], [139, 287], [211, 245], [267, 285], [334, 249], [403, 281], [470, 251], [512, 266], [512, 355], [0, 355]], "#b7a174");
  path([[0, 317], [66, 286], [132, 315], [203, 281], [274, 316], [357, 278], [426, 310], [512, 280], [512, 365], [0, 365]], "#c8a56e");

  // Terraced Greek hills
  ctx.strokeStyle = "rgba(113,91,56,.42)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 328 + i * 17);
    ctx.bezierCurveTo(91, 302 + i * 17, 155, 340 + i * 17, 248, 318 + i * 17);
    ctx.bezierCurveTo(343, 295 + i * 17, 409, 335 + i * 17, 512, 310 + i * 17);
    ctx.stroke();
  }

  // Background olive groves
  for (let i = 0; i < 36; i++) {
    const x = 8 + rand() * 496;
    const y = 320 + rand() * 55;
    ellipse(x, y, 8 + rand() * 7, 3 + rand() * 4, "rgba(72,88,54,.45)", rand() * .3 - .15);
    ctx.fillStyle = "rgba(54,67,45,.3)";
    ctx.fillRect(x - 1, y + 1, 2, 13);
  }

  // Ground
  const earth = ctx.createLinearGradient(0, 360, 0, 512);
  earth.addColorStop(0, "#ad7747");
  earth.addColorStop(.45, "#9a6039");
  earth.addColorStop(1, "#68432e");
  ctx.fillStyle = earth;
  ctx.fillRect(0, 350, W, 162);

  // Furrows
  ctx.strokeStyle = "rgba(64,40,27,.25)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 15; i++) {
    ctx.beginPath();
    ctx.moveTo(-30, 404 + i * 11);
    ctx.bezierCurveTo(95, 375 + i * 10, 190, 426 + i * 9, 302, 398 + i * 10);
    ctx.bezierCurveTo(397, 376 + i * 12, 460, 410 + i * 11, 550, 389 + i * 8);
    ctx.stroke();
  }

  // Soil grain
  for (let i = 0; i < 850; i++) {
    const x = rand() * W;
    const y = 350 + rand() * 162;
    const r = rand() * 1.35;
    ctx.fillStyle = rand() > .5 ? "rgba(55,34,22,.25)" : "rgba(225,160,89,.25)";
    ctx.fillRect(x, y, r, r);
  }

  // Tree shadow
  ctx.save();
  ctx.filter = "blur(10px)";
  ctx.fillStyle = "rgba(35,28,22,.3)";
  ctx.beginPath();
  ctx.ellipse(253, 460, 159, 23, -.04, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Root mass
  const rootGrad = ctx.createRadialGradient(255, 420, 8, 255, 425, 100);
  rootGrad.addColorStop(0, "#5b3828");
  rootGrad.addColorStop(1, "#38261f");
  ctx.fillStyle = rootGrad;
  ctx.beginPath();
  ctx.moveTo(191, 468);
  ctx.bezierCurveTo(193, 441, 215, 425, 236, 416);
  ctx.bezierCurveTo(251, 405, 273, 408, 287, 423);
  ctx.bezierCurveTo(308, 436, 326, 449, 343, 466);
  ctx.bezierCurveTo(312, 474, 279, 472, 256, 466);
  ctx.bezierCurveTo(231, 476, 211, 478, 191, 468);
  ctx.fill();

  // Main gnarled trunk
  const trunk = ctx.createLinearGradient(208, 190, 310, 450);
  trunk.addColorStop(0, "#806047");
  trunk.addColorStop(.25, "#513a2d");
  trunk.addColorStop(.55, "#76513a");
  trunk.addColorStop(.82, "#432d25");
  trunk.addColorStop(1, "#2e211c");
  ctx.fillStyle = trunk;
  ctx.beginPath();
  ctx.moveTo(223, 438);
  ctx.bezierCurveTo(205, 396, 215, 357, 220, 322);
  ctx.bezierCurveTo(224, 284, 215, 251, 226, 221);
  ctx.bezierCurveTo(235, 196, 253, 193, 266, 212);
  ctx.bezierCurveTo(284, 238, 270, 274, 278, 304);
  ctx.bezierCurveTo(286, 341, 299, 379, 293, 423);
  ctx.bezierCurveTo(277, 437, 251, 442, 223, 438);
  ctx.fill();

  // Trunk split and branches
  ctx.strokeStyle = "#4c3327";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const branches = [
    [[245, 316], [225, 275], [193, 235], [156, 205], [117, 185]],
    [[246, 289], [263, 247], [286, 212], [316, 179], [348, 156]],
    [[253, 252], [244, 209], [237, 170], [218, 137]],
    [[269, 319], [300, 279], [336, 249], [378, 225], [416, 215]],
    [[231, 350], [205, 312], [175, 285], [141, 270], [102, 266]],
    [[276, 367], [313, 334], [357, 314], [397, 303], [441, 305]]
  ];
  for (const b of branches) {
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.moveTo(b[0][0], b[0][1]);
    for (let i = 1; i < b.length; i++) ctx.lineTo(b[i][0], b[i][1]);
    ctx.stroke();
    ctx.strokeStyle = "#76503a";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(b[0][0] + 2, b[0][1]);
    for (let i = 1; i < b.length; i++) ctx.lineTo(b[i][0], b[i][1]);
    ctx.stroke();
    ctx.strokeStyle = "#4c3327";
  }

  // Bark grooves
  ctx.strokeStyle = "rgba(34,23,19,.55)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 22; i++) {
    const x = 224 + rand() * 55;
    ctx.beginPath();
    ctx.moveTo(x, 223 + rand() * 20);
    ctx.bezierCurveTo(x - 8, 285, x + 10, 340, x - 3, 420);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(190,137,86,.34)";
  for (let i = 0; i < 15; i++) {
    const x = 222 + rand() * 65;
    ctx.beginPath();
    ctx.moveTo(x, 248);
    ctx.bezierCurveTo(x + 5, 302, x - 7, 359, x + 5, 420);
    ctx.stroke();
  }

  // Foliage clusters
  const clusters = [
    [104, 165, 64, 35], [155, 134, 72, 42], [220, 130, 66, 47],
    [285, 128, 74, 47], [350, 143, 69, 45], [410, 177, 66, 40],
    [134, 207, 70, 37], [202, 193, 76, 42], [290, 187, 74, 47],
    [365, 215, 75, 44], [443, 246, 54, 34], [79, 246, 48, 29],
    [174, 252, 65, 34], [316, 261, 74, 38]
  ];

  for (const [cx, cy, rx, ry] of clusters) {
    for (let i = 0; i < 32; i++) {
      const a = rand() * Math.PI * 2;
      const rr = Math.sqrt(rand());
      const x = cx + Math.cos(a) * rx * rr;
      const y = cy + Math.sin(a) * ry * rr;
      const leaf = rand() > .48 ? "#526d43" : rand() > .45 ? "#6f8150" : "#3c5b3a";
      ellipse(x, y, 15 + rand() * 10, 5 + rand() * 4, leaf, a + (rand() - .5) * .6, .88);
    }
  }

  // Highlighted silver-green leaf surfaces
  for (let i = 0; i < 260; i++) {
    const c = clusters[Math.floor(rand() * clusters.length)];
    const a = rand() * Math.PI * 2, rr = Math.sqrt(rand());
    const x = c[0] + Math.cos(a) * c[2] * rr;
    const y = c[1] + Math.sin(a) * c[3] * rr;
    ellipse(x, y, 10 + rand() * 7, 2.5 + rand() * 2, rand() > .5 ? "#a7a970" : "#879861", a + .2, .6);
  }

  // Olives
  for (let i = 0; i < 42; i++) {
    const c = clusters[Math.floor(rand() * clusters.length)];
    const a = rand() * Math.PI * 2, rr = Math.sqrt(rand());
    const x = c[0] + Math.cos(a) * c[2] * rr;
    const y = c[1] + Math.sin(a) * c[3] * rr + 5;
    const r = 2.2 + rand() * 2;
    const g = ctx.createRadialGradient(x - 1, y - 1, .5, x, y, r * 1.5);
    g.addColorStop(0, "#9d9e55");
    g.addColorStop(.5, "#596d3d");
    g.addColorStop(1, "#263c2d");
    ellipse(x, y, r, r * 1.2, g, rand() * .4);
  }

  // A few visible twig lines
  ctx.strokeStyle = "rgba(61,74,42,.7)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 44; i++) {
    const c = clusters[Math.floor(rand() * clusters.length)];
    const x = c[0] + (rand() - .5) * c[2];
    const y = c[1] + (rand() - .5) * c[3];
    ctx.beginPath();
    ctx.moveTo(x - 8, y + 5);
    ctx.lineTo(x + 9, y - 5);
    ctx.stroke();
  }

  // Foreground stones
  const stones = [
    [43, 449, 34, 16], [92, 475, 42, 15], [383, 457, 45, 17],
    [463, 423, 29, 14], [350, 493, 39, 13]
  ];
  for (const [x, y, rx, ry] of stones) {
    const sg = ctx.createLinearGradient(x, y - ry, x, y + ry);
    sg.addColorStop(0, "#a89372");
    sg.addColorStop(1, "#554638");
    ellipse(x, y, rx, ry, sg, -.08);
    ctx.strokeStyle = "rgba(55,43,34,.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, -.08, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Small wild grasses
  ctx.strokeStyle = "rgba(66,79,42,.75)";
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 70; i++) {
    const x = rand() * W, y = 438 + rand() * 68;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x - 3, y - 10 - rand() * 10, x - 5 - rand() * 4, y - 17 - rand() * 12);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 2, y - 9, x + 5 + rand() * 4, y - 16 - rand() * 9);
    ctx.stroke();
  }

  // Warm photographic vignette
  const vignette = ctx.createRadialGradient(256, 245, 170, 256, 245, 370);
  vignette.addColorStop(0, "rgba(255,227,159,0)");
  vignette.addColorStop(.72, "rgba(70,44,26,.06)");
  vignette.addColorStop(1, "rgba(34,27,25,.34)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  // Subtle film grain
  for (let i = 0; i < 2200; i++) {
    const x = rand() * W, y = rand() * H;
    ctx.fillStyle = rand() > .5 ? "rgba(255,255,220,.035)" : "rgba(20,20,15,.035)";
    ctx.fillRect(x, y, .7, .7);
  }

  await new Promise(resolve => requestAnimationFrame(resolve));
}