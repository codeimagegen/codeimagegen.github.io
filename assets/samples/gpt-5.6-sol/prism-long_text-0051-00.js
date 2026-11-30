async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#8ed5ef";

  const canvas = document.createElement("canvas");
  const dpr = 2;
  const W = 512, H = 512;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.imageSmoothingEnabled = true;

  let seed = 193847;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const rr = (a, b) => a + (b - a) * rand();

  function poly(points, fill, stroke, lineWidth = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  }

  function line(x1, y1, x2, y2, color, width = 1, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function ellipse(x, y, rx, ry, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 360);
  sky.addColorStop(0, "#39aee3");
  sky.addColorStop(0.48, "#83d3ef");
  sky.addColorStop(1, "#d7edf1");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Sun haze and subtle clouds.
  const sunGlow = ctx.createRadialGradient(443, 45, 1, 443, 45, 105);
  sunGlow.addColorStop(0, "rgba(255,255,236,.9)");
  sunGlow.addColorStop(0.12, "rgba(255,250,213,.38)");
  sunGlow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = sunGlow;
  ctx.fillRect(330, 0, 182, 160);

  for (let i = 0; i < 14; i++) {
    const x = rr(-30, 510), y = rr(105, 260);
    ellipse(x, y, rr(24, 65), rr(2, 7), "#eaf7fa", rr(.08, .2));
  }

  // Distant metropolitan skyline.
  const haze = ctx.createLinearGradient(0, 250, 0, 395);
  haze.addColorStop(0, "rgba(210,235,239,.35)");
  haze.addColorStop(1, "rgba(179,208,207,.86)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 248, W, 160);

  const distant = [];
  let sx = -5;
  while (sx < 520) {
    const bw = rr(8, 25);
    const bh = rr(25, 100);
    distant.push({ x: sx, w: bw, top: 359 - bh });
    sx += bw + rr(2, 7);
  }
  distant.forEach((b, i) => {
    let top = b.top;
    if (i === 6) top -= 42;
    if (i === 25) top -= 55;
    const g = ctx.createLinearGradient(b.x, top, b.x + b.w, 360);
    g.addColorStop(0, i % 3 ? "#a8c2c5" : "#90b2b8");
    g.addColorStop(1, "#819fa1");
    ctx.fillStyle = g;
    ctx.fillRect(b.x, top, b.w, 370 - top);
    ctx.fillStyle = "rgba(233,245,241,.55)";
    for (let yy = top + 7; yy < 355; yy += 8) {
      for (let xx = b.x + 3; xx < b.x + b.w - 2; xx += 6) {
        if (rand() > .42) ctx.fillRect(xx, yy, 2, 2);
      }
    }
    if (i % 5 === 0) line(b.x + b.w / 2, top, b.x + b.w / 2, top - rr(7, 18), "#829fa2", .7);
  });

  // Far elevated transit / road.
  ctx.strokeStyle = "#aac3bf";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(-20, 373);
  ctx.bezierCurveTo(130, 345, 330, 384, 530, 344);
  ctx.stroke();
  ctx.strokeStyle = "rgba(240,247,240,.8)";
  ctx.lineWidth = 2;
  ctx.stroke();

  function glassTower(spec) {
    const { left, right, topL, topR, bottom, split, shade1, shade2 } = spec;
    const outline = [[left, bottom], [left, topL], [right, topR], [right, bottom]];

    ctx.save();
    ctx.shadowColor = "rgba(27,68,76,.23)";
    ctx.shadowBlur = 13;
    ctx.shadowOffsetX = 4;
    poly(outline, "#4a8d99");
    ctx.restore();

    const faceGrad = ctx.createLinearGradient(left, 0, right, 0);
    faceGrad.addColorStop(0, shade1);
    faceGrad.addColorStop(.45, "#8fc3cc");
    faceGrad.addColorStop(.56, "#e5f4f0");
    faceGrad.addColorStop(1, shade2);
    poly(outline, faceGrad, "rgba(226,247,242,.8)", 1);

    // Different side face.
    const ridgeXTop = left + (right - left) * split;
    const ridgeXBottom = left + (right - left) * (split + .07);
    poly([
      [ridgeXTop, topL + (topR - topL) * split],
      [right, topR], [right, bottom], [ridgeXBottom, bottom]
    ], "rgba(23,79,94,.25)");

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(left, bottom);
    ctx.lineTo(left, topL);
    ctx.lineTo(right, topR);
    ctx.lineTo(right, bottom);
    ctx.closePath();
    ctx.clip();

    // Window grid follows sloped top.
    const cols = Math.max(4, Math.floor((right - left) / 16));
    for (let c = 1; c < cols; c++) {
      const t = c / cols;
      const xTop = left + (right - left) * t;
      const xBottom = left + (right - left) * t + (t - .5) * 4;
      line(xTop, topL + (topR - topL) * t, xBottom, bottom, "rgba(220,245,241,.56)", .75);
      line(xTop + 2, topL + (topR - topL) * t, xBottom + 2, bottom, "rgba(21,68,82,.16)", .45);
    }

    for (let y = Math.min(topL, topR) + 17; y < bottom; y += 14) {
      line(left - 5, y, right + 5, y + (topR - topL) * .055, "rgba(224,244,239,.55)", .7);
      line(left - 5, y + 2, right + 5, y + 2, "rgba(19,67,79,.15)", .5);
    }

    // Reflections of sky and neighboring geometry.
    ctx.globalAlpha = .2;
    poly([[left + 9, topL + 18], [left + 30, topL + 12], [right - 25, bottom], [right - 52, bottom]], "#dffbfa");
    poly([[right - 34, topR + 2], [right - 13, topR + 6], [right - 28, bottom], [right - 55, bottom]], "#165c70");
    ctx.globalAlpha = .15;
    for (let i = 0; i < 7; i++) {
      const yy = rr(Math.min(topL, topR), bottom - 50);
      poly([[left, yy], [right, yy + 20], [right, yy + 36], [left, yy + 13]], "#ffffff");
    }
    ctx.restore();

    // Bright edge lines and rooftop.
    line(left, topL, right, topR, "rgba(246,255,246,.95)", 1.4);
    line(left + 1, topL, left + 1, bottom, "rgba(225,247,241,.62)", 1);
    line(right - 1, topR, right - 1, bottom, "rgba(20,65,74,.38)", 1.2);

    return outline;
  }

  // Rear towers.
  glassTower({
    left: 42, right: 154, topL: 163, topR: 133, bottom: 414, split: .62,
    shade1: "#276c81", shade2: "#75afb8"
  });
  glassTower({
    left: 359, right: 480, topL: 137, topR: 172, bottom: 418, split: .36,
    shade1: "#a8d5d4", shade2: "#2b7181"
  });

  // Central monumental towers.
  glassTower({
    left: 100, right: 244, topL: 75, topR: 43, bottom: 438, split: .55,
    shade1: "#236b80", shade2: "#6ba9b2"
  });
  glassTower({
    left: 231, right: 371, topL: 20, topR: 75, bottom: 442, split: .43,
    shade1: "#83bcc4", shade2: "#216779"
  });

  // Spires.
  poly([[247, 25], [281, 4], [319, 39], [306, 51]], "rgba(124,187,196,.85)", "rgba(236,255,250,.8)", 1);
  line(281, 5, 283, -8, "#d8f4f2", 1.2);
  poly([[108, 76], [157, 49], [204, 57], [191, 67]], "rgba(117,179,187,.82)", "rgba(236,255,250,.65)");

  function foliageCluster(cx, cy, rx, ry, depth = 1, darkBias = 0) {
    ctx.save();
    ctx.shadowColor = "rgba(21,54,25,.3)";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 3;

    const count = Math.floor(16 + rx * .8 * depth);
    const palette = [
      "#123f24", "#19552b", "#236b32", "#2e7e38",
      "#3f9342", "#59a94b", "#72bc56", "#91ca61"
    ];
    for (let i = 0; i < count; i++) {
      const a = rr(0, Math.PI * 2);
      const rad = Math.sqrt(rand());
      const x = cx + Math.cos(a) * rx * rad;
      const y = cy + Math.sin(a) * ry * rad + Math.abs(Math.cos(a)) * 2;
      const size = rr(2.2, 6.8) * depth;
      let pi = Math.floor(rr(0, palette.length - darkBias));
      pi = Math.max(0, Math.min(palette.length - 1, pi));
      ellipse(x, y, size * rr(.7, 1.3), size * rr(.55, 1), palette[pi], rr(.8, 1));
    }
    ctx.restore();

    // Highlight leaves.
    for (let i = 0; i < Math.max(3, rx / 5); i++) {
      const x = cx + rr(-rx * .75, rx * .55);
      const y = cy + rr(-ry * .8, ry * .25);
      ellipse(x, y, rr(1.1, 2.6), rr(.7, 1.7), rand() > .5 ? "#9bd16c" : "#65b84c", .9);
    }
  }

  function balconyGarden(x1, x2, y, slope = 0, thickness = 5, lush = 1) {
    const y2 = y + slope;
    poly([[x1, y], [x2, y2], [x2, y2 + thickness], [x1, y + thickness]],
      "rgba(37,61,53,.84)", "rgba(210,235,213,.65)", .55);

    const span = x2 - x1;
    const clusters = Math.floor(span / 10);
    for (let i = 0; i < clusters; i++) {
      const t = (i + rr(-.3, .3)) / clusters;
      const x = x1 + span * t;
      const yy = y + slope * t;
      foliageCluster(x, yy - rr(1, 4), rr(6, 12) * lush, rr(4, 8) * lush, rr(.72, 1.05), 1);
      if (rand() > .55) {
        const drop = rr(8, 27) * lush;
        ctx.strokeStyle = rand() > .5 ? "#286b35" : "#4f9645";
        ctx.lineWidth = rr(.5, 1.2);
        ctx.beginPath();
        ctx.moveTo(x, yy + 2);
        ctx.bezierCurveTo(x + rr(-3, 3), yy + drop * .35, x + rr(-4, 4), yy + drop * .7, x + rr(-2, 2), yy + drop);
        ctx.stroke();
        for (let k = 0; k < 3; k++) {
          ellipse(x + rr(-3, 3), yy + drop * rr(.35, 1), rr(1, 2.4), rr(1, 2.3), "#4a9d45");
        }
      }
    }
  }

  // Gardens on rear buildings.
  balconyGarden(45, 150, 213, -7, 5, .83);
  balconyGarden(51, 153, 277, -4, 5, .9);
  balconyGarden(364, 477, 216, 8, 5, .9);
  balconyGarden(360, 477, 283, 5, 5, 1);
  balconyGarden(360, 478, 350, 2, 6, 1.08);

  // Main tower terraces, staggered to create vertical-forest pattern.
  const leftTerraces = [
    [106, 205, 116, -13, .85], [100, 240, 162, -14, 1.02],
    [108, 233, 202, -12, .94], [99, 205, 250, -10, 1.12],
    [108, 243, 302, -8, 1.12], [99, 231, 355, -5, 1.18],
    [101, 243, 403, -2, 1.22]
  ];
  leftTerraces.forEach(t => balconyGarden(t[0], t[1], t[2], t[3], 5, t[4]));

  const centerTerraces = [
    [238, 333, 83, 13, .82], [232, 369, 128, 19, .95],
    [238, 354, 178, 14, 1.05], [232, 370, 226, 13, 1.07],
    [238, 361, 276, 10, 1.12], [231, 370, 329, 7, 1.15],
    [232, 371, 385, 3, 1.22], [232, 370, 426, 1, 1.2]
  ];
  centerTerraces.forEach(t => balconyGarden(t[0], t[1], t[2], t[3], 5, t[4]));

  // Extra projecting planted sky decks.
  balconyGarden(75, 220, 329, -7, 8, 1.14);
  balconyGarden(218, 394, 247, 14, 8, 1.1);
  balconyGarden(332, 494, 316, 8, 8, 1.08);

  // Slender terrace supports and branch hints.
  for (let i = 0; i < 28; i++) {
    const x = rr(100, 370), y = rr(120, 410);
    if (rand() > .5) line(x, y, x + rr(-4, 4), y + rr(8, 25), "#345e42", rr(.4, 1), .48);
  }

  // Midground canopy.
  const midCanopy = [
    [10, 380, 39, 24], [63, 386, 47, 25], [123, 389, 48, 26],
    [190, 392, 45, 27], [258, 388, 54, 28], [326, 391, 51, 27],
    [397, 385, 55, 29], [471, 388, 49, 26]
  ];
  midCanopy.forEach((a, i) => foliageCluster(a[0], a[1], a[2], a[3], 1.16, i % 2));

  // Ground plane.
  const ground = ctx.createLinearGradient(0, 392, 0, 512);
  ground.addColorStop(0, "#688d58");
  ground.addColorStop(.45, "#456f42");
  ground.addColorStop(1, "#264d31");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 397, 512, 115);

  // Winding pedestrian paths.
  ctx.lineCap = "round";
  ctx.strokeStyle = "#d8d3b8";
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(225, 512);
  ctx.bezierCurveTo(208, 478, 297, 467, 284, 442);
  ctx.bezierCurveTo(277, 426, 245, 417, 257, 397);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,250,218,.62)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.strokeStyle = "#c7c8aa";
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(-10, 467);
  ctx.bezierCurveTo(72, 455, 91, 430, 145, 414);
  ctx.bezierCurveTo(170, 406, 198, 410, 224, 420);
  ctx.stroke();

  ctx.strokeStyle = "#c8c5a9";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(520, 470);
  ctx.bezierCurveTo(447, 454, 425, 423, 372, 410);
  ctx.stroke();

  // Foreground dense landscaping.
  for (let i = 0; i < 42; i++) {
    const x = rr(-10, 522);
    const y = rr(416, 510);
    const scale = .65 + (y - 405) / 125;
    foliageCluster(x, y, rr(10, 22) * scale, rr(7, 14) * scale, scale, rand() > .6 ? 2 : 0);
  }

  // Trunks visible through openings.
  for (let i = 0; i < 17; i++) {
    const x = rr(10, 502), y = rr(430, 490);
    line(x, y - rr(10, 27), x + rr(-2, 2), y + rr(4, 12), "#493f2c", rr(1, 2.5), .65);
  }

  // Tiny pedestrians for scale.
  function person(x, y, color) {
    ellipse(x, y - 5.5, 1.35, 1.5, color);
    line(x, y - 4, x, y + 1, color, 1.2);
    line(x, y - 1, x - 1.5, y + 3, color, .8);
    line(x, y - 1, x + 1.5, y + 3, color, .8);
  }
  person(267, 461, "#304552");
  person(282, 449, "#7e4937");
  person(137, 430, "#3d5261");
  person(397, 438, "#6c3c32");

  // Foreground leaf highlights.
  for (let i = 0; i < 75; i++) {
    const x = rr(0, 512), y = rr(417, 512);
    if (rand() > .35) ellipse(x, y, rr(1, 3.2), rr(.7, 2), rand() > .5 ? "#83b85a" : "#4c8d44", rr(.45, .9));
  }

  // Atmospheric luminous veil toward horizon.
  const mist = ctx.createLinearGradient(0, 340, 0, 430);
  mist.addColorStop(0, "rgba(235,250,244,.18)");
  mist.addColorStop(.65, "rgba(235,250,244,.05)");
  mist.addColorStop(1, "rgba(235,250,244,0)");
  ctx.fillStyle = mist;
  ctx.fillRect(0, 330, W, 110);

  // Final glass glints.
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  line(315, 52, 318, 176, "rgba(255,255,236,.55)", 1.3);
  line(170, 69, 168, 185, "rgba(255,255,238,.43)", 1);
  line(441, 167, 441, 264, "rgba(255,255,240,.34)", .8);
  ctx.restore();

  await new Promise(resolve => requestAnimationFrame(resolve));
}