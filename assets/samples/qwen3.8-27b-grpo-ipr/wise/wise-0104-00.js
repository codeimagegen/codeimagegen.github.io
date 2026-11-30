async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement("canvas");
  canvas.width = W * 2;
  canvas.height = H * 2;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 84721;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const path = (points, close = true) => {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    if (close) ctx.closePath();
  };

  const poly = (points, fill, stroke, width = 1) => {
    path(points);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  };

  const ellipse = (x, y, rx, ry, fill, stroke, width = 1) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  };

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#102b43");
  sky.addColorStop(0.35, "#3b6e83");
  sky.addColorStop(0.68, "#d18a5e");
  sky.addColorStop(1, "#e8b06e");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Glow behind statue
  const glow = ctx.createRadialGradient(270, 175, 10, 270, 175, 260);
  glow.addColorStop(0, "rgba(255,214,145,.48)");
  glow.addColorStop(0.45, "rgba(244,166,104,.18)");
  glow.addColorStop(1, "rgba(255,180,100,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Clouds
  for (let i = 0; i < 35; i++) {
    const x = rand() * 560 - 25;
    const y = 35 + rand() * 210;
    const w = 35 + rand() * 110;
    const h = 3 + rand() * 14;
    const g = ctx.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0, "rgba(255,220,180,0)");
    g.addColorStop(.5, `rgba(255,210,170,${0.025 + rand() * .06})`);
    g.addColorStop(1, "rgba(255,220,180,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y, w / 2, h, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Distant horizon
  ctx.fillStyle = "rgba(24,52,57,.45)";
  ctx.fillRect(0, 337, W, 8);
  for (let i = 0; i < 40; i++) {
    const x = i * 14 + rand() * 8;
    const h = 4 + rand() * 18;
    ctx.fillStyle = `rgba(20,48,52,${.25 + rand() * .3})`;
    ctx.fillRect(x, 337 - h, 5 + rand() * 10, h);
  }

  // Water
  const water = ctx.createLinearGradient(0, 340, 0, 512);
  water.addColorStop(0, "#285b63");
  water.addColorStop(1, "#092b38");
  ctx.fillStyle = water;
  ctx.fillRect(0, 340, W, 172);

  for (let i = 0; i < 180; i++) {
    const y = 342 + rand() * 170;
    const x = rand() * W;
    const len = 5 + rand() * (y - 330) * .35;
    ctx.strokeStyle = rand() > .55
      ? `rgba(244,177,108,${.04 + rand() * .14})`
      : `rgba(120,190,184,${.04 + rand() * .12})`;
    ctx.lineWidth = .5 + rand() * 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(Math.min(W, x + len), y + rand() * 1.5);
    ctx.stroke();
  }

  // Island base
  poly([[0,425],[45,414],[92,418],[137,407],[188,414],[235,405],[285,414],[330,408],[382,418],[430,410],[512,420],[512,512],[0,512]], "#173b3d");
  poly([[0,438],[70,428],[145,432],[210,421],[285,430],[365,420],[445,430],[512,425],[512,512],[0,512]], "#102e32");

  // Pedestal shadow
  ellipse(267, 468, 145, 22, "rgba(0,0,0,.35)");

  // Pedestal lower steps
  poly([[145,447],[378,447],[397,466],[126,466]], "#6e4a35", "#3b2c27", 1);
  poly([[126,466],[397,466],[414,481],[111,481]], "#8a5a3c", "#402d25", 1);
  poly([[111,481],[414,481],[430,496],[96,496]], "#5a3d31", "#302522", 1);
  poly([[96,496],[430,496],[445,512],[78,512]], "#754832", "#302522", 1);

  // Pedestal main
  const ped = ctx.createLinearGradient(145, 0, 375, 0);
  ped.addColorStop(0, "#4e3429");
  ped.addColorStop(.18, "#9a6240");
  ped.addColorStop(.48, "#c1814d");
  ped.addColorStop(.72, "#75472f");
  ped.addColorStop(1, "#3d2c27");
  poly([[157,318],[365,318],[378,447],[145,447]], ped, "#382820", 2);

  // Pedestal panels
  poly([[169,333],[211,333],[207,433],[158,433]], "rgba(52,35,29,.35)", "rgba(218,145,83,.35)", 1);
  poly([[220,333],[263,333],[263,433],[214,433]], "rgba(235,157,87,.12)", "rgba(218,145,83,.3)", 1);
  poly([[272,333],[315,333],[322,433],[270,433]], "rgba(52,35,29,.28)", "rgba(218,145,83,.3)", 1);
  poly([[324,333],[354,333],[365,433],[329,433]], "rgba(235,157,87,.1)", "rgba(218,145,83,.3)", 1);

  // Pedestal top cap
  poly([[148,307],[373,307],[383,321],[139,321]], "#a96d43", "#3c2a22", 2);
  poly([[139,321],[383,321],[378,333],[145,333]], "#68412d", "#3c2a22", 1);

  // Statue crown spikes behind head
  const copperDark = "#54352a";
  const copperMid = "#8b4e31";
  const copperLight = "#c47a45";
  const copperHighlight = "#e0a061";

  // Crown rays
  const rays = [
    [[256,145],[247,72],[263,137]],
    [[267,143],[278,62],[278,140]],
    [[278,146],[307,82],[286,151]],
    [[247,148],[218,91],[253,157]],
    [[238,157],[198,126],[247,166]],
    [[291,157],[337,126],[286,169]]
  ];
  rays.forEach((r, i) => poly(r, i % 2 ? copperDark : copperMid, "#4a2e25", 1));

  // Crown band
  ellipse(267, 153, 43, 13, copperMid, "#4a2c23", 2);
  poly([[226,151],[232,139],[244,143],[251,132],[260,141],[269,128],[278,141],[288,132],[296,144],[307,140],[310,153]], copperLight, "#4a2c23", 1);

  // Head and neck
  poly([[252,164],[278,163],[282,188],[276,204],[255,204],[248,188]], copperMid, "#4a2c23", 1.5);
  ellipse(264, 158, 20, 27, copperLight, "#4a2c23", 1.5);

  // Face planes
  poly([[250,151],[263,143],[263,166],[255,177],[248,169]], "#d18a4e");
  poly([[263,143],[278,151],[276,166],[264,164]], "#71402c");
  poly([[255,177],[264,166],[276,166],[271,181],[261,185]], "#9a5534");
  poly([[258,158],[263,156],[267,158]], "#3d2924");
  ctx.strokeStyle = "rgba(55,32,25,.8)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(258, 174); ctx.lineTo(269, 174);
  ctx.stroke();

  // Hair
  poly([[246,157],[248,143],[258,134],[273,136],[283,148],[280,164],[275,157],[270,148],[258,146],[251,158]], copperDark);
  for (let i = 0; i < 8; i++) {
    ctx.strokeStyle = "rgba(218,137,75,.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(250 + i * 3, 145 + rand() * 5);
    ctx.quadraticCurveTo(255 + i * 3, 151, 251 + i * 3, 160);
    ctx.stroke();
  }

  // Torso robe silhouette
  poly([[252,198],[276,198],[294,218],[307,278],[326,315],[211,315],[228,276],[237,220]], copperMid, "#432b23", 2);

  // Torso light plane
  poly([[258,201],[270,201],[278,232],[267,285],[244,307],[232,302],[244,250]], copperLight);
  poly([[270,201],[278,204],[294,238],[286,282],[270,285]], "#71402c");
  poly([[244,250],[267,285],[252,313],[218,313],[232,276]], "#a96139");

  // Draped robe folds
  const folds = [
    [[[247,218],[252,270],[238,310]], "rgba(224,143,78,.55)"],
    [[[260,211],[263,267],[255,313]], "rgba(75,40,29,.55)"],
    [[[274,215],[278,267],[274,313]], "rgba(224,143,78,.4)"],
    [[[286,232],[292,275],[307,312]], "rgba(67,37,28,.6)"],
    [[[237,255],[250,282],[232,310]], "rgba(235,151,82,.35)"]
  ];
  folds.forEach(f => {
    ctx.strokeStyle = f[1];
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(f[0][0][0], f[0][0][1]);
    ctx.quadraticCurveTo(f[0][1][0], f[0][1][1], f[0][2][0], f[0][2][1]);
    ctx.stroke();
  });

  // Left arm holding tablet
  poly([[241,211],[230,218],[218,252],[207,278],[216,284],[232,258],[250,230]], copperLight, "#432b23", 1.5);
  poly([[230,218],[222,247],[211,273],[216,278],[237,237]], "#71402c");

  // Tablet
  poly([[198,247],[220,252],[216,298],[194,293]], "#6b3d2c", "#3d2923", 2);
  poly([[201,251],[216,255],[213,292],[198,288]], "#a9653d");
  ctx.strokeStyle = "rgba(226,151,84,.5)";
  ctx.lineWidth = 1;
  for (let y = 260; y < 285; y += 6) {
    ctx.beginPath(); ctx.moveTo(201, y); ctx.lineTo(213, y + 2); ctx.stroke();
  }

  // Right raised arm
  poly([[278,211],[291,216],[304,193],[313,164],[322,128],[331,130],[326,169],[318,204],[302,238],[286,244]], copperMid, "#432b23", 2);
  poly([[286,216],[296,211],[307,181],[316,137],[322,132],[316,174],[304,211],[294,232]], copperLight);
  poly([[304,193],[313,164],[322,128],[326,132],[318,174],[307,211]], "#71402c");

  // Torch hand
  ellipse(326, 126, 7, 10, copperLight, "#432b23", 1);
  // Torch handle
  poly([[323,126],[330,126],[329,108],[324,108]], "#6b3d2c", "#3d2923", 1);
  // Torch bowl
  poly([[318,109],[335,109],[331,101],[322,101]], "#a9653d", "#3d2923", 1);
  // Flame
  const flame = ctx.createRadialGradient(326, 91, 2, 326, 96, 20);
  flame.addColorStop(0, "#fff5b0");
  flame.addColorStop(.3, "#ffd35a");
  flame.addColorStop(.7, "#e8762d");
  flame.addColorStop(1, "rgba(232,94,30,0)");
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.moveTo(326, 103);
  ctx.quadraticCurveTo(313, 94, 323, 78);
  ctx.quadraticCurveTo(326, 88, 331, 75);
  ctx.quadraticCurveTo(337, 94, 329, 103);
  ctx.fill();

  // Statue base rim
  poly([[207,313],[327,313],[337,323],[198,323]], "#c07a45", "#432b23", 2);
  poly([[198,323],[337,323],[332,331],[203,331]], "#68412d", "#3d2923", 1);

  // Patina and weathering
  for (let i = 0; i < 220; i++) {
    const x = 195 + rand() * 145;
    const y = 130 + rand() * 190;
    if (rand() < .55) {
      ctx.fillStyle = rand() < .5 ? "rgba(38,91,78,.12)" : "rgba(245,174,96,.1)";
      ctx.beginPath();
      ctx.ellipse(x, y, .5 + rand() * 2.5, .3 + rand() * 1.2, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Foreground ripples
  for (let i = 0; i < 35; i++) {
    const y = 475 + rand() * 37;
    const x = rand() * 512;
    ctx.strokeStyle = `rgba(150,205,190,${.08 + rand() * .12})`;
    ctx.lineWidth = .5 + rand();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 15 + rand() * 55, y);
    ctx.stroke();
  }

  // Warm rim light
  ctx.strokeStyle = "rgba(255,194,116,.35)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(326, 128); ctx.lineTo(318, 174); ctx.lineTo(302, 220);
  ctx.stroke();

  // Vignette
  const vignette = ctx.createRadialGradient(256, 245, 180, 256, 256, 390);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,12,20,.42)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}