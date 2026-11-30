async function render(stage) {
  const W = 512, H = 512, dpr = Math.min(2, window.devicePixelRatio || 1);
  stage.innerHTML = "";
  stage.style.cssText = "position:relative;overflow:hidden;width:512px;height:512px;background:#466d27;";
  const canvas = document.createElement("canvas");
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const rnd = (() => {
    let s = 812765;
    return () => ((s = (s * 16807) % 2147483647) / 2147483647);
  })();

  function path(points, close = true) {
    ctx.beginPath();
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      if (i === 0) ctx.moveTo(p[0], p[1]);
      else if (p.length === 2) ctx.lineTo(p[0], p[1]);
      else ctx.bezierCurveTo(...p);
    }
    if (close) ctx.closePath();
  }
  function ellipse(x, y, rx, ry, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function leaf(x, y, rx, ry, angle, color, alpha = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;
    const g = ctx.createLinearGradient(-rx, 0, rx, 0);
    g.addColorStop(0, "rgba(20,67,20,.75)");
    g.addColorStop(.52, color);
    g.addColorStop(1, "rgba(91,141,47,.45)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-rx, 0);
    ctx.bezierCurveTo(-rx * .25, -ry, rx * .63, -ry, rx, 0);
    ctx.bezierCurveTo(rx * .28, ry, -rx * .5, ry, -rx, 0);
    ctx.fill();
    ctx.strokeStyle = "rgba(226,241,152,.14)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-rx * .82, 0);
    ctx.lineTo(rx * .8, 0);
    ctx.stroke();
    ctx.restore();
  }

  // Soft green garden backdrop
  let bg = ctx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, "#183c28");
  bg.addColorStop(.4, "#548535");
  bg.addColorStop(1, "#1f4c25");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.filter = "blur(12px)";
  for (let i = 0; i < 85; i++) {
    const x = rnd() * 560 - 24, y = rnd() * 520 - 8;
    const rr = 14 + rnd() * 48;
    const palette = ["#254d26", "#346c2d", "#628e3c", "#7fa348", "#174125", "#9ba94d", "#47762e"];
    ellipse(x, y, rr * (0.7 + rnd()), rr, palette[(rnd() * palette.length) | 0], .35 + rnd() * .36);
  }
  // distant flowers
  for (let i = 0; i < 21; i++) {
    const x = rnd() * 530, y = 15 + rnd() * 430, r = 7 + rnd() * 17;
    const col = rnd() > .48 ? "#f4cf45" : "#e8a942";
    for (let j = 0; j < 7; j++) {
      const a = j * Math.PI * 2 / 7;
      ellipse(x + Math.cos(a) * r * .72, y + Math.sin(a) * r * .72, r * .48, r * .24, col, .45);
    }
    ellipse(x, y, r * .36, r * .36, "#784e18", .65);
  }
  ctx.restore();

  ctx.save();
  ctx.filter = "blur(2px)";
  leaf(63, 270, 69, 23, -.64, "#5b8738", .72);
  leaf(434, 267, 78, 27, .48, "#477a35", .7);
  leaf(46, 125, 79, 27, .32, "#326828", .66);
  leaf(458, 75, 65, 22, -.45, "#5e913b", .65);
  leaf(392, 434, 89, 30, -.22, "#477f2d", .65);
  ctx.restore();

  // Stems behind flower
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#355d22";
  ctx.beginPath();
  ctx.moveTo(208, 512);
  ctx.bezierCurveTo(220, 456, 238, 418, 265, 365);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#83a43e";
  ctx.beginPath();
  ctx.moveTo(211, 512);
  ctx.bezierCurveTo(229, 453, 244, 414, 269, 363);
  ctx.stroke();
  ctx.restore();

  // Main flower petals
  const cx = 249, cy = 381;
  ctx.save();
  ctx.filter = "drop-shadow(2px 8px 8px rgba(17,37,12,.32))";
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 13; i++) {
      const a = i * Math.PI * 2 / 13 + j * .14;
      const len = 53 - j * 12 + (i % 3) * 4;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(a);
      const g = ctx.createRadialGradient(7, 0, 3, len * .55, 0, len);
      g.addColorStop(0, j === 0 ? "#fff198" : "#ffd942");
      g.addColorStop(.53, "#ffd526");
      g.addColorStop(1, "#e9a80f");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.bezierCurveTo(len * .36, -len * .37, len * .94, -len * .22, len, 0);
      ctx.bezierCurveTo(len * .89, len * .26, len * .3, len * .34, 0, 5);
      ctx.bezierCurveTo(len * .25, len * .04, len * .25, -len * .05, 0, -4);
      ctx.fill();
      ctx.strokeStyle = "rgba(179,113,8,.18)";
      ctx.lineWidth = .7;
      ctx.stroke();
      ctx.restore();
    }
  }
  ctx.restore();

  // flower center
  const centerGrad = ctx.createRadialGradient(cx - 7, cy - 9, 2, cx, cy, 29);
  centerGrad.addColorStop(0, "#ffe97a");
  centerGrad.addColorStop(.45, "#d89312");
  centerGrad.addColorStop(1, "#8f5210");
  ellipse(cx, cy, 29, 24, centerGrad);
  for (let i = 0; i < 105; i++) {
    const a = rnd() * Math.PI * 2, r = Math.pow(rnd(), .56) * 25;
    ellipse(cx + Math.cos(a) * r, cy + Math.sin(a) * r * .76, 1.1 + rnd() * 1.9, 1 + rnd() * 1.7,
      rnd() > .35 ? "#6a4211" : "#f5c42f", .65 + rnd() * .35);
  }

  // Butterfly shadow
  ctx.save();
  ctx.filter = "blur(7px)";
  ellipse(281, 354, 77, 20, "rgba(11,19,10,.42)", .45);
  ctx.restore();

  // wing painter
  function wing(shape, fill) {
    ctx.save();
    path(shape);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  // upper left wing
  const leftTop = [
    [279, 272],
    [252, 244, 223, 197, 197, 148],
    [179, 113, 159, 85, 143, 80],
    [129, 76, 125, 93, 132, 123],
    [140, 160, 155, 204, 178, 240],
    [201, 275, 236, 292, 272, 290],
    [279, 272]
  ];
  // upper right wing
  const rightTop = [
    [282, 270],
    [300, 229, 323, 175, 348, 139],
    [370, 108, 399, 94, 417, 107],
    [431, 118, 419, 153, 398, 188],
    [375, 227, 340, 262, 293, 286],
    [282, 270]
  ];
  // lower left wing and tail
  const leftLow = [
    [278, 278],
    [245, 281, 210, 290, 178, 309],
    [154, 322, 144, 343, 159, 355],
    [173, 365, 196, 356, 213, 346],
    [202, 373, 205, 399, 221, 412],
    [234, 420, 244, 392, 249, 367],
    [267, 337, 282, 304, 278, 278]
  ];
  // lower right wing and swallow tail
  const rightLow = [
    [284, 278],
    [311, 278, 347, 286, 375, 304],
    [399, 318, 414, 339, 405, 353],
    [397, 367, 377, 361, 359, 350],
    [365, 379, 357, 408, 341, 414],
    [326, 418, 321, 384, 317, 356],
    [299, 333, 284, 304, 284, 278]
  ];

  const wingGrad = ctx.createLinearGradient(145, 110, 405, 360);
  wingGrad.addColorStop(0, "#10151a");
  wingGrad.addColorStop(.45, "#05080c");
  wingGrad.addColorStop(1, "#1b2020");
  ctx.save();
  ctx.filter = "drop-shadow(2px 6px 4px rgba(0,0,0,.48))";
  wing(leftTop, wingGrad); wing(rightTop, wingGrad); wing(leftLow, wingGrad); wing(rightLow, wingGrad);
  ctx.restore();

  // wing edge outlines
  ctx.strokeStyle = "#07090a";
  ctx.lineWidth = 2.4;
  [leftTop, rightTop, leftLow, rightLow].forEach(s => { path(s); ctx.stroke(); });

  // Wing inner warm veins
  ctx.save();
  ctx.strokeStyle = "rgba(107,121,104,.34)";
  ctx.lineWidth = 1.25;
  ctx.lineCap = "round";
  const veins = [
    [[277,270],[232,238],[176,106]], [[276,270],[220,250],[145,147]],
    [[282,270],[322,230],[400,118]], [[282,272],[351,237],[410,177]],
    [[276,280],[230,303],[166,341]], [[285,280],[337,300],[397,342]]
  ];
  veins.forEach(v => { ctx.beginPath(); ctx.moveTo(...v[0]); ctx.quadraticCurveTo(...v[1], ...v[2]); ctx.stroke(); });
  ctx.restore();

  // creamy white bands and spots
  function spot(x, y, rx, ry, rot = 0, color = "#e9eadc") {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(rot);
    const g = ctx.createRadialGradient(-rx*.2, -ry*.3, 1, 0, 0, Math.max(rx,ry));
    g.addColorStop(0, "#fffff1"); g.addColorStop(.72, color); g.addColorStop(1, "#aeb0a6");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(0,0,rx,ry,0,0,Math.PI*2); ctx.fill();
    ctx.restore();
  }
  // left upper row
  [[154,111,7,14,-.45],[163,137,8,14,-.45],[174,164,8,13,-.4],[187,190,8,12,-.35],[203,215,8,11,-.28],[220,238,8,10,-.3],
   [399,128,8,14,.53],[388,151,8,14,.48],[375,177,8,13,.45],[361,203,8,12,.4],[344,228,8,11,.34],[325,249,8,10,.28]]
   .forEach(a => spot(...a));
  // lower white spots
  [[174,332,7,7,-.2],[193,322,8,7,-.12],[214,312,8,7,-.1],[235,300,7,6,0],
   [391,337,7,7,.2],[372,326,8,7,.13],[350,315,8,7,.1],[328,302,7,6,0]]
   .forEach(a => spot(...a, "#e6e6d5"));

  // blue iridescent lower wing patches
  function blueSpot(x, y, rx, ry, rot) {
    ctx.save(); ctx.translate(x,y); ctx.rotate(rot);
    const g = ctx.createRadialGradient(-rx*.25,-ry*.25,1,0,0,rx);
    g.addColorStop(0,"#79d7ed"); g.addColorStop(.4,"#2185bc"); g.addColorStop(1,"#063b68");
    ctx.fillStyle=g; ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,Math.PI*2);ctx.fill();
    ctx.restore();
  }
  [[190,340,8,6,-.35],[210,332,9,6,-.24],[231,322,9,6,-.13],[250,309,8,6,-.12],
   [383,344,8,6,.35],[362,333,9,6,.24],[341,322,9,6,.13],[320,309,8,6,.12]]
   .forEach(a => blueSpot(...a));

  // delicate orange accents
  [[180,350],[202,343],[223,333],[370,345],[349,336],[328,325]].forEach((p, i) => {
    ellipse(p[0], p[1], 3.4, 2.1, "#d98726", .9);
  });

  // body
  ctx.save();
  ctx.translate(280, 276);
  ctx.rotate(-.18);
  let body = ctx.createLinearGradient(-8, 0, 12, 0);
  body.addColorStop(0, "#0a0d0c"); body.addColorStop(.45, "#26302b"); body.addColorStop(.68, "#050707"); body.addColorStop(1, "#31372f");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(0, 25, 8, 43, .12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle="#545c4c";ctx.lineWidth=.8;ctx.stroke();
  for(let i=0;i<7;i++){
    ctx.strokeStyle="rgba(151,160,130,.28)";
    ctx.beginPath();ctx.moveTo(-6, 4+i*9);ctx.lineTo(7, 3+i*9);ctx.stroke();
  }
  ctx.restore();

  // thorax, head
  ellipse(277, 267, 12, 15, "#171c19");
  ellipse(273, 253, 9, 9, "#111513");
  ellipse(270, 250, 2.2, 2.2, "#4a6e68");
  ellipse(270.4, 249.5, .8, .8, "#dff5e8");

  // legs
  ctx.save();
  ctx.strokeStyle = "#161916";
  ctx.lineWidth = 1.55;
  ctx.lineCap = "round";
  [[276,284,264,323,250,361],[282,285,286,326,274,365],[285,282,304,315,306,354],
   [275,278,251,305,235,352]].forEach(l=>{
    ctx.beginPath();ctx.moveTo(l[0],l[1]);ctx.quadraticCurveTo(l[2],l[3],l[4],l[5]);ctx.stroke();
  });
  ctx.restore();

  // antennae
  ctx.save();
  ctx.strokeStyle="#131614";ctx.lineWidth=1.25;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(269,249);ctx.quadraticCurveTo(249,230,244,208);ctx.stroke();
  ctx.beginPath();ctx.moveTo(273,248);ctx.quadraticCurveTo(280,225,296,213);ctx.stroke();
  ellipse(244,207,2.2,2,"#131614"); ellipse(297,212,2.2,2,"#131614");
  ctx.restore();

  // few foreground glints
  ctx.save();
  ctx.globalAlpha=.26;
  ctx.filter="blur(1px)";
  ellipse(84,426,34,11,"#93b74f");
  ellipse(449,399,51,15,"#8bad44");
  ctx.restore();
}