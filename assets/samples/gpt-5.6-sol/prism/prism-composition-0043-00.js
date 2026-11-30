async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    width: "512px",
    height: "512px",
    background: "#8fa9b3"
  });

  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.setAttribute("aria-label", "Arctic Spas hot tub on a wooden deck overlooking a forested mountain lake");
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 748392;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  function path(points, close = true) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    if (close) ctx.closePath();
  }

  function fillPoly(points, fill, stroke, width = 1) {
    path(points);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  function ellipse(x, y, rx, ry, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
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

  function cloud(x, y, sx, sy, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.filter = "blur(5px)";
    const g = ctx.createRadialGradient(x, y, 3, x, y, 49 * sx);
    g.addColorStop(0, "rgba(255,255,255,.96)");
    g.addColorStop(.68, "rgba(245,248,246,.82)");
    g.addColorStop(1, "rgba(220,229,229,0)");
    ctx.fillStyle = g;
    const blobs = [
      [0, 0, 52, 18], [-33, 6, 38, 14], [31, 8, 43, 15],
      [-13, -11, 29, 17], [18, -8, 32, 19]
    ];
    for (const b of blobs) {
      ctx.beginPath();
      ctx.ellipse(x + b[0] * sx, y + b[1] * sy, b[2] * sx, b[3] * sy, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function pine(x, y, h, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    const w = h * .23;
    ctx.fillRect(x - h * .018, y - h * .18, h * .036, h * .2);
    for (let i = 0; i < 5; i++) {
      const yy = y - h + i * h * .155;
      const ww = w * (.42 + i * .16);
      ctx.beginPath();
      ctx.moveTo(x, yy);
      ctx.lineTo(x - ww, yy + h * .32);
      ctx.lineTo(x + ww, yy + h * .32);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // Sky
  let grad = ctx.createLinearGradient(0, 0, 0, 255);
  grad.addColorStop(0, "#7096aa");
  grad.addColorStop(.42, "#a9c3ca");
  grad.addColorStop(.76, "#d3d9d2");
  grad.addColorStop(1, "#e4ded0");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 260);

  // Soft sunlight
  const sun = ctx.createRadialGradient(388, 82, 3, 388, 82, 103);
  sun.addColorStop(0, "rgba(255,248,214,.72)");
  sun.addColorStop(.3, "rgba(255,241,205,.22)");
  sun.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(280, 0, 232, 205);

  cloud(75, 64, 1.15, 1, .66);
  cloud(224, 96, .88, .78, .5);
  cloud(417, 49, 1.13, .9, .63);
  cloud(340, 126, .65, .65, .35);

  // Distant mountains
  grad = ctx.createLinearGradient(0, 105, 0, 230);
  grad.addColorStop(0, "#7c9094");
  grad.addColorStop(1, "#a9b4ae");
  fillPoly([
    [0, 191], [40, 172], [72, 151], [99, 163], [143, 122], [181, 159],
    [215, 137], [255, 181], [303, 139], [338, 161], [371, 112],
    [405, 156], [440, 134], [479, 177], [512, 159], [512, 240], [0, 240]
  ], grad);

  // Snow traces
  ctx.fillStyle = "rgba(231,234,226,.65)";
  fillPoly([[123,143],[143,122],[162,145],[150,139],[142,150],[137,136]], ctx.fillStyle);
  fillPoly([[354,136],[371,112],[390,141],[379,134],[370,144],[365,129]], ctx.fillStyle);
  fillPoly([[290,156],[303,139],[318,158],[307,152],[301,160]], "rgba(235,237,231,.55)");

  // Secondary foothills
  grad = ctx.createLinearGradient(0, 163, 0, 254);
  grad.addColorStop(0, "#526e6d");
  grad.addColorStop(1, "#748780");
  fillPoly([
    [0, 211], [51, 179], [105, 188], [146, 170], [198, 204],
    [249, 181], [300, 213], [351, 167], [402, 197], [454, 174],
    [512, 207], [512, 273], [0, 273]
  ], grad);

  // Lake
  grad = ctx.createLinearGradient(0, 198, 0, 342);
  grad.addColorStop(0, "#a9bdba");
  grad.addColorStop(.3, "#789b99");
  grad.addColorStop(.72, "#4f7778");
  grad.addColorStop(1, "#405f61");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 204, 512, 143);

  // Mountain reflections
  ctx.save();
  ctx.globalAlpha = .13;
  fillPoly([[0,204],[65,234],[110,217],[164,258],[216,219],[266,259],[321,216],[367,263],[422,218],[512,252],[512,306],[0,306]], "#d9e2dc");
  ctx.restore();

  // Lake horizontal glints
  for (let i = 0; i < 115; i++) {
    const y = 212 + rand() * 117;
    const x = rand() * 512;
    const w = 4 + rand() * 32 * (y / 330);
    ctx.strokeStyle = rand() > .47
      ? `rgba(220,231,220,${.04 + rand() * .15})`
      : `rgba(26,71,76,${.04 + rand() * .12})`;
    ctx.lineWidth = .45 + rand() * .75;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(Math.min(512, x + w), y + (rand() - .5) * .8);
    ctx.stroke();
  }

  // Far shoreline
  ctx.fillStyle = "#344f49";
  ctx.fillRect(0, 201, 512, 5);
  for (let i = 0; i < 95; i++) {
    const x = i * 5.6 + rand() * 4;
    pine(x, 205, 10 + rand() * 28, rand() > .5 ? "#294941" : "#38594e", .9);
  }

  // Forested valley sides
  grad = ctx.createLinearGradient(0, 190, 155, 340);
  grad.addColorStop(0, "#2f5148");
  grad.addColorStop(1, "#182f2d");
  fillPoly([[0,164],[48,185],[92,215],[132,260],[173,333],[0,358]], grad);
  grad = ctx.createLinearGradient(512, 177, 380, 341);
  grad.addColorStop(0, "#31544b");
  grad.addColorStop(1, "#172f2c");
  fillPoly([[512,171],[475,199],[438,238],[412,277],[385,338],[512,360]], grad);

  for (let i = 0; i < 85; i++) {
    const side = rand() > .49;
    const x = side ? rand() * 154 : 512 - rand() * 130;
    const base = 205 + rand() * 140;
    const h = 18 + rand() * 54;
    pine(x, base, h, rand() > .45 ? "#173b34" : "#285047", .68 + rand() * .27);
  }

  // Deck base
  grad = ctx.createLinearGradient(0, 314, 0, 512);
  grad.addColorStop(0, "#886347");
  grad.addColorStop(.34, "#745039");
  grad.addColorStop(1, "#493023");
  fillPoly([[0,337],[512,328],[512,512],[0,512]], grad);

  // Deck boards converging to horizon
  ctx.lineCap = "round";
  for (let x = -110; x <= 620; x += 38) {
    const topX = 255 + (x - 255) * .48;
    ctx.strokeStyle = "rgba(43,27,20,.5)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(topX, 328);
    ctx.lineTo(x, 512);
    ctx.stroke();
    ctx.strokeStyle = "rgba(190,139,93,.18)";
    ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.moveTo(topX + 2, 328);
    ctx.lineTo(x + 3, 512);
    ctx.stroke();
  }

  // Board seams and wood grain
  for (let y = 352; y < 512; y += 25) {
    ctx.strokeStyle = "rgba(47,29,21,.5)";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y - 4);
    ctx.stroke();
  }
  for (let i = 0; i < 100; i++) {
    const y = 340 + rand() * 170;
    const x = rand() * 512;
    ctx.strokeStyle = `rgba(${rand() > .5 ? "228,168,112" : "48,29,20"},${.05 + rand() * .12})`;
    ctx.lineWidth = .5 + rand();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + 10, y - 1, x + 23, y + 2, x + 36 + rand() * 25, y);
    ctx.stroke();
  }

  // Tub cast shadow
  ctx.save();
  ctx.filter = "blur(13px)";
  ellipse(273, 451, 201, 46, "rgba(15,18,17,.55)");
  ctx.restore();

  // Spa cabinet body
  grad = ctx.createLinearGradient(0, 344, 0, 476);
  grad.addColorStop(0, "#714429");
  grad.addColorStop(.5, "#5b321f");
  grad.addColorStop(1, "#321c14");
  fillPoly([
    [91, 337], [129, 365], [431, 371], [463, 339],
    [450, 446], [423, 471], [135, 473], [91, 441]
  ], grad, "#2c1c17", 1.5);

  // Cabinet side facets
  fillPoly([[91,337],[129,365],[135,473],[91,441]], "#45291e");
  fillPoly([[431,371],[463,339],[450,446],[423,471]], "#3a251c");
  fillPoly([[135,462],[423,460],[423,471],[135,473]], "rgba(24,15,12,.45)");

  // Vertical cedar slats
  for (let x = 136; x < 425; x += 14) {
    const t = (x - 136) / 289;
    const yTop = lerp(365, 371, t);
    const yBot = lerp(473, 471, t);
    const hue = 47 + Math.floor(rand() * 22);
    const g = ctx.createLinearGradient(x, 0, x + 12, 0);
    g.addColorStop(0, `rgba(${hue + 30},${hue},${Math.max(20, hue - 19)},.35)`);
    g.addColorStop(.52, "rgba(194,112,61,.12)");
    g.addColorStop(1, "rgba(27,15,11,.28)");
    ctx.fillStyle = g;
    ctx.fillRect(x, yTop, 12.5, yBot - yTop);
    ctx.strokeStyle = "rgba(29,16,12,.45)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, yTop);
    ctx.lineTo(x, yBot);
    ctx.stroke();

    if (rand() > .35) {
      ctx.strokeStyle = "rgba(223,141,82,.12)";
      ctx.beginPath();
      const yy = yTop + 8 + rand() * (yBot - yTop - 15);
      ctx.moveTo(x + 2, yy);
      ctx.bezierCurveTo(x + 5, yy - 2, x + 7, yy + 3, x + 11, yy);
      ctx.stroke();
    }
  }

  // Left slat seams
  for (let i = 1; i < 5; i++) {
    const t = i / 5;
    ctx.strokeStyle = "rgba(26,15,12,.55)";
    ctx.beginPath();
    ctx.moveTo(lerp(91,129,t), lerp(337,365,t));
    ctx.lineTo(lerp(91,135,t), lerp(441,473,t));
    ctx.stroke();
  }

  // Tub upper shell / rim
  grad = ctx.createLinearGradient(0, 278, 0, 384);
  grad.addColorStop(0, "#d6d1c4");
  grad.addColorStop(.3, "#aaa89f");
  grad.addColorStop(.72, "#706e68");
  grad.addColorStop(1, "#41413e");
  ctx.beginPath();
  ctx.moveTo(90, 333);
  ctx.bezierCurveTo(95, 313, 113, 291, 137, 280);
  ctx.bezierCurveTo(202, 269, 359, 274, 414, 290);
  ctx.bezierCurveTo(438, 298, 458, 317, 464, 335);
  ctx.bezierCurveTo(456, 354, 445, 369, 427, 379);
  ctx.bezierCurveTo(352, 389, 188, 386, 126, 374);
  ctx.bezierCurveTo(106, 365, 95, 350, 90, 333);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = "#303432";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Brushed shell speckles
  ctx.save();
  ctx.globalAlpha = .22;
  for (let i = 0; i < 320; i++) {
    const x = 94 + rand() * 365;
    const y = 281 + rand() * 100;
    ctx.fillStyle = rand() > .45 ? "#f5f2e8" : "#454846";
    ctx.fillRect(x, y, .45 + rand(), .45 + rand());
  }
  ctx.restore();

  // Inner basin and water
  ctx.beginPath();
  ctx.moveTo(113, 329);
  ctx.bezierCurveTo(120, 310, 141, 296, 166, 289);
  ctx.bezierCurveTo(234, 280, 353, 284, 407, 299);
  ctx.bezierCurveTo(428, 306, 443, 319, 445, 333);
  ctx.bezierCurveTo(439, 347, 424, 357, 403, 363);
  ctx.bezierCurveTo(333, 373, 201, 369, 146, 359);
  ctx.bezierCurveTo(126, 353, 115, 342, 113, 329);
  ctx.closePath();
  grad = ctx.createLinearGradient(0, 291, 0, 370);
  grad.addColorStop(0, "#4d8790");
  grad.addColorStop(.42, "#276b77");
  grad.addColorStop(1, "#174955");
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = "rgba(15,47,53,.8)";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Seats visible beneath the water
  ctx.save();
  ctx.globalAlpha = .32;
  fillPoly([[131,318],[171,300],[197,300],[182,326],[138,341]], "#d6d8cf");
  fillPoly([[368,298],[407,306],[427,326],[391,337],[361,321]], "#d4d7cf");
  fillPoly([[165,347],[207,329],[350,331],[395,354],[350,364],[202,361]], "#bfc9c5");
  ctx.restore();

  // Water reflection
  const waterGlow = ctx.createRadialGradient(308, 307, 6, 308, 307, 142);
  waterGlow.addColorStop(0, "rgba(215,235,229,.39)");
  waterGlow.addColorStop(.48, "rgba(126,189,193,.16)");
  waterGlow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = waterGlow;
  ctx.fillRect(113, 283, 333, 87);

  // Water ripples
  for (let i = 0; i < 42; i++) {
    const x = 140 + rand() * 275;
    const y = 300 + rand() * 55;
    const rx = 5 + rand() * 22;
    ctx.strokeStyle = rand() > .4
      ? `rgba(213,242,238,${.08 + rand() * .23})`
      : `rgba(8,63,72,${.11 + rand() * .2})`;
    ctx.lineWidth = .7 + rand();
    ctx.beginPath();
    ctx.ellipse(x, y, rx, rx * .19, (rand() - .5) * .08, 0, Math.PI * (1.1 + rand() * .7));
    ctx.stroke();
  }

  // Jets and bubbles
  const jets = [
    [156,318],[181,304],[219,298],[263,296],[313,297],[363,302],[402,316],
    [148,340],[190,350],[235,354],[290,355],[344,353],[394,341]
  ];
  for (const [x, y] of jets) {
    ellipse(x, y, 3.2, 1.8, "rgba(221,230,223,.5)", "rgba(24,75,81,.7)", .8);
    ellipse(x - .7, y - .5, .8, .45, "rgba(255,255,255,.65)");
  }
  for (let i = 0; i < 55; i++) {
    const x = 144 + rand() * 269;
    const y = 298 + rand() * 59;
    const r = .45 + rand() * 1.8;
    ellipse(x, y, r, r * .57, `rgba(235,249,244,${.2 + rand() * .38})`);
  }

  // Rim highlights and front lip
  ctx.strokeStyle = "rgba(250,248,234,.58)";
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.moveTo(102, 327);
  ctx.bezierCurveTo(117, 286, 167, 276, 257, 278);
  ctx.bezierCurveTo(355, 277, 420, 287, 451, 322);
  ctx.stroke();

  ctx.strokeStyle = "rgba(32,32,30,.65)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(125, 374);
  ctx.bezierCurveTo(209, 389, 356, 391, 428, 379);
  ctx.stroke();

  // Control panel
  ctx.save();
  ctx.translate(371, 291);
  ctx.rotate(.105);
  const panel = ctx.createLinearGradient(0, 0, 0, 18);
  panel.addColorStop(0, "#202725");
  panel.addColorStop(1, "#080d0d");
  ctx.fillStyle = panel;
  ctx.beginPath();
  ctx.roundRect(-23, -3, 49, 17, 5);
  ctx.fill();
  ctx.strokeStyle = "#7c8581";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = "#85c8d0";
  ctx.fillRect(-13, 1, 18, 7);
  ctx.fillStyle = "#d5e2dd";
  ctx.font = "5px sans-serif";
  ctx.fillText("102°", -11, 7);
  ellipse(14, 5, 3, 3, "#3b4542", "#afb6b0", .5);
  ctx.restore();

  // Brand plaque
  ctx.save();
  ctx.translate(280, 435);
  ctx.transform(1, 0, -.018, 1, 0, 0);
  grad = ctx.createLinearGradient(0, -15, 0, 15);
  grad.addColorStop(0, "#b9b8ac");
  grad.addColorStop(.45, "#666963");
  grad.addColorStop(1, "#292c29");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(-53, -15, 106, 30, 4);
  ctx.fill();
  ctx.strokeStyle = "#d0cdbf";
  ctx.lineWidth = .8;
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.fillStyle = "#f1f2eb";
  ctx.font = "bold 11px Arial, sans-serif";
  ctx.fillText("ARCTIC SPAS", 0, 0);
  ctx.fillStyle = "#b9c4bf";
  ctx.font = "5px Arial, sans-serif";
  ctx.fillText("THE HOT TUB LEGEND", 0, 8);
  ctx.restore();

  // Steam
  ctx.save();
  ctx.lineCap = "round";
  ctx.filter = "blur(4px)";
  for (let i = 0; i < 14; i++) {
    const x = 142 + rand() * 265;
    const y = 304 + rand() * 27;
    const h = 29 + rand() * 45;
    ctx.strokeStyle = `rgba(239,244,235,${.09 + rand() * .16})`;
    ctx.lineWidth = 3 + rand() * 6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - 10 + rand() * 18, y - h * .3, x + 10 - rand() * 20, y - h * .68, x + (rand() - .5) * 20, y - h);
    ctx.stroke();
  }
  ctx.restore();

  // Foreground edge vignette
  const vignette = ctx.createRadialGradient(263, 252, 172, 263, 252, 380);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(.72, "rgba(8,15,14,.03)");
  vignette.addColorStop(1, "rgba(5,11,10,.34)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  // Fine photographic grain
  ctx.save();
  ctx.globalAlpha = .055;
  for (let i = 0; i < 3800; i++) {
    const v = rand() > .5 ? 255 : 0;
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(rand() * 512, rand() * 512, .55, .55);
  }
  ctx.restore();

  await new Promise(resolve => requestAnimationFrame(resolve));
}