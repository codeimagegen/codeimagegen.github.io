async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#d8d8d4";

  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;

  function roundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function line(x1, y1, x2, y2, width, color, cap = "round") {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.lineCap = cap;
    ctx.stroke();
  }

  function ellipse(x, y, rx, ry, fill, stroke, sw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = sw;
      ctx.stroke();
    }
  }

  // Wall base
  const wall = ctx.createLinearGradient(0, 0, 0, H);
  wall.addColorStop(0, "#f4f4ef");
  wall.addColorStop(0.55, "#e7e7e2");
  wall.addColorStop(1, "#c9c9c3");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, H);

  // Wall side illumination
  const sideLight = ctx.createLinearGradient(0, 0, 512, 0);
  sideLight.addColorStop(0, "rgba(255,255,255,.28)");
  sideLight.addColorStop(.45, "rgba(255,255,255,0)");
  sideLight.addColorStop(1, "rgba(100,100,95,.15)");
  ctx.fillStyle = sideLight;
  ctx.fillRect(0, 0, W, H);

  // Accumulated wall stains
  ctx.save();
  ctx.globalAlpha = 0.28;
  for (let i = 0; i < 26; i++) {
    const x = (i * 43 + 17) % 500;
    const y = 25 + ((i * 87) % 390);
    const len = 35 + (i * 19) % 95;
    const grad = ctx.createLinearGradient(x, y, x + len, y + len * .25);
    grad.addColorStop(0, "rgba(70,68,61,0)");
    grad.addColorStop(.38, "rgba(73,71,65,.42)");
    grad.addColorStop(.65, "rgba(100,98,88,.20)");
    grad.addColorStop(1, "rgba(50,48,45,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(x + len / 2, y + len / 2, len / 2, 5 + (i % 6), -.12, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Vertical grime streaks
  ctx.save();
  ctx.globalAlpha = .28;
  const streaks = [
    [25, 0, 70, 160, .13], [76, 0, 52, 116, .10], [207, 0, 44, 205, .14],
    [270, 0, 27, 152, .12], [455, 0, 40, 174, .16], [487, 0, 15, 260, .18],
    [337, 0, 32, 104, .11]
  ];
  for (const [x, y, w, len, a] of streaks) {
    const g = ctx.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0, "rgba(50,50,46,0)");
    g.addColorStop(.5, `rgba(58,56,49,${a * 2})`);
    g.addColorStop(1, "rgba(50,50,46,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, len);
  }
  ctx.restore();

  // Floor
  const floor = ctx.createLinearGradient(0, 405, 0, 512);
  floor.addColorStop(0, "#aaa9a2");
  floor.addColorStop(1, "#777772");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 405, W, 107);

  line(0, 407, 512, 407, 4, "#8f8e88");
  line(0, 412, 512, 412, 2, "rgba(255,255,255,.24)");
  for (let y = 438; y < 512; y += 27) {
    line(0, y, 512, y - 3, 1, "rgba(55,55,52,.12)");
  }
  for (let x = -80; x < 580; x += 85) {
    line(x, 512, x + 115, 407, 1, "rgba(255,255,255,.09)");
  }

  // Door shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.36)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetX = 12;
  ctx.shadowOffsetY = 9;
  roundedRect(57, 47, 210, 373, 2);
  ctx.fillStyle = "#272722";
  ctx.fill();
  ctx.restore();

  // Door casing
  const casing = ctx.createLinearGradient(55, 0, 278, 0);
  casing.addColorStop(0, "#c3c4be");
  casing.addColorStop(.12, "#f2f2ed");
  casing.addColorStop(.82, "#d8d9d3");
  casing.addColorStop(1, "#9e9f9a");
  ctx.fillStyle = casing;
  ctx.fillRect(50, 39, 226, 389);

  // Door slab
  const door = ctx.createLinearGradient(65, 0, 263, 0);
  door.addColorStop(0, "#07552e");
  door.addColorStop(.13, "#087b3e");
  door.addColorStop(.52, "#0a9348");
  door.addColorStop(.88, "#067638");
  door.addColorStop(1, "#034626");
  roundedRect(64, 50, 198, 365, 1);
  ctx.fillStyle = door;
  ctx.fill();

  // Door edge highlights and dark bevel
  ctx.fillStyle = "rgba(255,255,255,.16)";
  ctx.fillRect(67, 53, 5, 358);
  ctx.fillStyle = "rgba(0,0,0,.22)";
  ctx.fillRect(257, 53, 4, 359);
  ctx.strokeStyle = "rgba(0,42,20,.5)";
  ctx.lineWidth = 2;
  ctx.strokeRect(66, 52, 194, 361);

  // Door panel inset
  ctx.strokeStyle = "rgba(0,47,23,.58)";
  ctx.lineWidth = 3;
  ctx.strokeRect(82, 72, 160, 119);
  ctx.strokeStyle = "rgba(78,188,103,.42)";
  ctx.lineWidth = 1;
  ctx.strokeRect(86, 76, 152, 111);

  ctx.strokeStyle = "rgba(0,48,23,.58)";
  ctx.lineWidth = 3;
  ctx.strokeRect(82, 214, 160, 151);
  ctx.strokeStyle = "rgba(78,188,103,.42)";
  ctx.lineWidth = 1;
  ctx.strokeRect(86, 218, 152, 143);

  // Door scratches
  ctx.save();
  ctx.globalAlpha = .22;
  line(111, 92, 176, 92, 1, "#b6e6b5");
  line(99, 153, 148, 153, 1, "#d3f1c9");
  line(157, 276, 218, 276, 1, "#0a3b24");
  ctx.restore();

  // Handle
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.5)";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 3;
  ellipse(238, 190, 8, 8, "#a47a32", "#3a2813", 2);
  ctx.fillStyle = "#c29a4c";
  ctx.fillRect(239, 189, 18, 5);
  ctx.fillStyle = "#59401d";
  ctx.fillRect(238, 194, 20, 2);
  ctx.restore();

  // Bicycle ground shadow
  ctx.save();
  ctx.globalAlpha = .32;
  ctx.filter = "blur(7px)";
  ellipse(328, 452, 150, 13, "#222");
  ctx.restore();

  // Bicycle wheels
  function wheel(cx, cy, r) {
    ctx.save();
    ctx.strokeStyle = "#171817";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "#565854";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 4, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(190,190,182,.5)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 18; i++) {
      const a = i * Math.PI * 2 / 18;
      line(cx, cy, cx + Math.cos(a) * (r - 5), cy + Math.sin(a) * (r - 5), 1, "rgba(195,195,187,.36)");
    }
    ellipse(cx, cy, 4, 4, "#222421", "#aaa99e", 1);
    ctx.restore();
  }

  wheel(270, 390, 63);
  wheel(431, 390, 63);

  // Bicycle frame
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // frame tubes
  line(270, 390, 326, 304, 7, "#090b0b");
  line(326, 304, 392, 389, 7, "#090b0b");
  line(392, 389, 270, 390, 7, "#090b0b");
  line(326, 304, 392, 304, 7, "#090b0b");
  line(326, 304, 354, 390, 6, "#090b0b");

  // subtle frame highlights
  line(273, 386, 325, 307, 1.5, "rgba(110,115,106,.65)");
  line(330, 308, 388, 384, 1.5, "rgba(105,110,103,.55)");
  line(276, 390, 388, 388, 1.5, "rgba(100,104,98,.5)");

  // fork and front stem
  line(392, 304, 431, 390, 6, "#090b0b");
  line(392, 304, 390, 260, 6, "#090b0b");
  line(386, 259, 412, 259, 6, "#090b0b");

  // handlebars
  line(390, 260, 416, 249, 5, "#111312");
  line(415, 249, 432, 252, 5, "#111312");
  line(428, 251, 438, 258, 5, "#111312");
  line(415, 249, 407, 240, 4, "#111312");
  line(407, 240, 397, 240, 4, "#111312");
  line(394, 240, 390, 247, 4, "#111312");

  // seat post
  line(326, 304, 315, 273, 5, "#111312");
  line(315, 273, 345, 273, 5, "#090b0b");

  // worn leather saddle
  ctx.shadowColor = "rgba(0,0,0,.35)";
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 2;
  const leather = ctx.createLinearGradient(305, 267, 350, 279);
  leather.addColorStop(0, "#342a20");
  leather.addColorStop(.5, "#171613");
  leather.addColorStop(1, "#050606");
  roundedRect(305, 266, 42, 11, 5);
  ctx.fillStyle = leather;
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = "#75634d";
  ctx.lineWidth = 1;
  ctx.stroke();
  line(312, 271, 341, 271, 1, "rgba(167,137,96,.45)");
  ctx.restore();

  // crank and chain
  ellipse(354, 390, 11, 11, "rgba(30,31,28,.25)", "#111311", 3);
  line(354, 390, 370, 400, 3, "#171916");
  line(369, 400, 383, 399, 3, "#171916");
  ellipse(270, 390, 17, 17, "rgba(30,30,27,.04)", "#171916", 2);

  // pedals
  line(330, 385, 345, 375, 3, "#111312");
  line(344, 375, 355, 375, 3, "#111312");
  line(376, 398, 388, 398, 3, "#111312");

  // rear and front fenders
  ctx.strokeStyle = "#111311";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(270, 390, 68, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(431, 390, 68, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();

  // Bicycle highlights
  line(226, 362, 224, 330, 2, "rgba(255,255,255,.18)");
  line(387, 292, 410, 292, 2, "rgba(255,255,255,.22)");

  // Foreground small contact shadows
  ctx.save();
  ctx.globalAlpha = .35;
  ctx.filter = "blur(3px)";
  ellipse(270, 452, 32, 4, "#111");
  ellipse(431, 452, 32, 4, "#111");
  ctx.restore();
}