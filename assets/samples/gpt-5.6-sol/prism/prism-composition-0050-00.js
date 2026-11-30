async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    background: "#dce7ec"
  });

  const canvas = document.createElement("canvas");
  const dpr = Math.max(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let seed = 184729;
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

  function fillPath(points, fill) {
    path(points);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function cloud(x, y, sx, sy, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sx, sy);
    ctx.beginPath();
    ctx.moveTo(-64, 9);
    ctx.bezierCurveTo(-54, -3, -42, -6, -31, -3);
    ctx.bezierCurveTo(-22, -22, 4, -23, 15, -7);
    ctx.bezierCurveTo(25, -15, 43, -10, 47, 2);
    ctx.bezierCurveTo(67, 1, 77, 10, 70, 16);
    ctx.bezierCurveTo(39, 21, -32, 20, -65, 16);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, -20, 0, 20);
    g.addColorStop(0, `rgba(255,255,255,${alpha})`);
    g.addColorStop(0.65, `rgba(225,231,232,${alpha * 0.72})`);
    g.addColorStop(1, `rgba(172,185,190,${alpha * 0.32})`);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();
  }

  function drawBranch(x, y, length, angle, width, depth, color) {
    if (depth <= 0 || length < 2) return;
    const bend = range(-0.13, 0.13);
    const ex = x + Math.cos(angle + bend) * length;
    const ey = y + Math.sin(angle + bend) * length;

    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, y);
    const cx = x + Math.cos(angle) * length * 0.54 + range(-2, 2);
    const cy = y + Math.sin(angle) * length * 0.54 + range(-2, 2);
    ctx.quadraticCurveTo(cx, cy, ex, ey);
    ctx.stroke();

    if (depth > 1) {
      drawBranch(ex, ey, length * range(0.62, 0.78), angle - range(0.26, 0.53), width * 0.69, depth - 1, color);
      drawBranch(ex, ey, length * range(0.58, 0.76), angle + range(0.25, 0.54), width * 0.66, depth - 1, color);
      if (rnd() > 0.54) {
        const bx = x + (ex - x) * range(0.45, 0.72);
        const by = y + (ey - y) * range(0.45, 0.72);
        drawBranch(bx, by, length * 0.48, angle + range(-0.85, 0.85), width * 0.54, depth - 1, color);
      }
    }
  }

  function tree(x, baseY, scale, lean = 0, foreground = false) {
    const trunkColor = foreground ? "#4b4037" : "#6a6259";
    ctx.save();
    ctx.translate(x, baseY);
    ctx.scale(scale, scale);

    const grad = ctx.createLinearGradient(-10, 0, 11, 0);
    grad.addColorStop(0, foreground ? "#302b27" : "#55504a");
    grad.addColorStop(0.45, foreground ? "#6d5b4b" : "#7a7065");
    grad.addColorStop(0.72, foreground ? "#493b32" : "#5c554f");
    grad.addColorStop(1, "#292725");

    ctx.beginPath();
    ctx.moveTo(-9, 2);
    ctx.bezierCurveTo(-7, -29, -5, -62, -4 + lean, -103);
    ctx.bezierCurveTo(-2 + lean, -132, 0 + lean, -157, 2 + lean, -178);
    ctx.bezierCurveTo(7 + lean, -152, 8 + lean, -124, 7 + lean, -98);
    ctx.bezierCurveTo(6, -61, 11, -29, 10, 2);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.strokeStyle = "rgba(24,22,20,.34)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 12; i++) {
      const xx = range(-6, 7);
      ctx.beginPath();
      ctx.moveTo(xx, range(-118, -8));
      ctx.lineTo(xx + range(-2, 2), range(-5, 2));
      ctx.stroke();
    }

    drawBranch(1 + lean, -112, 48, -2.14, 6.2, 5, trunkColor);
    drawBranch(3 + lean, -133, 54, -1.18, 6, 5, trunkColor);
    drawBranch(2 + lean, -151, 47, -2.02, 5.2, 5, trunkColor);
    drawBranch(3 + lean, -164, 40, -1.23, 4.5, 5, trunkColor);
    drawBranch(-1 + lean, -96, 38, -2.55, 4.7, 4, trunkColor);

    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#7799ad");
  sky.addColorStop(0.35, "#a9c1cc");
  sky.addColorStop(0.67, "#d8dfe0");
  sky.addColorStop(0.88, "#e8d9ca");
  sky.addColorStop(1, "#d0d7d5");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // Soft winter haze and clouds
  cloud(98, 68, 1.25, 0.76, 0.54);
  cloud(365, 50, 1.05, 0.61, 0.55);
  cloud(438, 111, 0.83, 0.49, 0.42);
  cloud(225, 115, 0.67, 0.39, 0.28);
  cloud(35, 148, 0.7, 0.38, 0.28);

  ctx.fillStyle = "rgba(255,224,190,.12)";
  ctx.fillRect(0, 170, 512, 120);

  // Distant wooded horizon
  ctx.save();
  ctx.globalAlpha = 0.53;
  ctx.strokeStyle = "#697675";
  for (let x = -4; x < 520; x += range(3, 7)) {
    const h = range(20, 61);
    const y = 281 + range(-4, 4);
    ctx.lineWidth = range(0.5, 1.25);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + range(-2, 2), y - h);
    ctx.stroke();
    if (rnd() > 0.35) {
      ctx.beginPath();
      ctx.moveTo(x, y - h * 0.55);
      ctx.lineTo(x - range(3, 9), y - h * range(0.72, 0.9));
      ctx.moveTo(x, y - h * 0.42);
      ctx.lineTo(x + range(3, 9), y - h * range(0.6, 0.82));
      ctx.stroke();
    }
  }
  ctx.restore();

  // Far snow field
  const field = ctx.createLinearGradient(0, 255, 0, 372);
  field.addColorStop(0, "#d7ddda");
  field.addColorStop(0.55, "#f0eee8");
  field.addColorStop(1, "#c8d0ce");
  fillPath([[0, 273], [72, 267], [148, 276], [221, 263], [315, 270], [396, 258], [512, 268], [512, 382], [0, 387]], field);

  // Background shrub shadows
  ctx.strokeStyle = "rgba(91,91,82,.45)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 70; i++) {
    const x = range(0, 512);
    const y = range(268, 316);
    const h = range(5, 23);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + range(-3, 3), y - h);
    if (rnd() > 0.4) {
      ctx.moveTo(x, y - h * .45);
      ctx.lineTo(x + range(-7, 7), y - h * .75);
    }
    ctx.stroke();
  }

  // Trees behind farmhouse
  tree(117, 303, 0.72, -2, false);
  tree(411, 298, 0.67, 2, false);
  tree(456, 309, 0.47, 0, false);

  // Farmhouse shadow
  ctx.fillStyle = "rgba(69,72,69,.18)";
  ctx.beginPath();
  ctx.ellipse(279, 326, 139, 17, 0, 0, Math.PI * 2);
  ctx.fill();

  // Main brick walls
  const wall = ctx.createLinearGradient(168, 205, 383, 326);
  wall.addColorStop(0, "#865a49");
  wall.addColorStop(0.46, "#9b6855");
  wall.addColorStop(1, "#704b40");
  ctx.fillStyle = wall;
  ctx.fillRect(168, 205, 214, 116);

  // Right extension
  const sideWall = ctx.createLinearGradient(382, 223, 443, 322);
  sideWall.addColorStop(0, "#805548");
  sideWall.addColorStop(1, "#63443d");
  fillPath([[382, 222], [429, 235], [429, 319], [382, 321]], sideWall);

  // Brick courses
  ctx.save();
  ctx.beginPath();
  ctx.rect(168, 205, 214, 116);
  ctx.clip();
  ctx.strokeStyle = "rgba(211,171,148,.24)";
  ctx.lineWidth = 0.7;
  for (let y = 211; y < 321; y += 7) {
    ctx.beginPath();
    ctx.moveTo(168, y);
    ctx.lineTo(382, y);
    ctx.stroke();
    const offset = ((Math.floor(y / 7) % 2) ? 10 : 0);
    for (let x = 168 + offset; x < 383; x += 21) {
      ctx.beginPath();
      ctx.moveTo(x, y - 7);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  }
  for (let i = 0; i < 280; i++) {
    ctx.fillStyle = rnd() > .55 ? "rgba(78,41,34,.10)" : "rgba(245,205,172,.08)";
    ctx.fillRect(range(170, 380), range(207, 319), range(.5, 2), range(.4, 1.2));
  }
  ctx.restore();

  // Roof dark underside
  fillPath([[151, 209], [199, 165], [350, 166], [398, 211], [388, 219], [164, 217]], "#4b4542");

  // Roof tiles
  fillPath([[164, 207], [204, 171], [345, 172], [388, 208]], "#655b57");
  ctx.strokeStyle = "rgba(38,35,34,.37)";
  ctx.lineWidth = 1;
  for (let y = 179; y < 209; y += 6) {
    ctx.beginPath();
    ctx.moveTo(195 - (y - 179) * .9, y);
    ctx.lineTo(354 + (y - 179) * .92, y);
    ctx.stroke();
  }

  // Snow cap on roof
  const roofSnow = ctx.createLinearGradient(0, 161, 0, 202);
  roofSnow.addColorStop(0, "#fbfaf5");
  roofSnow.addColorStop(.72, "#e5e8e5");
  roofSnow.addColorStop(1, "#c6cfce");
  fillPath([
    [154, 207], [199, 162], [350, 163], [400, 209],
    [380, 203], [360, 189], [342, 176], [207, 175],
    [187, 191], [171, 207]
  ], roofSnow);
  ctx.strokeStyle = "rgba(255,255,255,.75)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(198, 163);
  ctx.quadraticCurveTo(273, 158, 351, 164);
  ctx.stroke();

  // Chimneys
  function chimney(x, top, w, h) {
    const cg = ctx.createLinearGradient(x, 0, x + w, 0);
    cg.addColorStop(0, "#65483e");
    cg.addColorStop(.48, "#8a5a49");
    cg.addColorStop(1, "#513d38");
    ctx.fillStyle = cg;
    ctx.fillRect(x, top, w, h);
    ctx.strokeStyle = "rgba(224,185,157,.25)";
    ctx.lineWidth = .7;
    for (let y = top + 7; y < top + h; y += 7) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + ((Math.floor(y / 7) % 2) ? 5 : 11), y - 7);
      ctx.lineTo(x + ((Math.floor(y / 7) % 2) ? 5 : 11), y);
      ctx.stroke();
    }
    ctx.fillStyle = "#423b37";
    ctx.fillRect(x - 2, top - 3, w + 4, 4);
    ctx.fillStyle = "#f3f3ef";
    ctx.beginPath();
    ctx.roundRect(x - 3, top - 5, w + 6, 4, 2);
    ctx.fill();
  }
  chimney(204, 126, 20, 52);
  chimney(326, 132, 19, 42);

  // Faint chimney smoke
  ctx.save();
  ctx.globalAlpha = .14;
  ctx.strokeStyle = "#e8eeef";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(214, 120);
  ctx.bezierCurveTo(205, 99, 235, 88, 220, 65);
  ctx.bezierCurveTo(210, 49, 235, 38, 251, 31);
  ctx.stroke();
  ctx.restore();

  // Windows
  function windowPane(x, y, w, h, lit = false) {
    ctx.fillStyle = "#533f36";
    ctx.fillRect(x - 3, y - 3, w + 6, h + 7);
    const wg = ctx.createLinearGradient(x, y, x, y + h);
    if (lit) {
      wg.addColorStop(0, "#d9c393");
      wg.addColorStop(1, "#857359");
    } else {
      wg.addColorStop(0, "#738489");
      wg.addColorStop(1, "#34454a");
    }
    ctx.fillStyle = wg;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "rgba(220,215,195,.67)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y);
    ctx.lineTo(x + w / 2, y + h);
    ctx.moveTo(x, y + h / 2);
    ctx.lineTo(x + w, y + h / 2);
    ctx.stroke();
    ctx.fillStyle = "#eeeae0";
    ctx.beginPath();
    ctx.moveTo(x - 4, y + h + 3);
    ctx.quadraticCurveTo(x + w / 2, y + h + 1, x + w + 4, y + h + 3);
    ctx.lineTo(x + w + 3, y + h + 6);
    ctx.lineTo(x - 4, y + h + 6);
    ctx.closePath();
    ctx.fill();
  }

  windowPane(188, 224, 24, 29, false);
  windowPane(256, 224, 25, 29, true);
  windowPane(327, 224, 24, 29, false);
  windowPane(188, 276, 24, 29, true);
  windowPane(327, 276, 24, 29, false);
  windowPane(395, 253, 19, 26, false);

  // Front door and shallow porch
  ctx.fillStyle = "#463f39";
  ctx.fillRect(253, 270, 31, 51);
  const dg = ctx.createLinearGradient(256, 0, 281, 0);
  dg.addColorStop(0, "#514943");
  dg.addColorStop(.5, "#756257");
  dg.addColorStop(1, "#403b37");
  ctx.fillStyle = dg;
  ctx.fillRect(257, 274, 23, 47);
  ctx.strokeStyle = "rgba(198,185,166,.4)";
  ctx.strokeRect(261, 279, 15, 16);
  ctx.fillStyle = "#c6a96e";
  ctx.beginPath();
  ctx.arc(275, 303, 1.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e8e9e4";
  ctx.beginPath();
  ctx.ellipse(269, 322, 28, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Snow piled at foundation
  ctx.fillStyle = "#edf0ed";
  ctx.beginPath();
  ctx.moveTo(153, 317);
  ctx.quadraticCurveTo(179, 311, 204, 318);
  ctx.quadraticCurveTo(235, 311, 264, 320);
  ctx.quadraticCurveTo(301, 310, 331, 318);
  ctx.quadraticCurveTo(370, 311, 401, 319);
  ctx.lineTo(399, 330);
  ctx.lineTo(155, 330);
  ctx.closePath();
  ctx.fill();

  // Banks before water
  const bank = ctx.createLinearGradient(0, 315, 0, 391);
  bank.addColorStop(0, "#f4f3ed");
  bank.addColorStop(.65, "#d9dfdd");
  bank.addColorStop(1, "#aebdbc");
  fillPath([
    [0, 329], [52, 323], [105, 330], [166, 322], [229, 332],
    [293, 322], [350, 329], [411, 315], [469, 324], [512, 319],
    [512, 388], [462, 378], [397, 385], [340, 374], [282, 382],
    [224, 372], [163, 385], [91, 374], [31, 386], [0, 378]
  ], bank);

  // Frozen water
  const ice = ctx.createLinearGradient(0, 364, 0, 512);
  ice.addColorStop(0, "#94aaa9");
  ice.addColorStop(.25, "#b8c8c6");
  ice.addColorStop(.55, "#8fa5a5");
  ice.addColorStop(.8, "#b9c5c1");
  ice.addColorStop(1, "#718d90");
  ctx.fillStyle = ice;
  ctx.fillRect(0, 375, 512, 137);

  // Blurred building reflection
  ctx.save();
  ctx.globalAlpha = .12;
  const refl = ctx.createLinearGradient(0, 378, 0, 475);
  refl.addColorStop(0, "#79574c");
  refl.addColorStop(1, "rgba(121,87,76,0)");
  ctx.fillStyle = refl;
  ctx.beginPath();
  ctx.moveTo(168, 376);
  ctx.lineTo(382, 376);
  ctx.lineTo(366, 477);
  ctx.lineTo(185, 467);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Ice bands and snow streaks
  ctx.save();
  ctx.globalAlpha = .58;
  for (let i = 0; i < 55; i++) {
    const y = range(382, 510);
    const x = range(-25, 490);
    const len = range(16, 110);
    ctx.strokeStyle = rnd() > .45 ? "rgba(239,244,240,.55)" : "rgba(65,91,94,.30)";
    ctx.lineWidth = range(.4, 2.1);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + len * .3, y + range(-2, 2), x + len * .7, y + range(-2, 2), x + len, y + range(-1, 1));
    ctx.stroke();
  }
  ctx.restore();

  // Fine ice cracks
  ctx.strokeStyle = "rgba(239,246,243,.38)";
  ctx.lineWidth = .7;
  for (let i = 0; i < 12; i++) {
    let x = range(30, 480);
    let y = range(407, 500);
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let j = 0; j < 4; j++) {
      x += range(8, 25);
      y += range(-7, 7);
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Foreground banks
  fillPath([[0, 362], [48, 354], [93, 362], [128, 374], [91, 386], [47, 388], [0, 397]], "#e7eae6");
  fillPath([[512, 356], [469, 350], [431, 361], [395, 375], [434, 383], [477, 377], [512, 384]], "#e9ebe7");

  // Wooden fence
  function fencePost(x, y, h, tilt = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    const pg = ctx.createLinearGradient(-4, 0, 5, 0);
    pg.addColorStop(0, "#4f463c");
    pg.addColorStop(.5, "#82705b");
    pg.addColorStop(1, "#3a3631");
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.moveTo(-4, 3);
    ctx.lineTo(-3.5, -h + 3);
    ctx.lineTo(0, -h);
    ctx.lineTo(4, -h + 4);
    ctx.lineTo(5, 3);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#f2f1eb";
    ctx.beginPath();
    ctx.ellipse(0, -h + 2, 5, 2.4, -.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.strokeStyle = "#675747";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-8, 355);
  ctx.lineTo(174, 346);
  ctx.moveTo(-10, 375);
  ctx.lineTo(180, 365);
  ctx.stroke();
  ctx.strokeStyle = "rgba(224,221,208,.35)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 353);
  ctx.lineTo(174, 344);
  ctx.stroke();
  [15, 68, 123, 173].forEach((x, i) => fencePost(x, 381 - i * 3, 53 + i * 2, range(-.04, .04)));

  ctx.strokeStyle = "#5f5143";
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(381, 353);
  ctx.lineTo(519, 369);
  ctx.moveTo(378, 372);
  ctx.lineTo(518, 388);
  ctx.stroke();
  [388, 434, 482].forEach((x, i) => fencePost(x, 382 + i * 5, 52, range(-.04, .04)));

  // Foreground framing trees
  tree(43, 385, 1.38, -3, true);
  tree(486, 386, 1.24, 2, true);

  // Sparse reeds and grasses
  ctx.strokeStyle = "rgba(91,78,61,.55)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 54; i++) {
    const side = rnd() > .5;
    const x = side ? range(0, 125) : range(390, 512);
    const y = range(355, 397);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + range(-3, 3), y - range(7, 20), x + range(-5, 5), y - range(13, 30));
    ctx.stroke();
  }

  // Snow flecks and atmospheric grain
  ctx.save();
  for (let i = 0; i < 260; i++) {
    const x = range(0, 512);
    const y = range(0, 512);
    const a = y < 340 ? range(.025, .11) : range(.02, .07);
    ctx.fillStyle = `rgba(255,255,255,${a})`;
    const r = range(.25, 1.05);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 245, 145, 256, 256, 370);
  vignette.addColorStop(0, "rgba(28,39,43,0)");
  vignette.addColorStop(.72, "rgba(28,39,43,.02)");
  vignette.addColorStop(1, "rgba(22,31,34,.22)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}