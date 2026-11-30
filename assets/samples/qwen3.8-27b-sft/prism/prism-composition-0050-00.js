async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    position: "relative",
    overflow: "hidden",
    background: "#dce7ed"
  });

  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  Object.assign(canvas.style, {
    width: "512px",
    height: "512px",
    display: "block"
  });
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 734281;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const range = (a, b) => a + (b - a) * rnd();

  function path(points, close = true) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    if (close) ctx.closePath();
  }

  function ellipse(x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function strokePath(points, color, width, alpha = 1) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.globalAlpha = alpha;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
    ctx.restore();
  }

  function cloud(x, y, s, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    const g = ctx.createRadialGradient(x, y, 3, x, y, 70 * s);
    g.addColorStop(0, "rgba(255,255,255,.92)");
    g.addColorStop(0.7, "rgba(246,249,250,.72)");
    g.addColorStop(1, "rgba(230,237,240,0)");
    ctx.fillStyle = g;
    for (let i = 0; i < 15; i++) {
      const px = x + range(-48, 48) * s;
      const py = y + range(-13, 13) * s;
      ctx.beginPath();
      ctx.arc(px, py, range(18, 40) * s, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Winter sky
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#718da1");
  sky.addColorStop(0.43, "#a9bdc8");
  sky.addColorStop(0.78, "#d5e0e4");
  sky.addColorStop(1, "#eaf0f1");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  const glow = ctx.createRadialGradient(390, 86, 0, 390, 86, 260);
  glow.addColorStop(0, "rgba(244,246,240,.42)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 330);

  cloud(91, 82, 1.12, .38);
  cloud(386, 67, .95, .31);
  cloud(293, 141, 1.25, .31);
  cloud(467, 173, .75, .27);
  cloud(38, 188, .72, .24);

  // Distant tree line
  ctx.fillStyle = "rgba(66,78,75,.42)";
  for (let x = -4; x < 520; x += range(5, 12)) {
    const h = range(18, 43);
    path([[x, 276], [x + range(2, 6), 276 - h], [x + range(7, 13), 276]]);
    ctx.fill();
  }
  ctx.fillStyle = "rgba(45,54,53,.28)";
  ctx.fillRect(0, 272, 512, 25);

  // Ground and snow banks
  const ground = ctx.createLinearGradient(0, 267, 0, 512);
  ground.addColorStop(0, "#dce5e6");
  ground.addColorStop(.38, "#edf2f1");
  ground.addColorStop(1, "#d4e0e3");
  ctx.fillStyle = ground;
  path([
    [0, 276], [98, 269], [179, 274], [273, 267], [371, 273], [512, 260],
    [512, 512], [0, 512]
  ]);
  ctx.fill();

  // Frozen waterway in foreground
  const water = ctx.createLinearGradient(0, 304, 0, 512);
  water.addColorStop(0, "#b9ced3");
  water.addColorStop(.45, "#c7d9dd");
  water.addColorStop(1, "#9db5bd");
  ctx.fillStyle = water;
  path([
    [89, 316], [164, 309], [271, 315], [389, 304], [512, 312],
    [512, 512], [0, 512], [0, 397], [61, 367]
  ]);
  ctx.fill();

  // Shore snow
  ctx.fillStyle = "rgba(246,249,248,.93)";
  path([[0, 286], [103, 276], [187, 282], [284, 274], [386, 280], [512, 267],
        [512, 286], [414, 294], [315, 290], [223, 298], [126, 291], [0, 309]]);
  ctx.fill();
  path([[0, 386], [52, 359], [104, 360], [138, 348], [137, 359], [92, 380],
        [51, 421], [0, 440]]);
  ctx.fill();
  path([[512, 311], [455, 321], [417, 344], [396, 379], [448, 367], [512, 357]]);
  ctx.fill();

  // Ice cracks and reflections
  ctx.lineCap = "round";
  for (let i = 0; i < 28; i++) {
    const x = range(18, 500), y = range(342, 502);
    const len = range(12, 58);
    strokePath([
      [x, y],
      [x + range(-7, 7), y + len * .42],
      [x + range(-13, 13), y + len]
    ], rnd() > .35 ? "#8ba7b0" : "#e9f1f1", range(.45, 1.2), range(.22, .55));
  }
  for (let i = 0; i < 14; i++) {
    const x = range(30, 485), y = range(329, 490);
    strokePath([[x, y], [x + range(15, 62), y + range(-1, 3)]],
      "#f6f8f7", range(.7, 1.7), .32);
  }

  // Distant fence
  function fence(x1, y1, x2, y2, count) {
    const dx = (x2 - x1) / count;
    const dy = (y2 - y1) / count;
    for (let r = 0; r < 2; r++) {
      ctx.beginPath();
      ctx.moveTo(x1, y1 + r * 13);
      ctx.lineTo(x2, y2 + r * 13);
      ctx.strokeStyle = "#6e5141";
      ctx.lineWidth = 3.2;
      ctx.stroke();
      ctx.strokeStyle = "rgba(246,246,239,.85)";
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }
    for (let i = 0; i <= count; i++) {
      const x = x1 + dx * i, y = y1 + dy * i;
      ctx.fillStyle = "#5f4437";
      ctx.fillRect(x - 2.2, y - 11, 4.4, 33);
      ctx.fillStyle = "#785a47";
      ctx.fillRect(x - 1.4, y - 10, 1.4, 31);
      path([[x - 3.2, y - 10], [x, y - 15], [x + 3.2, y - 10]]);
      ctx.fillStyle = "#f3f4ef";
      ctx.fill();
    }
  }
  fence(22, 290, 137, 280, 8);
  fence(373, 283, 511, 269, 10);

  // Bare trees behind house
  function tree(x, baseY, h, scale = 1) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = "#493d36";
    ctx.lineWidth = Math.max(2.2, 6 * scale);
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.bezierCurveTo(x - 2, baseY - h * .28, x + 2, baseY - h * .6, x + range(-3, 3), baseY - h);
    ctx.stroke();

    const branches = [];
    function branch(x0, y0, angle, len, width, depth) {
      const x1 = x0 + Math.cos(angle) * len;
      const y1 = y0 + Math.sin(angle) * len;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(
        (x0 + x1) / 2 + range(-4, 4),
        (y0 + y1) / 2 - 2,
        x1, y1
      );
      ctx.stroke();
      if (depth > 0) {
        branches.push([x1, y1, angle - range(.35, .75), len * range(.54, .72), width * .62, depth - 1]);
        branches.push([x1, y1, angle + range(.35, .75), len * range(.52, .7), width * .6, depth - 1]);
        if (rnd() > .55) branches.push([x1, y1, angle + range(-.16, .16), len * .48, width * .52, depth - 1]);
      }
    }
    for (let i = 0; i < 9; i++) {
      const yy = baseY - h * range(.18, .9);
      const side = rnd() < .5 ? -1 : 1;
      branch(x + range(-2, 2), yy, side * range(.38, 1.12) - Math.PI / 2,
        h * range(.18, .36), Math.max(1.2, 3.2 * scale), 2);
    }
    while (branches.length) branch(...branches.pop());
    ctx.restore();
  }
  tree(28, 303, 137, .82);
  tree(118, 295, 101, .68);
  tree(432, 291, 122, .78);
  tree(486, 286, 154, .95);

  // Chimneys behind roof
  function chimney(x, topY, w, h) {
    ctx.fillStyle = "#6c4a3d";
    ctx.fillRect(x, topY, w, h);
    ctx.fillStyle = "#7b5747";
    ctx.fillRect(x + 2, topY + 3, 4, h - 3);
    ctx.strokeStyle = "rgba(54,42,38,.42)";
    ctx.lineWidth = .65;
    for (let y = topY + 10; y < topY + h; y += 9) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
      for (let xx = x + ((Math.round((y - topY) / 9) % 2) * 5); xx < x + w; xx += 11) {
        ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx, y + 9); ctx.stroke();
      }
    }
    path([[x - 3, topY], [x + w + 3, topY], [x + w + 1, topY + 5], [x - 1, topY + 5]]);
    ctx.fillStyle = "#f6f5ef";
    ctx.fill();
    ctx.strokeStyle = "#62544e";
    ctx.lineWidth = 2.2;
    ctx.strokeRect(x - 2, topY - 3, w + 4, 4);
  }
  chimney(178, 172, 24, 82);
  chimney(329, 159, 26, 92);

  // Farmhouse rear wing
  const wingWall = ctx.createLinearGradient(0, 230, 0, 352);
  wingWall.addColorStop(0, "#8f5a45");
  wingWall.addColorStop(1, "#654134");
  ctx.fillStyle = wingWall;
  ctx.fillRect(282, 246, 125, 105);
  ctx.strokeStyle = "#4e3931";
  ctx.lineWidth = 2;
  ctx.strokeRect(282, 246, 125, 105);

  // Main brick wall
  const wall = ctx.createLinearGradient(100, 220, 100, 354);
  wall.addColorStop(0, "#9b624a");
  wall.addColorStop(.5, "#81503d");
  wall.addColorStop(1, "#5f3f34");
  ctx.fillStyle = wall;
  ctx.fillRect(103, 240, 183, 114);

  // Brick courses
  ctx.save();
  ctx.beginPath();
  ctx.rect(103, 240, 183, 114);
  ctx.clip();
  ctx.lineWidth = .58;
  for (let y = 247, row = 0; y < 357; y += 9, row++) {
    ctx.strokeStyle = "rgba(52,38,34,.5)";
    ctx.beginPath(); ctx.moveTo(99, y); ctx.lineTo(290, y); ctx.stroke();
    const offset = (row % 2) ? 7 : 0;
    for (let x = 105 + offset; x < 292; x += 22) {
      ctx.beginPath(); ctx.moveTo(x, y - 8); ctx.lineTo(x, y); ctx.stroke();
    }
  }
  for (let i = 0; i < 130; i++) {
    ctx.fillStyle = `rgba(${rnd() > .5 ? 242 : 48},${rnd() > .5 ? 180 : 35},${rnd() > .5 ? 140 : 31},${range(.04, .15)})`;
    ctx.fillRect(range(105, 284), range(243, 350), range(3, 13), range(.7, 2.1));
  }
  ctx.restore();

  // Roof body
  path([[91, 244], [193, 174], [355, 174], [394, 250], [328, 257], [193, 226], [113, 267]]);
  ctx.fillStyle = "#4d5352";
  ctx.fill();
  ctx.strokeStyle = "#3e4444";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Roof planes
  path([[98, 239], [192, 180], [348, 180], [385, 245], [326, 246], [192, 219], [116, 256]]);
  const roof = ctx.createLinearGradient(0, 174, 0, 258);
  roof.addColorStop(0, "#66706e");
  roof.addColorStop(1, "#3f4646");
  ctx.fillStyle = roof;
  ctx.fill();

  // Shingles
  ctx.save();
  path([[98, 239], [192, 180], [348, 180], [385, 245], [326, 246], [192, 219], [116, 256]]);
  ctx.clip();
  ctx.strokeStyle = "rgba(28,34,35,.3)";
  ctx.lineWidth = .7;
  for (let y = 186; y < 259; y += 7) {
    ctx.beginPath(); ctx.moveTo(85, y); ctx.lineTo(400, y); ctx.stroke();
    for (let x = 110 + ((Math.floor(y / 7) % 2) * 8); x < 395; x += 17) {
      ctx.beginPath(); ctx.moveTo(x, y - 6); ctx.lineTo(x, y); ctx.stroke();
    }
  }
  ctx.restore();

  // Heavy snow cap on roof
  path([
    [88, 239], [190, 168], [351, 168], [373, 190], [389, 240],
    [375, 234], [358, 226], [342, 220], [321, 215], [299, 218],
    [272, 211], [246, 215], [218, 211], [193, 214], [170, 221],
    [147, 235], [124, 239], [109, 250], [94, 252]
  ]);
  const snow = ctx.createLinearGradient(0, 170, 0, 253);
  snow.addColorStop(0, "#fffefd");
  snow.addColorStop(.65, "#edf2f1");
  snow.addColorStop(1, "#d5e1e2");
  ctx.fillStyle = snow;
  ctx.fill();

  // Snow overhangs
  ctx.fillStyle = "#f4f6f3";
  for (let x = 113; x < 280; x += 13) {
    const yy = 242 + (x - 113) * .012;
    path([[x, yy - 3], [x + 15, yy], [x + 12, yy + range(7, 13)]]);
    ctx.fill();
  }
  for (let x = 204; x < 377; x += 14) {
    const yy = 218 + (x - 204) * .27;
    path([[x, yy - 3], [x + 16, yy], [x + 13, yy + range(7, 14)]]);
    ctx.fill();
  }

  // Wing roof and snow
  path([[275, 248], [337, 211], [416, 237], [414, 255], [337, 231], [291, 262]]);
  ctx.fillStyle = "#505958";
  ctx.fill();
  path([[270, 246], [336, 205], [421, 232], [418, 242], [337, 217], [289, 254]]);
  ctx.fillStyle = "#f0f4f2";
  ctx.fill();

  // Door
  ctx.fillStyle = "#4b4038";
  ctx.fillRect(218, 278, 37, 76);
  ctx.fillStyle = "#625047";
  ctx.fillRect(222, 282, 29, 72);
  ctx.strokeStyle = "#332d2a";
  ctx.lineWidth = 2;
  ctx.strokeRect(222, 282, 29, 72);
  ctx.fillStyle = "#b2934d";
  ctx.beginPath(); ctx.arc(246, 320, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(246,247,242,.85)";
  path([[214, 278], [224, 274], [238, 277], [250, 274], [259, 279], [259, 284], [215, 284]]);
  ctx.fill();

  function windowBox(x, y, w, h, snowAmount = 4) {
    ctx.fillStyle = "#e9e7dc";
    ctx.fillRect(x - 4, y - 4, w + 8, h + 8);
    const glass = ctx.createLinearGradient(x, y, x, y + h);
    glass.addColorStop(0, "#a5bac0");
    glass.addColorStop(.5, "#556e78");
    glass.addColorStop(1, "#344e58");
    ctx.fillStyle = glass;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#eef0e9";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h);
    ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(242,236,203,.23)";
    ctx.fillRect(x + 2, y + 2, w * .32, h - 4);
    ctx.fillStyle = "#fafbf7";
    path([[x - 7, y - 5], [x + 3, y - 8], [x + 14, y - 5], [x + 26, y - 8],
          [x + w + 6, y - 5], [x + w + 5, y + snowAmount], [x - 6, y + snowAmount]]);
    ctx.fill();
  }

  windowBox(132, 273, 46, 38, 4);
  windowBox(286, 274, 39, 35, 4);
  windowBox(349, 271, 39, 35, 4);

  // Foundation snow
  path([[94, 345], [111, 342], [139, 349], [177, 344], [213, 351],
        [258, 345], [298, 351], [329, 345], [364, 351], [412, 346],
        [421, 358], [391, 363], [340, 359], [288, 364], [232, 358],
        [180, 365], [133, 359], [91, 364]]);
  ctx.fillStyle = "#f1f4f1";
  ctx.fill();

  // Foreground leafless trees
  tree(68, 391, 184, 1.12);
  tree(472, 379, 197, 1.25);
  tree(14, 378, 118, .78);

  // Fence in front
  fence(8, 366, 116, 344, 8);
  fence(393, 348, 510, 331, 8);

  // Path to house
  ctx.fillStyle = "rgba(181,196,197,.45)";
  path([[215, 354], [258, 354], [287, 512], [169, 512]]);
  ctx.fill();
  ctx.fillStyle = "rgba(247,249,247,.52)";
  path([[211, 354], [222, 357], [187, 512], [163, 512]]);
  ctx.fill();
  path([[255, 354], [266, 354], [303, 512], [278, 512]]);
  ctx.fill();

  // Fine snow texture
  ctx.fillStyle = "#ffffff";
  for (let i = 0; i < 500; i++) {
    const x = rnd() * 512, y = rnd() * 512;
    const r = range(.18, .8);
    ctx.globalAlpha = range(.08, .34);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 246, 170, 256, 246, 390);
  vignette.addColorStop(0, "rgba(255,255,255,0)");
  vignette.addColorStop(.72, "rgba(25,45,53,0)");
  vignette.addColorStop(1, "rgba(25,39,45,.22)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  await new Promise(resolve => requestAnimationFrame(resolve));
}