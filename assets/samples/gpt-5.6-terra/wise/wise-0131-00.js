async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#d8e3dd";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 41729;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const lerp = (a, b, t) => a + (b - a) * t;

  function gradient(x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }

  function ellipse(x, y, rx, ry, fill, angle = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p[0], p[1]);
      else if (p.length === 6) ctx.bezierCurveTo(...p);
      else ctx.lineTo(p[0], p[1]);
    });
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

  // Atmospheric Mediterranean sky
  ctx.fillStyle = gradient(0, 0, 0, 512, [
    [0, "#91b8ca"], [0.34, "#c5d8d1"], [0.62, "#e5d9b9"], [1, "#a99c6f"]
  ]);
  ctx.fillRect(0, 0, 512, 512);

  const sun = ctx.createRadialGradient(385, 94, 3, 385, 94, 124);
  sun.addColorStop(0, "rgba(255,247,207,.84)");
  sun.addColorStop(.35, "rgba(255,238,181,.38)");
  sun.addColorStop(1, "rgba(255,238,181,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(240, 0, 272, 230);

  // Fine cloud veils
  for (let i = 0; i < 22; i++) {
    const x = rnd() * 560 - 40, y = 25 + rnd() * 130;
    const w = 45 + rnd() * 125;
    ellipse(x, y, w, 4 + rnd() * 11, "rgba(247,247,233,.10)", -0.06 + rnd() * .12);
  }

  // Far mountain layers
  path([[0, 270], [0, 218], [45, 203], [92, 220], [138, 180], [194, 211], [244, 192], [302, 230], [360, 184], [420, 221], [466, 195], [512, 223], [512, 270]], "#829a91");
  path([[0, 294], [0, 245], [75, 236], [120, 253], [179, 222], [245, 250], [304, 220], [376, 249], [449, 216], [512, 235], [512, 294]], "#718c7d");

  // distant terraces
  ctx.fillStyle = "#82916f";
  ctx.fillRect(0, 274, 512, 54);
  for (let i = 0; i < 16; i++) {
    const y = 278 + i * 5;
    ctx.strokeStyle = `rgba(209,193,132,${0.11 + i * .008})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(140, y - 8 + rnd() * 5, 328, y + 8 - rnd() * 7, 512, y - 1);
    ctx.stroke();
  }

  // Ground
  ctx.fillStyle = gradient(0, 318, 0, 512, [
    [0, "#9b9d62"], [.34, "#777c4a"], [1, "#484c31"]
  ]);
  ctx.fillRect(0, 316, 512, 196);

  // field texture
  for (let i = 0; i < 1300; i++) {
    const x = rnd() * 512, y = 305 + rnd() * 207;
    const a = .03 + rnd() * .13;
    ctx.fillStyle = `rgba(${80 + rnd()*80},${72 + rnd()*70},${34 + rnd()*40},${a})`;
    ctx.fillRect(x, y, 1 + rnd() * 2, 1 + rnd() * 2);
  }

  // Stone path
  for (let i = 0; i < 55; i++) {
    const t = i / 54;
    const y = 337 + t * 180;
    const cx = lerp(296, 404, t);
    const spread = lerp(18, 92, t);
    const x = cx + (rnd() - .5) * spread;
    const w = lerp(5, 26, t) * (.65 + rnd() * .7);
    const h = w * (.34 + rnd() * .24);
    ellipse(x, y, w, h, `rgba(${132 + rnd()*40},${121 + rnd()*35},${77 + rnd()*28},.52)`, -.25 + rnd()*.5);
  }

  // Small ancient stone marker
  ctx.save();
  ctx.globalAlpha = .58;
  path([[429, 341], [435, 280], [458, 278], [466, 340]], "#b9ae83");
  path([[426, 282], [431, 274], [461, 274], [467, 282]], "#d2c69c");
  path([[425, 343], [469, 343], [474, 350], [421, 350]], "#aaa078");
  ctx.strokeStyle = "rgba(99,87,61,.45)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(440, 291); ctx.lineTo(440, 331);
  ctx.moveTo(452, 288); ctx.lineTo(452, 333);
  ctx.stroke();
  ctx.restore();

  // Tree shadow
  const shadow = ctx.createRadialGradient(229, 429, 12, 229, 429, 166);
  shadow.addColorStop(0, "rgba(31,35,21,.5)");
  shadow.addColorStop(1, "rgba(31,35,21,0)");
  ctx.fillStyle = shadow;
  ctx.save();
  ctx.scale(1, .32);
  ctx.beginPath();
  ctx.ellipse(235, 1320, 190, 90, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Root mass
  path([[191, 442], [175, 461], [141, 473], [121, 482], [153, 481], [188, 472], [211, 454],
         [234, 455], [267, 476], [307, 484], [330, 481], [299, 468], [275, 445], [267, 414],
         [218, 408]], "#4a3927");
  path([[207, 452], [182, 468], [151, 476], [190, 473], [218, 456], [231, 433]], "#806041");
  path([[240, 451], [264, 468], [298, 478], [266, 473], [242, 455], [229, 431]], "#6f5137");

  // Main old olive trunk
  path([
    [214, 429],
    [205, 397], [209, 365], [196, 329],
    [184, 294], [202, 260], [223, 244],
    [237, 251], [239, 282], [233, 313],
    [229, 348], [245, 376], [252, 414],
    [246, 437], [230, 443], [214, 429]
  ], gradient(190, 250, 258, 442, [
    [0, "#6a5239"], [.35, "#a1845b"], [.62, "#55402d"], [1, "#2c281f"]
  ]));

  // Twisted bark ridges
  const bark = [
    [[220,434],[216,399],[223,368],[211,328],[204,286]],
    [[234,430],[227,393],[236,358],[221,322],[222,266]],
    [[244,411],[232,379],[229,345],[237,304],[231,258]],
    [[215,416],[218,378],[209,348],[218,313],[213,275]]
  ];
  bark.forEach((b, i) => {
    ctx.beginPath();
    ctx.moveTo(...b[0]);
    for (let j = 1; j < b.length; j++) ctx.lineTo(...b[j]);
    ctx.strokeStyle = i % 2 ? "rgba(47,37,28,.65)" : "rgba(189,159,107,.42)";
    ctx.lineWidth = 2 + rnd() * 2;
    ctx.stroke();
  });

  // Branch system
  const branches = [
    [220, 305, 162, 245, 105, 223],
    [218, 310, 256, 243, 310, 197],
    [224, 280, 199, 212, 172, 168],
    [233, 303, 297, 262, 376, 247],
    [208, 327, 152, 294, 72, 291],
    [226, 267, 269, 203, 265, 142],
    [205, 299, 159, 270, 132, 207],
    [244, 324, 295, 302, 386, 303],
    [197, 339, 155, 329, 100, 348]
  ];
  branches.forEach((b, i) => {
    ctx.beginPath();
    ctx.moveTo(b[0], b[1]);
    ctx.bezierCurveTo(
      lerp(b[0], b[2], .45), b[1] - 16,
      lerp(b[2], b[4], .55), b[3] + 8,
      b[4], b[5]
    );
    ctx.strokeStyle = i % 3 === 0 ? "#4d3a2b" : "#59432f";
    ctx.lineWidth = 7 - i * .38;
    ctx.lineCap = "round";
    ctx.stroke();
  });

  // Finer twigs
  for (let i = 0; i < 110; i++) {
    const baseX = 80 + rnd() * 325, baseY = 185 + rnd() * 145;
    const tx = baseX + (rnd() - .5) * 42, ty = baseY - 12 - rnd() * 38;
    ctx.strokeStyle = "rgba(60,53,35,.78)";
    ctx.lineWidth = .6 + rnd() * 1.4;
    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.quadraticCurveTo((baseX + tx) / 2, baseY - 8, tx, ty);
    ctx.stroke();
  }

  // Olive foliage clouds, rear layer
  const clusters = [
    [116,222,55,37],[150,181,59,42],[202,163,70,46],[255,163,69,45],
    [309,183,70,45],[361,218,56,38],[81,280,47,35],[136,276,66,43],
    [203,238,78,49],[275,229,76,50],[337,267,67,42],[394,280,44,31],
    [152,319,61,35],[219,307,75,46],[287,306,76,43]
  ];
  clusters.forEach((c, k) => {
    const g = ctx.createRadialGradient(c[0]-c[2]*.2, c[1]-c[3]*.3, 3, c[0], c[1], c[2]);
    g.addColorStop(0, k % 2 ? "#8b9870" : "#73835c");
    g.addColorStop(.62, "#526345");
    g.addColorStop(1, "rgba(47,63,42,.08)");
    ellipse(c[0], c[1], c[2], c[3], g, -0.18 + rnd()*.35);
  });

  // Individual silvery olive leaves
  for (let i = 0; i < 1280; i++) {
    let c = clusters[(rnd() * clusters.length) | 0];
    let a = rnd() * Math.PI * 2;
    let r = Math.sqrt(rnd());
    let x = c[0] + Math.cos(a) * c[2] * r;
    let y = c[1] + Math.sin(a) * c[3] * r;
    let leafA = -1.2 + rnd() * 2.4;
    let shade = rnd();
    let color = shade < .14 ? "rgba(197,205,166,.88)" :
                shade < .46 ? "rgba(124,142,96,.92)" :
                shade < .78 ? "rgba(72,96,60,.94)" : "rgba(48,73,47,.92)";
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(leafA);
    ctx.beginPath();
    ctx.ellipse(0, 0, 1.6 + rnd()*1.5, 5 + rnd()*4, 0, 0, Math.PI*2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  // olives
  for (let i = 0; i < 95; i++) {
    const c = clusters[(rnd()*clusters.length)|0];
    const x = c[0] + (rnd()-.5)*c[2]*1.4;
    const y = c[1] + (rnd()-.5)*c[3]*1.25;
    ellipse(x+1, y+1.5, 2.3, 2.8, "rgba(26,34,22,.32)");
    ellipse(x, y, 2.2, 2.7, rnd()>.55 ? "#303d24" : "#4c5329");
    ellipse(x-.6, y-.8, .55, .7, "rgba(181,183,113,.45)");
  }

  // foreground grasses
  for (let i = 0; i < 310; i++) {
    const x = rnd() * 512, y = 390 + rnd() * 122;
    const h = 4 + rnd() * 20;
    ctx.strokeStyle = rnd() > .6 ? "rgba(181,169,91,.65)" : "rgba(55,73,37,.75)";
    ctx.lineWidth = .45 + rnd() * .7;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rnd()-.5)*8, y-h*.5, x + (rnd()-.5)*13, y-h);
    ctx.stroke();
  }

  // subtle vignette
  const vignette = ctx.createRadialGradient(256, 250, 190, 256, 256, 390);
  vignette.addColorStop(.55, "rgba(30,34,23,0)");
  vignette.addColorStop(1, "rgba(22,29,22,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  // warm light glazing
  ctx.fillStyle = "rgba(236,190,105,.055)";
  ctx.fillRect(0, 0, 512, 512);
}