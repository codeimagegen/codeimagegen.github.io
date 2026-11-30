async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#090c12;";
  
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;

  function path(points, close = true) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    if (close) ctx.closePath();
  }

  function glow(x, y, r, color, alpha = 1) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color.replace("ALPHA", alpha));
    g.addColorStop(.35, color.replace("ALPHA", alpha * .34));
    g.addColorStop(1, color.replace("ALPHA", 0));
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#111b2c");
  bg.addColorStop(.5, "#172134");
  bg.addColorStop(1, "#080b11");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  glow(254, 190, 270, "rgba(72,116,157,ALPHA)", .22);
  glow(112, 375, 180, "rgba(11,36,62,ALPHA)", .42);

  // Fine atmospheric specks
  for (let i = 0; i < 85; i++) {
    const x = (i * 79.31) % 512;
    const y = (i * 47.77) % 420;
    const a = .015 + (i % 5) * .006;
    ctx.fillStyle = `rgba(190,220,245,${a})`;
    ctx.fillRect(x, y, 1, 1);
  }

  // Surface / shadow
  const floor = ctx.createLinearGradient(0, 405, 0, 512);
  floor.addColorStop(0, "rgba(3,5,8,0)");
  floor.addColorStop(1, "rgba(1,2,4,.86)");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 390, 512, 122);

  ctx.save();
  ctx.filter = "blur(17px)";
  const sh = ctx.createRadialGradient(270, 455, 10, 270, 455, 190);
  sh.addColorStop(0, "rgba(0,0,0,.72)");
  sh.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = sh;
  ctx.fillRect(80, 420, 390, 90);
  ctx.restore();

  // Trumpet rear glow
  glow(287, 158, 115, "rgba(92,203,255,ALPHA)", .12);

  // Trumpet tubing behind candle
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Outer glass bell tube, broad curved horn
  ctx.beginPath();
  ctx.moveTo(309, 141);
  ctx.bezierCurveTo(357, 112, 401, 92, 447, 73);
  ctx.lineTo(478, 151);
  ctx.bezierCurveTo(422, 169, 374, 193, 323, 218);
  ctx.closePath();
  const horn = ctx.createLinearGradient(310, 110, 466, 196);
  horn.addColorStop(0, "rgba(192,244,255,.18)");
  horn.addColorStop(.35, "rgba(85,191,228,.10)");
  horn.addColorStop(.68, "rgba(202,249,255,.20)");
  horn.addColorStop(1, "rgba(59,157,207,.09)");
  ctx.fillStyle = horn;
  ctx.fill();
  ctx.strokeStyle = "rgba(180,239,255,.47)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // bell rim
  ctx.beginPath();
  ctx.ellipse(456, 111, 25, 49, -.48, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(67,157,203,.10)";
  ctx.fill();
  ctx.strokeStyle = "rgba(210,250,255,.68)";
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(458, 113, 17, 37, -.48, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(110,210,239,.27)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // lead pipe and curved tuning tubing
  ctx.beginPath();
  ctx.moveTo(94, 190);
  ctx.bezierCurveTo(154, 184, 198, 169, 234, 158);
  ctx.lineTo(309, 141);
  ctx.strokeStyle = "rgba(177,235,250,.56)";
  ctx.lineWidth = 15;
  ctx.stroke();
  ctx.strokeStyle = "rgba(232,253,255,.31)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(121, 191);
  ctx.bezierCurveTo(145, 218, 181, 229, 219, 225);
  ctx.bezierCurveTo(258, 221, 278, 207, 302, 184);
  ctx.bezierCurveTo(319, 169, 342, 163, 364, 161);
  ctx.strokeStyle = "rgba(126,211,239,.37)";
  ctx.lineWidth = 13;
  ctx.stroke();
  ctx.strokeStyle = "rgba(224,255,255,.25)";
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // valve block
  for (let i = 0; i < 3; i++) {
    const x = 180 + i * 28;
    ctx.beginPath();
    ctx.roundRect(x, 145, 20, 69, 7);
    ctx.fillStyle = "rgba(101,197,229,.16)";
    ctx.fill();
    ctx.strokeStyle = "rgba(204,251,255,.48)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.roundRect(x + 3, 130, 14, 18, 5);
    ctx.fillStyle = "rgba(191,244,255,.20)";
    ctx.fill();
    ctx.strokeStyle = "rgba(221,255,255,.55)";
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + 10, 130);
    ctx.lineTo(x + 10, 118);
    ctx.strokeStyle = "rgba(207,250,255,.66)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(x + 10, 116, 8, 3.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(204,250,255,.34)";
    ctx.fill();
    ctx.strokeStyle = "rgba(239,255,255,.64)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // trumpet highlight traces
  ctx.beginPath();
  ctx.moveTo(105, 185);
  ctx.bezierCurveTo(174, 177, 214, 153, 306, 133);
  ctx.bezierCurveTo(358, 106, 409, 87, 446, 77);
  ctx.strokeStyle = "rgba(255,255,255,.35)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.restore();

  // Candle glow behind flame
  glow(269, 219, 115, "rgba(255,159,51,ALPHA)", .25);
  glow(269, 230, 58, "rgba(255,202,88,ALPHA)", .20);

  // Candle shadow
  ctx.save();
  ctx.filter = "blur(8px)";
  ctx.fillStyle = "rgba(0,0,0,.45)";
  ctx.beginPath();
  ctx.ellipse(270, 455, 54, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Candle body
  ctx.beginPath();
  ctx.moveTo(224, 252);
  ctx.bezierCurveTo(225, 246, 233, 242, 243, 242);
  ctx.lineTo(293, 242);
  ctx.bezierCurveTo(304, 242, 312, 247, 312, 254);
  ctx.lineTo(312, 432);
  ctx.bezierCurveTo(306, 445, 231, 446, 224, 432);
  ctx.closePath();

  const wax = ctx.createLinearGradient(220, 0, 316, 0);
  wax.addColorStop(0, "#a96635");
  wax.addColorStop(.16, "#e6a35c");
  wax.addColorStop(.42, "#ffd28a");
  wax.addColorStop(.70, "#d88a46");
  wax.addColorStop(1, "#71401f");
  ctx.fillStyle = wax;
  ctx.fill();

  // Warm side illumination
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const candleGlow = ctx.createRadialGradient(267, 281, 4, 267, 281, 108);
  candleGlow.addColorStop(0, "rgba(255,225,133,.36)");
  candleGlow.addColorStop(.55, "rgba(255,157,49,.09)");
  candleGlow.addColorStop(1, "rgba(255,123,25,0)");
  ctx.fillStyle = candleGlow;
  ctx.fillRect(200, 215, 140, 230);
  ctx.restore();

  // Candle top
  ctx.beginPath();
  ctx.ellipse(268, 251, 44, 12, 0, 0, Math.PI * 2);
  const topWax = ctx.createRadialGradient(258, 246, 3, 268, 252, 47);
  topWax.addColorStop(0, "#ffe2a0");
  topWax.addColorStop(.5, "#d99450");
  topWax.addColorStop(1, "#81431f");
  ctx.fillStyle = topWax;
  ctx.fill();

  // melted wax irregular edges
  ctx.fillStyle = "#f6c477";
  ctx.beginPath();
  ctx.moveTo(228, 253);
  ctx.bezierCurveTo(235, 260, 239, 258, 243, 265);
  ctx.bezierCurveTo(247, 272, 251, 266, 255, 258);
  ctx.bezierCurveTo(260, 264, 263, 268, 267, 259);
  ctx.bezierCurveTo(274, 266, 278, 270, 282, 259);
  ctx.bezierCurveTo(287, 253, 293, 257, 301, 253);
  ctx.closePath();
  ctx.fill();

  // wax drips
  ctx.fillStyle = "#e9a65e";
  ctx.beginPath();
  ctx.moveTo(289, 255);
  ctx.bezierCurveTo(294, 268, 290, 277, 294, 289);
  ctx.bezierCurveTo(297, 298, 304, 295, 304, 283);
  ctx.lineTo(305, 256);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(238, 258);
  ctx.bezierCurveTo(241, 271, 237, 278, 240, 287);
  ctx.bezierCurveTo(243, 293, 248, 291, 248, 280);
  ctx.lineTo(248, 258);
  ctx.closePath();
  ctx.fill();

  // candle vertical sheen
  const sheen = ctx.createLinearGradient(230, 0, 260, 0);
  sheen.addColorStop(0, "rgba(255,237,174,0)");
  sheen.addColorStop(.55, "rgba(255,239,181,.42)");
  sheen.addColorStop(1, "rgba(255,237,174,0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(232, 264, 28, 160);

  // Wick
  ctx.beginPath();
  ctx.moveTo(268, 249);
  ctx.bezierCurveTo(267, 240, 271, 235, 269, 228);
  ctx.strokeStyle = "#24170e";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.stroke();

  // Flame
  ctx.save();
  ctx.filter = "blur(8px)";
  glow(270, 211, 35, "rgba(255,167,35,ALPHA)", .68);
  ctx.restore();

  ctx.beginPath();
  ctx.moveTo(269, 232);
  ctx.bezierCurveTo(251, 218, 260, 198, 271, 181);
  ctx.bezierCurveTo(275, 197, 286, 202, 280, 218);
  ctx.bezierCurveTo(278, 226, 274, 231, 269, 232);
  ctx.closePath();
  const flame = ctx.createLinearGradient(266, 180, 277, 234);
  flame.addColorStop(0, "#fff9bd");
  flame.addColorStop(.28, "#ffd45b");
  flame.addColorStop(.72, "#ff7a20");
  flame.addColorStop(1, "#d83f13");
  ctx.fillStyle = flame;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(270, 225);
  ctx.bezierCurveTo(263, 216, 269, 207, 273, 200);
  ctx.bezierCurveTo(279, 211, 277, 220, 270, 225);
  ctx.fillStyle = "#fff9d2";
  ctx.fill();

  // subtle base rim
  ctx.beginPath();
  ctx.ellipse(268, 432, 44, 10, 0, 0, Math.PI);
  ctx.strokeStyle = "rgba(92,42,21,.62)";
  ctx.lineWidth = 2;
  ctx.stroke();
}