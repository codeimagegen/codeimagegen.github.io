async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rand = (() => {
    let s = 918273;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function ellipse(x, y, rx, ry, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  // Sky
  let sky = ctx.createLinearGradient(0, 0, 0, 285);
  sky.addColorStop(0, "#7eb8d8");
  sky.addColorStop(0.45, "#b8d9e5");
  sky.addColorStop(1, "#e8e4d4");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 290);

  // Soft clouds
  ctx.globalAlpha = 0.55;
  for (let i = 0; i < 28; i++) {
    let x = 20 + rand() * 470, y = 25 + rand() * 115;
    let rx = 18 + rand() * 45, ry = 5 + rand() * 14;
    ellipse(x, y, rx, ry, i % 3 === 0 ? "#ffffff" : "#f4f5ef");
  }
  ctx.globalAlpha = 1;

  // Distant mountain range
  path([[0,205],[35,181],[68,193],[108,148],[145,181],[188,132],[225,174],[267,119],[307,169],[348,137],[386,181],[425,145],[468,177],[512,151],[512,278],[0,278]], "#718e96");
  path([[0,218],[52,190],[91,204],[137,166],[174,197],[222,151],[263,190],[307,145],[347,194],[390,164],[430,199],[475,168],[512,188],[512,278],[0,278]], "#52747a");

  // Mountain snow highlights
  ctx.globalAlpha = 0.7;
  path([[78,177],[108,148],[126,174],[113,169],[103,178],[96,166]], "#dce8e5");
  path([[166,169],[188,132],[211,166],[197,157],[188,169],[181,153]], "#e8efeb");
  path([[239,153],[267,119],[292,157],[276,145],[266,160],[257,143]], "#edf3ee");
  path([[326,165],[348,137],[370,169],[354,157],[346,168]], "#dce9e6");
  path([[407,164],[425,145],[447,174],[432,163]], "#e5eeea");
  ctx.globalAlpha = 1;

  // Valley haze
  let haze = ctx.createLinearGradient(0, 205, 0, 310);
  haze.addColorStop(0, "rgba(220,232,224,0)");
  haze.addColorStop(1, "rgba(190,210,198,0.65)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 195, W, 120);

  // Far forest
  for (let i = 0; i < 145; i++) {
    let x = i * 4 + rand() * 5;
    let base = 278 + rand() * 18;
    let h = 18 + rand() * 42;
    let w = 5 + rand() * 10;
    ctx.fillStyle = rand() > 0.5 ? "#385e52" : "#466e5d";
    path([[x, base], [x + w / 2, base - h], [x + w, base]], ctx.fillStyle);
  }

  // Lake
  let lake = ctx.createLinearGradient(0, 265, 0, 365);
  lake.addColorStop(0, "#8eb8b8");
  lake.addColorStop(0.5, "#6e9e9e");
  lake.addColorStop(1, "#4f807f");
  path([[0,278],[90,270],[175,278],[255,267],[340,275],[420,264],[512,274],[512,365],[0,365]], lake);

  // Lake reflections
  ctx.globalAlpha = 0.35;
  for (let i = 0; i < 55; i++) {
    let y = 282 + rand() * 70;
    let x = rand() * 512;
    let len = 8 + rand() * 45;
    ctx.strokeStyle = rand() > 0.5 ? "#d4e2d8" : "#315f68";
    ctx.lineWidth = 0.5 + rand() * 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(Math.min(512, x + len), y + rand() * 1.5);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Near shoreline trees
  for (let i = 0; i < 70; i++) {
    let x = i * 8 + rand() * 7;
    let base = 337 + rand() * 22;
    let h = 28 + rand() * 55;
    let w = 9 + rand() * 15;
    ctx.fillStyle = rand() > 0.45 ? "#244b3e" : "#315d43";
    path([[x - w / 2, base], [x, base - h], [x + w / 2, base]], ctx.fillStyle);
    ctx.fillStyle = "#1d4035";
    ctx.fillRect(x - 1, base - 5, 2, 8);
  }

  // Deck background edge
  path([[0,347],[512,337],[512,512],[0,512]], "#70452b");

  // Wooden deck planks in perspective
  const plankColors = ["#9a6238", "#87512e", "#a86d40", "#754428", "#9d6035"];
  for (let i = 0; i < 13; i++) {
    let y = 350 + i * 15;
    let nextY = 350 + (i + 1) * 15;
    ctx.fillStyle = plankColors[i % plankColors.length];
    path([[0, y], [512, y - 8], [512, nextY - 8], [0, nextY]], ctx.fillStyle);
    ctx.strokeStyle = "rgba(48,27,16,0.55)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y - 8);
    ctx.stroke();

    // wood grain
    ctx.globalAlpha = 0.22;
    for (let j = 0; j < 5; j++) {
      let gy = y + 3 + rand() * 10;
      ctx.strokeStyle = "#3e2417";
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(rand() * 80, gy);
      ctx.bezierCurveTo(150, gy - 4, 330, gy + 4, 512, gy - 8);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  // Vertical deck seams
  ctx.strokeStyle = "rgba(50,28,17,0.45)";
  ctx.lineWidth = 1.2;
  [72, 178, 292, 405, 486].forEach((x, i) => {
    ctx.beginPath();
    ctx.moveTo(x, 347);
    ctx.lineTo(x + (x - 256) * 0.25, 512);
    ctx.stroke();
  });

  // Hot tub shadow
  ctx.globalAlpha = 0.35;
  ellipse(270, 447, 175, 42, "#1e1712");
  ctx.globalAlpha = 1;

  // Hot tub outer body
  let tubSide = ctx.createLinearGradient(0, 365, 0, 475);
  tubSide.addColorStop(0, "#5a3525");
  tubSide.addColorStop(0.35, "#7a482e");
  tubSide.addColorStop(1, "#3b241b");
  path([[112,374],[350,365],[414,397],[405,458],[370,482],[164,478],[119,447]], tubSide, "#2e1c15", 2);

  // Wood staves on side
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(112,374); ctx.lineTo(350,365); ctx.lineTo(414,397);
  ctx.lineTo(405,458); ctx.lineTo(370,482); ctx.lineTo(164,478);
  ctx.lineTo(119,447); ctx.closePath();
  ctx.clip();
  for (let x = 105; x < 430; x += 11) {
    ctx.strokeStyle = x % 22 === 0 ? "rgba(210,145,82,0.35)" : "rgba(30,15,10,0.4)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, 360);
    ctx.lineTo(x + 8, 490);
    ctx.stroke();
  }
  ctx.restore();

  // Metal bands
  ctx.strokeStyle = "#3a3029";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(120, 414); ctx.quadraticCurveTo(260, 432, 410, 410); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(126, 449); ctx.quadraticCurveTo(265, 468, 403, 447); ctx.stroke();
  ctx.strokeStyle = "rgba(205,185,150,0.45)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(122, 411); ctx.quadraticCurveTo(260, 429, 409, 407); ctx.stroke();

  // Tub rim
  ellipse(258, 376, 126, 57, "#3a241a", "#241710", 3);
  ellipse(258, 372, 121, 52, "#b88755", "#d5a873", 3);
  ellipse(258, 371, 108, 43, "#315d5d", "#503322", 4);

  // Water
  let water = ctx.createRadialGradient(245, 358, 8, 258, 371, 110);
  water.addColorStop(0, "#8ed1c9");
  water.addColorStop(0.45, "#4da3a0");
  water.addColorStop(1, "#236d72");
  ellipse(258, 371, 104, 39, water);

  // Water ripples and bubbles
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(258, 371, 101, 37, 0, 0, Math.PI * 2);
  ctx.clip();
  for (let i = 0; i < 42; i++) {
    let x = 165 + rand() * 185, y = 344 + rand() * 53;
    ctx.strokeStyle = rand() > 0.4 ? "rgba(220,255,242,0.55)" : "rgba(15,92,96,0.5)";
    ctx.lineWidth = 0.7 + rand() * 1.2;
    ctx.beginPath();
    ctx.ellipse(x, y, 2 + rand() * 7, 0.7 + rand() * 2, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 0; i < 22; i++) {
    let x = 180 + rand() * 155, y = 350 + rand() * 38;
    ellipse(x, y, 1 + rand() * 2.5, 1 + rand() * 2, "rgba(235,255,245,0.75)");
  }
  ctx.restore();

  // Rim highlights and controls
  ctx.strokeStyle = "rgba(255,225,177,0.7)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(258, 371, 117, 49, 0, Math.PI * 1.08, Math.PI * 1.82);
  ctx.stroke();

  let panel = ctx.createLinearGradient(0, 0, 0, 1);
  panel.addColorStop(0, "#d8d0bd");
  panel.addColorStop(1, "#665e53");
  path([[337,357],[365,359],[367,380],[340,378]], panel, "#332b25", 1.5);
  ellipse(347, 366, 3.5, 3.5, "#55c8b4", "#202c28", 1);
  ellipse(356, 367, 3.5, 3.5, "#e8a83d", "#202c28", 1);
  ctx.fillStyle = "#302c27";
  ctx.fillRect(344, 373, 15, 2);

  // Steam
  ctx.globalAlpha = 0.22;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    let x = 195 + i * 18;
    ctx.beginPath();
    ctx.moveTo(x, 347);
    ctx.bezierCurveTo(x - 8, 330, x + 10, 318, x + 2, 300);
    ctx.bezierCurveTo(x - 5, 287, x + 8, 278, x + 4, 266);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Foreground railing posts
  ctx.fillStyle = "#4a2d1d";
  ctx.fillRect(18, 292, 9, 112);
  ctx.fillRect(478, 286, 9, 112);
  ctx.fillStyle = "#704329";
  ctx.fillRect(15, 286, 15, 8);
  ctx.fillRect(475, 280, 15, 8);
  ctx.strokeStyle = "#60391f";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(20, 307); ctx.lineTo(484, 300); ctx.stroke();
  ctx.strokeStyle = "rgba(210,145,82,0.45)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(20, 304); ctx.lineTo(484, 297); ctx.stroke();

  // Warm sunlight vignette
  let vignette = ctx.createRadialGradient(256, 250, 180, 256, 256, 390);
  vignette.addColorStop(0.6, "rgba(255,245,210,0)");
  vignette.addColorStop(1, "rgba(24,20,16,0.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}