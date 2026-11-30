async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.replaceChildren(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let seed = 1837465;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const ellipse = (x, y, rx, ry, fill, stroke, width = 1) => {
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
  };

  // Dark, warmly lit room.
  ctx.fillStyle = "#100d0c";
  ctx.fillRect(0, 0, 512, 512);

  let g = ctx.createRadialGradient(294, 272, 10, 294, 272, 335);
  g.addColorStop(0, "rgba(112,60,29,0.30)");
  g.addColorStop(0.42, "rgba(61,34,23,0.20)");
  g.addColorStop(1, "rgba(7,8,9,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  g = ctx.createRadialGradient(115, 250, 15, 115, 250, 260);
  g.addColorStop(0, "rgba(35,75,78,0.22)");
  g.addColorStop(0.55, "rgba(17,39,43,0.12)");
  g.addColorStop(1, "rgba(4,8,10,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 450);

  // Out-of-focus background motes.
  for (let i = 0; i < 25; i++) {
    const x = rnd() * 512;
    const y = 45 + rnd() * 265;
    const r = 0.5 + rnd() * 2.4;
    ctx.save();
    ctx.filter = `blur(${1 + rnd() * 2}px)`;
    ellipse(x, y, r, r, `rgba(214,164,106,${0.015 + rnd() * 0.035})`);
    ctx.restore();
  }

  // Tabletop.
  g = ctx.createLinearGradient(0, 333, 0, 512);
  g.addColorStop(0, "#261b16");
  g.addColorStop(0.16, "#1d1512");
  g.addColorStop(0.62, "#130f0d");
  g.addColorStop(1, "#0b0908");
  ctx.fillStyle = g;
  ctx.fillRect(0, 340, 512, 172);

  g = ctx.createLinearGradient(0, 334, 0, 356);
  g.addColorStop(0, "rgba(122,82,54,0)");
  g.addColorStop(0.55, "rgba(122,82,54,0.10)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 330, 512, 32);

  // Subtle wood grain.
  for (let i = 0; i < 82; i++) {
    const y = 350 + rnd() * 160;
    const x = rnd() * 460 - 30;
    const len = 35 + rnd() * 180;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(
      x + len * 0.3, y - 1.5 + rnd() * 3,
      x + len * 0.65, y - 1.5 + rnd() * 3,
      x + len, y + rnd() * 1.5
    );
    ctx.strokeStyle = rnd() > 0.45
      ? `rgba(126,82,52,${0.018 + rnd() * 0.035})`
      : `rgba(0,0,0,${0.025 + rnd() * 0.05})`;
    ctx.lineWidth = 0.4 + rnd() * 0.8;
    ctx.stroke();
  }

  // Trumpet's soft shadow and refracted light on the table.
  ctx.save();
  ctx.filter = "blur(13px)";
  ellipse(257, 354, 192, 16, "rgba(0,0,0,0.60)");
  ctx.restore();

  ctx.save();
  ctx.filter = "blur(4px)";
  ctx.globalCompositeOperation = "screen";
  ctx.beginPath();
  ctx.ellipse(179, 354, 113, 7, -0.02, 0.08, Math.PI - 0.08);
  ctx.strokeStyle = "rgba(94,160,158,0.10)";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(324, 359, 93, 5, 0.03, 0, Math.PI);
  ctx.strokeStyle = "rgba(235,152,76,0.08)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // Glass trumpet.
  ctx.save();
  ctx.translate(257, 281);
  ctx.rotate(-0.027);
  ctx.translate(-257, -281);

  function glassTube(path, width = 7) {
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.65)";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 3;
    ctx.strokeStyle = "rgba(39,70,72,0.38)";
    ctx.lineWidth = width + 2;
    ctx.stroke(path);
    ctx.restore();

    const glass = ctx.createLinearGradient(0, 238, 0, 340);
    glass.addColorStop(0, "rgba(210,244,242,0.52)");
    glass.addColorStop(0.22, "rgba(118,181,183,0.22)");
    glass.addColorStop(0.48, "rgba(175,220,217,0.10)");
    glass.addColorStop(0.73, "rgba(78,125,127,0.19)");
    glass.addColorStop(0.9, "rgba(244,173,98,0.27)");
    glass.addColorStop(1, "rgba(211,237,226,0.42)");
    ctx.strokeStyle = glass;
    ctx.lineWidth = width;
    ctx.stroke(path);

    ctx.strokeStyle = "rgba(197,232,229,0.09)";
    ctx.lineWidth = Math.max(1, width - 3);
    ctx.stroke(path);

    ctx.save();
    ctx.translate(0, -1.6);
    ctx.strokeStyle = "rgba(235,255,250,0.62)";
    ctx.lineWidth = 1.05;
    ctx.stroke(path);
    ctx.restore();

    ctx.save();
    ctx.translate(0, 2);
    ctx.strokeStyle = "rgba(255,177,95,0.29)";
    ctx.lineWidth = 0.9;
    ctx.stroke(path);
    ctx.restore();
  }

  // Bell body.
  const bell = new Path2D();
  bell.moveTo(199, 270);
  bell.bezierCurveTo(171, 263, 145, 240, 116, 226);
  bell.bezierCurveTo(103, 220, 94, 217, 86, 220);
  bell.bezierCurveTo(75, 231, 68, 254, 67, 280);
  bell.bezierCurveTo(68, 306, 75, 329, 86, 340);
  bell.bezierCurveTo(94, 343, 103, 340, 116, 334);
  bell.bezierCurveTo(145, 320, 171, 297, 199, 290);
  bell.closePath();

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.5)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 5;
  g = ctx.createLinearGradient(75, 219, 178, 340);
  g.addColorStop(0, "rgba(172,224,222,0.19)");
  g.addColorStop(0.2, "rgba(79,135,139,0.10)");
  g.addColorStop(0.47, "rgba(170,218,214,0.045)");
  g.addColorStop(0.72, "rgba(49,93,99,0.13)");
  g.addColorStop(0.91, "rgba(238,161,87,0.12)");
  g.addColorStop(1, "rgba(192,224,213,0.22)");
  ctx.fillStyle = g;
  ctx.fill(bell);
  ctx.restore();

  ctx.save();
  ctx.clip(bell);

  g = ctx.createLinearGradient(65, 0, 202, 0);
  g.addColorStop(0, "rgba(210,247,242,0.10)");
  g.addColorStop(0.25, "rgba(160,219,217,0.025)");
  g.addColorStop(0.62, "rgba(255,255,255,0.08)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(60, 210, 150, 140);

  ctx.beginPath();
  ctx.moveTo(91, 228);
  ctx.bezierCurveTo(125, 237, 154, 263, 193, 274);
  ctx.strokeStyle = "rgba(225,255,250,0.20)";
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(92, 230);
  ctx.bezierCurveTo(127, 241, 158, 266, 195, 274);
  ctx.strokeStyle = "rgba(242,255,251,0.60)";
  ctx.lineWidth = 1.25;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(78, 248);
  ctx.bezierCurveTo(115, 251, 147, 270, 188, 278);
  ctx.strokeStyle = "rgba(143,206,207,0.16)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(83, 328);
  ctx.bezierCurveTo(124, 317, 154, 295, 193, 285);
  ctx.strokeStyle = "rgba(255,177,96,0.25)";
  ctx.lineWidth = 3.2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(100, 333);
  ctx.bezierCurveTo(137, 315, 165, 293, 196, 287);
  ctx.strokeStyle = "rgba(225,244,231,0.35)";
  ctx.lineWidth = 0.9;
  ctx.stroke();
  ctx.restore();

  ctx.strokeStyle = "rgba(180,226,222,0.36)";
  ctx.lineWidth = 1.2;
  ctx.stroke(bell);

  // Dark visible interior of the bell.
  g = ctx.createRadialGradient(85, 273, 2, 82, 280, 61);
  g.addColorStop(0, "rgba(8,20,22,0.72)");
  g.addColorStop(0.55, "rgba(11,26,28,0.60)");
  g.addColorStop(0.86, "rgba(37,67,67,0.35)");
  g.addColorStop(1, "rgba(119,166,161,0.13)");
  ellipse(82, 280, 14.5, 58.5, g);

  g = ctx.createLinearGradient(0, 219, 0, 341);
  g.addColorStop(0, "rgba(225,250,244,0.72)");
  g.addColorStop(0.18, "rgba(126,190,190,0.38)");
  g.addColorStop(0.52, "rgba(95,151,153,0.28)");
  g.addColorStop(0.82, "rgba(244,177,103,0.38)");
  g.addColorStop(1, "rgba(224,241,224,0.61)");
  ellipse(82, 280, 16, 60, null, g, 4.3);
  ellipse(84, 280, 11.7, 54.5, null, "rgba(151,202,198,0.20)", 1);

  ctx.beginPath();
  ctx.ellipse(82, 280, 16.2, 60.2, 0, Math.PI * 0.58, Math.PI * 1.39);
  ctx.strokeStyle = "rgba(239,255,250,0.78)";
  ctx.lineWidth = 1.35;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(82, 280, 16.3, 60.2, 0, -0.37, 0.58);
  ctx.strokeStyle = "rgba(255,190,114,0.47)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Rear tuning slides and curved glass plumbing.
  let p = new Path2D();
  p.moveTo(216, 283);
  p.lineTo(216, 319);
  p.bezierCurveTo(216, 330, 222, 335, 233, 335);
  p.lineTo(248, 335);
  p.bezierCurveTo(258, 335, 262, 330, 262, 320);
  p.lineTo(262, 286);
  glassTube(p, 6.2);

  p = new Path2D();
  p.moveTo(246, 288);
  p.bezierCurveTo(246, 306, 238, 314, 224, 314);
  p.lineTo(207, 314);
  glassTube(p, 5.2);

  p = new Path2D();
  p.moveTo(342, 285);
  p.lineTo(342, 320);
  p.bezierCurveTo(342, 331, 349, 336, 360, 336);
  p.lineTo(383, 336);
  p.bezierCurveTo(394, 336, 399, 330, 399, 319);
  p.lineTo(399, 289);
  glassTube(p, 6.4);

  p = new Path2D();
  p.moveTo(324, 292);
  p.bezierCurveTo(324, 309, 316, 318, 302, 318);
  p.lineTo(287, 318);
  p.bezierCurveTo(279, 318, 275, 313, 275, 304);
  glassTube(p, 5.4);

  p = new Path2D();
  p.moveTo(198, 284);
  p.bezierCurveTo(204, 301, 213, 305, 226, 305);
  glassTube(p, 5.5);

  // Three transparent valve casings.
  function drawValve(x, heightOffset = 0) {
    const top = 259 + heightOffset;
    const bottom = 321;
    const body = new Path2D();
    body.moveTo(x + 2, top + 4);
    body.quadraticCurveTo(x + 2, top, x + 6, top);
    body.lineTo(x + 14, top);
    body.quadraticCurveTo(x + 18, top, x + 18, top + 4);
    body.lineTo(x + 18, bottom - 3);
    body.quadraticCurveTo(x + 18, bottom, x + 14, bottom);
    body.lineTo(x + 6, bottom);
    body.quadraticCurveTo(x + 2, bottom, x + 2, bottom - 3);
    body.closePath();

    g = ctx.createLinearGradient(x, 0, x + 20, 0);
    g.addColorStop(0, "rgba(202,239,233,0.40)");
    g.addColorStop(0.16, "rgba(116,177,179,0.15)");
    g.addColorStop(0.48, "rgba(190,226,220,0.055)");
    g.addColorStop(0.76, "rgba(49,93,97,0.22)");
    g.addColorStop(1, "rgba(220,239,224,0.42)");
    ctx.fillStyle = g;
    ctx.fill(body);
    ctx.strokeStyle = "rgba(167,214,211,0.38)";
    ctx.lineWidth = 1.1;
    ctx.stroke(body);

    ellipse(x + 10, top + 2, 9, 2.8, "rgba(136,190,190,0.14)", "rgba(218,244,237,0.49)", 1.2);
    ellipse(x + 10, bottom - 1, 8.7, 2.4, "rgba(61,105,108,0.15)", "rgba(238,190,132,0.31)", 1);

    ctx.beginPath();
    ctx.moveTo(x + 5, top + 8);
    ctx.lineTo(x + 5, bottom - 7);
    ctx.strokeStyle = "rgba(236,255,248,0.48)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + 15, top + 9);
    ctx.lineTo(x + 15, bottom - 5);
    ctx.strokeStyle = "rgba(255,177,99,0.23)";
    ctx.lineWidth = 0.9;
    ctx.stroke();

    p = new Path2D();
    p.moveTo(x + 10, top);
    p.lineTo(x + 10, 249 + heightOffset);
    glassTube(p, 3.8);

    g = ctx.createLinearGradient(x, 244 + heightOffset, x + 20, 254 + heightOffset);
    g.addColorStop(0, "rgba(223,247,239,0.58)");
    g.addColorStop(0.45, "rgba(112,169,169,0.20)");
    g.addColorStop(1, "rgba(237,183,121,0.40)");
    ellipse(x + 10, 247 + heightOffset, 11.5, 3.8, g, "rgba(219,241,231,0.48)", 1);
    ellipse(x + 10, 246.2 + heightOffset, 8, 1.6, "rgba(231,250,241,0.15)");
  }

  drawValve(265, -1);
  drawValve(295, 0);
  drawValve(325, 1);

  // Main pipe.
  p = new Path2D();
  p.moveTo(190, 280);
  p.bezierCurveTo(250, 277.5, 352, 276.5, 419, 279);
  glassTube(p, 8);

  p = new Path2D();
  p.moveTo(418, 279);
  p.lineTo(440, 279);
  glassTube(p, 5.3);

  // Small glass braces.
  for (const x of [207, 255, 359, 410]) {
    ctx.beginPath();
    ctx.ellipse(x, 279, 2.2, 6.2, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(213,240,232,0.40)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 1, 274);
    ctx.lineTo(x - 1, 278);
    ctx.strokeStyle = "rgba(255,255,248,0.60)";
    ctx.lineWidth = 0.7;
    ctx.stroke();
  }

  // Mouthpiece and its cup.
  const mouth = new Path2D();
  mouth.moveTo(438, 274.5);
  mouth.bezierCurveTo(445, 274, 451, 269.5, 456, 270);
  mouth.bezierCurveTo(460, 273, 460, 285, 456, 288);
  mouth.bezierCurveTo(451, 288.5, 445, 284, 438, 283.5);
  mouth.closePath();
  g = ctx.createLinearGradient(438, 270, 458, 289);
  g.addColorStop(0, "rgba(225,247,239,0.35)");
  g.addColorStop(0.5, "rgba(87,142,144,0.10)");
  g.addColorStop(1, "rgba(244,183,112,0.30)");
  ctx.fillStyle = g;
  ctx.fill(mouth);
  ctx.strokeStyle = "rgba(203,235,226,0.48)";
  ctx.lineWidth = 1.1;
  ctx.stroke(mouth);
  ellipse(456.5, 279, 2.8, 9, "rgba(19,39,40,0.24)", "rgba(226,243,232,0.51)", 1.3);

  // Pinpoint specular reflections in the glass.
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ellipse(155, 253, 1.6, 1, "rgba(239,255,250,0.70)");
  ellipse(237, 276, 2.2, 0.7, "rgba(255,255,247,0.62)");
  ellipse(375, 276.5, 2, 0.65, "rgba(244,255,248,0.56)");
  ellipse(275, 265, 0.8, 2.1, "rgba(255,255,250,0.60)");
  ctx.restore();
  ctx.restore();

  // Candlelight washing over the trumpet.
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  g = ctx.createRadialGradient(301, 307, 3, 301, 307, 177);
  g.addColorStop(0, "rgba(255,182,80,0.22)");
  g.addColorStop(0.28, "rgba(236,125,47,0.10)");
  g.addColorStop(0.67, "rgba(172,79,31,0.035)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(118, 130, 364, 354);
  ctx.restore();

  // Candle's reflection in the polished tabletop.
  ctx.save();
  ctx.filter = "blur(8px)";
  g = ctx.createLinearGradient(0, 451, 0, 512);
  g.addColorStop(0, "rgba(244,170,88,0.16)");
  g.addColorStop(0.45, "rgba(183,104,49,0.055)");
  g.addColorStop(1, "rgba(80,39,19,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(270, 451);
  ctx.lineTo(330, 451);
  ctx.lineTo(349, 512);
  ctx.lineTo(249, 512);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Cast shadow.
  ctx.save();
  ctx.filter = "blur(10px)";
  ctx.beginPath();
  ctx.moveTo(284, 446);
  ctx.bezierCurveTo(340, 447, 416, 464, 464, 489);
  ctx.bezierCurveTo(404, 483, 334, 470, 283, 459);
  ctx.closePath();
  ctx.fillStyle = "rgba(0,0,0,0.53)";
  ctx.fill();
  ctx.restore();

  ellipse(300, 454, 48, 10, "rgba(0,0,0,0.40)");

  // Ivory candle body.
  const candle = new Path2D();
  candle.moveTo(263, 346);
  candle.bezierCurveTo(265, 339, 280, 337, 300, 338);
  candle.bezierCurveTo(321, 337, 335, 340, 337, 347);
  candle.lineTo(337, 443);
  candle.bezierCurveTo(337, 452, 322, 458, 300, 458);
  candle.bezierCurveTo(278, 458, 263, 452, 263, 443);
  candle.closePath();

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.52)";
  ctx.shadowBlur = 9;
  ctx.shadowOffsetY = 5;
  g = ctx.createLinearGradient(263, 0, 337, 0);
  g.addColorStop(0, "#8c582f");
  g.addColorStop(0.09, "#c18b54");
  g.addColorStop(0.28, "#e9c994");
  g.addColorStop(0.48, "#f2dcae");
  g.addColorStop(0.68, "#d0a06a");
  g.addColorStop(0.87, "#91603a");
  g.addColorStop(1, "#513421");
  ctx.fillStyle = g;
  ctx.fill(candle);
  ctx.restore();

  ctx.save();
  ctx.clip(candle);
  g = ctx.createLinearGradient(0, 338, 0, 458);
  g.addColorStop(0, "rgba(255,238,193,0.30)");
  g.addColorStop(0.18, "rgba(255,222,167,0.07)");
  g.addColorStop(0.7, "rgba(66,34,19,0.08)");
  g.addColorStop(1, "rgba(29,17,12,0.30)");
  ctx.fillStyle = g;
  ctx.fillRect(258, 335, 84, 128);

  // Soft vertical wax irregularities.
  for (let i = 0; i < 13; i++) {
    const x = 267 + rnd() * 65;
    ctx.beginPath();
    ctx.moveTo(x, 351 + rnd() * 16);
    ctx.bezierCurveTo(x - 1, 380, x + 1, 414, x - 0.5, 448);
    ctx.strokeStyle = rnd() > 0.5
      ? `rgba(255,241,204,${0.025 + rnd() * 0.04})`
      : `rgba(86,49,27,${0.018 + rnd() * 0.035})`;
    ctx.lineWidth = 0.5 + rnd();
    ctx.stroke();
  }
  ctx.restore();

  // Melted wax crown.
  g = ctx.createRadialGradient(294, 340, 2, 300, 345, 40);
  g.addColorStop(0, "#f8e4b7");
  g.addColorStop(0.45, "#e7c58e");
  g.addColorStop(0.78, "#bd8750");
  g.addColorStop(1, "#79502f");
  ellipse(300, 345, 37, 11.5, g);

  ellipse(301, 345, 24, 6.3, "rgba(105,63,32,0.34)");
  ellipse(299, 343.7, 20, 4.5, "rgba(244,205,143,0.24)");

  ctx.beginPath();
  ctx.ellipse(300, 345, 36.5, 11, 0, Math.PI * 1.05, Math.PI * 1.91);
  ctx.strokeStyle = "rgba(255,241,201,0.55)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Wax rivulets.
  const drips = new Path2D();
  drips.moveTo(266, 344);
  drips.bezierCurveTo(269, 342, 273, 342, 277, 343);
  drips.lineTo(277, 364);
  drips.bezierCurveTo(277, 372, 274, 378, 271, 376);
  drips.bezierCurveTo(267, 373, 270, 359, 266, 354);
  drips.closePath();
  drips.moveTo(319, 342);
  drips.bezierCurveTo(323, 341, 328, 342, 331, 344);
  drips.lineTo(329, 359);
  drips.bezierCurveTo(328, 365, 324, 366, 322, 362);
  drips.bezierCurveTo(320, 357, 323, 350, 319, 342);
  drips.closePath();
  drips.moveTo(287, 340);
  drips.bezierCurveTo(291, 339, 294, 339, 297, 340);
  drips.lineTo(294, 353);
  drips.bezierCurveTo(293, 358, 289, 359, 288, 354);
  drips.closePath();

  g = ctx.createLinearGradient(263, 340, 334, 372);
  g.addColorStop(0, "#d6a66c");
  g.addColorStop(0.42, "#f0d5a3");
  g.addColorStop(0.75, "#d0a06a");
  g.addColorStop(1, "#97633b");
  ctx.fillStyle = g;
  ctx.fill(drips);

  ctx.beginPath();
  ctx.moveTo(272, 348);
  ctx.bezierCurveTo(274, 355, 271, 367, 273, 372);
  ctx.strokeStyle = "rgba(255,237,195,0.42)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Base rim and wick.
  ctx.beginPath();
  ctx.ellipse(300, 444, 36.5, 12.5, 0, 0.05, Math.PI - 0.05);
  ctx.strokeStyle = "rgba(71,40,24,0.22)";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(301, 344);
  ctx.bezierCurveTo(302, 339, 299, 335, 300, 330);
  ctx.strokeStyle = "#2a1b14";
  ctx.lineWidth = 2.1;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(300.5, 334);
  ctx.lineTo(300, 330);
  ctx.strokeStyle = "rgba(255,134,48,0.85)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Flame bloom.
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  g = ctx.createRadialGradient(301, 307, 1, 301, 307, 112);
  g.addColorStop(0, "rgba(255,190,80,0.30)");
  g.addColorStop(0.19, "rgba(255,142,45,0.15)");
  g.addColorStop(0.48, "rgba(225,91,25,0.05)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(184, 190, 234, 234);
  ctx.restore();

  const flame = new Path2D();
  flame.moveTo(300, 335);
  flame.bezierCurveTo(287, 331, 284, 317, 290, 301);
  flame.bezierCurveTo(295, 288, 303, 279, 303, 260);
  flame.bezierCurveTo(317, 279, 322, 298, 317, 315);
  flame.bezierCurveTo(313, 328, 308, 334, 300, 335);
  flame.closePath();

  ctx.save();
  ctx.filter = "blur(10px)";
  ctx.fillStyle = "rgba(255,142,40,0.42)";
  ctx.fill(flame);
  ctx.restore();

  g = ctx.createLinearGradient(302, 260, 300, 336);
  g.addColorStop(0, "rgba(255,179,65,0.34)");
  g.addColorStop(0.23, "rgba(255,177,54,0.75)");
  g.addColorStop(0.57, "rgba(255,194,70,0.94)");
  g.addColorStop(0.82, "rgba(255,224,133,0.98)");
  g.addColorStop(1, "rgba(255,244,198,0.95)");
  ctx.fillStyle = g;
  ctx.fill(flame);

  const core = new Path2D();
  core.moveTo(300, 331);
  core.bezierCurveTo(292, 325, 293, 314, 298, 303);
  core.bezierCurveTo(301, 297, 303, 291, 303, 284);
  core.bezierCurveTo(311, 299, 312, 315, 307, 325);
  core.bezierCurveTo(305, 329, 302, 331, 300, 331);
  core.closePath();
  g = ctx.createRadialGradient(300, 318, 1, 301, 313, 24);
  g.addColorStop(0, "#fffdf0");
  g.addColorStop(0.55, "#fff4c7");
  g.addColorStop(1, "rgba(255,221,123,0.30)");
  ctx.fillStyle = g;
  ctx.fill(core);

  ctx.beginPath();
  ctx.moveTo(294, 332);
  ctx.quadraticCurveTo(300, 337, 307, 332);
  ctx.quadraticCurveTo(301, 328, 294, 332);
  ctx.fillStyle = "rgba(102,145,153,0.48)";
  ctx.fill();

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ellipse(298, 313, 1.4, 7, "rgba(255,255,244,0.54)");
  ctx.restore();

  // Vignette.
  g = ctx.createRadialGradient(256, 267, 155, 256, 267, 375);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(0.63, "rgba(0,0,0,0.08)");
  g.addColorStop(0.86, "rgba(0,0,0,0.38)");
  g.addColorStop(1, "rgba(0,0,0,0.72)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Fine photographic grain.
  const noise = document.createElement("canvas");
  noise.width = 256;
  noise.height = 256;
  const nctx = noise.getContext("2d");
  const image = nctx.createImageData(256, 256);
  for (let i = 0; i < image.data.length; i += 4) {
    const v = Math.floor(rnd() * 255);
    image.data[i] = v;
    image.data[i + 1] = v;
    image.data[i + 2] = v;
    image.data[i + 3] = 20;
  }
  nctx.putImageData(image, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = "soft-light";
  ctx.globalAlpha = 0.16;
  ctx.drawImage(noise, 0, 0, 512, 512);
  ctx.restore();
}