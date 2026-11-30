async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#eee9df;";
  
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;

  function roundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  // Warm studio background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#f7f5ef");
  bg.addColorStop(0.58, "#eeeae1");
  bg.addColorStop(1, "#d8d1c5");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Soft background glow
  const glow = ctx.createRadialGradient(256, 170, 20, 256, 210, 330);
  glow.addColorStop(0, "rgba(255,255,255,.72)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Table surface
  const table = ctx.createLinearGradient(0, 390, 0, 512);
  table.addColorStop(0, "rgba(190,181,166,.08)");
  table.addColorStop(1, "rgba(157,147,132,.30)");
  ctx.fillStyle = table;
  ctx.fillRect(0, 390, W, 122);

  // Cast shadow
  ctx.save();
  ctx.filter = "blur(14px)";
  const shadow = ctx.createRadialGradient(256, 447, 15, 256, 447, 145);
  shadow.addColorStop(0, "rgba(55,48,40,.30)");
  shadow.addColorStop(0.55, "rgba(70,60,48,.14)");
  shadow.addColorStop(1, "rgba(70,60,48,0)");
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.ellipse(256, 447, 145, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Beaker outer silhouette
  const beakerPath = new Path2D();
  beakerPath.moveTo(157, 105);
  beakerPath.lineTo(157, 407);
  beakerPath.quadraticCurveTo(157, 430, 178, 437);
  beakerPath.quadraticCurveTo(256, 458, 334, 437);
  beakerPath.quadraticCurveTo(355, 430, 355, 407);
  beakerPath.lineTo(355, 105);
  beakerPath.closePath();

  // Glass body subtle tint
  ctx.save();
  ctx.clip(beakerPath);
  const glass = ctx.createLinearGradient(150, 0, 365, 0);
  glass.addColorStop(0, "rgba(255,255,255,.34)");
  glass.addColorStop(0.10, "rgba(220,239,241,.10)");
  glass.addColorStop(0.48, "rgba(255,255,255,.04)");
  glass.addColorStop(0.88, "rgba(205,228,231,.12)");
  glass.addColorStop(1, "rgba(255,255,255,.38)");
  ctx.fillStyle = glass;
  ctx.fillRect(150, 95, 215, 350);
  ctx.restore();

  // Liquid region, clipped inside beaker
  ctx.save();
  ctx.clip(beakerPath);

  const liquidTop = 190;
  const liquid = ctx.createLinearGradient(0, liquidTop, 0, 440);
  liquid.addColorStop(0, "rgba(255,255,255,.34)");
  liquid.addColorStop(0.08, "rgba(238,248,246,.22)");
  liquid.addColorStop(0.55, "rgba(220,237,235,.13)");
  liquid.addColorStop(1, "rgba(190,216,215,.20)");
  ctx.fillStyle = liquid;
  ctx.fillRect(150, liquidTop, 215, 260);

  // Saturated solution faint cloudy depth
  const solutionGlow = ctx.createRadialGradient(256, 290, 20, 256, 310, 180);
  solutionGlow.addColorStop(0, "rgba(255,255,255,.18)");
  solutionGlow.addColorStop(0.7, "rgba(255,255,255,.03)");
  solutionGlow.addColorStop(1, "rgba(150,180,180,0)");
  ctx.fillStyle = solutionGlow;
  ctx.fillRect(150, 180, 215, 270);

  // Salt crystals suspended and settled
  function crystal(x, y, s, a, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = a;
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "rgba(170,190,190,.45)";
    ctx.lineWidth = 0.45;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.lineTo(s * .72, -s * .25);
    ctx.lineTo(s * .58, s * .72);
    ctx.lineTo(-s * .48, s * .82);
    ctx.lineTo(-s * .78, -s * .18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  const crystals = [
    [188,235,2.1,.72,.2],[218,270,1.6,.58,.8],[278,226,1.8,.55,.4],
    [314,264,2.3,.65,1.1],[245,307,1.3,.48,.5],[194,334,2.0,.52,1.6],
    [298,341,1.6,.58,.2],[330,318,1.2,.5,.8],[227,369,1.8,.47,.9],
    [266,389,1.2,.42,.3],[181,397,1.5,.45,1.2]
  ];
  crystals.forEach(c => crystal(...c));

  // Crystal sediment mound
  ctx.fillStyle = "rgba(255,255,255,.70)";
  ctx.beginPath();
  ctx.moveTo(171, 421);
  ctx.bezierCurveTo(190, 407, 207, 417, 225, 411);
  ctx.bezierCurveTo(248, 402, 266, 421, 285, 412);
  ctx.bezierCurveTo(304, 403, 322, 416, 342, 422);
  ctx.lineTo(342, 440);
  ctx.lineTo(171, 440);
  ctx.closePath();
  ctx.fill();

  for (let i = 0; i < 70; i++) {
    const x = 174 + Math.random() * 164;
    const y = 414 + Math.random() * 20;
    const s = .55 + Math.random() * 1.8;
    crystal(x, y, s, .35 + Math.random() * .5, Math.random() * Math.PI);
  }
  ctx.restore();

  // Liquid surface ellipse
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(256, liquidTop, 99, 10, 0, 0, Math.PI * 2);
  const surface = ctx.createLinearGradient(0, liquidTop - 10, 0, liquidTop + 10);
  surface.addColorStop(0, "rgba(255,255,255,.68)");
  surface.addColorStop(.45, "rgba(220,240,239,.30)");
  surface.addColorStop(1, "rgba(142,174,174,.18)");
  ctx.fillStyle = surface;
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.72)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();

  // Beaker outline
  ctx.strokeStyle = "rgba(91,121,124,.58)";
  ctx.lineWidth = 1.5;
  ctx.stroke(beakerPath);

  // Thick outer side reflections
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,.82)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(160, 116);
  ctx.lineTo(160, 397);
  ctx.quadraticCurveTo(160, 420, 181, 429);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,255,255,.42)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(351, 119);
  ctx.lineTo(351, 397);
  ctx.quadraticCurveTo(351, 418, 332, 429);
  ctx.stroke();
  ctx.restore();

  // Vertical glass highlights
  const highlight = ctx.createLinearGradient(0, 0, 1, 0);
  highlight.addColorStop(0, "rgba(255,255,255,0)");
  highlight.addColorStop(.45, "rgba(255,255,255,.52)");
  highlight.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = highlight;
  ctx.fillRect(174, 125, 13, 280);
  ctx.globalAlpha = .45;
  ctx.fillRect(319, 125, 8, 270);
  ctx.globalAlpha = 1;

  // Rim and lip
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(256, 106, 99, 13, 0, 0, Math.PI * 2);
  const rim = ctx.createLinearGradient(0, 93, 0, 119);
  rim.addColorStop(0, "rgba(255,255,255,.92)");
  rim.addColorStop(.42, "rgba(160,190,191,.48)");
  rim.addColorStop(1, "rgba(255,255,255,.68)");
  ctx.fillStyle = rim;
  ctx.fill();
  ctx.strokeStyle = "rgba(82,112,115,.62)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(256, 105, 91, 8.5, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,.78)";
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();

  // Spout
  ctx.save();
  ctx.strokeStyle = "rgba(87,116,118,.55)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(157, 105);
  ctx.quadraticCurveTo(145, 103, 143, 94);
  ctx.quadraticCurveTo(143, 88, 151, 88);
  ctx.lineTo(164, 101);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.75)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(158, 102);
  ctx.quadraticCurveTo(148, 101, 147, 94);
  ctx.stroke();
  ctx.restore();

  // Graduations
  ctx.save();
  ctx.strokeStyle = "rgba(74,104,106,.46)";
  ctx.fillStyle = "rgba(74,104,106,.58)";
  ctx.lineWidth = 1;
  ctx.font = "10px Arial, sans-serif";
  ctx.textAlign = "left";
  const marks = [
    [225, 145, 18, "100"],
    [225, 205, 13, "75"],
    [225, 265, 18, "50"],
    [225, 325, 13, "25"]
  ];
  marks.forEach(([x,y,len,label]) => {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y);
    ctx.stroke();
    ctx.fillText(label, x + len + 4, y + 3);
  });
  ctx.restore();

  // Base edge
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(256, 430, 88, 13, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,.62)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(256, 432, 79, 8, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(94,124,125,.25)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}