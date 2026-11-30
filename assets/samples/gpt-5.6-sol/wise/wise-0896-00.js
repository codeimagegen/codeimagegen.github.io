async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    position: "relative",
    overflow: "hidden",
    background: "#10181d"
  });

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  Object.assign(canvas.style, {
    width: "512px",
    height: "512px",
    display: "block"
  });
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 246813579;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const ellipse = (x, y, rx, ry, start = 0, end = Math.PI * 2) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, start, end);
  };

  const roundRect = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  };

  // Laboratory background
  let bg = ctx.createRadialGradient(254, 227, 20, 254, 235, 390);
  bg.addColorStop(0, "#42535a");
  bg.addColorStop(0.42, "#24343b");
  bg.addColorStop(1, "#0a1115");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Soft vertical background reflections
  ctx.save();
  ctx.globalAlpha = 0.17;
  for (let i = 0; i < 7; i++) {
    const x = 24 + i * 83 + random() * 20;
    const g = ctx.createLinearGradient(x, 0, x + 55, 0);
    g.addColorStop(0, "rgba(183,220,227,0)");
    g.addColorStop(0.5, "rgba(183,220,227,.18)");
    g.addColorStop(1, "rgba(183,220,227,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 58, 360);
  }
  ctx.restore();

  // Counter
  const counter = ctx.createLinearGradient(0, 380, 0, 512);
  counter.addColorStop(0, "#182329");
  counter.addColorStop(0.12, "#26343a");
  counter.addColorStop(1, "#0b1114");
  ctx.fillStyle = counter;
  ctx.fillRect(0, 383, 512, 129);

  ctx.fillStyle = "rgba(184,220,224,.16)";
  ctx.fillRect(0, 382, 512, 2);

  // Cast shadow
  ctx.save();
  ctx.filter = "blur(15px)";
  ellipse(260, 438, 138, 24);
  ctx.fillStyle = "rgba(0,0,0,.72)";
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.filter = "blur(5px)";
  ellipse(258, 427, 103, 12);
  ctx.fillStyle = "rgba(175,215,220,.12)";
  ctx.fill();
  ctx.restore();

  // Outer beaker silhouette
  const outerPath = new Path2D();
  outerPath.moveTo(126, 98);
  outerPath.bezierCurveTo(126, 88, 139, 83, 154, 82);
  outerPath.lineTo(360, 82);
  outerPath.bezierCurveTo(376, 83, 386, 89, 386, 98);
  outerPath.lineTo(368, 405);
  outerPath.bezierCurveTo(367, 426, 348, 437, 326, 439);
  outerPath.lineTo(185, 439);
  outerPath.bezierCurveTo(162, 437, 145, 425, 144, 405);
  outerPath.close();

  // Glass body tint
  const body = ctx.createLinearGradient(126, 0, 386, 0);
  body.addColorStop(0, "rgba(205,240,247,.34)");
  body.addColorStop(0.08, "rgba(224,249,252,.10)");
  body.addColorStop(0.24, "rgba(130,184,194,.035)");
  body.addColorStop(0.54, "rgba(230,252,253,.025)");
  body.addColorStop(0.82, "rgba(130,185,197,.08)");
  body.addColorStop(0.94, "rgba(238,255,255,.28)");
  body.addColorStop(1, "rgba(141,195,204,.38)");
  ctx.fillStyle = body;
  ctx.fill(outerPath);

  // Interior clip
  const innerPath = new Path2D();
  innerPath.moveTo(143, 104);
  innerPath.lineTo(370, 104);
  innerPath.lineTo(353, 400);
  innerPath.bezierCurveTo(352, 414, 340, 422, 323, 423);
  innerPath.lineTo(188, 423);
  innerPath.bezierCurveTo(171, 422, 159, 414, 158, 400);
  innerPath.close();

  ctx.save();
  ctx.clip(innerPath);

  // Refracted dark interior
  const interior = ctx.createLinearGradient(144, 0, 369, 0);
  interior.addColorStop(0, "rgba(39,76,85,.18)");
  interior.addColorStop(0.18, "rgba(180,224,230,.035)");
  interior.addColorStop(0.5, "rgba(217,246,247,.025)");
  interior.addColorStop(0.83, "rgba(159,211,220,.06)");
  interior.addColorStop(1, "rgba(25,60,69,.22)");
  ctx.fillStyle = interior;
  ctx.fillRect(137, 102, 240, 323);

  // Supersaturated solution
  const liquidY = 184;
  const liquid = ctx.createLinearGradient(0, liquidY, 0, 426);
  liquid.addColorStop(0, "rgba(206,243,246,.23)");
  liquid.addColorStop(0.12, "rgba(157,219,226,.17)");
  liquid.addColorStop(0.75, "rgba(173,226,232,.23)");
  liquid.addColorStop(1, "rgba(130,195,204,.31)");
  ctx.fillStyle = liquid;
  ctx.fillRect(144, liquidY, 225, 244);

  // Liquid surface
  let surface = ctx.createRadialGradient(255, 180, 18, 255, 184, 116);
  surface.addColorStop(0, "rgba(239,255,255,.31)");
  surface.addColorStop(0.62, "rgba(166,224,231,.21)");
  surface.addColorStop(0.9, "rgba(92,166,179,.37)");
  surface.addColorStop(1, "rgba(226,252,253,.47)");
  ellipse(256, liquidY, 111, 14);
  ctx.fillStyle = surface;
  ctx.fill();
  ctx.strokeStyle = "rgba(225,253,255,.52)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ellipse(256, liquidY + 2, 103, 9);
  ctx.strokeStyle = "rgba(91,160,174,.29)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Slight solution haze near saturation
  ctx.save();
  ctx.filter = "blur(10px)";
  for (let i = 0; i < 16; i++) {
    ellipse(
      165 + random() * 185,
      210 + random() * 170,
      8 + random() * 16,
      3 + random() * 8
    );
    ctx.fillStyle = `rgba(224,250,250,${0.012 + random() * 0.022})`;
    ctx.fill();
  }
  ctx.restore();

  // Suspended microscopic crystal specks
  for (let i = 0; i < 90; i++) {
    const x = 161 + random() * 191;
    const y = 201 + random() * 178;
    const s = 0.35 + random() * 1.15;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(random() * Math.PI);
    ctx.fillStyle = `rgba(244,255,255,${0.2 + random() * 0.5})`;
    ctx.fillRect(-s / 2, -s / 2, s, s);
    ctx.restore();
  }

  // Crystals at bottom: cube-like NaCl crystals
  function drawCrystal(x, y, size, angle, alpha = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;

    const w = size;
    const h = size * (0.72 + random() * 0.2);
    const d = size * 0.28;

    ctx.beginPath();
    ctx.moveTo(-w / 2, -h / 2);
    ctx.lineTo(w / 2, -h / 2);
    ctx.lineTo(w / 2, h / 2);
    ctx.lineTo(-w / 2, h / 2);
    ctx.closePath();
    const front = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    front.addColorStop(0, "rgba(252,255,255,.94)");
    front.addColorStop(0.42, "rgba(191,224,228,.78)");
    front.addColorStop(1, "rgba(111,171,182,.72)");
    ctx.fillStyle = front;
    ctx.fill();
    ctx.strokeStyle = "rgba(242,255,255,.76)";
    ctx.lineWidth = Math.max(0.5, size * 0.035);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-w / 2, -h / 2);
    ctx.lineTo(-w / 2 + d, -h / 2 - d);
    ctx.lineTo(w / 2 + d, -h / 2 - d);
    ctx.lineTo(w / 2, -h / 2);
    ctx.closePath();
    ctx.fillStyle = "rgba(245,255,255,.88)";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(w / 2, -h / 2);
    ctx.lineTo(w / 2 + d, -h / 2 - d);
    ctx.lineTo(w / 2 + d, h / 2 - d);
    ctx.lineTo(w / 2, h / 2);
    ctx.closePath();
    ctx.fillStyle = "rgba(120,182,193,.63)";
    ctx.fill();
    ctx.strokeStyle = "rgba(224,250,251,.62)";
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-w * 0.25, -h * 0.22);
    ctx.lineTo(w * 0.25, -h * 0.22);
    ctx.lineTo(w * 0.25, h * 0.24);
    ctx.lineTo(-w * 0.25, h * 0.24);
    ctx.closePath();
    ctx.strokeStyle = "rgba(255,255,255,.22)";
    ctx.lineWidth = 0.6;
    ctx.stroke();

    ctx.restore();
  }

  // Granular salt bed
  const bed = ctx.createLinearGradient(0, 366, 0, 427);
  bed.addColorStop(0, "rgba(229,248,248,.55)");
  bed.addColorStop(1, "rgba(121,177,187,.75)");
  ctx.beginPath();
  ctx.moveTo(159, 403);
  ctx.bezierCurveTo(183, 383, 203, 395, 225, 378);
  ctx.bezierCurveTo(247, 362, 271, 390, 293, 374);
  ctx.bezierCurveTo(315, 360, 339, 389, 354, 397);
  ctx.lineTo(352, 425);
  ctx.lineTo(161, 425);
  ctx.closePath();
  ctx.fillStyle = bed;
  ctx.fill();

  for (let i = 0; i < 190; i++) {
    const x = 165 + random() * 181;
    const mound = 402 - 24 * Math.sin(((x - 165) / 181) * Math.PI) - random() * 5;
    const y = mound + random() * (425 - mound);
    const s = 0.8 + random() * 3.3;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(random() * Math.PI);
    ctx.fillStyle = random() > 0.45
      ? `rgba(245,255,255,${0.38 + random() * 0.55})`
      : `rgba(121,181,191,${0.3 + random() * 0.45})`;
    ctx.fillRect(-s / 2, -s / 2, s, s);
    ctx.restore();
  }

  // Larger crystals, layered back-to-front
  const crystals = [];
  for (let i = 0; i < 34; i++) {
    crystals.push({
      x: 174 + random() * 166,
      y: 374 + random() * 38,
      s: 7 + random() * 16,
      a: (random() - 0.5) * 0.48
    });
  }
  crystals.sort((a, b) => a.y - b.y);
  crystals.forEach(c => drawCrystal(c.x, c.y, c.s, c.a, 0.65 + random() * 0.34));

  // Crystal nucleation column
  drawCrystal(266, 358, 18, -0.13, 0.86);
  drawCrystal(257, 345, 13, 0.08, 0.8);
  drawCrystal(271, 337, 10, -0.2, 0.76);

  // Tiny rising reflective facets
  for (let i = 0; i < 17; i++) {
    const x = 190 + random() * 134;
    const y = 225 + random() * 125;
    const s = 2 + random() * 4;
    drawCrystal(x, y, s, (random() - 0.5) * 0.8, 0.28 + random() * 0.28);
  }

  // Internal caustics
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.filter = "blur(3px)";
  const caustic = ctx.createLinearGradient(155, 0, 360, 0);
  caustic.addColorStop(0, "rgba(255,255,255,0)");
  caustic.addColorStop(0.28, "rgba(210,251,255,.14)");
  caustic.addColorStop(0.36, "rgba(255,255,255,0)");
  caustic.addColorStop(0.78, "rgba(214,251,255,.1)");
  caustic.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = caustic;
  ctx.fillRect(150, 185, 210, 238);
  ctx.restore();

  ctx.restore();

  // Bottom glass curvature
  ctx.beginPath();
  ctx.moveTo(151, 399);
  ctx.bezierCurveTo(153, 426, 172, 433, 191, 434);
  ctx.lineTo(322, 434);
  ctx.bezierCurveTo(343, 433, 361, 425, 362, 399);
  ctx.strokeStyle = "rgba(217,247,249,.45)";
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(158, 411);
  ctx.bezierCurveTo(190, 429, 323, 429, 355, 411);
  ctx.strokeStyle = "rgba(87,151,162,.46)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Glass side edges
  ctx.beginPath();
  ctx.moveTo(132, 101);
  ctx.lineTo(150, 404);
  ctx.bezierCurveTo(151, 425, 169, 435, 187, 437);
  ctx.strokeStyle = "rgba(221,249,251,.65)";
  ctx.lineWidth = 3.2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(380, 101);
  ctx.lineTo(363, 404);
  ctx.bezierCurveTo(361, 425, 345, 435, 325, 437);
  ctx.strokeStyle = "rgba(210,245,248,.58)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(139, 107);
  ctx.lineTo(155, 397);
  ctx.strokeStyle = "rgba(92,163,175,.32)";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(371, 107);
  ctx.lineTo(357, 397);
  ctx.strokeStyle = "rgba(80,148,160,.35)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Strong glass highlights
  const leftHighlight = ctx.createLinearGradient(147, 0, 177, 0);
  leftHighlight.addColorStop(0, "rgba(255,255,255,0)");
  leftHighlight.addColorStop(0.48, "rgba(245,255,255,.52)");
  leftHighlight.addColorStop(0.62, "rgba(255,255,255,.14)");
  leftHighlight.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = leftHighlight;
  ctx.beginPath();
  ctx.moveTo(145, 112);
  ctx.lineTo(172, 111);
  ctx.lineTo(184, 370);
  ctx.lineTo(161, 391);
  ctx.closePath();
  ctx.fill();

  const rightHighlight = ctx.createLinearGradient(335, 0, 370, 0);
  rightHighlight.addColorStop(0, "rgba(255,255,255,0)");
  rightHighlight.addColorStop(0.65, "rgba(235,255,255,.21)");
  rightHighlight.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = rightHighlight;
  ctx.beginPath();
  ctx.moveTo(343, 110);
  ctx.lineTo(372, 108);
  ctx.lineTo(358, 365);
  ctx.lineTo(339, 348);
  ctx.closePath();
  ctx.fill();

  // Beaker lip and opening
  ellipse(256, 98, 130, 19);
  const lipOuter = ctx.createLinearGradient(0, 78, 0, 117);
  lipOuter.addColorStop(0, "rgba(230,252,253,.78)");
  lipOuter.addColorStop(0.42, "rgba(113,181,193,.48)");
  lipOuter.addColorStop(0.65, "rgba(239,255,255,.72)");
  lipOuter.addColorStop(1, "rgba(86,151,163,.42)");
  ctx.strokeStyle = lipOuter;
  ctx.lineWidth = 7;
  ctx.stroke();

  ellipse(256, 98, 121, 12.5);
  ctx.strokeStyle = "rgba(11,39,47,.68)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ellipse(256, 94, 121, 13);
  ctx.strokeStyle = "rgba(237,255,255,.64)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Pouring spout
  ctx.beginPath();
  ctx.moveTo(353, 87);
  ctx.bezierCurveTo(370, 82, 382, 79, 394, 83);
  ctx.bezierCurveTo(388, 90, 383, 95, 379, 102);
  ctx.strokeStyle = "rgba(226,251,253,.68)";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.lineCap = "butt";

  // Graduation marks
  ctx.save();
  ctx.strokeStyle = "rgba(218,244,245,.47)";
  ctx.fillStyle = "rgba(224,247,248,.55)";
  ctx.font = "10px Arial, sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";

  const marks = [
    [340, "400"],
    [296, "300"],
    [252, "200"],
    [208, "100"]
  ];
  marks.forEach(([y, label]) => {
    ctx.beginPath();
    ctx.moveTo(319, y);
    ctx.lineTo(347, y);
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillText(label, 313, y);
    for (let j = 1; j < 5; j++) {
      const yy = y + j * 8.8;
      ctx.beginPath();
      ctx.moveTo(337, yy);
      ctx.lineTo(347, yy);
      ctx.lineWidth = 0.75;
      ctx.stroke();
    }
  });
  ctx.font = "8px Arial, sans-serif";
  ctx.fillText("mL", 313, 186);
  ctx.restore();

  // Minimal chemical label printed on glass
  ctx.save();
  ctx.translate(252, 285);
  ctx.fillStyle = "rgba(225,248,249,.58)";
  ctx.textAlign = "center";
  ctx.font = "500 17px Arial, sans-serif";
  ctx.fillText("NaCl", 0, 0);
  ctx.font = "8px Arial, sans-serif";
  ctx.letterSpacing = "1px";
  ctx.fillStyle = "rgba(220,245,247,.42)";
  ctx.fillText("SUPERSATURATED", 0, 14);
  ctx.restore();

  // Foreground reflections on glass
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.strokeStyle = "rgba(255,255,255,.21)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(184, 125);
  ctx.bezierCurveTo(174, 212, 184, 294, 193, 353);
  ctx.stroke();

  ctx.strokeStyle = "rgba(224,255,255,.14)";
  ctx.beginPath();
  ctx.moveTo(333, 125);
  ctx.bezierCurveTo(341, 201, 329, 263, 326, 319);
  ctx.stroke();
  ctx.restore();

  // Small condensation/refraction glints
  for (let i = 0; i < 22; i++) {
    const side = random() > 0.5;
    const x = side ? 148 + random() * 25 : 338 + random() * 25;
    const y = 125 + random() * 240;
    const r = 0.6 + random() * 1.5;
    ellipse(x, y, r, r * 0.7);
    ctx.fillStyle = `rgba(245,255,255,${0.2 + random() * 0.4})`;
    ctx.fill();
  }

  // Final subtle vignette
  const vignette = ctx.createRadialGradient(256, 245, 180, 256, 245, 365);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.42)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}