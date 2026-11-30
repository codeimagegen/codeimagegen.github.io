async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    overflow: "hidden",
    position: "relative",
    background: "#dcecf0"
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

  const ellipse = (x, y, rx, ry, fill, stroke, lw = 1) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.lineWidth = lw;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  };

  const line = (x1, y1, x2, y2, color, width, cap = "round") => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = cap;
    ctx.stroke();
  };

  // Soft sky
  let g = ctx.createLinearGradient(0, 0, 0, 290);
  g.addColorStop(0, "#b9dce8");
  g.addColorStop(0.58, "#e8f2ef");
  g.addColorStop(1, "#f7eee0");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 290);

  // Distant hills
  ctx.beginPath();
  ctx.moveTo(0, 218);
  ctx.bezierCurveTo(80, 178, 130, 211, 201, 181);
  ctx.bezierCurveTo(284, 147, 333, 207, 408, 174);
  ctx.bezierCurveTo(456, 153, 490, 172, 512, 158);
  ctx.lineTo(512, 296);
  ctx.lineTo(0, 296);
  ctx.closePath();
  ctx.fillStyle = "#aacdb6";
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, 244);
  ctx.bezierCurveTo(76, 205, 134, 242, 211, 210);
  ctx.bezierCurveTo(294, 176, 344, 241, 420, 204);
  ctx.bezierCurveTo(463, 184, 493, 201, 512, 191);
  ctx.lineTo(512, 307);
  ctx.lineTo(0, 307);
  ctx.closePath();
  ctx.fillStyle = "#82b48b";
  ctx.fill();

  // Distant tree dots
  for (let i = 0; i < 55; i++) {
    const x = (i * 83) % 512;
    const y = 214 + ((i * 47) % 57);
    const r = 3 + ((i * 11) % 6);
    ctx.fillStyle = i % 3 ? "rgba(48,105,72,.45)" : "rgba(224,224,169,.35)";
    ellipse(x, y, r, r * 0.75, ctx.fillStyle);
  }

  // Meadow
  g = ctx.createLinearGradient(0, 255, 0, 512);
  g.addColorStop(0, "#88bc78");
  g.addColorStop(0.55, "#6da766");
  g.addColorStop(1, "#4e8a58");
  ctx.fillStyle = g;
  ctx.fillRect(0, 258, 512, 254);

  // Perspective grass strokes
  ctx.lineCap = "round";
  for (let i = 0; i < 180; i++) {
    const x = (i * 67.31) % 512;
    const y = 274 + ((i * 43.77) % 238);
    const len = 2 + (i % 6);
    ctx.strokeStyle = i % 4 === 0 ? "rgba(220,229,145,.35)" : "rgba(35,96,59,.28)";
    ctx.lineWidth = 0.7 + (i % 3) * 0.3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (i % 7 - 3) * 0.6, y - len * 0.7, x + (i % 5 - 2), y - len);
    ctx.stroke();
  }

  // Subtle zone shadows
  ellipse(121, 454, 115, 25, "rgba(30,54,29,.14)");
  ellipse(406, 453, 82, 22, "rgba(30,54,29,.15)");

  function drawCar(x, y, s, bodyA, bodyB, roof) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    // Ground shadow
    ellipse(0, 13, 55, 9, "rgba(31,37,37,.25)");

    // Wheels behind body
    for (const wx of [-32, 34]) {
      ellipse(wx, 10, 10.5, 11.5, "#202528");
      ellipse(wx, 10, 5.4, 6.2, "#9da2a0");
      ellipse(wx, 10, 2.2, 2.7, "#4b5050");
      ellipse(wx - 1.5, 8.3, 1.3, 1.6, "rgba(255,255,255,.5)");
    }

    // Main body silhouette
    ctx.beginPath();
    ctx.moveTo(-54, 2);
    ctx.quadraticCurveTo(-54, -8, -45, -11);
    ctx.lineTo(-27, -15);
    ctx.lineTo(-15, -29);
    ctx.quadraticCurveTo(-11, -35, 1, -35);
    ctx.lineTo(19, -33);
    ctx.quadraticCurveTo(24, -32, 29, -27);
    ctx.lineTo(40, -14);
    ctx.lineTo(51, -10);
    ctx.quadraticCurveTo(57, -7, 57, 1);
    ctx.lineTo(56, 8);
    ctx.quadraticCurveTo(54, 12, 47, 12);
    ctx.lineTo(-46, 12);
    ctx.quadraticCurveTo(-54, 12, -55, 6);
    ctx.closePath();

    let body = ctx.createLinearGradient(0, -36, 0, 15);
    body.addColorStop(0, bodyB);
    body.addColorStop(0.48, bodyA);
    body.addColorStop(1, "#ad315f");
    ctx.fillStyle = body;
    ctx.shadowColor = "rgba(60,20,30,.25)";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetY = 2;
    ctx.fill();
    ctx.shadowColor = "transparent";

    // Windows
    ctx.beginPath();
    ctx.moveTo(-11, -29);
    ctx.lineTo(17, -28);
    ctx.lineTo(25, -16);
    ctx.lineTo(-1, -16);
    ctx.closePath();
    let win = ctx.createLinearGradient(0, -32, 0, -14);
    win.addColorStop(0, "#d9f2f3");
    win.addColorStop(0.45, "#7faeb9");
    win.addColorStop(1, "#365b68");
    ctx.fillStyle = win;
    ctx.fill();
    ctx.strokeStyle = "rgba(95,31,54,.8)";
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // Center pillar and rear window
    line(2, -30, 2, -16, "#70314d", 2);
    ctx.beginPath();
    ctx.moveTo(-14, -28);
    ctx.lineTo(-24, -16);
    ctx.lineTo(-3, -16);
    ctx.lineTo(-5, -28);
    ctx.closePath();
    ctx.fillStyle = "#719da8";
    ctx.fill();
    ctx.strokeStyle = "rgba(90,42,59,.7)";
    ctx.stroke();

    // Window shine
    line(-5, -26, 8, -25, "rgba(255,255,255,.45)", 1.4);

    // Body contour, door and handle
    line(-1, -13, -1, 8, "rgba(113,29,63,.45)", 1);
    line(3, -7, 12, -7, "rgba(103,25,54,.65)", 1.5);
    line(-50, -5, -27, -7, "rgba(255,205,218,.55)", 1.2);

    // Headlight and bumper
    ellipse(51, -5, 4.2, 3.2, "#fff2c4", "#b87878", 0.7);
    line(-54, 5, -43, 6, "#ed8fae", 2);
    line(44, 7, 55, 6, "#a72b58", 2);
    ellipse(-42, 1, 3.3, 3.4, "#f6d8a7");

    // Hood highlight
    ctx.beginPath();
    ctx.moveTo(29, -15);
    ctx.quadraticCurveTo(46, -14, 51, -9);
    ctx.quadraticCurveTo(35, -10, 20, -11);
    ctx.closePath();
    ctx.fillStyle = "rgba(255,185,207,.28)";
    ctx.fill();

    ctx.restore();
  }

  const carColors = [
    ["#e85c91", "#ff9abf", "#f36f9e"],
    ["#d93f79", "#ff83b0", "#ec5d91"],
    ["#ef6698", "#ffa5c8", "#f06e9e"],
    ["#c92f67", "#ee6d9c", "#d74878"]
  ];

  // Four pink cars, all right of the bears
  drawCar(397, 170, 0.66, ...carColors[0]);
  drawCar(397, 263, 0.72, ...carColors[1]);
  drawCar(397, 360, 0.78, ...carColors[2]);
  drawCar(397, 461, 0.84, ...carColors[3]);

  function drawBear(x, y, s, fur, dark, belly, scarf) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    ellipse(0, 26, 29, 7, "rgba(29,46,28,.18)");

    // Rear legs
    ellipse(-16, 17, 11, 12, dark, "#5b3929", 1);
    ellipse(16, 17, 11, 12, dark, "#5b3929", 1);

    // Arms
    ctx.save();
    ctx.rotate(-0.18);
    ellipse(-24, -4, 9, 18, dark, "#61402d", 1);
    ctx.restore();
    ctx.save();
    ctx.rotate(0.18);
    ellipse(24, -4, 9, 18, dark, "#61402d", 1);
    ctx.restore();

    // Torso
    let tg = ctx.createRadialGradient(-8, -12, 2, 0, 0, 31);
    tg.addColorStop(0, fur);
    tg.addColorStop(1, dark);
    ellipse(0, -1, 24, 29, tg, "#5d3b2a", 1.2);

    // Muzzle area
    ellipse(0, 2, 13, 11, belly, "rgba(95,58,39,.35)", 0.8);

    // Ears behind head
    ellipse(-18, -29, 10, 10, dark, "#5b392a", 1.2);
    ellipse(18, -29, 10, 10, dark, "#5b392a", 1.2);
    ellipse(-18, -29, 5.2, 5.2, "#d6987c");
    ellipse(18, -29, 5.2, 5.2, "#d6987c");

    // Head
    let hg = ctx.createRadialGradient(-7, -41, 2, 0, -31, 26);
    hg.addColorStop(0, "#e5b98d");
    hg.addColorStop(0.58, fur);
    hg.addColorStop(1, dark);
    ellipse(0, -30, 24, 22, hg, "#573827", 1.25);

    // Muzzle
    ellipse(0, -21, 11, 8, belly, null);

    // Eyes
    ellipse(-8, -34, 2.4, 2.9, "#191714");
    ellipse(8, -34, 2.4, 2.9, "#191714");
    ellipse(-8.7, -35, 0.7, 0.8, "#fff");
    ellipse(7.3, -35, 0.7, 0.8, "#fff");

    // Nose and mouth
    ellipse(0, -23.5, 3.8, 2.8, "#33221e");
    line(0, -21, 0, -18.5, "#55332a", 1);
    ctx.beginPath();
    ctx.arc(-3, -18, 3.2, 0, Math.PI);
    ctx.arc(3, -18, 3.2, 0, Math.PI);
    ctx.strokeStyle = "#55332a";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Scarf
    ctx.beginPath();
    ctx.moveTo(-21, -12);
    ctx.quadraticCurveTo(0, -5, 21, -12);
    ctx.lineTo(19, -4);
    ctx.quadraticCurveTo(0, 3, -19, -4);
    ctx.closePath();
    ctx.fillStyle = scarf;
    ctx.fill();
    ctx.strokeStyle = "rgba(70,35,29,.4)";
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(11, -5);
    ctx.lineTo(18, 11);
    ctx.lineTo(9, 9);
    ctx.closePath();
    ctx.fillStyle = scarf;
    ctx.fill();

    // Fur highlights
    line(-13, -25, -17, -20, "rgba(255,237,205,.24)", 1.3);
    line(12, -24, 16, -19, "rgba(255,237,205,.2)", 1.2);
    line(-10, -5, -14, 6, "rgba(255,235,203,.18)", 1);
    line(10, -5, 14, 6, "rgba(255,235,203,.16)", 1);

    // Paw pads
    ellipse(-16, 24, 4.2, 3.4, "#d89b81");
    ellipse(16, 24, 4.2, 3.4, "#d89b81");

    ctx.restore();
  }

  // Exactly seven bears
  drawBear(52, 205, 0.72, "#a96f45", "#71452f", "#e7bd94", "#4d88a0");
  drawBear(108, 197, 0.78, "#c38a5a", "#7c5036", "#efd0a5", "#c94e62");
  drawBear(164, 207, 0.7, "#8b583d", "#563527", "#d9ab80", "#599066");
  drawBear(70, 327, 0.92, "#b9784c", "#70422e", "#e9bb90", "#d79739");
  drawBear(145, 319, 1.02, "#9a6040", "#5d3829", "#d9aa80", "#72519a");
  drawBear(55, 454, 1.02, "#c99565", "#79503a", "#f0c69d", "#4e9092");
  drawBear(143, 447, 1.08, "#92593c", "#573528", "#d8a47c", "#d34b78");

  // A few foreground flowers
  const flowers = [
    [25, 477], [195, 475], [224, 439], [28, 285], [205, 272]
  ];
  for (const [fx, fy] of flowers) {
    line(fx, fy + 7, fx, fy - 1, "#347249", 1.2);
    for (let j = 0; j < 5; j++) {
      const a = j * Math.PI * 2 / 5;
      ellipse(fx + Math.cos(a) * 3, fy + Math.sin(a) * 3, 2, 2, "#f4d86d");
    }
    ellipse(fx, fy, 1.5, 1.5, "#9c5632");
  }

  // Gentle vignette
  const vignette = ctx.createRadialGradient(256, 245, 170, 256, 256, 390);
  vignette.addColorStop(0, "rgba(255,255,255,0)");
  vignette.addColorStop(1, "rgba(25,45,31,.17)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}