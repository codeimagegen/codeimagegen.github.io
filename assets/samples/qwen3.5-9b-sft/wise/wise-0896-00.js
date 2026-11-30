async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "position:relative;width:512px;height:512px;overflow:hidden;background:#e9e5df;";

  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;
  const rr = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };
  const ellipse = (x, y, rx, ry) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  };

  // Background
  const bg = ctx.createRadialGradient(260, 205, 35, 256, 260, 420);
  bg.addColorStop(0, "#faf9f5");
  bg.addColorStop(.58, "#ece8e1");
  bg.addColorStop(1, "#d2cdc5");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle tabletop
  const table = ctx.createLinearGradient(0, 335, 0, 512);
  table.addColorStop(0, "rgba(239,236,229,.10)");
  table.addColorStop(1, "rgba(194,187,174,.25)");
  ctx.fillStyle = table;
  ctx.fillRect(0, 330, W, 182);

  // Ground shadow
  ctx.save();
  ctx.filter = "blur(15px)";
  ctx.fillStyle = "rgba(58,54,45,.28)";
  ctx.beginPath();
  ctx.ellipse(256, 462, 118, 19, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Beaker silhouette body
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(128, 112);
  ctx.lineTo(150, 244);
  ctx.quadraticCurveTo(154, 400, 256, 424);
  ctx.quadraticCurveTo(358, 400, 362, 244);
  ctx.lineTo(384, 112);
  ctx.closePath();

  const glassBody = ctx.createLinearGradient(115, 0, 402, 0);
  glassBody.addColorStop(0, "rgba(205,233,239,.27)");
  glassBody.addColorStop(.09, "rgba(255,255,255,.42)");
  glassBody.addColorStop(.22, "rgba(209,235,239,.16)");
  glassBody.addColorStop(.48, "rgba(255,255,255,.08)");
  glassBody.addColorStop(.76, "rgba(191,224,231,.20)");
  glassBody.addColorStop(.93, "rgba(255,255,255,.42)");
  glassBody.addColorStop(1, "rgba(177,216,225,.27)");
  ctx.fillStyle = glassBody;
  ctx.fill();

  // Solution fill
  ctx.save();
  ctx.clip();
  const solution = ctx.createLinearGradient(0, 258, 0, 407);
  solution.addColorStop(0, "rgba(255,255,246,.72)");
  solution.addColorStop(.20, "rgba(244,250,240,.65)");
  solution.addColorStop(1, "rgba(205,231,226,.48)");
  ctx.fillStyle = solution;
  ctx.fillRect(126, 258, 260, 160);

  // Fine crystalline texture
  for (let i = 0; i < 850; i++) {
    const x = 144 + Math.random() * 224;
    const y = 268 + Math.random() * 137;
    const size = Math.random() < .08 ? Math.random() * 1.7 + .7 : Math.random() * .7 + .2;
    const a = Math.random() * .34 + .08;
    ctx.fillStyle = `rgba(${210 + Math.random()*35},${220 + Math.random()*28},${207 + Math.random()*20},${a})`;
    ctx.fillRect(x, y, size, size);
  }
  for (let i = 0; i < 22; i++) {
    const x = 160 + Math.random() * 190;
    const y = 285 + Math.random() * 100;
    ctx.strokeStyle = `rgba(118,145,134,${Math.random() * .18})`;
    ctx.lineWidth = .55;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let j = 0; j < 6; j++) {
      x += (Math.random() - .5) * 5;
      y += 3 + Math.random() * 4;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();

  // Beaker edges
  ctx.strokeStyle = "rgba(174,209,219,.68)";
  ctx.lineWidth = 1.55;
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.92)";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(153, 247);
  ctx.quadraticCurveTo(157, 378, 255, 405);
  ctx.quadraticCurveTo(354, 380, 357, 247);
  ctx.stroke();

  // Bottom glass thickness
  ctx.beginPath();
  ctx.moveTo(216, 404);
  ctx.quadraticCurveTo(256, 421, 296, 404);
  ctx.strokeStyle = "rgba(181,216,223,.72)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Mouth lip
  ctx.beginPath();
  ctx.ellipse(256, 112, 128, 27, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(180,216,225,.78)";
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(256, 109, 124, 24, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,.86)";
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Inside water surface
  ctx.beginPath();
  ctx.ellipse(256, 257, 122, 21, 0, 0, Math.PI * 2);
  const inner = ctx.createLinearGradient(0, 242, 0, 270);
  inner.addColorStop(0, "rgba(244,251,244,.95)");
  inner.addColorStop(1, "rgba(205,228,218,.55)");
  ctx.fillStyle = inner;
  ctx.fill();
  ctx.strokeStyle = "rgba(178,210,214,.65)";
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Crystals on rim / floating
  function crystal(x, y, s, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = "rgba(180,199,182,.78)";
    ctx.strokeStyle = "rgba(237,248,239,.95)";
    ctx.lineWidth = .65;
    ctx.beginPath();
    ctx.moveTo(0, -s * .9);
    ctx.lineTo(s * .55, -s * .25);
    ctx.lineTo(s * .75, s * .55);
    ctx.lineTo(-s * .72, s * .55);
    ctx.lineTo(-s * .52, -s * .24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -s * .88);
    ctx.lineTo(0, s * .5);
    ctx.moveTo(-s * .52, -s * .25);
    ctx.lineTo(-s * .15, s * .4);
    ctx.moveTo(s * .55, -s * .25);
    ctx.lineTo(s * .15, s * .4);
    ctx.strokeStyle = "rgba(153,177,161,.7)";
    ctx.lineWidth = .45;
    ctx.stroke();
    ctx.restore();
  }

  [
    [170,239,3.1,.1], [218,229,2.4,-.5], [290,236,3.4,.4],
    [337,231,2.5,-.2], [198,269,2.1,.7], [258,255,2.6,0],
    [319,260,2.2,.7], [157,282,2.2,-.5], [348,284,1.8,.2]
  ].forEach(v => crystal(...v));

  // Bright glass highlights
  ctx.save();
  ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(255,255,255,.84)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(150, 157);
  ctx.quadraticCurveTo(146, 262, 166, 335);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.33)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(346, 154);
  ctx.quadraticCurveTo(342, 257, 324, 338);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.68)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(256, 109, 126, Math.PI * 1.04, Math.PI * 1.72);
  ctx.stroke();
  ctx.restore();

  // Foreground glint
  const glint = ctx.createRadialGradient(135, 143, 0, 135, 143, 35);
  glint.addColorStop(0, "rgba(255,255,255,.58)");
  glint.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glint;
  ctx.fillRect(100, 108, 70, 70);
}