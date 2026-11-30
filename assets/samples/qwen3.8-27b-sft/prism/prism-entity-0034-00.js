async function render(stage) {
  const W = 512, H = 512;
  stage.innerHTML = "";
  stage.style.cssText = "position:relative;width:512px;height:512px;overflow:hidden;background:#08090f;";

  const canvas = document.createElement("canvas");
  canvas.width = W * 2;
  canvas.height = H * 2;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const rand = (() => {
    let s = 728391;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function path(points, fill, stroke, lw = 1) {
    ctx.beginPath();
    points.forEach((p, i) => {
      if (p.length === 2) i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
      else ctx.bezierCurveTo(...p);
    });
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = lw, ctx.stroke();
  }

  function ellipse(x, y, rx, ry, fill, rot = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  // Background darkness
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#070a15");
  bg.addColorStop(.45, "#171522");
  bg.addColorStop(1, "#030407");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Stage haze
  ctx.save();
  ctx.filter = "blur(22px)";
  const haze = ctx.createRadialGradient(245, 170, 20, 245, 170, 280);
  haze.addColorStop(0, "rgba(179,108,255,.24)");
  haze.addColorStop(.38, "rgba(76,104,183,.13)");
  haze.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, W, 390);
  ctx.restore();

  // Back wall beams
  for (let i = 0; i < 12; i++) {
    const x = 14 + i * 47;
    const beam = ctx.createLinearGradient(x, 0, x + 30, 365);
    beam.addColorStop(0, `rgba(152,169,255,${0.025 + rand() * .05})`);
    beam.addColorStop(1, "rgba(104,49,190,0)");
    path([[x, 0], [x + 18, 0], [x + 85, 360], [x + 45, 360]], beam);
  }

  // Speaker racks
  ctx.fillStyle = "#0b0d12";
  ctx.fillRect(0, 64, 58, 230);
  ctx.fillRect(454, 54, 58, 244);
  for (let y = 74; y < 275; y += 37) {
    ctx.strokeStyle = "rgba(112,120,145,.18)";
    ctx.lineWidth = 2;
    ctx.strokeRect(5, y, 48, 29);
    ctx.strokeRect(459, y, 48, 29);
    ctx.fillStyle = "rgba(16,20,28,.85)";
    ctx.fillRect(8, y + 3, 42, 22);
    ctx.fillRect(462, y + 3, 42, 22);
  }

  // Bright stage lights
  const lights = [
    [55, 25, 12, 210, "rgba(93,133,255,.16)"],
    [143, 12, 14, 265, "rgba(239,194,255,.14)"],
    [350, 12, 16, 255, "rgba(119,155,255,.16)"],
    [452, 20, 12, 225, "rgba(255,116,202,.13)"]
  ];
  for (const [x, y, r, end, color] of lights) {
    ctx.save();
    ctx.filter = "blur(11px)";
    const g = ctx.createRadialGradient(x, y, 1, x, y, r * 2);
    g.addColorStop(0, "rgba(255,255,255,.95)");
    g.addColorStop(.2, "rgba(180,205,255,.72)");
    g.addColorStop(1, "rgba(150,145,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r * 2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    path([[x - 6, y], [x + 6, y], [x + 36, end], [x - 34, end]], color);
    ellipse(x, y, 5, 3, "#e6efff");
  }

  // Drummer glow
  ctx.save();
  ctx.filter = "blur(18px)";
  ellipse(350, 218, 95, 105, "rgba(234,133,255,.22)");
  ellipse(180, 245, 80, 95, "rgba(96,159,255,.16)");
  ctx.restore();

  // Drum kit in background
  function drum(x, y, r, color, edge) {
    const g = ctx.createRadialGradient(x - r*.3, y-r*.35, 2, x, y, r);
    g.addColorStop(0, "#f7d9e6");
    g.addColorStop(.42, color);
    g.addColorStop(1, "#12111a");
    ellipse(x, y, r, r * .74, g);
    ctx.strokeStyle = edge;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(x, y, r, r*.74, 0, 0, Math.PI*2); ctx.stroke();
    ellipse(x, y, r*.75, r*.52, "rgba(42,26,53,.86)");
    ellipse(x, y-1, r*.63, r*.41, "rgba(161,111,175,.22)");
  }

  ctx.strokeStyle = "#777b87";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(349, 164); ctx.lineTo(349, 322); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(349, 187); ctx.lineTo(313, 229); ctx.moveTo(349, 187); ctx.lineTo(397, 228); ctx.stroke();
  drum(292, 257, 39, "#b875a8", "#dbb5d4");
  drum(405, 253, 42, "#c380b0", "#e6c3df");
  drum(350, 294, 55, "#9e6297", "#d4b2ca");
  ellipse(347, 235, 43, 13, "rgba(154,155,186,.75)", -.1);
  ellipse(348, 233, 40, 10, "#b9b8ca");
  ellipse(400, 212, 28, 9, "rgba(194,194,211,.65)", .08);
  ellipse(291, 208, 24, 8, "rgba(196,196,212,.58)", -.15);

  // Drummer body
  path([[318, 231], [325, 186], [341, 174], [356, 176], [374, 191], [388, 233], [378, 281], [314, 281]], "#151721");
  ellipse(347, 169, 18, 24, "#7c4d40");
  ellipse(345, 160, 18, 17, "#25202a");
  path([[330, 169], [327, 184], [312, 204], [325, 207], [343, 186]], "#925c4a");
  path([[361, 182], [382, 199], [396, 202], [391, 190], [372, 177]], "#925c4a");
  ellipse(317, 202, 5, 4, "#d1a08b");
  ellipse(395, 201, 5, 4, "#d1a08b");
  ctx.strokeStyle = "#e0d2bd";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(318, 201); ctx.lineTo(379, 183); ctx.moveTo(395, 200); ctx.lineTo(344, 181); ctx.stroke();

  // Floor
  const floor = ctx.createLinearGradient(0, 320, 0, 512);
  floor.addColorStop(0, "#17131a");
  floor.addColorStop(1, "#020204");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 322, W, H-322);
  for (let i = 0; i < 24; i++) {
    ctx.strokeStyle = `rgba(151,120,170,${.025 + rand()*.05})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(256 + (rand()-.5)*55, 320);
    ctx.lineTo(rand()*512, 512);
    ctx.stroke();
  }

  // Main performer shadow
  ellipse(249, 494, 113, 20, "rgba(0,0,0,.7)");

  // Main performer torso / shirt
  const shirt = ctx.createLinearGradient(180, 245, 327, 430);
  shirt.addColorStop(0, "#292d37");
  shirt.addColorStop(.35, "#12151d");
  shirt.addColorStop(.78, "#05070b");
  shirt.addColorStop(1, "#1c1b25");
  path([
    [218, 242], [192, 253], [171, 292], [183, 357],
    [164, 426], [192, 453], [300, 451], [329, 422],
    [307, 353], [322, 291], [298, 253], [270, 240]
  ], shirt, "rgba(161,166,188,.18)", 1);

  // Shirt folds
  ctx.strokeStyle = "rgba(116,126,145,.28)";
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 12; i++) {
    const x = 190 + rand()*110;
    ctx.beginPath();
    ctx.moveTo(x, 276 + rand()*30);
    ctx.bezierCurveTo(x-18, 320, x+18, 378, x-10, 442);
    ctx.stroke();
  }

  // Neck
  path([[232, 211], [268, 210], [274, 246], [255, 260], [231, 245]], "#a96e56");
  path([[231, 230], [268, 230], [271, 247], [254, 256], [235, 243]], "rgba(72,35,35,.45)");

  // Head silhouette
  ellipse(248, 184, 34, 45, "#b9785d");
  // hair
  path([
    [214, 190], [215, 164], [226, 143], [246, 135],
    [267, 139], [281, 157], [280, 185], [273, 177],
    [270, 158], [255, 149], [239, 151], [225, 169], [222, 194]
  ], "#34303a");
  path([[221, 157], [229, 139], [248, 132], [267, 140], [279, 158], [270, 154], [261, 144], [246, 148], [234, 145], [228, 166]], "#56505b");
  // ears
  ellipse(214, 186, 6, 10, "#a96752");
  ellipse(280, 186, 5, 10, "#9d604e");

  // facial planes
  ellipse(237, 183, 3, 2, "#24202a");
  ellipse(262, 183, 3, 2, "#24202a");
  path([[245, 184], [241, 200], [248, 202]], "rgba(92,49,45,.48)");
  path([[237, 210], [248, 213], [260, 209], [251, 218]], "#542d31");
  path([[237, 211], [248, 214], [259, 210]], null, "#32191f", 1);
  ellipse(223, 194, 10, 7, "rgba(225,128,105,.13)");
  ellipse(271, 194, 8, 7, "rgba(225,128,105,.10)");

  // guitar neck behind hand
  ctx.save();
  ctx.translate(258, 324);
  ctx.rotate(-.42);
  const neck = ctx.createLinearGradient(-3, 0, 7, 0);
  neck.addColorStop(0, "#6a4430");
  neck.addColorStop(.4, "#bd8d61");
  neck.addColorStop(.55, "#3d281f");
  neck.addColorStop(1, "#8a5b3d");
  ctx.fillStyle = neck;
  ctx.fillRect(-5, -128, 11, 134);
  ctx.fillStyle = "#16151b";
  ctx.fillRect(-3, -130, 7, 133);
  for (let y = -120; y < 1; y += 12) {
    ctx.strokeStyle = "rgba(223,202,160,.6)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(-3, y); ctx.lineTo(4, y); ctx.stroke();
  }
  ctx.fillStyle = "#8d6b46";
  ctx.fillRect(-14, -147, 29, 19);
  ctx.restore();

  // Guitar body
  ctx.save();
  ctx.translate(233, 343);
  ctx.rotate(-.43);
  const guitar = ctx.createRadialGradient(-10, -10, 5, 0, 4, 76);
  guitar.addColorStop(0, "#e5ad64");
  guitar.addColorStop(.32, "#b56e35");
  guitar.addColorStop(.75, "#713b24");
  guitar.addColorStop(1, "#301c18");
  ctx.beginPath();
  ctx.moveTo(-2, -54);
  ctx.bezierCurveTo(-42, -52, -55, -22, -43, 4);
  ctx.bezierCurveTo(-34, 25, -47, 31, -45, 55);
  ctx.bezierCurveTo(-43, 83, -16, 95, 5, 80);
  ctx.bezierCurveTo(22, 67, 15, 54, 25, 34);
  ctx.bezierCurveTo(37, 11, 25, -20, 6, -30);
  ctx.bezierCurveTo(8, -49, 8, -54, -2, -54);
  ctx.fillStyle = guitar; ctx.fill();
  ctx.strokeStyle = "#d9a469"; ctx.lineWidth = 2; ctx.stroke();

  ellipse(0, 4, 17, 17, "#241713");
  ellipse(0, 4, 11, 11, "#09090c");
  ellipse(28, 5, 3, 3, "#e8d1a2");
  ctx.fillStyle = "#e1c497";
  ctx.fillRect(-24, 67, 47, 7);
  ctx.strokeStyle = "rgba(255,236,193,.78)";
  ctx.lineWidth = .7;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(-25, 69+i); ctx.lineTo(23, 69+i); ctx.stroke();
  }
  ctx.restore();

  // Arms over guitar
  path([[293, 268], [314, 277], [323, 306], [300, 334], [282, 327], [295, 302]], "#a96b53");
  path([[198, 274], [212, 274], [229, 314], [251, 326], [246, 341], [224, 336], [198, 302]], "#b4765a");

  // Fretting hand
  ellipse(276, 316, 11, 9, "#b87559", -.45);
  ctx.strokeStyle = "#d18d6e";
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(276, 316); ctx.lineTo(286, 303); ctx.moveTo(280, 318); ctx.lineTo(291, 307); ctx.stroke();

  // Strumming arm and hand
  path([[297, 281], [316, 294], [309, 325], [286, 351], [276, 342], [294, 313]], "#ae7057");
  ellipse(279, 347, 10, 8, "#c17e60", -.5);
  ctx.strokeStyle = "#d48d6c";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(279, 347); ctx.lineTo(268, 337); ctx.moveTo(281, 349); ctx.lineTo(270, 342); ctx.stroke();

  // Cable
  ctx.strokeStyle = "rgba(0,0,0,.78)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(219, 398);
  ctx.bezierCurveTo(226, 439, 176, 421, 178, 471);
  ctx.bezierCurveTo(179, 500, 242, 488, 238, 512);
  ctx.stroke();

  // Foreground lens flare
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.filter = "blur(8px)";
  ellipse(115, 151, 22, 22, "rgba(122,166,255,.15)");
  ellipse(430, 321, 18, 18, "rgba(255,111,196,.12)");
  ctx.restore();

  // Fine film grain
  const image = ctx.getImageData(0, 0, W*2, H*2);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rand() - .5) * 11;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i+1] = Math.max(0, Math.min(255, d[i+1] + n));
    d[i+2] = Math.max(0, Math.min(255, d[i+2] + n));
  }
  ctx.putImageData(image, 0, 0);

  // Vignette
  const vignette = ctx.createRadialGradient(256, 245, 175, 256, 256, 390);
  vignette.addColorStop(.45, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.72)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}