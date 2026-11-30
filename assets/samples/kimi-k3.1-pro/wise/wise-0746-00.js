async function render(stage) {
  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.replaceChildren(canvas);

  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let seed = 918273;
  const rnd = () => {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const range = (a, b) => a + rnd() * (b - a);

  function softEllipse(x, y, rx, ry, inner, outer = "rgba(0,0,0,0)") {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, inner);
    g.addColorStop(1, outer);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function fur(path, box, count, palette, angleFn, minLen = 2, maxLen = 8) {
    ctx.save();
    ctx.clip(path);
    for (let i = 0; i < count; i++) {
      const x = box.x + rnd() * box.w;
      const y = box.y + rnd() * box.h;
      const len = range(minLen, maxLen);
      const a = angleFn(x, y) + range(-0.24, 0.24);
      const dx = Math.cos(a) * len;
      const dy = Math.sin(a) * len;
      ctx.globalAlpha = range(0.28, 0.9);
      ctx.strokeStyle = palette[(rnd() * palette.length) | 0];
      ctx.lineWidth = range(0.35, 1.05);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(
        x + dx * 0.48 + range(-0.8, 0.8),
        y + dy * 0.48 + range(-0.8, 0.8),
        x + dx,
        y + dy
      );
      ctx.stroke();
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  // Cold, softly lit winter atmosphere.
  let g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, "#718d9e");
  g.addColorStop(0.38, "#a9bdc7");
  g.addColorStop(0.7, "#d7e3e7");
  g.addColorStop(1, "#edf3f4");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  softEllipse(365, 74, 180, 150, "rgba(238,247,247,.30)");
  softEllipse(85, 188, 160, 190, "rgba(58,86,103,.10)");

  // Defocused distant ridges.
  ctx.save();
  ctx.filter = "blur(4px)";
  ctx.fillStyle = "rgba(100,127,139,.26)";
  ctx.beginPath();
  ctx.moveTo(-20, 290);
  ctx.lineTo(-20, 245);
  ctx.quadraticCurveTo(38, 207, 91, 241);
  ctx.quadraticCurveTo(146, 174, 211, 239);
  ctx.quadraticCurveTo(270, 199, 333, 242);
  ctx.quadraticCurveTo(413, 186, 535, 251);
  ctx.lineTo(535, 322);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "rgba(225,236,239,.58)";
  ctx.beginPath();
  ctx.moveTo(-20, 284);
  ctx.quadraticCurveTo(75, 247, 153, 278);
  ctx.quadraticCurveTo(250, 235, 336, 277);
  ctx.quadraticCurveTo(428, 238, 535, 275);
  ctx.lineTo(535, 334);
  ctx.lineTo(-20, 334);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  function pine(x, y, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x - 1, y - h * 0.68, 2, h * 0.7);
    for (let j = 0; j < 5; j++) {
      const yy = y - h + j * h * 0.14;
      const w = h * (0.12 + j * 0.045);
      ctx.beginPath();
      ctx.moveTo(x, yy);
      ctx.lineTo(x - w, yy + h * 0.36);
      ctx.quadraticCurveTo(x, yy + h * 0.29, x + w, yy + h * 0.36);
      ctx.closePath();
      ctx.fill();
    }
  }

  ctx.save();
  ctx.filter = "blur(2.2px)";
  const trees = [
    [20, 315, 112], [55, 309, 79], [94, 316, 124], [132, 310, 71],
    [386, 312, 87], [424, 318, 131], [469, 314, 98], [508, 321, 139]
  ];
  for (const [x, y, h] of trees) pine(x, y, h, "rgba(54,82,92,.22)");
  ctx.restore();

  // Snow field and drifting banks.
  g = ctx.createLinearGradient(0, 295, 0, 512);
  g.addColorStop(0, "#dbe7ea");
  g.addColorStop(0.5, "#edf3f4");
  g.addColorStop(1, "#cbdde4");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, 307);
  ctx.bezierCurveTo(97, 292, 157, 323, 245, 306);
  ctx.bezierCurveTo(341, 287, 419, 316, 512, 295);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,.53)";
  ctx.beginPath();
  ctx.moveTo(0, 349);
  ctx.bezierCurveTo(83, 322, 150, 365, 232, 342);
  ctx.bezierCurveTo(337, 313, 403, 356, 512, 328);
  ctx.lineTo(512, 387);
  ctx.bezierCurveTo(401, 369, 309, 389, 208, 375);
  ctx.bezierCurveTo(120, 362, 58, 385, 0, 372);
  ctx.closePath();
  ctx.fill();

  softEllipse(260, 440, 162, 28, "rgba(65,94,110,.23)");
  softEllipse(256, 447, 119, 17, "rgba(52,79,94,.16)");

  // Distant suspended snow.
  for (let i = 0; i < 115; i++) {
    const x = rnd() * 512;
    const y = rnd() * 340;
    const r = range(0.35, 1.45);
    ctx.globalAlpha = range(0.16, 0.56);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const whiteFur = [
    "rgba(255,255,255,.62)",
    "rgba(246,250,248,.52)",
    "rgba(153,176,184,.19)",
    "rgba(104,137,151,.12)",
    "rgba(222,231,230,.48)"
  ];

  // Long, heavy tail curling around the seated fox.
  const tail = new Path2D();
  tail.moveTo(320, 357);
  tail.bezierCurveTo(283, 365, 258, 385, 221, 389);
  tail.bezierCurveTo(183, 393, 161, 372, 139, 353);
  tail.bezierCurveTo(117, 334, 89, 333, 68, 349);
  tail.bezierCurveTo(44, 367, 41, 391, 57, 414);
  tail.bezierCurveTo(80, 446, 135, 456, 188, 447);
  tail.bezierCurveTo(242, 439, 282, 412, 321, 387);
  tail.closePath();

  ctx.save();
  ctx.shadowColor = "rgba(48,72,84,.28)";
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 8;
  g = ctx.createLinearGradient(70, 343, 196, 453);
  g.addColorStop(0, "#f9fbfa");
  g.addColorStop(0.35, "#e8efef");
  g.addColorStop(0.72, "#c5d5da");
  g.addColorStop(1, "#9fb6c0");
  ctx.fillStyle = g;
  ctx.fill(tail);
  ctx.restore();

  ctx.save();
  ctx.clip(tail);
  softEllipse(101, 359, 98, 57, "rgba(255,255,255,.65)");
  softEllipse(220, 445, 150, 42, "rgba(75,108,123,.16)");
  ctx.restore();
  fur(tail, { x: 40, y: 330, w: 290, h: 130 }, 1900, whiteFur,
    (x, y) => Math.PI + (y - 390) * 0.004 + (x - 170) * 0.0015, 3, 11);

  // Wispy tail contour.
  for (let i = 0; i < 170; i++) {
    const t = rnd();
    const x = 56 + t * 167;
    const y = 414 + 31 * Math.sin(t * Math.PI) + range(-2, 3);
    ctx.strokeStyle = rnd() > 0.45 ? "rgba(244,249,248,.65)" : "rgba(124,151,161,.22)";
    ctx.lineWidth = range(0.4, 0.9);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x - 3, y + 4, x - range(3, 10), y + range(3, 8));
    ctx.stroke();
  }

  // Main body.
  const body = new Path2D();
  body.moveTo(228, 244);
  body.bezierCurveTo(201, 256, 184, 291, 179, 337);
  body.bezierCurveTo(174, 379, 183, 414, 207, 431);
  body.bezierCurveTo(235, 450, 301, 448, 329, 425);
  body.bezierCurveTo(351, 406, 352, 367, 343, 326);
  body.bezierCurveTo(334, 283, 312, 255, 286, 245);
  body.bezierCurveTo(267, 237, 246, 237, 228, 244);
  body.closePath();

  ctx.save();
  ctx.shadowColor = "rgba(52,77,89,.22)";
  ctx.shadowBlur = 13;
  ctx.shadowOffsetY = 5;
  g = ctx.createRadialGradient(222, 275, 15, 275, 353, 155);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.4, "#edf2f0");
  g.addColorStop(0.76, "#ccdadd");
  g.addColorStop(1, "#9eb4be");
  ctx.fillStyle = g;
  ctx.fill(body);
  ctx.restore();

  ctx.save();
  ctx.clip(body);
  softEllipse(328, 356, 55, 117, "rgba(79,111,126,.17)");
  softEllipse(214, 292, 50, 104, "rgba(255,255,255,.40)");
  ctx.restore();
  fur(body, { x: 174, y: 239, w: 180, h: 208 }, 2100, whiteFur,
    (x, y) => Math.PI / 2 + (x - 260) * 0.004, 2, 9);

  // Rounded hindquarters.
  const haunch = new Path2D();
  haunch.moveTo(296, 336);
  haunch.bezierCurveTo(331, 329, 350, 356, 345, 391);
  haunch.bezierCurveTo(342, 420, 323, 435, 293, 431);
  haunch.bezierCurveTo(278, 411, 280, 360, 296, 336);
  haunch.closePath();
  g = ctx.createLinearGradient(285, 341, 346, 419);
  g.addColorStop(0, "rgba(239,244,242,.72)");
  g.addColorStop(1, "rgba(157,180,189,.72)");
  ctx.fillStyle = g;
  ctx.fill(haunch);
  fur(haunch, { x: 280, y: 332, w: 70, h: 104 }, 520, whiteFur,
    () => Math.PI / 2 + 0.18, 2, 7);

  // Bright layered chest ruff.
  const chest = new Path2D();
  chest.moveTo(216, 252);
  chest.bezierCurveTo(198, 278, 202, 312, 213, 337);
  chest.lineTo(207, 353);
  chest.lineTo(222, 349);
  chest.lineTo(220, 369);
  chest.lineTo(236, 359);
  chest.bezierCurveTo(243, 380, 272, 382, 282, 359);
  chest.lineTo(297, 370);
  chest.lineTo(295, 349);
  chest.lineTo(310, 353);
  chest.lineTo(303, 334);
  chest.bezierCurveTo(316, 300, 307, 269, 291, 250);
  chest.closePath();
  g = ctx.createRadialGradient(246, 270, 8, 257, 321, 94);
  g.addColorStop(0, "rgba(255,255,255,.96)");
  g.addColorStop(0.65, "rgba(237,242,239,.70)");
  g.addColorStop(1, "rgba(176,196,202,.18)");
  ctx.fillStyle = g;
  ctx.fill(chest);
  fur(chest, { x: 199, y: 250, w: 114, h: 130 }, 850, whiteFur,
    x => Math.PI / 2 + (x - 256) * 0.005, 3, 10);

  // Forelegs and soft paws.
  const leftLeg = new Path2D();
  leftLeg.moveTo(216, 333);
  leftLeg.bezierCurveTo(208, 365, 205, 410, 210, 434);
  leftLeg.bezierCurveTo(214, 448, 244, 450, 251, 438);
  leftLeg.bezierCurveTo(253, 412, 246, 369, 248, 342);
  leftLeg.closePath();
  const rightLeg = new Path2D();
  rightLeg.moveTo(268, 340);
  rightLeg.bezierCurveTo(270, 374, 263, 415, 267, 438);
  rightLeg.bezierCurveTo(274, 450, 305, 447, 309, 434);
  rightLeg.bezierCurveTo(312, 402, 303, 361, 298, 333);
  rightLeg.closePath();

  for (const leg of [leftLeg, rightLeg]) {
    g = ctx.createLinearGradient(210, 347, 305, 442);
    g.addColorStop(0, "#f6f8f5");
    g.addColorStop(0.65, "#e2eae9");
    g.addColorStop(1, "#b7cbd2");
    ctx.fillStyle = g;
    ctx.fill(leg);
    fur(leg, { x: 202, y: 335, w: 112, h: 112 }, 470, whiteFur,
      () => Math.PI / 2, 2, 7);
  }

  ctx.strokeStyle = "rgba(93,122,135,.22)";
  ctx.lineWidth = 1;
  for (const x of [221, 232, 281, 292]) {
    ctx.beginPath();
    ctx.moveTo(x, 435);
    ctx.quadraticCurveTo(x - 1, 440, x + 1, 443);
    ctx.stroke();
  }

  // Ears behind the head.
  const leftEar = new Path2D();
  leftEar.moveTo(209, 156);
  leftEar.bezierCurveTo(193, 143, 181, 111, 184, 88);
  leftEar.bezierCurveTo(186, 73, 194, 67, 204, 77);
  leftEar.bezierCurveTo(224, 94, 236, 120, 234, 145);
  leftEar.closePath();
  const rightEar = new Path2D();
  rightEar.moveTo(281, 143);
  rightEar.bezierCurveTo(281, 116, 293, 88, 310, 75);
  rightEar.bezierCurveTo(320, 67, 327, 77, 327, 91);
  rightEar.bezierCurveTo(327, 117, 316, 143, 305, 156);
  rightEar.closePath();

  for (const ear of [leftEar, rightEar]) {
    g = ctx.createLinearGradient(185, 72, 319, 157);
    g.addColorStop(0, "#fafbf8");
    g.addColorStop(0.55, "#e2eae8");
    g.addColorStop(1, "#a9bec5");
    ctx.fillStyle = g;
    ctx.fill(ear);
  }
  fur(leftEar, { x: 180, y: 69, w: 59, h: 91 }, 420, whiteFur,
    () => -Math.PI / 2 + 0.15, 2, 6);
  fur(rightEar, { x: 278, y: 68, w: 53, h: 91 }, 420, whiteFur,
    () => -Math.PI / 2 - 0.15, 2, 6);

  const innerLeft = new Path2D();
  innerLeft.moveTo(196, 86);
  innerLeft.bezierCurveTo(193, 102, 202, 128, 215, 140);
  innerLeft.bezierCurveTo(222, 120, 211, 96, 196, 86);
  innerLeft.closePath();
  const innerRight = new Path2D();
  innerRight.moveTo(315, 85);
  innerRight.bezierCurveTo(319, 103, 310, 130, 298, 141);
  innerRight.bezierCurveTo(292, 119, 302, 95, 315, 85);
  innerRight.closePath();
  g = ctx.createLinearGradient(0, 85, 0, 142);
  g.addColorStop(0, "rgba(116,127,130,.62)");
  g.addColorStop(0.55, "rgba(160,157,151,.48)");
  g.addColorStop(1, "rgba(218,225,221,.08)");
  ctx.fillStyle = g;
  ctx.fill(innerLeft);
  ctx.fill(innerRight);

  // Broad fox head with naturally tufted cheeks.
  const head = new Path2D();
  head.moveTo(257, 128);
  head.bezierCurveTo(231, 126, 211, 137, 198, 153);
  head.bezierCurveTo(182, 162, 176, 179, 174, 194);
  head.lineTo(163, 204);
  head.lineTo(175, 210);
  head.lineTo(165, 221);
  head.lineTo(181, 224);
  head.bezierCurveTo(182, 245, 204, 259, 226, 264);
  head.bezierCurveTo(239, 271, 248, 273, 258, 272);
  head.bezierCurveTo(273, 273, 288, 267, 301, 262);
  head.bezierCurveTo(324, 255, 338, 240, 338, 224);
  head.lineTo(351, 219);
  head.lineTo(340, 211);
  head.lineTo(348, 202);
  head.lineTo(337, 197);
  head.bezierCurveTo(335, 177, 326, 160, 313, 151);
  head.bezierCurveTo(297, 135, 280, 127, 257, 128);
  head.closePath();

  ctx.save();
  ctx.shadowColor = "rgba(55,79,89,.20)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  g = ctx.createRadialGradient(242, 164, 8, 258, 211, 111);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.48, "#f1f4f0");
  g.addColorStop(0.8, "#d6e0df");
  g.addColorStop(1, "#a9bfc6");
  ctx.fillStyle = g;
  ctx.fill(head);
  ctx.restore();

  ctx.save();
  ctx.clip(head);
  softEllipse(179, 215, 45, 69, "rgba(80,111,124,.13)");
  softEllipse(335, 215, 42, 70, "rgba(76,107,121,.18)");
  softEllipse(256, 141, 65, 38, "rgba(255,255,255,.55)");
  ctx.restore();
  fur(head, { x: 160, y: 124, w: 194, h: 153 }, 1900, whiteFur,
    (x, y) => Math.atan2(y - 201, x - 257), 2, 8);

  // Subtle eye sockets and the tapered bridge of the muzzle.
  softEllipse(218, 190, 28, 20, "rgba(91,112,117,.17)");
  softEllipse(295, 190, 28, 20, "rgba(91,112,117,.18)");
  softEllipse(257, 201, 25, 46, "rgba(255,255,255,.68)");

  const muzzle = new Path2D();
  muzzle.moveTo(208, 220);
  muzzle.bezierCurveTo(220, 207, 241, 211, 257, 222);
  muzzle.bezierCurveTo(274, 210, 296, 208, 309, 220);
  muzzle.bezierCurveTo(309, 242, 285, 259, 258, 261);
  muzzle.bezierCurveTo(230, 259, 207, 242, 208, 220);
  muzzle.closePath();
  g = ctx.createRadialGradient(253, 223, 4, 257, 240, 58);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.62, "#f0f2ed");
  g.addColorStop(1, "rgba(190,204,205,.45)");
  ctx.fillStyle = g;
  ctx.fill(muzzle);
  fur(muzzle, { x: 205, y: 210, w: 107, h: 54 }, 430,
    ["rgba(255,255,255,.58)", "rgba(133,153,157,.16)", "rgba(218,224,218,.5)"],
    (x, y) => Math.atan2(y - 229, x - 257), 1.5, 5);

  // Almond-shaped eyes, dark but reflective.
  function eye(left) {
    const p = new Path2D();
    if (left) {
      p.moveTo(204, 191);
      p.quadraticCurveTo(218, 180, 233, 190);
      p.quadraticCurveTo(220, 201, 206, 196);
    } else {
      p.moveTo(281, 190);
      p.quadraticCurveTo(295, 180, 309, 191);
      p.lineTo(307, 196);
      p.quadraticCurveTo(293, 201, 281, 190);
    }
    p.closePath();
    ctx.fillStyle = "#273236";
    ctx.fill(p);

    const x = left ? 219 : 295;
    const iris = ctx.createRadialGradient(x - 2, 188, 1, x, 192, 8);
    iris.addColorStop(0, "#778483");
    iris.addColorStop(0.35, "#394443");
    iris.addColorStop(1, "#111a1d");
    ctx.fillStyle = iris;
    ctx.beginPath();
    ctx.ellipse(x, 191, 5.2, 6.3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#10191c";
    ctx.beginPath();
    ctx.ellipse(x, 192, 2.2, 4.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.9)";
    ctx.beginPath();
    ctx.arc(x - 1.8, 188.4, 1.35, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(57,72,75,.65)";
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    if (left) {
      ctx.moveTo(204, 191);
      ctx.quadraticCurveTo(218, 180, 233, 190);
    } else {
      ctx.moveTo(281, 190);
      ctx.quadraticCurveTo(295, 180, 309, 191);
    }
    ctx.stroke();
  }
  eye(true);
  eye(false);

  // White brows keep the expression gentle rather than cartoon-like.
  ctx.strokeStyle = "rgba(255,255,255,.72)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(202, 181);
  ctx.quadraticCurveTo(218, 174, 235, 182);
  ctx.moveTo(279, 182);
  ctx.quadraticCurveTo(296, 174, 311, 182);
  ctx.stroke();

  // Nose, philtrum and mouth.
  const nose = new Path2D();
  nose.moveTo(244, 224);
  nose.quadraticCurveTo(257, 217, 270, 224);
  nose.quadraticCurveTo(269, 233, 258, 238);
  nose.quadraticCurveTo(247, 234, 244, 224);
  nose.closePath();
  g = ctx.createRadialGradient(253, 222, 1, 258, 229, 16);
  g.addColorStop(0, "#647074");
  g.addColorStop(0.35, "#313c40");
  g.addColorStop(1, "#10191d");
  ctx.fillStyle = g;
  ctx.fill(nose);
  ctx.fillStyle = "rgba(255,255,255,.48)";
  ctx.beginPath();
  ctx.ellipse(252, 223.5, 3.2, 1.25, -0.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(62,76,78,.64)";
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.moveTo(258, 237);
  ctx.lineTo(258, 246);
  ctx.moveTo(258, 246);
  ctx.quadraticCurveTo(249, 251, 241, 246);
  ctx.moveTo(258, 246);
  ctx.quadraticCurveTo(267, 251, 276, 246);
  ctx.stroke();

  // Whisker follicles and almost transparent whiskers.
  ctx.fillStyle = "rgba(91,108,109,.32)";
  for (const [x, y] of [[230,232],[224,237],[235,239],[284,232],[291,237],[280,239]]) {
    ctx.beginPath();
    ctx.arc(x, y, 0.75, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = "rgba(100,119,122,.27)";
  ctx.lineWidth = 0.65;
  const whiskers = [
    [237, 234, 204, 226, 184, 228], [235, 239, 204, 240, 181, 248],
    [239, 243, 212, 252, 193, 260], [279, 234, 309, 226, 333, 229],
    [280, 239, 312, 239, 337, 248], [277, 244, 305, 252, 324, 261]
  ];
  for (const w of whiskers) {
    ctx.beginPath();
    ctx.moveTo(w[0], w[1]);
    ctx.quadraticCurveTo(w[2], w[3], w[4], w[5]);
    ctx.stroke();
  }

  // Individual guard hairs around ears and cheeks.
  for (let i = 0; i < 90; i++) {
    const side = rnd() < 0.5 ? -1 : 1;
    const x = 257 + side * range(75, 91);
    const y = range(180, 235);
    ctx.strokeStyle = "rgba(239,246,244,.58)";
    ctx.lineWidth = range(0.4, 0.8);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + side * range(3, 9), y + range(-3, 3));
    ctx.stroke();
  }

  // A little powder snow on the back and tail.
  for (let i = 0; i < 42; i++) {
    const x = range(75, 329);
    const y = range(349, 430);
    ctx.fillStyle = `rgba(255,255,255,${range(0.25, 0.72)})`;
    ctx.beginPath();
    ctx.arc(x, y, range(0.4, 1.25), 0, Math.PI * 2);
    ctx.fill();
  }

  // Foreground drift softly anchors the paws.
  g = ctx.createLinearGradient(0, 438, 0, 512);
  g.addColorStop(0, "rgba(246,250,250,.93)");
  g.addColorStop(0.4, "rgba(230,240,243,.92)");
  g.addColorStop(1, "#c8dce4");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, 464);
  ctx.bezierCurveTo(71, 446, 130, 467, 190, 451);
  ctx.bezierCurveTo(221, 443, 240, 446, 259, 449);
  ctx.bezierCurveTo(289, 443, 321, 445, 354, 452);
  ctx.bezierCurveTo(411, 464, 458, 444, 512, 455);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  softEllipse(248, 457, 123, 11, "rgba(107,139,153,.10)");

  // Crystalline sparks and a few near-camera flakes.
  for (let i = 0; i < 105; i++) {
    const x = rnd() * 512;
    const y = range(390, 512);
    const r = range(0.3, 1.15);
    ctx.fillStyle = `rgba(255,255,255,${range(0.25, 0.9)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 24; i++) {
    const x = rnd() * 512;
    const y = rnd() * 470;
    const r = range(1.1, 2.7);
    ctx.save();
    ctx.globalAlpha = range(0.28, 0.7);
    if (r > 2.1) ctx.filter = "blur(.65px)";
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Gentle photographic vignette.
  const vignette = ctx.createRadialGradient(256, 240, 175, 256, 250, 370);
  vignette.addColorStop(0, "rgba(20,43,56,0)");
  vignette.addColorStop(1, "rgba(20,43,56,.13)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}