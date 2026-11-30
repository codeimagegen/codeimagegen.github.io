async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    overflow: "hidden",
    background: "#f6f5f0"
  });

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let seed = 48127;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const jitter = n => (random() - 0.5) * n;

  function strokeLine(x1, y1, x2, y2, width = 1, alpha = 0.78, rough = 0.55) {
    ctx.save();
    ctx.strokeStyle = `rgba(18,18,17,${alpha})`;
    ctx.lineWidth = width;
    for (let k = 0; k < 2; k++) {
      ctx.beginPath();
      ctx.moveTo(x1 + jitter(rough), y1 + jitter(rough));
      const mx = (x1 + x2) / 2 + jitter(rough * 1.4);
      const my = (y1 + y2) / 2 + jitter(rough * 1.4);
      ctx.quadraticCurveTo(mx, my, x2 + jitter(rough), y2 + jitter(rough));
      ctx.stroke();
    }
    ctx.restore();
  }

  function poly(points, width = 1, alpha = 0.8, close = false, fill = null) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    if (close) ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.strokeStyle = `rgba(18,18,17,${alpha})`;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.restore();
  }

  function curve(points, width = 1, alpha = 0.65) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 4) {
      ctx.bezierCurveTo(
        points[i], points[i + 1],
        points[i + 2], points[i + 3],
        points[i + 4], points[i + 5]
      );
      i += 2;
    }
    ctx.strokeStyle = `rgba(18,18,17,${alpha})`;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.restore();
  }

  function hatchPolygon(points, spacing = 6, alpha = 0.14, slope = -0.55) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    points.slice(1).forEach(p => ctx.lineTo(p[0], p[1]));
    ctx.closePath();
    ctx.clip();
    ctx.strokeStyle = `rgba(20,20,19,${alpha})`;
    ctx.lineWidth = 0.7;
    for (let y = -100; y < 650; y += spacing) {
      ctx.beginPath();
      ctx.moveTo(-100, y);
      ctx.lineTo(620, y + 720 * slope);
      ctx.stroke();
    }
    ctx.restore();
  }

  function foliage(cx, cy, rx, ry, density = 60, alpha = 0.42) {
    for (let i = 0; i < density; i++) {
      const a = random() * Math.PI * 2;
      const r = Math.sqrt(random());
      const x = cx + Math.cos(a) * rx * r;
      const y = cy + Math.sin(a) * ry * r;
      const s = 2 + random() * 5;
      ctx.beginPath();
      ctx.arc(x, y, s, a, a + Math.PI * (0.7 + random() * 0.8));
      ctx.strokeStyle = `rgba(20,20,18,${alpha * (0.55 + random() * 0.6)})`;
      ctx.lineWidth = 0.65 + random() * 0.45;
      ctx.stroke();
    }
  }

  function shrub(cx, base, rx, ry) {
    const count = 18;
    for (let i = 0; i < count; i++) {
      const x = cx - rx + (i / (count - 1)) * rx * 2;
      const top = base - ry * (0.55 + 0.45 * Math.sin((i / count) * Math.PI)) + jitter(5);
      ctx.beginPath();
      ctx.moveTo(x, base);
      ctx.quadraticCurveTo(x + jitter(8), top + 8, x + jitter(4), top);
      ctx.quadraticCurveTo(x + jitter(7), top - 4, x + jitter(10), top + 3);
      ctx.strokeStyle = "rgba(16,16,15,.58)";
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
    foliage(cx, base - ry * 0.48, rx, ry * 0.56, 32, 0.38);
  }

  function windowUnit(x, y, w, h) {
    ctx.fillStyle = "rgba(245,245,241,.94)";
    ctx.fillRect(x, y, w, h);
    poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], 1.35, 0.9, true);
    poly([[x + 4, y + 4], [x + w - 4, y + 4], [x + w - 4, y + h - 4], [x + 4, y + h - 4]], 0.8, 0.75, true);
    strokeLine(x + w / 2, y + 4, x + w / 2, y + h - 4, 0.7, 0.72, 0.2);
    strokeLine(x + 4, y + h / 2, x + w - 4, y + h / 2, 0.7, 0.72, 0.2);
    ctx.fillStyle = "rgba(20,20,18,.045)";
    ctx.fillRect(x + 5, y + 5, w / 2 - 5, h / 2 - 5);
    strokeLine(x - 4, y + h + 2, x + w + 4, y + h + 2, 1.25, 0.72, 0.4);
    strokeLine(x - 3, y - 2, x + w + 3, y - 2, 0.7, 0.45, 0.3);
    for (let i = 0; i < 4; i++) {
      const yy = y + 7 + i * 8;
      strokeLine(x + 6, yy, x + 10, yy - 3, 0.45, 0.18, 0.1);
      strokeLine(x + w - 10, yy, x + w - 6, yy - 3, 0.45, 0.18, 0.1);
    }
  }

  // Paper
  ctx.fillStyle = "#f7f6f1";
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 6000; i++) {
    const v = random();
    ctx.fillStyle = v > 0.55 ? "rgba(20,18,15,.018)" : "rgba(255,255,255,.12)";
    ctx.fillRect(random() * 512, random() * 512, 0.45 + random() * 0.7, 0.45 + random() * 0.7);
  }

  // Distant landscape and trees
  strokeLine(8, 407, 500, 410, 0.7, 0.28, 1.5);
  strokeLine(15, 420, 498, 418, 0.65, 0.22, 1.5);

  strokeLine(48, 392, 56, 244, 1.1, 0.48, 1.4);
  strokeLine(56, 304, 37, 280, 0.8, 0.4, 1);
  strokeLine(55, 287, 73, 260, 0.8, 0.4, 1);
  strokeLine(54, 333, 29, 312, 0.7, 0.38, 1);
  foliage(51, 255, 51, 76, 95, 0.32);

  strokeLine(457, 394, 452, 251, 1.2, 0.48, 1.2);
  strokeLine(453, 302, 476, 273, 0.8, 0.42, 1);
  strokeLine(454, 325, 432, 292, 0.8, 0.42, 1);
  foliage(457, 258, 49, 75, 90, 0.31);

  // House wall mass
  ctx.fillStyle = "rgba(252,251,247,.97)";
  ctx.fillRect(101, 198, 310, 213);
  poly([[101, 198], [256, 91], [411, 198], [411, 411], [101, 411]], 1.4, 0.91, true, "rgba(249,248,243,.96)");

  // Side roof planes
  poly([[76, 205], [251, 82], [256, 91], [101, 205]], 1.25, 0.87, true, "rgba(233,232,226,.84)");
  poly([[256, 91], [261, 82], [438, 205], [411, 205]], 1.25, 0.87, true, "rgba(229,228,222,.79)");
  hatchPolygon([[76, 205], [251, 82], [256, 91], [101, 205]], 6, 0.18, -0.48);
  hatchPolygon([[256, 91], [261, 82], [438, 205], [411, 205]], 6, 0.16, 0.48);

  // Roof shingle rows
  for (let i = 0; i < 12; i++) {
    const t = i / 12;
    const y = 100 + t * 99;
    const lx = 247 - t * 151;
    const rx = 265 + t * 155;
    strokeLine(lx, y, rx, y + jitter(1.2), 0.55, 0.25, 0.45);
    for (let x = lx + 7; x < rx; x += 11 + random() * 5) {
      strokeLine(x, y, x - 2.5, y + 7, 0.45, 0.17, 0.25);
    }
  }

  // Chimneys
  ctx.fillStyle = "#efeee9";
  poly([[122, 166], [124, 113], [153, 113], [155, 145]], 1.15, 0.87, true, "#efeee9");
  poly([[119, 113], [157, 113], [155, 108], [121, 108]], 1, 0.83, true, "#ecebe5");
  for (let y = 119; y < 156; y += 7) strokeLine(124, y, 153, y, 0.45, 0.32, 0.2);
  for (let x = 130; x < 153; x += 11) strokeLine(x, 113, x - 2, 158, 0.4, 0.22, 0.2);

  poly([[358, 146], [360, 110], [389, 110], [391, 168]], 1.15, 0.87, true, "#efeee9");
  poly([[356, 110], [393, 110], [391, 105], [358, 105]], 1, 0.83, true, "#ecebe5");
  for (let y = 116; y < 159; y += 7) strokeLine(360, y, 390, y, 0.45, 0.32, 0.2);
  for (let x = 366; x < 390; x += 11) strokeLine(x, 111, x - 2, 163, 0.4, 0.22, 0.2);

  // Eaves and trim
  strokeLine(75, 205, 437, 205, 2, 0.9, 0.45);
  strokeLine(83, 210, 430, 210, 0.8, 0.63, 0.35);
  strokeLine(101, 205, 101, 411, 1.35, 0.88, 0.4);
  strokeLine(411, 205, 411, 411, 1.35, 0.88, 0.4);
  strokeLine(256, 91, 256, 196, 0.52, 0.22, 0.3);

  // Horizontal clapboards
  for (let y = 216; y < 409; y += 8) {
    strokeLine(103, y, 409, y + jitter(0.65), 0.48, 0.23, 0.35);
  }

  // Corner boards
  ctx.fillStyle = "rgba(248,247,242,.95)";
  ctx.fillRect(101, 205, 9, 205);
  ctx.fillRect(402, 205, 9, 205);
  strokeLine(101, 205, 101, 411, 1.1, 0.75, 0.35);
  strokeLine(110, 205, 110, 411, 0.75, 0.55, 0.3);
  strokeLine(402, 205, 402, 411, 0.75, 0.55, 0.3);
  strokeLine(411, 205, 411, 411, 1.1, 0.75, 0.35);

  // Upper windows
  windowUnit(128, 232, 44, 55);
  windowUnit(188, 232, 42, 55);
  windowUnit(282, 232, 42, 55);
  windowUnit(340, 232, 44, 55);

  // Lower windows
  windowUnit(126, 320, 48, 61);
  windowUnit(184, 320, 46, 61);
  windowUnit(282, 320, 46, 61);
  windowUnit(338, 320, 48, 61);

  // Central entrance surround
  ctx.fillStyle = "rgba(250,249,244,.98)";
  ctx.fillRect(238, 306, 36, 104);
  strokeLine(234, 410, 234, 311, 1.2, 0.83, 0.35);
  strokeLine(278, 410, 278, 311, 1.2, 0.83, 0.35);
  strokeLine(231, 311, 281, 311, 1.5, 0.86, 0.35);
  strokeLine(228, 306, 284, 306, 1, 0.68, 0.35);

  // Pediment over door
  poly([[226, 306], [256, 285], [286, 306]], 1.35, 0.88, false);
  poly([[232, 304], [256, 290], [280, 304]], 0.7, 0.55, false);
  hatchPolygon([[232, 304], [256, 290], [280, 304]], 4, 0.14, -0.45);

  // Pilasters
  for (const x of [233, 275]) {
    strokeLine(x, 315, x, 406, 1, 0.76, 0.25);
    strokeLine(x + (x < 250 ? 4 : -4), 316, x + (x < 250 ? 4 : -4), 405, 0.55, 0.4, 0.2);
  }
  strokeLine(229, 314, 241, 314, 1, 0.66, 0.25);
  strokeLine(271, 314, 283, 314, 1, 0.66, 0.25);
  strokeLine(229, 407, 241, 407, 1, 0.7, 0.25);
  strokeLine(271, 407, 283, 407, 1, 0.7, 0.25);

  // Door
  poly([[242, 318], [270, 318], [270, 407], [242, 407]], 1.3, 0.9, true, "rgba(224,223,217,.78)");
  poly([[246, 323], [266, 323], [266, 348], [246, 348]], 0.75, 0.66, true);
  poly([[246, 353], [266, 353], [266, 378], [246, 378]], 0.75, 0.66, true);
  poly([[246, 383], [266, 383], [266, 403], [246, 403]], 0.75, 0.66, true);
  ctx.beginPath();
  ctx.arc(264, 366, 1.7, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(15,15,14,.8)";
  ctx.fill();

  // Fanlight
  ctx.beginPath();
  ctx.arc(256, 318, 14, Math.PI, 0);
  ctx.lineTo(270, 318);
  ctx.lineTo(242, 318);
  ctx.closePath();
  ctx.fillStyle = "rgba(240,240,236,.9)";
  ctx.fill();
  ctx.strokeStyle = "rgba(18,18,17,.78)";
  ctx.lineWidth = 0.85;
  ctx.stroke();
  for (let a = Math.PI; a <= Math.PI * 2; a += Math.PI / 5) {
    strokeLine(256, 318, 256 + Math.cos(a) * 14, 318 + Math.sin(a) * 14, 0.55, 0.57, 0.15);
  }

  // Foundation and steps
  ctx.fillStyle = "rgba(225,224,218,.72)";
  ctx.fillRect(99, 410, 314, 12);
  strokeLine(93, 411, 419, 411, 1.45, 0.86, 0.55);
  for (let x = 103; x < 408; x += 17) strokeLine(x, 413, x - 3, 421, 0.45, 0.25, 0.2);
  poly([[235, 407], [277, 407], [283, 416], [229, 416]], 1, 0.75, true, "rgba(232,231,226,.9)");
  poly([[229, 416], [283, 416], [291, 424], [221, 424]], 1, 0.7, true, "rgba(228,227,222,.85)");
  poly([[221, 424], [291, 424], [302, 432], [210, 432]], 1, 0.66, true, "rgba(226,225,219,.78)");

  // Path
  poly([[230, 431], [282, 431], [339, 500], [170, 500]], 0.8, 0.3, true, "rgba(232,231,225,.5)");
  for (let y = 439; y < 500; y += 9) {
    const t = (y - 431) / 69;
    const lx = 230 - t * 60;
    const rx = 282 + t * 57;
    strokeLine(lx + jitter(4), y, rx + jitter(4), y + jitter(1), 0.45, 0.16, 0.5);
  }
  for (let i = 0; i < 45; i++) {
    const y = 435 + random() * 64;
    const t = (y - 431) / 69;
    const x = 256 + jitter(1) + (random() - 0.5) * (50 + t * 115);
    strokeLine(x, y, x + jitter(5), y + jitter(2), 0.4, 0.13, 0.1);
  }

  // Symmetrical foundation shrubs
  shrub(91, 424, 43, 35);
  shrub(143, 422, 35, 30);
  shrub(192, 424, 31, 31);
  shrub(320, 424, 31, 31);
  shrub(369, 422, 35, 30);
  shrub(421, 424, 43, 35);

  // Foreground lawn sketching
  for (let i = 0; i < 180; i++) {
    const x = 10 + random() * 492;
    const y = 420 + random() * 81;
    if (y > 433 && x > 220 - (y - 433) * 0.85 && x < 292 + (y - 433) * 0.85) continue;
    const h = 2 + random() * 8;
    strokeLine(x, y, x + jitter(3), y - h, 0.45, 0.23 + random() * 0.15, 0.25);
    if (random() > 0.65) strokeLine(x, y, x + 4 + jitter(2), y - h * 0.65, 0.38, 0.18, 0.2);
  }

  // Slight loose contour accents
  strokeLine(75, 205, 251, 82, 0.65, 0.4, 1.3);
  strokeLine(261, 82, 438, 205, 0.65, 0.4, 1.3);
  strokeLine(96, 423, 417, 423, 0.5, 0.28, 1.2);
}