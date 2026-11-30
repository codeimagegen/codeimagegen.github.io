async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    width: "512px",
    height: "512px",
    background: "#e8c967"
  });

  const canvas = document.createElement("canvas");
  const dpr = Math.max(2, window.devicePixelRatio || 1);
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
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const TAU = Math.PI * 2;

  function ellipse(x, y, rx, ry, fill, stroke, lineWidth = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.lineWidth = lineWidth;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  }

  function path(points, fill, stroke, width = 1, close = true) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    if (close) ctx.closePath();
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

  function line(points, color, width) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 350);
  sky.addColorStop(0, "#88cce5");
  sky.addColorStop(0.55, "#d8e6c7");
  sky.addColorStop(1, "#e8c76b");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 350);

  // Sun and atmospheric glow
  const sunGlow = ctx.createRadialGradient(429, 75, 4, 429, 75, 63);
  sunGlow.addColorStop(0, "rgba(255,247,190,.95)");
  sunGlow.addColorStop(0.2, "rgba(255,235,137,.65)");
  sunGlow.addColorStop(1, "rgba(255,225,120,0)");
  ctx.fillStyle = sunGlow;
  ctx.fillRect(360, 5, 140, 140);
  ellipse(429, 75, 25, 25, "rgba(255,239,164,.88)");

  // Distant hills
  ctx.beginPath();
  ctx.moveTo(0, 226);
  ctx.bezierCurveTo(68, 180, 119, 220, 177, 189);
  ctx.bezierCurveTo(247, 150, 297, 220, 365, 181);
  ctx.bezierCurveTo(424, 148, 470, 191, 512, 167);
  ctx.lineTo(512, 315);
  ctx.lineTo(0, 315);
  ctx.closePath();
  ctx.fillStyle = "#9ba969";
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, 254);
  ctx.bezierCurveTo(83, 210, 145, 259, 213, 218);
  ctx.bezierCurveTo(293, 180, 337, 259, 421, 215);
  ctx.bezierCurveTo(455, 197, 483, 215, 512, 201);
  ctx.lineTo(512, 340);
  ctx.lineTo(0, 340);
  ctx.closePath();
  ctx.fillStyle = "#738650";
  ctx.fill();

  // Acacia trees in the distance
  function tree(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = "#594d31";
    ctx.beginPath();
    ctx.moveTo(-3, 45);
    ctx.quadraticCurveTo(-1, 18, -9, 0);
    ctx.lineTo(-4, 0);
    ctx.quadraticCurveTo(2, 18, 3, 45);
    ctx.closePath();
    ctx.fill();
    line([[-5, 10], [-20, -2]], "#594d31", 3);
    line([[0, 17], [19, 0]], "#594d31", 3);
    const crowns = [
      [-21, -5, 25, 8], [2, -10, 31, 10], [27, -3, 23, 8],
      [-5, -19, 27, 9]
    ];
    crowns.forEach(c => ellipse(c[0], c[1], c[2], c[3], "#48582f"));
    ctx.restore();
  }
  tree(43, 230, 0.65);
  tree(458, 225, 0.72);
  tree(294, 235, 0.4);

  // Ground
  const ground = ctx.createLinearGradient(0, 280, 0, 512);
  ground.addColorStop(0, "#b7a64d");
  ground.addColorStop(0.5, "#c69d3e");
  ground.addColorStop(1, "#9b6f2e");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 270, 512, 242);

  // Ground texture
  let seed = 24719;
  function rand() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  for (let i = 0; i < 950; i++) {
    const x = rand() * 512;
    const y = 272 + rand() * 240;
    const depth = (y - 270) / 242;
    const len = 1 + depth * 7 * rand();
    ctx.strokeStyle = rand() > 0.5
      ? `rgba(77,73,28,${0.08 + depth * 0.18})`
      : `rgba(239,196,74,${0.08 + depth * 0.17})`;
    ctx.lineWidth = 0.45 + depth * 0.75;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - .5) * 3, y - len);
    ctx.stroke();
  }

  function drawAnimalShadow(x, y, rx, ry, alpha = .2) {
    const g = ctx.createRadialGradient(x, y, 2, x, y, rx);
    g.addColorStop(0, `rgba(44,28,12,${alpha})`);
    g.addColorStop(1, "rgba(44,28,12,0)");
    ctx.save();
    ctx.scale(1, ry / rx);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y * rx / ry, rx, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function drawZebra(x, y, s, facing = 1) {
    drawAnimalShadow(x, y + 30 * s, 65 * s, 13 * s, .25);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s * facing, s);

    const yellow = "#e3b928";
    const yellowLight = "#f1cf42";
    const yellowDark = "#bd8e14";
    const dark = "#30271d";
    const outline = "#4a391e";

    // Tail behind body
    line([[-53, -14], [-72, -26], [-77, -12]], outline, 3);
    ellipse(-78, -10, 4, 8, dark);

    // Far legs
    path([[-38, 12], [-26, 13], [-27, 48], [-32, 68], [-39, 68], [-37, 46]],
      yellowDark, outline, 1.4);
    path([[24, 11], [36, 8], [37, 42], [45, 62], [40, 67], [31, 48]],
      yellowDark, outline, 1.4);
    path([[-34, 30], [-28, 35], [-28, 46], [-37, 43]], dark);
    path([[33, 27], [38, 30], [39, 42], [33, 40]], dark);
    path([[-39, 67], [-31, 67], [-30, 72], [-41, 72]], dark);
    path([[40, 63], [46, 62], [47, 67], [39, 69]], dark);

    // Body
    const bodyGradient = ctx.createLinearGradient(0, -35, 0, 30);
    bodyGradient.addColorStop(0, yellowLight);
    bodyGradient.addColorStop(.5, yellow);
    bodyGradient.addColorStop(1, yellowDark);
    ellipse(-10, -8, 55, 30, bodyGradient, outline, 1.7);

    // Body stripes, clipped to body
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(-10, -8, 53.5, 28.5, 0, 0, TAU);
    ctx.clip();
    const bodyStripes = [
      [-54, -29, -44, -7, -51, 15],
      [-40, -36, -30, -11, -38, 22],
      [-24, -38, -14, -10, -21, 24],
      [-7, -39, 2, -10, -3, 24],
      [10, -35, 18, -8, 14, 22],
      [27, -31, 33, -5, 30, 17],
      [43, -24, 47, -4, 43, 12]
    ];
    bodyStripes.forEach((q, i) => {
      ctx.beginPath();
      ctx.moveTo(q[0], q[1]);
      ctx.bezierCurveTo(q[0] + 7, q[1] + 8, q[2] - 5, q[3] - 2, q[2], q[3]);
      ctx.bezierCurveTo(q[2] + 2, q[3] + 5, q[4] + 2, q[5] - 5, q[4], q[5]);
      ctx.lineWidth = i % 2 ? 5.5 : 4.2;
      ctx.strokeStyle = dark;
      ctx.stroke();
    });
    ctx.restore();

    // Near legs
    path([[-48, 7], [-35, 10], [-40, 42], [-45, 68], [-53, 68], [-50, 40]],
      yellow, outline, 1.5);
    path([[12, 10], [26, 11], [21, 40], [18, 68], [10, 68], [12, 39]],
      yellow, outline, 1.5);

    [[-46, 23, -39, 26], [-48, 39, -41, 42], [14, 24, 22, 27], [12, 41, 20, 44]]
      .forEach(q => line([[q[0], q[1]], [q[2], q[3]]], dark, 4));
    path([[-53, 67], [-44, 67], [-43, 73], [-54, 73]], dark);
    path([[10, 67], [19, 67], [20, 73], [9, 73]], dark);

    // Neck
    path([[31, -26], [48, -52], [57, -79], [72, -73], [61, -37], [50, -7], [33, 5]],
      yellow, outline, 1.7);
    line([[39, -31], [54, -27]], dark, 5);
    line([[46, -44], [61, -39]], dark, 5);
    line([[51, -57], [66, -50]], dark, 4.5);
    line([[56, -69], [70, -62]], dark, 4);

    // Mane
    path([[39, -39], [43, -51], [46, -47], [48, -61], [51, -56], [54, -72],
          [57, -66], [62, -80], [66, -72], [58, -42]],
      dark, null);

    // Head and muzzle
    path([[55, -80], [68, -88], [84, -84], [91, -74], [81, -66],
          [67, -65], [57, -70]], yellowLight, outline, 1.6);
    path([[81, -80], [97, -76], [101, -68], [92, -61], [79, -66]],
      yellowDark, outline, 1.4);
    ellipse(95, -70, 2.2, 1.7, "#17130e");

    // Ears
    path([[60, -84], [53, -100], [65, -92], [68, -84]], yellow, outline, 1.3);
    path([[73, -86], [80, -99], [81, -84]], yellow, outline, 1.3);
    line([[58, -96], [64, -88]], dark, 2);

    // Facial stripes and eye
    line([[67, -87], [70, -76]], dark, 3.5);
    line([[77, -85], [79, -75]], dark, 3);
    line([[83, -81], [86, -73]], dark, 2.7);
    ellipse(73, -80, 2.3, 2.1, "#130f0c");
    ellipse(73.7, -80.7, .65, .65, "#fff9cf");

    ctx.restore();
  }

  function drawDog(x, y, s, facing = 1) {
    drawAnimalShadow(x, y + 23 * s, 52 * s, 13 * s, .28);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s * facing, s);

    const fur = "#e1b22a";
    const light = "#efcc4c";
    const shade = "#bd851b";
    const dark = "#4b3520";

    // Tail
    ctx.beginPath();
    ctx.moveTo(-41, -15);
    ctx.bezierCurveTo(-65, -34, -69, -53, -58, -57);
    ctx.bezierCurveTo(-59, -43, -45, -39, -34, -25);
    ctx.lineWidth = 9;
    ctx.strokeStyle = fur;
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = dark;
    ctx.stroke();

    // Rear legs
    path([[-31, 7], [-18, 9], [-24, 39], [-34, 59], [-42, 58], [-34, 32]],
      shade, dark, 1.4);
    path([[17, 8], [29, 6], [31, 35], [39, 57], [31, 59], [22, 39]],
      shade, dark, 1.4);

    // Body
    const dg = ctx.createLinearGradient(0, -28, 0, 22);
    dg.addColorStop(0, light);
    dg.addColorStop(.55, fur);
    dg.addColorStop(1, shade);
    ellipse(-7, -6, 43, 28, dg, dark, 1.7);
    ellipse(-19, -13, 24, 15, "rgba(249,218,95,.24)");

    // Front chest and neck
    path([[22, -25], [39, -35], [52, -21], [45, 4], [34, 20], [20, 11]],
      fur, dark, 1.6);
    path([[29, -14], [38, -12], [36, 10], [28, 9]], "rgba(244,211,82,.55)");

    // Near legs
    path([[-25, 9], [-10, 11], [-14, 39], [-18, 59], [-27, 59], [-25, 34]],
      fur, dark, 1.5);
    path([[24, 8], [37, 7], [37, 35], [34, 59], [25, 59], [27, 34]],
      fur, dark, 1.5);
    path([[-28, 57], [-17, 57], [-14, 62], [-30, 62]], dark);
    path([[24, 57], [35, 57], [39, 62], [23, 62]], dark);

    // Head
    path([[34, -34], [45, -48], [64, -47], [76, -34], [73, -17],
          [62, -8], [45, -12], [36, -22]],
      light, dark, 1.7);

    // Ears
    path([[40, -42], [34, -68], [51, -50], [50, -40]], shade, dark, 1.4);
    path([[59, -48], [72, -65], [70, -40]], shade, dark, 1.4);
    path([[39, -61], [47, -49], [41, -48]], "#785021");

    // Muzzle
    path([[62, -31], [83, -27], [88, -18], [79, -10], [61, -13], [56, -22]],
      "#d8a331", dark, 1.4);
    ellipse(84, -21, 4.3, 3.4, "#2c2119");
    ctx.beginPath();
    ctx.arc(74, -15, 7, .15, 1.85);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // Eye and eyebrow
    ellipse(59, -34, 3, 2.6, "#201712");
    ellipse(60, -35, .8, .8, "#fff8d3");
    line([[53, -39], [62, -40]], "#80591e", 2);

    // Fur accents
    line([[-37, -18], [-45, -7]], "#b7801d", 2);
    line([[-33, -23], [-42, -18]], "#b7801d", 2);
    line([[9, 17], [14, 7]], "#a97419", 2);

    ctx.restore();
  }

  // Five zebras, arranged in depth
  drawZebra(88, 244, 0.56, 1);
  drawZebra(218, 225, 0.52, -1);
  drawZebra(381, 245, 0.58, 1);
  drawZebra(133, 341, 0.82, -1);
  drawZebra(337, 333, 0.80, 1);

  // Foreground grasses partially hide feet
  for (let i = 0; i < 140; i++) {
    const x = rand() * 512;
    const y = 360 + rand() * 152;
    const h = 4 + rand() * 17;
    ctx.strokeStyle = rand() > .45 ? "rgba(79,72,24,.42)" : "rgba(221,169,47,.45)";
    ctx.lineWidth = .7 + rand() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rand() - .5) * 5, y - h * .55, x + (rand() - .5) * 7, y - h);
    ctx.stroke();
  }

  // Two yellow dogs in the foreground
  drawDog(185, 430, 0.91, 1);
  drawDog(387, 423, 1.0, -1);

  // Fine warm foreground haze
  const haze = ctx.createLinearGradient(0, 410, 0, 512);
  haze.addColorStop(0, "rgba(242,191,64,0)");
  haze.addColorStop(1, "rgba(104,62,20,.13)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 400, 512, 112);
}