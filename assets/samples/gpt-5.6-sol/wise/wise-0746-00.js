async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    width: "512px",
    height: "512px",
    background: "#dbe8ee"
  });

  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.setAttribute("aria-label", "An arctic fox standing in a snowy landscape");
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let seed = 872341;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const rand = (a, b) => a + (b - a) * random();

  const ellipsePath = (x, y, rx, ry) => {
    const p = new Path2D();
    p.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    return p;
  };

  function fillPath(path, fill, shadow = null) {
    ctx.save();
    if (shadow) {
      ctx.shadowColor = shadow.color;
      ctx.shadowBlur = shadow.blur;
      ctx.shadowOffsetX = shadow.x || 0;
      ctx.shadowOffsetY = shadow.y || 0;
    }
    ctx.fillStyle = fill;
    ctx.fill(path);
    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 350);
  sky.addColorStop(0, "#879eaa");
  sky.addColorStop(0.42, "#b8cbd3");
  sky.addColorStop(0.78, "#dce7e9");
  sky.addColorStop(1, "#eef3f2");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // Diffused winter light
  const glow = ctx.createRadialGradient(91, 79, 5, 91, 79, 185);
  glow.addColorStop(0, "rgba(255,255,249,.74)");
  glow.addColorStop(0.38, "rgba(239,246,244,.32)");
  glow.addColorStop(1, "rgba(220,232,233,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 340, 280);

  // Far misty mountains
  const mountains = new Path2D();
  mountains.moveTo(0, 229);
  mountains.lineTo(48, 190);
  mountains.lineTo(77, 207);
  mountains.lineTo(122, 153);
  mountains.lineTo(168, 202);
  mountains.lineTo(212, 174);
  mountains.lineTo(267, 219);
  mountains.lineTo(314, 183);
  mountains.lineTo(356, 211);
  mountains.lineTo(411, 157);
  mountains.lineTo(467, 207);
  mountains.lineTo(512, 179);
  mountains.lineTo(512, 298);
  mountains.lineTo(0, 298);
  mountains.closePath();
  const mg = ctx.createLinearGradient(0, 150, 0, 288);
  mg.addColorStop(0, "rgba(148,169,179,.45)");
  mg.addColorStop(1, "rgba(215,228,230,.22)");
  fillPath(mountains, mg);

  const mountainSnow = new Path2D();
  mountainSnow.moveTo(80, 207);
  mountainSnow.lineTo(122, 153);
  mountainSnow.lineTo(141, 181);
  mountainSnow.lineTo(123, 174);
  mountainSnow.lineTo(104, 199);
  mountainSnow.closePath();
  mountainSnow.moveTo(379, 190);
  mountainSnow.lineTo(411, 157);
  mountainSnow.lineTo(440, 188);
  mountainSnow.lineTo(415, 177);
  mountainSnow.lineTo(397, 198);
  mountainSnow.closePath();
  fillPath(mountainSnow, "rgba(238,244,243,.46)");

  // Distant tree silhouettes
  ctx.save();
  ctx.globalAlpha = 0.22;
  for (let i = 0; i < 47; i++) {
    const x = i * 12 + rand(-5, 5);
    const y = rand(246, 272);
    const h = rand(17, 48);
    ctx.strokeStyle = i % 3 ? "#637d84" : "#789097";
    ctx.lineWidth = rand(0.7, 1.5);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - h);
    ctx.stroke();
    for (let j = 0; j < 5; j++) {
      const yy = y - h * (0.18 + j * 0.16);
      const spread = h * (0.19 - j * 0.022);
      ctx.beginPath();
      ctx.moveTo(x - spread, yy + 5);
      ctx.lineTo(x, yy);
      ctx.lineTo(x + spread, yy + 5);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Snow field
  const snow = ctx.createLinearGradient(0, 245, 0, 512);
  snow.addColorStop(0, "#edf3f2");
  snow.addColorStop(0.35, "#f8faf8");
  snow.addColorStop(1, "#dbe7e9");
  ctx.fillStyle = snow;
  ctx.beginPath();
  ctx.moveTo(0, 271);
  ctx.bezierCurveTo(107, 244, 191, 279, 285, 258);
  ctx.bezierCurveTo(365, 241, 433, 262, 512, 239);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Snow drifts
  ctx.strokeStyle = "rgba(160,188,201,.24)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-30, 352);
  ctx.bezierCurveTo(93, 318, 150, 356, 264, 342);
  ctx.bezierCurveTo(371, 329, 440, 300, 546, 323);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.72)";
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(-20, 357);
  ctx.bezierCurveTo(92, 326, 161, 363, 272, 348);
  ctx.stroke();

  for (let i = 0; i < 150; i++) {
    const x = rand(0, 512);
    const y = rand(285, 512);
    const a = rand(0.04, 0.19);
    ctx.fillStyle = `rgba(92,133,151,${a})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rand(.25, 1.25), rand(.15, .55), rand(-1, 1), 0, Math.PI * 2);
    ctx.fill();
  }

  // Fox shadow
  ctx.save();
  ctx.filter = "blur(10px)";
  ctx.fillStyle = "rgba(67,91,101,.24)";
  ctx.beginPath();
  ctx.ellipse(286, 421, 189, 27, -0.02, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Tail, behind body
  const tail = new Path2D();
  tail.moveTo(397, 318);
  tail.bezierCurveTo(457, 348, 454, 401, 398, 427);
  tail.bezierCurveTo(335, 456, 215, 452, 130, 427);
  tail.bezierCurveTo(90, 415, 65, 387, 83, 370);
  tail.bezierCurveTo(102, 351, 139, 381, 178, 391);
  tail.bezierCurveTo(245, 410, 330, 408, 359, 380);
  tail.bezierCurveTo(382, 358, 366, 336, 397, 318);
  tail.closePath();
  const tailGrad = ctx.createLinearGradient(93, 370, 421, 428);
  tailGrad.addColorStop(0, "#f9faf5");
  tailGrad.addColorStop(.3, "#e8ece7");
  tailGrad.addColorStop(.72, "#f8faf5");
  tailGrad.addColorStop(1, "#ccd7d7");
  fillPath(tail, tailGrad, { color: "rgba(52,69,75,.22)", blur: 7, y: 5 });

  // Legs
  const rearLeg = new Path2D();
  rearLeg.moveTo(366, 329);
  rearLeg.bezierCurveTo(389, 344, 389, 375, 381, 408);
  rearLeg.bezierCurveTo(397, 416, 397, 429, 384, 434);
  rearLeg.lineTo(345, 434);
  rearLeg.bezierCurveTo(334, 430, 337, 418, 351, 411);
  rearLeg.bezierCurveTo(350, 379, 345, 350, 366, 329);
  rearLeg.closePath();

  const frontLeg = new Path2D();
  frontLeg.moveTo(218, 327);
  frontLeg.bezierCurveTo(236, 337, 234, 376, 226, 416);
  frontLeg.bezierCurveTo(243, 421, 244, 432, 230, 438);
  frontLeg.lineTo(190, 438);
  frontLeg.bezierCurveTo(177, 432, 184, 420, 198, 414);
  frontLeg.bezierCurveTo(194, 371, 190, 342, 218, 327);
  frontLeg.closePath();

  const legG = ctx.createLinearGradient(0, 328, 0, 440);
  legG.addColorStop(0, "#e9eeea");
  legG.addColorStop(.72, "#f7f8f3");
  legG.addColorStop(1, "#cbd8d9");
  fillPath(rearLeg, legG);
  fillPath(frontLeg, legG);

  // Body
  const body = new Path2D();
  body.moveTo(178, 247);
  body.bezierCurveTo(227, 208, 342, 213, 401, 246);
  body.bezierCurveTo(451, 274, 448, 342, 410, 371);
  body.bezierCurveTo(372, 402, 281, 392, 222, 367);
  body.bezierCurveTo(177, 349, 147, 293, 178, 247);
  body.closePath();

  const bodyG = ctx.createRadialGradient(285, 265, 25, 300, 305, 178);
  bodyG.addColorStop(0, "#ffffff");
  bodyG.addColorStop(.42, "#f4f5ef");
  bodyG.addColorStop(.75, "#dfe5e2");
  bodyG.addColorStop(1, "#bccbcc");
  fillPath(body, bodyG, { color: "rgba(54,74,82,.18)", blur: 8, y: 4 });

  // Shoulder and flank shading
  ctx.save();
  ctx.clip(body);
  let shade = ctx.createRadialGradient(418, 327, 8, 407, 327, 94);
  shade.addColorStop(0, "rgba(118,141,145,.25)");
  shade.addColorStop(.6, "rgba(153,169,169,.10)");
  shade.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = shade;
  ctx.fillRect(300, 210, 170, 200);

  shade = ctx.createLinearGradient(175, 241, 260, 372);
  shade.addColorStop(0, "rgba(255,255,255,.56)");
  shade.addColorStop(.55, "rgba(255,255,255,0)");
  shade.addColorStop(1, "rgba(123,148,153,.12)");
  ctx.fillStyle = shade;
  ctx.fillRect(145, 210, 170, 190);
  ctx.restore();

  // Neck ruff
  const neck = new Path2D();
  neck.moveTo(177, 208);
  neck.bezierCurveTo(210, 205, 243, 237, 255, 278);
  neck.bezierCurveTo(266, 313, 240, 356, 203, 364);
  neck.bezierCurveTo(184, 350, 181, 333, 164, 324);
  neck.bezierCurveTo(143, 309, 137, 274, 148, 241);
  neck.closePath();
  const neckG = ctx.createLinearGradient(145, 208, 244, 353);
  neckG.addColorStop(0, "#fbfcf8");
  neckG.addColorStop(.55, "#edf1ed");
  neckG.addColorStop(1, "#ccd8d7");
  fillPath(neck, neckG);

  // Ears
  const farEar = new Path2D();
  farEar.moveTo(190, 183);
  farEar.lineTo(208, 92);
  farEar.bezierCurveTo(211, 78, 223, 82, 229, 96);
  farEar.lineTo(244, 191);
  farEar.closePath();
  fillPath(farEar, "#d7e0df");

  const farInner = new Path2D();
  farInner.moveTo(207, 161);
  farInner.lineTo(215, 105);
  farInner.bezierCurveTo(217, 98, 221, 102, 224, 111);
  farInner.lineTo(231, 169);
  farInner.closePath();
  fillPath(farInner, "#87999c");

  const nearEar = new Path2D();
  nearEar.moveTo(126, 189);
  nearEar.lineTo(139, 91);
  nearEar.bezierCurveTo(141, 76, 153, 76, 161, 90);
  nearEar.lineTo(190, 185);
  nearEar.closePath();
  const earG = ctx.createLinearGradient(145, 80, 165, 188);
  earG.addColorStop(0, "#eef2ef");
  earG.addColorStop(.75, "#d8e0de");
  earG.addColorStop(1, "#f8faf5");
  fillPath(nearEar, earG);

  const nearInner = new Path2D();
  nearInner.moveTo(142, 164);
  nearInner.lineTo(147, 101);
  nearInner.bezierCurveTo(148, 94, 153, 96, 157, 107);
  nearInner.lineTo(176, 168);
  nearInner.closePath();
  const innerG = ctx.createLinearGradient(0, 96, 0, 170);
  innerG.addColorStop(0, "#6c7d81");
  innerG.addColorStop(.55, "#9daaaa");
  innerG.addColorStop(1, "#d8dfdc");
  fillPath(nearInner, innerG);

  // Head and muzzle
  const head = new Path2D();
  head.moveTo(131, 174);
  head.bezierCurveTo(165, 146, 217, 158, 237, 190);
  head.bezierCurveTo(257, 221, 243, 266, 213, 286);
  head.bezierCurveTo(177, 310, 121, 294, 105, 255);
  head.bezierCurveTo(92, 222, 104, 194, 131, 174);
  head.closePath();
  const headG = ctx.createRadialGradient(158, 195, 8, 172, 229, 100);
  headG.addColorStop(0, "#ffffff");
  headG.addColorStop(.55, "#f1f3ee");
  headG.addColorStop(.88, "#d4dfdd");
  headG.addColorStop(1, "#b7c8ca");
  fillPath(head, headG, { color: "rgba(56,72,77,.17)", blur: 5, y: 3 });

  const muzzle = new Path2D();
  muzzle.moveTo(117, 219);
  muzzle.bezierCurveTo(96, 216, 77, 230, 63, 246);
  muzzle.bezierCurveTo(53, 258, 64, 271, 81, 275);
  muzzle.bezierCurveTo(108, 281, 142, 272, 157, 254);
  muzzle.bezierCurveTo(163, 237, 144, 221, 117, 219);
  muzzle.closePath();
  const muzzleG = ctx.createLinearGradient(65, 233, 151, 274);
  muzzleG.addColorStop(0, "#dbe4e2");
  muzzleG.addColorStop(.43, "#fafbf7");
  muzzleG.addColorStop(1, "#d6e0de");
  fillPath(muzzle, muzzleG);

  // Brow / face markings
  ctx.save();
  ctx.globalAlpha = .19;
  ctx.strokeStyle = "#819598";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(126, 205);
  ctx.quadraticCurveTo(150, 189, 172, 202);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(206, 198);
  ctx.quadraticCurveTo(222, 202, 231, 217);
  ctx.stroke();
  ctx.restore();

  // Eyes
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.28)";
  ctx.shadowBlur = 3;
  ctx.fillStyle = "#202a2b";
  ctx.beginPath();
  ctx.ellipse(146, 217, 8.4, 5.2, -0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(211, 216, 6.2, 4.7, .13, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = "#8e9c91";
  ctx.beginPath();
  ctx.ellipse(147, 217, 2.7, 3.3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(211, 216, 2.1, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,.92)";
  ctx.beginPath();
  ctx.arc(144.5, 215.1, 1.45, 0, Math.PI * 2);
  ctx.arc(209.6, 214.7, 1.1, 0, Math.PI * 2);
  ctx.fill();

  // Nose
  const nose = new Path2D();
  nose.moveTo(61, 244);
  nose.bezierCurveTo(53, 243, 47, 248, 49, 255);
  nose.bezierCurveTo(52, 264, 62, 268, 70, 260);
  nose.bezierCurveTo(76, 253, 70, 246, 61, 244);
  nose.closePath();
  const noseG = ctx.createRadialGradient(57, 249, 1, 60, 254, 13);
  noseG.addColorStop(0, "#586466");
  noseG.addColorStop(.3, "#252e30");
  noseG.addColorStop(1, "#101719");
  fillPath(nose, noseG, { color: "rgba(0,0,0,.28)", blur: 3, y: 1 });
  ctx.fillStyle = "rgba(255,255,255,.48)";
  ctx.beginPath();
  ctx.ellipse(56, 249, 2.8, 1.5, -.25, 0, Math.PI * 2);
  ctx.fill();

  // Mouth
  ctx.strokeStyle = "rgba(49,61,62,.58)";
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(68, 261);
  ctx.quadraticCurveTo(87, 269, 106, 262);
  ctx.stroke();

  // Fur texture
  function furIn(path, bounds, count, colors, lengthRange, direction) {
    ctx.save();
    ctx.clip(path);
    for (let i = 0; i < count; i++) {
      const x = rand(bounds[0], bounds[2]);
      const y = rand(bounds[1], bounds[3]);
      if (!ctx.isPointInPath(path, x, y)) continue;
      const len = rand(lengthRange[0], lengthRange[1]);
      const ang = direction(x, y) + rand(-0.34, 0.34);
      ctx.strokeStyle = colors[(random() * colors.length) | 0];
      ctx.globalAlpha = rand(.15, .52);
      ctx.lineWidth = rand(.35, 1.05);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      ctx.stroke();
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  furIn(
    body, [160, 214, 448, 397], 1350,
    ["#ffffff", "#c2d0d0", "#e3e9e6", "#9fb3b6"],
    [2, 10],
    (x, y) => x > 365 ? .5 : (y - 290) * .001 + .06
  );
  furIn(
    neck, [137, 202, 260, 367], 550,
    ["#ffffff", "#c4d2d2", "#e4eae6"],
    [3, 12],
    (x, y) => 1.05
  );
  furIn(
    head, [97, 153, 247, 298], 800,
    ["#ffffff", "#d0dcda", "#e7ece8", "#afc0c1"],
    [2, 8],
    (x, y) => Math.atan2(y - 220, x - 172)
  );
  furIn(
    tail, [70, 316, 446, 454], 1200,
    ["#ffffff", "#d1dddb", "#e7ebe6", "#aebfc1"],
    [3, 13],
    (x, y) => x < 145 ? 2.7 : .04
  );

  // Loose silhouette hairs
  function hairCurve(x, y, angle, len, color, alpha, width) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(
      x + Math.cos(angle) * len * .55 + rand(-2, 2),
      y + Math.sin(angle) * len * .55 + rand(-2, 2),
      x + Math.cos(angle) * len,
      y + Math.sin(angle) * len
    );
    ctx.stroke();
    ctx.restore();
  }

  for (let i = 0; i < 150; i++) {
    const t = random();
    const angle = Math.PI * (1.02 + t * .92);
    const x = 304 + Math.cos(angle) * 143;
    const y = 304 + Math.sin(angle) * 84;
    hairCurve(x, y, angle, rand(4, 13), i % 3 ? "#edf2ee" : "#bac9ca", rand(.25, .67), rand(.35, .85));
  }
  for (let i = 0; i < 80; i++) {
    const x = rand(87, 405);
    const y = 425 + Math.sin((x - 87) / 318 * Math.PI) * 14;
    hairCurve(x, y, Math.PI / 2 + rand(-.45, .45), rand(4, 12), "#edf2ee", rand(.3, .65), rand(.35, .8));
  }
  for (let i = 0; i < 70; i++) {
    const a = rand(Math.PI * .75, Math.PI * 1.72);
    const x = 170 + Math.cos(a) * rand(65, 77);
    const y = 225 + Math.sin(a) * rand(64, 76);
    hairCurve(x, y, a, rand(3, 10), "#f4f6f2", rand(.3, .75), rand(.35, .8));
  }

  // Ear-edge hairs
  for (let i = 0; i < 24; i++) {
    const t = i / 23;
    const x = 139 + 5 * t;
    const y = 95 + 72 * t;
    hairCurve(x, y, Math.PI + rand(-.2, .2), rand(3, 7), "#eef3ef", .66, .55);
  }

  // Whiskers
  ctx.save();
  ctx.strokeStyle = "rgba(83,99,101,.48)";
  ctx.lineWidth = .65;
  for (let i = 0; i < 13; i++) {
    const y = 251 + i * 1.8;
    ctx.beginPath();
    ctx.moveTo(rand(77, 102), y);
    ctx.bezierCurveTo(58, y + rand(-4, 3), 38, y + rand(-8, 8), 20, y + rand(-9, 10));
    ctx.stroke();
  }
  ctx.restore();

  // Snow around paws and tail
  const foregroundSnow = ctx.createLinearGradient(0, 410, 0, 512);
  foregroundSnow.addColorStop(0, "rgba(245,249,247,.45)");
  foregroundSnow.addColorStop(.35, "#eef4f3");
  foregroundSnow.addColorStop(1, "#d8e5e8");
  ctx.fillStyle = foregroundSnow;
  ctx.beginPath();
  ctx.moveTo(0, 445);
  ctx.bezierCurveTo(85, 430, 145, 454, 220, 441);
  ctx.bezierCurveTo(300, 429, 374, 449, 512, 421);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Partially reveal paw tops atop foreground snow
  ctx.fillStyle = "rgba(180,199,201,.28)";
  ctx.beginPath();
  ctx.ellipse(212, 440, 31, 5, 0, 0, Math.PI * 2);
  ctx.ellipse(366, 436, 29, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.78)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(169, 443);
  ctx.quadraticCurveTo(216, 434, 255, 444);
  ctx.moveTo(329, 440);
  ctx.quadraticCurveTo(371, 429, 412, 438);
  ctx.stroke();

  // Fine falling snow, stronger in depth
  for (let i = 0; i < 220; i++) {
    const x = rand(0, 512);
    const y = rand(0, 460);
    const r = y < 200 ? rand(.25, 1.1) : rand(.3, 1.5);
    ctx.fillStyle = `rgba(255,255,255,${rand(.12, .6)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle foreground frost sparkle
  for (let i = 0; i < 80; i++) {
    const x = rand(0, 512);
    const y = rand(444, 510);
    const a = rand(.18, .62);
    ctx.strokeStyle = `rgba(255,255,255,${a})`;
    ctx.lineWidth = .6;
    ctx.beginPath();
    ctx.moveTo(x - 2, y);
    ctx.lineTo(x + 2, y);
    ctx.moveTo(x, y - 1.5);
    ctx.lineTo(x, y + 1.5);
    ctx.stroke();
  }

  // Gentle photographic vignette
  const vignette = ctx.createRadialGradient(256, 248, 180, 256, 256, 370);
  vignette.addColorStop(0, "rgba(21,41,48,0)");
  vignette.addColorStop(.75, "rgba(21,41,48,.015)");
  vignette.addColorStop(1, "rgba(20,39,47,.2)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  await new Promise(requestAnimationFrame);
}