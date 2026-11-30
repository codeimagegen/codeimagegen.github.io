async function render(stage) {
  const canvas = document.createElement("canvas");
  const size = 512;
  const dpr = 2;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.display = "block";
  stage.replaceChildren(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let seed = 94731;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const line = (x1, y1, x2, y2, color, width = 1) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  };

  const ellipse = (x, y, rx, ry, fill, rotation = 0) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  };

  const roundedRect = (x, y, w, h, r, fill, stroke, sw = 1) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = sw;
      ctx.stroke();
    }
  };

  // White urban plaster wall.
  const wall = ctx.createLinearGradient(0, 0, 512, 470);
  wall.addColorStop(0, "#e7e7e1");
  wall.addColorStop(0.45, "#f5f4eb");
  wall.addColorStop(0.78, "#dedfd8");
  wall.addColorStop(1, "#c9cbc5");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 512, 455);

  // Broad uneven plaster patches.
  for (let i = 0; i < 65; i++) {
    const x = rand() * 512;
    const y = rand() * 450;
    const rx = 10 + rand() * 60;
    const ry = 3 + rand() * 19;
    ctx.save();
    ctx.globalAlpha = 0.018 + rand() * 0.032;
    ctx.filter = `blur(${2 + rand() * 5}px)`;
    ellipse(
      x, y, rx, ry,
      rand() > 0.45 ? "#403f38" : "#ffffff",
      (rand() - 0.5) * 0.25
    );
    ctx.restore();
  }

  // Fine wall grit and pitting.
  for (let i = 0; i < 1150; i++) {
    const x = rand() * 512;
    const y = rand() * 450;
    const a = 0.025 + rand() * 0.095;
    const v = rand() > 0.72 ? 255 : 55 + rand() * 85;
    ctx.fillStyle = `rgba(${v},${v},${Math.max(0, v - 6)},${a})`;
    const s = 0.25 + rand() * 1.25;
    ctx.fillRect(x, y, s, s * (0.45 + rand()));
  }

  // Smudges, runoff and accumulated wall grime.
  const smudges = [
    [18, 78, 37, 150, 0.12],
    [39, 251, 22, 88, 0.13],
    [343, 35, 42, 145, 0.09],
    [382, 169, 34, 178, 0.13],
    [481, 63, 25, 218, 0.12],
    [333, 330, 68, 105, 0.1],
    [14, 374, 62, 61, 0.18]
  ];
  for (const [x, y, w, h, a] of smudges) {
    const g = ctx.createLinearGradient(x, y, x + w * 0.4, y + h);
    g.addColorStop(0, `rgba(50,49,43,0)`);
    g.addColorStop(0.42, `rgba(52,51,45,${a})`);
    g.addColorStop(1, "rgba(40,40,36,0)");
    ctx.save();
    ctx.filter = "blur(7px)";
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    ctx.restore();
  }

  for (let i = 0; i < 42; i++) {
    const x = rand() * 512;
    const y = 30 + rand() * 395;
    const len = 8 + rand() * 72;
    ctx.save();
    ctx.globalAlpha = 0.025 + rand() * 0.075;
    ctx.strokeStyle = rand() > 0.3 ? "#373931" : "#8a7965";
    ctx.lineWidth = 0.5 + rand() * 2.2;
    ctx.filter = "blur(0.8px)";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(
      x + rand() * 5 - 2.5, y + len * 0.25,
      x + rand() * 7 - 3.5, y + len * 0.75,
      x + rand() * 6 - 3, y + len
    );
    ctx.stroke();
    ctx.restore();
  }

  // Hairline plaster cracks.
  ctx.strokeStyle = "rgba(68,68,61,.18)";
  ctx.lineWidth = 0.65;
  const cracks = [
    [[7, 175], [17, 181], [14, 194], [29, 205], [25, 218]],
    [[458, 14], [453, 28], [461, 39], [455, 58]],
    [[352, 223], [363, 230], [359, 242], [372, 249]],
    [[35, 339], [48, 337], [57, 347], [68, 345]]
  ];
  for (const pts of cracks) {
    ctx.beginPath();
    pts.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p));
    ctx.stroke();
  }

  // Door recess and cast shadow.
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.38)";
  ctx.shadowBlur = 13;
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = "#787c74";
  ctx.fillRect(56, 37, 260, 409);
  ctx.restore();

  // Off-white stone frame.
  const frameGrad = ctx.createLinearGradient(48, 0, 326, 0);
  frameGrad.addColorStop(0, "#b9bbb3");
  frameGrad.addColorStop(0.17, "#efeee5");
  frameGrad.addColorStop(0.74, "#dadbd3");
  frameGrad.addColorStop(1, "#a4a69f");
  ctx.fillStyle = frameGrad;
  ctx.fillRect(47, 29, 279, 21);
  ctx.fillRect(47, 29, 19, 418);
  ctx.fillRect(306, 29, 20, 418);

  line(65, 49, 65, 445, "rgba(255,255,255,.55)", 1);
  line(306, 49, 306, 445, "rgba(65,65,60,.32)", 1);
  line(48, 49, 325, 49, "rgba(72,72,66,.34)", 1);

  // Grime on lower frame.
  for (let i = 0; i < 45; i++) {
    const side = rand() > 0.5;
    const x = side ? 307 + rand() * 18 : 48 + rand() * 18;
    const y = 260 + rand() * 187;
    ellipse(x, y, 1 + rand() * 5, 1 + rand() * 11,
      `rgba(48,48,42,${0.03 + rand() * 0.12})`, rand());
  }

  // Green door.
  const dg = ctx.createLinearGradient(66, 50, 306, 445);
  dg.addColorStop(0, "#15994b");
  dg.addColorStop(0.35, "#087a38");
  dg.addColorStop(0.72, "#05632e");
  dg.addColorStop(1, "#034925");
  ctx.fillStyle = dg;
  ctx.fillRect(66, 50, 240, 395);

  // Door vertical paint texture.
  for (let i = 0; i < 180; i++) {
    const x = 68 + rand() * 236;
    const y = 52 + rand() * 390;
    const h = 3 + rand() * 48;
    ctx.fillStyle = rand() > 0.45
      ? `rgba(190,255,191,${rand() * 0.035})`
      : `rgba(0,28,12,${rand() * 0.055})`;
    ctx.fillRect(x, y, 0.35 + rand() * 1.1, h);
  }

  // Recessed door panels.
  const panel = (x, y, w, h) => {
    ctx.fillStyle = "rgba(0,34,15,.33)";
    ctx.fillRect(x, y, w, h);
    line(x, y, x + w, y, "rgba(0,31,12,.56)", 4);
    line(x, y, x, y + h, "rgba(0,31,12,.48)", 4);
    line(x + 1, y + h, x + w, y + h, "rgba(94,213,124,.25)", 3);
    line(x + w, y + 1, x + w, y + h, "rgba(76,190,107,.20)", 3);
    const pg = ctx.createLinearGradient(x, y, x + w, y + h);
    pg.addColorStop(0, "rgba(21,145,67,.75)");
    pg.addColorStop(1, "rgba(3,81,35,.75)");
    ctx.fillStyle = pg;
    ctx.fillRect(x + 7, y + 7, w - 14, h - 14);
  };
  panel(82, 73, 91, 132);
  panel(197, 73, 91, 132);
  panel(82, 227, 91, 187);
  panel(197, 227, 91, 187);

  // Weathered paint chips.
  for (let i = 0; i < 95; i++) {
    const x = 69 + rand() * 232;
    const y = 53 + rand() * 387;
    if (rand() < 0.55 && y < 330) continue;
    ctx.fillStyle = `rgba(${65 + rand() * 55},${93 + rand() * 50},${61 + rand() * 30},${0.16 + rand() * 0.26})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 0.4 + rand() * 2.4, 0.3 + rand() * 1.4, rand(), 0, Math.PI * 2);
    ctx.fill();
  }

  // Door center seam and hardware.
  line(185, 51, 185, 444, "rgba(0,28,13,.35)", 1.4);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.5)";
  ctx.shadowBlur = 3;
  roundedRect(268, 215, 14, 34, 2, "#242621", "#070807", 1);
  ellipse(274.5, 230, 3.8, 3.8, "#aba68d");
  ellipse(274.2, 230, 1.8, 1.8, "#3a3a31");
  ctx.restore();

  // Threshold and pavement.
  const ground = ctx.createLinearGradient(0, 438, 0, 512);
  ground.addColorStop(0, "#9a9b92");
  ground.addColorStop(0.16, "#777a73");
  ground.addColorStop(1, "#4d504b");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 445, 512, 67);
  ctx.fillStyle = "#41433e";
  ctx.fillRect(49, 442, 279, 9);
  ctx.fillStyle = "#989a92";
  ctx.fillRect(56, 438, 262, 5);
  line(0, 468, 512, 458, "rgba(27,29,27,.38)", 2);
  line(0, 489, 512, 475, "rgba(210,211,199,.12)", 1);

  for (let i = 0; i < 250; i++) {
    const x = rand() * 512;
    const y = 447 + rand() * 65;
    const c = 50 + rand() * 100;
    ctx.fillStyle = `rgba(${c},${c},${c - 4},${0.08 + rand() * 0.2})`;
    ellipse(x, y, rand() * 1.8, rand() * 0.8, ctx.fillStyle);
  }

  // Bicycle ground shadow.
  ctx.save();
  ctx.filter = "blur(8px)";
  ctx.globalAlpha = 0.38;
  ellipse(373, 466, 151, 16, "#11130f", -0.03);
  ctx.restore();

  const rear = { x: 271, y: 400 };
  const front = { x: 440, y: 400 };
  const radius = 72;

  function wheel(cx, cy, r) {
    // Tire edge and worn highlight.
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = "#080a09";
    ctx.lineWidth = 7;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, r - 4, 0, Math.PI * 2);
    ctx.strokeStyle = "#363a37";
    ctx.lineWidth = 1.3;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, r + 1.2, Math.PI * 1.05, Math.PI * 1.8);
    ctx.strokeStyle = "rgba(175,179,169,.28)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Rim.
    ctx.beginPath();
    ctx.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx.strokeStyle = "#8b908b";
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, r - 9.5, 0, Math.PI * 2);
    ctx.strokeStyle = "#252925";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Spokes.
    for (let i = 0; i < 28; i++) {
      const a = i / 28 * Math.PI * 2;
      const a2 = a + (i % 2 ? 0.09 : -0.09);
      line(
        cx + Math.cos(a) * 7,
        cy + Math.sin(a) * 7,
        cx + Math.cos(a2) * (r - 10),
        cy + Math.sin(a2) * (r - 10),
        "rgba(110,116,112,.64)",
        0.55
      );
    }
    ellipse(cx, cy, 6, 6, "#171a18");
    ellipse(cx, cy, 2.2, 2.2, "#a4a69e");
  }

  wheel(rear.x, rear.y, radius);
  wheel(front.x, front.y, radius);

  // Bicycle frame geometry.
  const crank = { x: 343, y: 397 };
  const seatTop = { x: 321, y: 309 };
  const headTop = { x: 393, y: 320 };
  const headBottom = { x: 398, y: 346 };

  // Rear fender.
  ctx.beginPath();
  ctx.arc(rear.x, rear.y, 65, Math.PI * 1.06, Math.PI * 1.83);
  ctx.strokeStyle = "#111412";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Chain in the background.
  line(rear.x, rear.y - 3, crank.x, crank.y - 10, "#353833", 1.2);
  line(rear.x, rear.y + 3, crank.x, crank.y + 10, "#262925", 1.2);

  // Frame shadow under tubing.
  const tube = (a, b, width = 7) => {
    line(a.x + 1.5, a.y + 2, b.x + 1.5, b.y + 2, "rgba(0,0,0,.42)", width + 2);
    line(a.x, a.y, b.x, b.y, "#0b0e0c", width);
    line(a.x - 1, a.y - 1, b.x - 1, b.y - 1, "rgba(97,104,98,.42)", 1.2);
  };

  tube(rear, seatTop, 6);
  tube(seatTop, crank, 7);
  tube(crank, rear, 5);
  tube(seatTop, headTop, 8);
  tube(headBottom, crank, 8);
  tube(headTop, headBottom, 8);
  tube(rear, headBottom, 6);

  // Front fork.
  tube(headBottom, front, 5);
  line(392, 340, 437, 401, "#343936", 1.3);

  // Headset bands.
  line(389, 321, 397, 320, "#777c77", 2);
  line(394, 345, 402, 344, "#777c77", 2);

  // Crankset and chainring.
  ctx.beginPath();
  ctx.arc(crank.x, crank.y, 19, 0, Math.PI * 2);
  ctx.strokeStyle = "#171a17";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(crank.x, crank.y, 15.5, 0, Math.PI * 2);
  ctx.strokeStyle = "#777b74";
  ctx.lineWidth = 1;
  ctx.stroke();
  ellipse(crank.x, crank.y, 5.5, 5.5, "#111310");
  ellipse(crank.x, crank.y, 2, 2, "#aaa99d");
  line(crank.x, crank.y, 361, 408, "#171a17", 4);
  line(361, 408, 375, 409, "#0b0d0b", 4);
  line(crank.x, crank.y, 327, 385, "#232724", 3.5);
  line(318, 383, 328, 385, "#090b09", 4);

  // Rear gears.
  for (let r = 5; r <= 10; r += 2) {
    ctx.beginPath();
    ctx.arc(rear.x, rear.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(126,130,123,${0.65 - r * 0.025})`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Seat post.
  line(seatTop.x, seatTop.y, 314, 282, "#171a18", 7);
  line(313, 284, 310, 279, "rgba(137,140,131,.5)", 1);

  // Well-worn brown-black leather saddle.
  ctx.save();
  ctx.translate(305, 279);
  ctx.rotate(-0.12);
  ctx.shadowColor = "rgba(0,0,0,.55)";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 3;
  ctx.beginPath();
  ctx.moveTo(-23, -3);
  ctx.bezierCurveTo(-18, -10, 1, -11, 22, -5);
  ctx.bezierCurveTo(27, -2, 24, 4, 17, 6);
  ctx.bezierCurveTo(1, 5, -14, 7, -24, 2);
  ctx.closePath();
  const sg = ctx.createLinearGradient(0, -10, 0, 8);
  sg.addColorStop(0, "#4d4033");
  sg.addColorStop(0.45, "#241f1a");
  sg.addColorStop(1, "#0d0e0c");
  ctx.fillStyle = sg;
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = "#090a08";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-15, -5);
  ctx.bezierCurveTo(-4, -2, 5, -4, 16, -3);
  ctx.strokeStyle = "rgba(190,156,115,.28)";
  ctx.lineWidth = 1.2;
  ctx.stroke();
  for (let i = 0; i < 10; i++) {
    ellipse(-15 + rand() * 34, -4 + rand() * 7, 1 + rand() * 2.5, 0.35,
      "rgba(189,145,99,.19)", rand());
  }
  ctx.restore();

  // Stem and handlebars.
  line(headTop.x, headTop.y, 402, 288, "#111411", 7);
  line(401, 289, 418, 278, "#151816", 6);
  line(416, 278, 438, 282, "#101310", 5);

  // Curved black handlebar.
  ctx.beginPath();
  ctx.moveTo(438, 282);
  ctx.bezierCurveTo(451, 284, 453, 294, 447, 301);
  ctx.bezierCurveTo(441, 308, 438, 313, 444, 319);
  ctx.strokeStyle = "#080b09";
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(415, 279);
  ctx.bezierCurveTo(406, 275, 405, 270, 410, 266);
  ctx.strokeStyle = "#0a0d0b";
  ctx.lineWidth = 5;
  ctx.stroke();

  // Rubber grips and brake levers.
  line(429, 279.6, 440, 282, "#252926", 8);
  for (let i = 0; i < 5; i++) {
    line(431 + i * 2, 278.4 + i * 0.45, 430 + i * 2, 284.1 + i * 0.45,
      "rgba(105,110,104,.3)", 0.7);
  }
  line(414, 277, 409, 267, "#262a27", 7);
  line(437, 285, 448, 296, "#303531", 2);
  line(414, 281, 405, 294, "#383d39", 2);

  // Brake cables.
  ctx.beginPath();
  ctx.moveTo(446, 291);
  ctx.bezierCurveTo(423, 286, 414, 304, 400, 344);
  ctx.strokeStyle = "#151815";
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(409, 273);
  ctx.bezierCurveTo(382, 282, 371, 315, 365, 369);
  ctx.strokeStyle = "#171a17";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Brake calipers.
  ctx.beginPath();
  ctx.arc(front.x, front.y - 61, 7, 0.2, Math.PI - 0.2);
  ctx.strokeStyle = "#252a26";
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(rear.x, rear.y - 61, 7, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Small reflectors and wheel valve.
  roundedRect(431, 351, 4, 11, 1, "#c07a28", "#27251e", 0.7);
  line(271, 334, 271, 342, "#1a1d1a", 1.2);
  line(440, 465, 441, 472, "#171a17", 1.2);

  // Scuffed tubing highlights.
  line(330, 314, 381, 321, "rgba(165,168,158,.18)", 1);
  line(337, 390, 392, 348, "rgba(173,177,167,.14)", 1);
  line(283, 385, 316, 324, "rgba(165,170,160,.14)", 1);

  // Foreground dirt and tiny debris.
  for (let i = 0; i < 42; i++) {
    const x = rand() * 512;
    const y = 470 + rand() * 40;
    line(x, y, x + rand() * 7 - 3.5, y + rand() * 2,
      `rgba(20,22,19,${0.1 + rand() * 0.26})`, 0.5 + rand());
  }

  // Subtle photographic vignette.
  const vignette = ctx.createRadialGradient(260, 245, 170, 260, 245, 390);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(0.72, "rgba(0,0,0,.025)");
  vignette.addColorStop(1, "rgba(8,10,8,.24)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}