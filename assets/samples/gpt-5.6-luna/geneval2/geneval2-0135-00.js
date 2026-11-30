async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#d7c7a5";

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  canvas.style.display = "block";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  const TAU = Math.PI * 2;
  let seed = 9317;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  function ellipse(x, y, rx, ry, fill, rot = 0, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  function path(points, fill, stroke, width = 1) {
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

  function line(x1, y1, x2, y2, color, width = 1, alpha = 1) {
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

  function roundRect(x, y, w, h, r, fill, stroke, sw = 1) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = sw;
      ctx.stroke();
    }
  }

  // warm, softly textured room
  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, "#d9c49b");
  bg.addColorStop(0.58, "#cdb184");
  bg.addColorStop(1, "#97704e");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = "rgba(255,245,207,.18)";
  ctx.fillRect(23, 0, 215, 330);
  for (let i = 0; i < 600; i++) {
    const x = rand() * 512, y = rand() * 512;
    ellipse(x, y, rand() * 1.8 + .3, rand() * .7 + .2, "#76543a", rand() * TAU, rand() * .055);
  }
  ctx.fillStyle = "rgba(66,42,26,.22)";
  ctx.fillRect(0, 393, 512, 119);

  // floor boards
  for (let y = 402; y < 512; y += 24) {
    line(0, y, 512, y + rand() * 3, "#69472f", 1, .22);
  }
  for (let x = 18; x < 512; x += 58 + rand() * 20) {
    line(x, 397, x - 10 + rand() * 25, 512, "#64432d", 1, .16);
  }

  // broad cast shadows
  ellipse(271, 451, 215, 30, "rgba(40,25,16,.28)", -.03);
  ellipse(142, 421, 113, 21, "rgba(40,25,16,.25)", -.1);

  // lion body
  const body = ctx.createRadialGradient(167, 300, 20, 167, 310, 150);
  body.addColorStop(0, "#d49c4d");
  body.addColorStop(.55, "#a96e32");
  body.addColorStop(1, "#69401f");
  ellipse(161, 316, 91, 118, body, -.16);
  ellipse(105, 365, 38, 76, "#8c5729", -.3);
  ellipse(220, 365, 42, 75, "#75451f", .2);
  ellipse(173, 405, 71, 25, "#70411f", .1);

  // rear haunch and paws
  ellipse(96, 393, 39, 50, "#a96d31", -.28);
  ellipse(113, 433, 36, 15, "#75451f", -.08);
  ellipse(231, 411, 34, 18, "#784721", .15);
  for (let i = 0; i < 14; i++) {
    const x = 83 + rand() * 70, y = 340 + rand() * 95;
    line(x, y, x - 5 + rand() * 11, y + 16 + rand() * 13, "#5b351c", 1, .38);
  }

  // tail
  ctx.save();
  ctx.strokeStyle = "#895221";
  ctx.lineWidth = 13;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(95, 348);
  ctx.bezierCurveTo(45, 366, 38, 423, 76, 445);
  ctx.stroke();
  ctx.strokeStyle = "#b47737";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(96, 348);
  ctx.bezierCurveTo(48, 367, 42, 419, 76, 442);
  ctx.stroke();
  ctx.restore();
  ellipse(77, 444, 16, 13, "#5c351c", -.3);

  // mane silhouette, layered locks
  const mane = ctx.createRadialGradient(169, 175, 27, 169, 180, 108);
  mane.addColorStop(0, "#a9682d");
  mane.addColorStop(.6, "#63391f");
  mane.addColorStop(1, "#321f18");
  ellipse(170, 180, 99, 105, mane, -.08);
  const locks = [
    [105,134,-.8,26,50],[124,102,-.45,23,50],[157,91,-.1,23,49],
    [191,100,.25,25,49],[222,122,.65,25,53],[250,158,1.1,25,51],
    [252,195,1.4,25,48],[230,229,1.8,25,46],[193,254,2.25,23,45],
    [153,256,2.65,24,46],[119,237,3.0,25,48],[94,206,-2.7,25,49],
    [88,169,-1.8,25,53]
  ];
  locks.forEach(([x,y,r,rx,ry], i) => {
    const g = ctx.createLinearGradient(x-rx, y, x+rx, y);
    g.addColorStop(0, i % 2 ? "#3e271b" : "#54301d");
    g.addColorStop(.5, i % 3 ? "#8b5027" : "#a3652e");
    g.addColorStop(1, "#352219");
    ellipse(x, y, rx, ry, g, r, .95);
  });

  // mane fur highlights
  for (let i = 0; i < 330; i++) {
    const a = rand() * TAU, rr = Math.sqrt(rand()) * 91;
    const x = 169 + Math.cos(a) * rr;
    const y = 180 + Math.sin(a) * rr * 1.03;
    const len = 4 + rand() * 13;
    const ang = a + (rand() - .5) * .8;
    line(x, y, x + Math.cos(ang) * len, y + Math.sin(ang) * len,
      rand() > .45 ? "#b27235" : "#42281b", .7 + rand() * 1.3, .18 + rand() * .32);
  }

  // face
  const face = ctx.createRadialGradient(169, 166, 4, 169, 170, 63);
  face.addColorStop(0, "#e4ae63");
  face.addColorStop(.7, "#c1843d");
  face.addColorStop(1, "#8a5228");
  ellipse(169, 174, 54, 62, face, -.05);
  ellipse(146, 132, 18, 23, "#9b5d2b", -.4);
  ellipse(193, 132, 18, 23, "#9b5d2b", .4);
  ellipse(148, 134, 9, 13, "#d18d42", -.4);
  ellipse(190, 134, 9, 13, "#d18d42", .4);

  // muzzle and cheeks
  ellipse(151, 185, 27, 24, "#dfb36e", -.18);
  ellipse(187, 185, 27, 24, "#dfb36e", .18);
  ellipse(169, 178, 13, 10, "#34221b");
  path([[169,185],[164,194],[169,199],[174,194]], "#3c241b");
  ctx.strokeStyle = "#4c2b1d";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(169, 198); ctx.quadraticCurveTo(153, 208, 145, 198);
  ctx.moveTo(169, 198); ctx.quadraticCurveTo(185, 208, 193, 198);
  ctx.stroke();

  // eyes
  ellipse(148, 164, 12, 8, "#70421f", -.1);
  ellipse(190, 164, 12, 8, "#70421f", .1);
  ellipse(148, 165, 4.3, 5.6, "#17130f");
  ellipse(190, 165, 4.3, 5.6, "#17130f");
  ellipse(149.5, 163, 1.5, 1.8, "#fff5cf");
  ellipse(191.5, 163, 1.5, 1.8, "#fff5cf");
  line(137, 153, 153, 150, "#51301d", 3);
  line(185, 150, 201, 153, "#51301d", 3);

  // whiskers
  for (let i = 0; i < 5; i++) {
    line(151, 188 + i * 4, 103 - i * 3, 180 + i * 12, "#e9d09d", .7, .7);
    line(187, 188 + i * 4, 235 + i * 3, 180 + i * 12, "#e9d09d", .7, .7);
  }

  // chair drawing
  function chair(cx, cy, scale, angle, frontColor, stripeColor) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    // chair shadow
    ellipse(0, 137, 77, 13, "rgba(33,20,14,.34)", 0);
    // back wood shell
    roundRect(-61, -78, 122, 128, 18, "#68452f", "#3e2a20", 2);
    roundRect(-54, -71, 108, 113, 14, frontColor, "#3f2a20", 2);

    // striped back upholstery clipped-ish with stripes as narrow rounded bands
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-48, -64, 96, 99, 11);
    ctx.clip();
    ctx.fillStyle = frontColor;
    ctx.fillRect(-55, -72, 110, 115);
    for (let x = -65; x < 65; x += 21) {
      ctx.fillStyle = stripeColor;
      ctx.fillRect(x, -75, 10, 125);
    }
    ctx.globalAlpha = .18;
    ctx.fillStyle = "#fff2c4";
    ctx.fillRect(-43, -64, 6, 93);
    ctx.restore();

    // back seams
    ctx.strokeStyle = "rgba(53,32,23,.6)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-48, -64, 96, 99, 11);
    ctx.stroke();

    // seat and apron
    path([[-58,30],[58,30],[67,76],[-65,76]], "#754a30", "#3c291e", 2);
    roundRect(-52, 19, 104, 57, 13, frontColor, "#432b20", 2);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-49, 22, 98, 50, 11);
    ctx.clip();
    for (let x = -65; x < 70; x += 21) {
      ctx.fillStyle = stripeColor;
      ctx.fillRect(x, 17, 10, 65);
    }
    ctx.restore();
    line(-43, 69, 42, 69, "#4c3023", 1, .75);

    // arms
    roundRect(-72, 8, 24, 70, 10, "#69432d", "#3c291f", 2);
    roundRect(48, 8, 24, 70, 10, "#69432d", "#3c291f", 2);
    ellipse(-60, 12, 15, 10, frontColor, 0);
    ellipse(60, 12, 15, 10, frontColor, 0);

    // legs
    path([[-48,73],[-33,73],[-39,132],[-51,132]], "#4b3021", "#2e211a", 1);
    path([[48,73],[33,73],[39,132],[51,132]], "#4b3021", "#2e211a", 1);
    ellipse(-45, 133, 10, 4, "#2c211a");
    ellipse(45, 133, 10, 4, "#2c211a");

    // fabric texture
    for (let i = 0; i < 90; i++) {
      const x = -48 + rand() * 96, y = -62 + rand() * 130;
      line(x, y, x + rand() * 4 - 2, y + 3, "#f3cd8b", .45, .13);
    }
    ctx.restore();
  }

  // three chairs, staggered in depth
  chair(333, 219, .68, -.035, "#b87442", "#e0bd78");
  chair(438, 230, .67, .045, "#9d6138", "#d4af6a");
  chair(365, 318, .91, -.015, "#a9673b", "#dfbd79");

  // foreground grounding details
  ellipse(365, 462, 85, 9, "rgba(35,22,15,.22)", 0);
  for (let i = 0; i < 18; i++) {
    const x = 288 + rand() * 155;
    line(x, 457 + rand() * 7, x + rand() * 10 - 5, 465 + rand() * 4, "#5a3c29", .8, .18);
  }
}