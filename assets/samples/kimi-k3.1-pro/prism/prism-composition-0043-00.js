async function render(stage) {
  stage.innerHTML = "";
  stage.style.overflow = "hidden";
  stage.style.background = "#b8cbd1";

  const canvas = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 731942;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const pick = a => a[(rnd() * a.length) | 0];
  const lerp = (a, b, t) => a + (b - a) * t;
  const TAU = Math.PI * 2;

  function polygon(points) {
    const p = new Path2D();
    p.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) p.lineTo(points[i][0], points[i][1]);
    p.closePath();
    return p;
  }

  function roundedRect(x, y, w, h, r) {
    const p = new Path2D();
    r = Math.min(r, w / 2, h / 2);
    p.moveTo(x + r, y);
    p.lineTo(x + w - r, y);
    p.quadraticCurveTo(x + w, y, x + w, y + r);
    p.lineTo(x + w, y + h - r);
    p.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    p.lineTo(x + r, y + h);
    p.quadraticCurveTo(x, y + h, x, y + h - r);
    p.lineTo(x, y + r);
    p.quadraticCurveTo(x, y, x + r, y);
    p.closePath();
    return p;
  }

  function pine(x, y, h, color, alpha = 1, lit = null) {
    const w = h * (0.16 + rnd() * 0.035);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "rgba(42,39,29,.55)";
    ctx.fillRect(x - h * 0.012, y - h * 0.52, h * 0.024, h * 0.52);
    ctx.fillStyle = color;
    for (let i = 0; i < 7; i++) {
      const t = i / 7;
      const yy = y - h + i * h * 0.115;
      const ww = w * (0.22 + t * 0.93);
      const drop = h * (0.25 + t * 0.055);
      ctx.beginPath();
      ctx.moveTo(x, yy);
      ctx.lineTo(x - ww * 0.56, yy + drop * 0.61);
      ctx.lineTo(x - ww, yy + drop * 0.9);
      ctx.lineTo(x - ww * 0.35, yy + drop * 0.82);
      ctx.lineTo(x - ww * 0.72, yy + drop);
      ctx.lineTo(x, yy + drop * 0.86);
      ctx.lineTo(x + ww * 0.72, yy + drop);
      ctx.lineTo(x + ww * 0.35, yy + drop * 0.82);
      ctx.lineTo(x + ww, yy + drop * 0.9);
      ctx.lineTo(x + ww * 0.56, yy + drop * 0.61);
      ctx.closePath();
      ctx.fill();
    }
    if (lit && h > 16) {
      ctx.globalAlpha = alpha * 0.26;
      ctx.fillStyle = lit;
      ctx.beginPath();
      ctx.moveTo(x, y - h);
      ctx.lineTo(x - w * 0.75, y - h * 0.13);
      ctx.lineTo(x, y - h * 0.22);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // Sky and soft afternoon light.
  let g = ctx.createLinearGradient(0, 0, 0, 310);
  g.addColorStop(0, "#72a5c0");
  g.addColorStop(0.42, "#a9c6d2");
  g.addColorStop(0.76, "#d5ddda");
  g.addColorStop(1, "#e4dfcf");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  g = ctx.createRadialGradient(63, 43, 2, 63, 43, 230);
  g.addColorStop(0, "rgba(255,249,218,.55)");
  g.addColorStop(0.32, "rgba(255,245,215,.19)");
  g.addColorStop(1, "rgba(255,245,220,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 350, 300);

  // Thin high clouds.
  ctx.save();
  ctx.filter = "blur(3px)";
  ctx.strokeStyle = "rgba(246,249,244,.25)";
  ctx.lineWidth = 4;
  for (let i = 0; i < 8; i++) {
    const y = 22 + i * 17 + rnd() * 8;
    ctx.beginPath();
    ctx.moveTo(-30 + rnd() * 90, y);
    ctx.bezierCurveTo(110, y - 13, 240, y + 12, 380 + rnd() * 100, y - 5);
    ctx.stroke();
  }
  ctx.restore();

  const cloudCanvas = document.createElement("canvas");
  cloudCanvas.width = cloudCanvas.height = 512;
  const cc = cloudCanvas.getContext("2d");

  function cloud(x, y, s, opacity) {
    cc.save();
    cc.translate(x, y);
    cc.scale(s, s);
    cc.globalAlpha = opacity;
    cc.filter = "blur(5px)";
    cc.fillStyle = "rgba(81,105,119,.25)";
    cc.beginPath();
    cc.ellipse(4, 15, 70, 17, 0, 0, TAU);
    cc.fill();
    cc.filter = "blur(1.4px)";

    const puffs = [];
    for (let i = 0; i < 22; i++) {
      const px = (rnd() - 0.5) * 125;
      const py = (rnd() - 0.5) * 20 - 8 * Math.sin((px + 65) / 130 * Math.PI);
      puffs.push([px, py, 18 + rnd() * 24, 11 + rnd() * 17]);
    }
    puffs.sort((a, b) => a[1] - b[1]);
    for (const [px, py, rx, ry] of puffs) {
      cc.save();
      cc.translate(px, py);
      cc.scale(rx, ry);
      const cg = cc.createRadialGradient(-0.18, -0.25, 0.05, 0, 0, 1);
      cg.addColorStop(0, "rgba(255,255,249,.96)");
      cg.addColorStop(0.48, "rgba(244,247,242,.82)");
      cg.addColorStop(0.78, "rgba(218,227,226,.40)");
      cg.addColorStop(1, "rgba(202,216,219,0)");
      cc.fillStyle = cg;
      cc.beginPath();
      cc.arc(0, 0, 1, 0, TAU);
      cc.fill();
      cc.restore();
    }
    cc.restore();
  }

  cloud(70, 70, 0.92, 0.95);
  cloud(330, 57, 0.72, 0.85);
  cloud(448, 126, 0.66, 0.77);
  cloud(190, 137, 0.48, 0.60);
  cloud(-14, 161, 0.58, 0.56);
  ctx.drawImage(cloudCanvas, 0, 0);

  // Far mountain range.
  const far = polygon([
    [-25, 260], [14, 230], [41, 236], [88, 190], [113, 211],
    [159, 151], [183, 181], [205, 168], [239, 211], [275, 177],
    [304, 204], [343, 160], [376, 205], [406, 183], [448, 224],
    [478, 199], [535, 244], [535, 300], [-25, 300]
  ]);
  g = ctx.createLinearGradient(0, 150, 0, 298);
  g.addColorStop(0, "#7f96a5");
  g.addColorStop(0.45, "#91a7af");
  g.addColorStop(1, "#bdc9c6");
  ctx.fillStyle = g;
  ctx.fill(far);

  ctx.save();
  ctx.clip(far);
  const facets = [
    [[159,151],[111,253],[161,215]], "rgba(60,83,101,.28)"],
    [[159,151],[185,245],[161,215]], "rgba(213,221,217,.22)"],
    [[88,190],[46,267],[96,228]], "rgba(65,88,103,.20)"],
    [[88,190],[130,262],[96,228]], "rgba(211,219,213,.16)"],
    [[205,168],[175,256],[213,218]], "rgba(61,83,99,.18)"],
    [[275,177],[237,265],[282,224]], "rgba(59,81,96,.20)"],
    [[343,160],[296,267],[350,220]], "rgba(55,78,95,.27)"],
    [[343,160],[387,264],[350,220]], "rgba(213,221,216,.18)"],
    [[406,183],[373,270],[414,227]], "rgba(57,80,95,.18)"],
    [[478,199],[442,275],[487,236]], "rgba(62,84,98,.18)"]
  ];
  for (const [pts, color] of facets) {
    ctx.fillStyle = color;
    ctx.fill(polygon(pts));
  }

  ctx.fillStyle = "rgba(232,235,226,.68)";
  ctx.fill(polygon([[159,151],[139,180],[151,175],[157,184],[165,171],[176,184],[183,181]]));
  ctx.fill(polygon([[343,160],[325,187],[337,181],[343,190],[351,178],[361,190],[370,197]]));
  ctx.fillStyle = "rgba(225,231,225,.45)";
  ctx.fill(polygon([[88,190],[73,211],[86,205],[91,213],[102,207],[113,211]]));
  ctx.fill(polygon([[205,168],[192,188],[203,184],[209,191],[218,190]]));
  ctx.fill(polygon([[275,177],[260,197],[273,191],[281,200],[289,194]]));
  ctx.fill(polygon([[406,183],[391,204],[404,198],[412,207],[421,204]]));
  ctx.restore();

  g = ctx.createLinearGradient(0, 205, 0, 302);
  g.addColorStop(0, "rgba(213,222,216,0)");
  g.addColorStop(1, "rgba(211,220,211,.48)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 205, 512, 100);

  // Distant blue-green foothills.
  const distantHill = new Path2D();
  distantHill.moveTo(-20, 280);
  distantHill.bezierCurveTo(55, 244, 99, 251, 150, 269);
  distantHill.bezierCurveTo(202, 244, 242, 252, 279, 270);
  distantHill.bezierCurveTo(334, 240, 389, 245, 532, 273);
  distantHill.lineTo(532, 326);
  distantHill.lineTo(-20, 326);
  distantHill.closePath();
  g = ctx.createLinearGradient(0, 245, 0, 325);
  g.addColorStop(0, "#668685");
  g.addColorStop(1, "#78958a");
  ctx.fillStyle = g;
  ctx.fill(distantHill);

  for (let i = 0; i < 180; i++) {
    const x = rnd() * 540 - 14;
    const y = 269 + rnd() * 28 + Math.sin(x * 0.035) * 5;
    pine(x, y, 4 + rnd() * 8, pick(["#577975", "#63827b", "#6c8980"]), 0.63);
  }

  // Lake basin and reflections.
  const lake = new Path2D();
  lake.moveTo(213, 280);
  lake.bezierCurveTo(258, 273, 300, 279, 337, 290);
  lake.bezierCurveTo(390, 305, 432, 337, 478, 376);
  lake.lineTo(39, 382);
  lake.bezierCurveTo(91, 341, 146, 301, 213, 280);
  lake.closePath();

  g = ctx.createLinearGradient(0, 278, 0, 382);
  g.addColorStop(0, "#91aca9");
  g.addColorStop(0.35, "#789e9e");
  g.addColorStop(0.72, "#628e91");
  g.addColorStop(1, "#4f7c80");
  ctx.fillStyle = g;
  ctx.fill(lake);

  ctx.save();
  ctx.clip(lake);
  ctx.filter = "blur(2px)";
  ctx.fillStyle = "rgba(77,103,112,.18)";
  ctx.fill(polygon([[106,285],[159,329],[185,300],[208,320],[244,283],[278,318],[343,287],[377,323],[418,302],[461,374],[61,376]]));
  ctx.filter = "none";

  for (let i = 0; i < 175; i++) {
    const y = 283 + rnd() * 96;
    const perspective = (y - 278) / 105;
    const x = 42 + rnd() * 430;
    const len = 2 + rnd() * (8 + perspective * 33);
    ctx.strokeStyle = rnd() > 0.42
      ? `rgba(218,229,213,${0.05 + rnd() * 0.18})`
      : `rgba(33,80,86,${0.04 + rnd() * 0.13})`;
    ctx.lineWidth = 0.35 + perspective * 0.7;
    ctx.beginPath();
    ctx.moveTo(x - len / 2, y);
    ctx.quadraticCurveTo(x, y + rnd() * 1.4 - 0.7, x + len / 2, y);
    ctx.stroke();
  }

  g = ctx.createLinearGradient(175, 0, 340, 0);
  g.addColorStop(0, "rgba(238,231,199,0)");
  g.addColorStop(0.5, "rgba(238,231,199,.14)");
  g.addColorStop(1, "rgba(238,231,199,0)");
  ctx.fillStyle = g;
  ctx.fillRect(130, 281, 250, 90);
  ctx.restore();

  ctx.strokeStyle = "rgba(44,76,69,.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(184, 286);
  ctx.bezierCurveTo(235, 277, 292, 280, 345, 293);
  ctx.stroke();

  // Forested valley walls.
  const leftHill = new Path2D();
  leftHill.moveTo(-20, 249);
  leftHill.bezierCurveTo(51, 245, 104, 262, 170, 293);
  leftHill.bezierCurveTo(135, 309, 97, 340, 51, 381);
  leftHill.lineTo(-20, 397);
  leftHill.closePath();

  const rightHill = new Path2D();
  rightHill.moveTo(532, 246);
  rightHill.bezierCurveTo(458, 243, 401, 266, 337, 291);
  rightHill.bezierCurveTo(390, 310, 433, 342, 481, 381);
  rightHill.lineTo(532, 397);
  rightHill.closePath();

  g = ctx.createLinearGradient(0, 250, 125, 380);
  g.addColorStop(0, "#567970");
  g.addColorStop(0.55, "#3e6759");
  g.addColorStop(1, "#294d40");
  ctx.fillStyle = g;
  ctx.fill(leftHill);

  g = ctx.createLinearGradient(512, 250, 390, 380);
  g.addColorStop(0, "#5a7a70");
  g.addColorStop(0.55, "#41695a");
  g.addColorStop(1, "#294e42");
  ctx.fillStyle = g;
  ctx.fill(rightHill);

  function forestIn(path, count, minH, maxH) {
    ctx.save();
    ctx.clip(path);
    const trees = [];
    for (let i = 0; i < count; i++) {
      const y = 254 + rnd() * 138;
      const depth = (y - 254) / 138;
      trees.push({
        x: rnd() * 560 - 24,
        y,
        h: minH + rnd() * (maxH - minH) * (0.45 + depth * 0.55)
      });
    }
    trees.sort((a, b) => a.y - b.y);
    for (const t of trees) {
      const d = (t.y - 254) / 138;
      pine(
        t.x, t.y, t.h,
        pick(d < 0.4
          ? ["#4f746a", "#587a6c", "#496e64", "#607e70"]
          : ["#294f41", "#315847", "#385e4a", "#244a3e", "#41634d"]),
        0.72 + d * 0.25,
        "#8a9b68"
      );
    }
    ctx.restore();
  }
  forestIn(leftHill, 330, 5, 27);
  forestIn(rightHill, 330, 5, 27);

  // Near shoreline trees frame the open water.
  for (let i = 0; i < 38; i++) {
    const left = i < 19;
    const x = left ? rnd() * 91 - 18 : 433 + rnd() * 96;
    const y = 355 + rnd() * 35;
    const h = 20 + rnd() * 49;
    pine(x, y, h, pick(["#203f34", "#284a37", "#31523c", "#1d3b32"]), 0.97, "#7d8b55");
  }

  // Soft atmospheric veil at the valley floor.
  g = ctx.createLinearGradient(0, 306, 0, 381);
  g.addColorStop(0, "rgba(211,220,201,0)");
  g.addColorStop(0.65, "rgba(199,211,190,.07)");
  g.addColorStop(1, "rgba(185,198,174,.15)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 300, 512, 84);

  // Wooden deck, with boards converging toward the landscape.
  const deck = polygon([[-20, 370], [532, 370], [532, 532], [-20, 532]]);
  g = ctx.createLinearGradient(0, 370, 0, 512);
  g.addColorStop(0, "#88745d");
  g.addColorStop(0.35, "#806248");
  g.addColorStop(1, "#4f392c");
  ctx.fillStyle = g;
  ctx.fill(deck);

  ctx.save();
  ctx.clip(deck);
  const vx = 256, vy = 339;
  const boardBottoms = [];
  for (let x = -1500; x <= 2020; x += 69) boardBottoms.push(x);

  for (let i = 0; i < boardBottoms.length - 1; i++) {
    const a = boardBottoms[i], b = boardBottoms[i + 1];
    const at = 370;
    const t = (at - vy) / (512 - vy);
    const ax = vx + (a - vx) * t;
    const bx = vx + (b - vx) * t;
    const tone = 76 + ((rnd() * 28) | 0);
    ctx.fillStyle = `rgb(${tone + 30},${tone + 8},${Math.max(40, tone - 15)})`;
    ctx.fill(polygon([[ax, at], [bx, at], [b, 520], [a, 520]]));

    ctx.strokeStyle = "rgba(34,25,20,.48)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(ax, at);
    ctx.lineTo(a, 520);
    ctx.stroke();

    ctx.strokeStyle = "rgba(221,180,129,.16)";
    ctx.lineWidth = 0.65;
    ctx.beginPath();
    ctx.moveTo(bx - 0.8, at);
    ctx.lineTo(b - 0.8, 520);
    ctx.stroke();
  }

  // Long wood grain and weathering.
  for (let i = 0; i < 240; i++) {
    const y = 376 + rnd() * 150;
    const x = rnd() * 570 - 29;
    const len = 8 + rnd() * 68;
    const angle = Math.atan2(y - vy, x - vx);
    ctx.strokeStyle = rnd() > 0.35
      ? `rgba(45,29,20,${0.05 + rnd() * 0.12})`
      : `rgba(223,183,133,${0.04 + rnd() * 0.10})`;
    ctx.lineWidth = 0.35 + rnd() * 0.65;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(
      x + Math.cos(angle) * len * 0.3 + rnd() * 2,
      y + Math.sin(angle) * len * 0.3,
      x + Math.cos(angle) * len * 0.65 - rnd() * 2,
      y + Math.sin(angle) * len * 0.65,
      x + Math.cos(angle) * len,
      y + Math.sin(angle) * len
    );
    ctx.stroke();
  }

  for (let i = 0; i < 24; i++) {
    const x = rnd() * 540 - 14;
    const y = 390 + rnd() * 133;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.atan2(y - vy, x - vx));
    ctx.scale(1, 0.38);
    ctx.strokeStyle = "rgba(47,29,20,.34)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, 3 + rnd() * 5, 2 + rnd() * 2, 0, 0, TAU);
    ctx.stroke();
    ctx.fillStyle = "rgba(45,27,18,.25)";
    ctx.beginPath();
    ctx.ellipse(0, 0, 1.3, 1, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  ctx.strokeStyle = "rgba(37,27,21,.28)";
  ctx.lineWidth = 1;
  for (const y of [413, 474]) {
    for (let i = 0; i < 5; i++) {
      const x = rnd() * 512;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 24 + rnd() * 37, y + 0.5);
      ctx.stroke();
    }
  }
  ctx.restore();

  ctx.fillStyle = "rgba(32,28,23,.45)";
  ctx.fillRect(0, 369, 512, 2);
  ctx.fillStyle = "rgba(223,196,155,.35)";
  ctx.fillRect(0, 371, 512, 1);

  // Hot tub cast shadow and reflected warmth.
  ctx.save();
  ctx.filter = "blur(13px)";
  ctx.fillStyle = "rgba(16,23,21,.43)";
  ctx.beginPath();
  ctx.ellipse(275, 452, 181, 39, -0.05, 0, TAU);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.filter = "blur(8px)";
  ctx.fillStyle = "rgba(20,27,25,.34)";
  ctx.fill(polygon([[116,394],[408,365],[445,433],[175,486],[91,442]]));
  ctx.restore();

  // Cabinet: shadowed left side.
  const sideFace = new Path2D();
  sideFace.moveTo(88, 340);
  sideFace.lineTo(140, 373);
  sideFace.lineTo(148, 461);
  sideFace.quadraticCurveTo(149, 474, 139, 467);
  sideFace.lineTo(105, 440);
  sideFace.quadraticCurveTo(99, 435, 98, 426);
  sideFace.closePath();
  g = ctx.createLinearGradient(88, 350, 153, 460);
  g.addColorStop(0, "#594235");
  g.addColorStop(0.5, "#3c302a");
  g.addColorStop(1, "#241f1d");
  ctx.fillStyle = g;
  ctx.fill(sideFace);

  ctx.save();
  ctx.clip(sideFace);
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    const x = lerp(91, 145, t);
    ctx.strokeStyle = i % 2 ? "rgba(15,15,14,.47)" : "rgba(157,116,80,.15)";
    ctx.lineWidth = i % 2 ? 1.7 : 1;
    ctx.beginPath();
    ctx.moveTo(x, lerp(344, 374, t));
    ctx.lineTo(x + 8, 461);
    ctx.stroke();
  }
  for (let i = 0; i < 35; i++) {
    const x = 96 + rnd() * 51;
    ctx.strokeStyle = "rgba(194,139,92,.08)";
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.moveTo(x, 360 + rnd() * 25);
    ctx.bezierCurveTo(x - 2, 390, x + 6, 420, x + 5, 458);
    ctx.stroke();
  }
  ctx.restore();

  // Front cabinet.
  const frontFace = new Path2D();
  frontFace.moveTo(139, 373);
  frontFace.lineTo(419, 348);
  frontFace.lineTo(415, 437);
  frontFace.quadraticCurveTo(414, 448, 401, 450);
  frontFace.lineTo(162, 475);
  frontFace.quadraticCurveTo(149, 476, 148, 463);
  frontFace.closePath();

  g = ctx.createLinearGradient(142, 361, 395, 463);
  g.addColorStop(0, "#81533b");
  g.addColorStop(0.35, "#674330");
  g.addColorStop(0.72, "#4b342a");
  g.addColorStop(1, "#302824");
  ctx.fillStyle = g;
  ctx.fill(frontFace);

  function frontPoint(t, bottom = false) {
    return bottom
      ? [lerp(151, 411, t), lerp(468, 442, t)]
      : [lerp(139, 419, t), lerp(373, 348, t)];
  }

  ctx.save();
  ctx.clip(frontFace);
  const slats = 25;
  for (let i = 0; i < slats; i++) {
    const t0 = i / slats, t1 = (i + 1) / slats;
    const a = frontPoint(t0), b = frontPoint(t1);
    const c = frontPoint(t1, true), d = frontPoint(t0, true);
    ctx.fillStyle = rnd() > 0.5 ? "rgba(211,142,88,.045)" : "rgba(15,17,15,.055)";
    ctx.fill(polygon([a, b, c, d]));
    ctx.strokeStyle = "rgba(25,20,18,.46)";
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(d[0], d[1]);
    ctx.stroke();
    ctx.strokeStyle = "rgba(225,153,96,.12)";
    ctx.lineWidth = 0.65;
    ctx.beginPath();
    ctx.moveTo(a[0] + 2, a[1]);
    ctx.lineTo(d[0] + 2, d[1]);
    ctx.stroke();
  }

  for (let i = 0; i < 100; i++) {
    const t = rnd();
    const a = frontPoint(t);
    const len = 16 + rnd() * 69;
    ctx.strokeStyle = rnd() > 0.25 ? "rgba(31,20,16,.15)" : "rgba(226,156,96,.11)";
    ctx.lineWidth = 0.4 + rnd() * 0.45;
    ctx.beginPath();
    ctx.moveTo(a[0] + rnd() * 4, a[1] + rnd() * 13);
    ctx.bezierCurveTo(a[0] - 2, a[1] + len * .35, a[0] + 5, a[1] + len * .65, a[0] + 3, a[1] + len);
    ctx.stroke();
  }
  ctx.restore();

  // Lower base and cabinet trim.
  ctx.fillStyle = "#211f1d";
  ctx.fill(polygon([[149,461],[162,475],[401,450],[415,437],[414,447],[402,456],[161,482],[149,474]]));
  ctx.strokeStyle = "rgba(196,132,83,.35)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(151, 464);
  ctx.lineTo(162, 470);
  ctx.lineTo(400, 445);
  ctx.stroke();

  ctx.strokeStyle = "rgba(21,20,18,.58)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(141, 377);
  ctx.lineTo(417, 352);
  ctx.stroke();

  // Acrylic shell outer rim.
  const shell = new Path2D();
  shell.moveTo(108, 303);
  shell.quadraticCurveTo(97, 304, 92, 316);
  shell.lineTo(85, 336);
  shell.quadraticCurveTo(81, 348, 94, 357);
  shell.lineTo(132, 382);
  shell.quadraticCurveTo(142, 390, 159, 387);
  shell.lineTo(404, 363);
  shell.quadraticCurveTo(421, 361, 428, 349);
  shell.lineTo(431, 338);
  shell.quadraticCurveTo(434, 329, 421, 320);
  shell.lineTo(377, 291);
  shell.quadraticCurveTo(366, 282, 348, 284);
  shell.closePath();

  ctx.save();
  ctx.shadowColor = "rgba(8,20,21,.42)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 5;
  g = ctx.createLinearGradient(106, 288, 369, 383);
  g.addColorStop(0, "#f1f0e7");
  g.addColorStop(0.28, "#dfe4df");
  g.addColorStop(0.62, "#f4f2e8");
  g.addColorStop(1, "#9eacab");
  ctx.fillStyle = g;
  ctx.fill(shell);
  ctx.restore();

  ctx.save();
  ctx.clip(shell);
  for (let i = 0; i < 420; i++) {
    const x = 84 + rnd() * 350;
    const y = 283 + rnd() * 106;
    ctx.fillStyle = rnd() > 0.45 ? "rgba(85,105,105,.075)" : "rgba(255,255,248,.19)";
    ctx.beginPath();
    ctx.arc(x, y, 0.25 + rnd() * 0.75, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
  ctx.strokeStyle = "rgba(255,255,248,.78)";
  ctx.lineWidth = 1.4;
  ctx.stroke(shell);

  // Water and sculpted interior.
  const water = new Path2D();
  water.moveTo(121, 315);
  water.quadraticCurveTo(112, 316, 108, 324);
  water.lineTo(104, 337);
  water.quadraticCurveTo(102, 343, 112, 349);
  water.lineTo(143, 368);
  water.quadraticCurveTo(150, 373, 163, 371);
  water.lineTo(392, 350);
  water.quadraticCurveTo(404, 349, 409, 342);
  water.quadraticCurveTo(413, 336, 403, 329);
  water.lineTo(367, 305);
  water.quadraticCurveTo(360, 300, 348, 301);
  water.closePath();

  g = ctx.createLinearGradient(0, 299, 0, 373);
  g.addColorStop(0, "#9dbfbc");
  g.addColorStop(0.27, "#70a5a6");
  g.addColorStop(0.65, "#397c84");
  g.addColorStop(1, "#205662");
  ctx.fillStyle = g;
  ctx.fill(water);

  ctx.save();
  ctx.clip(water);

  g = ctx.createRadialGradient(171, 317, 4, 171, 317, 145);
  g.addColorStop(0, "rgba(225,239,219,.35)");
  g.addColorStop(0.55, "rgba(161,209,199,.08)");
  g.addColorStop(1, "rgba(20,66,77,0)");
  ctx.fillStyle = g;
  ctx.fillRect(95, 293, 325, 90);

  // Submerged benches and footwell.
  ctx.fillStyle = "rgba(207,225,213,.15)";
  ctx.fill(polygon([[112,332],[141,349],[173,354],[377,334],[391,340],[372,347],[157,369],[125,353]]));
  ctx.fillStyle = "rgba(8,55,67,.20)";
  ctx.beginPath();
  ctx.ellipse(267, 342, 70, 20, -0.06, 0, TAU);
  ctx.fill();

  ctx.strokeStyle = "rgba(218,237,222,.17)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(129, 326);
  ctx.bezierCurveTo(187, 337, 287, 317, 366, 313);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(151, 361);
  ctx.bezierCurveTo(218, 351, 321, 353, 390, 338);
  ctx.stroke();

  // Caustics and small ripples.
  for (let i = 0; i < 115; i++) {
    const x = 107 + rnd() * 300;
    const y = 305 + rnd() * 66;
    const len = 3 + rnd() * 25;
    ctx.strokeStyle = rnd() > 0.31
      ? `rgba(218,241,226,${0.05 + rnd() * 0.20})`
      : `rgba(14,68,79,${0.05 + rnd() * 0.16})`;
    ctx.lineWidth = 0.35 + rnd() * 0.75;
    ctx.beginPath();
    ctx.moveTo(x - len / 2, y);
    ctx.bezierCurveTo(x - len * .2, y - 1.5, x + len * .15, y + 1.5, x + len / 2, y - 0.4);
    ctx.stroke();
  }

  for (let i = 0; i < 18; i++) {
    const x = 130 + rnd() * 245;
    const y = 318 + rnd() * 42;
    ctx.strokeStyle = "rgba(230,245,229,.13)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.ellipse(x, y, 4 + rnd() * 14, 1.1 + rnd() * 2.8, -0.07, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();

  ctx.strokeStyle = "rgba(29,67,70,.62)";
  ctx.lineWidth = 3.5;
  ctx.stroke(water);
  ctx.strokeStyle = "rgba(249,250,239,.68)";
  ctx.lineWidth = 1.2;
  ctx.stroke(water);

  // Stainless hydrotherapy jets.
  function jet(x, y, r) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, 0.72);
    ctx.fillStyle = "rgba(12,46,52,.60)";
    ctx.beginPath();
    ctx.arc(0, 0.8, r + 1.1, 0, TAU);
    ctx.fill();
    const jg = ctx.createRadialGradient(-r * .35, -r * .4, .1, 0, 0, r);
    jg.addColorStop(0, "#f2f1df");
    jg.addColorStop(.35, "#bfc9c5");
    jg.addColorStop(.72, "#687b7c");
    jg.addColorStop(1, "#d7ddd5");
    ctx.fillStyle = jg;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.fill();
    ctx.fillStyle = "#294e54";
    ctx.beginPath();
    ctx.arc(0, 0, r * .38, 0, TAU);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,244,.65)";
    ctx.beginPath();
    ctx.arc(-r * .28, -r * .31, r * .18, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  [
    [121,333,2.8],[132,348,3],[159,359,2.7],[202,355,2.5],
    [249,351,2.5],[300,346,2.5],[352,340,2.6],[389,332,2.7],
    [356,313,2.4],[306,316,2.2],[253,320,2.2],[199,323,2.3],[151,326,2.4]
  ].forEach(j => jet(...j));

  // Padded headrests along the rear rim.
  function headrest(x, y, w, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.shadowColor = "rgba(20,29,29,.35)";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetY = 2;
    g = ctx.createLinearGradient(0, -5, 0, 9);
    g.addColorStop(0, "#596463");
    g.addColorStop(.45, "#354342");
    g.addColorStop(1, "#202e2f");
    ctx.fillStyle = g;
    ctx.fill(roundedRect(-w / 2, -5, w, 14, 5));
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(206,215,205,.24)";
    ctx.lineWidth = .8;
    ctx.stroke(roundedRect(-w / 2 + 1, -4, w - 2, 11, 4));
    ctx.restore();
  }
  headrest(151, 305, 45, -0.065);
  headrest(248, 297, 47, -0.06);
  headrest(337, 293, 40, 0.02);

  // Topside control panel.
  ctx.save();
  ctx.translate(375, 307);
  ctx.rotate(0.43);
  ctx.fillStyle = "#263738";
  ctx.fill(roundedRect(-10, -5, 21, 11, 3));
  ctx.fillStyle = "#89aaa3";
  ctx.fill(roundedRect(-6, -2.5, 8, 4.5, 1));
  ctx.fillStyle = "rgba(218,238,217,.8)";
  ctx.fillRect(-4.5, -1.3, 4.5, .7);
  ctx.fillStyle = "#a4b4aa";
  for (const x of [5, 8]) {
    ctx.beginPath();
    ctx.arc(x, 0, 1, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  // Bright front acrylic lip.
  ctx.strokeStyle = "rgba(255,255,246,.75)";
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.moveTo(137, 377);
  ctx.quadraticCurveTo(146, 384, 160, 382);
  ctx.lineTo(402, 358);
  ctx.stroke();
  ctx.strokeStyle = "rgba(81,100,99,.30)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(160, 386);
  ctx.lineTo(403, 362);
  ctx.stroke();

  // Discreet Arctic Spas badge on the cabinet.
  ctx.save();
  ctx.translate(282, 409);
  ctx.rotate(-0.087);
  ctx.shadowColor = "rgba(0,0,0,.35)";
  ctx.shadowBlur = 2;
  ctx.shadowOffsetY = 1;
  ctx.fillStyle = "rgba(32,35,32,.68)";
  ctx.fill(roundedRect(-38, -13, 76, 26, 4));
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = "rgba(188,194,179,.40)";
  ctx.lineWidth = .7;
  ctx.stroke(roundedRect(-37.5, -12.5, 75, 25, 4));

  // Small polar-bear/mountain emblem.
  ctx.fillStyle = "#d7ddd2";
  ctx.beginPath();
  ctx.moveTo(-29, 4);
  ctx.lineTo(-23, -5);
  ctx.lineTo(-17, 4);
  ctx.lineTo(-21, 1);
  ctx.lineTo(-23, 3);
  ctx.lineTo(-25, 1);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-22, 6, 7, 2.2, 0, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-16, 4.8, 2.2, 0, TAU);
  ctx.fill();

  ctx.fillStyle = "#e0e3d8";
  ctx.textAlign = "left";
  ctx.font = "bold 8px Arial, sans-serif";
  ctx.fillText("ARCTIC", -10, -1);
  ctx.font = "6px Arial, sans-serif";
  ctx.fillStyle = "#bcc7bd";
  ctx.fillText("S P A S", -9, 7);
  ctx.restore();

  // A few fasteners and subtle cabinet highlights.
  ctx.fillStyle = "rgba(205,178,139,.42)";
  for (const [x, y] of [[157,455],[397,431],[107,423]]) {
    ctx.beginPath();
    ctx.arc(x, y, 1.05, 0, TAU);
    ctx.fill();
  }

  // Barely visible warm vapor over the water.
  ctx.save();
  ctx.filter = "blur(3px)";
  ctx.lineCap = "round";
  const wisps = [
    [166,323,151,291,167,267],
    [230,316,218,286,236,264],
    [299,312,314,282,299,256],
    [352,319,339,293,352,276]
  ];
  for (const [x,y,c1x,c1y,ex,ey] of wisps) {
    ctx.strokeStyle = "rgba(239,244,230,.10)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - 12, y - 12, c1x + 12, c1y + 4, c1x, c1y);
    ctx.bezierCurveTo(c1x - 8, c1y - 8, ex + 6, ey + 8, ex, ey);
    ctx.stroke();
    ctx.strokeStyle = "rgba(250,250,238,.09)";
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }
  ctx.restore();

  // Gentle sunlight across the scene.
  g = ctx.createLinearGradient(0, 0, 430, 480);
  g.addColorStop(0, "rgba(255,239,195,.10)");
  g.addColorStop(.45, "rgba(255,239,195,.015)");
  g.addColorStop(1, "rgba(19,37,40,.06)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Photographic vignette.
  g = ctx.createRadialGradient(256, 239, 150, 256, 249, 385);
  g.addColorStop(0, "rgba(10,24,28,0)");
  g.addColorStop(.68, "rgba(10,24,28,.015)");
  g.addColorStop(1, "rgba(8,20,24,.25)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Fine sensor-like grain unifies the procedural textures.
  const noise = document.createElement("canvas");
  noise.width = noise.height = 128;
  const nc = noise.getContext("2d");
  const image = nc.createImageData(128, 128);
  for (let i = 0; i < image.data.length; i += 4) {
    const v = 105 + ((rnd() * 46) | 0);
    image.data[i] = v;
    image.data[i + 1] = v;
    image.data[i + 2] = v;
    image.data[i + 3] = 28;
  }
  nc.putImageData(image, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = "soft-light";
  ctx.globalAlpha = .24;
  ctx.fillStyle = ctx.createPattern(noise, "repeat");
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();

  await new Promise(resolve => requestAnimationFrame(resolve));
  return canvas;
}