async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  canvas.style.cssText = "display:block;width:100%;height:100%;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const W = 512, H = 512;
  let seed = 73;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  function path(points, fill, stroke, lineWidth = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lineWidth; ctx.stroke(); }
  }

  function line(points, color, width = 1, cap = "round") {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = cap;
    ctx.lineJoin = "round";
    ctx.stroke();
  }

  function ellipse(x, y, rx, ry, color, blur = 0) {
    ctx.save();
    ctx.filter = blur ? `blur(${blur}px)` : "none";
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#7899b2");
  sky.addColorStop(0.48, "#b5c9d4");
  sky.addColorStop(1, "#e2e7e5");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(365, 108, 4, 365, 108, 205);
  glow.addColorStop(0, "rgba(255,247,224,.56)");
  glow.addColorStop(1, "rgba(255,247,224,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(150, 0, 362, 290);

  // Soft, layered winter clouds
  for (const c of [
    [83, 76, 61, 15], [119, 71, 48, 13], [159, 78, 68, 12],
    [352, 65, 62, 13], [399, 73, 69, 15], [452, 67, 43, 11],
    [269, 119, 80, 10], [310, 116, 56, 9], [53, 142, 43, 8]
  ]) {
    ellipse(c[0], c[1], c[2], c[3], "rgba(244,247,245,.32)", 9);
    ellipse(c[0] - 8, c[1] - 3, c[2] * .63, c[3] * .55, "rgba(250,250,246,.38)", 5);
  }
  line([[24, 88], [93, 84], [148, 87]], "rgba(245,248,246,.24)", 1);
  line([[326, 82], [383, 87], [460, 82]], "rgba(245,248,246,.23)", 1);

  // Distant snowy ridges
  path([[0, 229], [37, 202], [73, 213], [112, 186], [157, 211], [205, 191], [248, 217], [298, 188], [337, 209], [386, 183], [428, 204], [474, 184], [512, 204], [512, 314], [0, 314]], "#aabdc2");
  path([[0, 246], [45, 221], [88, 233], [126, 205], [170, 231], [219, 210], [264, 237], [307, 207], [354, 230], [397, 206], [442, 228], [483, 208], [512, 222], [512, 328], [0, 328]], "#c3d0d0");
  path([[0, 252], [66, 238], [118, 248], [166, 230], [219, 250], [276, 231], [330, 248], [385, 229], [438, 249], [487, 235], [512, 244], [512, 334], [0, 334]], "#d4dddb");

  // Far tree line
  for (let i = 0; i < 49; i++) {
    const x = i * 12 - 5 + rand() * 6;
    const y = 246 + rand() * 39;
    const h = 20 + rand() * 34;
    const shade = ["#718987", "#829895", "#91a6a1", "#687f7e"][Math.floor(rand() * 4)];
    ctx.fillStyle = shade;
    ctx.beginPath();
    ctx.moveTo(x, y - h);
    ctx.lineTo(x - 8 - rand() * 7, y + 1);
    ctx.lineTo(x + 9 + rand() * 7, y + 1);
    ctx.closePath();
    ctx.fill();
  }

  // Snow-covered fields
  const land = ctx.createLinearGradient(0, 262, 0, 416);
  land.addColorStop(0, "#e4e9e5");
  land.addColorStop(.55, "#f3f3ee");
  land.addColorStop(1, "#d9e2e2");
  path([[0, 272], [70, 264], [126, 277], [178, 266], [243, 279], [304, 265], [367, 277], [433, 263], [512, 274], [512, 421], [0, 421]], land);

  // Frozen waterway, curving toward the foreground
  path([[218, 306], [286, 303], [329, 317], [316, 339], [350, 360], [333, 385], [384, 412], [392, 440], [454, 512], [108, 512], [156, 468], [186, 438], [177, 409], [207, 385], [190, 357], [218, 339], [202, 323]], "#b6cbd0");
  path([[229, 311], [280, 309], [316, 322], [303, 340], [337, 361], [318, 386], [370, 414], [375, 439], [427, 512], [129, 512], [170, 468], [198, 439], [188, 411], [218, 385], [202, 358], [220, 340], [210, 324]], "#d2e0e1");
  path([[235, 317], [279, 315], [305, 324], [293, 340], [325, 362], [306, 384], [356, 414], [358, 438], [402, 512], [157, 512], [185, 469], [210, 438], [200, 411], [228, 384], [211, 358], [232, 340], [219, 326]], "rgba(234,242,240,.7)");

  // Reflections and subtle ice seams
  for (let i = 0; i < 34; i++) {
    const x = 145 + rand() * 270;
    const y = 345 + rand() * 158;
    const inWater = x > (y < 410 ? 190 : 115) && x < (y < 410 ? 355 : 440);
    if (!inWater) continue;
    const len = 8 + rand() * 39;
    line([[x, y], [x + len, y + (rand() - .5) * 2]], `rgba(255,255,255,${.16 + rand() * .28})`, .7 + rand() * 1.2);
  }
  line([[230, 348], [240, 351], [244, 356]], "rgba(126,157,165,.45)", 1);
  line([[280, 390], [291, 393], [298, 398]], "rgba(140,169,174,.4)", 1);
  line([[234, 457], [244, 453], [251, 454]], "rgba(130,160,166,.38)", 1);
  line([[324, 474], [335, 477], [340, 482]], "rgba(255,255,255,.65)", 2);

  // Gentle snow drifts behind the farmhouse
  ellipse(245, 300, 156, 20, "rgba(255,255,255,.48)", 6);
  ellipse(438, 289, 104, 14, "rgba(255,255,255,.35)", 5);

  // House shadow
  ellipse(266, 316, 127, 14, "rgba(67,81,79,.24)", 6);

  // Side wall and main farmhouse body
  path([[319, 203], [378, 218], [378, 306], [319, 319]], "#886c5c", "#66584f", 1);
  path([[165, 207], [322, 207], [322, 316], [165, 316]], "#a67557", "#755744", 1);

  // Brick courses on front wall
  for (let row = 0; row < 8; row++) {
    const y = 218 + row * 12;
    line([[169, y], [319, y]], "rgba(91,62,47,.53)", .75);
    const offset = row % 2 ? 16 : 0;
    for (let x = 170 + offset; x < 319; x += 32) {
      line([[x, y - 11], [x, y]], "rgba(97,64,48,.44)", .65);
    }
  }
  for (let row = 0; row < 7; row++) {
    const y = 221 + row * 12;
    line([[326, y], [374, y + 12]], "rgba(88,61,48,.42)", .7);
    for (let x = 340 + (row % 2) * 15; x < 377; x += 27) {
      line([[x, y - 3], [x, y + 8]], "rgba(92,63,48,.4)", .6);
    }
  }

  // Gable face
  path([[165, 210], [250, 151], [322, 210], [322, 223], [165, 223]], "#a87355", "#765844", 1);
  path([[178, 207], [250, 158], [309, 207]], "rgba(189,137,102,.36)");
  line([[170, 217], [319, 217]], "rgba(81,59,49,.5)", 1);
  line([[250, 160], [250, 211]], "rgba(104,70,53,.42)", 1);

  // Right side wall shading
  path([[322, 211], [378, 226], [378, 239], [322, 225]], "#715b50");
  line([[326, 238], [374, 250]], "rgba(60,52,47,.38)", 1);
  line([[326, 263], [374, 275]], "rgba(60,52,47,.36)", 1);
  line([[326, 288], [374, 300]], "rgba(60,52,47,.36)", 1);

  // Chimneys
  path([[204, 120], [218, 116], [220, 170], [204, 175]], "#776d66", "#574f4b", 1);
  path([[200, 119], [219, 114], [224, 120], [205, 125]], "#a8aaa5", "#615a54", 1);
  line([[208, 132], [217, 130]], "rgba(62,55,51,.6)", 1);
  path([[296, 143], [309, 147], [309, 190], [296, 186]], "#766860", "#574e49", 1);
  path([[293, 142], [309, 145], [314, 151], [297, 148]], "#b8b8b0", "#665e58", 1);

  // Roof planes
  path([[151, 211], [248, 145], [260, 151], [174, 220]], "#4f5554", "#454a49", 1);
  path([[248, 145], [337, 210], [322, 222], [260, 151]], "#59605e", "#454a49", 1);
  path([[337, 210], [388, 223], [378, 236], [322, 222]], "#4c5352", "#434948", 1);
  // Snow on roof
  path([[143, 209], [168, 201], [249, 141], [263, 147], [174, 217], [153, 218]], "#eff1ec", "#d1d9d7", 1);
  path([[244, 140], [252, 140], [344, 205], [337, 214], [260, 154]], "#f3f3ec", "#d0d7d4", 1);
  path([[332, 206], [384, 218], [389, 223], [378, 231], [337, 217]], "#edf0eb", "#cbd5d2", 1);
  line([[155, 211], [170, 210], [180, 215]], "rgba(255,255,255,.92)", 2);
  line([[262, 153], [329, 204]], "rgba(255,255,255,.7)", 1.2);

  // Snow over eaves and foundation
  path([[160, 216], [184, 216], [202, 220], [224, 218], [252, 222], [279, 218], [304, 221], [326, 217], [329, 226], [308, 229], [281, 224], [252, 228], [222, 224], [197, 227], [174, 222], [160, 224]], "#f5f5ef");
  path([[319, 224], [336, 225], [352, 232], [378, 237], [378, 244], [351, 238], [330, 232], [319, 232]], "#f1f3ee");

  // Windows: warm light in cold landscape
  function windowFrame(x, y, w, h, side = false) {
    ctx.fillStyle = "#554b44";
    ctx.fillRect(x - 3, y - 3, w + 6, h + 6);
    ctx.fillStyle = "#d6c7a5";
    ctx.fillRect(x, y, w, h);
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, "#f8d797");
    g.addColorStop(.5, "#e7bb77");
    g.addColorStop(1, "#8c7760");
    ctx.fillStyle = g;
    ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
    ctx.fillStyle = "rgba(255,241,192,.48)";
    ctx.fillRect(x + 3, y + 3, Math.max(2, w * .32), h - 6);
    ctx.strokeStyle = "#594d43";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y + 1);
    ctx.lineTo(x + w / 2, y + h - 1);
    ctx.moveTo(x + 1, y + h * .55);
    ctx.lineTo(x + w - 1, y + h * .55);
    ctx.stroke();
    line([[x - 4, y + h + 3], [x + w + 4, y + h + 3]], "#d9ded8", 2);
  }

  windowFrame(188, 244, 25, 34);
  windowFrame(274, 242, 28, 34);
  windowFrame(342, 247, 20, 29, true);

  // Door and porch
  ctx.fillStyle = "#53483f";
  ctx.fillRect(230, 259, 31, 57);
  ctx.fillStyle = "#7b5742";
  ctx.fillRect(233, 262, 25, 53);
  ctx.fillStyle = "rgba(219,169,106,.3)";
  ctx.fillRect(236, 265, 7, 45);
  ctx.strokeStyle = "#4f443c";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(237, 267, 17, 20);
  ctx.fillStyle = "#d3b476";
  ctx.beginPath(); ctx.arc(253, 293, 1.7, 0, Math.PI * 2); ctx.fill();
  path([[224, 258], [266, 258], [263, 253], [228, 253]], "#f2f2eb", "#c7cfcb", 1);
  path([[222, 316], [267, 316], [271, 321], [218, 321]], "#d4dad6");
  line([[228, 321], [264, 321]], "#838a86", 1);

  // Loft gable vent and timbers
  ctx.fillStyle = "#584e45";
  ctx.beginPath();
  ctx.ellipse(250, 185, 7, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ccd2ce";
  ctx.beginPath();
  ctx.ellipse(250, 184, 3, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  line([[187, 207], [249, 163], [310, 207]], "rgba(75,57,48,.52)", 1.1);

  // Bare trees, layered behind fence
  function tree(x, y, scale, color) {
    const trunkTop = y - 150 * scale;
    line([[x, y], [x + 2 * scale, trunkTop]], color, 5 * scale);
    line([[x + 1 * scale, y - 40 * scale], [x - 15 * scale, y - 71 * scale], [x - 18 * scale, y - 105 * scale]], color, 2.7 * scale);
    line([[x - 15 * scale, y - 71 * scale], [x - 33 * scale, y - 89 * scale], [x - 40 * scale, y - 112 * scale]], color, 1.7 * scale);
    line([[x - 17 * scale, y - 86 * scale], [x - 8 * scale, y - 103 * scale], [x - 8 * scale, y - 124 * scale]], color, 1.2 * scale);
    line([[x + 1 * scale, y - 56 * scale], [x + 18 * scale, y - 83 * scale], [x + 20 * scale, y - 115 * scale]], color, 2.2 * scale);
    line([[x + 17 * scale, y - 84 * scale], [x + 35 * scale, y - 98 * scale], [x + 42 * scale, y - 121 * scale]], color, 1.5 * scale);
    line([[x + 18 * scale, y - 92 * scale], [x + 8 * scale, y - 112 * scale], [x + 10 * scale, y - 133 * scale]], color, 1.2 * scale);
    line([[x, y - 104 * scale], [x - 7 * scale, y - 126 * scale], [x - 4 * scale, y - 145 * scale]], color, 1.2 * scale);
    // Fine terminal twigs
    line([[x - 40 * scale, y - 112 * scale], [x - 47 * scale, y - 119 * scale]], color, .8 * scale);
    line([[x + 42 * scale, y - 121 * scale], [x + 48 * scale, y - 129 * scale]], color, .8 * scale);
    line([[x - 8 * scale, y - 124 * scale], [x - 14 * scale, y - 133 * scale]], color, .8 * scale);
    line([[x + 20 * scale, y - 115 * scale], [x + 26 * scale, y - 124 * scale]], color, .8 * scale);
  }

  tree(60, 304, 1.06, "#4c5b59");
  tree(104, 292, .66, "#60716d");
  tree(447, 303, 1.12, "#4c5b59");
  tree(405, 293, .72, "#637470");
  tree(19, 324, .63, "#667773");
  tree(490, 325, .65, "#667773");

  // Snow mounds around tree roots
  ellipse(57, 305, 32, 7, "#eff1ed", 1);
  ellipse(447, 306, 36, 8, "#f0f2ee", 1);

  // Wooden fence across the snowy foreground
  const fenceColor = "#65584c";
  // posts
  for (const x of [0, 53, 111, 169, 388, 446, 503]) {
    const top = x < 120 ? 298 : (x > 380 ? 302 : 310);
    path([[x - 4, top + 3], [x - 3, top - 12], [x, top - 18], [x + 4, top - 11], [x + 5, top + 5]], "#725f4f", "#554b42", .8);
    line([[x - 1, top - 9], [x + 2, top - 11]], "rgba(202,187,164,.7)", 1);
  }
  // rails, broken into sections around house
  for (const seg of [[0, 170, 296], [380, 512, 299]]) {
    line([[seg[0], seg[2]], [seg[1], seg[2] + 4]], "#655447", 4);
    line([[seg[0], seg[2] + 17], [seg[1], seg[2] + 21]], "#766251", 4);
    line([[seg[0], seg[2] - 1], [seg[1], seg[2] + 3]], "rgba(195,179,154,.55)", 1);
  }
  // Small fence section visible in front of house, partly buried
  line([[122, 324], [171, 322]], "#806b57", 3);
  line([[123, 337], [170, 335]], "#806b57", 3);
  for (const x of [130, 151, 169]) {
    path([[x - 3, 340], [x - 3, 316], [x, 311], [x + 3, 316], [x + 3, 339]], "#826c57", "#605347", .6);
  }

  // Foreground snow banks frame the water
  path([[0, 325], [48, 319], [91, 326], [137, 320], [174, 330], [201, 346], [189, 365], [205, 389], [179, 417], [188, 441], [148, 476], [115, 512], [0, 512]], "#eef0ea");
  path([[512, 319], [470, 316], [430, 324], [392, 320], [359, 334], [327, 348], [344, 366], [325, 389], [361, 415], [371, 444], [420, 480], [455, 512], [512, 512]], "#eef0ea");
  line([[0, 325], [49, 321], [91, 328], [139, 323], [174, 333]], "rgba(255,255,255,.9)", 2);
  line([[512, 323], [470, 320], [430, 328], [393, 323], [359, 337]], "rgba(255,255,255,.9)", 2);

  // Snow ripples and ground texture
  for (let i = 0; i < 150; i++) {
    const x = rand() * W, y = 270 + rand() * 240;
    const inWater = y > 330 && x > (y < 410 ? 190 : 112) && x < (y < 410 ? 358 : 452);
    if (inWater) continue;
    const len = 2 + rand() * 13;
    line([[x, y], [x + len, y - rand() * 1.5]], `rgba(136,154,153,${.08 + rand() * .16})`, .5 + rand() * .6);
  }
  for (let i = 0; i < 45; i++) {
    const x = rand() * W, y = 284 + rand() * 217;
    if (y > 333 && x > 185 && x < 365) continue;
    ellipse(x, y, 1 + rand() * 2, .5 + rand(), "rgba(255,255,255,.7)");
  }

  // A few delicate drifting snowflakes
  for (let i = 0; i < 26; i++) {
    const x = rand() * W, y = 25 + rand() * 220;
    ellipse(x, y, .55 + rand() * .65, .55 + rand() * .65, "rgba(255,255,255,.45)");
  }

  // Subtle vignette for a finished, atmospheric look
  const vignette = ctx.createRadialGradient(256, 245, 180, 256, 245, 410);
  vignette.addColorStop(0, "rgba(35,51,57,0)");
  vignette.addColorStop(1, "rgba(35,51,57,.18)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}