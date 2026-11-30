async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  function path(points, close = true) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    if (close) ctx.closePath();
  }

  function ellipse(x, y, rx, ry, rot = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  }

  function shadow(x, y, rx, ry, alpha = 0.18, rot = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.filter = "blur(12px)";
    ellipse(0, 0, rx, ry);
    ctx.fillStyle = `rgba(55,38,25,${alpha})`;
    ctx.fill();
    ctx.restore();
  }

  function gradient(x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }

  // Wall and ceiling
  ctx.fillStyle = gradient(0, 0, 0, 285, [
    [0, "#e9e0d3"], [0.56, "#d9cbb8"], [1, "#c6b39d"]
  ]);
  ctx.fillRect(0, 0, W, 278);

  // Ceiling light diffusion
  const glow = ctx.createRadialGradient(264, 42, 12, 264, 42, 230);
  glow.addColorStop(0, "rgba(255,250,235,.78)");
  glow.addColorStop(0.5, "rgba(255,247,224,.18)");
  glow.addColorStop(1, "rgba(255,247,224,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 300);

  // ceiling line
  ctx.strokeStyle = "rgba(132,108,83,.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 274);
  ctx.lineTo(512, 274);
  ctx.stroke();

  // Floor
  ctx.fillStyle = gradient(0, 270, 0, 512, [
    [0, "#b98b5d"], [0.35, "#aa784d"], [1, "#70492f"]
  ]);
  ctx.fillRect(0, 274, W, 238);

  // Floorboards
  ctx.save();
  ctx.globalAlpha = 0.34;
  ctx.strokeStyle = "#56361f";
  ctx.lineWidth = 1.2;
  for (let y = 294; y < 512; y += 39) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y + 8);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.28;
  for (let i = -100; i < 700; i += 112) {
    ctx.beginPath();
    ctx.moveTo(i, 274);
    ctx.lineTo(i + 80, 512);
    ctx.stroke();
  }
  ctx.restore();

  // Warm ambient floor reflection
  const floorGlow = ctx.createRadialGradient(270, 312, 15, 270, 312, 310);
  floorGlow.addColorStop(0, "rgba(235,185,115,.32)");
  floorGlow.addColorStop(1, "rgba(235,185,115,0)");
  ctx.fillStyle = floorGlow;
  ctx.fillRect(0, 274, 512, 238);

  // Ground shadows
  shadow(272, 431, 163, 27, .25, -.03);
  shadow(160, 423, 90, 17, .16, -.1);
  shadow(399, 442, 92, 19, .22, .04);

  // Rear arms, behind torso
  // left arm
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#8d583d";
  ctx.lineWidth = 28;
  ctx.beginPath();
  ctx.moveTo(258, 250);
  ctx.bezierCurveTo(234, 272, 224, 286, 209, 300);
  ctx.bezierCurveTo(193, 316, 178, 324, 157, 331);
  ctx.stroke();

  ctx.strokeStyle = gradient(238, 260, 163, 330, [
    [0, "#c28b6a"], [0.5, "#a96d50"], [1, "#754630"]
  ]);
  ctx.lineWidth = 23;
  ctx.beginPath();
  ctx.moveTo(258, 250);
  ctx.bezierCurveTo(234, 272, 224, 286, 209, 300);
  ctx.bezierCurveTo(193, 316, 178, 324, 157, 331);
  ctx.stroke();

  // left palm and fingers touching floor
  ctx.strokeStyle = "#b77a5c";
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(160, 326);
  ctx.lineTo(141, 344);
  ctx.stroke();

  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(143, 339);
  ctx.lineTo(127, 349);
  ctx.moveTo(143, 338);
  ctx.lineTo(124, 342);
  ctx.moveTo(143, 338);
  ctx.lineTo(119, 334);
  ctx.moveTo(145, 339);
  ctx.lineTo(128, 357);
  ctx.moveTo(147, 337);
  ctx.lineTo(135, 363);
  ctx.stroke();
  ctx.restore();

  // right arm
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#754732";
  ctx.lineWidth = 30;
  ctx.beginPath();
  ctx.moveTo(334, 247);
  ctx.bezierCurveTo(348, 270, 361, 286, 375, 300);
  ctx.bezierCurveTo(393, 317, 410, 329, 435, 338);
  ctx.stroke();

  ctx.strokeStyle = gradient(345, 255, 436, 340, [
    [0, "#c18a69"], [.5, "#a66b4e"], [1, "#744631"]
  ]);
  ctx.lineWidth = 24;
  ctx.beginPath();
  ctx.moveTo(334, 247);
  ctx.bezierCurveTo(348, 270, 361, 286, 375, 300);
  ctx.bezierCurveTo(393, 317, 410, 329, 435, 338);
  ctx.stroke();

  // right palm and splayed fingers
  ctx.strokeStyle = "#b87b5b";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(435, 337);
  ctx.lineTo(454, 354);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(451, 351);
  ctx.lineTo(472, 351);
  ctx.moveTo(451, 351);
  ctx.lineTo(475, 360);
  ctx.moveTo(451, 351);
  ctx.lineTo(466, 371);
  ctx.moveTo(451, 351);
  ctx.lineTo(448, 375);
  ctx.moveTo(449, 351);
  ctx.lineTo(432, 367);
  ctx.stroke();
  ctx.restore();

  // Left leg, folded at acute angle: thigh from hip to knee, shin back toward hip
  ctx.save();
  ctx.lineCap = "round";
  ctx.strokeStyle = "#70452e";
  ctx.lineWidth = 49;
  ctx.beginPath();
  ctx.moveTo(264, 287);
  ctx.bezierCurveTo(238, 295, 213, 304, 188, 323);
  ctx.bezierCurveTo(174, 334, 176, 351, 190, 359);
  ctx.stroke();
  ctx.strokeStyle = gradient(258, 285, 184, 358, [
    [0, "#b8805e"], [.45, "#c88e68"], [1, "#82513a"]
  ]);
  ctx.lineWidth = 43;
  ctx.beginPath();
  ctx.moveTo(264, 287);
  ctx.bezierCurveTo(238, 295, 213, 304, 188, 323);
  ctx.bezierCurveTo(174, 334, 176, 351, 190, 359);
  ctx.stroke();

  // left lower folded shin
  ctx.strokeStyle = "#754730";
  ctx.lineWidth = 40;
  ctx.beginPath();
  ctx.moveTo(188, 353);
  ctx.bezierCurveTo(202, 365, 220, 370, 242, 367);
  ctx.stroke();
  ctx.strokeStyle = "#b47756";
  ctx.lineWidth = 34;
  ctx.beginPath();
  ctx.moveTo(188, 350);
  ctx.bezierCurveTo(203, 360, 220, 364, 242, 361);
  ctx.stroke();
  ctx.restore();

  // Left foot
  ctx.save();
  ctx.translate(244, 361);
  ctx.rotate(-.18);
  ctx.fillStyle = gradient(0, -12, 0, 15, [[0, "#bd8361"], [1, "#754631"]]);
  ellipse(0, 0, 28, 13);
  ctx.fill();
  ctx.fillStyle = "#d1a07b";
  ctx.globalAlpha = .5;
  ctx.beginPath();
  ctx.moveTo(-15, -4); ctx.quadraticCurveTo(1, -14, 19, -2);
  ctx.quadraticCurveTo(2, 2, -15, 2); ctx.fill();
  ctx.restore();

  // Right leg: thigh extended down-right, shin bent forward
  ctx.save();
  ctx.lineCap = "round";
  ctx.strokeStyle = "#67402c";
  ctx.lineWidth = 51;
  ctx.beginPath();
  ctx.moveTo(292, 288);
  ctx.bezierCurveTo(307, 306, 325, 322, 345, 341);
  ctx.bezierCurveTo(365, 360, 376, 379, 382, 397);
  ctx.stroke();
  ctx.strokeStyle = gradient(292, 282, 385, 399, [
    [0, "#c58b67"], [.5, "#b77a58"], [1, "#814d36"]
  ]);
  ctx.lineWidth = 45;
  ctx.beginPath();
  ctx.moveTo(292, 288);
  ctx.bezierCurveTo(307, 306, 325, 322, 345, 341);
  ctx.bezierCurveTo(365, 360, 376, 379, 382, 397);
  ctx.stroke();

  // right shin
  ctx.strokeStyle = "#70432f";
  ctx.lineWidth = 44;
  ctx.beginPath();
  ctx.moveTo(379, 395);
  ctx.bezierCurveTo(393, 408, 410, 420, 435, 431);
  ctx.stroke();
  ctx.strokeStyle = "#b87c59";
  ctx.lineWidth = 37;
  ctx.beginPath();
  ctx.moveTo(379, 394);
  ctx.bezierCurveTo(393, 406, 410, 416, 435, 426);
  ctx.stroke();
  ctx.restore();

  // right foot
  ctx.save();
  ctx.translate(449, 430);
  ctx.rotate(.18);
  ctx.fillStyle = gradient(0, -12, 0, 17, [[0, "#c18a66"], [1, "#73452f"]]);
  ellipse(0, 0, 32, 14);
  ctx.fill();
  ctx.fillStyle = "rgba(231,184,139,.55)";
  ctx.beginPath();
  ctx.moveTo(-16, -4); ctx.quadraticCurveTo(4, -13, 22, -1);
  ctx.quadraticCurveTo(4, 3, -16, 2); ctx.fill();
  ctx.restore();

  // Torso / shirt
  ctx.save();
  ctx.translate(293, 230);
  ctx.rotate(-.09);
  ctx.fillStyle = gradient(-20, -70, 35, 70, [
    [0, "#e7d3ba"], [.45, "#d6baa0"], [1, "#a88367"]
  ]);
  ctx.beginPath();
  ctx.moveTo(-29, -69);
  ctx.bezierCurveTo(-9, -79, 16, -76, 27, -60);
  ctx.bezierCurveTo(35, -31, 39, 11, 28, 57);
  ctx.bezierCurveTo(12, 70, -18, 66, -39, 50);
  ctx.bezierCurveTo(-38, 14, -43, -37, -29, -69);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(99,67,47,.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1, -67);
  ctx.bezierCurveTo(8, -31, 8, 18, 13, 59);
  ctx.stroke();
  ctx.restore();

  // Neck
  ctx.fillStyle = gradient(0, 142, 0, 193, [
    [0, "#c78b68"], [1, "#8c563d"]
  ]);
  ctx.beginPath();
  ctx.moveTo(270, 169);
  ctx.lineTo(300, 169);
  ctx.lineTo(307, 207);
  ctx.lineTo(271, 209);
  ctx.closePath();
  ctx.fill();

  // Head, looking upward
  ctx.save();
  ctx.translate(279, 127);
  ctx.rotate(-.16);
  ctx.fillStyle = gradient(-20, -36, 24, 40, [
    [0, "#d79a73"], [.58, "#bc7757"], [1, "#7e4b38"]
  ]);
  ctx.beginPath();
  ctx.moveTo(-27, 35);
  ctx.bezierCurveTo(-34, 16, -33, -14, -21, -33);
  ctx.bezierCurveTo(-8, -52, 19, -50, 32, -30);
  ctx.bezierCurveTo(43, -10, 35, 24, 22, 43);
  ctx.bezierCurveTo(10, 57, -16, 54, -27, 35);
  ctx.closePath();
  ctx.fill();

  // ear
  ctx.fillStyle = "#a8664c";
  ellipse(-25, 5, 8, 12);
  ctx.fill();

  // hair mass
  ctx.fillStyle = gradient(-26, -49, 17, 8, [
    [0, "#3b2925"], [.55, "#51362f"], [1, "#211d1d"]
  ]);
  ctx.beginPath();
  ctx.moveTo(-29, 18);
  ctx.bezierCurveTo(-39, -9, -30, -48, -1, -56);
  ctx.bezierCurveTo(24, -62, 39, -35, 32, -9);
  ctx.bezierCurveTo(25, -20, 14, -27, 4, -29);
  ctx.bezierCurveTo(-4, -33, -17, -25, -27, -8);
  ctx.closePath();
  ctx.fill();

  // face turned upward, nose and gaze
  ctx.strokeStyle = "rgba(91,48,38,.65)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(17, -9);
  ctx.quadraticCurveTo(27, -4, 23, 5);
  ctx.stroke();
  ctx.strokeStyle = "#35231f";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(7, -16);
  ctx.quadraticCurveTo(13, -19, 18, -16);
  ctx.stroke();
  ctx.fillStyle = "#211b19";
  ellipse(15, -16, 2.2, 2.2);
  ctx.fill();

  // brow
  ctx.strokeStyle = "#513028";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(7, -26);
  ctx.quadraticCurveTo(15, -29, 21, -25);
  ctx.stroke();

  // lips
  ctx.strokeStyle = "#854c45";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(11, 21);
  ctx.quadraticCurveTo(18, 24, 23, 20);
  ctx.stroke();
  ctx.restore();

  // Clothing seams and natural highlights
  ctx.strokeStyle = "rgba(91,57,40,.22)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(254, 211);
  ctx.bezierCurveTo(271, 221, 287, 224, 306, 217);
  ctx.moveTo(267, 202);
  ctx.bezierCurveTo(252, 238, 254, 260, 264, 276);
  ctx.stroke();

  // subtle skin highlights
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = .18;
  ctx.strokeStyle = "#ffd1a2";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(269, 294);
  ctx.bezierCurveTo(296, 310, 320, 342, 338, 359);
  ctx.moveTo(246, 296);
  ctx.bezierCurveTo(220, 307, 203, 318, 190, 327);
  ctx.stroke();
  ctx.restore();

  // Fine floor grain
  ctx.save();
  ctx.globalAlpha = .16;
  ctx.strokeStyle = "#3d261a";
  ctx.lineWidth = 1;
  for (let i = 0; i < 90; i++) {
    const x = Math.random() * 512;
    const y = 286 + Math.random() * 220;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 8 + Math.random() * 18, y + (Math.random() - .5) * 2);
    ctx.stroke();
  }
  ctx.restore();

  // gentle vignette
  const vignette = ctx.createRadialGradient(256, 245, 150, 256, 255, 380);
  vignette.addColorStop(0, "rgba(255,255,255,0)");
  vignette.addColorStop(1, "rgba(47,28,17,.24)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}