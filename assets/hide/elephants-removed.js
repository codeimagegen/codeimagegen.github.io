async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#f7c4ca";

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  function ellipse(x, y, rx, ry, fill, stroke, sw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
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

  function roundedPath(points, fill, stroke, sw = 1) {
    ctx.beginPath();
    points.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p[0], p[1]);
      else if (p.length === 2) ctx.lineTo(p[0], p[1]);
      else ctx.bezierCurveTo(...p);
    });
    ctx.closePath();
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

  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, "#f8d4d8");
  bg.addColorStop(0.62, "#f4bdc4");
  bg.addColorStop(1, "#db929c");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  const glow = ctx.createRadialGradient(256, 100, 20, 256, 150, 330);
  glow.addColorStop(0, "rgba(255,255,255,.48)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 360);

  ctx.fillStyle = "rgba(155,83,99,.12)";
  ctx.fillRect(0, 410, 512, 102);

  function groundShadow(x, y, rx, ry, alpha = 0.18) {
    ctx.save();
    ctx.filter = "blur(8px)";
    ellipse(x, y, rx, ry, `rgba(92,45,58,${alpha})`);
    ctx.restore();
  }

  function elephant(x, y, s, scale = 1, flip = 1, opacity = 1) {
    if ((globalThis.__m7 = (globalThis.__m7 || 0) + 1) === 1) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip * s, s);
    ctx.globalAlpha = opacity;

    const body = ctx.createLinearGradient(-65, -48, 50, 68);
    body.addColorStop(0, "#f99bab");
    body.addColorStop(0.42, "#ed718b");
    body.addColorStop(1, "#bd4e70");

    const bodyOutline = "#a83f61";
    const light = "rgba(255,205,211,.65)";
    const dark = "rgba(130,42,67,.34)";

    groundShadow(0, 61, 67, 12, 0.16);

    // rear legs
    roundedPath([
      [-44, 20], [-44, 52, -42, 67, -35, 72],
      [-27, 75, -20, 70, -20, 63],
      [-20, 48, -18, 30, -18, 17], [-31, 14]
    ], body, bodyOutline, 2);

    roundedPath([
      [29, 20], [27, 50, 30, 66, 38, 72],
      [47, 76, 54, 70, 51, 63],
      [47, 47, 48, 28, 45, 15], [34, 15]
    ], body, bodyOutline, 2);

    // main body
    ctx.beginPath();
    ctx.moveTo(-59, -10);
    ctx.bezierCurveTo(-57, -43, -32, -57, 7, -54);
    ctx.bezierCurveTo(41, -51, 59, -29, 54, 2);
    ctx.bezierCurveTo(51, 28, 32, 42, 3, 42);
    ctx.bezierCurveTo(-30, 42, -57, 28, -59, -10);
    ctx.closePath();
    ctx.fillStyle = body;
    ctx.fill();
    ctx.strokeStyle = bodyOutline;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // belly highlight
    ctx.beginPath();
    ctx.moveTo(-40, 14);
    ctx.bezierCurveTo(-24, 31, 8, 33, 34, 18);
    ctx.strokeStyle = "rgba(255,192,200,.45)";
    ctx.lineWidth = 3;
    ctx.stroke();

    // front legs
    roundedPath([
      [8, 20], [8, 50, 10, 68, 17, 73],
      [27, 77, 33, 72, 30, 63],
      [27, 46, 29, 26, 27, 14], [17, 14]
    ], body, bodyOutline, 2);

    // head and ear
    ctx.beginPath();
    ctx.moveTo(-43, -39);
    ctx.bezierCurveTo(-67, -47, -79, -28, -74, -2);
    ctx.bezierCurveTo(-71, 18, -53, 29, -34, 22);
    ctx.bezierCurveTo(-20, 17, -14, -2, -22, -18);
    ctx.bezierCurveTo(-27, -28, -34, -35, -43, -39);
    ctx.closePath();
    ctx.fillStyle = "#e96c88";
    ctx.fill();
    ctx.strokeStyle = bodyOutline;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // ear
    ctx.beginPath();
    ctx.moveTo(-47, -29);
    ctx.bezierCurveTo(-72, -27, -73, -1, -58, 10);
    ctx.bezierCurveTo(-47, 18, -30, 7, -28, -8);
    ctx.bezierCurveTo(-27, -19, -36, -27, -47, -29);
    ctx.closePath();
    ctx.fillStyle = "#f58da1";
    ctx.fill();
    ctx.strokeStyle = "#b74b6b";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-52, -21);
    ctx.bezierCurveTo(-63, -14, -61, 0, -52, 6);
    ctx.bezierCurveTo(-45, 9, -38, 3, -37, -5);
    ctx.strokeStyle = "rgba(181,59,88,.45)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // trunk
    ctx.beginPath();
    ctx.moveTo(-63, 1);
    ctx.bezierCurveTo(-73, 21, -67, 40, -55, 47);
    ctx.bezierCurveTo(-47, 52, -39, 46, -43, 39);
    ctx.bezierCurveTo(-52, 27, -57, 16, -52, 3);
    ctx.closePath();
    ctx.fillStyle = "#df607d";
    ctx.fill();
    ctx.strokeStyle = bodyOutline;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-53, 20);
    ctx.bezierCurveTo(-56, 31, -51, 40, -47, 42);
    ctx.strokeStyle = "rgba(255,185,195,.45)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // eye and brow
    ellipse(-57, -16, 3.1, 3.1, "#432438");
    ellipse(-58, -17, 1, 1, "#fff4f5");
    ctx.beginPath();
    ctx.arc(-57, -22, 7, Math.PI * 1.1, Math.PI * 1.85);
    ctx.strokeStyle = "rgba(112,39,60,.7)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // tusk
    ctx.beginPath();
    ctx.moveTo(-69, -2);
    ctx.bezierCurveTo(-80, 5, -82, 15, -77, 20);
    ctx.bezierCurveTo(-72, 23, -67, 15, -65, 5);
    ctx.fillStyle = "#fff0d7";
    ctx.fill();
    ctx.strokeStyle = "#d3a194";
    ctx.lineWidth = 1;
    ctx.stroke();

    // toe lines
    ctx.strokeStyle = "rgba(119,40,64,.45)";
    ctx.lineWidth = 1.2;
    [-33, -27, 18, 27].forEach(px => {
      ctx.beginPath();
      ctx.moveTo(px, 67);
      ctx.lineTo(px + 2, 71);
      ctx.stroke();
    });

    // skin creases
    ctx.strokeStyle = "rgba(144,45,72,.27)";
    ctx.lineWidth = 1.2;
    [
      [-19, -38, -14, -42], [12, -42, 19, -38],
      [-34, 30, -28, 34], [37, 25, 43, 21]
    ].forEach(a => {
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(a[2], a[3]);
      ctx.stroke();
    });

    ctx.restore();
  }

  // distant elephants
  elephant(103, 270, 0.78, 1, 1, 0.82);
  elephant(405, 274, 0.78, 1, -1, 0.82);

  // foreground elephants
  elephant(178, 349, 1.04, 1, 1, 1);
  elephant(329, 353, 1.02, 1, -1, 1);

  // soft foreground haze
  const haze = ctx.createLinearGradient(0, 410, 0, 512);
  haze.addColorStop(0, "rgba(255,255,255,0)");
  haze.addColorStop(1, "rgba(255,198,207,.22)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 410, 512, 102);
}