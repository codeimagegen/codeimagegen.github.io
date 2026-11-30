async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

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

  function ellipse(x, y, rx, ry, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
  }

  function line(points, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.stroke();
  }

  function noise(x, y, r, color, alpha) {
    ctx.globalAlpha = alpha;
    ellipse(x, y, r, r * .55, color);
    ctx.globalAlpha = 1;
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 285);
  sky.addColorStop(0, "#83c9ec");
  sky.addColorStop(.55, "#a9d9f0");
  sky.addColorStop(1, "#d8edf1");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 290);

  // Soft clouds
  ctx.globalAlpha = .22;
  ellipse(93, 91, 54, 12, "#ffffff");
  ellipse(132, 89, 38, 16, "#ffffff");
  ellipse(166, 96, 53, 10, "#ffffff");
  ellipse(368, 65, 63, 11, "#ffffff");
  ellipse(413, 71, 42, 14, "#ffffff");
  ctx.globalAlpha = 1;

  // Distant hills
  path([[0, 238], [38, 210], [71, 222], [112, 186], [153, 217], [196, 194],
        [237, 216], [282, 183], [326, 216], [375, 190], [423, 216],
        [470, 180], [512, 211], [512, 290], [0, 290]], "#6d9e85");
  path([[0, 256], [49, 230], [100, 244], [152, 214], [204, 245],
        [258, 220], [307, 246], [364, 211], [420, 244], [470, 221],
        [512, 239], [512, 300], [0, 300]], "#4f856e");

  // Lake base
  const lake = ctx.createLinearGradient(0, 250, 0, 512);
  lake.addColorStop(0, "#55b6d2");
  lake.addColorStop(.45, "#258bb2");
  lake.addColorStop(1, "#146486");
  ctx.fillStyle = lake;
  ctx.fillRect(0, 246, W, 266);

  // Reflected sky bands
  ctx.globalAlpha = .16;
  for (let i = 0; i < 24; i++) {
    const y = 264 + i * 10 + Math.sin(i * 1.7) * 3;
    line([[0, y], [105 + Math.sin(i) * 22, y], [195, y + 1], [320, y - 1], [512, y + 2]],
      "#c8edf0", 2 + (i % 3));
  }
  ctx.globalAlpha = 1;

  // Distant shoreline vegetation
  const trees = [];
  for (let x = -8; x < 530; x += 11) {
    const h = 12 + ((x * 37) % 23 + 23) % 23;
    trees.push([x, 257 - h, h * 1.8, h]);
  }
  trees.forEach(([x, y, rx, ry], i) => {
    ellipse(x, y, rx, ry, i % 3 ? "#356b57" : "#285c4e");
    noise(x - rx * .3, y - ry * .3, 3, "#79a581", .25);
  });

  // Far shore grasses
  for (let i = 0; i < 80; i++) {
    const x = (i * 47) % 520;
    const y = 260 + (i % 4);
    line([[x, y + 4], [x + ((i % 5) - 2) * 2, y - 7 - (i % 8)]], "#346952", 1);
  }

  // Water ripples
  for (let i = 0; i < 105; i++) {
    const y = 274 + (i * 37) % 226;
    const x = (i * 71) % 540 - 20;
    const len = 8 + ((i * 17) % 30);
    ctx.globalAlpha = .12 + ((i * 7) % 8) / 100;
    line([[x, y], [x + len, y + Math.sin(i) * .5]], i % 3 ? "#91d6df" : "#d0eeee", .8);
  }
  ctx.globalAlpha = 1;

  // Near banks
  path([[0, 404], [46, 421], [92, 430], [139, 425], [190, 438], [236, 431],
        [285, 448], [335, 440], [389, 456], [445, 445], [512, 461],
        [512, 512], [0, 512]], "#315e49");
  path([[0, 428], [56, 443], [111, 449], [173, 447], [223, 460], [278, 455],
        [343, 473], [407, 462], [512, 478], [512, 512], [0, 512]], "#214c3c");

  // Bank highlights and grass
  for (let i = 0; i < 170; i++) {
    const x = (i * 29) % 520 - 4;
    const y = 425 + (i * 17) % 78;
    const lean = ((i * 13) % 11) - 5;
    line([[x, y + 6], [x + lean, y - 8 - (i % 5)]], i % 3 ? "#527b55" : "#78925d", 1);
  }
  for (let i = 0; i < 35; i++) {
    ellipse((i * 83) % 520 - 5, 460 + (i * 23) % 48, 2.5, 1.4, "#82965b");
  }

  // Boat shadows/reflections
  ellipse(165, 407, 88, 11, "rgba(10,62,70,.22)");
  ellipse(274, 391, 96, 10, "rgba(10,62,70,.20)");
  ellipse(373, 413, 105, 12, "rgba(10,62,70,.23)");

  function boat(cx, cy, scale, angle) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    // reflected hull
    ctx.globalAlpha = .15;
    path([[-77, 8], [75, 8], [53, 23], [-44, 22]], "#123f4f");
    ctx.globalAlpha = 1;

    // outer hull
    const hull = ctx.createLinearGradient(0, -10, 0, 32);
    hull.addColorStop(0, "#754b32");
    hull.addColorStop(.22, "#4a2c24");
    hull.addColorStop(.68, "#241b1a");
    hull.addColorStop(1, "#120f12");
    path([[-92, -8], [-68, 16], [-43, 29], [39, 27], [79, 13], [100, -7],
      [77, 3], [48, 14], [-20, 16], [-64, 5]], hull, "#1a1516", 1.5);

    // upper gunwale
    path([[-91, -10], [-59, -18], [17, -16], [82, -7], [100, -7],
      [79, -1], [15, -7], [-57, -9], [-91, -4]], "#795039", "#211817", 1.2);

    // inside cavity
    const inside = ctx.createLinearGradient(0, -17, 0, 4);
    inside.addColorStop(0, "#17191a");
    inside.addColorStop(.7, "#30251f");
    inside.addColorStop(1, "#70472e");
    path([[-76, -10], [-48, -14], [10, -13], [70, -6], [82, -5],
      [52, 1], [4, 3], [-47, 0], [-74, -5]], inside, "#8c5a3a", 1);

    // seat
    line([[-18, -10], [-12, 5]], "#9a6240", 3);
    line([[-18, -10], [-12, 5]], "#3b2721", .8);
    // wood ribs
    line([[35, -8], [39, 7]], "#9a6240", 2.4);
    line([[35, -8], [39, 7]], "#3b2721", .7);

    // hull highlights
    line([[-74, 4], [-42, 14], [4, 17], [57, 10]], "rgba(178,116,71,.48)", 1.3);
    line([[-47, 21], [4, 24], [55, 17]], "rgba(9,8,9,.75)", 1);

    // oar inside, tucked diagonally
    line([[70, -15], [31, 14]], "#b17a4c", 2.7);
    line([[69, -15], [31, 14]], "#38251e", .7);
    path([[28, 13], [38, 17], [31, 23], [23, 18]], "#815135", "#291b18", .8);

    ctx.restore();
  }

  boat(162, 369, .82, -0.055);
  boat(270, 350, .9, 0.025);
  boat(378, 377, .88, -0.09);

  // Foreground soft water glints
  ctx.globalAlpha = .2;
  for (let i = 0; i < 42; i++) {
    const x = (i * 61) % 512;
    const y = 414 + (i * 19) % 76;
    line([[x, y], [x + 12 + (i % 5) * 4, y]], "#a9e0e4", 1);
  }
  ctx.globalAlpha = 1;

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 250, 150, 256, 250, 360);
  vignette.addColorStop(0, "rgba(255,255,255,0)");
  vignette.addColorStop(1, "rgba(8,29,35,.18)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}