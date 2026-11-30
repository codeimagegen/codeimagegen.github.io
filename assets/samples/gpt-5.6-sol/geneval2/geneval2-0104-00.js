async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    width: "512px",
    height: "512px",
    background: "#101315"
  });

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  Object.assign(canvas.style, {
    width: "512px",
    height: "512px",
    display: "block"
  });
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const TAU = Math.PI * 2;

  function ellipse(x, y, rx, ry, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.lineWidth = lw;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  }

  function path(points, stroke, width, blur = 0) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) {
      const p = points[i];
      if (p.length === 2) ctx.lineTo(p[0], p[1]);
      else if (p.length === 4) ctx.quadraticCurveTo(...p);
      else ctx.bezierCurveTo(...p);
    }
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.shadowColor = stroke;
    ctx.shadowBlur = blur;
    ctx.stroke();
    ctx.restore();
  }

  // Dark photographic backdrop
  let g = ctx.createRadialGradient(257, 233, 35, 252, 235, 390);
  g.addColorStop(0, "#4a4941");
  g.addColorStop(0.25, "#292d2d");
  g.addColorStop(0.67, "#15191a");
  g.addColorStop(1, "#080b0c");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle warm halo behind flame
  g = ctx.createRadialGradient(283, 212, 2, 283, 212, 129);
  g.addColorStop(0, "rgba(255,194,87,.23)");
  g.addColorStop(.35, "rgba(246,164,64,.07)");
  g.addColorStop(1, "rgba(255,160,40,0)");
  ctx.fillStyle = g;
  ctx.fillRect(145, 65, 280, 300);

  // Table
  g = ctx.createLinearGradient(0, 355, 0, 512);
  g.addColorStop(0, "#1b1b19");
  g.addColorStop(.15, "#24231f");
  g.addColorStop(.55, "#151513");
  g.addColorStop(1, "#090a09");
  ctx.fillStyle = g;
  ctx.fillRect(0, 354, 512, 158);

  ctx.fillStyle = "rgba(255,220,158,.04)";
  ctx.fillRect(0, 354, 512, 1);

  // Shadows beneath objects
  ctx.save();
  ctx.filter = "blur(12px)";
  ellipse(263, 446, 176, 22, "rgba(0,0,0,.7)");
  ellipse(281, 472, 58, 14, "rgba(0,0,0,.86)");
  ctx.restore();

  // Trumpet shadow
  ctx.save();
  ctx.filter = "blur(6px)";
  path([[48, 272], [454, 280]], "rgba(0,0,0,.5)", 17);
  ctx.restore();

  // Glass trumpet bell, behind candle
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(59, 203);
  ctx.bezierCurveTo(87, 209, 113, 228, 154, 242);
  ctx.bezierCurveTo(179, 251, 198, 253, 227, 254);
  ctx.lineTo(227, 274);
  ctx.bezierCurveTo(193, 274, 173, 278, 148, 287);
  ctx.bezierCurveTo(111, 300, 84, 321, 57, 327);
  ctx.bezierCurveTo(71, 288, 71, 241, 59, 203);
  ctx.closePath();
  g = ctx.createLinearGradient(55, 205, 210, 297);
  g.addColorStop(0, "rgba(199,238,242,.08)");
  g.addColorStop(.35, "rgba(210,244,242,.18)");
  g.addColorStop(.65, "rgba(92,142,146,.08)");
  g.addColorStop(1, "rgba(236,250,239,.13)");
  ctx.fillStyle = g;
  ctx.fill();

  ctx.shadowColor = "rgba(189,240,248,.4)";
  ctx.shadowBlur = 7;
  ctx.strokeStyle = "rgba(200,235,235,.53)";
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.restore();

  // Bell opening
  g = ctx.createRadialGradient(47, 264, 2, 48, 264, 61);
  g.addColorStop(0, "rgba(5,9,10,.75)");
  g.addColorStop(.55, "rgba(17,29,30,.72)");
  g.addColorStop(.78, "rgba(107,151,153,.2)");
  g.addColorStop(1, "rgba(222,249,247,.44)");
  ellipse(52, 264, 24, 65, g);

  ctx.save();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(202,240,241,.5)";
  ctx.shadowColor = "rgba(180,235,240,.5)";
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.ellipse(52, 264, 24, 65, 0, 0, TAU);
  ctx.stroke();
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = "rgba(255,255,244,.8)";
  ctx.beginPath();
  ctx.ellipse(49, 263, 20, 59, 0, -1.2, 1.15);
  ctx.stroke();
  ctx.restore();

  // Bell reflections
  path([[64, 216], [91, 228, 122, 244], [193, 259]], "rgba(248,255,248,.46)", 2.1, 3);
  path([[65, 309], [106, 292, 156, 276], [221, 270]], "rgba(147,214,220,.28)", 2.5, 3);
  path([[75, 239], [122, 250, 170, 259]], "rgba(255,199,112,.16)", 5, 7);

  // Main transparent bore
  path([[188, 258], [287, 258], [337, 255], [406, 255], [451, 257]],
    "rgba(139,197,201,.24)", 18, 4);
  path([[188, 253], [287, 253], [337, 250], [406, 250], [451, 252]],
    "rgba(235,255,251,.58)", 2.2, 3);
  path([[191, 264], [288, 264], [338, 261], [409, 261], [450, 263]],
    "rgba(77,122,130,.55)", 2.4);
  path([[196, 258], [450, 257]], "rgba(253,190,90,.11)", 5, 7);

  // Mouthpiece
  ctx.save();
  g = ctx.createLinearGradient(438, 243, 438, 272);
  g.addColorStop(0, "rgba(243,255,249,.63)");
  g.addColorStop(.4, "rgba(95,151,155,.22)");
  g.addColorStop(.72, "rgba(217,243,238,.5)");
  g.addColorStop(1, "rgba(61,102,108,.35)");
  ctx.fillStyle = g;
  ctx.strokeStyle = "rgba(221,250,247,.62)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(440, 248);
  ctx.lineTo(473, 245);
  ctx.quadraticCurveTo(481, 245, 482, 251);
  ctx.lineTo(482, 264);
  ctx.quadraticCurveTo(480, 270, 472, 269);
  ctx.lineTo(440, 266);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ellipse(481, 257, 5, 13, "rgba(166,211,212,.2)", "rgba(240,255,250,.62)", 1.5);
  ctx.restore();

  // Tuning-slide loops
  path([[245, 262], [239, 306, 243, 334], [267, 339], [287, 331], [289, 276]],
    "rgba(117,185,191,.32)", 12, 4);
  path([[245, 261], [242, 308, 246, 329], [266, 333], [282, 327], [284, 275]],
    "rgba(235,255,252,.62)", 2.1, 3);
  path([[335, 259], [342, 302, 349, 316], [381, 317], [391, 308], [391, 270]],
    "rgba(104,170,178,.29)", 11, 4);
  path([[337, 258], [346, 300, 351, 310], [379, 311], [385, 304], [386, 268]],
    "rgba(226,253,249,.57)", 2, 3);

  // Valve casings
  for (let i = 0; i < 3; i++) {
    const x = 288 + i * 27;
    g = ctx.createLinearGradient(x - 8, 0, x + 10, 0);
    g.addColorStop(0, "rgba(66,119,126,.32)");
    g.addColorStop(.3, "rgba(232,254,249,.52)");
    g.addColorStop(.55, "rgba(118,178,181,.18)");
    g.addColorStop(.85, "rgba(244,255,249,.55)");
    g.addColorStop(1, "rgba(53,98,105,.3)");
    ctx.fillStyle = g;
    ctx.strokeStyle = "rgba(213,245,242,.55)";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.roundRect(x - 8, 224, 17, 89, 6);
    ctx.fill();
    ctx.stroke();

    ellipse(x + .5, 223, 10, 4.5, "rgba(176,222,220,.32)", "rgba(239,255,250,.7)", 1.2);
    path([[x + .5, 222], [x + .5, 205]], "rgba(208,244,242,.61)", 4, 2);
    ellipse(x + .5, 202, 13, 4.7, "rgba(163,211,211,.35)", "rgba(247,255,247,.73)", 1.2);
    path([[x - 5, 232], [x - 4, 301]], "rgba(255,255,247,.48)", 1.4);
  }

  // Braces and tiny glass joints
  path([[272, 247], [272, 279]], "rgba(222,250,247,.55)", 4, 2);
  path([[352, 244], [354, 278]], "rgba(222,250,247,.5)", 4, 2);
  ellipse(272, 245, 5, 6, "rgba(156,211,211,.25)", "rgba(236,255,251,.65)");
  ellipse(354, 279, 5, 6, "rgba(156,211,211,.25)", "rgba(236,255,251,.65)");

  // Warm reflections in the glass
  path([[214, 261], [337, 258]], "rgba(255,184,73,.22)", 3, 6);
  path([[282, 230], [282, 294]], "rgba(255,195,96,.2)", 2, 5);
  path([[308, 225], [308, 289]], "rgba(255,192,92,.17)", 1.5, 5);

  // Candle cast glow on table
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  g = ctx.createRadialGradient(281, 425, 1, 281, 425, 117);
  g.addColorStop(0, "rgba(255,173,65,.18)");
  g.addColorStop(1, "rgba(255,154,48,0)");
  ctx.fillStyle = g;
  ctx.fillRect(150, 354, 270, 158);
  ctx.restore();

  // Candle body, foreground
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.65)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetX = 8;
  ctx.shadowOffsetY = 8;

  ctx.beginPath();
  ctx.moveTo(236, 294);
  ctx.bezierCurveTo(248, 287, 313, 287, 326, 296);
  ctx.lineTo(323, 451);
  ctx.bezierCurveTo(319, 466, 245, 469, 238, 452);
  ctx.closePath();

  g = ctx.createLinearGradient(236, 0, 328, 0);
  g.addColorStop(0, "#a99878");
  g.addColorStop(.12, "#dfcfaa");
  g.addColorStop(.36, "#fff3ca");
  g.addColorStop(.59, "#f1dfb7");
  g.addColorStop(.82, "#c7b48e");
  g.addColorStop(1, "#8e7c61");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.restore();

  // Candle side warmth and texture
  g = ctx.createRadialGradient(272, 332, 4, 272, 332, 95);
  g.addColorStop(0, "rgba(255,221,143,.32)");
  g.addColorStop(1, "rgba(255,196,82,0)");
  ctx.fillStyle = g;
  ctx.fillRect(236, 294, 92, 167);

  // Wax top
  g = ctx.createRadialGradient(273, 294, 4, 280, 297, 50);
  g.addColorStop(0, "#8e7452");
  g.addColorStop(.24, "#bea47b");
  g.addColorStop(.58, "#ead8ac");
  g.addColorStop(1, "#9f8b6c");
  ellipse(281, 296, 45, 12, g, "rgba(255,239,198,.55)", 1.2);

  // Melt pool
  g = ctx.createRadialGradient(279, 297, 2, 279, 297, 29);
  g.addColorStop(0, "#554126");
  g.addColorStop(.28, "#7b6037");
  g.addColorStop(.62, "#c6a466");
  g.addColorStop(1, "#ead6a5");
  ellipse(280, 297, 28, 7.8, g);

  // Wax drips
  ctx.fillStyle = "#e8d5aa";
  ctx.beginPath();
  ctx.moveTo(238, 298);
  ctx.bezierCurveTo(244, 301, 244, 322, 249, 326);
  ctx.bezierCurveTo(254, 319, 251, 304, 257, 301);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(309, 299);
  ctx.bezierCurveTo(311, 311, 309, 335, 316, 340);
  ctx.bezierCurveTo(322, 331, 318, 308, 325, 301);
  ctx.closePath();
  ctx.fill();

  // Body streaks
  path([[251, 320], [251, 437]], "rgba(255,250,218,.22)", 2);
  path([[316, 342], [316, 433]], "rgba(105,83,58,.12)", 2.5);
  path([[268, 317], [266, 450]], "rgba(255,255,227,.16)", 1.2);

  // Candle base
  ellipse(281, 451, 42, 11, "rgba(126,107,78,.5)");
  path([[243, 451], [318, 451]], "rgba(255,231,182,.34)", 1.2);

  // Wick
  path([[280, 297], [278, 280], [281, 269]], "#292016", 3.4, 1);
  path([[279, 291], [279, 270]], "rgba(247,150,47,.45)", 1.2, 2);

  // Flame outer glow
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  g = ctx.createRadialGradient(281, 243, 1, 281, 243, 49);
  g.addColorStop(0, "rgba(255,245,169,.75)");
  g.addColorStop(.18, "rgba(255,184,55,.32)");
  g.addColorStop(.55, "rgba(255,131,22,.08)");
  g.addColorStop(1, "rgba(255,115,10,0)");
  ctx.fillStyle = g;
  ctx.fillRect(225, 184, 115, 118);
  ctx.restore();

  // Flame
  ctx.save();
  ctx.shadowColor = "#ff9b27";
  ctx.shadowBlur = 16;
  ctx.beginPath();
  ctx.moveTo(280, 274);
  ctx.bezierCurveTo(261, 260, 269, 241, 280, 218);
  ctx.bezierCurveTo(286, 235, 301, 246, 290, 264);
  ctx.bezierCurveTo(287, 270, 283, 273, 280, 274);
  ctx.closePath();
  g = ctx.createLinearGradient(280, 218, 280, 274);
  g.addColorStop(0, "rgba(255,211,80,.45)");
  g.addColorStop(.35, "#ff9d26");
  g.addColorStop(.72, "#ffd75e");
  g.addColorStop(1, "#fff6c3");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.restore();

  // Inner flame
  ctx.beginPath();
  ctx.moveTo(280, 270);
  ctx.bezierCurveTo(273, 260, 277, 248, 282, 239);
  ctx.bezierCurveTo(288, 252, 289, 262, 280, 270);
  ctx.closePath();
  g = ctx.createLinearGradient(0, 239, 0, 270);
  g.addColorStop(0, "#fff4aa");
  g.addColorStop(.55, "#fffbd9");
  g.addColorStop(1, "#719fc0");
  ctx.fillStyle = g;
  ctx.fill();

  // Fine film grain
  const image = ctx.getImageData(0, 0, 512, 512);
  const d = image.data;
  let seed = 129735;
  for (let i = 0; i < d.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const n = ((seed >>> 24) - 128) * 0.035;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
  }
  ctx.putImageData(image, 0, 0);
}