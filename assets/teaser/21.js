async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement("canvas");
  canvas.width = W * 2;
  canvas.height = H * 2;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 847291;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  function poly(points, fill, stroke, width = 1) {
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
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  function line(x1, y1, x2, y2, color, width = 1) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  // Winter sky
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#7894a8");
  sky.addColorStop(0.38, "#b8cbd1");
  sky.addColorStop(0.72, "#dce4e2");
  sky.addColorStop(1, "#f1f1ea");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft cloud haze
  for (let i = 0; i < 28; i++) {
    const x = rand() * W;
    const y = 35 + rand() * 180;
    const rx = 35 + rand() * 90;
    const ry = 8 + rand() * 22;
    const g = ctx.createRadialGradient(x, y, 0, x, y, rx);
    g.addColorStop(0, `rgba(245,249,248,${0.08 + rand() * 0.1})`);
    g.addColorStop(1, "rgba(245,249,248,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Distant snowy hills
  poly([[0, 286], [55, 267], [112, 278], [166, 257], [222, 276], [282, 260], [344, 278], [408, 255], [512, 273], [512, 370], [0, 370]], "#c8d5d3");
  poly([[0, 305], [75, 286], [145, 300], [218, 282], [292, 298], [370, 278], [445, 294], [512, 282], [512, 375], [0, 375]], "#dce4e1");

  // Church shadow and ground
  ctx.fillStyle = "rgba(74,91,96,0.16)";
  ctx.beginPath();
  ctx.ellipse(282, 407, 145, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  // Church main body
  const stone = ctx.createLinearGradient(190, 210, 365, 405);
  stone.addColorStop(0, "#8b8175");
  stone.addColorStop(0.45, "#6f685f");
  stone.addColorStop(1, "#4e514f");
  poly([[194, 274], [326, 274], [326, 402], [188, 402]], stone, "#4b4d4a", 1.2);

  // Side transept
  poly([[157, 302], [194, 274], [194, 402], [151, 402]], "#625f59", "#4a4c4a", 1);
  poly([[326, 286], [365, 307], [365, 402], [326, 402]], "#595b57", "#454846", 1);

  // Tower
  poly([[225, 174], [294, 174], [294, 402], [225, 402]], "#777168", "#494b49", 1.2);

  // Tower lighter stone face
  const towerLight = ctx.createLinearGradient(225, 0, 294, 0);
  towerLight.addColorStop(0, "#91897d");
  towerLight.addColorStop(0.55, "#7d766c");
  towerLight.addColorStop(1, "#5e5f5b");
  ctx.fillStyle = towerLight;
  ctx.fillRect(230, 188, 59, 214);

  // Stone block detailing
  for (let y = 205; y < 397; y += 13) {
    const offset = ((y / 13) % 2) * 8;
    for (let x = 231 + offset; x < 289; x += 22) {
      ctx.strokeStyle = "rgba(45,47,45,0.22)";
      ctx.lineWidth = 0.55;
      ctx.strokeRect(x, y, 21, 12);
    }
  }
  for (let y = 286; y < 399; y += 15) {
    ctx.strokeStyle = "rgba(45,47,45,0.25)";
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.moveTo(198, y);
    ctx.lineTo(325, y);
    ctx.stroke();
  }

  // Roof sections
  poly([[147, 305], [193, 267], [231, 278], [194, 306]], "#3e4545", "#303636", 1);
  poly([[326, 282], [367, 306], [326, 306]], "#414847", "#303636", 1);

  // Snow on roofs
  poly([[148, 301], [193, 264], [232, 275], [194, 300]], "rgba(239,243,239,0.92)");
  poly([[326, 278], [368, 303], [326, 301]], "rgba(239,243,239,0.9)");

  // Bell tower upper belfry
  poly([[218, 176], [300, 176], [294, 143], [225, 143]], "#756f67", "#464946", 1);
  // Belfry openings
  ctx.fillStyle = "#292f30";
  ctx.fillRect(232, 153, 12, 18);
  ctx.fillRect(252, 153, 12, 18);
  ctx.fillRect(272, 153, 12, 18);
  ctx.fillStyle = "#555957";
  ctx.fillRect(234, 155, 8, 14);
  ctx.fillRect(254, 155, 8, 14);
  ctx.fillRect(274, 155, 8, 14);

  // Spire
  poly([[211, 143], [259, 54], [307, 143]], "#4d5554", "#363c3c", 1.2);
  const spireGrad = ctx.createLinearGradient(211, 100, 307, 120);
  spireGrad.addColorStop(0, "#69716e");
  spireGrad.addColorStop(0.5, "#4d5554");
  spireGrad.addColorStop(1, "#353e3e");
  poly([[216, 140], [259, 58], [302, 140]], spireGrad);

  // Spire snow ridges
  poly([[259, 58], [274, 140], [259, 136]], "rgba(226,235,233,0.72)");
  poly([[259, 58], [252, 140], [259, 136]], "rgba(245,248,244,0.88)");
  poly([[216, 140], [259, 58], [254, 61], [222, 140]], "rgba(232,239,236,0.78)");

  // Cross
  line(259, 57, 259, 39, "#3d4544", 2);
  line(253, 45, 265, 45, "#3d4544", 2);
  line(259, 57, 259, 39, "rgba(240,245,241,0.65)", 0.7);

  // Windows
  function archedWindow(x, y, w, h) {
    ctx.fillStyle = "#273338";
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + w / 2);
    ctx.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#aaa49a";
    ctx.lineWidth = 1;
    ctx.stroke();
    line(x + w / 2, y + 3, x + w / 2, y + h - 1, "rgba(177,188,187,0.55)", 0.7);
    line(x + 1, y + h * 0.62, x + w - 1, y + h * 0.62, "rgba(177,188,187,0.5)", 0.7);
  }
  archedWindow(207, 306, 15, 35);
  archedWindow(299, 306, 15, 35);
  archedWindow(166, 321, 12, 28);
  archedWindow(337, 321, 12, 28);
  archedWindow(245, 224, 18, 42);
  archedWindow(245, 285, 18, 38);

  // Main entrance
  ctx.fillStyle = "#292f2f";
  ctx.beginPath();
  ctx.moveTo(244, 399);
  ctx.lineTo(244, 365);
  ctx.arc(259, 365, 15, Math.PI, 0);
  ctx.lineTo(274, 399);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#9b968c";
  ctx.lineWidth = 1;
  ctx.stroke();
  line(259, 366, 259, 399, "#8b8980", 0.8);

  // Snow on ledges
  poly([[190, 273], [225, 273], [232, 278], [194, 280]], "#eef2ee");
  poly([[224, 174], [295, 174], [299, 178], [220, 178]], "#edf1ed");
  poly([[188, 400], [329, 400], [326, 405], [190, 405]], "#e9eeea");

  // Snow-covered ground
  const ground = ctx.createLinearGradient(0, 390, 0, 512);
  ground.addColorStop(0, "#e8ece8");
  ground.addColorStop(1, "#c7d2d1");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 397, W, 115);
  for (let i = 0; i < 35; i++) {
    const x = rand() * W;
    const y = 405 + rand() * 105;
    ctx.strokeStyle = `rgba(117,139,143,${0.06 + rand() * 0.08})`;
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 15 + rand() * 30, y - 3, x + 35 + rand() * 50, y + rand() * 3);
    ctx.stroke();
  }

  // Tree helper
  function branch(x, y, length, angle, depth, width) {
    if (depth === 0 || length < 5) return;
    const x2 = x + Math.cos(angle) * length;
    const y2 = y + Math.sin(angle) * length;
    line(x, y, x2, y2, "#303d3c", width);
    line(x + 0.8, y - 0.8, x2 + 0.8, y2 - 0.8, "rgba(239,244,240,0.8)", Math.max(0.7, width * 0.42));
    const spread = 0.42 + rand() * 0.25;
    branch(x2, y2, length * (0.68 + rand() * 0.13), angle - spread, depth - 1, width * 0.72);
    branch(x2, y2, length * (0.68 + rand() * 0.13), angle + spread, depth - 1, width * 0.72);
    if (rand() > 0.45) {
      branch(x2, y2, length * 0.62, angle + (rand() - 0.5) * 0.25, depth - 1, width * 0.65);
    }
  }

  // Foreground evergreen silhouettes
  ctx.save();
  ctx.translate(45, 392);
  branch(0, 55, 72, -1.65, 7, 7);
  branch(0, 55, 65, -1.15, 6, 6);
  branch(0, 55, 55, -0.75, 6, 5);
  ctx.restore();

  ctx.save();
  ctx.translate(477, 398);
  branch(0, 62, 82, -1.72, 7, 8);
  branch(0, 62, 70, -1.22, 7, 6);
  branch(0, 62, 65, -0.68, 6, 5);
  ctx.restore();

  // Bare foreground branches
  ctx.save();
  ctx.translate(108, 512);
  branch(0, 0, 92, -1.85, 6, 4);
  ctx.restore();

  ctx.save();
  ctx.translate(405, 512);
  branch(0, 0, 88, -1.42, 6, 4);
  ctx.restore();

  // Snowflakes
  for (let i = 0; i < 170; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const r = 0.35 + rand() * 1.45;
    ctx.fillStyle = `rgba(255,255,255,${0.25 + rand() * 0.65})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 245, 170, 256, 256, 370);
  vignette.addColorStop(0, "rgba(255,255,255,0)");
  vignette.addColorStop(1, "rgba(38,54,60,0.18)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}