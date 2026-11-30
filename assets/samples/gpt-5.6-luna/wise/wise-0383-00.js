async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = `
    width:512px;height:512px;position:relative;overflow:hidden;
    background:#f4f1eb;
  `;

  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = canvas.height = 512 * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;

  function path(draw, fill, stroke, width = 1) {
    ctx.beginPath();
    draw(ctx);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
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

  function text(str, x, y, size, color, align = "left", weight = "400") {
    ctx.save();
    ctx.font = `${weight} ${size}px Arial, sans-serif`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(str, x, y);
    ctx.restore();
  }

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#faf8f4");
  bg.addColorStop(1, "#ebe7df");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.globalAlpha = .12;
  for (let x = 0; x < W; x += 4) {
    for (let y = 0; y < H; y += 4) {
      const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      if ((n - Math.floor(n)) > .72) {
        ctx.fillStyle = "#8d8176";
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
  ctx.restore();

  text("HUMAN RESPIRATORY SYSTEM", 256, 34, 13, "#6d625d", "center", "700");
  text("LUNGS", 256, 59, 27, "#3e3433", "center", "700");
  text("Primary organs of gas exchange", 256, 79, 12, "#8b7e78", "center");

  // Soft anatomical shadow
  ctx.save();
  ctx.filter = "blur(14px)";
  ctx.fillStyle = "rgba(64,44,42,.20)";
  ctx.beginPath();
  ctx.ellipse(256, 310, 148, 173, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Trachea
  const trachea = ctx.createLinearGradient(237, 82, 275, 150);
  trachea.addColorStop(0, "#e5aaa0");
  trachea.addColorStop(.45, "#bd716f");
  trachea.addColorStop(1, "#8e4e55");
  path(c => {
    c.moveTo(238, 86);
    c.bezierCurveTo(238, 105, 239, 126, 240, 143);
    c.lineTo(272, 143);
    c.bezierCurveTo(273, 124, 274, 104, 274, 86);
    c.closePath();
  }, trachea, "#713d47", 1.3);

  for (let y = 94; y < 140; y += 10) {
    ctx.save();
    ctx.strokeStyle = "rgba(248,210,195,.8)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(239, y);
    ctx.quadraticCurveTo(256, y + 4, 273, y);
    ctx.stroke();
    ctx.restore();
  }

  // Main lung silhouettes
  const leftPath = c => {
    c.moveTo(239, 151);
    c.bezierCurveTo(219, 136, 190, 142, 166, 160);
    c.bezierCurveTo(133, 185, 113, 228, 108, 281);
    c.bezierCurveTo(103, 332, 111, 396, 141, 431);
    c.bezierCurveTo(164, 458, 205, 461, 226, 436);
    c.bezierCurveTo(241, 418, 243, 385, 243, 348);
    c.lineTo(243, 176);
    c.bezierCurveTo(243, 165, 242, 157, 239, 151);
    c.closePath();
  };
  const rightPath = c => {
    c.moveTo(273, 151);
    c.bezierCurveTo(293, 136, 321, 142, 346, 160);
    c.bezierCurveTo(379, 185, 399, 229, 404, 281);
    c.bezierCurveTo(409, 335, 400, 396, 371, 431);
    c.bezierCurveTo(348, 458, 307, 461, 286, 436);
    c.bezierCurveTo(271, 418, 269, 385, 269, 348);
    c.lineTo(269, 176);
    c.bezierCurveTo(269, 165, 270, 157, 273, 151);
    c.closePath();
  };

  const lungGradL = ctx.createRadialGradient(175, 264, 12, 205, 300, 180);
  lungGradL.addColorStop(0, "#f2a69d");
  lungGradL.addColorStop(.45, "#cc7779");
  lungGradL.addColorStop(.82, "#984f5d");
  lungGradL.addColorStop(1, "#693d4c");

  const lungGradR = ctx.createRadialGradient(337, 264, 12, 307, 300, 180);
  lungGradR.addColorStop(0, "#f3aaa0");
  lungGradR.addColorStop(.45, "#cf797b");
  lungGradR.addColorStop(.82, "#994e5c");
  lungGradR.addColorStop(1, "#693d4c");

  path(leftPath, lungGradL, "#663b49", 2);
  path(rightPath, lungGradR, "#663b49", 2);

  // Lung surface mottling and subtle vascular texture
  function lungTexture(shape, side) {
    ctx.save();
    ctx.beginPath();
    shape(ctx);
    ctx.clip();

    for (let i = 0; i < 850; i++) {
      const x = side === "L" ? 106 + Math.random() * 140 : 266 + Math.random() * 140;
      const y = 145 + Math.random() * 315;
      const r = Math.random() * 1.5 + .25;
      ctx.fillStyle = Math.random() > .52
        ? `rgba(255,190,177,${Math.random() * .15})`
        : `rgba(78,35,54,${Math.random() * .12})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = .28;
    for (let i = 0; i < 18; i++) {
      const x = side === "L" ? 120 + Math.random() * 110 : 282 + Math.random() * 110;
      const y = 178 + Math.random() * 245;
      line([[x, y], [x + (Math.random() - .5) * 35, y + 35 + Math.random() * 35]], "#763e56", .8);
    }
    ctx.restore();
  }
  lungTexture(leftPath, "L");
  lungTexture(rightPath, "R");

  // Fissures / lobes
  line([[116, 290], [145, 305], [183, 314], [224, 318]], "#713d50", 2, .6);
  line([[286, 275], [323, 288], [363, 306], [398, 319]], "#713d50", 2, .55);
  line([[286, 352], [326, 354], [367, 365], [395, 381]], "#713d50", 2, .42);

  // Bronchial tree
  line([[256, 139], [256, 174], [222, 209], [193, 247], [164, 290]], "#713f53", 11, .8);
  line([[256, 174], [290, 209], [322, 246], [352, 290]], "#713f53", 11, .8);
  line([[222, 209], [188, 218], [157, 235]], "#814759", 6, .85);
  line([[222, 209], [216, 251], [205, 284]], "#814759", 5, .8);
  line([[290, 209], [328, 218], [358, 238]], "#814759", 6, .85);
  line([[290, 209], [296, 251], [309, 284]], "#814759", 5, .8);

  // Bronchial highlights
  line([[256, 145], [256, 174], [222, 209], [193, 247]], "#e8a098", 3, .75);
  line([[256, 174], [290, 209], [322, 246]], "#e8a098", 3, .7);

  // Pulmonary vessels
  line([[251, 188], [230, 238], [218, 297], [203, 367]], "#b83f5c", 3, .75);
  line([[261, 188], [282, 240], [295, 300], [312, 369]], "#4c7892", 3, .75);
  line([[230, 238], [168, 278], [140, 340]], "#b83f5c", 2, .6);
  line([[282, 240], [343, 278], [375, 341]], "#4c7892", 2, .6);

  // Heart notch / mediastinum overlay
  path(c => {
    c.moveTo(243, 166);
    c.bezierCurveTo(249, 180, 251, 205, 250, 242);
    c.bezierCurveTo(249, 287, 247, 334, 248, 377);
    c.bezierCurveTo(252, 393, 264, 407, 273, 419);
    c.bezierCurveTo(271, 366, 269, 302, 269, 245);
    c.bezierCurveTo(269, 204, 266, 178, 258, 162);
    c.closePath();
  }, "rgba(247,235,222,.62)", null);

  // Alveoli inset
  ctx.save();
  ctx.shadowColor = "rgba(53,38,37,.22)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = "#fbf8f2";
  ctx.beginPath();
  ctx.roundRect(30, 387, 150, 92, 14);
  ctx.fill();
  ctx.restore();

  text("ALVEOLI", 45, 410, 11, "#784954", "left", "700");
  text("microscopic air sacs", 45, 425, 9, "#8d817c");

  // alveolar cluster
  const alveoli = [
    [92,451,14],[117,445,15],[143,452,13],[105,467,13],[133,468,14],[155,465,10]
  ];
  alveoli.forEach(([x,y,r], i) => {
    const g = ctx.createRadialGradient(x-3,y-4,2,x,y,r);
    g.addColorStop(0, "#ffd6ce");
    g.addColorStop(.7, "#ed8e91");
    g.addColorStop(1, "#a65168");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fill();
    ctx.strokeStyle = "#934d63";
    ctx.lineWidth = 1;
    ctx.stroke();
  });
  line([[72,449],[88,449],[101,440]], "#b23f59", 2, .8);
  line([[119,457],[143,457],[164,451]], "#4f7890", 2, .8);

  // Annotation
  line([[388, 237], [449, 212]], "#786b67", 1);
  text("RIGHT LUNG", 453, 209, 10, "#635754", "right", "700");
  text("3 lobes", 453, 223, 9, "#8a7e78", "right");

  line([[124, 237], [63, 212]], "#786b67", 1);
  text("LEFT LUNG", 59, 209, 10, "#635754", "left", "700");
  text("2 lobes", 59, 223, 9, "#8a7e78", "left");

  text("O₂", 429, 374, 18, "#467b91", "center", "700");
  text("oxygen in", 429, 389, 9, "#6e7e83", "center");
  text("CO₂", 81, 374, 18, "#a44f5d", "center", "700");
  text("carbon dioxide out", 81, 389, 9, "#836d70", "center");

  ctx.save();
  ctx.strokeStyle = "rgba(81,63,59,.18)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(44, 492);
  ctx.lineTo(468, 492);
  ctx.stroke();
  ctx.restore();

  text("Gas exchange occurs across the thin alveolar–capillary membrane", 256, 505, 10, "#766a65", "center");
}