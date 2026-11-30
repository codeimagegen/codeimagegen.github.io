async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    background: "#203d17"
  });

  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  Object.assign(canvas.style, {
    width: "512px",
    height: "512px",
    display: "block"
  });
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 482931;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const ellipse = (c, x, y, rx, ry, fill, rotation = 0) => {
    c.beginPath();
    c.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
    c.fillStyle = fill;
    c.fill();
  };
  const strokePath = (c, points, color, width, alpha = 1) => {
    c.save();
    c.globalAlpha = alpha;
    c.beginPath();
    c.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.stroke();
    c.restore();
  };

  // Soft photographic background.
  const bg = document.createElement("canvas");
  bg.width = bg.height = 512;
  const b = bg.getContext("2d");

  const base = b.createLinearGradient(0, 0, 512, 512);
  base.addColorStop(0, "#688445");
  base.addColorStop(.35, "#284d27");
  base.addColorStop(.72, "#47682e");
  base.addColorStop(1, "#152d1b");
  b.fillStyle = base;
  b.fillRect(0, 0, 512, 512);

  b.save();
  b.filter = "blur(13px)";
  for (let i = 0; i < 85; i++) {
    const x = random() * 570 - 30;
    const y = random() * 560 - 25;
    const r = 12 + random() * 50;
    const light = random();
    b.globalAlpha = .12 + random() * .28;
    const colors = light > .72
      ? ["#d4df78", "#9dbd58", "#f6e394"]
      : ["#0c341d", "#24512a", "#50713a", "#6d8d45"];
    ellipse(b, x, y, r, r * (.45 + random() * .65), colors[(random() * colors.length) | 0], random() * Math.PI);
  }

  // Background stems and leaves.
  for (let i = 0; i < 24; i++) {
    const x = random() * 540 - 15;
    const y = 250 + random() * 320;
    b.globalAlpha = .18 + random() * .25;
    b.strokeStyle = random() > .5 ? "#83a44b" : "#1b4823";
    b.lineWidth = 3 + random() * 8;
    b.beginPath();
    b.moveTo(x, 550);
    b.quadraticCurveTo(x + random() * 80 - 40, y, x + random() * 100 - 50, y - 160);
    b.stroke();
  }

  // Out-of-focus yellow blooms.
  const softFlower = (x, y, r) => {
    b.save();
    b.translate(x, y);
    b.globalAlpha = .35 + random() * .25;
    for (let i = 0; i < 11; i++) {
      const a = i * Math.PI * 2 / 11;
      ellipse(b, Math.cos(a) * r * .72, Math.sin(a) * r * .55,
        r * .58, r * .24, i % 3 ? "#f7d82c" : "#fff076", a);
    }
    ellipse(b, 0, 0, r * .5, r * .38, "#a56c17");
    b.restore();
  };
  softFlower(52, 106, 31);
  softFlower(466, 245, 35);
  softFlower(86, 443, 42);
  softFlower(410, 46, 21);
  b.restore();

  ctx.drawImage(bg, 0, 0);

  // Subtle vignette and sunlight.
  const glow = ctx.createRadialGradient(235, 190, 20, 235, 190, 350);
  glow.addColorStop(0, "rgba(244,255,190,.16)");
  glow.addColorStop(.58, "rgba(255,255,255,0)");
  glow.addColorStop(1, "rgba(0,15,6,.38)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 512);

  // Foreground flower stem and leaves.
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.22)";
  ctx.shadowBlur = 5;
  strokePath(ctx, [[324, 370], [343, 422], [351, 512]], "#34561d", 10);
  strokePath(ctx, [[325, 374], [342, 430], [350, 512]], "#759034", 3, .7);

  ctx.beginPath();
  ctx.moveTo(342, 431);
  ctx.bezierCurveTo(395, 393, 430, 420, 414, 450);
  ctx.bezierCurveTo(388, 464, 361, 450, 342, 431);
  ctx.fillStyle = "#426422";
  ctx.fill();
  strokePath(ctx, [[345, 432], [405, 437]], "#819743", 2, .55);

  ctx.beginPath();
  ctx.moveTo(348, 469);
  ctx.bezierCurveTo(303, 441, 269, 460, 279, 489);
  ctx.bezierCurveTo(301, 504, 328, 488, 348, 469);
  ctx.fillStyle = "#365b22";
  ctx.fill();
  ctx.restore();

  // Flower beneath butterfly.
  ctx.save();
  ctx.translate(310, 366);
  ctx.shadowColor = "rgba(25,27,3,.36)";
  ctx.shadowBlur = 7;
  ctx.shadowOffsetY = 4;

  const petalColors = ["#ffe23a", "#f8c71c", "#ffed5e", "#eeb51a"];
  for (let layer = 0; layer < 3; layer++) {
    const n = 14 + layer * 3;
    for (let i = 0; i < n; i++) {
      const a = i * Math.PI * 2 / n + layer * .17;
      const len = 44 - layer * 8 + random() * 9;
      const wid = 11 - layer * 1.5 + random() * 4;
      ctx.save();
      ctx.rotate(a);
      const pg = ctx.createLinearGradient(6, 0, len, 0);
      pg.addColorStop(0, "#c78c0b");
      pg.addColorStop(.45, petalColors[(i + layer) % petalColors.length]);
      pg.addColorStop(1, "#fff174");
      ctx.beginPath();
      ctx.moveTo(3, 0);
      ctx.bezierCurveTo(len * .25, -wid, len * .72, -wid * .8, len, 0);
      ctx.bezierCurveTo(len * .72, wid * .8, len * .25, wid, 3, 0);
      ctx.fillStyle = pg;
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.shadowBlur = 2;
  const centerGrad = ctx.createRadialGradient(-5, -7, 2, 0, 0, 28);
  centerGrad.addColorStop(0, "#784711");
  centerGrad.addColorStop(.4, "#a96810");
  centerGrad.addColorStop(1, "#e2a918");
  ellipse(ctx, 0, 0, 28, 23, centerGrad, -.15);
  for (let i = 0; i < 90; i++) {
    const a = random() * Math.PI * 2;
    const r = Math.sqrt(random()) * 23;
    ellipse(ctx, Math.cos(a) * r, Math.sin(a) * r * .78,
      1 + random() * 1.5, 1 + random() * 1.3,
      random() > .55 ? "#f4c82a" : "#754515");
  }
  ctx.restore();

  // Butterfly shadow on the flower.
  ctx.save();
  ctx.filter = "blur(9px)";
  ctx.globalAlpha = .25;
  ellipse(ctx, 275, 327, 82, 20, "#071008", -.12);
  ctx.restore();

  // Butterfly wing paths.
  const leftFore = new Path2D();
  leftFore.moveTo(264, 254);
  leftFore.bezierCurveTo(226, 188, 166, 112, 92, 78);
  leftFore.bezierCurveTo(74, 70, 69, 84, 76, 106);
  leftFore.bezierCurveTo(91, 156, 111, 207, 139, 253);
  leftFore.bezierCurveTo(170, 277, 214, 271, 264, 254);
  leftFore.closePath();

  const rightFore = new Path2D();
  rightFore.moveTo(263, 252);
  rightFore.bezierCurveTo(285, 173, 333, 99, 402, 69);
  rightFore.bezierCurveTo(426, 60, 439, 72, 434, 94);
  rightFore.bezierCurveTo(424, 146, 403, 208, 369, 258);
  rightFore.bezierCurveTo(338, 279, 298, 269, 263, 252);
  rightFore.closePath();

  const leftHind = new Path2D();
  leftHind.moveTo(263, 247);
  leftHind.bezierCurveTo(217, 247, 161, 253, 121, 281);
  leftHind.bezierCurveTo(101, 295, 102, 318, 126, 327);
  leftHind.bezierCurveTo(149, 337, 175, 335, 193, 330);
  leftHind.bezierCurveTo(184, 350, 177, 372, 185, 387);
  leftHind.bezierCurveTo(202, 370, 217, 347, 229, 323);
  leftHind.bezierCurveTo(250, 302, 266, 277, 263, 247);
  leftHind.closePath();

  const rightHind = new Path2D();
  rightHind.moveTo(262, 247);
  rightHind.bezierCurveTo(303, 246, 354, 259, 388, 286);
  rightHind.bezierCurveTo(407, 301, 404, 322, 381, 330);
  rightHind.bezierCurveTo(361, 338, 340, 333, 323, 327);
  rightHind.bezierCurveTo(332, 351, 337, 373, 328, 389);
  rightHind.bezierCurveTo(311, 369, 298, 345, 288, 320);
  rightHind.bezierCurveTo(269, 297, 258, 272, 262, 247);
  rightHind.closePath();

  const wingFill = ctx.createRadialGradient(261, 246, 10, 260, 225, 190);
  wingFill.addColorStop(0, "#302a22");
  wingFill.addColorStop(.36, "#161713");
  wingFill.addColorStop(.78, "#080b0a");
  wingFill.addColorStop(1, "#1d1c16");

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.55)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 5;
  for (const p of [leftHind, rightHind, leftFore, rightFore]) {
    ctx.fillStyle = wingFill;
    ctx.fill(p);
    ctx.strokeStyle = "#050606";
    ctx.lineWidth = 2.3;
    ctx.stroke(p);
  }
  ctx.restore();

  // Faint wing scaling texture.
  ctx.save();
  for (const wing of [leftFore, rightFore, leftHind, rightHind]) {
    ctx.save();
    ctx.clip(wing);
    for (let i = 0; i < 430; i++) {
      const x = 65 + random() * 380;
      const y = 68 + random() * 320;
      ctx.globalAlpha = .025 + random() * .055;
      ellipse(ctx, x, y, .7 + random() * 1.4, .35 + random() * .6,
        random() > .4 ? "#d8caa6" : "#6e745e", random() * Math.PI);
    }
    ctx.restore();
  }
  ctx.restore();

  // Wing veins.
  ctx.save();
  ctx.strokeStyle = "rgba(91,82,65,.55)";
  ctx.lineWidth = 1.5;
  const veins = [
    [[258,248],[205,190],[94,83]], [[256,251],[179,222],[82,120]],
    [[254,254],[176,250],[107,286]], [[260,245],[296,176],[405,75]],
    [[263,250],[347,213],[430,109]], [[264,253],[347,259],[398,296]],
    [[256,260],[205,286],[186,373]], [[268,260],[304,292],[328,376]],
    [[244,248],[153,178],[81,103]], [[277,244],[373,166],[430,89]]
  ];
  for (const v of veins) {
    ctx.beginPath();
    ctx.moveTo(v[0][0], v[0][1]);
    ctx.quadraticCurveTo(v[1][0], v[1][1], v[2][0], v[2][1]);
    ctx.stroke();
  }
  ctx.restore();

  // Cream spots along forewing borders.
  const foreSpots = [
    [92,105,5,11,-.55],[101,132,6,12,-.5],[113,160,6,13,-.45],
    [125,189,7,13,-.42],[140,217,8,12,-.4],[159,241,9,9,-.25],
    [418,99,5,12,.48],[410,129,6,12,.46],[400,159,6,13,.42],
    [388,190,7,13,.38],[373,220,8,12,.34],[354,243,9,9,.23]
  ];
  for (const [x,y,rx,ry,r] of foreSpots) {
    const g = ctx.createRadialGradient(x-2,y-2,1,x,y,ry);
    g.addColorStop(0,"#fff8c8");
    g.addColorStop(.65,"#d9d4a8");
    g.addColorStop(1,"rgba(121,120,91,.55)");
    ellipse(ctx,x,y,rx,ry,g,r);
  }

  // Inner forewing dot rows.
  const innerDots = [
    [133,133],[151,154],[169,176],[187,197],[204,218],
    [390,128],[372,151],[354,176],[337,199],[320,222]
  ];
  innerDots.forEach(([x,y], i) =>
    ellipse(ctx, x, y, 3.3 + (i%3), 6.5, i < 5 ? "#ddd8ad" : "#e9e4b9", i < 5 ? -.6 : .6)
  );

  // Blue iridescent hindwing crescents.
  const blues = [
    [137,294,10,6,-.18],[161,303,11,7,-.1],[188,305,12,8,.02],[216,294,11,8,.2],
    [302,294,11,8,-.2],[329,307,12,8,-.02],[356,305,11,7,.1],[380,294,9,6,.18]
  ];
  for (const [x,y,rx,ry,r] of blues) {
    const g = ctx.createRadialGradient(x-2,y-2,1,x,y,rx);
    g.addColorStop(0, "#9ddcf2");
    g.addColorStop(.35, "#55a7d3");
    g.addColorStop(.8, "#285d98");
    g.addColorStop(1, "rgba(18,42,77,.2)");
    ellipse(ctx,x,y,rx,ry,g,r);
  }

  // Hindwing cream marginal spots.
  [
    [120,309,-.3],[146,324,-.12],[176,326,.05],[207,316,.2],
    [309,316,-.2],[340,326,-.05],[370,324,.12],[395,307,.3]
  ].forEach(([x,y,r]) => ellipse(ctx,x,y,6.5,3.5,"#eee5a6",r));

  // Orange-red eyespots.
  for (const [x,y,r] of [[205,326,-.25],[311,327,.25]]) {
    const g = ctx.createRadialGradient(x-1,y-1,1,x,y,9);
    g.addColorStop(0,"#ffca3b");
    g.addColorStop(.45,"#d85a27");
    g.addColorStop(.78,"#a82b1e");
    g.addColorStop(1,"#17120e");
    ellipse(ctx,x,y,9,6,g,r);
    ellipse(ctx,x-1,y,2.1,2,"#17120e");
  }

  // Body: abdomen, thorax, head.
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.6)";
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 2;

  const abdomen = ctx.createLinearGradient(239, 160, 276, 286);
  abdomen.addColorStop(0, "#171612");
  abdomen.addColorStop(.45, "#423b2e");
  abdomen.addColorStop(.75, "#1b1b16");
  abdomen.addColorStop(1, "#080a08");
  ctx.beginPath();
  ctx.moveTo(259, 259);
  ctx.bezierCurveTo(251, 234, 244, 194, 243, 163);
  ctx.bezierCurveTo(244, 142, 254, 137, 262, 158);
  ctx.bezierCurveTo(270, 191, 272, 226, 270, 257);
  ctx.closePath();
  ctx.fillStyle = abdomen;
  ctx.fill();

  // Abdomen segments.
  for (let i = 0; i < 7; i++) {
    const y = 165 + i * 13;
    ctx.beginPath();
    ctx.moveTo(245 + i*.25, y);
    ctx.quadraticCurveTo(256, y + 5, 267, y);
    ctx.strokeStyle = "rgba(171,151,104,.22)";
    ctx.lineWidth = 1.3;
    ctx.stroke();
  }

  const thorax = ctx.createRadialGradient(260,252,2,261,257,24);
  thorax.addColorStop(0,"#69604c");
  thorax.addColorStop(.32,"#302d24");
  thorax.addColorStop(1,"#090b09");
  ellipse(ctx,261,260,15,22,thorax,-.13);

  ellipse(ctx,269,282,11,10,"#181a15",-.1);
  ellipse(ctx,265,279,3,3,"#7b725c");
  ellipse(ctx,274,280,2.2,2.2,"#111");

  // Body hairs.
  for (let i = 0; i < 35; i++) {
    const y = 244 + random() * 34;
    const x = 250 + random() * 23;
    strokePath(ctx, [[x,y],[x+(random()-.5)*8,y+(random()-.5)*8]], "#a0977b", .6, .34);
  }
  ctx.restore();

  // Legs gripping the flower.
  const legs = [
    [[263,267],[246,294],[259,330]],
    [[267,269],[289,294],[300,337]],
    [[259,273],[242,310],[278,347]],
    [[272,274],[307,307],[322,340]]
  ];
  legs.forEach((p,i) => {
    ctx.beginPath();
    ctx.moveTo(...p[0]);
    ctx.lineTo(...p[1]);
    ctx.lineTo(...p[2]);
    ctx.strokeStyle = i % 2 ? "#1e2119" : "#29271e";
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    ctx.stroke();
  });

  // Antennae.
  ctx.save();
  ctx.strokeStyle = "#171a14";
  ctx.lineWidth = 1.35;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(266,278);
  ctx.bezierCurveTo(246,282,225,292,211,309);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(273,278);
  ctx.bezierCurveTo(293,280,312,289,329,303);
  ctx.stroke();
  ellipse(ctx,210,310,2.3,1.4,"#171a14",-.4);
  ellipse(ctx,330,304,2.3,1.4,"#171a14",.4);
  ctx.restore();

  // Fine highlight and film grain.
  const highlight = ctx.createLinearGradient(0, 0, 512, 512);
  highlight.addColorStop(0, "rgba(255,255,220,.08)");
  highlight.addColorStop(.45, "rgba(255,255,255,0)");
  highlight.addColorStop(1, "rgba(9,20,5,.11)");
  ctx.fillStyle = highlight;
  ctx.fillRect(0,0,512,512);

  const image = ctx.getImageData(0, 0, 512 * dpr, 512 * dpr);
  const data = image.data;
  for (let i = 0; i < data.length; i += 4) {
    const n = (random() - .5) * 3.2;
    data[i] = Math.max(0, Math.min(255, data[i] + n));
    data[i+1] = Math.max(0, Math.min(255, data[i+1] + n));
    data[i+2] = Math.max(0, Math.min(255, data[i+2] + n));
  }
  ctx.putImageData(image, 0, 0);
}