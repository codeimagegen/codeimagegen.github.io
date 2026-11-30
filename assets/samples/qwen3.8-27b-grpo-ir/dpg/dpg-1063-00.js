async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#f7f8f8;";
  
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function poly(points, fill, stroke, lw = 1) {
    ctx.beginPath();
    points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }

  function roundedRect(x, y, w, h, r, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }

  function line(x1, y1, x2, y2, color, width = 1) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  // Warm white wall
  const wall = ctx.createLinearGradient(0, 0, 0, 350);
  wall.addColorStop(0, "#ffffff");
  wall.addColorStop(.55, "#fafafa");
  wall.addColorStop(1, "#eceeed");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, 351);

  // Soft window light
  const light = ctx.createRadialGradient(92, 84, 5, 92, 84, 260);
  light.addColorStop(0, "rgba(255,255,255,.92)");
  light.addColorStop(.45, "rgba(255,255,255,.25)");
  light.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 330, 330);

  // Window frame, recessed and mostly open to daylight
  ctx.fillStyle = "#d9dcda";
  ctx.fillRect(25, 27, 151, 177);
  ctx.fillStyle = "#fdfefe";
  ctx.fillRect(31, 33, 139, 165);
  const sky = ctx.createLinearGradient(31, 33, 31, 198);
  sky.addColorStop(0, "#eef5f4");
  sky.addColorStop(1, "#d8e2df");
  ctx.fillStyle = sky;
  ctx.fillRect(36, 38, 129, 155);
  ctx.fillStyle = "rgba(255,255,255,.5)";
  ctx.fillRect(39, 41, 123, 45);
  line(99.5, 37, 99.5, 195, "rgba(181,190,188,.5)", 1);
  line(35, 113, 166, 113, "rgba(181,190,188,.45)", 1);
  ctx.strokeStyle = "#c8ccca";
  ctx.lineWidth = 2;
  ctx.strokeRect(25, 27, 151, 177);

  // Subtle wall panel lines
  line(0, 230, 512, 230, "rgba(203,207,205,.35)", 1);
  line(405, 0, 405, 295, "rgba(210,213,211,.17)", 1);

  // Minimal framed wall art
  ctx.fillStyle = "rgba(190,194,191,.48)";
  ctx.fillRect(222, 65, 72, 94);
  ctx.fillStyle = "#fff";
  ctx.fillRect(225, 68, 66, 88);
  ctx.fillStyle = "#e2e5e2";
  ctx.fillRect(232, 78, 52, 67);
  line(240, 127, 250, 113, "#aeb8b5", 2);
  line(250, 113, 257, 120, "#aeb8b5", 2);
  line(257, 120, 274, 95, "#aeb8b5", 2);
  ctx.beginPath();
  ctx.arc(247, 91, 7, 0, Math.PI * 2);
  ctx.strokeStyle = "#b6bfbc";
  ctx.stroke();

  // Floor plane
  const floor = ctx.createLinearGradient(0, 290, 0, 512);
  floor.addColorStop(0, "#e4e6e5");
  floor.addColorStop(1, "#bfc3c2");
  poly([[0, 290], [512, 290], [512, 512], [0, 512]], floor);

  // Floor tile perspective grid
  ctx.save();
  ctx.globalAlpha = .32;
  for (let y = 310; y < 540; y += 43) {
    const t = (y - 290) / 222;
    const yy = 290 + t * t * 222;
    line(0, yy, 512, yy, "#9da2a1", 1);
  }
  for (let x = -350; x < 850; x += 88) {
    const vanish = 256;
    line(vanish + (x - vanish) * .06, 290, x, 512, "#a1a5a4", 1);
  }
  ctx.restore();

  // Cast shadows
  ctx.save();
  ctx.filter = "blur(13px)";
  ctx.fillStyle = "rgba(48,57,57,.20)";
  ctx.beginPath();
  ctx.ellipse(281, 447, 185, 27, -.02, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(404, 340, 77, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Tub rear body silhouette
  const tubBody = ctx.createLinearGradient(0, 286, 0, 450);
  tubBody.addColorStop(0, "#ffffff");
  tubBody.addColorStop(.35, "#fbfcfc");
  tubBody.addColorStop(.75, "#dfe3e2");
  tubBody.addColorStop(1, "#c5cac8");
  ctx.beginPath();
  ctx.moveTo(125, 302);
  ctx.bezierCurveTo(133, 282, 157, 274, 190, 274);
  ctx.lineTo(399, 274);
  ctx.bezierCurveTo(430, 275, 446, 288, 450, 310);
  ctx.lineTo(437, 417);
  ctx.bezierCurveTo(433, 442, 414, 454, 384, 458);
  ctx.lineTo(169, 458);
  ctx.bezierCurveTo(137, 456, 120, 443, 116, 420);
  ctx.closePath();
  ctx.fillStyle = tubBody;
  ctx.fill();

  // Tub front lower highlight
  ctx.beginPath();
  ctx.moveTo(123, 395);
  ctx.bezierCurveTo(136, 438, 164, 447, 210, 449);
  ctx.lineTo(388, 449);
  ctx.bezierCurveTo(421, 446, 434, 430, 439, 405);
  ctx.lineTo(437, 423);
  ctx.bezierCurveTo(431, 448, 411, 458, 382, 461);
  ctx.lineTo(168, 461);
  ctx.bezierCurveTo(138, 458, 119, 442, 116, 419);
  ctx.closePath();
  ctx.fillStyle = "rgba(183,189,188,.52)";
  ctx.fill();

  // Tub rim
  const rim = ctx.createLinearGradient(0, 271, 0, 326);
  rim.addColorStop(0, "#ffffff");
  rim.addColorStop(.38, "#f7f8f8");
  rim.addColorStop(.72, "#dfe2e1");
  rim.addColorStop(1, "#c7ccca");
  ctx.beginPath();
  ctx.ellipse(282, 303, 166, 38, 0, 0, Math.PI * 2);
  ctx.fillStyle = rim;
  ctx.fill();

  // Inner basin
  const basin = ctx.createRadialGradient(282, 303, 18, 282, 303, 146);
  basin.addColorStop(0, "#ffffff");
  basin.addColorStop(.72, "#e6e9e8");
  basin.addColorStop(1, "#c4cac8");
  ctx.beginPath();
  ctx.ellipse(282, 302, 145, 27, 0, 0, Math.PI * 2);
  ctx.fillStyle = basin;
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.9)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Drain
  ctx.beginPath();
  ctx.ellipse(283, 306, 9, 3.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#9ca4a2";
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(282, 305, 5, 1.6, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#6f7775";
  ctx.fill();

  // Faucet neck behind rim
  ctx.save();
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(0,0,0,.18)";
  ctx.shadowBlur = 3;
  ctx.strokeStyle = "#a9aeac";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(356, 295);
  ctx.lineTo(356, 258);
  ctx.bezierCurveTo(356, 246, 363, 241, 373, 241);
  ctx.lineTo(385, 241);
  ctx.stroke();
  ctx.strokeStyle = "#e9eeee";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(354, 294);
  ctx.lineTo(354, 258);
  ctx.bezierCurveTo(354, 249, 361, 245, 373, 245);
  ctx.lineTo(384, 245);
  ctx.stroke();
  ctx.restore();

  // Faucet spout and handles
  ctx.strokeStyle = "#b1b6b4";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(385, 244);
  ctx.lineTo(397, 244);
  ctx.lineTo(400, 251);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(382, 258, 8, 4, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#c3c8c6";
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(335, 258, 8, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Right sink pedestal shadow
  ctx.save();
  ctx.filter = "blur(7px)";
  ctx.fillStyle = "rgba(50,57,57,.2)";
  ctx.beginPath();
  ctx.ellipse(414, 421, 57, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Sink cabinet/pedestal
  const pedestal = ctx.createLinearGradient(0, 304, 0, 438);
  pedestal.addColorStop(0, "#ffffff");
  pedestal.addColorStop(.55, "#f3f5f4");
  pedestal.addColorStop(1, "#cdd2d1");
  roundedRect(379, 318, 70, 103, 3, pedestal, "#c2c7c5", 1);
  ctx.fillStyle = "rgba(255,255,255,.55)";
  ctx.fillRect(384, 325, 7, 88);

  // Sink bowl
  ctx.beginPath();
  ctx.moveTo(374, 295);
  ctx.bezierCurveTo(381, 286, 443, 286, 450, 295);
  ctx.lineTo(446, 329);
  ctx.bezierCurveTo(443, 347, 427, 354, 412, 354);
  ctx.bezierCurveTo(394, 354, 380, 346, 378, 330);
  ctx.closePath();
  ctx.fillStyle = "#f8f9f9";
  ctx.fill();
  ctx.strokeStyle = "#c3c8c6";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(412, 297, 37, 11, 0, 0, Math.PI * 2);
  const bowl = ctx.createLinearGradient(0, 287, 0, 310);
  bowl.addColorStop(0, "#ffffff");
  bowl.addColorStop(1, "#cfd4d3");
  ctx.fillStyle = bowl;
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(412, 296, 31, 7, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,.9)";
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(412, 300, 5, 1.8, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#8f9795";
  ctx.fill();

  // Sink faucet
  ctx.strokeStyle = "#a8afad";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(412, 288);
  ctx.lineTo(412, 267);
  ctx.bezierCurveTo(412, 257, 420, 255, 427, 260);
  ctx.lineTo(427, 265);
  ctx.stroke();
  ctx.strokeStyle = "#eff3f2";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(410, 287);
  ctx.lineTo(410, 267);
  ctx.bezierCurveTo(410, 259, 417, 258, 424, 262);
  ctx.stroke();

  // Small towel on tub edge
  ctx.save();
  ctx.translate(155, 318);
  ctx.rotate(-.08);
  roundedRect(0, 0, 38, 48, 2, "#f9faf9", "#d1d5d3", 1);
  line(8, 12, 30, 12, "rgba(190,195,192,.55)", 1);
  line(7, 24, 31, 24, "rgba(190,195,192,.42)", 1);
  ctx.restore();

  // Foreground glints
  ctx.fillStyle = "rgba(255,255,255,.45)";
  ctx.beginPath();
  ctx.ellipse(230, 419, 85, 7, -.04, 0, Math.PI * 2);
  ctx.fill();

  // Fine vignette
  const vignette = ctx.createRadialGradient(256, 240, 180, 256, 256, 390);
  vignette.addColorStop(.65, "rgba(255,255,255,0)");
  vignette.addColorStop(1, "rgba(75,82,81,.11)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}