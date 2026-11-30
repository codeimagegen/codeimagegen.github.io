async function render(stage) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size * 2;
  canvas.height = size * 2;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rnd = (n) => {
    const x = Math.sin(n * 999.17) * 43758.5453;
    return x - Math.floor(x);
  };

  function poly(points, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  function line(points, color, width = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  // Warm paper background
  const paper = ctx.createLinearGradient(0, 0, 0, H);
  paper.addColorStop(0, "#f0c879");
  paper.addColorStop(0.52, "#e9b968");
  paper.addColorStop(1, "#d99b54");
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, W, H);

  // Sky glow around sun
  const glow = ctx.createRadialGradient(322, 207, 15, 322, 207, 205);
  glow.addColorStop(0, "rgba(255,235,153,0.65)");
  glow.addColorStop(0.48, "rgba(255,196,91,0.22)");
  glow.addColorStop(1, "rgba(255,180,70,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(80, 20, 390, 330);

  // Fine sky bands
  ctx.globalAlpha = 0.18;
  for (let i = 0; i < 14; i++) {
    const y = 48 + i * 17;
    ctx.strokeStyle = i % 2 ? "#fff0b0" : "#c97843";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(28, y);
    ctx.bezierCurveTo(145, y - 5, 345, y + 6, 486, y - 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Sun
  ctx.save();
  ctx.shadowColor = "rgba(255,210,93,0.55)";
  ctx.shadowBlur = 22;
  const sun = ctx.createRadialGradient(302, 177, 12, 322, 205, 91);
  sun.addColorStop(0, "#fff0a4");
  sun.addColorStop(0.55, "#ffd46e");
  sun.addColorStop(1, "#ee9a42");
  ctx.fillStyle = sun;
  ctx.beginPath();
  ctx.arc(322, 205, 91, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Sun horizon cut
  ctx.fillStyle = "#d99b54";
  ctx.fillRect(0, 286, W, 10);

  // Far mountains
  poly([
    [0, 274], [43, 235], [76, 258], [119, 198], [151, 242],
    [192, 181], [231, 239], [273, 211], [310, 252], [351, 193],
    [391, 242], [438, 205], [477, 249], [512, 224], [512, 337], [0, 337]
  ], "#477d8a");

  // Far mountain highlights
  poly([[119,198],[103,224],[119,216],[130,231],[151,242],[143,226]], "#6f9a99");
  poly([[192,181],[174,213],[191,201],[204,216],[231,239],[213,218]], "#6f9a99");
  poly([[351,193],[331,225],[349,211],[362,226],[391,242],[373,220]], "#6f9a99");
  poly([[438,205],[420,234],[439,220],[451,233],[477,249],[454,231]], "#6f9a99");

  // Mid mountains
  poly([
    [0, 315], [47, 268], [91, 291], [137, 238], [181, 292],
    [226, 252], [275, 300], [319, 246], [365, 291], [414, 248],
    [463, 286], [512, 258], [512, 352], [0, 352]
  ], "#285e70");

  poly([[137,238],[119,270],[137,258],[151,276],[181,292],[158,270]], "#397987");
  poly([[319,246],[297,278],[318,263],[334,280],[365,291],[340,268]], "#397987");
  poly([[414,248],[393,278],[414,263],[428,278],[463,286],[438,267]], "#397987");

  // Foreground dark hills
  poly([
    [0, 348], [58, 315], [108, 337], [158, 302], [211, 334],
    [267, 310], [322, 343], [382, 306], [435, 333], [482, 314],
    [512, 327], [512, 390], [0, 390]
  ], "#194b5d");

  // Foreground ridge
  ctx.fillStyle = "#103c4c";
  ctx.fillRect(0, 367, W, 50);
  poly([[0,371],[53,357],[95,369],[142,351],[193,371],[244,354],[292,373],[344,350],[397,369],[449,353],[512,365],[512,390],[0,390]], "#123f50");

  // Birds
  ctx.strokeStyle = "#35505a";
  ctx.lineWidth = 1.5;
  [[72,112],[91,128],[430,104],[451,119],[397,139]].forEach(([x,y]) => {
    ctx.beginPath();
    ctx.arc(x - 5, y, 5, Math.PI * 1.1, Math.PI * 1.85);
    ctx.arc(x + 5, y, 5, Math.PI * 1.15, Math.PI * 1.9);
    ctx.stroke();
  });

  // Pagoda shadow / ground
  ctx.fillStyle = "rgba(12,42,51,0.35)";
  ctx.beginPath();
  ctx.ellipse(258, 365, 102, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pagoda structure, centered left
  const red = "#a9362d";
  const darkRed = "#7f2928";
  const roofRed = "#8e2d2b";
  const gold = "#d6a34e";

  // base platform
  poly([[213,344],[294,344],[306,354],[201,354]], darkRed, "#5e2526", 1);
  poly([[218,337],[290,337],[302,345],[206,345]], red);
  line([[210,346],[299,346]], gold, 2);

  // lower body
  poly([[225,281],[281,281],[287,338],[219,338]], red, "#682326", 1.2);
  poly([[225,281],[281,281],[275,292],[231,292]], darkRed);
  // lower doors/windows
  ctx.fillStyle = "#352b2a";
  ctx.fillRect(247, 300, 12, 37);
  ctx.fillRect(230, 302, 10, 18);
  ctx.fillRect(263, 302, 10, 18);
  ctx.strokeStyle = gold;
  ctx.lineWidth = 1;
  ctx.strokeRect(247, 300, 12, 37);
  ctx.strokeRect(230, 302, 10, 18);
  ctx.strokeRect(263, 302, 10, 18);

  // second roof
  poly([[204,282],[297,282],[313,294],[289,299],[220,299],[193,293]], roofRed, "#5e2224", 1.3);
  poly([[211,275],[290,275],[299,283],[204,283]], "#b33a31");
  line([[204,283],[298,283]], gold, 1.5);

  // upper body
  poly([[235,228],[276,228],[280,276],[230,276]], red, "#682326", 1);
  poly([[244,241],[251,241],[251,265],[244,265]], "#302a29");
  poly([[261,241],[268,241],[268,265],[261,265]], "#302a29");
  ctx.strokeStyle = gold;
  ctx.strokeRect(244, 241, 7, 24);
  ctx.strokeRect(261, 241, 7, 24);

  // upper roof
  poly([[215,229],[292,229],[307,241],[286,245],[224,245],[201,240]], roofRed, "#5e2224", 1.2);
  poly([[222,220],[285,220],[294,229],[215,229]], "#b33a31");
  line([[216,229],[293,229]], gold, 1.4);

  // top body
  poly([[244,184],[267,184],[270,220],[241,220]], red, "#682326", 1);
  ctx.fillStyle = "#302a29";
  ctx.fillRect(251, 193, 6, 17);
  ctx.strokeStyle = gold;
  ctx.strokeRect(251, 193, 6, 17);

  // top roof
  poly([[229,185],[282,185],[292,194],[275,197],[236,197],[218,193]], roofRed, "#5e2224", 1.1);
  poly([[235,177],[276,177],[283,185],[229,185]], "#b33a31");
  line([[230,185],[282,185]], gold, 1.2);

  // spire
  ctx.fillStyle = "#8e2d2b";
  ctx.fillRect(252, 157, 5, 21);
  poly([[254.5,143],[257,157],[252,157]], "#d6a34e");
  ctx.fillStyle = "#d6a34e";
  ctx.beginPath();
  ctx.arc(254.5, 143, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Pagoda decorative beams
  line([[218,311],[288,311]], "#d6a34e", 1);
  line([[230,276],[280,276]], "#d6a34e", 1);
  line([[241,220],[270,220]], "#d6a34e", 1);

  // Bottom panel
  ctx.fillStyle = "#173d4a";
  ctx.fillRect(0, 397, W, 115);
  ctx.fillStyle = "#d6a34e";
  ctx.fillRect(0, 397, W, 3);
  ctx.fillRect(0, 510, W, 2);

  // Art deco side ornament
  ctx.strokeStyle = "#d6a34e";
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(28, 417 + i * 8);
    ctx.lineTo(58 + i * 4, 417 + i * 8);
    ctx.lineTo(58 + i * 4, 493);
    ctx.stroke();
  }
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(484, 417 + i * 8);
    ctx.lineTo(454 - i * 4, 417 + i * 8);
    ctx.lineTo(454 - i * 4, 493);
    ctx.stroke();
  }

  // Small label
  ctx.fillStyle = "#e4bb68";
  ctx.font = "bold 9px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.letterSpacing = "3px";
  ctx.fillText("A JOURNEY THROUGH TIME", 256, 421);
  ctx.letterSpacing = "0px";

  // KYOTO lettering
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "900 62px 'Arial Black', Impact, sans-serif";
  ctx.fillStyle = "#d6a34e";
  ctx.fillText("KYOTO", 256, 464);

  // Letter highlights / vintage misprint
  ctx.fillStyle = "rgba(255,220,126,0.35)";
  ctx.font = "900 62px 'Arial Black', Impact, sans-serif";
  ctx.fillText("KYOTO", 254.5, 462.5);

  // Decorative rules around title
  ctx.strokeStyle = "#d6a34e";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(82, 492); ctx.lineTo(177, 492);
  ctx.moveTo(335, 492); ctx.lineTo(430, 492);
  ctx.stroke();
  ctx.fillStyle = "#d6a34e";
  ctx.beginPath();
  ctx.arc(188, 492, 2.5, 0, Math.PI * 2);
  ctx.arc(324, 492, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Paper grain and edge wear
  ctx.globalAlpha = 0.09;
  for (let i = 0; i < 5500; i++) {
    const x = rnd(i + 4) * W;
    const y = rnd(i + 900) * H;
    const v = rnd(i + 2200) > 0.5 ? 255 : 40;
    ctx.fillStyle = `rgb(${v},${v * 0.82},${v * 0.55})`;
    ctx.fillRect(x, y, 0.6 + rnd(i) * 0.8, 0.6 + rnd(i + 8) * 0.8);
  }
  ctx.globalAlpha = 0.18;
  ctx.strokeStyle = "#75452f";
  ctx.lineWidth = 2;
  ctx.strokeRect(7, 7, 498, 498);
  ctx.globalAlpha = 1;
}