async function render(stage) {
  stage.innerHTML = "";
  stage.style.background = "#11120f";

  const canvas = document.createElement("canvas");
  const scale = 3;
  canvas.width = 512 * scale;
  canvas.height = 512 * scale;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);

  let seed = 74219;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const linear = (x0, y0, x1, y1, stops) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  };

  const radial = (x0, y0, r0, x1, y1, r1, stops) => {
    const g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  };

  function roundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function softEllipse(x, y, rx, ry, color, blur = 8) {
    ctx.save();
    ctx.filter = `blur(${blur}px)`;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function trackedText(text, x, y, spacing, font, color) {
    ctx.save();
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = "left";
    const widths = [...text].map(ch => ctx.measureText(ch).width);
    const total = widths.reduce((a, b) => a + b, 0) + spacing * (text.length - 1);
    let px = x - total / 2;
    [...text].forEach((ch, i) => {
      ctx.fillText(ch, px, y);
      px += widths[i] + spacing;
    });
    ctx.restore();
  }

  // Dark, warmly lit studio backdrop.
  ctx.fillStyle = linear(0, 0, 0, 512, [
    [0, "#24241f"],
    [0.48, "#191a16"],
    [1, "#090b0a"]
  ]);
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = radial(150, 120, 8, 205, 220, 335, [
    [0, "rgba(174,137,82,.25)"],
    [0.35, "rgba(111,91,58,.12)"],
    [0.72, "rgba(30,31,25,.03)"],
    [1, "rgba(0,0,0,.48)"]
  ]);
  ctx.fillRect(0, 0, 512, 512);

  ctx.save();
  ctx.filter = "blur(18px)";
  ctx.fillStyle = "rgba(189,146,79,.035)";
  ctx.fillRect(52, -20, 42, 390);
  ctx.fillStyle = "rgba(221,190,133,.025)";
  ctx.fillRect(310, -30, 20, 390);
  ctx.restore();

  // Subtle, defocused points in the distant background.
  ctx.save();
  ctx.filter = "blur(5px)";
  [
    [55, 132, 4, .09], [454, 108, 3, .07], [417, 192, 5, .045],
    [78, 258, 3, .05], [301, 83, 2.5, .07], [473, 285, 4, .035]
  ].forEach(([x, y, r, a]) => {
    ctx.fillStyle = `rgba(226,184,111,${a})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // Fine atmospheric grain.
  for (let i = 0; i < 1400; i++) {
    const x = rnd() * 512;
    const y = rnd() * 365;
    const a = rnd() * .026;
    ctx.fillStyle = rnd() > .5 ? `rgba(255,244,216,${a})` : `rgba(0,0,0,${a})`;
    ctx.fillRect(x, y, .45 + rnd() * .55, .45 + rnd() * .55);
  }

  // Polished walnut tabletop.
  ctx.fillStyle = linear(0, 358, 0, 512, [
    [0, "#352a20"],
    [.08, "#2c221b"],
    [.48, "#201712"],
    [1, "#100d0b"]
  ]);
  ctx.fillRect(0, 360, 512, 152);

  ctx.fillStyle = linear(0, 357, 0, 367, [
    [0, "rgba(211,169,107,0)"],
    [.45, "rgba(211,169,107,.12)"],
    [1, "rgba(0,0,0,0)"]
  ]);
  ctx.fillRect(0, 356, 512, 13);

  for (let i = 0; i < 105; i++) {
    const y = 365 + rnd() * 147;
    const light = rnd() > .56;
    ctx.strokeStyle = light
      ? `rgba(164,115,69,${.012 + rnd() * .035})`
      : `rgba(0,0,0,${.025 + rnd() * .06})`;
    ctx.lineWidth = .3 + rnd() * 1.1;
    ctx.beginPath();
    const start = -30 + rnd() * 100;
    ctx.moveTo(start, y);
    ctx.bezierCurveTo(
      140, y + (rnd() - .5) * 8,
      340, y + (rnd() - .5) * 11,
      550, y + (rnd() - .5) * 5
    );
    ctx.stroke();
  }

  ctx.fillStyle = radial(205, 422, 0, 205, 422, 220, [
    [0, "rgba(197,128,57,.07)"],
    [1, "rgba(197,128,57,0)"]
  ]);
  ctx.fillRect(0, 360, 512, 152);

  // Ground shadows and soft reflections.
  softEllipse(205, 454, 112, 15, "rgba(0,0,0,.72)", 10);
  softEllipse(397, 415, 62, 10, "rgba(0,0,0,.57)", 8);
  softEllipse(354, 460, 78, 12, "rgba(0,0,0,.72)", 8);

  ctx.save();
  ctx.filter = "blur(7px)";
  ctx.fillStyle = linear(0, 450, 0, 512, [
    [0, "rgba(163,86,27,.18)"],
    [.45, "rgba(119,58,20,.07)"],
    [1, "rgba(60,31,16,0)"]
  ]);
  ctx.beginPath();
  ctx.moveTo(137, 450);
  ctx.lineTo(249, 450);
  ctx.lineTo(270, 512);
  ctx.lineTo(111, 512);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = linear(0, 452, 0, 512, [
    [0, "rgba(220,158,75,.12)"],
    [1, "rgba(220,158,75,0)"]
  ]);
  ctx.beginPath();
  ctx.moveTo(313, 452);
  ctx.lineTo(393, 452);
  ctx.lineTo(411, 512);
  ctx.lineTo(297, 512);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  function bottleShape() {
    ctx.beginPath();
    ctx.moveTo(178, 104);
    ctx.lineTo(178, 172);
    ctx.bezierCurveTo(178, 190, 162, 199, 143, 209);
    ctx.bezierCurveTo(125, 219, 119, 233, 118, 255);
    ctx.lineTo(113, 416);
    ctx.bezierCurveTo(112, 438, 124, 449, 145, 452);
    ctx.bezierCurveTo(174, 455, 216, 455, 242, 452);
    ctx.bezierCurveTo(263, 449, 274, 437, 272, 416);
    ctx.lineTo(267, 255);
    ctx.bezierCurveTo(266, 233, 259, 219, 241, 209);
    ctx.bezierCurveTo(222, 199, 207, 190, 207, 172);
    ctx.lineTo(207, 104);
    ctx.closePath();
  }

  // A faint amber aura from light passing through the bottle.
  softEllipse(190, 306, 83, 159, "rgba(157,80,24,.10)", 18);

  ctx.save();
  ctx.translate(4, 4);
  ctx.filter = "blur(5px)";
  bottleShape();
  ctx.fillStyle = "rgba(0,0,0,.52)";
  ctx.fill();
  ctx.restore();

  // Amber glass body.
  bottleShape();
  ctx.fillStyle = linear(111, 0, 274, 0, [
    [0, "#100d09"],
    [.055, "#38200f"],
    [.13, "#7b4017"],
    [.24, "#a55e22"],
    [.37, "#69300e"],
    [.52, "#a96625"],
    [.63, "#864313"],
    [.79, "#4a230d"],
    [.92, "#21150d"],
    [1, "#0b0d0b"]
  ]);
  ctx.fill();

  ctx.save();
  bottleShape();
  ctx.clip();

  // Whiskey visible through the shoulder and body.
  ctx.fillStyle = linear(113, 0, 273, 0, [
    [0, "rgba(28,12,5,.86)"],
    [.12, "rgba(109,45,8,.72)"],
    [.29, "rgba(197,104,25,.48)"],
    [.48, "rgba(132,55,9,.55)"],
    [.62, "rgba(205,116,33,.42)"],
    [.84, "rgba(80,28,6,.72)"],
    [1, "rgba(14,10,7,.9)"]
  ]);
  ctx.fillRect(108, 196, 172, 264);

  ctx.fillStyle = linear(0, 183, 0, 453, [
    [0, "rgba(234,169,77,.16)"],
    [.16, "rgba(101,44,10,.05)"],
    [.68, "rgba(48,17,5,.04)"],
    [1, "rgba(4,6,5,.7)"]
  ]);
  ctx.fillRect(108, 180, 172, 278);

  ctx.fillStyle = radial(164, 270, 2, 164, 270, 115, [
    [0, "rgba(255,191,88,.18)"],
    [.45, "rgba(218,125,37,.055)"],
    [1, "rgba(0,0,0,0)"]
  ]);
  ctx.fillRect(110, 170, 165, 285);

  // Dark glass edges and luminous vertical reflections.
  ctx.fillStyle = linear(111, 0, 151, 0, [
    [0, "rgba(0,0,0,.78)"],
    [.5, "rgba(0,0,0,.17)"],
    [1, "rgba(0,0,0,0)"]
  ]);
  ctx.fillRect(110, 202, 48, 250);

  ctx.fillStyle = linear(236, 0, 275, 0, [
    [0, "rgba(0,0,0,0)"],
    [.62, "rgba(0,0,0,.28)"],
    [1, "rgba(0,0,0,.86)"]
  ]);
  ctx.fillRect(232, 194, 45, 260);

  ctx.fillStyle = linear(130, 0, 151, 0, [
    [0, "rgba(255,231,183,0)"],
    [.4, "rgba(255,224,166,.18)"],
    [.58, "rgba(255,240,205,.28)"],
    [1, "rgba(255,231,183,0)"]
  ]);
  ctx.beginPath();
  ctx.moveTo(139, 211);
  ctx.bezierCurveTo(128, 255, 130, 362, 133, 422);
  ctx.lineTo(148, 433);
  ctx.bezierCurveTo(144, 345, 148, 259, 154, 205);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = linear(240, 0, 254, 0, [
    [0, "rgba(255,199,112,0)"],
    [.55, "rgba(255,190,94,.18)"],
    [1, "rgba(255,199,112,0)"]
  ]);
  ctx.fillRect(240, 219, 15, 203);

  // Neck glass.
  ctx.fillStyle = linear(177, 0, 208, 0, [
    [0, "rgba(14,12,8,.8)"],
    [.19, "rgba(244,190,105,.2)"],
    [.37, "rgba(255,224,163,.3)"],
    [.54, "rgba(116,57,19,.08)"],
    [.84, "rgba(27,17,9,.48)"],
    [1, "rgba(5,8,7,.75)"]
  ]);
  ctx.fillRect(176, 105, 34, 86);

  // Heavy heel of the bottle.
  ctx.fillStyle = linear(0, 420, 0, 455, [
    [0, "rgba(9,10,8,0)"],
    [.38, "rgba(7,9,7,.32)"],
    [.72, "rgba(4,7,6,.76)"],
    [1, "rgba(0,0,0,.9)"]
  ]);
  ctx.fillRect(110, 418, 166, 38);

  ctx.restore();

  // Contour, shoulder and base glints.
  bottleShape();
  ctx.strokeStyle = linear(112, 0, 274, 0, [
    [0, "rgba(233,196,137,.13)"],
    [.12, "rgba(255,223,165,.34)"],
    [.34, "rgba(255,223,165,.03)"],
    [.76, "rgba(232,166,82,.08)"],
    [.95, "rgba(220,164,88,.25)"],
    [1, "rgba(255,255,255,.06)"]
  ]);
  ctx.lineWidth = 1.25;
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,214,145,.18)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(128, 226);
  ctx.bezierCurveTo(151, 209, 171, 206, 181, 185);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,190,100,.12)";
  ctx.beginPath();
  ctx.moveTo(256, 225);
  ctx.bezierCurveTo(235, 210, 216, 205, 207, 185);
  ctx.stroke();

  ctx.strokeStyle = "rgba(235,182,105,.23)";
  ctx.beginPath();
  ctx.ellipse(193, 438, 72, 10, 0, 0, Math.PI);
  ctx.stroke();

  ctx.save();
  ctx.globalAlpha = .16;
  trackedText("WHISTLEPIG  •  VERMONT", 193, 442, 1.1, "5px Georgia", "#e6b976");
  ctx.restore();

  // Black capsule and neck bands.
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.65)";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 3;
  roundedRect(172, 69, 42, 43, 5);
  ctx.fillStyle = linear(172, 0, 214, 0, [
    [0, "#090b0a"],
    [.18, "#24251f"],
    [.38, "#39382e"],
    [.55, "#181a17"],
    [.84, "#080a09"],
    [1, "#030504"]
  ]);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = linear(0, 68, 0, 77, [
    [0, "#414037"],
    [.45, "#252720"],
    [1, "#111410"]
  ]);
  ctx.beginPath();
  ctx.ellipse(193, 73, 20, 5.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(218,203,163,.17)";
  ctx.lineWidth = .7;
  ctx.stroke();

  for (let x = 175; x < 213; x += 3.1) {
    ctx.strokeStyle = x < 190 ? "rgba(255,255,235,.055)" : "rgba(0,0,0,.2)";
    ctx.lineWidth = .65;
    ctx.beginPath();
    ctx.moveTo(x, 77);
    ctx.lineTo(x, 106);
    ctx.stroke();
  }

  ctx.fillStyle = linear(172, 0, 214, 0, [
    [0, "#6d532c"],
    [.28, "#c09a54"],
    [.5, "#e0bc72"],
    [.76, "#826431"],
    [1, "#44361f"]
  ]);
  ctx.fillRect(172, 102, 42, 4);
  ctx.fillStyle = "rgba(255,228,166,.24)";
  ctx.fillRect(174, 102, 38, .7);

  ctx.fillStyle = linear(176, 0, 210, 0, [
    [0, "#171713"],
    [.35, "#514b38"],
    [.58, "#26271f"],
    [1, "#0a0c0a"]
  ]);
  roundedRect(176, 109, 34, 8, 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(227,187,111,.28)";
  ctx.lineWidth = .7;
  ctx.beginPath();
  ctx.moveTo(178, 116);
  ctx.lineTo(208, 116);
  ctx.stroke();

  // Ivory paper label with curved shading.
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.58)";
  ctx.shadowBlur = 7;
  ctx.shadowOffsetX = 2;
  ctx.shadowOffsetY = 4;
  roundedRect(127, 252, 132, 158, 4);
  ctx.fillStyle = "#d8cba9";
  ctx.fill();
  ctx.restore();

  ctx.save();
  roundedRect(127, 252, 132, 158, 4);
  ctx.clip();
  ctx.fillStyle = linear(127, 0, 259, 0, [
    [0, "#aa9b79"],
    [.08, "#d2c39e"],
    [.27, "#eee3c6"],
    [.52, "#f4ead0"],
    [.76, "#e5d8b8"],
    [.93, "#c3b28d"],
    [1, "#978765"]
  ]);
  ctx.fillRect(127, 252, 132, 158);

  ctx.fillStyle = linear(0, 252, 0, 410, [
    [0, "rgba(255,255,241,.2)"],
    [.42, "rgba(255,255,255,0)"],
    [1, "rgba(92,66,33,.12)"]
  ]);
  ctx.fillRect(127, 252, 132, 158);

  for (let i = 0; i < 320; i++) {
    const x = 128 + rnd() * 130;
    const y = 253 + rnd() * 156;
    ctx.fillStyle = rnd() > .45
      ? `rgba(83,63,35,${rnd() * .045})`
      : `rgba(255,255,246,${rnd() * .12})`;
    ctx.fillRect(x, y, .4 + rnd() * .8, .35 + rnd() * .6);
  }
  ctx.restore();

  roundedRect(131.5, 256.5, 123, 149, 2);
  ctx.strokeStyle = "rgba(44,57,42,.68)";
  ctx.lineWidth = 1;
  ctx.stroke();
  roundedRect(134.5, 259.5, 117, 143, 1);
  ctx.strokeStyle = "rgba(70,69,47,.22)";
  ctx.lineWidth = .55;
  ctx.stroke();

  // Small pig emblem.
  ctx.save();
  ctx.translate(193, 278);
  ctx.strokeStyle = "#263d31";
  ctx.fillStyle = "#263d31";
  ctx.lineWidth = 1.25;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(-16, 0);
  ctx.bezierCurveTo(-16, -8, -7, -11, 3, -9);
  ctx.bezierCurveTo(9, -9, 13, -6, 14, -2);
  ctx.lineTo(19, -1);
  ctx.bezierCurveTo(21, 1, 19, 5, 15, 5);
  ctx.lineTo(11, 5);
  ctx.bezierCurveTo(7, 10, -6, 10, -12, 5);
  ctx.lineTo(-14, 10);
  ctx.moveTo(-5, 8);
  ctx.lineTo(-5, 12);
  ctx.moveTo(8, 7);
  ctx.lineTo(9, 11);
  ctx.moveTo(-10, -7);
  ctx.lineTo(-13, -13);
  ctx.lineTo(-5, -9);
  ctx.moveTo(-16, -1);
  ctx.bezierCurveTo(-22, -5, -22, 3, -18, 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(11, -3, 1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  trackedText("FARMSTOCK  •  VERMONT", 193, 266, .8, "4.8px Georgia", "#425143");
  trackedText("WHISTLEPIG", 193, 307, .75, "bold 15px Georgia", "#20372c");

  ctx.strokeStyle = "rgba(37,57,44,.6)";
  ctx.lineWidth = .75;
  ctx.beginPath();
  ctx.moveTo(145, 316);
  ctx.lineTo(241, 316);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(163, 319);
  ctx.lineTo(223, 319);
  ctx.stroke();

  trackedText("SMOKED", 193, 340, 2.1, "bold 12px Georgia", "#273c30");
  trackedText("BARREL-AGED", 193, 356, 1.2, "bold 9.5px Georgia", "#273c30");
  trackedText("RYE", 193, 381, 3, "bold 22px Georgia", "#20372c");

  trackedText("STRAIGHT RYE WHISKEY", 193, 393, .65, "5.7px Georgia", "#3e4c3d");
  trackedText("750 ml   •   45% ALC/VOL", 193, 401, .45, "4.7px Georgia", "#56604c");

  // Gentle glass reflections crossing the label edges.
  ctx.fillStyle = linear(124, 0, 143, 0, [
    [0, "rgba(255,255,255,0)"],
    [.45, "rgba(255,251,229,.12)"],
    [1, "rgba(255,255,255,0)"]
  ]);
  ctx.fillRect(126, 251, 18, 158);

  function drawIce(x, y, w, h, angle, strength = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    roundedRect(-w / 2, -h / 2, w, h, 5);
    ctx.fillStyle = linear(-w / 2, -h / 2, w / 2, h / 2, [
      [0, `rgba(236,240,218,${.18 * strength})`],
      [.35, `rgba(196,211,197,${.055 * strength})`],
      [.72, `rgba(255,222,163,${.09 * strength})`],
      [1, `rgba(211,224,214,${.16 * strength})`]
    ]);
    ctx.fill();
    ctx.strokeStyle = `rgba(236,239,217,${.37 * strength})`;
    ctx.lineWidth = .9;
    ctx.stroke();

    ctx.strokeStyle = `rgba(255,244,215,${.19 * strength})`;
    ctx.lineWidth = .65;
    ctx.beginPath();
    ctx.moveTo(-w * .32, -h * .28);
    ctx.lineTo(w * .2, -h * .36);
    ctx.lineTo(w * .34, h * .18);
    ctx.lineTo(-w * .12, h * .33);
    ctx.closePath();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-w * .32, -h * .28);
    ctx.lineTo(-w * .12, h * .33);
    ctx.moveTo(w * .2, -h * .36);
    ctx.lineTo(w * .07, h * .05);
    ctx.stroke();
    ctx.restore();
  }

  function drawGlass(cx, top, bottom, topW, bottomW, liquidY, front) {
    const l = cx - topW / 2;
    const r = cx + topW / 2;
    const bl = cx - bottomW / 2;
    const br = cx + bottomW / 2;
    const strength = front ? 1 : .78;

    function outerGlass() {
      ctx.beginPath();
      ctx.moveTo(l + 1, top + 2);
      ctx.bezierCurveTo(l + 2, top + 42, bl - 1, bottom - 30, bl + 3, bottom - 10);
      ctx.quadraticCurveTo(bl + 5, bottom - 3, bl + 12, bottom - 1);
      ctx.quadraticCurveTo(cx, bottom + 3, br - 12, bottom - 1);
      ctx.quadraticCurveTo(br - 5, bottom - 3, br - 3, bottom - 10);
      ctx.bezierCurveTo(br + 1, bottom - 30, r - 2, top + 42, r - 1, top + 2);
      ctx.closePath();
    }

    ctx.save();
    outerGlass();
    ctx.clip();

    ctx.fillStyle = linear(l, 0, r, 0, [
      [0, `rgba(205,220,211,${.13 * strength})`],
      [.06, `rgba(229,236,222,${.07 * strength})`],
      [.18, "rgba(208,222,213,.018)"],
      [.48, "rgba(255,255,255,.012)"],
      [.78, "rgba(199,215,207,.025)"],
      [.95, `rgba(222,229,212,${.08 * strength})`],
      [1, `rgba(228,228,203,${.16 * strength})`]
    ]);
    ctx.fillRect(l - 2, top, topW + 4, bottom - top + 3);

    // Soft distorted vertical reflections in the clear glass.
    ctx.fillStyle = linear(l + 8, 0, l + 24, 0, [
      [0, "rgba(255,255,255,0)"],
      [.5, `rgba(238,238,213,${.045 * strength})`],
      [1, "rgba(255,255,255,0)"]
    ]);
    ctx.fillRect(l + 6, top + 8, 24, bottom - top - 12);

    // Ice, partly above the whiskey.
    if (front) {
      drawIce(cx - 20, liquidY - 23, 44, 43, -.19, .95);
      drawIce(cx + 20, liquidY - 10, 39, 39, .27, .85);
    } else {
      drawIce(cx - 9, liquidY - 20, 37, 38, -.22, .68);
      drawIce(cx + 18, liquidY - 5, 30, 32, .25, .55);
    }

    const t = (liquidY - top) / (bottom - top);
    const liquidTopW = topW + (bottomW - topW) * t - 10;
    const liquidL = cx - liquidTopW / 2;
    const liquidR = cx + liquidTopW / 2;
    const liquidBaseW = bottomW - 14;

    ctx.beginPath();
    ctx.moveTo(liquidL, liquidY);
    ctx.bezierCurveTo(
      liquidL + 2, liquidY + 25,
      cx - liquidBaseW / 2 - 1, bottom - 28,
      cx - liquidBaseW / 2, bottom - 17
    );
    ctx.quadraticCurveTo(cx, bottom - 9, cx + liquidBaseW / 2, bottom - 17);
    ctx.bezierCurveTo(
      cx + liquidBaseW / 2 + 1, bottom - 28,
      liquidR - 2, liquidY + 25,
      liquidR, liquidY
    );
    ctx.closePath();
    ctx.fillStyle = linear(liquidL, 0, liquidR, 0, [
      [0, `rgba(87,39,10,${.62 * strength})`],
      [.13, `rgba(174,89,21,${.72 * strength})`],
      [.34, `rgba(211,128,39,${.66 * strength})`],
      [.52, `rgba(161,74,14,${.72 * strength})`],
      [.7, `rgba(204,112,26,${.69 * strength})`],
      [.9, `rgba(107,45,8,${.72 * strength})`],
      [1, `rgba(54,29,12,${.58 * strength})`]
    ]);
    ctx.fill();

    ctx.fillStyle = linear(0, liquidY, 0, bottom - 10, [
      [0, "rgba(255,191,83,.08)"],
      [.5, "rgba(105,45,7,.04)"],
      [1, "rgba(41,22,9,.42)"]
    ]);
    ctx.fillRect(liquidL, liquidY, liquidTopW, bottom - liquidY);

    // Amber meniscus.
    ctx.fillStyle = radial(cx - 9, liquidY - 2, 1, cx, liquidY, liquidTopW / 2, [
      [0, `rgba(237,174,82,${.47 * strength})`],
      [.58, `rgba(176,91,20,${.54 * strength})`],
      [1, `rgba(86,41,12,${.6 * strength})`]
    ]);
    ctx.beginPath();
    ctx.ellipse(cx, liquidY, liquidTopW / 2, front ? 6.7 : 5.7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(255,201,114,${.31 * strength})`;
    ctx.lineWidth = .75;
    ctx.stroke();

    // Refracted strips through the liquid.
    ctx.fillStyle = linear(cx - 33, 0, cx - 19, 0, [
      [0, "rgba(255,220,151,0)"],
      [.5, `rgba(255,214,137,${.12 * strength})`],
      [1, "rgba(255,220,151,0)"]
    ]);
    ctx.fillRect(cx - 34, liquidY + 3, 17, bottom - liquidY - 25);

    // Thick, clear base.
    ctx.fillStyle = linear(0, bottom - 20, 0, bottom + 2, [
      [0, "rgba(216,225,211,.025)"],
      [.26, `rgba(223,228,208,${.1 * strength})`],
      [.5, `rgba(48,45,35,${.21 * strength})`],
      [.74, `rgba(223,224,199,${.18 * strength})`],
      [1, `rgba(221,218,192,${.09 * strength})`]
    ]);
    ctx.fillRect(bl - 2, bottom - 20, bottomW + 4, 24);

    ctx.restore();

    // Outer glass contour.
    outerGlass();
    ctx.strokeStyle = linear(l, 0, r, 0, [
      [0, `rgba(242,241,218,${.55 * strength})`],
      [.08, `rgba(217,226,215,${.15 * strength})`],
      [.35, "rgba(255,255,255,.025)"],
      [.72, "rgba(255,255,255,.035)"],
      [.94, `rgba(231,225,200,${.19 * strength})`],
      [1, `rgba(246,226,187,${.48 * strength})`]
    ]);
    ctx.lineWidth = front ? 1.35 : 1.05;
    ctx.stroke();

    // Elliptical lip with a darker far edge and bright front edge.
    ctx.fillStyle = "rgba(9,13,11,.12)";
    ctx.beginPath();
    ctx.ellipse(cx, top + 2, topW / 2, front ? 8 : 6.8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = `rgba(229,233,215,${.39 * strength})`;
    ctx.lineWidth = front ? 1.35 : 1;
    ctx.beginPath();
    ctx.ellipse(cx, top + 2, topW / 2, front ? 8 : 6.8, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = `rgba(246,242,216,${.57 * strength})`;
    ctx.lineWidth = front ? 1.8 : 1.25;
    ctx.beginPath();
    ctx.ellipse(cx, top + 2, topW / 2 - .5, front ? 8 : 6.8, 0, .03, Math.PI - .03);
    ctx.stroke();

    ctx.strokeStyle = `rgba(195,207,199,${.19 * strength})`;
    ctx.lineWidth = .75;
    ctx.beginPath();
    ctx.ellipse(cx, top + 2, topW / 2 - 4, front ? 5.6 : 4.8, 0, Math.PI, Math.PI * 2);
    ctx.stroke();

    // Long specular highlights.
    ctx.strokeStyle = linear(0, top + 12, 0, bottom - 14, [
      [0, "rgba(255,255,240,.08)"],
      [.18, `rgba(255,255,237,${.55 * strength})`],
      [.53, `rgba(255,255,237,${.15 * strength})`],
      [.85, `rgba(255,244,216,${.34 * strength})`],
      [1, "rgba(255,255,255,0)"]
    ]);
    ctx.lineWidth = front ? 2.1 : 1.45;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(l + 8, top + 17);
    ctx.bezierCurveTo(l + 7, top + 52, bl + 10, bottom - 43, bl + 11, bottom - 22);
    ctx.stroke();

    ctx.strokeStyle = `rgba(255,231,190,${.32 * strength})`;
    ctx.lineWidth = front ? 1.25 : .9;
    ctx.beginPath();
    ctx.moveTo(r - 7, top + 19);
    ctx.bezierCurveTo(r - 8, top + 51, br - 8, bottom - 49, br - 9, bottom - 29);
    ctx.stroke();

    ctx.strokeStyle = `rgba(255,255,236,${.29 * strength})`;
    ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.moveTo(l + 14, top + 13);
    ctx.lineTo(l + 14, top + (front ? 50 : 41));
    ctx.stroke();

    // Base ridges and bright underside.
    ctx.strokeStyle = `rgba(231,225,199,${.24 * strength})`;
    ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.ellipse(cx, bottom - 12, bottomW / 2 - 5, 5.2, 0, 0, Math.PI);
    ctx.stroke();

    ctx.strokeStyle = `rgba(242,229,197,${.38 * strength})`;
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.ellipse(cx, bottom - 2, bottomW / 2 - 10, 4.4, 0, 0, Math.PI);
    ctx.stroke();

    ctx.strokeStyle = "rgba(0,0,0,.28)";
    ctx.beginPath();
    ctx.ellipse(cx, bottom - 8, bottomW / 2 - 8, 3.5, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  }

  // Rear tumbler.
  drawGlass(397, 277, 413, 88, 73, 348, false);

  // Front tumbler, with a slightly brighter cut-crystal presentation.
  drawGlass(352, 329, 458, 112, 93, 397, true);

  // Tiny warm reflections on the polished table.
  ctx.save();
  ctx.filter = "blur(1.5px)";
  ctx.strokeStyle = "rgba(224,160,79,.12)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(292, 466);
  ctx.bezierCurveTo(326, 469, 378, 469, 419, 465);
  ctx.stroke();
  ctx.strokeStyle = "rgba(237,183,103,.075)";
  ctx.beginPath();
  ctx.moveTo(102, 462);
  ctx.bezierCurveTo(150, 467, 239, 467, 282, 460);
  ctx.stroke();
  ctx.restore();

  // Final photographic vignette.
  ctx.fillStyle = radial(250, 246, 155, 256, 256, 375, [
    [0, "rgba(0,0,0,0)"],
    [.63, "rgba(0,0,0,.035)"],
    [1, "rgba(0,0,0,.37)"]
  ]);
  ctx.fillRect(0, 0, 512, 512);
}