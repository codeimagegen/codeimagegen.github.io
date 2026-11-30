async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#161311;";
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const W = 512, H = 512;

  function path(d, fill, stroke, width = 1, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    d(ctx);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
    ctx.restore();
  }

  function glow(x, y, r, color, a = 1) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color.replace("ALPHA", a));
    g.addColorStop(1, color.replace("ALPHA", 0));
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Dark, warm studio background
  const bg = ctx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, "#0d0d0e");
  bg.addColorStop(0.48, "#211b18");
  bg.addColorStop(1, "#08090a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const light = ctx.createRadialGradient(255, 260, 25, 255, 260, 350);
  light.addColorStop(0, "rgba(167,116,70,.18)");
  light.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, W, H);

  // Soft tabletop shadow
  ctx.save();
  ctx.filter = "blur(18px)";
  ctx.fillStyle = "rgba(0,0,0,.72)";
  ctx.beginPath();
  ctx.ellipse(255, 454, 190, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Trumpet behind the candle: long glass tube
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // faint body shadow
  ctx.filter = "blur(10px)";
  ctx.strokeStyle = "rgba(0,0,0,.72)";
  ctx.lineWidth = 28;
  ctx.beginPath();
  ctx.moveTo(101, 312);
  ctx.lineTo(343, 219);
  ctx.stroke();
  ctx.filter = "none";

  // transparent main tube
  const tube = ctx.createLinearGradient(100, 300, 350, 215);
  tube.addColorStop(0, "rgba(205,232,231,.18)");
  tube.addColorStop(.36, "rgba(246,255,250,.34)");
  tube.addColorStop(.5, "rgba(90,158,158,.11)");
  tube.addColorStop(.78, "rgba(226,250,246,.29)");
  tube.addColorStop(1, "rgba(255,255,255,.15)");
  ctx.strokeStyle = tube;
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.moveTo(91, 315);
  ctx.lineTo(344, 219);
  ctx.stroke();

  // inner tube
  ctx.strokeStyle = "rgba(118,194,194,.25)";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(92, 313);
  ctx.lineTo(349, 217);
  ctx.stroke();

  // upper specular streak
  ctx.strokeStyle = "rgba(255,255,255,.58)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(99, 305);
  ctx.lineTo(342, 212);
  ctx.stroke();

  // lower cool rim
  ctx.strokeStyle = "rgba(92,177,180,.35)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(93, 324);
  ctx.lineTo(347, 230);
  ctx.stroke();

  // trumpet mouthpiece at left
  const mouth = ctx.createLinearGradient(69, 316, 113, 300);
  mouth.addColorStop(0, "rgba(228,255,249,.12)");
  mouth.addColorStop(.42, "rgba(255,255,255,.46)");
  mouth.addColorStop(1, "rgba(88,165,164,.17)");
  ctx.fillStyle = mouth;
  ctx.beginPath();
  ctx.moveTo(61, 311);
  ctx.lineTo(94, 299);
  ctx.lineTo(105, 308);
  ctx.lineTo(72, 322);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(224,255,249,.42)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // curved tuning loop
  ctx.strokeStyle = "rgba(194,239,236,.25)";
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(218, 267);
  ctx.bezierCurveTo(189, 306, 192, 347, 231, 348);
  ctx.bezierCurveTo(255, 349, 266, 328, 255, 308);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.35)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(218, 261);
  ctx.bezierCurveTo(189, 302, 193, 341, 230, 342);
  ctx.bezierCurveTo(250, 344, 260, 326, 251, 309);
  ctx.stroke();

  // glass valve cylinders
  [238, 263, 288].forEach((x, i) => {
    const y = 260 - (x - 238) * .37;
    const vg = ctx.createLinearGradient(x - 8, y, x + 9, y);
    vg.addColorStop(0, "rgba(100,178,177,.12)");
    vg.addColorStop(.35, "rgba(255,255,255,.4)");
    vg.addColorStop(.65, "rgba(129,219,215,.16)");
    vg.addColorStop(1, "rgba(255,255,255,.28)");
    ctx.fillStyle = vg;
    ctx.fillRect(x - 8, y - 26, 16, 51);
    ctx.strokeStyle = "rgba(225,255,250,.5)";
    ctx.lineWidth = 1;
    ctx.strokeRect(x - 8, y - 26, 16, 51);
    ctx.beginPath();
    ctx.ellipse(x, y - 26, 8, 3, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(x, y + 25, 8, 3, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.46)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 2, y - 34);
    ctx.lineTo(x - 2, y - 42);
    ctx.stroke();
  });

  // Bell flare, pointing upper-right
  const bell = ctx.createLinearGradient(338, 222, 438, 175);
  bell.addColorStop(0, "rgba(114,201,199,.15)");
  bell.addColorStop(.35, "rgba(237,255,251,.3)");
  bell.addColorStop(.63, "rgba(142,222,220,.16)");
  bell.addColorStop(1, "rgba(255,255,255,.4)");
  ctx.fillStyle = bell;
  ctx.beginPath();
  ctx.moveTo(331, 203);
  ctx.lineTo(421, 163);
  ctx.bezierCurveTo(439, 155, 451, 168, 440, 181);
  ctx.lineTo(351, 229);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(226,255,251,.62)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(331, 203);
  ctx.lineTo(421, 163);
  ctx.bezierCurveTo(439, 155, 451, 168, 440, 181);
  ctx.lineTo(351, 229);
  ctx.stroke();

  // Bell opening ellipse
  const rim = ctx.createRadialGradient(434, 172, 2, 434, 172, 25);
  rim.addColorStop(0, "rgba(4,17,20,.62)");
  rim.addColorStop(.5, "rgba(93,170,170,.23)");
  rim.addColorStop(.78, "rgba(245,255,250,.5)");
  rim.addColorStop(1, "rgba(116,201,201,.12)");
  ctx.fillStyle = rim;
  ctx.beginPath();
  ctx.ellipse(432, 172, 18, 10, -.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(239,255,252,.72)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // tiny highlights in glass
  ctx.strokeStyle = "rgba(255,255,255,.65)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(371, 194);
  ctx.lineTo(401, 181);
  ctx.moveTo(155, 286);
  ctx.lineTo(183, 275);
  ctx.stroke();
  ctx.restore();

  // candle glow behind flame
  glow(181, 173, 112, "rgba(255,150,42,ALPHA)", .16);
  glow(181, 185, 50, "rgba(255,206,103,ALPHA)", .18);

  // candle shadow
  ctx.save();
  ctx.filter = "blur(9px)";
  ctx.fillStyle = "rgba(0,0,0,.65)";
  ctx.beginPath();
  ctx.ellipse(176, 451, 66, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Candle body
  const wax = ctx.createLinearGradient(129, 250, 225, 250);
  wax.addColorStop(0, "#aa7546");
  wax.addColorStop(.11, "#d49b5b");
  wax.addColorStop(.3, "#ffe0a0");
  wax.addColorStop(.53, "#fff0c3");
  wax.addColorStop(.78, "#e2ae69");
  wax.addColorStop(1, "#956039");
  ctx.fillStyle = wax;
  ctx.beginPath();
  ctx.moveTo(129, 264);
  ctx.lineTo(225, 264);
  ctx.lineTo(221, 442);
  ctx.bezierCurveTo(205, 455, 151, 455, 134, 442);
  ctx.closePath();
  ctx.fill();

  // candle vertical wax shading
  const side = ctx.createLinearGradient(130, 0, 225, 0);
  side.addColorStop(0, "rgba(71,35,19,.4)");
  side.addColorStop(.18, "rgba(255,207,124,.14)");
  side.addColorStop(.72, "rgba(255,255,220,.12)");
  side.addColorStop(1, "rgba(73,35,17,.45)");
  ctx.fillStyle = side;
  ctx.beginPath();
  ctx.moveTo(129, 270);
  ctx.lineTo(225, 270);
  ctx.lineTo(221, 442);
  ctx.bezierCurveTo(202, 450, 152, 450, 134, 441);
  ctx.closePath();
  ctx.fill();

  // melted wax drips
  ctx.fillStyle = "rgba(255,222,157,.72)";
  ctx.beginPath();
  ctx.moveTo(145, 267);
  ctx.bezierCurveTo(147, 288, 145, 304, 153, 311);
  ctx.bezierCurveTo(160, 304, 157, 284, 160, 267);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(199, 267);
  ctx.bezierCurveTo(197, 283, 201, 293, 207, 296);
  ctx.bezierCurveTo(213, 290, 208, 278, 211, 266);
  ctx.closePath();
  ctx.fill();

  // top wax ellipse
  const top = ctx.createRadialGradient(179, 261, 5, 179, 261, 52);
  top.addColorStop(0, "#fff4c9");
  top.addColorStop(.58, "#edc17c");
  top.addColorStop(1, "#a96b3b");
  ctx.fillStyle = top;
  ctx.beginPath();
  ctx.ellipse(177, 263, 48, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,239,187,.55)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // wick
  ctx.strokeStyle = "#392317";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(178, 259);
  ctx.bezierCurveTo(176, 247, 181, 238, 178, 229);
  ctx.stroke();

  // flame glow
  glow(180, 202, 53, "rgba(255,167,46,ALPHA)", .33);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const flame = ctx.createRadialGradient(180, 205, 2, 180, 202, 34);
  flame.addColorStop(0, "#fffbd0");
  flame.addColorStop(.18, "#fff1a0");
  flame.addColorStop(.48, "#ffb52f");
  flame.addColorStop(1, "rgba(255,90,10,0)");
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.moveTo(180, 242);
  ctx.bezierCurveTo(158, 228, 166, 208, 180, 184);
  ctx.bezierCurveTo(191, 205, 202, 218, 180, 242);
  ctx.fill();

  ctx.fillStyle = "#fff8c8";
  ctx.beginPath();
  ctx.moveTo(180, 234);
  ctx.bezierCurveTo(171, 221, 176, 209, 181, 201);
  ctx.bezierCurveTo(188, 215, 190, 225, 180, 234);
  ctx.fill();
  ctx.restore();

  // foreground glints and subtle grain
  ctx.save();
  ctx.globalAlpha = .055;
  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * 512, y = Math.random() * 512;
    ctx.fillStyle = Math.random() > .5 ? "#fff" : "#000";
    ctx.fillRect(x, y, .7, .7);
  }
  ctx.restore();
}