async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";
  stage.style.background = "#08151b";

  const canvas = document.createElement("canvas");
  const W = 512, H = 512, S = 2;
  canvas.width = W * S;
  canvas.height = H * S;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(S, S);

  const rand = (() => {
    let s = 827193;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function pathLung(side) {
    ctx.beginPath();
    if (side === "left") {
      ctx.moveTo(235, 218);
      ctx.bezierCurveTo(205, 194, 174, 183, 151, 197);
      ctx.bezierCurveTo(119, 217, 97, 266, 95, 321);
      ctx.bezierCurveTo(92, 374, 113, 414, 148, 425);
      ctx.bezierCurveTo(180, 435, 211, 410, 228, 375);
      ctx.bezierCurveTo(245, 337, 246, 282, 235, 218);
    } else {
      ctx.moveTo(277, 218);
      ctx.bezierCurveTo(307, 194, 338, 183, 361, 197);
      ctx.bezierCurveTo(393, 217, 415, 266, 417, 321);
      ctx.bezierCurveTo(420, 374, 399, 414, 364, 425);
      ctx.bezierCurveTo(332, 435, 301, 410, 284, 375);
      ctx.bezierCurveTo(267, 337, 266, 282, 277, 218);
    }
    ctx.closePath();
  }

  function drawLung(side) {
    ctx.save();
    pathLung(side);
    ctx.clip();

    const g = ctx.createLinearGradient(
      side === "left" ? 95 : 260, 190,
      side === "left" ? 238 : 417, 425
    );
    g.addColorStop(0, "#f5b5a5");
    g.addColorStop(.24, "#df7f78");
    g.addColorStop(.62, "#bd5a60");
    g.addColorStop(1, "#703642");
    ctx.fillStyle = g;
    ctx.fillRect(70, 175, 370, 260);

    const glow = ctx.createRadialGradient(
      side === "left" ? 161 : 351, 255, 5,
      side === "left" ? 161 : 351, 255, 150
    );
    glow.addColorStop(0, "rgba(255,222,204,.58)");
    glow.addColorStop(.45, "rgba(255,177,165,.14)");
    glow.addColorStop(1, "rgba(70,15,27,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(70, 175, 370, 260);

    for (let i = 0; i < 2200; i++) {
      const x = side === "left" ? 90 + rand() * 165 : 257 + rand() * 165;
      const y = 190 + rand() * 245;
      const r = rand() * 1.25 + .15;
      const alpha = rand() * .15 + .025;
      ctx.fillStyle = rand() > .48
        ? `rgba(255,224,205,${alpha})`
        : `rgba(80,18,34,${alpha})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < 26; i++) {
      const x = side === "left" ? 115 + rand() * 100 : 297 + rand() * 100;
      const y = 230 + rand() * 150;
      ctx.strokeStyle = "rgba(94,29,42,.12)";
      ctx.lineWidth = rand() * 1.4 + .35;
      ctx.beginPath();
      ctx.arc(x, y, 8 + rand() * 18, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    pathLung(side);
    ctx.strokeStyle = "rgba(255,218,204,.34)";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    pathLung(side);
    ctx.strokeStyle = "rgba(49,12,24,.75)";
    ctx.lineWidth = 5;
    ctx.shadowColor = "rgba(0,0,0,.55)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 8;
    ctx.stroke();
    ctx.shadowColor = "transparent";
  }

  // Background
  const bg = ctx.createRadialGradient(255, 232, 15, 256, 255, 380);
  bg.addColorStop(0, "#173c45");
  bg.addColorStop(.48, "#0b222b");
  bg.addColorStop(1, "#030b10");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 350; i++) {
    const x = rand() * W, y = rand() * H;
    ctx.fillStyle = `rgba(110,215,220,${rand() * .08})`;
    ctx.fillRect(x, y, 1, 1);
  }

  // Ambient organ shadow
  ctx.save();
  ctx.filter = "blur(20px)";
  ctx.fillStyle = "rgba(0,0,0,.72)";
  ctx.beginPath();
  ctx.ellipse(256, 383, 166, 55, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Rib cage
  ctx.lineCap = "round";
  for (let i = 0; i < 7; i++) {
    const y = 205 + i * 31;
    ctx.strokeStyle = `rgba(151,220,223,${0.15 - i * .009})`;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(54, y + 24);
    ctx.bezierCurveTo(105, y - 18, 164, y - 20, 221, y + 5);
    ctx.bezierCurveTo(179, y + 20, 115, y + 43, 70, y + 54);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(458, y + 24);
    ctx.bezierCurveTo(407, y - 18, 348, y - 20, 291, y + 5);
    ctx.bezierCurveTo(333, y + 20, 397, y + 43, 442, y + 54);
    ctx.stroke();
  }

  // Lungs behind airway
  drawLung("left");
  drawLung("right");

  // Central mediastinum shadow
  ctx.save();
  ctx.filter = "blur(9px)";
  ctx.fillStyle = "rgba(27,7,18,.75)";
  ctx.beginPath();
  ctx.ellipse(256, 302, 34, 122, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Trachea
  ctx.beginPath();
  ctx.moveTo(243, 83);
  ctx.bezierCurveTo(243, 111, 244, 136, 242, 164);
  ctx.bezierCurveTo(241, 183, 245, 197, 251, 207);
  ctx.lineTo(260, 207);
  ctx.bezierCurveTo(267, 194, 270, 181, 270, 164);
  ctx.bezierCurveTo(269, 132, 270, 109, 269, 83);
  ctx.closePath();

  const trachea = ctx.createLinearGradient(240, 0, 274, 0);
  trachea.addColorStop(0, "#7e4850");
  trachea.addColorStop(.3, "#f0b4a6");
  trachea.addColorStop(.56, "#ffe0cb");
  trachea.addColorStop(1, "#75404a");
  ctx.fillStyle = trachea;
  ctx.shadowColor = "rgba(0,0,0,.8)";
  ctx.shadowBlur = 10;
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = "rgba(72,28,37,.9)";
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Tracheal cartilage rings
  for (let y = 98; y < 180; y += 13) {
    ctx.beginPath();
    ctx.moveTo(242.5, y);
    ctx.bezierCurveTo(250, y + 3.8, 262, y + 3.8, 270, y);
    ctx.strokeStyle = "rgba(91,40,48,.7)";
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(244, y - 1.2);
    ctx.bezierCurveTo(252, y + 1.4, 261, y + 1.4, 268, y - 1.2);
    ctx.strokeStyle = "rgba(255,221,204,.36)";
    ctx.lineWidth = .8;
    ctx.stroke();
  }

  // Bronchi
  function bronchus(points, width) {
    ctx.beginPath();
    ctx.moveTo(points[0], points[1]);
    ctx.bezierCurveTo(...points.slice(2), points[points.length - 2], points[points.length - 1]);
    ctx.lineCap = "round";
    ctx.strokeStyle = "#7b3e48";
    ctx.lineWidth = width + 5;
    ctx.stroke();
    ctx.strokeStyle = "#e99b91";
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,220,204,.48)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  bronchus([251, 190, 235, 213, 217, 222, 191, 239], 12);
  bronchus([261, 190, 277, 213, 295, 222, 321, 239], 12);

  // Fine airway branches
  function branch(x, y, angle, len, depth) {
    if (depth <= 0) return;
    const x2 = x + Math.cos(angle) * len;
    const y2 = y + Math.sin(angle) * len;
    ctx.strokeStyle = depth > 1 ? "rgba(117,42,52,.78)" : "rgba(122,43,53,.58)";
    ctx.lineWidth = Math.max(.45, depth * 1.15);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    branch(x2, y2, angle - .43 + rand() * .16, len * .72, depth - 1);
    branch(x2, y2, angle + .43 - rand() * .16, len * .72, depth - 1);
  }
  branch(195, 238, -2.45, 25, 3);
  branch(317, 238, -.7, 25, 3);

  // Heart silhouette in center
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(255, 261);
  ctx.bezierCurveTo(234, 239, 207, 249, 205, 276);
  ctx.bezierCurveTo(203, 306, 231, 333, 255, 354);
  ctx.bezierCurveTo(280, 332, 308, 303, 306, 274);
  ctx.bezierCurveTo(304, 248, 277, 238, 255, 261);
  ctx.closePath();
  const heart = ctx.createLinearGradient(211, 250, 302, 348);
  heart.addColorStop(0, "#e77e78");
  heart.addColorStop(.42, "#ae414d");
  heart.addColorStop(1, "#572034");
  ctx.fillStyle = heart;
  ctx.shadowColor = "rgba(0,0,0,.65)";
  ctx.shadowBlur = 11;
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = "rgba(72,17,28,.9)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(255, 260);
  ctx.bezierCurveTo(249, 281, 252, 302, 257, 321);
  ctx.strokeStyle = "rgba(255,180,164,.36)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Great vessels
  ctx.strokeStyle = "#bb5360";
  ctx.lineWidth = 13;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(243, 260);
  ctx.bezierCurveTo(237, 240, 245, 230, 258, 226);
  ctx.bezierCurveTo(271, 222, 278, 229, 281, 240);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,184,169,.34)";
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.restore();

  // Bottom vignette
  const vignette = ctx.createLinearGradient(0, 390, 0, 512);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.48)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 370, 512, 142);

  // Subtle caption plate
  ctx.fillStyle = "rgba(3,10,14,.52)";
  ctx.fillRect(0, 465, 512, 47);
  ctx.fillStyle = "#d9f0ec";
  ctx.font = "600 15px Georgia, serif";
  ctx.textAlign = "center";
  ctx.letterSpacing = "3px";
  ctx.fillText("THE LUNGS", 256, 484);
  ctx.fillStyle = "rgba(177,220,216,.68)";
  ctx.font = "10px Arial, sans-serif";
  ctx.fillText("GAS EXCHANGE  •  O₂ IN   CO₂ OUT", 256, 500);
}