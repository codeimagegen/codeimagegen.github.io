async function render(stage) {
  const W = 512, H = 512, dpr = Math.max(1, devicePixelRatio || 1);
  const canvas = document.createElement("canvas");
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let seed = 87431;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  function path(points, close = false) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    if (close) ctx.closePath();
  }

  function ellipse(x, y, rx, ry, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 340);
  sky.addColorStop(0, "#7eb8cf");
  sky.addColorStop(0.45, "#c8d9d2");
  sky.addColorStop(0.78, "#f2d9a8");
  sky.addColorStop(1, "#e8b878");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft clouds
  for (let i = 0; i < 28; i++) {
    const x = rand() * 560 - 20;
    const y = 35 + rand() * 145;
    const rx = 25 + rand() * 65;
    const ry = 4 + rand() * 12;
    ellipse(x, y, rx, ry, "#fffdf1", 0.08 + rand() * 0.1);
  }

  // Distant hills
  ctx.fillStyle = "#9a9d72";
  ctx.beginPath();
  ctx.moveTo(0, 278);
  ctx.quadraticCurveTo(65, 225, 130, 267);
  ctx.quadraticCurveTo(205, 195, 285, 263);
  ctx.quadraticCurveTo(370, 210, 512, 258);
  ctx.lineTo(512, 340);
  ctx.lineTo(0, 340);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#777d55";
  ctx.beginPath();
  ctx.moveTo(0, 298);
  ctx.quadraticCurveTo(80, 255, 165, 292);
  ctx.quadraticCurveTo(260, 245, 345, 288);
  ctx.quadraticCurveTo(430, 245, 512, 280);
  ctx.lineTo(512, 350);
  ctx.lineTo(0, 350);
  ctx.closePath();
  ctx.fill();

  // Greek white village on hillside
  const houses = [
    [38, 278, 22, 14], [68, 267, 28, 18], [103, 280, 18, 12],
    [390, 267, 25, 16], [423, 255, 31, 22], [462, 273, 22, 14],
    [487, 263, 18, 18]
  ];
  houses.forEach(([x, y, w, h]) => {
    ctx.fillStyle = "#f5f0dc";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#d9d2b8";
    ctx.fillRect(x + 2, y + h - 3, w - 4, 3);
    ctx.fillStyle = "#31789a";
    ctx.fillRect(x + w * .25, y + 5, 4, 5);
    ctx.fillRect(x + w * .65, y + 5, 4, 5);
  });

  // Church domes and crosses
  function church(x, y, s) {
    ctx.fillStyle = "#f7f3e1";
    ctx.fillRect(x, y, s * 1.4, s);
    ctx.fillStyle = "#28789a";
    ctx.beginPath();
    ctx.arc(x + s * .7, y, s * .55, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = "#28789a";
    ctx.fillRect(x + s * .65, y - s * .75, s * .1, s * .35);
    ctx.fillRect(x + s * .53, y - s * .62, s * .34, s * .08);
  }
  church(82, 258, 14);
  church(438, 242, 16);

  // Olive grove rows
  ctx.fillStyle = "#6e7545";
  ctx.beginPath();
  ctx.moveTo(0, 315);
  ctx.quadraticCurveTo(130, 285, 255, 320);
  ctx.quadraticCurveTo(390, 285, 512, 310);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Furrows
  for (let i = 0; i < 14; i++) {
    const y = 325 + i * 12;
    ctx.strokeStyle = `rgba(194,157,87,${0.25 + i * .015})`;
    ctx.lineWidth = 2 + i * .15;
    ctx.beginPath();
    ctx.moveTo(0, y + 20);
    ctx.quadraticCurveTo(250, y - 18, 512, y + 8);
    ctx.stroke();
  }

  // Distant olive trees
  for (let i = 0; i < 45; i++) {
    const x = rand() * 512;
    const y = 295 + rand() * 75;
    const s = 3 + rand() * 7;
    ctx.strokeStyle = "#514d32";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y + s * 2);
    ctx.lineTo(x + (rand() - .5) * 3, y);
    ctx.stroke();
    ellipse(x, y, s * 1.4, s * .7, "#5e6840", .8);
    ellipse(x - s * .5, y + 1, s, s * .55, "#707947", .7);
    ellipse(x + s * .6, y + 1, s, s * .55, "#4d5937", .7);
  }

  // Ground shadow
  const shadow = ctx.createRadialGradient(256, 438, 10, 256, 438, 145);
  shadow.addColorStop(0, "rgba(38,35,20,.45)");
  shadow.addColorStop(1, "rgba(38,35,20,0)");
  ctx.fillStyle = shadow;
  ctx.fillRect(100, 390, 310, 100);

  // Tree trunk main silhouette
  ctx.fillStyle = "#4a3522";
  ctx.beginPath();
  ctx.moveTo(226, 442);
  ctx.bezierCurveTo(232, 405, 237, 365, 231, 326);
  ctx.bezierCurveTo(226, 292, 210, 267, 194, 244);
  ctx.bezierCurveTo(207, 250, 225, 263, 239, 282);
  ctx.bezierCurveTo(241, 247, 237, 218, 244, 188);
  ctx.bezierCurveTo(252, 220, 258, 250, 256, 282);
  ctx.bezierCurveTo(274, 252, 294, 228, 322, 211);
  ctx.bezierCurveTo(297, 244, 278, 273, 273, 307);
  ctx.bezierCurveTo(286, 285, 307, 270, 337, 260);
  ctx.bezierCurveTo(307, 286, 286, 310, 280, 344);
  ctx.bezierCurveTo(276, 378, 286, 414, 294, 442);
  ctx.closePath();
  ctx.fill();

  // Trunk warm lit side
  ctx.fillStyle = "#765137";
  ctx.beginPath();
  ctx.moveTo(244, 440);
  ctx.bezierCurveTo(248, 390, 252, 350, 247, 310);
  ctx.bezierCurveTo(244, 278, 250, 235, 253, 207);
  ctx.bezierCurveTo(263, 255, 263, 285, 258, 315);
  ctx.bezierCurveTo(255, 355, 267, 405, 270, 440);
  ctx.closePath();
  ctx.fill();

  // Branches
  const branches = [
    [[247,310],[218,278],[181,258],[145,244]],
    [[244,290],[218,247],[190,218],[163,198]],
    [[253,275],[278,235],[310,207],[347,188]],
    [[263,310],[302,278],[344,267],[382,247]],
    [[238,325],[205,302],[168,294],[130,278]],
    [[270,330],[310,310],[355,302],[405,282]]
  ];
  branches.forEach((b, i) => {
    ctx.strokeStyle = i % 2 ? "#5a3d27" : "#6b482d";
    ctx.lineWidth = 8 - i * .5;
    ctx.beginPath();
    ctx.moveTo(b[0][0], b[0][1]);
    for (let j = 1; j < b.length; j++) ctx.lineTo(b[j][0], b[j][1]);
    ctx.stroke();
    ctx.strokeStyle = "rgba(151,105,62,.45)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(b[0][0] - 1, b[0][1]);
    for (let j = 1; j < b.length; j++) ctx.lineTo(b[j][0] - 1, b[j][1]);
    ctx.stroke();
  });

  // Fine twigs
  const twigs = [
    [[181,258],[165,232],[148,218]], [[190,218],[188,190],[177,170]],
    [[310,207],[326,181],[350,163]], [[344,267],[370,237],[397,225]],
    [[168,294],[145,270],[120,263]], [[355,302],[382,275],[414,268]],
    [[218,278],[207,245],[211,220]], [[278,235],[285,205],[278,181]]
  ];
  ctx.strokeStyle = "#5a3d27";
  ctx.lineWidth = 3;
  twigs.forEach(t => {
    ctx.beginPath();
    ctx.moveTo(t[0][0], t[0][1]);
    ctx.lineTo(t[1][0], t[1][1]);
    ctx.lineTo(t[2][0], t[2][1]);
    ctx.stroke();
  });

  // Canopy clusters
  const clusters = [
    [145,218,42,28], [177,188,48,34], [218,174,45,32], [263,166,52,35],
    [310,177,50,34], [350,198,48,31], [385,225,42,28], [408,263,35,25],
    [125,255,38,27], [165,245,50,32], [215,225,55,38], [270,218,58,40],
    [325,235,55,35], [365,265,48,30], [205,285,48,30], [285,278,55,32]
  ];

  clusters.forEach(([x, y, rx, ry], idx) => {
    ellipse(x + 4, y + 5, rx, ry, "#3e542e", .9);
    ellipse(x - 5, y - 3, rx * .82, ry * .82, idx % 2 ? "#667844" : "#5b6e3d", .95);
    ellipse(x - rx * .25, y - ry * .3, rx * .45, ry * .35, "#829052", .55);
  });

  // Individual olive leaves / foliage texture
  for (let i = 0; i < 700; i++) {
    const c = clusters[Math.floor(rand() * clusters.length)];
    const x = c[0] + (rand() - .5) * c[2] * 1.7;
    const y = c[1] + (rand() - .5) * c[3] * 1.5;
    const dx = (x - c[0]) / c[2], dy = (y - c[1]) / c[3];
    if (dx * dx + dy * dy > 1) continue;
    const size = 1.5 + rand() * 3.5;
    const colors = ["#4a6135", "#5d713d", "#718047", "#879354", "#3d542f"];
    ctx.fillStyle = colors[Math.floor(rand() * colors.length)];
    ctx.globalAlpha = .55 + rand() * .4;
    ctx.beginPath();
    ctx.ellipse(x, y, size * 1.4, size * .55, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Olives
  for (let i = 0; i < 55; i++) {
    const c = clusters[Math.floor(rand() * clusters.length)];
    const x = c[0] + (rand() - .5) * c[2] * 1.3;
    const y = c[1] + (rand() - .5) * c[3] * 1.1;
    ellipse(x, y, 2 + rand() * 1.5, 2 + rand() * 1.5, rand() > .5 ? "#3b4328" : "#7a6b35", .8);
  }

  // Trunk bark lines
  ctx.strokeStyle = "rgba(35,24,16,.55)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 18; i++) {
    const x = 235 + rand() * 45;
    ctx.beginPath();
    ctx.moveTo(x, 438);
    ctx.bezierCurveTo(x - 8 + rand() * 16, 390, x + (rand() - .5) * 20, 340, x + (rand() - .5) * 15, 290);
    ctx.stroke();
  }

  // Roots
  ctx.strokeStyle = "#4a3522";
  ctx.lineWidth = 9;
  [[245,435,205,451,165,454],[258,438,290,451,340,454],[270,438,310,442,370,447],[238,438,215,447,190,462]].forEach(r => {
    ctx.beginPath();
    ctx.moveTo(r[0], r[1]);
    ctx.quadraticCurveTo(r[2], r[3], r[4], r[5]);
    ctx.stroke();
  });

  // Foreground grass
  for (let i = 0; i < 120; i++) {
    const x = rand() * 512;
    const y = 445 + rand() * 67;
    const h = 4 + rand() * 14;
    ctx.strokeStyle = rand() > .5 ? "rgba(75,82,38,.7)" : "rgba(145,125,62,.6)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rand() - .5) * 5, y - h / 2, x + (rand() - .5) * 8, y - h);
    ctx.stroke();
  }

  // Warm sunlight glow
  const glow = ctx.createRadialGradient(420, 90, 0, 420, 90, 220);
  glow.addColorStop(0, "rgba(255,235,170,.22)");
  glow.addColorStop(1, "rgba(255,235,170,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 250, 390);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(24,28,18,.22)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}