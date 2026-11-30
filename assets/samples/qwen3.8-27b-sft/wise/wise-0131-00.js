async function render(stage) {
  const W = 512, H = 512, dpr = Math.max(1, devicePixelRatio || 1);
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#b9d3e4;";
  
  const canvas = document.createElement("canvas");
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 83419;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const rr = (a, b) => a + rand() * (b - a);

  function ellipse(x, y, rx, ry, fill, alpha = 1, rot = 0) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  function line(x1, y1, x2, y2, width, color, alpha = 1) {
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

  function bezier(points, width, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 6) {
      ctx.bezierCurveTo(points[i], points[i + 1], points[i + 2], points[i + 3], points[i + 4], points[i + 5]);
    }
    ctx.stroke();
    ctx.restore();
  }

  // Sky
  let g = ctx.createLinearGradient(0, 0, 0, 340);
  g.addColorStop(0, "#92bad4");
  g.addColorStop(0.55, "#d8e3dd");
  g.addColorStop(1, "#f1d99b");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Soft hazy clouds
  for (let i = 0; i < 30; i++) {
    ellipse(rr(-20, 530), rr(38, 185), rr(25, 80), rr(5, 17), "#f8f4df", rr(.025, .09), rr(-.1, .1));
  }

  // Distant mountains
  ctx.beginPath();
  ctx.moveTo(0, 281);
  ctx.lineTo(0, 241);
  ctx.lineTo(45, 214);
  ctx.lineTo(83, 231);
  ctx.lineTo(130, 185);
  ctx.lineTo(173, 229);
  ctx.lineTo(223, 195);
  ctx.lineTo(268, 237);
  ctx.lineTo(326, 180);
  ctx.lineTo(380, 224);
  ctx.lineTo(425, 197);
  ctx.lineTo(512, 247);
  ctx.lineTo(512, 281);
  ctx.closePath();
  ctx.fillStyle = "#839d9d";
  ctx.globalAlpha = .55;
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.beginPath();
  ctx.moveTo(0, 270);
  ctx.lineTo(62, 241);
  ctx.lineTo(112, 249);
  ctx.lineTo(176, 222);
  ctx.lineTo(231, 252);
  ctx.lineTo(298, 225);
  ctx.lineTo(352, 247);
  ctx.lineTo(416, 220);
  ctx.lineTo(512, 266);
  ctx.lineTo(512, 301);
  ctx.lineTo(0, 301);
  ctx.closePath();
  ctx.fillStyle = "#738f85";
  ctx.globalAlpha = .58;
  ctx.fill();
  ctx.globalAlpha = 1;

  // Sea / far olive country
  ctx.fillStyle = "#769a9b";
  ctx.fillRect(0, 275, W, 42);
  for (let i = 0; i < 70; i++) {
    line(rr(0, 512), rr(280, 315), rr(0, 512), rr(280, 315), rr(.25, .8), "#dbe2d1", rr(.12, .38));
  }

  // Rolling earth
  g = ctx.createLinearGradient(0, 294, 0, 512);
  g.addColorStop(0, "#889b60");
  g.addColorStop(.35, "#9c9d58");
  g.addColorStop(1, "#68703d");
  ctx.fillStyle = g;
  ctx.fillRect(0, 300, W, 212);

  // Field ridges
  for (let i = 0; i < 90; i++) {
    const y = rr(319, 510);
    const x = rr(-30, 500);
    const len = rr(18, 130);
    line(x, y, x + len, y + rr(-5, 8), rr(.4, 1.5), rand() > .5 ? "#5d6d39" : "#c0ae62", rr(.08, .22));
  }

  // Distant vineyard rows
  for (let i = 0; i < 16; i++) {
    const y = 309 + i * 4.5;
    ctx.strokeStyle = i % 2 ? "#5f753e" : "#b3a65e";
    ctx.globalAlpha = .35;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 18) {
      ctx.lineTo(x, y + Math.sin(x * .055 + i) * 2);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Ground shadow
  ellipse(264, 438, 151, 20, "#333a28", .20);
  ellipse(253, 433, 118, 12, "#41432b", .16);

  // Tree roots
  bezier([250, 389, 214, 403, 174, 421, 124, 441], 10, "#57472c", .96);
  bezier([250, 397, 208, 415, 167, 446, 112, 455], 5, "#6e5b37", .9);
  bezier([266, 393, 300, 411, 344, 430, 408, 435], 11, "#59472c", .97);
  bezier([270, 400, 316, 422, 365, 448, 430, 450], 5, "#725d38", .9);
  bezier([240, 397, 222, 428, 211, 451, 188, 472], 5, "#6a5531", .85);
  bezier([279, 398, 288, 432, 304, 458, 322, 475], 6, "#624d2e", .88);

  // Main ancient trunk shadow
  ctx.save();
  ctx.shadowColor = "rgba(34,27,15,.35)";
  ctx.shadowBlur = 7;
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 5;
  bezier([257, 407, 251, 361, 248, 318, 255, 276], 40, "#503f28", 1);
  ctx.restore();

  // Main gnarled trunk
  bezier([257, 410, 245, 367, 252, 327, 263, 285], 29, "#6d5230", 1);
  bezier([263, 407, 273, 358, 271, 323, 264, 282], 17, "#917148", .8);
  bezier([250, 394, 231, 352, 234, 321, 249, 288], 13, "#8c6840", .9);
  bezier([248, 369, 264, 346, 255, 318, 271, 296], 5, "#4b3925", .75);
  bezier([263, 401, 253, 365, 270, 351, 261, 325], 4, "#c0955b", .45);
  bezier([242, 390, 251, 370, 243, 344, 252, 329], 3, "#d0a76a", .3);

  // Large branches
  const branches = [
    [260,310, 225,281, 187,264, 151,235],
    [257,293, 226,266, 198,242, 167,215],
    [264,304, 296,273, 330,251, 371,222],
    [267,288, 289,250, 315,220, 332,184],
    [252,287, 230,250, 217,219, 206,183],
    [272,324, 310,300, 354,287, 402,269],
    [246,325, 210,301, 174,286, 128,273],
    [272,272, 273,234, 282,201, 284,166],
    [237,284, 202,271, 171,262, 136,248]
  ];
  branches.forEach((p, i) => {
    bezier(p, i < 4 ? 10 : 7, "#59452c", 1);
    bezier(p.map((v, j) => j % 2 === 1 ? v - 1.5 : v + 2), i < 4 ? 4 : 2.5, "#a27a4a", .72);
  });

  // Small twigs
  const twigRoots = [
    [206,183, 177,155], [217,219, 180,183], [167,215, 142,179], [187,264, 147,234],
    [332,184, 354,145], [315,220, 354,188], [371,222, 401,185], [284,166, 303,132],
    [402,269, 439,238], [128,273, 96,238], [206,183, 197,139], [332,184, 321,139]
  ];
  twigRoots.forEach(t => {
    bezier([t[0],t[1], t[0]+(t[2]-t[0])*.25,t[1]+(t[3]-t[1])*.45, t[0]+(t[2]-t[0])*.65,t[1]+(t[3]-t[1])*.7, t[2],t[3]], 3, "#624a2d", .95);
  });

  // Canopy shadow blobs
  const canopyCenters = [
    [180,158,83,48],[228,133,72,49],[282,144,84,54],[338,170,89,54],
    [140,205,68,45],[192,218,78,51],[254,205,82,58],[319,224,78,50],
    [379,213,68,46],[231,93,49,31],[307,102,57,35],[365,145,52,39],
    [117,182,42,32],[411,244,49,32],[93,242,47,28],[350,259,58,34]
  ];
  canopyCenters.forEach(([x,y,rx,ry]) => {
    ellipse(x + 4, y + 6, rx, ry, "#3e5c39", .30, rr(-.2,.2));
  });

  // Leaf clusters
  const leafColors = ["#426338", "#4f753e", "#5b7b41", "#71874b", "#839356", "#355a36"];
  for (let i = 0; i < 1000; i++) {
    let c = canopyCenters[(rand() * canopyCenters.length) | 0];
    let x = c[0] + rr(-1,1) * c[2];
    let y = c[1] + rr(-1,1) * c[3];
    const edge = Math.pow((x-c[0])/(c[2]),2) + Math.pow((y-c[1])/(c[3]),2);
    if (edge > 1.08) continue;
    const size = rr(1.2, 4.6);
    const color = leafColors[(rand() * leafColors.length) | 0];
    ellipse(x, y, size * rr(.65,1.35), size * rr(.38,.8), color, rr(.35,.82), rr(-1.2,1.2));
  }

  // Sunlit leaf flecks
  for (let i = 0; i < 220; i++) {
    const c = canopyCenters[(rand() * canopyCenters.length) | 0];
    const x = c[0] + rr(-c[2], c[2]), y = c[1] + rr(-c[3], c[3]);
    if ((x-c[0])/(c[2]) ** 2 + (y-c[1])/(c[3]) ** 2 < 1) {
      ellipse(x, y, rr(.6,2), rr(.45,1.5), "#d2c979", rr(.12,.48), rr(-1,1));
    }
  }

  // A few hanging olive fruits
  for (let i = 0; i < 65; i++) {
    const c = canopyCenters[(rand() * canopyCenters.length) | 0];
    const x = c[0] + rr(-c[2], c[2]), y = c[1] + rr(-c[3], c[3]);
    if ((x-c[0])/(c[2])**2 + (y-c[1])/(c[3])**2 < .78) {
      ellipse(x, y, rr(1,2.1), rr(1.2,2.4), rand() > .38 ? "#73834a" : "#526446", .72);
      if (rand() > .84) ellipse(x-.5, y-.7, .55, .45, "#d8d78a", .6);
    }
  }

  // Foreground dry grasses
  for (let i = 0; i < 180; i++) {
    const x = rr(0,512), y = rr(420,512);
    const h = rr(4,22);
    line(x,y,x+rr(-5,5),y-h,rr(.35,1.1),rand()>.55?"#b29c56":"#596339",rr(.2,.58));
  }

  // subtle photographic vignette
  const vignette = ctx.createRadialGradient(256, 244, 180, 256, 256, 410);
  vignette.addColorStop(.65, "rgba(30,31,20,0)");
  vignette.addColorStop(1, "rgba(24,29,22,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0,0,W,H);

  // Fine warm light
  ctx.fillStyle = "rgba(255,219,139,.075)";
  ctx.fillRect(0,0,W,H);
}