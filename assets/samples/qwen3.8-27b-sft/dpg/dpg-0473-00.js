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

  function foliage(x, y, r, color) {
    ellipse(x, y, r, r * .8, color);
    ellipse(x - r * .55, y + r * .18, r * .65, r * .58, color);
    ellipse(x + r * .55, y + r * .18, r * .62, r * .6, color);
    ellipse(x - r * .2, y - r * .55, r * .58, r * .63, color);
    ellipse(x + r * .3, y - r * .38, r * .55, r * .58, color);
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#9ed8f0");
  sky.addColorStop(.5, "#b9e3ef");
  sky.addColorStop(1, "#d9eef0");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 350);

  // Fine atmospheric cloud haze
  ctx.globalAlpha = .2;
  ellipse(86, 102, 78, 12, "#ffffff");
  ellipse(405, 77, 96, 14, "#ffffff");
  ellipse(286, 145, 122, 10, "#ffffff");
  ctx.globalAlpha = 1;

  // Distant far shore
  path([
    [0, 267], [38, 256], [72, 260], [105, 247], [140, 258],
    [179, 246], [215, 256], [253, 244], [292, 256], [330, 246],
    [370, 257], [414, 248], [460, 256], [512, 247], [512, 338], [0, 338]
  ], "#719b83");

  // Distant tree silhouettes
  for (let i = 0; i < 34; i++) {
    const x = i * 16 - 8;
    const h = 12 + ((i * 17) % 25);
    foliage(x, 257 - h * .45, 13 + ((i * 7) % 8), i % 3 ? "#547c69" : "#648d73");
  }

  // Lake base
  const water = ctx.createLinearGradient(0, 275, 0, 512);
  water.addColorStop(0, "#55b9d2");
  water.addColorStop(.36, "#279bbd");
  water.addColorStop(1, "#147da7");
  ctx.fillStyle = water;
  ctx.fillRect(0, 275, W, 237);

  // Far shoreline reflection
  ctx.globalAlpha = .25;
  path([[0,283],[70,276],[126,282],[190,274],[251,281],[319,274],[386,282],[449,276],[512,281],[512,299],[0,299]], "#477f72");
  ctx.globalAlpha = 1;

  // Reflections of distant greenery
  ctx.globalAlpha = .16;
  for (let i = 0; i < 28; i++) {
    const x = i * 20 - 10;
    const h = 8 + (i * 13 % 20);
    ellipse(x, 305 + (i % 4) * 2, 18, h, "#255e63");
  }
  ctx.globalAlpha = 1;

  // Water ripples
  for (let i = 0; i < 88; i++) {
    const y = 292 + i * 2.6 + Math.sin(i * 1.7) * 2;
    const x = (i * 47) % 520 - 20;
    const len = 12 + (i * 19) % 54;
    ctx.globalAlpha = .12 + (i % 5) * .025;
    line([[x, y], [x + len, y + Math.sin(i) * 1.5]], i % 4 === 0 ? "#b9e8e9" : "#0f7fa2", .7);
  }
  ctx.globalAlpha = 1;

  // Left bank
  path([[0, 245], [40, 239], [78, 252], [104, 272], [132, 290], [155, 307],
    [144, 332], [120, 347], [101, 370], [91, 400], [78, 438], [0, 470]], "#4c7048");
  path([[0, 397], [58, 375], [95, 361], [119, 346], [145, 327], [153, 310],
    [140, 342], [120, 373], [105, 407], [86, 452], [0, 491]], "#31563b");

  // Right bank
  path([[512, 235], [475, 244], [442, 264], [420, 285], [398, 305], [380, 330],
    [371, 363], [366, 398], [358, 430], [347, 463], [324, 488], [512, 512]], "#476d43");
  path([[512, 374], [456, 352], [420, 337], [395, 321], [381, 301], [390, 341],
    [384, 382], [372, 432], [353, 475], [333, 493], [512, 512]], "#2d563a");

  // Bank texture
  for (let i = 0; i < 65; i++) {
    const side = i % 2;
    const x = side ? 382 + ((i * 31) % 125) : ((i * 23) % 145);
    const y = side ? 275 + ((i * 17) % 190) : 255 + ((i * 19) % 205);
    ellipse(x, y, 2 + i % 4, 1 + i % 2, i % 3 ? "#6f8b50" : "#879b5d");
  }

  // Tree trunks on banks
  line([[20, 440], [29, 325]], "#3c4c31", 6);
  line([[54, 415], [49, 282]], "#4b5030", 5);
  line([[478, 404], [466, 277]], "#414b30", 6);
  line([[500, 380], [489, 258]], "#39462d", 5);

  // Foreground foliage clusters
  [
    [8, 292, 25, "#315b3b"], [43, 276, 27, "#3d6c43"], [81, 298, 26, "#2d603d"],
    [119, 323, 24, "#35643e"], [446, 287, 27, "#2c5939"], [478, 267, 30, "#37673e"],
    [505, 302, 29, "#29573a"]
  ].forEach(v => foliage(...v));

  // Boat reflections
  function boatReflection(cx, cy, scale, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale * .42);
    ctx.globalAlpha = alpha;
    path([[0,0],[55,13],[84,38],[65,55],[22,48],[-9,26]], "#124e68");
    ctx.globalAlpha = alpha * .55;
    line([[-22, 68], [76, 86]], "#1a6680", 2);
    line([[-7, 78], [62, 94]], "#17627c", 2);
    ctx.restore();
  }

  boatReflection(168, 449, 1.15, .24);
  boatReflection(311, 452, .96, .22);
  boatReflection(432, 441, .8, .18);

  function drawBoat(cx, cy, s, rot, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.scale(s, s);

    // shadow
    ellipse(0, 34, 84, 10, "rgba(8,52,65,.22)");

    // outer hull
    const hull = ctx.createLinearGradient(0, -8, 0, 35);
    hull.addColorStop(0, "#29332e");
    hull.addColorStop(.45, color);
    hull.addColorStop(1, "#101b1b");
    path([[-82, 0], [-63, 13], [-38, 24], [5, 31], [48, 25], [79, 11],
      [90, -3], [66, 5], [35, 10], [0, 12], [-39, 9], [-72, 4]], hull, "#111b1a", 1.4);

    // inner rim
    path([[-77, -1], [-55, 4], [-20, 7], [18, 7], [55, 2], [79, -4],
      [65, 9], [33, 16], [-6, 19], [-43, 15], [-70, 8]], "#111c1c", "#68705e", 1.2);

    // wooden seat bars
    line([[-39, 3], [-29, 14]], "#9a7350", 2.2);
    line([[9, 6], [14, 17]], "#92704d", 2.1);
    line([[44, 1], [51, 12]], "#826144", 2);

    // bow highlight
    line([[77, -2], [90, -4], [79, 11]], "#8f8065", 1.2);
    line([[-77, -1], [-63, 13], [-38, 23]], "#6d705f", 1);

    // oars inside, angled across boat
    line([[-52, -30], [35, 18]], "#4d3020", 2.6);
    line([[-52, -30], [-58, -36]], "#8d5d38", 1.4);
    line([[35, 18], [53, 29]], "#8a5b38", 1.7);

    line([[42, -26], [-22, 22]], "#563621", 2.2);
    line([[42, -26], [53, -32]], "#96623b", 1.4);
    line([[-22, 22], [-37, 31]], "#875838", 1.5);

    // small interior ribs
    line([[-17, 6], [-12, 16]], "#705844", 1);
    line([[27, 6], [33, 16]], "#705844", 1);

    ctx.restore();
  }

  drawBoat(163, 375, .92, -.045, "#25342d");
  drawBoat(310, 390, .82, .035, "#1f2926");
  drawBoat(428, 357, .67, -.06, "#26332c");

  // Foreground reeds and grasses
  for (let i = 0; i < 28; i++) {
    const x = i < 14 ? i * 8 - 8 : 365 + (i - 14) * 10;
    const y = 486 + (i % 5) * 5;
    line([[x, y], [x + (i % 3 - 1) * 8, y - 35 - (i % 4) * 8]], i % 2 ? "#355c3d" : "#4e7042", 1.2);
  }

  // subtle sun glints
  ctx.globalAlpha = .32;
  for (let i = 0; i < 18; i++) {
    const x = 180 + (i * 59) % 260;
    const y = 320 + (i * 17) % 130;
    line([[x, y], [x + 18 + i % 10, y]], "#c1ebeb", 1);
  }
  ctx.globalAlpha = 1;
}