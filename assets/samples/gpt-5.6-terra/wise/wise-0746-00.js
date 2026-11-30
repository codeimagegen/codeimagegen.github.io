async function render(stage) {
  const size = 512;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const canvas = document.createElement("canvas");
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  canvas.style.background = "#cdd8df";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 928347;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const rr = (a, b) => a + (b - a) * rand();

  function path(points) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) {
      const p = points[i];
      if (p.length === 2) ctx.lineTo(p[0], p[1]);
      else ctx.quadraticCurveTo(p[0], p[1], p[2], p[3]);
    }
    ctx.closePath();
  }

  function ellipse(x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function strokeLine(x1, y1, x2, y2, color, width) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, "#aebfca");
  sky.addColorStop(0.45, "#dce5e8");
  sky.addColorStop(1, "#edf3f4");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  const haze = ctx.createRadialGradient(250, 135, 10, 255, 180, 320);
  haze.addColorStop(0, "rgba(255,255,255,.57)");
  haze.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 55; i++) {
    const y = rr(90, 325);
    const x = rr(-40, 500);
    const w = rr(25, 110);
    const h = rr(1, 5);
    const g = ctx.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0, "rgba(100,125,139,0)");
    g.addColorStop(0.5, `rgba(108,132,145,${rr(.025, .10)})`);
    g.addColorStop(1, "rgba(100,125,139,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
  }

  ctx.fillStyle = "#edf4f5";
  ctx.beginPath();
  ctx.moveTo(0, 287);
  ctx.quadraticCurveTo(80, 265, 154, 285);
  ctx.quadraticCurveTo(227, 307, 317, 272);
  ctx.quadraticCurveTo(413, 250, 512, 285);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.fill();

  for (let i = 0; i < 210; i++) {
    const x = rr(0, 512);
    const y = rr(280, 512);
    const r = rr(.35, 2.6);
    ctx.fillStyle = `rgba(114,142,157,${rr(.03, .17)})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r * rr(1, 3.5), r * .35, rr(-.2, .2), 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 120; i++) {
    const x = rr(0, 512), y = rr(0, 370);
    const r = rr(.35, 2.2);
    ctx.fillStyle = `rgba(255,255,255,${rr(.18,.7)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.save();
  ctx.filter = "blur(11px)";
  ellipse(274, 437, 163, 35, "rgba(83,110,125,.19)");
  ellipse(204, 402, 91, 25, "rgba(88,111,125,.11)");
  ctx.restore();

  const bodyPath = [
    [179, 348], [163, 321, 168, 291], [188, 273, 208, 265],
    [232, 252, 266, 255], [303, 260, 334, 283],
    [361, 309, 369, 351], [361, 390, 342, 415],
    [301, 437, 238, 431], [194, 417, 176, 389],
    [173, 359, 179, 348]
  ];
  path(bodyPath);
  const bodyGrad = ctx.createLinearGradient(170, 265, 365, 430);
  bodyGrad.addColorStop(0, "#f9fbfa");
  bodyGrad.addColorStop(.32, "#dce3e4");
  bodyGrad.addColorStop(.62, "#f7f9f7");
  bodyGrad.addColorStop(1, "#b9c7cb");
  ctx.fillStyle = bodyGrad;
  ctx.fill();

  ctx.save();
  path(bodyPath);
  ctx.clip();
  for (let i = 0; i < 520; i++) {
    const x = rr(164, 372), y = rr(257, 429);
    const dx = rr(-9, 12), dy = rr(8, 28);
    const alpha = rr(.05, .24);
    const tone = rand() < .56 ? `rgba(255,255,255,${alpha})` : `rgba(102,124,136,${alpha * .6})`;
    strokeLine(x, y, x + dx, y + dy, tone, rr(.35, 1.25));
  }
  ctx.restore();

  const tailPath = [
    [137, 394], [118, 368, 122, 341], [142, 322, 175, 324],
    [209, 335, 242, 365], [279, 385, 330, 394],
    [376, 397, 407, 413], [423, 435, 411, 456],
    [389, 474, 349, 480], [292, 478, 243, 470],
    [191, 468, 157, 454], [134, 433, 137, 394]
  ];
  path(tailPath);
  const tailGrad = ctx.createLinearGradient(130, 340, 420, 475);
  tailGrad.addColorStop(0, "#adbfc5");
  tailGrad.addColorStop(.23, "#f9faf8");
  tailGrad.addColorStop(.67, "#eef3f1");
  tailGrad.addColorStop(1, "#819ca7");
  ctx.fillStyle = tailGrad;
  ctx.fill();

  ctx.save();
  path(tailPath);
  ctx.clip();
  for (let i = 0; i < 880; i++) {
    const x = rr(119, 425), y = rr(321, 480);
    const direction = x < 255 ? rr(-18, 10) : rr(5, 30);
    const tone = rand() < .58
      ? `rgba(255,255,255,${rr(.10,.46)})`
      : `rgba(84,111,124,${rr(.04,.19)})`;
    strokeLine(x, y, x + direction, y + rr(2, 15), tone, rr(.35, 1.45));
  }
  ctx.restore();

  ctx.save();
  ctx.filter = "blur(3px)";
  ellipse(393, 440, 27, 21, "rgba(56,78,88,.19)");
  ctx.restore();

  const headPath = [
    [174, 267], [164, 216, 174, 164], [198, 123, 223, 159],
    [246, 144, 269, 144], [296, 112, 320, 108],
    [322, 160, 339, 191], [344, 229, 329, 272],
    [302, 304, 260, 318], [214, 309, 186, 286],
    [174, 267]
  ];
  path(headPath);
  const headGrad = ctx.createRadialGradient(257, 192, 20, 253, 220, 135);
  headGrad.addColorStop(0, "#ffffff");
  headGrad.addColorStop(.38, "#f4f6f4");
  headGrad.addColorStop(.72, "#c0ced1");
  headGrad.addColorStop(1, "#849fac");
  ctx.fillStyle = headGrad;
  ctx.fill();

  ctx.save();
  path(headPath);
  ctx.clip();

  const cheekL = ctx.createRadialGradient(206, 244, 4, 207, 246, 64);
  cheekL.addColorStop(0, "rgba(255,255,255,.98)");
  cheekL.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = cheekL;
  ctx.fillRect(145, 187, 145, 125);

  const cheekR = ctx.createRadialGradient(306, 245, 5, 306, 243, 61);
  cheekR.addColorStop(0, "rgba(255,255,255,.94)");
  cheekR.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = cheekR;
  ctx.fillRect(245, 186, 110, 128);

  for (let i = 0; i < 1050; i++) {
    const x = rr(157, 346), y = rr(111, 313);
    const dx = (x - 255) * rr(.015, .065) + rr(-5, 5);
    const dy = rr(2, 14);
    let col;
    const edge = Math.abs(x - 255) / 98 + Math.abs(y - 215) / 115;
    if (rand() < .58) col = `rgba(255,255,255,${rr(.10,.45)})`;
    else col = `rgba(91,116,129,${rr(.035,.22) * Math.min(1.2, edge)})`;
    strokeLine(x, y, x + dx, y + dy, col, rr(.28, 1.15));
  }
  ctx.restore();

  const earL = [[177, 185], [181, 133], [198, 123], [224, 165], [215, 195]];
  path(earL);
  ctx.fillStyle = "#9baeb6";
  ctx.fill();
  path([[184, 174], [188, 142], [198, 139], [216, 169], [207, 185]]);
  const earl = ctx.createLinearGradient(187, 137, 215, 190);
  earl.addColorStop(0, "#556e7c");
  earl.addColorStop(.55, "#8298a2");
  earl.addColorStop(1, "#e8eeeb");
  ctx.fillStyle = earl;
  ctx.fill();

  const earR = [[282, 158], [302, 111], [320, 108], [322, 165], [311, 194]];
  path(earR);
  ctx.fillStyle = "#91a7b0";
  ctx.fill();
  path([[293, 157], [305, 122], [315, 119], [315, 163], [306, 181]]);
  const earr = ctx.createLinearGradient(300, 121, 312, 183);
  earr.addColorStop(0, "#405b69");
  earr.addColorStop(.62, "#7d949d");
  earr.addColorStop(1, "#e7ece9");
  ctx.fillStyle = earr;
  ctx.fill();

  ctx.save();
  path(headPath);
  ctx.clip();
  for (let i = 0; i < 280; i++) {
    const x = rr(160, 341), y = rr(112, 300);
    strokeLine(x, y, x + rr(-3, 4), y + rr(5, 15),
      `rgba(255,255,255,${rr(.12,.36)})`, rr(.3, 1));
  }
  ctx.restore();

  const faceShadow = ctx.createLinearGradient(205, 192, 310, 282);
  faceShadow.addColorStop(0, "rgba(137,157,165,.20)");
  faceShadow.addColorStop(.4, "rgba(255,255,255,0)");
  faceShadow.addColorStop(1, "rgba(94,118,129,.17)");
  ctx.fillStyle = faceShadow;
  ctx.beginPath();
  ctx.ellipse(258, 229, 69, 76, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(105,127,138,.23)";
  ctx.beginPath();
  ctx.moveTo(247, 192);
  ctx.quadraticCurveTo(258, 211, 254, 239);
  ctx.quadraticCurveTo(251, 255, 240, 271);
  ctx.quadraticCurveTo(258, 261, 276, 273);
  ctx.quadraticCurveTo(264, 247, 269, 218);
  ctx.quadraticCurveTo(269, 199, 258, 189);
  ctx.fill();

  function eye(x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(x < 255 ? -.12 : .12);
    const eg = ctx.createRadialGradient(-2, -2, 1, 0, 0, 13);
    eg.addColorStop(0, "#728995");
    eg.addColorStop(.25, "#1d303b");
    eg.addColorStop(.75, "#081218");
    eg.addColorStop(1, "#020609");
    ctx.fillStyle = eg;
    ctx.beginPath();
    ctx.ellipse(0, 0, 10.5, 8.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.92)";
    ctx.beginPath();
    ctx.ellipse(-3.1, -3.1, 2.2, 1.65, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  eye(220, 220);
  eye(296, 220);

  ctx.lineCap = "round";
  strokeLine(205, 210, 226, 205, "rgba(63,84,95,.55)", 1.4);
  strokeLine(286, 205, 307, 210, "rgba(63,84,95,.55)", 1.4);

  ctx.beginPath();
  ctx.moveTo(243, 263);
  ctx.quadraticCurveTo(257, 252, 273, 263);
  ctx.quadraticCurveTo(269, 279, 258, 281);
  ctx.quadraticCurveTo(246, 278, 243, 263);
  const nose = ctx.createRadialGradient(253, 259, 1, 258, 268, 16);
  nose.addColorStop(0, "#9bacb1");
  nose.addColorStop(.24, "#3a4a50");
  nose.addColorStop(1, "#071014");
  ctx.fillStyle = nose;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(258, 278);
  ctx.quadraticCurveTo(258, 288, 251, 292);
  ctx.moveTo(258, 288);
  ctx.quadraticCurveTo(266, 293, 272, 290);
  ctx.strokeStyle = "rgba(42,58,65,.72)";
  ctx.lineWidth = 1.15;
  ctx.stroke();

  for (let i = 0; i < 95; i++) {
    const side = rand() < .5 ? -1 : 1;
    const x = 252 + side * rr(5, 27);
    const y = rr(269, 288);
    strokeLine(x, y, x + side * rr(8, 28), y + rr(-5, 7), `rgba(65,83,91,${rr(.18,.42)})`, rr(.28,.7));
  }

  for (let i = 0; i < 30; i++) {
    const x = rr(0, 512), y = rr(0, 510);
    if (rand() < .55) {
      ctx.fillStyle = `rgba(255,255,255,${rr(.4,.85)})`;
      ctx.beginPath();
      ctx.arc(x, y, rr(.7, 2), 0, Math.PI * 2);
      ctx.fill();
    }
  }
}