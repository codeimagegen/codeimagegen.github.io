async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.width = "512px";
  stage.style.height = "512px";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  const S = 2;

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function line(points, stroke, width = 1, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.restore();
  }

  function ellipse(x, y, rx, ry, fill, stroke, sw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = sw; ctx.stroke(); }
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 470);
  sky.addColorStop(0, "#8bc9e7");
  sky.addColorStop(.48, "#b9e0ee");
  sky.addColorStop(1, "#d5e9e5");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 510);

  // Soft high clouds
  ctx.save();
  ctx.globalAlpha = .18;
  ctx.filter = "blur(18px)";
  ellipse(190, 125, 135, 23, "#ffffff");
  ellipse(760, 98, 170, 25, "#ffffff");
  ellipse(580, 185, 100, 16, "#ffffff");
  ctx.restore();

  // Distant wooded shoreline
  path([
    [0, 382], [0, 326], [35, 310], [65, 316], [92, 289], [124, 302],
    [153, 279], [185, 297], [214, 276], [244, 291], [274, 266],
    [305, 282], [337, 262], [371, 285], [407, 266], [447, 289],
    [478, 275], [512, 286], [512, 382]
  ], "#315d50");

  // distant tree masses
  const treeColors = ["#214d43", "#2e6650", "#3f7655", "#17463e", "#56825c"];
  let seed = 17;
  function rnd() {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  }
  for (let i = 0; i < 110; i++) {
    const x = rnd() * W;
    const base = 330 + rnd() * 31;
    const r = 20 + rnd() * 35;
    ctx.fillStyle = treeColors[i % treeColors.length];
    ctx.beginPath();
    ctx.moveTo(x - r, base);
    ctx.quadraticCurveTo(x - r * .8, base - r * 1.7, x - r * .18, base - r * 1.35);
    ctx.quadraticCurveTo(x, base - r * 2.1, x + r * .28, base - r * 1.25);
    ctx.quadraticCurveTo(x + r * .9, base - r * 1.6, x + r, base);
    ctx.closePath();
    ctx.fill();
  }

  // Far bank strip
  path([[0, 337], [90, 327], [180, 332], [275, 319], [370, 333], [512, 319], [512, 362], [0, 365]], "#426e55");
  line([[0, 344], [110, 338], [205, 342], [315, 330], [425, 341], [512, 332]], "#6d9169", 7, .45);

  // Lake
  const water = ctx.createLinearGradient(0, 355, 0, H);
  water.addColorStop(0, "#4da8b6");
  water.addColorStop(.35, "#248ca8");
  water.addColorStop(1, "#08718e");
  ctx.fillStyle = water;
  ctx.fillRect(0, 355, W, H - 355);

  // Reflected trees
  ctx.save();
  ctx.globalAlpha = .26;
  ctx.filter = "blur(5px)";
  for (let i = 0; i < 42; i++) {
    const x = i * 25 + rnd() * 15;
    const top = 365 + rnd() * 14;
    const len = 45 + rnd() * 90;
    ctx.fillStyle = i % 3 ? "#236f69" : "#3d855f";
    ctx.beginPath();
    ctx.moveTo(x - 18, top);
    ctx.lineTo(x + 21, top);
    ctx.lineTo(x + 10, top + len);
    ctx.lineTo(x - 12, top + len * .8);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Horizontal water glints
  for (let i = 0; i < 145; i++) {
    const y = 370 + rnd() * 650;
    const x = rnd() * W;
    const len = 8 + rnd() * 70;
    const alpha = .07 + rnd() * .16;
    line([[x, y], [Math.min(W, x + len), y + (rnd() - .5) * 2]], i % 4 ? "#9edbe0" : "#d5f0e9", 1 + rnd() * 3, alpha);
  }

  // Shore foreground
  const shore = ctx.createLinearGradient(0, 770, 0, H);
  shore.addColorStop(0, "#6e6d4d");
  shore.addColorStop(.45, "#4d503e");
  shore.addColorStop(1, "#26382f");
  path([[0, 760], [72, 747], [142, 768], [216, 751], [291, 770], [366, 749], [438, 760], [512, 746], [512, 1024], [0, 1024]], shore);

  // Shore grass and stones
  for (let i = 0; i < 115; i++) {
    const x = rnd() * W, y = 755 + rnd() * 190;
    const h = 8 + rnd() * 34;
    line([[x, y + 10], [x + (rnd() - .5) * 20, y - h]], i % 3 ? "#314c36" : "#798052", 2 + rnd() * 2, .7);
  }
  ellipse(124, 810, 32, 10, "#707565");
  ellipse(126, 806, 27, 7, "#989985");
  ellipse(442, 834, 39, 13, "#5f655e");
  ellipse(443, 829, 31, 8, "#90938a");

  function reflection(x, y, rx, ry) {
    ctx.save();
    ctx.globalAlpha = .32;
    ctx.filter = "blur(5px)";
    ellipse(x, y + 14, rx * 1.14, ry * .72, "#154f69");
    ctx.restore();
    for (let i = 0; i < 8; i++) {
      line([[x - rx * .72 + i * 8, y + 5 + i * 4], [x + rx * .72 - i * 7, y + 6 + i * 4]], "#95d2d2", 2, .13);
    }
  }

  function drawBoat(cx, cy, scale, angle, rearTone) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    // reflection and shadow
    reflection(0, 88, 94, 17);
    ellipse(0, 67, 92, 12, "#124c5c", null);
    ellipse(0, 61, 79, 8, "#194955", null);

    // outer hull
    const hull = ctx.createLinearGradient(0, 0, 0, 70);
    hull.addColorStop(0, "#3a2922");
    hull.addColorStop(.35, "#241b19");
    hull.addColorStop(1, "#0b1114");
    path([[-99, 0], [-79, 34], [-42, 56], [0, 65], [47, 55], [82, 31], [101, 0], [61, 13], [0, 19], [-64, 12]], hull, "#111719", 3);

    // warm upper rim
    line([[-99, 0], [-58, 11], [0, 17], [59, 11], [101, 0]], "#76513a", 6);
    line([[-92, 2], [-39, 14], [16, 18], [70, 9], [95, 1]], "#b1845c", 2, .75);

    // inner cavity
    path([[-72, 1], [-42, -8], [11, -11], [67, 0], [42, 22], [-1, 29], [-43, 20]], "#171a1a", "#55392b", 3);
    path([[-52, 4], [-25, -2], [16, 0], [48, 5], [26, 14], [-9, 18], [-36, 12]], "#090f12");

    // seats
    path([[-51, 7], [47, 4], [43, 13], [-48, 17]], "#765039", "#211c19", 2);
    path([[-25, 20], [31, 18], [29, 27], [-26, 29]], "#6b4935", "#211c19", 2);

    // wood grain
    line([[-75, 27], [-37, 39], [5, 45], [48, 36], [74, 22]], "#82523a", 2, .48);
    line([[-68, 39], [-26, 51], [8, 55], [42, 47]], "#9c6243", 2, .3);
    line([[-61, 9], [-18, 17], [29, 17], [68, 7]], "#d09a65", 1, .45);

    // oars tucked into boat
    line([[-62, -11], [51, 31]], "#b47b4d", 5);
    line([[51, 31], [64, 35]], "#d0a06c", 8);
    line([[-69, -16], [43, 30]], "#6e452f", 2);
    line([[17, 7], [83, -28]], "#b47b4d", 5);
    path([[80, -31], [110, -43], [106, -33], [82, -24]], "#d2a26d", "#754d35", 1);

    // small metal pin
    ellipse(7, 17, 4, 3, "#ad9c78");
    ctx.restore();
  }

  drawBoat(112, 719, 1.02, -0.08, "#2b2020");
  drawBoat(273, 693, .92, 0.035, "#2b2020");
  drawBoat(425, 728, 1.06, 0.09, "#2b2020");

  // foreground tiny reeds
  for (let i = 0; i < 30; i++) {
    const x = rnd() * W;
    const y = 950 + rnd() * 60;
    line([[x, y], [x + (rnd() - .5) * 20, y - 45 - rnd() * 40]], "#243d2e", 3, .8);
  }

  // subtle vignette
  const vignette = ctx.createRadialGradient(512, 500, 330, 512, 500, 760);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(4,22,25,.25)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}