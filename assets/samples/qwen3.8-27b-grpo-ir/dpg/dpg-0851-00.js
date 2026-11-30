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

  let seed = 92731;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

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

  function line(x1, y1, x2, y2, stroke, width = 1, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  // Wall foundation
  const wall = ctx.createLinearGradient(0, 0, 0, 512);
  wall.addColorStop(0, "#f0f0ec");
  wall.addColorStop(0.6, "#e6e6e0");
  wall.addColorStop(1, "#c8c9c5");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 512, 512);

  // Uneven plaster mottling
  ctx.save();
  ctx.globalAlpha = 0.16;
  for (let i = 0; i < 850; i++) {
    const x = rnd() * 512;
    const y = rnd() * 420;
    const r = rnd() * 4.2 + 0.3;
    const light = rnd() > 0.52;
    ctx.fillStyle = light ? "#ffffff" : "#9b9c98";
    ctx.beginPath();
    ctx.ellipse(x, y, r * (1.5 + rnd()), r * 0.45, rnd() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Vertical wall stains and grime
  ctx.save();
  ctx.globalAlpha = 0.18;
  for (let i = 0; i < 46; i++) {
    const x = rnd() * 512;
    const top = 15 + rnd() * 100;
    const len = 25 + rnd() * 170;
    const w = 1 + rnd() * 4;
    const g = ctx.createLinearGradient(x, top, x + rnd() * 8, top + len);
    g.addColorStop(0, "rgba(60,62,58,0)");
    g.addColorStop(0.2, "rgba(78,79,73,.52)");
    g.addColorStop(0.75, "rgba(102,103,96,.25)");
    g.addColorStop(1, "rgba(80,80,75,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, top + len / 2, w, len / 2, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Corner and lower wall shadows
  const edgeShade = ctx.createLinearGradient(0, 0, 0, 450);
  edgeShade.addColorStop(0, "rgba(255,255,255,.2)");
  edgeShade.addColorStop(1, "rgba(80,82,78,.22)");
  ctx.fillStyle = edgeShade;
  ctx.fillRect(0, 0, 512, 512);

  // Ground / baseboard
  ctx.fillStyle = "#858784";
  ctx.fillRect(0, 437, 512, 8);
  ctx.fillStyle = "rgba(255,255,255,.28)";
  ctx.fillRect(0, 437, 512, 2);
  ctx.fillStyle = "rgba(0,0,0,.16)";
  ctx.fillRect(0, 445, 512, 4);

  // Door recess shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.45)";
  ctx.shadowBlur = 17;
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = "#343632";
  ctx.fillRect(84, 48, 254, 391);
  ctx.restore();

  // Door frame
  const frameGrad = ctx.createLinearGradient(88, 0, 340, 0);
  frameGrad.addColorStop(0, "#d4d5cf");
  frameGrad.addColorStop(0.5, "#fafaf5");
  frameGrad.addColorStop(1, "#b7b9b4");
  ctx.fillStyle = frameGrad;
  ctx.fillRect(83, 43, 260, 402);

  ctx.fillStyle = "#555752";
  ctx.fillRect(94, 54, 238, 389);

  // Door green surface
  const green = ctx.createLinearGradient(100, 55, 330, 440);
  green.addColorStop(0, "#71bd45");
  green.addColorStop(0.3, "#4da332");
  green.addColorStop(0.72, "#348a2c");
  green.addColorStop(1, "#1f6826");
  ctx.fillStyle = green;
  ctx.fillRect(101, 58, 222, 381);

  // Door edge bevels
  const bevel = ctx.createLinearGradient(101, 0, 114, 0);
  bevel.addColorStop(0, "rgba(0,0,0,.32)");
  bevel.addColorStop(1, "rgba(255,255,255,.18)");
  ctx.fillStyle = bevel;
  ctx.fillRect(101, 58, 13, 381);
  ctx.fillStyle = "rgba(0,0,0,.25)";
  ctx.fillRect(313, 58, 10, 381);
  ctx.fillStyle = "rgba(255,255,255,.17)";
  ctx.fillRect(101, 58, 222, 5);
  ctx.fillStyle = "rgba(0,0,0,.28)";
  ctx.fillRect(101, 434, 222, 5);

  // Door panels
  function panel(x, y, w, h) {
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.27)";
    ctx.shadowBlur = 5;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = "rgba(19,83,28,.20)";
    ctx.fillRect(x, y, w, h);
    ctx.restore();
    ctx.strokeStyle = "rgba(203,246,155,.25)";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
    ctx.strokeStyle = "rgba(10,65,22,.35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 7, y + 7, w - 14, h - 14);
    ctx.fillStyle = "rgba(255,255,255,.035)";
    ctx.fillRect(x + 11, y + 11, w - 22, 3);
  }
  panel(123, 84, 177, 128);
  panel(123, 240, 177, 170);

  // Door scratches and wear
  ctx.save();
  ctx.globalAlpha = 0.2;
  for (let i = 0; i < 40; i++) {
    const x = 112 + rnd() * 190;
    const y = 67 + rnd() * 360;
    line(x, y, x + 3 + rnd() * 14, y + (rnd() - 0.5) * 2, rnd() > 0.5 ? "#b9e48e" : "#143e20", 0.5 + rnd() * 1.1, 0.5);
  }
  ctx.restore();

  // Door handle and lock
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.35)";
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 2;
  ctx.fillStyle = "#b7b9b0";
  ctx.fillRect(288, 226, 11, 38);
  ctx.fillStyle = "#676b63";
  ctx.fillRect(290, 228, 5, 34);
  ctx.restore();
  ctx.fillStyle = "#c9c7ae";
  ctx.beginPath();
  ctx.arc(294, 273, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#545850";
  ctx.beginPath();
  ctx.arc(294, 273, 3, 0, Math.PI * 2);
  ctx.fill();

  // Bicycle cast shadow
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,.28)";
  ctx.filter = "blur(7px)";
  ctx.beginPath();
  ctx.ellipse(242, 440, 230, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const rear = { x: 151, y: 340 };
  const front = { x: 378, y: 340 };
  const crank = { x: 260, y: 357 };
  const seatPost = { x: 217, y: 254 };
  const head = { x: 335, y: 256 };

  // Wheels
  function wheel(cx, cy, r) {
    ctx.save();
    ctx.strokeStyle = "rgba(8,10,9,.95)";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#424541";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(122,126,120,.6)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 18; i++) {
      const a = i * Math.PI / 9;
      line(cx, cy, cx + Math.cos(a) * (r - 8), cy + Math.sin(a) * (r - 8), "#777a75", 0.8, 0.65);
    }
    ctx.fillStyle = "#161817";
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  wheel(rear.x, rear.y, 74);
  wheel(front.x, front.y, 74);

  // Bike frame dark outlines and highlights
  ctx.save();
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.strokeStyle = "#090b0a";
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(rear.x, rear.y);
  ctx.lineTo(crank.x, crank.y);
  ctx.lineTo(seatPost.x, seatPost.y);
  ctx.lineTo(rear.x, rear.y);
  ctx.lineTo(seatPost.x + 42, 352);
  ctx.lineTo(front.x, front.y);
  ctx.moveTo(crank.x, crank.y);
  ctx.lineTo(front.x, front.y);
  ctx.stroke();

  ctx.strokeStyle = "#303530";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(rear.x, rear.y);
  ctx.lineTo(crank.x, crank.y);
  ctx.lineTo(seatPost.x, seatPost.y);
  ctx.lineTo(rear.x, rear.y);
  ctx.lineTo(seatPost.x + 42, 352);
  ctx.lineTo(front.x, front.y);
  ctx.stroke();
  ctx.restore();

  // Fork
  line(head.x, head.y, front.x, front.y, "#090b0a", 10);
  line(head.x, head.y, front.x, front.y, "#414640", 2);

  // Handlebar stem and curved grips
  line(335, 258, 350, 218, "#090b0a", 7);
  ctx.save();
  ctx.strokeStyle = "#090b0a";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(349, 220);
  ctx.bezierCurveTo(365, 207, 383, 208, 393, 221);
  ctx.stroke();
  ctx.strokeStyle = "#464a44";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(349, 219);
  ctx.bezierCurveTo(364, 210, 382, 211, 391, 221);
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = "#111311";
  ctx.beginPath();
  ctx.ellipse(394, 222, 12, 5, 0.15, 0, Math.PI * 2);
  ctx.fill();

  // Seat post and worn leather saddle
  line(217, 259, 211, 239, "#090b0a", 7);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.4)";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 3;
  const leather = ctx.createLinearGradient(190, 228, 238, 244);
  leather.addColorStop(0, "#6b4934");
  leather.addColorStop(0.45, "#3c281f");
  leather.addColorStop(1, "#171714");
  ctx.fillStyle = leather;
  ctx.beginPath();
  ctx.moveTo(185, 239);
  ctx.bezierCurveTo(196, 226, 226, 226, 241, 236);
  ctx.bezierCurveTo(235, 246, 205, 250, 187, 245);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = "rgba(184,128,86,.42)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(190, 238);
  ctx.bezierCurveTo(207, 233, 223, 233, 237, 237);
  ctx.stroke();

  // Crank and chain
  ctx.fillStyle = "#a3a39a";
  ctx.beginPath();
  ctx.arc(crank.x, crank.y, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#111311";
  ctx.beginPath();
  ctx.arc(crank.x, crank.y, 5, 0, Math.PI * 2);
  ctx.fill();
  line(260, 357, 282, 369, "#161817", 4);
  line(280, 369, 292, 369, "#161817", 4);
  ctx.strokeStyle = "rgba(157,160,151,.7)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(245, 357, 45, 19, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Small bike details
  line(333, 258, 347, 251, "#8c9088", 2);
  line(151, 340, 138, 292, "#0b0d0c", 4);
  line(138, 292, 143, 287, "#a0a29a", 2);

  // Foreground faint debris
  ctx.save();
  ctx.globalAlpha = 0.22;
  for (let i = 0; i < 25; i++) {
    const x = rnd() * 512, y = 450 + rnd() * 56;
    line(x, y, x + rnd() * 8, y - rnd() * 2, "#555752", 0.7);
  }
  ctx.restore();

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 255, 180, 256, 255, 370);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.22)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}