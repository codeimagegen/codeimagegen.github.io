async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#dfeaf0";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const W = 512, H = 512;

  let seed = 918273;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const clamp = n => Math.max(0, Math.min(1, n));

  function ellipse(x, y, rx, ry, fill, rot = 0, stroke = null, sw = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.lineWidth = sw; ctx.strokeStyle = stroke; ctx.stroke(); }
    ctx.restore();
  }

  function path(d, fill, stroke = null, sw = 1) {
    ctx.beginPath();
    d(ctx);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = sw; ctx.stroke(); }
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 370);
  sky.addColorStop(0, "#b8d1df");
  sky.addColorStop(0.48, "#d5e4eb");
  sky.addColorStop(1, "#f1f6f6");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Pale atmospheric glow
  const glow = ctx.createRadialGradient(382, 105, 5, 382, 105, 210);
  glow.addColorStop(0, "rgba(255,255,248,.72)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(150, 0, 362, 330);

  // Distant mountains
  path(c => {
    c.moveTo(0, 265);
    c.lineTo(57, 196);
    c.lineTo(93, 229);
    c.lineTo(143, 159);
    c.lineTo(196, 236);
    c.lineTo(246, 183);
    c.lineTo(302, 246);
    c.lineTo(359, 172);
    c.lineTo(419, 228);
    c.lineTo(468, 181);
    c.lineTo(512, 235);
    c.lineTo(512, 340);
    c.lineTo(0, 340);
    c.closePath();
  }, "#d3e3e8");

  // Mountain snow planes
  path(c => {
    c.moveTo(92, 229); c.lineTo(143, 159); c.lineTo(126, 196); c.lineTo(119, 219);
  }, "#edf5f5");
  path(c => {
    c.moveTo(359, 172); c.lineTo(419, 228); c.lineTo(391, 205); c.lineTo(369, 225);
  }, "#f4fbfa");
  path(c => {
    c.moveTo(246, 183); c.lineTo(302, 246); c.lineTo(274, 221);
  }, "#e3eff3");

  // Far haze
  ctx.fillStyle = "rgba(196,216,223,.35)";
  ctx.fillRect(0, 286, W, 70);

  // Ground snow
  const snow = ctx.createLinearGradient(0, 300, 0, 512);
  snow.addColorStop(0, "#eef7f8");
  snow.addColorStop(0.65, "#e4eff2");
  snow.addColorStop(1, "#d8e8ee");
  ctx.fillStyle = snow;
  ctx.fillRect(0, 292, W, 220);

  // Wind-rippled snow bands
  for (let i = 0; i < 24; i++) {
    const y = 326 + rand() * 180;
    const x = rand() * 540 - 30;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + 70, y - 4, x + 130, y + 5, x + 220, y - 2);
    ctx.strokeStyle = `rgba(157,191,204,${0.08 + rand() * 0.1})`;
    ctx.lineWidth = 1 + rand() * 2;
    ctx.stroke();
  }

  // Fox shadow
  ctx.save();
  ctx.filter = "blur(11px)";
  ellipse(270, 431, 154, 27, "rgba(68,92,105,.22)", -0.03);
  ctx.restore();

  // Tail behind body
  const tailGrad = ctx.createLinearGradient(110, 330, 210, 440);
  tailGrad.addColorStop(0, "#eef4f1");
  tailGrad.addColorStop(.6, "#f5faf7");
  tailGrad.addColorStop(1, "#aebdc0");
  path(c => {
    c.moveTo(245, 354);
    c.bezierCurveTo(191, 326, 113, 326, 91, 365);
    c.bezierCurveTo(73, 397, 108, 433, 164, 435);
    c.bezierCurveTo(205, 437, 241, 409, 267, 388);
    c.closePath();
  }, tailGrad);

  // Tail fur texture
  for (let i = 0; i < 72; i++) {
    const t = rand();
    const x = 104 + t * 110 + rand() * 15;
    const y = 351 + t * 75 + rand() * 19;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 9 + rand() * 13, y + (rand() - .5) * 8);
    ctx.strokeStyle = `rgba(105,128,133,${.08 + rand() * .15})`;
    ctx.lineWidth = .7 + rand();
    ctx.stroke();
  }
  // Tail tip
  path(c => {
    c.moveTo(96, 365);
    c.bezierCurveTo(83, 377, 91, 401, 111, 412);
    c.bezierCurveTo(119, 416, 130, 414, 137, 411);
    c.lineTo(112, 397);
    c.closePath();
  }, "#56676e");

  // Far body
  const bodyGrad = ctx.createLinearGradient(0, 296, 0, 430);
  bodyGrad.addColorStop(0, "#c9d2d0");
  bodyGrad.addColorStop(.4, "#b7c3c2");
  bodyGrad.addColorStop(1, "#8e9da0");
  path(c => {
    c.moveTo(204, 311);
    c.bezierCurveTo(245, 283, 340, 285, 393, 319);
    c.bezierCurveTo(417, 335, 413, 369, 387, 385);
    c.bezierCurveTo(341, 414, 242, 414, 188, 382);
    c.bezierCurveTo(170, 371, 177, 327, 204, 311);
    c.closePath();
  }, bodyGrad);

  // Body fur highlights
  for (let i = 0; i < 160; i++) {
    const x = 188 + rand() * 214;
    const y = 304 + rand() * 105;
    const edge = clamp(Math.abs(x - 330) / 130);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 4 + rand() * 8, y + (rand() - .5) * 5);
    ctx.strokeStyle = rand() > .48 ? `rgba(247,251,247,${.18 + rand() * .26})` : `rgba(81,102,108,${.08 + rand() * .14})`;
    ctx.lineWidth = .6 + rand() * 1.5;
    ctx.stroke();
  }

  // Hind legs
  path(c => {
    c.moveTo(244, 378); c.bezierCurveTo(235, 402, 236, 425, 245, 438);
    c.bezierCurveTo(257, 443, 282, 438, 286, 431);
    c.bezierCurveTo(277, 415, 279, 394, 288, 373); c.closePath();
  }, "#9eabac");
  path(c => {
    c.moveTo(337, 375); c.bezierCurveTo(337, 405, 344, 427, 354, 435);
    c.bezierCurveTo(370, 438, 385, 432, 384, 425);
    c.bezierCurveTo(370, 410, 364, 388, 365, 371); c.closePath();
  }, "#8d9e9f");

  // Front legs
  path(c => {
    c.moveTo(330, 365); c.bezierCurveTo(326, 395, 325, 421, 334, 437);
    c.bezierCurveTo(349, 442, 365, 437, 364, 430);
    c.bezierCurveTo(352, 411, 356, 384, 359, 363); c.closePath();
  }, "#afb8b8");
  path(c => {
    c.moveTo(371, 358); c.bezierCurveTo(371, 390, 373, 419, 381, 432);
    c.bezierCurveTo(395, 435, 407, 428, 405, 420);
    c.bezierCurveTo(393, 403, 390, 381, 391, 358); c.closePath();
  }, "#9daeb0");

  // Paws
  ellipse(346, 436, 19, 7, "#65777b", -.05);
  ellipse(391, 429, 17, 6, "#687a7d", -.08);
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(336 + i * 6, 435);
    ctx.lineTo(337 + i * 6, 440);
    ctx.strokeStyle = "#41565c";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Neck ruff
  path(c => {
    c.moveTo(301, 305);
    c.bezierCurveTo(284, 288, 273, 265, 284, 245);
    c.bezierCurveTo(300, 230, 338, 235, 356, 253);
    c.bezierCurveTo(351, 279, 341, 301, 327, 319);
    c.closePath();
  }, "#c9d0cd");

  // Neck fur
  for (let i = 0; i < 75; i++) {
    const x = 285 + rand() * 68;
    const y = 245 + rand() * 70;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 3 - rand() * 7, y + 5 + rand() * 9);
    ctx.strokeStyle = rand() > .5 ? "rgba(255,255,252,.45)" : "rgba(87,107,110,.2)";
    ctx.lineWidth = .7 + rand();
    ctx.stroke();
  }

  // Fox head
  const headGrad = ctx.createRadialGradient(319, 260, 10, 319, 270, 76);
  headGrad.addColorStop(0, "#dce3df");
  headGrad.addColorStop(.58, "#b7c2c1");
  headGrad.addColorStop(1, "#87989a");
  path(c => {
    c.moveTo(260, 257);
    c.bezierCurveTo(267, 228, 298, 211, 333, 218);
    c.bezierCurveTo(357, 222, 370, 239, 362, 260);
    c.bezierCurveTo(355, 282, 330, 296, 296, 293);
    c.bezierCurveTo(270, 291, 254, 278, 260, 257);
    c.closePath();
  }, headGrad);

  // Ears
  path(c => {
    c.moveTo(276, 239); c.lineTo(270, 178); c.lineTo(302, 211); c.closePath();
  }, "#7b8b8e");
  path(c => {
    c.moveTo(337, 220); c.lineTo(354, 166); c.lineTo(363, 242); c.closePath();
  }, "#748588");

  // Ear interiors
  path(c => {
    c.moveTo(280, 218); c.lineTo(278, 189); c.lineTo(294, 213); c.closePath();
  }, "#4b6268");
  path(c => {
    c.moveTo(344, 218); c.lineTo(351, 184); c.lineTo(357, 226); c.closePath();
  }, "#4c6268");

  // Forehead pale stripe
  path(c => {
    c.moveTo(315, 221); c.bezierCurveTo(307, 244, 308, 264, 317, 280);
    c.bezierCurveTo(324, 286, 335, 278, 337, 264);
    c.bezierCurveTo(331, 244, 332, 229, 327, 218); c.closePath();
  }, "#eef2ec");

  // White cheeks and muzzle
  path(c => {
    c.moveTo(274, 255);
    c.bezierCurveTo(264, 267, 267, 290, 291, 302);
    c.bezierCurveTo(306, 310, 322, 306, 332, 296);
    c.bezierCurveTo(323, 311, 300, 317, 280, 301);
    c.bezierCurveTo(267, 289, 270, 269, 274, 255);
    c.closePath();
  }, "#edf2ed");
  path(c => {
    c.moveTo(328, 265);
    c.bezierCurveTo(344, 263, 360, 273, 366, 286);
    c.bezierCurveTo(354, 296, 341, 302, 327, 296);
    c.bezierCurveTo(333, 282, 333, 273, 328, 265);
    c.closePath();
  }, "#e7eeeb");

  // Nose
  ellipse(365, 286, 11, 8, "#394a4e", -.12);
  ellipse(362, 283, 3, 2, "rgba(255,255,255,.5)");
  // Eyes
  ellipse(299, 253, 8, 6, "#1f3035", -.1);
  ellipse(338, 251, 8, 6, "#1f3035", .1);
  ellipse(297, 251, 2.1, 2.1, "#f7ffff");
  ellipse(336, 249, 2.1, 2.1, "#f7ffff");

  // Forehead tufts
  for (let i = 0; i < 18; i++) {
    const x = 286 + rand() * 72;
    const y = 225 + rand() * 43;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - .5) * 12, y + 11 + rand() * 9);
    ctx.strokeStyle = "rgba(247,250,246,.7)";
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  // Foreground snow puffs and footprints
  for (let i = 0; i < 34; i++) {
    const x = rand() * 512, y = 397 + rand() * 115;
    ellipse(x, y, 2 + rand() * 7, 1 + rand() * 3, `rgba(255,255,255,${.15 + rand() * .25})`, rand() * .4);
  }

  // Subtle grain for photographic texture
  for (let i = 0; i < 1800; i++) {
    const x = rand() * W, y = rand() * H;
    ctx.fillStyle = rand() > .5 ? "rgba(255,255,255,.035)" : "rgba(45,75,83,.025)";
    ctx.fillRect(x, y, .6, .6);
  }
}