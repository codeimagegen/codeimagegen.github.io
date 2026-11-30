async function render(stage) {
  const W = 512, H = 512, DPR = 2;
  stage.innerHTML = "";
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    overflow: "hidden",
    position: "relative",
    background: "#d7c596"
  });

  const canvas = document.createElement("canvas");
  canvas.width = W * DPR;
  canvas.height = H * DPR;
  Object.assign(canvas.style, {
    width: "512px",
    height: "512px",
    display: "block"
  });
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(DPR, DPR);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let seed = 908317;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const range = (a, b) => a + (b - a) * rnd();

  function path(fill, stroke, width, draw) {
    ctx.beginPath();
    draw(ctx);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width || 1;
      ctx.stroke();
    }
  }

  function ellipse(x, y, rx, ry, rot, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  // Mediterranean sky
  const sky = ctx.createLinearGradient(0, 0, 0, 345);
  sky.addColorStop(0, "#6fa7bd");
  sky.addColorStop(0.42, "#afd0cf");
  sky.addColorStop(0.76, "#e7d5ac");
  sky.addColorStop(1, "#f2c778");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const sunGlow = ctx.createRadialGradient(55, 175, 3, 55, 175, 210);
  sunGlow.addColorStop(0, "rgba(255,242,184,.72)");
  sunGlow.addColorStop(.3, "rgba(255,222,151,.24)");
  sunGlow.addColorStop(1, "rgba(255,220,150,0)");
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, 300, 390);

  // Thin high clouds
  ctx.save();
  ctx.globalAlpha = .18;
  for (let i = 0; i < 18; i++) {
    const x = range(-40, 500), y = range(34, 205);
    ctx.strokeStyle = i % 2 ? "#fff8dc" : "#dce9df";
    ctx.lineWidth = range(.7, 2.2);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + 30, y + range(-4, 5), x + 65, y + range(-4, 4), x + range(80, 150), y + range(-2, 3));
    ctx.stroke();
  }
  ctx.restore();

  // Distant Aegean hills
  path("#759b91", null, 0, p => {
    p.moveTo(0, 286);
    p.bezierCurveTo(50, 262, 83, 275, 125, 251);
    p.bezierCurveTo(172, 224, 205, 253, 247, 245);
    p.bezierCurveTo(290, 235, 327, 211, 365, 228);
    p.bezierCurveTo(407, 247, 451, 221, 512, 239);
    p.lineTo(512, 340); p.lineTo(0, 340); p.closePath();
  });
  path("rgba(205,211,178,.62)", null, 0, p => {
    p.moveTo(0, 300);
    p.bezierCurveTo(75, 280, 128, 290, 187, 268);
    p.bezierCurveTo(260, 244, 320, 276, 381, 255);
    p.bezierCurveTo(429, 239, 470, 262, 512, 252);
    p.lineTo(512, 342); p.lineTo(0, 342); p.closePath();
  });

  // Sliver of sea
  const sea = ctx.createLinearGradient(0, 278, 0, 337);
  sea.addColorStop(0, "#86aea8");
  sea.addColorStop(1, "#a6b6a3");
  ctx.fillStyle = sea;
  ctx.fillRect(0, 288, 512, 53);
  ctx.save();
  ctx.globalAlpha = .22;
  for (let i = 0; i < 25; i++) {
    ctx.strokeStyle = "#fff5cc";
    ctx.lineWidth = range(.4, 1.1);
    const y = range(295, 336), x = range(0, 512);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + range(10, 55), y + range(-1, 1));
    ctx.stroke();
  }
  ctx.restore();

  // Distant Greek temple/farm shrine
  ctx.save();
  ctx.globalAlpha = .78;
  const tx = 410, ty = 278;
  ctx.fillStyle = "#d9cca6";
  ctx.fillRect(tx - 24, ty + 23, 57, 4);
  ctx.fillRect(tx - 20, ty - 1, 49, 5);
  path("#d2c39c", null, 0, p => {
    p.moveTo(tx - 25, ty - 1);
    p.lineTo(tx + 4, ty - 17);
    p.lineTo(tx + 34, ty - 1);
    p.closePath();
  });
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i % 2 ? "#c6b88f" : "#dfd2ab";
    ctx.fillRect(tx - 16 + i * 10, ty + 4, 4.2, 19);
  }
  ctx.restore();

  // Fields
  const field = ctx.createLinearGradient(0, 321, 0, 512);
  field.addColorStop(0, "#bda868");
  field.addColorStop(.48, "#9c884e");
  field.addColorStop(1, "#726036");
  ctx.fillStyle = field;
  ctx.fillRect(0, 321, 512, 191);

  path("#a9955c", null, 0, p => {
    p.moveTo(0, 362);
    p.bezierCurveTo(104, 340, 196, 359, 293, 342);
    p.bezierCurveTo(380, 326, 444, 339, 512, 330);
    p.lineTo(512, 405);
    p.bezierCurveTo(406, 392, 308, 412, 205, 396);
    p.bezierCurveTo(122, 384, 58, 404, 0, 393);
    p.closePath();
  });

  // Furrows
  ctx.save();
  ctx.globalAlpha = .28;
  for (let i = 0; i < 22; i++) {
    const y = 338 + i * 8.7;
    ctx.strokeStyle = i % 2 ? "#ddc47d" : "#5d512e";
    ctx.lineWidth = range(.5, 1.8);
    ctx.beginPath();
    ctx.moveTo(0, y + range(-4, 4));
    ctx.bezierCurveTo(150, y - 8, 327, y + 8, 512, y + range(-7, 6));
    ctx.stroke();
  }
  ctx.restore();

  // Terrace wall
  path("#746a49", null, 0, p => {
    p.moveTo(0, 421);
    p.bezierCurveTo(93, 414, 181, 428, 270, 417);
    p.bezierCurveTo(347, 407, 420, 419, 512, 410);
    p.lineTo(512, 454);
    p.bezierCurveTo(405, 459, 333, 446, 252, 455);
    p.bezierCurveTo(165, 464, 83, 448, 0, 457);
    p.closePath();
  });
  for (let i = 0; i < 105; i++) {
    const x = range(-8, 512), y = range(416, 454);
    const w = range(8, 24), h = range(4, 10);
    const col = ["#8d815b", "#a29469", "#665f45", "#b0a074"][Math.floor(rnd() * 4)];
    path(col, "rgba(59,54,39,.35)", .45, p => {
      p.moveTo(x, y);
      p.lineTo(x + w, y + range(-2, 2));
      p.lineTo(x + w - range(0, 4), y + h);
      p.lineTo(x + range(-2, 3), y + h + range(-1, 2));
      p.closePath();
    });
  }

  // Tree ground shadow
  ctx.save();
  ctx.globalAlpha = .35;
  const sh = ctx.createRadialGradient(250, 460, 4, 250, 460, 175);
  sh.addColorStop(0, "#263225");
  sh.addColorStop(1, "rgba(35,43,29,0)");
  ctx.fillStyle = sh;
  ctx.setTransform(DPR, 0, 0, DPR * .23, 0, 355);
  ctx.beginPath();
  ctx.arc(250, 460, 175, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Branch structure
  function branch(points, width, dark = "#403927") {
    ctx.strokeStyle = dark;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    if (points.length === 4) {
      ctx.bezierCurveTo(
        points[1][0], points[1][1],
        points[2][0], points[2][1],
        points[3][0], points[3][1]
      );
    } else {
      for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    }
    ctx.stroke();

    if (width > 3) {
      ctx.strokeStyle = "rgba(176,148,91,.26)";
      ctx.lineWidth = width * .18;
      ctx.beginPath();
      ctx.moveTo(points[0][0] - width * .12, points[0][1]);
      if (points.length === 4) {
        ctx.bezierCurveTo(
          points[1][0] - 2, points[1][1],
          points[2][0] - 1, points[2][1],
          points[3][0], points[3][1]
        );
      } else {
        for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
      }
      ctx.stroke();
    }
  }

  branch([[245,426],[233,332],[240,249],[213,165]], 22, "#433a26");
  branch([[263,420],[275,324],[291,249],[338,164]], 18, "#453c28");
  branch([[249,337],[198,265],[132,228],[70,218]], 11);
  branch([[244,311],[190,232],[146,167],[105,151]], 9);
  branch([[250,286],[218,215],[214,159],[229,103]], 8);
  branch([[267,305],[304,235],[365,206],[430,199]], 10);
  branch([[270,280],[315,205],[367,166],[397,137]], 8);
  branch([[259,264],[286,199],[299,145],[288,104]], 7);
  branch([[214,251],[164,214],[118,179],[72,176]], 5);
  branch([[298,243],[342,222],[383,235],[430,246]], 5);
  branch([[335,187],[360,151],[379,125],[391,109]], 4);
  branch([[184,227],[147,205],[128,174],[126,138]], 4);
  branch([[221,181],[183,150],[155,126],[130,114]], 4);
  branch([[290,186],[332,151],[349,121],[350,94]], 4);

  // Fine twigs
  ctx.save();
  ctx.strokeStyle = "rgba(62,55,35,.8)";
  for (let i = 0; i < 145; i++) {
    const cx = range(72, 438), cy = range(106, 267);
    const ang = range(-2.9, -.2);
    const len = range(10, 28);
    ctx.lineWidth = range(.45, 1.35);
    ctx.beginPath();
    ctx.moveTo(cx, cy + range(2, 12));
    ctx.quadraticCurveTo(
      cx + Math.cos(ang) * len * .5,
      cy + Math.sin(ang) * len * .5,
      cx + Math.cos(ang) * len,
      cy + Math.sin(ang) * len
    );
    ctx.stroke();
  }
  ctx.restore();

  const clusters = [
    [72,205,45,34], [103,163,51,37], [143,125,48,33],
    [174,164,62,43], [213,113,60,41], [260,112,63,44],
    [307,121,58,43], [357,132,58,43], [401,161,53,39],
    [439,202,41,34], [378,196,64,45], [324,190,65,47],
    [268,184,65,47], [213,205,68,48], [151,219,62,43],
    [93,235,43,31], [194,250,59,38], [254,242,61,41],
    [318,239,64,39], [379,244,56,36]
  ];

  // Deep, irregular canopy masses
  for (const [cx, cy, rx, ry] of clusters) {
    const pts = 18;
    ctx.beginPath();
    for (let i = 0; i <= pts; i++) {
      const a = i / pts * Math.PI * 2;
      const rr = range(.78, 1.08);
      const x = cx + Math.cos(a) * rx * rr;
      const y = cy + Math.sin(a) * ry * range(.78, 1.05);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    const g = ctx.createRadialGradient(cx - rx * .28, cy - ry * .35, 2, cx, cy, rx);
    g.addColorStop(0, "rgba(105,116,72,.72)");
    g.addColorStop(.55, "rgba(66,78,48,.84)");
    g.addColorStop(1, "rgba(39,52,35,.30)");
    ctx.fillStyle = g;
    ctx.fill();
  }

  // Olive leaves
  const leafColors = [
    "#344d37", "#435c3e", "#526847", "#647554",
    "#768363", "#879079", "#9aa08a", "#b2ad91"
  ];

  for (let c = 0; c < clusters.length; c++) {
    const [cx, cy, rx, ry] = clusters[c];
    const count = Math.floor(rx * 1.75);
    for (let i = 0; i < count; i++) {
      let dx, dy, n;
      do {
        dx = range(-rx, rx);
        dy = range(-ry, ry);
        n = dx * dx / (rx * rx) + dy * dy / (ry * ry);
      } while (n > 1);

      const x = cx + dx, y = cy + dy;
      const light = Math.max(0, Math.min(1, .55 - y / 500 + (x < 220 ? .17 : 0) + range(-.22, .22)));
      let ci = Math.floor(light * leafColors.length);
      ci = Math.max(0, Math.min(leafColors.length - 1, ci));
      if (rnd() < .16) ci = Math.min(leafColors.length - 1, ci + 2);

      const ang = range(-1.15, 1.15) + (dy / ry) * .35;
      const len = range(4.1, 8.1);
      const wid = range(1.05, 2.15);

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(ang);
      ctx.fillStyle = leafColors[ci];
      ctx.beginPath();
      ctx.moveTo(-len, 0);
      ctx.quadraticCurveTo(-1, -wid, len, 0);
      ctx.quadraticCurveTo(-1, wid, -len, 0);
      ctx.fill();

      if (ci > 4 && rnd() < .7) {
        ctx.strokeStyle = "rgba(230,221,181,.42)";
        ctx.lineWidth = .3;
        ctx.beginPath();
        ctx.moveTo(-len * .65, 0);
        ctx.lineTo(len * .72, 0);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // Sparse outer leaves for a natural silhouette
  for (let i = 0; i < 250; i++) {
    const a = range(0, Math.PI * 2);
    const cx = range(80, 426);
    const crownY = 181 + 47 * Math.sin((cx - 50) / 380 * Math.PI);
    const x = cx + Math.cos(a) * range(8, 23);
    const y = crownY + Math.sin(a) * range(46, 92);
    if (y < 78 || y > 284) continue;
    const ang = range(-1.2, 1.2);
    const len = range(3.5, 6.5);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.fillStyle = leafColors[Math.floor(range(1, 7))];
    ctx.beginPath();
    ctx.ellipse(0, 0, len, range(.8, 1.65), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Main ancient, twisted olive trunk
  const trunkGradient = ctx.createLinearGradient(204, 0, 306, 0);
  trunkGradient.addColorStop(0, "#51442b");
  trunkGradient.addColorStop(.24, "#806a3e");
  trunkGradient.addColorStop(.48, "#473b27");
  trunkGradient.addColorStop(.68, "#9a7d48");
  trunkGradient.addColorStop(1, "#3b3425");

  path(trunkGradient, "#3a3324", 1.4, p => {
    p.moveTo(190, 466);
    p.bezierCurveTo(207, 450, 215, 433, 218, 408);
    p.bezierCurveTo(222, 373, 209, 343, 220, 309);
    p.bezierCurveTo(226, 289, 239, 267, 241, 242);
    p.bezierCurveTo(251, 269, 254, 295, 249, 319);
    p.bezierCurveTo(244, 343, 252, 357, 256, 373);
    p.bezierCurveTo(266, 340, 263, 312, 270, 284);
    p.bezierCurveTo(276, 258, 289, 240, 299, 220);
    p.bezierCurveTo(292, 256, 284, 278, 288, 307);
    p.bezierCurveTo(293, 343, 285, 366, 288, 402);
    p.bezierCurveTo(290, 426, 305, 444, 324, 459);
    p.bezierCurveTo(302, 462, 282, 458, 271, 448);
    p.bezierCurveTo(258, 461, 237, 467, 214, 463);
    p.bezierCurveTo(207, 467, 198, 470, 190, 466);
    p.closePath();
  });

  // Hollow
  const hollow = ctx.createRadialGradient(249, 378, 2, 249, 378, 26);
  hollow.addColorStop(0, "#171b16");
  hollow.addColorStop(.62, "#27251b");
  hollow.addColorStop(1, "rgba(52,43,27,0)");
  path(hollow, null, 0, p => {
    p.moveTo(244, 331);
    p.bezierCurveTo(230, 353, 232, 385, 240, 416);
    p.bezierCurveTo(246, 435, 255, 431, 260, 409);
    p.bezierCurveTo(266, 383, 260, 351, 244, 331);
    p.closePath();
  });

  // Bark ridges
  ctx.save();
  for (let i = 0; i < 48; i++) {
    const x = range(212, 292);
    const y1 = range(286, 445);
    const bend = range(-16, 16);
    ctx.strokeStyle = rnd() < .5 ? "rgba(39,31,22,.52)" : "rgba(204,170,98,.28)";
    ctx.lineWidth = range(.6, 2.4);
    ctx.beginPath();
    ctx.moveTo(x, y1);
    ctx.bezierCurveTo(x + bend, y1 + 18, x - bend * .45, y1 + 37, x + range(-8, 8), Math.min(459, y1 + range(45, 91)));
    ctx.stroke();
  }
  ctx.restore();

  // Roots
  path("#57492e", "#392f21", 1, p => {
    p.moveTo(231, 435);
    p.bezierCurveTo(209, 448, 175, 453, 137, 467);
    p.bezierCurveTo(179, 463, 216, 462, 245, 451);
    p.closePath();
  });
  path("#6c5734", "#3d3323", 1, p => {
    p.moveTo(274, 434);
    p.bezierCurveTo(308, 444, 345, 449, 384, 468);
    p.bezierCurveTo(340, 458, 294, 463, 260, 449);
    p.closePath();
  });
  path("#493d29", null, 0, p => {
    p.moveTo(217, 447);
    p.bezierCurveTo(194, 459, 174, 475, 159, 488);
    p.bezierCurveTo(187, 474, 221, 468, 246, 452);
    p.closePath();
  });

  // Olives
  for (let i = 0; i < 95; i++) {
    const cl = clusters[Math.floor(rnd() * clusters.length)];
    const x = cl[0] + range(-cl[2] * .72, cl[2] * .72);
    const y = cl[1] + range(-cl[3] * .65, cl[3] * .78);
    const r = range(1.25, 2.35);
    const og = ctx.createRadialGradient(x - r * .35, y - r * .45, .1, x, y, r);
    og.addColorStop(0, "#899060");
    og.addColorStop(.35, "#4c5434");
    og.addColorStop(1, "#202b22");
    ellipse(x, y, r * .78, r, range(-.4, .4), og);
  }

  // Foreground grasses and herbs
  ctx.save();
  for (let i = 0; i < 240; i++) {
    const x = range(0, 512);
    const base = range(455, 515);
    const h = range(5, 32) * ((base - 445) / 67);
    const lean = range(-8, 8);
    ctx.strokeStyle = [
      "rgba(96,83,42,.75)",
      "rgba(153,133,69,.72)",
      "rgba(193,166,88,.62)",
      "rgba(71,78,43,.62)"
    ][Math.floor(rnd() * 4)];
    ctx.lineWidth = range(.45, 1.3);
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.quadraticCurveTo(x + lean * .4, base - h * .55, x + lean, base - h);
    ctx.stroke();
    if (rnd() < .15) {
      ellipse(x + lean, base - h, range(.8, 1.6), range(1.5, 3), range(-1, 1), "#b9a05c");
    }
  }
  ctx.restore();

  // Small stones
  for (let i = 0; i < 55; i++) {
    const x = range(0, 512), y = range(458, 510);
    const rx = range(1.2, 5), ry = range(.6, 2.4);
    ellipse(x, y, rx, ry, range(-.3, .3), rnd() < .5 ? "#807654" : "#a4966a");
    ctx.strokeStyle = "rgba(47,43,31,.3)";
    ctx.lineWidth = .35;
    ctx.stroke();
  }

  // Warm edge light
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const warm = ctx.createLinearGradient(0, 0, 430, 0);
  warm.addColorStop(0, "rgba(255,211,120,.12)");
  warm.addColorStop(.5, "rgba(255,207,105,.025)");
  warm.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();

  // Subtle photographic grain and vignette
  ctx.save();
  ctx.globalAlpha = .055;
  for (let i = 0; i < 9000; i++) {
    const g = Math.floor(range(20, 240));
    ctx.fillStyle = `rgb(${g},${g},${g})`;
    ctx.fillRect(range(0, 512), range(0, 512), .45, .45);
  }
  ctx.restore();

  const vignette = ctx.createRadialGradient(256, 244, 175, 256, 256, 380);
  vignette.addColorStop(0, "rgba(20,20,10,0)");
  vignette.addColorStop(.72, "rgba(20,20,10,.035)");
  vignette.addColorStop(1, "rgba(18,20,13,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  await new Promise(resolve => requestAnimationFrame(resolve));
}