async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.overflow = "hidden";
  stage.style.background = "#071018";

  const canvas = document.createElement("canvas");
  const W = 1024, H = 1024;
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const w = 512, h = 512;
  let seed = 82731;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  function path(points) {
    ctx.beginPath();
    points.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
    ctx.closePath();
  }

  function ellipse(x, y, rx, ry, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw;
      ctx.stroke();
    }
  }

  // Deep atmospheric background
  const bg = ctx.createRadialGradient(256, 230, 20, 256, 256, 390);
  bg.addColorStop(0, "#1d3a45");
  bg.addColorStop(0.45, "#0d202b");
  bg.addColorStop(1, "#040a10");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Soft medical-blue glow
  const glow = ctx.createRadialGradient(256, 245, 10, 256, 245, 230);
  glow.addColorStop(0, "rgba(91,188,202,.22)");
  glow.addColorStop(0.55, "rgba(31,104,126,.08)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Rib cage silhouette
  ctx.save();
  ctx.translate(256, 255);
  ctx.strokeStyle = "rgba(126,181,190,.16)";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    const y = -95 + i * 38;
    ctx.beginPath();
    ctx.moveTo(-25, y - 18);
    ctx.bezierCurveTo(-105, y - 35, -155, y + 5, -165, y + 42);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(25, y - 18);
    ctx.bezierCurveTo(105, y - 35, 155, y + 5, 165, y + 42);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(150,205,210,.22)";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(0, -125);
  ctx.lineTo(0, 145);
  ctx.stroke();
  ctx.restore();

  // Lungs shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.8)";
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 14;

  // Left lung (viewer's left)
  ctx.beginPath();
  ctx.moveTo(237, 112);
  ctx.bezierCurveTo(205, 91, 157, 105, 128, 143);
  ctx.bezierCurveTo(96, 184, 82, 258, 91, 326);
  ctx.bezierCurveTo(98, 382, 122, 421, 164, 430);
  ctx.bezierCurveTo(202, 438, 229, 408, 240, 365);
  ctx.bezierCurveTo(250, 323, 248, 267, 247, 211);
  ctx.bezierCurveTo(246, 166, 247, 132, 237, 112);
  ctx.closePath();
  const leftLung = ctx.createLinearGradient(95, 130, 245, 410);
  leftLung.addColorStop(0, "#e88a82");
  leftLung.addColorStop(0.3, "#c95d5d");
  leftLung.addColorStop(0.7, "#a94048");
  leftLung.addColorStop(1, "#702c38");
  ctx.fillStyle = leftLung;
  ctx.fill();

  // Right lung (viewer's right)
  ctx.beginPath();
  ctx.moveTo(275, 112);
  ctx.bezierCurveTo(307, 91, 355, 105, 384, 143);
  ctx.bezierCurveTo(416, 184, 430, 258, 421, 326);
  ctx.bezierCurveTo(414, 382, 390, 421, 348, 430);
  ctx.bezierCurveTo(310, 438, 283, 408, 272, 365);
  ctx.bezierCurveTo(262, 323, 264, 267, 265, 211);
  ctx.bezierCurveTo(266, 166, 265, 132, 275, 112);
  ctx.closePath();
  const rightLung = ctx.createLinearGradient(415, 130, 267, 410);
  rightLung.addColorStop(0, "#ed9187");
  rightLung.addColorStop(0.3, "#cf625d");
  rightLung.addColorStop(0.7, "#aa4148");
  rightLung.addColorStop(1, "#702c38");
  ctx.fillStyle = rightLung;
  ctx.fill();
  ctx.restore();

  // Lung edge highlights
  ctx.save();
  ctx.strokeStyle = "rgba(255,181,164,.45)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(237, 113);
  ctx.bezierCurveTo(205, 94, 157, 108, 128, 145);
  ctx.bezierCurveTo(96, 188, 84, 260, 93, 325);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(275, 113);
  ctx.bezierCurveTo(307, 94, 355, 108, 384, 145);
  ctx.bezierCurveTo(416, 188, 428, 260, 419, 325);
  ctx.stroke();
  ctx.restore();

  // Lung lobes
  ctx.save();
  ctx.strokeStyle = "rgba(91,25,35,.55)";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(105, 247);
  ctx.bezierCurveTo(145, 235, 190, 238, 244, 258);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(101, 315);
  ctx.bezierCurveTo(145, 298, 194, 305, 241, 326);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(407, 247);
  ctx.bezierCurveTo(367, 235, 322, 238, 268, 258);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(411, 315);
  ctx.bezierCurveTo(367, 298, 318, 305, 271, 326);
  ctx.stroke();
  ctx.restore();

  // Fine pulmonary texture
  ctx.save();
  ctx.globalAlpha = 0.18;
  for (let i = 0; i < 900; i++) {
    const side = rand() < 0.5 ? -1 : 1;
    const x = 256 + side * (35 + rand() * 145);
    const y = 125 + rand() * 290;
    const normalized = Math.abs(x - 256) / 150;
    if (normalized < 1 && y > 110 + normalized * 20) {
      ctx.fillStyle = rand() < 0.5 ? "#ffb0a0" : "#5e1e2c";
      ctx.beginPath();
      ctx.arc(x, y, 0.4 + rand() * 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // Trachea shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.65)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 5;
  ctx.beginPath();
  ctx.moveTo(244, 38);
  ctx.lineTo(268, 38);
  ctx.lineTo(270, 145);
  ctx.bezierCurveTo(269, 158, 263, 166, 256, 171);
  ctx.bezierCurveTo(249, 166, 243, 158, 242, 145);
  ctx.closePath();
  const trachea = ctx.createLinearGradient(242, 0, 270, 0);
  trachea.addColorStop(0, "#8e4d43");
  trachea.addColorStop(0.35, "#d49176");
  trachea.addColorStop(0.65, "#b96b5b");
  trachea.addColorStop(1, "#71382f");
  ctx.fillStyle = trachea;
  ctx.fill();
  ctx.restore();

  // Trachea rings
  ctx.save();
  ctx.strokeStyle = "rgba(82,38,35,.75)";
  ctx.lineWidth = 3;
  for (let y = 48; y < 143; y += 13) {
    ctx.beginPath();
    ctx.moveTo(244, y);
    ctx.quadraticCurveTo(256, y + 4, 269, y);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,190,157,.25)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(246, y - 2);
    ctx.quadraticCurveTo(256, y + 1, 267, y - 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(82,38,35,.75)";
    ctx.lineWidth = 3;
  }
  ctx.restore();

  // Bronchi
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.shadowColor = "rgba(0,0,0,.45)";
  ctx.shadowBlur = 5;

  function bronchus(points, width) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length - 1; i++) {
      const mx = (points[i][0] + points[i + 1][0]) / 2;
      const my = (points[i][1] + points[i + 1][1]) / 2;
      ctx.quadraticCurveTo(points[i][0], points[i][1], mx, my);
    }
    const last = points[points.length - 1];
    ctx.lineTo(last[0], last[1]);
    ctx.strokeStyle = "#71352f";
    ctx.lineWidth = width + 4;
    ctx.stroke();
    ctx.strokeStyle = "#c47a62";
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,190,151,.45)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  bronchus([[256,151],[244,174],[218,190],[190,211],[166,244]], 13);
  bronchus([[256,151],[268,174],[294,190],[322,211],[346,244]], 13);
  bronchus([[218,190],[207,220],[198,258],[181,285]], 8);
  bronchus([[294,190],[305,220],[314,258],[331,285]], 8);
  bronchus([[190,211],[164,218],[139,232]], 6);
  bronchus([[322,211],[348,218],[373,232]], 6);
  bronchus([[166,244],[145,270],[132,302]], 5);
  bronchus([[346,244],[367,270],[380,302]], 5);
  ctx.restore();

  // Heart silhouette between lungs
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.7)";
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 7;
  ctx.beginPath();
  ctx.moveTo(256, 205);
  ctx.bezierCurveTo(238, 185, 207, 194, 204, 220);
  ctx.bezierCurveTo(201, 248, 226, 278, 256, 307);
  ctx.bezierCurveTo(286, 278, 311, 248, 308, 220);
  ctx.bezierCurveTo(305, 194, 274, 185, 256, 205);
  ctx.closePath();
  const heart = ctx.createLinearGradient(210, 200, 300, 300);
  heart.addColorStop(0, "#d95b5e");
  heart.addColorStop(0.5, "#a52f3c");
  heart.addColorStop(1, "#641d2d");
  ctx.fillStyle = heart;
  ctx.fill();
  ctx.restore();

  // Heart highlight and vessels
  ctx.save();
  ctx.strokeStyle = "rgba(255,157,143,.5)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(256, 207);
  ctx.bezierCurveTo(244, 225, 244, 247, 256, 270);
  ctx.stroke();
  ctx.strokeStyle = "#7e3035";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(247, 207);
  ctx.bezierCurveTo(240, 188, 247, 177, 256, 170);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(264, 207);
  ctx.bezierCurveTo(273, 188, 267, 177, 258, 170);
  ctx.stroke();
  ctx.restore();

  // Foreground vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 256, 370);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.55)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w, h);

  // Subtle label
  ctx.save();
  ctx.textAlign = "center";
  ctx.font = "600 13px Arial, sans-serif";
  ctx.letterSpacing = "3px";
  ctx.fillStyle = "rgba(220,245,244,.72)";
  ctx.fillText("HUMAN LUNGS", 256, 478);
  ctx.font = "11px Arial, sans-serif";
  ctx.fillStyle = "rgba(170,210,211,.48)";
  ctx.fillText("THE ORGAN OF GAS EXCHANGE", 256, 496);
  ctx.restore();
}