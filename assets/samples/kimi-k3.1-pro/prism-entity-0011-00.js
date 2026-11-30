async function render(stage) {
  const canvas = document.createElement('canvas');
  const size = 512, scale = 2;
  canvas.width = size * scale;
  canvas.height = size * scale;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'A soft blush pink plush bunny with long floppy ears and a gentle expression');
  stage.replaceChildren(canvas);

  const ctx = canvas.getContext('2d');
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  let seed = 73421;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const pick = a => a[(rnd() * a.length) | 0];
  const ellipse = (x, y, rx, ry, color, blur = 0) => {
    ctx.save();
    if (blur) ctx.filter = `blur(${blur}px)`;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, '#faf6f2');
  bg.addColorStop(.62, '#f2e9e4');
  bg.addColorStop(1, '#e6d9d3');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  let glow = ctx.createRadialGradient(164, 88, 10, 164, 88, 350);
  glow.addColorStop(0, 'rgba(255,255,255,.82)');
  glow.addColorStop(.55, 'rgba(255,250,247,.2)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 512);

  ellipse(259, 463, 151, 25, 'rgba(91,58,58,.17)', 17);
  ellipse(256, 459, 115, 14, 'rgba(91,53,57,.15)', 8);

  const furColors = [
    'rgba(255,235,235,.22)', 'rgba(255,245,242,.18)',
    'rgba(250,215,218,.22)', 'rgba(178,107,120,.12)',
    'rgba(150,86,101,.09)', 'rgba(255,255,250,.14)',
    'rgba(212,143,153,.16)'
  ];

  function plush(path, box, gradient, count = 4200, flow = Math.PI / 2, shadow = true) {
    ctx.save();
    if (shadow) {
      ctx.shadowColor = 'rgba(91,49,59,.2)';
      ctx.shadowBlur = 11;
      ctx.shadowOffsetY = 6;
    }
    ctx.fillStyle = gradient;
    ctx.fill(path);
    ctx.restore();

    ctx.save();
    ctx.clip(path);
    ctx.fillStyle = gradient;
    ctx.fillRect(box[0] - 3, box[1] - 3, box[2] - box[0] + 6, box[3] - box[1] + 6);

    for (let i = 0; i < 150; i++) {
      const x = box[0] + rnd() * (box[2] - box[0]);
      const y = box[1] + rnd() * (box[3] - box[1]);
      ctx.fillStyle = rnd() > .45 ? 'rgba(255,239,238,.025)' : 'rgba(135,74,89,.022)';
      ctx.beginPath();
      ctx.ellipse(x, y, 3 + rnd() * 10, 2 + rnd() * 7, rnd() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < count; i++) {
      const x = box[0] + rnd() * (box[2] - box[0]);
      const y = box[1] + rnd() * (box[3] - box[1]);
      const len = .8 + rnd() * 3.7;
      const a = flow + (rnd() - .5) * 2.15;
      ctx.strokeStyle = pick(furColors);
      ctx.lineWidth = .28 + rnd() * .55;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(
        x + Math.cos(a + .3) * len * .45,
        y + Math.sin(a + .3) * len * .45,
        x + Math.cos(a) * len,
        y + Math.sin(a) * len
      );
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = 'rgba(255,238,238,.25)';
    ctx.lineWidth = 2.4;
    ctx.stroke(path);
    ctx.strokeStyle = 'rgba(139,81,94,.08)';
    ctx.lineWidth = .65;
    ctx.stroke(path);
    ctx.restore();
  }

  function linear(x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }

  // Long, velvety ears behind the head.
  const leftEar = new Path2D();
  leftEar.moveTo(190, 177);
  leftEar.bezierCurveTo(165, 172, 143, 139, 132, 99);
  leftEar.bezierCurveTo(122, 61, 129, 34, 148, 29);
  leftEar.bezierCurveTo(169, 23, 180, 50, 184, 82);
  leftEar.bezierCurveTo(189, 118, 202, 149, 190, 177);
  leftEar.closePath();

  plush(leftEar, [121, 25, 201, 179], linear(126, 37, 197, 170, [
    [0, '#f6cdd0'], [.32, '#efbdc3'], [.72, '#dfa2ad'], [1, '#c98594']
  ]), 3800, 1.45);

  const leftInner = new Path2D();
  leftInner.moveTo(151, 48);
  leftInner.bezierCurveTo(139, 60, 142, 91, 153, 119);
  leftInner.bezierCurveTo(161, 140, 174, 154, 181, 153);
  leftInner.bezierCurveTo(183, 128, 174, 80, 163, 57);
  leftInner.bezierCurveTo(159, 49, 155, 46, 151, 48);
  leftInner.closePath();
  plush(leftInner, [140, 46, 184, 155], linear(145, 49, 177, 150, [
    [0, '#eeb7c1'], [.48, '#e5a3b1'], [1, 'rgba(211,137,153,.35)']
  ]), 1100, 1.4, false);

  const rightEar = new Path2D();
  rightEar.moveTo(286, 169);
  rightEar.bezierCurveTo(287, 135, 294, 91, 314, 59);
  rightEar.bezierCurveTo(328, 36, 348, 34, 358, 50);
  rightEar.bezierCurveTo(372, 72, 350, 106, 338, 129);
  rightEar.bezierCurveTo(328, 149, 330, 168, 319, 179);
  rightEar.bezierCurveTo(305, 181, 294, 177, 286, 169);
  rightEar.closePath();

  plush(rightEar, [284, 34, 365, 182], linear(303, 45, 348, 172, [
    [0, '#f5c9ce'], [.38, '#eeb9c1'], [.75, '#dc9eaa'], [1, '#c77f90']
  ]), 3700, 1.85);

  const rightInner = new Path2D();
  rightInner.moveTo(338, 54);
  rightInner.bezierCurveTo(351, 54, 351, 70, 342, 91);
  rightInner.bezierCurveTo(331, 117, 319, 143, 307, 153);
  rightInner.bezierCurveTo(305, 127, 314, 86, 327, 63);
  rightInner.bezierCurveTo(331, 57, 335, 54, 338, 54);
  rightInner.closePath();
  plush(rightInner, [304, 51, 353, 155], linear(344, 55, 310, 153, [
    [0, '#efb5c0'], [.5, '#e5a1b0'], [1, 'rgba(207,129,148,.3)']
  ]), 1050, 1.9, false);

  // Rounded pear-shaped body.
  const body = new Path2D();
  body.moveTo(256, 254);
  body.bezierCurveTo(192, 247, 155, 283, 148, 345);
  body.bezierCurveTo(139, 414, 177, 458, 253, 462);
  body.bezierCurveTo(330, 466, 371, 421, 363, 350);
  body.bezierCurveTo(357, 287, 321, 249, 256, 254);
  body.closePath();

  plush(body, [143, 250, 368, 465], linear(161, 268, 354, 452, [
    [0, '#efbcc2'], [.34, '#e8afb7'], [.7, '#d99aa6'], [1, '#bd7889']
  ]), 6800, 1.55);

  ctx.save();
  ctx.clip(body);
  const belly = ctx.createRadialGradient(222, 326, 5, 246, 356, 125);
  belly.addColorStop(0, 'rgba(255,225,225,.23)');
  belly.addColorStop(.65, 'rgba(255,220,222,.06)');
  belly.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = belly;
  ctx.fillRect(140, 250, 230, 220);
  ctx.restore();

  // Soft, splayed feet.
  const leftFoot = new Path2D();
  leftFoot.moveTo(205, 383);
  leftFoot.bezierCurveTo(172, 375, 127, 390, 108, 417);
  leftFoot.bezierCurveTo(88, 446, 113, 470, 153, 472);
  leftFoot.bezierCurveTo(191, 474, 224, 458, 231, 433);
  leftFoot.bezierCurveTo(237, 411, 225, 390, 205, 383);
  leftFoot.closePath();

  plush(leftFoot, [96, 378, 234, 475], linear(113, 394, 217, 465, [
    [0, '#f0bec4'], [.45, '#e4aab4'], [.8, '#d394a2'], [1, '#bc7688']
  ]), 3900, 2.6);

  const rightFoot = new Path2D();
  rightFoot.moveTo(307, 383);
  rightFoot.bezierCurveTo(340, 375, 385, 390, 404, 417);
  rightFoot.bezierCurveTo(424, 446, 399, 470, 359, 472);
  rightFoot.bezierCurveTo(321, 474, 288, 458, 281, 433);
  rightFoot.bezierCurveTo(275, 411, 287, 390, 307, 383);
  rightFoot.closePath();

  plush(rightFoot, [278, 378, 416, 475], linear(291, 390, 404, 464, [
    [0, '#e9b2bc'], [.42, '#dfa3af'], [.8, '#cd8b9b'], [1, '#b87082']
  ]), 3900, .55);

  // A little contact shading beneath the body and arms.
  ellipse(256, 431, 56, 17, 'rgba(119,65,79,.09)', 10);

  const leftArm = new Path2D();
  leftArm.moveTo(173, 274);
  leftArm.bezierCurveTo(145, 275, 131, 307, 132, 347);
  leftArm.bezierCurveTo(132, 384, 143, 413, 165, 414);
  leftArm.bezierCurveTo(188, 415, 197, 391, 193, 359);
  leftArm.bezierCurveTo(190, 325, 197, 287, 173, 274);
  leftArm.closePath();

  plush(leftArm, [128, 270, 198, 417], linear(139, 284, 190, 410, [
    [0, '#f0bdc3'], [.5, '#e4a8b3'], [1, '#c78394']
  ]), 3300, 1.7);

  const rightArm = new Path2D();
  rightArm.moveTo(339, 274);
  rightArm.bezierCurveTo(367, 275, 381, 307, 380, 347);
  rightArm.bezierCurveTo(380, 384, 369, 413, 347, 414);
  rightArm.bezierCurveTo(324, 415, 315, 391, 319, 359);
  rightArm.bezierCurveTo(322, 325, 315, 287, 339, 274);
  rightArm.closePath();

  plush(rightArm, [314, 270, 384, 417], linear(326, 282, 375, 409, [
    [0, '#e8afb9'], [.5, '#db9ca9'], [1, '#bc7789']
  ]), 3300, 1.4);

  // Head: broad cheeks, a slightly flattened crown, and an ultra-soft nap.
  ellipse(256, 320, 92, 16, 'rgba(105,56,69,.15)', 10);

  const head = new Path2D();
  head.moveTo(256, 141);
  head.bezierCurveTo(194, 136, 151, 158, 138, 204);
  head.bezierCurveTo(122, 256, 144, 302, 190, 324);
  head.bezierCurveTo(230, 344, 284, 345, 325, 326);
  head.bezierCurveTo(369, 305, 389, 259, 376, 209);
  head.bezierCurveTo(364, 161, 320, 137, 256, 141);
  head.closePath();

  const headGradient = ctx.createRadialGradient(202, 174, 12, 267, 252, 177);
  headGradient.addColorStop(0, '#f8d2d3');
  headGradient.addColorStop(.38, '#f0c0c5');
  headGradient.addColorStop(.72, '#e3a8b3');
  headGradient.addColorStop(1, '#ca8495');
  plush(head, [130, 137, 382, 340], headGradient, 9800, 1.48);

  ctx.save();
  ctx.clip(head);

  let cheek = ctx.createRadialGradient(171, 268, 1, 171, 268, 47);
  cheek.addColorStop(0, 'rgba(218,120,139,.13)');
  cheek.addColorStop(1, 'rgba(218,120,139,0)');
  ctx.fillStyle = cheek;
  ctx.fillRect(124, 221, 96, 96);

  cheek = ctx.createRadialGradient(340, 268, 1, 340, 268, 47);
  cheek.addColorStop(0, 'rgba(207,108,130,.11)');
  cheek.addColorStop(1, 'rgba(207,108,130,0)');
  ctx.fillStyle = cheek;
  ctx.fillRect(292, 221, 96, 96);

  const muzzle = ctx.createRadialGradient(246, 256, 2, 256, 273, 63);
  muzzle.addColorStop(0, 'rgba(255,228,228,.2)');
  muzzle.addColorStop(.7, 'rgba(255,224,226,.055)');
  muzzle.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = muzzle;
  ctx.fillRect(190, 215, 132, 112);

  // Short facial fibers retain the plush texture around the features.
  for (let i = 0; i < 850; i++) {
    const x = 157 + rnd() * 198;
    const y = 177 + rnd() * 137;
    ctx.strokeStyle = pick(furColors);
    ctx.lineWidth = .35;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rnd() - .5) * 2.5, y + 1 + rnd() * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Subtle eye sockets.
  ellipse(207, 232, 13, 11, 'rgba(128,70,83,.10)', 4);
  ellipse(305, 232, 13, 11, 'rgba(128,70,83,.10)', 4);

  function eye(x, y) {
    ctx.save();
    ctx.shadowColor = 'rgba(74,38,43,.28)';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetY = 1.5;
    const g = ctx.createRadialGradient(x - 2.5, y - 3, .5, x, y, 8);
    g.addColorStop(0, '#766064');
    g.addColorStop(.25, '#35282b');
    g.addColorStop(.75, '#1e1719');
    g.addColorStop(1, '#100c0e');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, 6.4, 7.4, -.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = 'rgba(255,255,252,.88)';
    ctx.beginPath();
    ctx.ellipse(x - 2, y - 2.8, 1.65, 1.9, -.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,236,235,.25)';
    ctx.beginPath();
    ctx.arc(x + 2.2, y + 2.7, .85, 0, Math.PI * 2);
    ctx.fill();
  }
  eye(207, 231);
  eye(305, 231);

  // Small embroidered nose and a quiet, smiling mouth.
  ctx.save();
  ctx.shadowColor = 'rgba(105,55,67,.16)';
  ctx.shadowBlur = 2;
  ctx.shadowOffsetY = 1;
  const nose = new Path2D();
  nose.moveTo(246, 254);
  nose.quadraticCurveTo(256, 249.5, 266, 254);
  nose.quadraticCurveTo(264.5, 261.5, 256, 266);
  nose.quadraticCurveTo(247.5, 261.5, 246, 254);
  nose.closePath();
  const ng = linear(248, 251, 260, 266, [
    [0, '#cb8c98'], [.5, '#b87584'], [1, '#9f606f']
  ]);
  ctx.fillStyle = ng;
  ctx.fill(nose);
  ctx.restore();

  ctx.strokeStyle = 'rgba(255,211,215,.35)';
  ctx.lineWidth = .7;
  ctx.beginPath();
  ctx.moveTo(249, 254);
  ctx.quadraticCurveTo(256, 252, 263, 254);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(126,72,84,.7)';
  ctx.lineWidth = 1.45;
  ctx.beginPath();
  ctx.moveTo(256, 265);
  ctx.bezierCurveTo(256, 270, 256, 273, 255, 275);
  ctx.moveTo(255, 275);
  ctx.bezierCurveTo(250, 280, 242, 279, 238, 275);
  ctx.moveTo(255, 275);
  ctx.bezierCurveTo(260, 280, 268, 279, 272, 275);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255,224,225,.25)';
  ctx.lineWidth = .65;
  ctx.beginPath();
  ctx.moveTo(239, 277);
  ctx.quadraticCurveTo(246, 282, 254, 277);
  ctx.moveTo(257, 277);
  ctx.quadraticCurveTo(265, 282, 271, 277);
  ctx.stroke();

  // Delicate seam impressions on the paws, kept almost invisible in the fur.
  ctx.strokeStyle = 'rgba(125,69,84,.12)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(158, 395);
  ctx.bezierCurveTo(164, 399, 170, 399, 176, 396);
  ctx.moveTo(336, 396);
  ctx.bezierCurveTo(342, 399, 348, 399, 354, 395);
  ctx.stroke();

  // Fine halo fibers catch the studio light without making a hard outline.
  ctx.save();
  ctx.globalAlpha = .24;
  ctx.strokeStyle = '#fff0ef';
  ctx.lineWidth = .55;
  for (let i = 0; i < 170; i++) {
    const side = rnd() > .5 ? 1 : -1;
    const y = 170 + rnd() * 145;
    const x = side < 0
      ? 137 - 10 * Math.sin((y - 170) / 145 * Math.PI)
      : 375 + 10 * Math.sin((y - 170) / 145 * Math.PI);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + side * (1 + rnd() * 2.5), y + (rnd() - .5) * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Very light photographic grain and vignette.
  for (let i = 0; i < 5000; i++) {
    const v = rnd() > .5 ? 255 : 90;
    ctx.fillStyle = `rgba(${v},${v},${v},${.008 + rnd() * .009})`;
    ctx.fillRect(rnd() * 512, rnd() * 512, .65, .65);
  }
  const vignette = ctx.createRadialGradient(256, 235, 180, 256, 245, 380);
  vignette.addColorStop(0, 'rgba(92,57,53,0)');
  vignette.addColorStop(1, 'rgba(92,57,53,.075)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}