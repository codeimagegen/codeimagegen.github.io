async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#b8c8ba";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const W = 512, H = 512;

  function path(draw, fill, stroke, width = 1) {
    ctx.beginPath();
    draw();
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
  }

  function ellipse(x, y, rx, ry, fill, stroke, width = 1, rot = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
    ctx.restore();
  }

  function line(x1, y1, x2, y2, color, width = 1) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  // sky
  const sky = ctx.createLinearGradient(0, 0, 0, 360);
  sky.addColorStop(0, "#9fb9c1");
  sky.addColorStop(0.58, "#c8d4c8");
  sky.addColorStop(1, "#e0d7b9");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // hazy sun and atmospheric bands
  const sun = ctx.createRadialGradient(405, 92, 4, 405, 92, 105);
  sun.addColorStop(0, "rgba(255,244,194,.72)");
  sun.addColorStop(1, "rgba(255,244,194,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(290, 0, 220, 205);

  ctx.fillStyle = "rgba(240,232,202,.24)";
  ctx.fillRect(0, 160, W, 70);

  // distant tree line
  for (let i = 0; i < 22; i++) {
    const x = i * 27 - 15;
    const y = 265 + Math.sin(i * 1.7) * 13;
    ellipse(x, y, 28 + (i % 4) * 5, 31 + (i % 3) * 5, "rgba(55,82,59,.53)");
  }

  // ground
  const ground = ctx.createLinearGradient(0, 300, 0, 512);
  ground.addColorStop(0, "#81906c");
  ground.addColorStop(0.4, "#5e7658");
  ground.addColorStop(1, "#344b3c");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 300, W, 212);

  // meadow texture
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * W;
    const y = 315 + Math.random() * 197;
    const a = Math.random() * .23;
    ctx.strokeStyle = `rgba(${Math.random() > .5 ? 180 : 35},${Math.random() > .5 ? 185 : 70},${Math.random() > .5 ? 120 : 48},${a})`;
    ctx.lineWidth = Math.random() * 1.2 + .3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - .5) * 6, y - 3 - Math.random() * 11);
    ctx.stroke();
  }

  // trees behind
  function tree(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    // trunk
    const trunk = ctx.createLinearGradient(-10, 0, 13, 0);
    trunk.addColorStop(0, "#3c3427");
    trunk.addColorStop(.45, "#72513b");
    trunk.addColorStop(1, "#302a23");
    path(() => {
      ctx.moveTo(-9, 150); ctx.lineTo(-5, 10);
      ctx.lineTo(4, -34); ctx.lineTo(16, -4); ctx.lineTo(12, 150);
      ctx.closePath();
    }, trunk);

    line(-2, 8, -18, -50, "#493b2b", 5);
    line(5, 14, 25, -56, "#4a3c2b", 4);
    line(2, 30, 35, 0, "#49392a", 4);

    for (const p of [
      [-20, -34, 42, 27, -.2], [22, -45, 45, 28, .2],
      [-25, 13, 40, 25, -.25], [27, 18, 39, 24, .15],
      [-8, -83, 34, 25, 0]
    ]) ellipse(p[0], p[1], p[2], p[3], "#385844");
    for (const p of [
      [-24, -27, 26, 17], [28, -39, 25, 18], [-30, 4, 24, 16],
      [27, 13, 25, 17], [0, -78, 23, 16]
    ]) ellipse(p[0], p[1], p[2], p[3], "rgba(72,102,72,.72)");

    // branch shadows
    line(-12, -19, 38, -47, "rgba(176,187,139,.2)", 2);
    line(7, 27, 57, -3, "rgba(174,183,139,.18)", 2);
    ctx.restore();
  }

  tree(52, 220, 1.05);
  tree(451, 204, 1.12);
  tree(115, 245, .7);
  tree(392, 251, .72);

  // dinosaur shadow
  ellipse(276, 355, 143, 25, "rgba(19,35,27,.38)");

  // dinosaur sculpture tail
  path(() => {
    ctx.moveTo(220, 255);
    ctx.bezierCurveTo(171, 245, 143, 213, 102, 211);
    ctx.bezierCurveTo(73, 211, 51, 224, 38, 237);
    ctx.bezierCurveTo(62, 238, 82, 252, 101, 265);
    ctx.bezierCurveTo(138, 293, 171, 302, 226, 296);
    ctx.closePath();
  }, "#294c3d", "#18372d", 2);

  // dinosaur body
  const body = ctx.createLinearGradient(185, 160, 340, 350);
  body.addColorStop(0, "#587b62");
  body.addColorStop(.42, "#315b4d");
  body.addColorStop(1, "#173c35");
  path(() => {
    ctx.moveTo(193, 279);
    ctx.bezierCurveTo(181, 235, 189, 181, 226, 154);
    ctx.bezierCurveTo(259, 130, 309, 137, 337, 164);
    ctx.bezierCurveTo(362, 189, 359, 236, 346, 282);
    ctx.bezierCurveTo(331, 319, 239, 329, 193, 279);
    ctx.closePath();
  }, body, "#17382f", 2);

  // torso plates
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      const x = 205 + col * 31 + (row % 2) * 12;
      const y = 174 + row * 30;
      ellipse(x, y, 15, 20, row % 2 ? "rgba(38,83,65,.45)" : "rgba(105,132,99,.28)",
        "rgba(18,51,42,.55)", 1.2);
    }
  }

  // dinosaur neck
  path(() => {
    ctx.moveTo(303, 206);
    ctx.bezierCurveTo(324, 183, 337, 142, 356, 116);
    ctx.bezierCurveTo(372, 96, 395, 99, 405, 116);
    ctx.lineTo(398, 181);
    ctx.bezierCurveTo(392, 211, 373, 226, 349, 237);
    ctx.closePath();
  }, "#346153", "#183b34", 2);

  // head
  const head = ctx.createRadialGradient(385, 104, 5, 387, 119, 48);
  head.addColorStop(0, "#688873");
  head.addColorStop(.7, "#315b50");
  head.addColorStop(1, "#193e38");
  ellipse(391, 111, 38, 27, head, "#173731", 2, -.1);
  path(() => {
    ctx.moveTo(369, 99); ctx.lineTo(375, 78); ctx.lineTo(393, 96); ctx.closePath();
  }, "#284f43", "#173731", 1);
  ellipse(407, 109, 3, 2.5, "#0c1716");
  ellipse(407.4, 108.5, .8, .7, "#c6d6b0");
  line(414, 113, 431, 119, "#17362f", 1.5);
  line(416, 117, 434, 123, "#17362f", 1);
  line(402, 91, 407, 82, "#17362f", 2);

  // dinosaur legs
  path(() => {
    ctx.moveTo(224, 287); ctx.lineTo(218, 342); ctx.lineTo(198, 356);
    ctx.lineTo(222, 361); ctx.lineTo(247, 344); ctx.lineTo(258, 294); ctx.closePath();
  }, "#244b40", "#17372f", 2);
  path(() => {
    ctx.moveTo(300, 292); ctx.lineTo(306, 343); ctx.lineTo(286, 356);
    ctx.lineTo(310, 361); ctx.lineTo(335, 343); ctx.lineTo(326, 285); ctx.closePath();
  }, "#1d4039", "#17372f", 2);
  for (const x of [198, 222, 286, 310]) line(x, 355, x - 12, 365, "#18382f", 3);

  // dinosaur skin highlights and scale marks
  for (let i = 0; i < 90; i++) {
    const x = 205 + Math.random() * 130;
    const y = 150 + Math.random() * 160;
    if (Math.abs(x - 390) < 45 && y < 210) continue;
    ctx.fillStyle = `rgba(145,166,127,${Math.random() * .2})`;
    ctx.beginPath();
    ctx.arc(x, y, 1 + Math.random() * 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // foreground tree shadows
  ctx.fillStyle = "rgba(18,40,31,.16)";
  ctx.beginPath();
  ctx.moveTo(0, 414); ctx.bezierCurveTo(110, 383, 196, 421, 292, 398);
  ctx.bezierCurveTo(395, 376, 468, 405, 512, 386);
  ctx.lineTo(512, 512); ctx.lineTo(0, 512); ctx.closePath();
  ctx.fill();

  // bird cast shadow
  ellipse(260, 477, 112, 22, "rgba(20,35,27,.45)");

  // bird tail feathers behind
  path(() => {
    ctx.moveTo(204, 404);
    ctx.bezierCurveTo(157, 410, 117, 438, 82, 442);
    ctx.bezierCurveTo(124, 454, 159, 467, 207, 454);
    ctx.closePath();
  }, "#f5f6ee", "#c9d5ce", 1);
  path(() => {
    ctx.moveTo(211, 414); ctx.bezierCurveTo(159, 439, 130, 472, 104, 472);
    ctx.bezierCurveTo(148, 485, 183, 468, 222, 444); ctx.closePath();
  }, "#dfe8e2", "#b7c8c1", 1);

  // bird body
  const feather = ctx.createRadialGradient(245, 365, 15, 245, 390, 112);
  feather.addColorStop(0, "#ffffff");
  feather.addColorStop(.55, "#f4f5ed");
  feather.addColorStop(1, "#c8d6d1");
  ellipse(249, 400, 76, 91, feather, "#b6c8c4", 1.5, -.12);

  // body feather layers
  for (let i = 0; i < 38; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random());
    const x = 249 + Math.cos(a) * r * 63;
    const y = 400 + Math.sin(a) * r * 76;
    ellipse(x, y, 10 + Math.random() * 8, 4 + Math.random() * 5,
      "rgba(177,199,194,.16)", "rgba(143,169,166,.16)", .5, a);
  }

  // wing
  path(() => {
    ctx.moveTo(225, 358);
    ctx.bezierCurveTo(190, 381, 187, 443, 226, 463);
    ctx.bezierCurveTo(254, 449, 271, 416, 267, 375);
    ctx.bezierCurveTo(259, 360, 244, 354, 225, 358);
    ctx.closePath();
  }, "#edf1e9", "#b7c9c4", 1.2);
  for (let i = 0; i < 11; i++) {
    line(220 + i * 4, 382 + i * 3, 220 + i * 3.5, 447 - i * 1.6,
      "rgba(135,164,162,.38)", 1.2);
  }

  // neck
  path(() => {
    ctx.moveTo(270, 352);
    ctx.bezierCurveTo(286, 318, 289, 278, 287, 236);
    ctx.bezierCurveTo(287, 201, 305, 168, 335, 153);
    ctx.bezierCurveTo(357, 143, 382, 151, 389, 170);
    ctx.bezierCurveTo(371, 177, 354, 183, 343, 200);
    ctx.bezierCurveTo(328, 225, 328, 265, 331, 304);
    ctx.bezierCurveTo(334, 341, 323, 363, 302, 375);
    ctx.closePath();
  }, "#f8faf4", "#c3d2cc", 1.5);

  // neck feather texture
  for (let i = 0; i < 48; i++) {
    const x = 302 + Math.random() * 55;
    const y = 185 + Math.random() * 158;
    ellipse(x, y, 7, 3, "rgba(171,195,190,.15)", "rgba(151,177,174,.16)", .6, Math.random());
  }

  // head
  const birdHead = ctx.createRadialGradient(362, 153, 4, 365, 165, 38);
  birdHead.addColorStop(0, "#ffffff");
  birdHead.addColorStop(.75, "#edf2ea");
  birdHead.addColorStop(1, "#bdd2cc");
  ellipse(367, 160, 39, 29, birdHead, "#b4c8c1", 1.4, -.1);

  // bird face patch
  path(() => {
    ctx.moveTo(383, 151); ctx.bezierCurveTo(403, 145, 414, 157, 407, 170);
    ctx.bezierCurveTo(401, 180, 383, 181, 371, 172);
    ctx.closePath();
  }, "#c5d0c9");
  ellipse(389, 158, 6.5, 7, "#202b2a");
  ellipse(390.7, 156.5, 1.6, 1.7, "#fff");
  path(() => {
    ctx.moveTo(412, 162); ctx.lineTo(440, 170); ctx.lineTo(412, 177); ctx.closePath();
  }, "#b47742", "#754a31", 1);
  line(413, 170, 435, 169, "#754a31", 1);

  // beak gleam
  line(415, 164, 431, 169, "rgba(255,224,163,.6)", 1);

  // crown feathers
  for (let i = 0; i < 8; i++) {
    line(337 + i * 7, 145 - (i % 2) * 4, 333 + i * 8, 127 - Math.abs(i - 3) * 3,
      "rgba(177,199,194,.72)", 1.2);
  }

  // foreground grasses
  for (let i = 0; i < 110; i++) {
    const x = Math.random() * W;
    const y = 470 + Math.random() * 45;
    line(x, y, x + (Math.random() - .5) * 9, y - 8 - Math.random() * 16,
      "rgba(18,52,38,.55)", 1);
  }

  // subtle vignette
  const vignette = ctx.createRadialGradient(256, 260, 180, 256, 260, 360);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(10,27,27,.3)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}