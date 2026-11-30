async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#dce9ef;";
  
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rand = (() => {
    let s = 842137;
    return () => ((s = (s * 16807) % 2147483647) / 2147483647);
  })();

  function ellipse(x, y, rx, ry, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function line(x1, y1, x2, y2, color, width, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  // cool anatomical studio background
  let bg = ctx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, "#b8cbd6");
  bg.addColorStop(.45, "#e9f0f0");
  bg.addColorStop(1, "#b5cbd4");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 12; i++) {
    let x = rand() * W, y = rand() * H;
    ellipse(x, y, 50 + rand() * 95, 40 + rand() * 80, "#ffffff", .018);
  }

  // table shadow
  ctx.save();
  ctx.filter = "blur(15px)";
  ellipse(260, 432, 180, 30, "#527683", .30);
  ctx.restore();

  // anatomical labels
  ctx.save();
  ctx.fillStyle = "#254957";
  ctx.font = "600 10px Arial, sans-serif";
  ctx.letterSpacing = "1px";
  ctx.fillText("LUNGS", 30, 30);
  ctx.fillStyle = "#78949b";
  ctx.font = "7px Arial, sans-serif";
  ctx.fillText("GAS EXCHANGE", 39, 43);
  ctx.restore();

  // lung silhouette
  ctx.save();
  ctx.shadowColor = "rgba(10,43,54,.30)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 8;
  let lungGrad = ctx.createRadialGradient(224, 187, 22, 257, 283, 200);
  lungGrad.addColorStop(0, "#b9e7e5");
  lungGrad.addColorStop(.48, "#63b4b8");
  lungGrad.addColorStop(1, "#236d7c");
  ctx.fillStyle = lungGrad;
  ctx.beginPath();
  ctx.moveTo(90, 154);
  ctx.bezierCurveTo(66, 178, 73, 252, 111, 306);
  ctx.bezierCurveTo(146, 354, 202, 387, 259, 392);
  ctx.bezierCurveTo(322, 396, 390, 351, 420, 288);
  ctx.bezierCurveTo(447, 230, 431, 161, 392, 141);
  ctx.bezierCurveTo(354, 120, 301, 142, 265, 166);
  ctx.bezierCurveTo(220, 194, 147, 170, 90, 154);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // lung lobes
  ctx.save();
  ctx.globalAlpha = .58;
  ctx.strokeStyle = "#d8ffff";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(147, 236);
  ctx.bezierCurveTo(160, 186, 200, 166, 233, 153);
  ctx.bezierCurveTo(203, 187, 183, 247, 187, 329);
  ctx.bezierCurveTo(214, 347, 244, 363, 260, 374);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(331, 161);
  ctx.bezierCurveTo(362, 184, 381, 234, 373, 289);
  ctx.bezierCurveTo(368, 317, 347, 345, 326, 366);
  ctx.stroke();
  ctx.restore();

  // pale lung tissue patches
  ctx.save();
  ctx.globalAlpha = .28;
  for (let i = 0; i < 18; i++) {
    ellipse(105 + rand() * 280, 178 + rand() * 178, 10 + rand() * 22, 7 + rand() * 15, "#e5ffff");
  }
  ctx.restore();

  // bronchial tree roots
  function bronchus(x, y, ex, ey, radius, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = radius;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + (ex-x)*.3, y - 18, x + (ex-x)*.68, ey - 10, ex, ey);
    ctx.stroke();
    ctx.restore();
  }

  bronchus(229, 164, 195, 274, 14, "#d7f6ef");
  bronchus(264, 160, 272, 274, 15, "#e1faf5");
  bronchus(303, 155, 336, 268, 12, "#d7f6ef");
  bronchus(197, 264, 160, 329, 8, "#e5ffff");
  bronchus(205, 269, 226, 338, 7, "#d9f5ef");
  bronchus(276, 267, 294, 341, 7, "#e5ffff");
  bronchus(337, 267, 364, 319, 7, "#e5ffff");

  // branching bronchi toward the top
  function branchTree(x, y, scale, angle) {
    ctx.save();
    ctx.strokeStyle = "#d9f8f1";
    ctx.lineWidth = 5 * scale;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(
      x + Math.sin(angle) * 16 * scale, y - 13 * scale,
      x + Math.sin(angle) * 33 * scale, y - 27 * scale,
      x + Math.sin(angle) * 49 * scale, y - 41 * scale
    );
    ctx.stroke();

    if (scale > 0.48) {
      branchTree(x + Math.sin(angle) * 23 * scale, y - 17 * scale, scale * .58, angle + .65);
      branchTree(x + Math.sin(angle) * 28 * scale, y - 18 * scale, scale * .55, angle - .62);
    }
    ctx.restore();
  }

  for (let i = 0; i < 8; i++) {
    branchTree(210 + i * 19 + rand() * 10, 166 + rand() * 12, .7 + rand() * .42, -.65 + rand() * 1.3);
  }

  // alveoli capillary bed, thousands of soft tiny dots
  ctx.save();
  ctx.beginPath();
  ctx.rect(80, 145, 345, 235);
  ctx.clip();
  for (let i = 0; i < 920; i++) {
    const x = 91 + rand() * 335;
    const y = 151 + rand() * 226;
    const r = 0.35 + rand() * 1.1;
    ctx.globalAlpha = .12 + rand() * .17;
    ctx.fillStyle = rand() > .5 ? "#f8ffff" : "#166f7e";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // fine capillaries
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 220; i++) {
    const x = 102 + rand() * 303;
    const y = 169 + rand() * 195;
    ctx.strokeStyle = rand() > .58 ? "rgba(244,255,250,.62)" : "rgba(31,132,146,.38)";
    ctx.lineWidth = .35 + rand() * .65;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - .5) * 12, y + 10 + rand() * 20);
    ctx.stroke();
  }
  ctx.restore();

  // lung edges highlight
  ctx.save();
  ctx.strokeStyle = "rgba(224,255,251,.74)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(91, 154);
  ctx.bezierCurveTo(67, 180, 74, 250, 111, 306);
  ctx.bezierCurveTo(146, 354, 202, 387, 259, 392);
  ctx.stroke();
  ctx.restore();

  // floating labeled oxygen molecules
  ctx.save();
  ctx.font = "bold 10px Arial, sans-serif";
  ctx.fillStyle = "#235a69";
  ctx.fillText("O₂  •  oxygen exchange", 24, 72);
  ctx.font = "6px Arial, sans-serif";
  ctx.fillStyle = "#78949b";
  ctx.fillText("red blood cells pick up oxygen in the lungs", 26, 86);
  ctx.restore();

  // red blood cells around exchange zone
  function redCell(x, y, r) {
    let g = ctx.createRadialGradient(x-r*.35, y-r*.45, .2, x, y, r);
    g.addColorStop(0, "#ff8b76");
    g.addColorStop(.5, "#d5463b");
    g.addColorStop(1, "#8e2530");
    ellipse(x, y, r, r, g, .95);
    ellipse(x-r*.25, y-r*.35, r*.22, r*.13, "#ffb0a0", .6);
  }
  for (let i = 0; i < 32; i++) {
    redCell(125 + rand()*275, 183 + rand()*175, 3.5 + rand()*3.5);
  }

  // small scale
  ctx.save();
  ctx.translate(28, 12);
  ctx.fillStyle = "#ffffff";
  ctx.globalAlpha = .75;
  ctx.beginPath();
  ctx.arc(0, 0, 12, 0, Math.PI * 2);
  ctx.arc(0, 0, 7, 0, Math.PI * 2);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}