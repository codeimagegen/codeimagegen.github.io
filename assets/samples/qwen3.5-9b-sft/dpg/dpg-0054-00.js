async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.background = "#d8e4df";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const W = 512, H = 512;

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function ellipse(x, y, rx, ry, fill, rot = 0, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  function line(points, color, width, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
    ctx.restore();
  }

  function leafCluster(x, y, r, color, alpha = 1) {
    const leaves = [
      [-.55,-.12,.48], [-.22,-.45,.42], [.15,-.43,.5], [.47,-.05,.42],
      [.08,.17,.54], [-.23,.14,.42], [.3,.31,.32], [-.55,.24,.28]
    ];
    ctx.save();
    ctx.globalAlpha = alpha;
    leaves.forEach((d, i) => {
      ellipse(x + d[0] * r, y + d[1] * r, r * d[2], r * d[2] * .72, color, d[2] * .7);
    });
    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 370);
  sky.addColorStop(0, "#a7c7ce");
  sky.addColorStop(.52, "#d8e5dd");
  sky.addColorStop(1, "#e6e6d0");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // distant haze and light
  const glow = ctx.createRadialGradient(365, 110, 5, 365, 110, 250);
  glow.addColorStop(0, "rgba(255,249,210,.55)");
  glow.addColorStop(1, "rgba(255,249,210,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 370);

  // distant foliage
  for (let i = 0; i < 18; i++) {
    const x = i * 33 - 25;
    const y = 150 + (i % 4) * 24;
    leafCluster(x, y, 35 + (i % 3) * 8, i % 2 ? "#456c62" : "#52796b", .36);
  }

  // ground
  const ground = ctx.createLinearGradient(0, 320, 0, 512);
  ground.addColorStop(0, "#91a58b");
  ground.addColorStop(.45, "#6d826e");
  ground.addColorStop(1, "#3f584d");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 320, W, 192);

  // distant tree trunks
  for (let i = 0; i < 12; i++) {
    const x = i * 48 - 12;
    const top = 170 + (i % 4) * 24;
    const bottom = 380 + (i % 3) * 28;
    line([[x, top], [x + (i % 2 ? 5 : -3), bottom]], "#40584e", 8 + (i % 3) * 3, .5);
    leafCluster(x, top + 22, 38, "#345b52", .55);
  }

  // dinosaur shadow
  ctx.save();
  ctx.filter = "blur(10px)";
  ellipse(333, 356, 112, 19, "rgba(17,30,22,.32)");
  ctx.restore();

  // dinosaur tail behind
  ctx.beginPath();
  ctx.moveTo(260, 286);
  ctx.bezierCurveTo(225, 296, 198, 310, 174, 330);
  ctx.bezierCurveTo(208, 330, 245, 326, 286, 315);
  ctx.fillStyle = "#284f42";
  ctx.fill();
  line([[188, 328], [221, 321], [260, 309]], "#183c34", 4, .8);

  // dinosaur body
  const body = ctx.createLinearGradient(232, 226, 390, 345);
  body.addColorStop(0, "#47765d");
  body.addColorStop(.45, "#315d4c");
  body.addColorStop(1, "#173d35");
  ctx.beginPath();
  ctx.moveTo(269, 258);
  ctx.bezierCurveTo(288, 226, 347, 217, 386, 244);
  ctx.bezierCurveTo(412, 262, 405, 300, 375, 320);
  ctx.bezierCurveTo(344, 341, 280, 329, 252, 302);
  ctx.bezierCurveTo(241, 290, 247, 271, 269, 258);
  ctx.closePath();
  ctx.fillStyle = body;
  ctx.fill();
  ctx.strokeStyle = "#173a31";
  ctx.lineWidth = 2;
  ctx.stroke();

  // belly highlight
  ctx.beginPath();
  ctx.moveTo(292, 299);
  ctx.bezierCurveTo(317, 322, 358, 326, 383, 303);
  ctx.bezierCurveTo(370, 325, 320, 345, 279, 316);
  ctx.closePath();
  ctx.fillStyle = "rgba(111,142,111,.33)";
  ctx.fill();

  // dinosaur neck
  ctx.beginPath();
  ctx.moveTo(360, 276);
  ctx.bezierCurveTo(382, 245, 389, 209, 397, 174);
  ctx.bezierCurveTo(403, 150, 423, 137, 449, 146);
  ctx.lineTo(464, 164);
  ctx.bezierCurveTo(442, 171, 435, 195, 431, 222);
  ctx.bezierCurveTo(425, 256, 410, 288, 385, 310);
  ctx.closePath();
  ctx.fillStyle = "#315f4d";
  ctx.fill();
  ctx.strokeStyle = "#173b33";
  ctx.stroke();

  // head and snout
  ctx.beginPath();
  ctx.moveTo(414, 151);
  ctx.bezierCurveTo(425, 128, 449, 119, 474, 126);
  ctx.bezierCurveTo(495, 133, 512, 146, 516, 160);
  ctx.lineTo(486, 174);
  ctx.bezierCurveTo(471, 164, 450, 161, 427, 169);
  ctx.closePath();
  ctx.fillStyle = "#315d4d";
  ctx.fill();
  ctx.strokeStyle = "#173b33";
  ctx.stroke();

  // snout underside
  ctx.beginPath();
  ctx.moveTo(454, 166);
  ctx.bezierCurveTo(479, 171, 504, 168, 516, 160);
  ctx.bezierCurveTo(502, 184, 471, 187, 443, 174);
  ctx.closePath();
  ctx.fillStyle = "#23483d";
  ctx.fill();

  // eye and nostril
  ellipse(454, 143, 4, 3, "#101c19", -.1);
  ellipse(490, 155, 3, 2, "#14241d");
  line([[474, 164], [495, 164]], "#122b24", 2, .8);

  // dinosaur skin texture
  const scales = [
    [278,263,8,5],[302,250,8,5],[329,243,9,6],[354,245,8,5],[377,259,9,6],
    [398,274,10,6],[273,286,9,5],[302,294,10,6],[330,302,10,6],[359,307,9,6],
    [389,299,8,5],[287,321,9,5],[319,329,9,5],[348,329,8,5],[377,319,8,4],
    [350,174,8,5],[373,185,8,5],[393,199,9,5],[405,218,8,5],[411,239,8,4],
    [427,137,6,4],[443,157,7,4],[467,153,6,4]
  ];
  scales.forEach(([x,y,rx,ry]) => {
    ellipse(x, y, rx, ry, "rgba(150,176,140,.16)", -.25);
    line([[x-rx*.5,y+ry*.1],[x, y+ry*.55],[x+rx*.5,y+ry*.1]], "rgba(15,47,37,.5)", 1.2);
  });

  // dinosaur legs
  function leg(x, y, lean) {
    path([[x-12,y-14],[x+10,y-14],[x+14,y+22],[x+lean,y+74],[x+lean-16,y+72],[x-8,y+18]], "#244b40");
    ellipse(x + lean - 12, y + 75, 19, 6, "#1a3931", -.08);
    line([[x-6,y+15],[x+7,y+16]], "#61806a", 2, .5);
  }
  leg(290, 313, -5);
  leg(365, 316, 7);

  // foreground ground texture
  for (let i = 0; i < 90; i++) {
    const x = (i * 71) % 530 - 10;
    const y = 382 + ((i * 43) % 120);
    line([[x, y], [x + ((i % 3) - 1) * 5, y - 3 - (i % 4)]], i % 2 ? "#779078" : "#526d5a", 1, .45);
  }

  // dappled shadows on dinosaur and ground
  ctx.save();
  ctx.globalCompositeOperation = "multiply";
  for (let i = 0; i < 18; i++) {
    ellipse(275 + (i * 37) % 190, 258 + (i * 29) % 80, 13 + i % 9, 5 + i % 5, "rgba(13,43,33,.16)", -.3);
  }
  ctx.restore();

  // bird shadow
  ctx.save();
  ctx.filter = "blur(9px)";
  ellipse(154, 478, 107, 20, "rgba(19,35,29,.42)");
  ctx.restore();

  // bird rear wing
  ctx.beginPath();
  ctx.moveTo(136, 285);
  ctx.bezierCurveTo(100, 296, 86, 337, 96, 395);
  ctx.bezierCurveTo(108, 443, 143, 463, 181, 438);
  ctx.bezierCurveTo(205, 423, 208, 371, 184, 324);
  ctx.bezierCurveTo(174, 302, 158, 287, 136, 285);
  ctx.closePath();
  const wing = ctx.createLinearGradient(111, 290, 188, 430);
  wing.addColorStop(0, "#ffffff");
  wing.addColorStop(.55, "#edf0e9");
  wing.addColorStop(1, "#bac8c1");
  ctx.fillStyle = wing;
  ctx.fill();
  ctx.strokeStyle = "#aebdb7";
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // tail feathers
  path([[142,424],[102,465],[151,450],[126,484],[169,447]], "#dfe7e0", "#a8bbb7", 1);
  line([[147,429],[130,464]], "#91a9a3", 1);

  // bird body
  ctx.beginPath();
  ctx.moveTo(93, 350);
  ctx.bezierCurveTo(103, 305, 150, 294, 181, 321);
  ctx.bezierCurveTo(209, 345, 204, 403, 177, 438);
  ctx.bezierCurveTo(153, 468, 109, 455, 91, 421);
  ctx.bezierCurveTo(81, 403, 84, 374, 93, 350);
  ctx.closePath();
  const bodyGrad = ctx.createLinearGradient(100, 304, 180, 447);
  bodyGrad.addColorStop(0, "#ffffff");
  bodyGrad.addColorStop(.48, "#f8faf5");
  bodyGrad.addColorStop(1, "#c7d6d1");
  ctx.fillStyle = bodyGrad;
  ctx.fill();
  ctx.strokeStyle = "#aebfba";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // neck
  ctx.beginPath();
  ctx.moveTo(137, 326);
  ctx.bezierCurveTo(127, 293, 124, 251, 137, 218);
  ctx.bezierCurveTo(147, 193, 173, 184, 195, 197);
  ctx.bezierCurveTo(215, 209, 216, 237, 201, 255);
  ctx.bezierCurveTo(190, 268, 177, 282, 174, 302);
  ctx.bezierCurveTo(172, 316, 181, 330, 176, 344);
  ctx.closePath();
  const neckGrad = ctx.createLinearGradient(130, 200, 195, 330);
  neckGrad.addColorStop(0, "#fff");
  neckGrad.addColorStop(.7, "#f5f7f0");
  neckGrad.addColorStop(1, "#cbd9d3");
  ctx.fillStyle = neckGrad;
  ctx.fill();
  ctx.strokeStyle = "#aebfba";
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // head
  ctx.beginPath();
  ctx.moveTo(142, 215);
  ctx.bezierCurveTo(136, 198, 147, 177, 169, 173);
  ctx.bezierCurveTo(195, 168, 218, 184, 220, 205);
  ctx.bezierCurveTo(222, 228, 204, 246, 182, 242);
  ctx.bezierCurveTo(163, 239, 151, 231, 142, 215);
  ctx.closePath();
  ctx.fillStyle = "#fbfdf9";
  ctx.fill();
  ctx.strokeStyle = "#aabbb8";
  ctx.stroke();

  // beak
  path([[212,201],[244,208],[215,216],[207,212]], "#b9b8a9", "#777e78", 1);
  line([[214,209],[237,209]], "#757b75", 1);

  // eye
  ellipse(192, 197, 4.2, 4.2, "#111b18");
  ellipse(193, 196, 1.2, 1.2, "#fff");

  // breast feather layering
  for (let i = 0; i < 24; i++) {
    const x = 105 + (i * 19) % 70;
    const y = 347 + (i * 27) % 91;
    const len = 13 + (i % 4) * 4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 7, y + len * .45, x + 2, y + len);
    ctx.strokeStyle = i % 3 === 0 ? "rgba(120,145,142,.42)" : "rgba(255,255,255,.85)";
    ctx.lineWidth = 1.15;
    ctx.stroke();
  }

  // wing feather separations
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.moveTo(112 + i * 8, 342 + i * 2);
    ctx.quadraticCurveTo(119 + i * 7, 384 + i * 3, 107 + i * 12, 415 + i * 1);
    ctx.strokeStyle = i % 2 ? "rgba(119,143,139,.42)" : "rgba(255,255,255,.9)";
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  // legs and feet
  line([[137,443],[135,470],[127,480]], "#9b9984", 2);
  line([[164,445],[166,470],[158,480]], "#9b9984", 2);
  line([[127,480],[118,484],[132,486]], "#817f6e", 1.5);
  line([[158,480],[150,485],[163,486]], "#817f6e", 1.5);

  // foreground grasses
  for (let i = 0; i < 34; i++) {
    const x = (i * 53) % 512;
    const y = 489 + (i % 4) * 7;
    line([[x,y],[x + (i % 2 ? -4 : 4), y - 16 - (i % 5) * 3]], i % 2 ? "#526b55" : "#718769", 1.2, .65);
  }

  // subtle atmospheric vignette
  const vignette = ctx.createRadialGradient(256, 260, 170, 256, 260, 370);
  vignette.addColorStop(0, "rgba(255,255,255,0)");
  vignette.addColorStop(1, "rgba(16,35,29,.18)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}