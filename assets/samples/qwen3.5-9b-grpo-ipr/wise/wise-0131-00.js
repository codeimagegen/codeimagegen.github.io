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

  let seed = 1739;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
  }

  function ellipse(x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function branch(points, width, color, shadow) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (shadow) {
      ctx.beginPath();
      ctx.moveTo(points[0][0] + 2, points[0][1] + 3);
      for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0] + 2, points[i][1] + 3);
      ctx.strokeStyle = shadow;
      ctx.lineWidth = width + 2;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, "#9fc8d2");
  sky.addColorStop(.48, "#e6d6a6");
  sky.addColorStop(.74, "#d7ad6e");
  sky.addColorStop(1, "#b37c48");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // Atmospheric haze
  const haze = ctx.createRadialGradient(259, 170, 5, 259, 170, 270);
  haze.addColorStop(0, "rgba(255,242,195,.84)");
  haze.addColorStop(.42, "rgba(255,232,177,.25)");
  haze.addColorStop(1, "rgba(255,225,171,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, 512, 390);

  // sun
  const sun = ctx.createRadialGradient(405, 94, 3, 405, 94, 58);
  sun.addColorStop(0, "rgba(255,250,214,.98)");
  sun.addColorStop(.32, "rgba(255,239,181,.72)");
  sun.addColorStop(1, "rgba(255,223,157,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(335, 24, 145, 145);
  ellipse(405, 94, 17, 17, "rgba(255,249,207,.86)");

  // distant hills
  path([[0, 287], [56, 249], [107, 264], [164, 221], [219, 253], [284, 215], [355, 250], [418, 224], [512, 265], [512, 350], [0, 350]], "#82956c");
  path([[0, 310], [77, 285], [144, 294], [214, 268], [291, 294], [368, 268], [430, 291], [512, 275], [512, 359], [0, 359]], "#617754");

  // distant olive groves
  for (let row = 0; row < 5; row++) {
    const yy = 286 + row * 13;
    const offset = row % 2 ? -26 : 0;
    for (let x = -15 + offset; x < 530; x += 22 + row * 3) {
      const h = 7 + rnd() * 7;
      ctx.fillStyle = row < 2 ? "rgba(49,74,39,.62)" : "rgba(56,77,40,.75)";
      ellipse(x, yy - 2, 8 + rnd() * 3, h, ctx.fillStyle);
    }
  }

  // foreground earth
  const ground = ctx.createLinearGradient(0, 320, 0, 512);
  ground.addColorStop(0, "#9b7343");
  ground.addColorStop(1, "#5b402a");
  path([[0, 326], [78, 318], [145, 329], [228, 317], [306, 328], [395, 312], [512, 327], [512, 512], [0, 512]], ground);

  // soil texture
  for (let i = 0; i < 1250; i++) {
    const x = rnd() * 512;
    const y = 323 + rnd() * 189;
    const a = .06 + rnd() * .17;
    ctx.fillStyle = rnd() > .55 ? `rgba(231,183,103,${a})` : `rgba(46,35,24,${a})`;
    ctx.fillRect(x, y, 0.5 + rnd() * 1.5, 0.5 + rnd() * 1.8);
  }

  // ancient path
  ctx.beginPath();
  ctx.moveTo(276, 318);
  ctx.bezierCurveTo(296, 365, 274, 416, 344, 512);
  ctx.lineTo(490, 512);
  ctx.bezierCurveTo(413, 420, 377, 362, 342, 318);
  ctx.closePath();
  const trail = ctx.createLinearGradient(0, 318, 0, 512);
  trail.addColorStop(0, "#d8ad6d");
  trail.addColorStop(1, "#b88854");
  ctx.fillStyle = trail;
  ctx.fill();

  for (let i = 0; i < 75; i++) {
    const y = 332 + rnd() * 177;
    const center = 286 + (y - 318) * .32 + rnd() * 42;
    const x = center + (rnd() - .5) * (80 + (y - 330) * .48);
    ellipse(x, y, 1 + rnd() * 4, .5 + rnd() * 1.5, `rgba(117,79,45,${.1 + rnd() * .15})`);
  }

  // tree shadow
  ctx.save();
  ctx.filter = "blur(7px)";
  ellipse(148, 466, 139, 25, "rgba(34,27,20,.38)");
  ctx.restore();

  // olive leaves behind crown
  for (let i = 0; i < 310; i++) {
    const a = rnd() * Math.PI * 2;
    const radius = Math.pow(rnd(), .58);
    const cx = 192, cy = 184;
    const x = cx + Math.cos(a) * radius * 165;
    const y = cy + Math.sin(a) * radius * 87;
    if (x > 35 && x < 354 && y > 86 && y < 287) {
      const leaf = rnd();
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a + (rnd() - .5) * 1.3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(5, -5, 12 + rnd() * 7, 0);
      ctx.quadraticCurveTo(5, 6, 0, 0);
      ctx.fillStyle = leaf < .5 ? "#315d35" : leaf < .83 ? "#4f793d" : "#718344";
      ctx.fill();
      ctx.strokeStyle = "rgba(25,56,29,.34)";
      ctx.lineWidth = .45;
      ctx.stroke();
      ctx.restore();
    }
  }

  // trunk base
  const barkBase = ctx.createLinearGradient(86, 250, 214, 464);
  barkBase.addColorStop(0, "#63412a");
  barkBase.addColorStop(.3, "#8a603b");
  barkBase.addColorStop(.7, "#69442d");
  barkBase.addColorStop(1, "#4c3327");
  path([[105, 314], [116, 282], [132, 271], [157, 267], [179, 278], [191, 318], [211, 401], [198, 461], [168, 478], [129, 467], [107, 414]], barkBase);

  // trunk highlights and fissures
  for (let i = 0; i < 48; i++) {
    const y = 286 + rnd() * 178;
    const x = lerp(113, 202, (y - 280) / 192) + (rnd() - .5) * 20;
    const len = 5 + rnd() * 24;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rnd() - .5) * 11, y + len * .45, x + (rnd() - .5) * 16, y + len);
    ctx.strokeStyle = rnd() > .48 ? "rgba(199,142,82,.40)" : "rgba(39,27,21,.43)";
    ctx.lineWidth = .7 + rnd() * 2.2;
    ctx.stroke();
  }

  // major branches
  branch([[158, 307], [148, 243], [137, 191], [130, 143]], 21, "#5a3927", "#30241e");
  branch([[161, 314], [185, 250], [204, 191], [217, 143]], 18, "#61402a", "#33261e");
  branch([[150, 273], [111, 230], [64, 187], [35, 160]], 14, "#68452d", "#33271f");
  branch([[182, 277], [224, 225], [282, 188], [349, 163]], 13, "#62412b", "#32261e");
  branch([[139, 224], [102, 191], [94, 148], [104, 112]], 10, "#725037", "#34271f");
  branch([[178, 229], [207, 178], [241, 132], [273, 99]], 9, "#725037", "#34271f");
  branch([[202, 267], [252, 267], [314, 274], [372, 291]], 8, "#704c32", "#392b20");

  // twig network
  const twigs = [];
  for (const origin of [[129,159],[146,184],[111,177],[217,145],[239,132],[275,101],[102,112],[286,176]]) {
    for (let i = 0; i < 7; i++) {
      twigs.push([origin[0] + (rnd() - .5) * 45, origin[1] - rnd() * 47, origin[0] + (rnd() - .5) * 65, origin[1] - (24 + rnd() * 58)]);
    }
  }
  twigs.forEach(t => branch([t[0], t[1], t[2], t[3]], 1.3 + rnd() * 2, "#60432e", "rgba(42,30,23,.7)"));

  // crown foliage clusters
  const crownData = [
    [82,164,72,45],[126,119,77,53],[184,103,85,57],[247,115,81,54],
    [300,137,75,51],[347,170,55,43],[43,211,49,39],[100,207,64,42],
    [165,186,77,49],[234,179,85,48],[307,198,72,44],[365,215,47,36]
  ];
  crownData.forEach(([x, y, rx, ry]) => {
    for (let j = 0; j < 16; j++) {
      const a = rnd() * Math.PI * 2;
      const r = Math.sqrt(rnd());
      ellipse(x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r, rx * (.38 + rnd() * .26), ry * (.32 + rnd() * .23),
        rnd() < .5 ? "rgba(48,82,37,.96)" : "rgba(74,101,43,.94)");
    }
  });

  // olive fruit
  for (let i = 0; i < 330; i++) {
    const a = rnd() * Math.PI * 2;
    const rr = Math.pow(rnd(), .56);
    const x = 192 + Math.cos(a) * 158 * rr;
    const y = 184 + Math.sin(a) * 77 * rr;
    if (x < 25 || x > 360 || y < 82 || y > 274) continue;
    const r = .9 + rnd() * 2.2;
    ellipse(x, y, r, r, rnd() < .25 ? "#d3b86d" : rnd() < .52 ? "#59753c" : "#315c34");
    ellipse(x - .45, y - .7, r * .28, r * .3, "rgba(213,221,145,.52)");
  }

  // roots
  ctx.lineCap = "round";
  branch([[162,451],[129,470],[78,476]], 10, "#573827", "#32241d");
  branch([[185,453],[224,474],[282,481]], 10, "#593a28", "#32241d");
  branch([[150,459],[134,491],[91,499]], 7, "#60402a", "#32241d");
  branch([[191,461],[221,493],[241,505]], 7, "#5a3c29", "#32241d");

  // foreground plants
  for (let i = 0; i < 70; i++) {
    const x = rnd() * 512;
    const y = 444 + rnd() * 68;
    ctx.strokeStyle = rnd() > .5 ? "#788242" : "#4d713a";
    ctx.lineWidth = .8 + rnd() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y + 8);
    ctx.quadraticCurveTo(x + (rnd() - .5) * 8, y - 4, x + (rnd() - .5) * 12, y - 11 - rnd() * 8);
    ctx.stroke();
  }

  // warm light overlay
  const light = ctx.createLinearGradient(0, 0, 512, 512);
  light.addColorStop(0, "rgba(255,231,166,.12)");
  light.addColorStop(.7, "rgba(255,199,103,0)");
  light.addColorStop(1, "rgba(69,39,18,.13)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 512, 512);

  // subtle vignette
  const vignette = ctx.createRadialGradient(256, 235, 185, 256, 240, 390);
  vignette.addColorStop(.68, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(33,21,15,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}