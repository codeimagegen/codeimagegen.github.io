async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    width: "512px",
    height: "512px",
    background: "#176f91"
  });

  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 918273;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const path = (points, close = true) => {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    if (close) ctx.closePath();
  };

  const ellipse = (x, y, rx, ry, color, alpha = 1) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // Sky
  let g = ctx.createLinearGradient(0, 0, 0, 154);
  g.addColorStop(0, "#75c9eb");
  g.addColorStop(0.6, "#a9def0");
  g.addColorStop(1, "#d8ebde");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 156);

  // Soft clouds
  ctx.save();
  ctx.globalAlpha = 0.25;
  ctx.filter = "blur(8px)";
  ellipse(90, 45, 72, 17, "#ffffff");
  ellipse(147, 66, 53, 13, "#ffffff");
  ellipse(400, 38, 78, 18, "#ffffff");
  ctx.restore();

  // Distant hills
  g = ctx.createLinearGradient(0, 73, 0, 154);
  g.addColorStop(0, "#4c846d");
  g.addColorStop(1, "#285b4c");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, 130);
  ctx.bezierCurveTo(42, 93, 84, 95, 122, 121);
  ctx.bezierCurveTo(169, 72, 226, 80, 269, 119);
  ctx.bezierCurveTo(322, 83, 374, 82, 418, 118);
  ctx.bezierCurveTo(461, 88, 488, 98, 512, 109);
  ctx.lineTo(512, 170);
  ctx.lineTo(0, 170);
  ctx.closePath();
  ctx.fill();

  // Tree masses along far shore
  const treeColors = ["#123f32", "#18513c", "#206047", "#2b7050", "#376f4c"];
  for (let i = 0; i < 125; i++) {
    const x = rnd() * 530 - 9;
    const y = 104 + rnd() * 47;
    const r = 5 + rnd() * 13;
    ctx.fillStyle = treeColors[(rnd() * treeColors.length) | 0];
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.arc(x - r * 0.46, y + r * 0.27, r * 0.69, 0, Math.PI * 2);
    ctx.arc(x + r * 0.5, y + r * 0.34, r * 0.72, 0, Math.PI * 2);
    ctx.fill();
  }

  // Far shoreline
  ctx.fillStyle = "#183d31";
  ctx.beginPath();
  ctx.moveTo(0, 145);
  ctx.bezierCurveTo(100, 151, 176, 143, 258, 151);
  ctx.bezierCurveTo(349, 158, 426, 143, 512, 149);
  ctx.lineTo(512, 164);
  ctx.bezierCurveTo(391, 157, 297, 170, 206, 159);
  ctx.bezierCurveTo(126, 153, 60, 166, 0, 158);
  ctx.closePath();
  ctx.fill();

  // Lake
  g = ctx.createLinearGradient(0, 151, 0, 512);
  g.addColorStop(0, "#5ab5cc");
  g.addColorStop(0.2, "#278fac");
  g.addColorStop(0.62, "#126f91");
  g.addColorStop(1, "#075977");
  ctx.fillStyle = g;
  ctx.fillRect(0, 154, 512, 358);

  // Reflections from distant greenery
  ctx.save();
  ctx.globalAlpha = 0.2;
  for (let i = 0; i < 100; i++) {
    const x = rnd() * 512;
    const y = 155 + rnd() * 75;
    const h = 10 + rnd() * 55;
    ctx.strokeStyle = treeColors[(rnd() * treeColors.length) | 0];
    ctx.lineWidth = 2 + rnd() * 8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + rnd() * 5 - 2.5, y + h * 0.4, x - 3, y + h * 0.75, x + rnd() * 8 - 4, y + h);
    ctx.stroke();
  }
  ctx.restore();

  // Bright sky reflection down the center
  g = ctx.createRadialGradient(270, 190, 15, 270, 235, 225);
  g.addColorStop(0, "rgba(180,236,239,.35)");
  g.addColorStop(0.45, "rgba(104,195,213,.14)");
  g.addColorStop(1, "rgba(40,132,160,0)");
  ctx.fillStyle = g;
  ctx.fillRect(30, 150, 470, 300);

  // Fine horizontal water texture
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 260; i++) {
    const y = 159 + Math.pow(rnd(), 0.82) * 350;
    const x = rnd() * 512;
    const len = 5 + rnd() * (y < 250 ? 35 : 65);
    const light = rnd() > 0.48;
    ctx.strokeStyle = light
      ? `rgba(177,229,234,${0.035 + rnd() * 0.105})`
      : `rgba(1,62,85,${0.025 + rnd() * 0.09})`;
    ctx.lineWidth = 0.45 + rnd() * 1.15;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + len * 0.25, y + rnd() * 1.5 - 0.75, x + len * 0.7, y + rnd() * 1.5 - 0.75, x + len, y);
    ctx.stroke();
  }
  ctx.restore();

  // Right bank
  g = ctx.createLinearGradient(430, 212, 512, 480);
  g.addColorStop(0, "#386d48");
  g.addColorStop(0.45, "#244d35");
  g.addColorStop(1, "#142f28");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(512, 179);
  ctx.bezierCurveTo(485, 205, 493, 239, 475, 273);
  ctx.bezierCurveTo(458, 307, 477, 346, 450, 385);
  ctx.bezierCurveTo(472, 419, 462, 466, 444, 512);
  ctx.lineTo(512, 512);
  ctx.closePath();
  ctx.fill();

  // Left lower bank
  g = ctx.createLinearGradient(0, 330, 96, 512);
  g.addColorStop(0, "#3c7349");
  g.addColorStop(0.6, "#254934");
  g.addColorStop(1, "#182e27");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, 296);
  ctx.bezierCurveTo(24, 321, 17, 360, 39, 391);
  ctx.bezierCurveTo(60, 422, 50, 463, 87, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Bank stones, leaves and reeds
  for (let i = 0; i < 95; i++) {
    const right = rnd() > 0.36;
    let x, y;
    if (right) {
      y = 190 + rnd() * 322;
      x = 468 + rnd() * 48 - Math.sin(y * 0.04) * 8;
    } else {
      y = 310 + rnd() * 202;
      x = rnd() * Math.max(12, (y - 290) * 0.32);
    }
    const colors = ["#4f7d46", "#6f914e", "#315c39", "#1c442f", "#88945b", "#77725a"];
    ellipse(x, y, 2 + rnd() * 6, 1.2 + rnd() * 4, colors[(rnd() * colors.length) | 0], 0.75);
  }

  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 34; i++) {
    const right = rnd() > 0.35;
    const x = right ? 469 + rnd() * 40 : rnd() * 43;
    const y = right ? 220 + rnd() * 240 : 350 + rnd() * 150;
    ctx.strokeStyle = rnd() > 0.5 ? "#557c3f" : "#83a35c";
    ctx.lineWidth = 0.7 + rnd();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + rnd() * 7 - 3.5, y - 12, x + rnd() * 12 - 6, y - 24 - rnd() * 20);
    ctx.stroke();
  }
  ctx.restore();

  function drawRipples(cx, cy, w, alpha = 0.18) {
    ctx.save();
    ctx.strokeStyle = `rgba(196,239,239,${alpha})`;
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      const yy = cy + i * 8;
      ctx.beginPath();
      ctx.ellipse(cx, yy, w * (0.55 + i * 0.16), 4 + i * 1.1, 0, Math.PI * 0.08, Math.PI * 0.93);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawBoat(cx, cy, L, W, angle, palette, oarSide = 1) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);

    // Water shadow and muted reflection
    ctx.save();
    ctx.globalAlpha = 0.3;
    ctx.filter = "blur(5px)";
    ctx.fillStyle = "#002f42";
    ctx.beginPath();
    ctx.moveTo(-L * 0.51, 5);
    ctx.bezierCurveTo(-L * 0.33, W * 0.56, L * 0.31, W * 0.62, L * 0.52, 4);
    ctx.bezierCurveTo(L * 0.27, W * 0.88, -L * 0.34, W * 0.82, -L * 0.51, 5);
    ctx.fill();
    ctx.restore();

    // Outer hull
    let hull = ctx.createLinearGradient(0, -W / 2, 0, W / 2);
    hull.addColorStop(0, palette.edge);
    hull.addColorStop(0.23, palette.mid);
    hull.addColorStop(0.73, palette.dark);
    hull.addColorStop(1, "#0a0b0a");
    ctx.fillStyle = hull;
    ctx.beginPath();
    ctx.moveTo(-L / 2, 0);
    ctx.bezierCurveTo(-L * 0.39, -W * 0.53, -L * 0.08, -W * 0.61, L * 0.28, -W * 0.47);
    ctx.bezierCurveTo(L * 0.41, -W * 0.37, L * 0.48, -W * 0.15, L / 2, 0);
    ctx.bezierCurveTo(L * 0.42, W * 0.42, L * 0.1, W * 0.57, -L * 0.33, W * 0.4);
    ctx.bezierCurveTo(-L * 0.44, W * 0.31, -L * 0.49, W * 0.1, -L / 2, 0);
    ctx.fill();

    // Lower side thickness
    ctx.fillStyle = "rgba(4,5,5,.68)";
    ctx.beginPath();
    ctx.moveTo(-L / 2, 1);
    ctx.bezierCurveTo(-L * 0.35, W * 0.46, L * 0.15, W * 0.67, L / 2, 1);
    ctx.bezierCurveTo(L * 0.39, W * 0.56, L * 0.05, W * 0.72, -L * 0.34, W * 0.52);
    ctx.bezierCurveTo(-L * 0.45, W * 0.39, -L * 0.49, W * 0.16, -L / 2, 1);
    ctx.fill();

    // Rim highlight
    ctx.strokeStyle = palette.rim;
    ctx.lineWidth = Math.max(1.4, W * 0.06);
    ctx.beginPath();
    ctx.moveTo(-L * 0.47, -0.5);
    ctx.bezierCurveTo(-L * 0.34, -W * 0.44, L * 0.28, -W * 0.48, L * 0.47, 0);
    ctx.stroke();
    ctx.strokeStyle = "rgba(126,87,50,.6)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-L * 0.47, 1);
    ctx.bezierCurveTo(-L * 0.3, W * 0.38, L * 0.25, W * 0.48, L * 0.47, 0);
    ctx.stroke();

    // Inner cavity
    const inner = ctx.createLinearGradient(0, -W * 0.32, 0, W * 0.37);
    inner.addColorStop(0, "#271a12");
    inner.addColorStop(0.55, "#100e0c");
    inner.addColorStop(1, "#030607");
    ctx.fillStyle = inner;
    ctx.beginPath();
    ctx.moveTo(-L * 0.39, 0);
    ctx.bezierCurveTo(-L * 0.25, -W * 0.31, L * 0.25, -W * 0.35, L * 0.4, 0);
    ctx.bezierCurveTo(L * 0.24, W * 0.31, -L * 0.23, W * 0.29, -L * 0.39, 0);
    ctx.fill();

    // Inner floor shine
    ctx.strokeStyle = "rgba(110,73,42,.34)";
    ctx.lineWidth = W * 0.12;
    ctx.beginPath();
    ctx.moveTo(-L * 0.27, W * 0.04);
    ctx.quadraticCurveTo(0, W * 0.13, L * 0.28, W * 0.01);
    ctx.stroke();

    // Seats / ribs
    for (const p of [-0.22, 0.02, 0.24]) {
      const sw = W * (0.63 - Math.abs(p) * 0.55);
      ctx.fillStyle = p === 0.02 ? "#58351e" : "#49301d";
      ctx.strokeStyle = "rgba(173,112,57,.42)";
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.roundRect(L * p - 2.3, -sw / 2, 5, sw, 1.2);
      ctx.fill();
      ctx.stroke();
    }

    // Tucked oars
    const oy = W * 0.08 * oarSide;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#8c5a2d";
    ctx.lineWidth = Math.max(1.5, W * 0.065);
    ctx.beginPath();
    ctx.moveTo(-L * 0.31, oy);
    ctx.lineTo(L * 0.31, oy - W * 0.13 * oarSide);
    ctx.stroke();

    ctx.fillStyle = "#9e6733";
    ctx.beginPath();
    const bx = L * 0.31, by = oy - W * 0.13 * oarSide;
    ctx.ellipse(bx, by, L * 0.075, W * 0.085, -0.14 * oarSide, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#603a20";
    ctx.lineWidth = Math.max(1.2, W * 0.05);
    ctx.beginPath();
    ctx.moveTo(-L * 0.26, -oy * 0.8);
    ctx.lineTo(L * 0.26, -oy * 0.8 + W * 0.09 * oarSide);
    ctx.stroke();

    ctx.fillStyle = "#75451f";
    ctx.beginPath();
    ctx.ellipse(L * 0.27, -oy * 0.8 + W * 0.09 * oarSide, L * 0.065, W * 0.07, 0.1 * oarSide, 0, Math.PI * 2);
    ctx.fill();

    // Wood grain
    ctx.save();
    ctx.globalAlpha = 0.28;
    ctx.strokeStyle = "#b17137";
    ctx.lineWidth = 0.55;
    for (let i = 0; i < 9; i++) {
      const yy = -W * 0.42 + rnd() * W * 0.82;
      ctx.beginPath();
      ctx.moveTo(-L * 0.38, yy * 0.8);
      ctx.bezierCurveTo(-L * 0.12, yy + rnd() * 3, L * 0.16, yy - rnd() * 3, L * 0.36, yy * 0.75);
      ctx.stroke();
    }
    ctx.restore();

    // Bow glint
    ctx.strokeStyle = "rgba(220,180,116,.45)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-L * 0.49, 0);
    ctx.lineTo(-L * 0.37, -W * 0.31);
    ctx.stroke();

    ctx.restore();
  }

  // Boat ripples and three close boats
  drawRipples(168, 296, 76, 0.13);
  drawRipples(345, 319, 80, 0.13);
  drawRipples(264, 423, 98, 0.15);

  drawBoat(
    171, 274, 151, 41, -0.16,
    { edge: "#694328", mid: "#3d281b", dark: "#171512", rim: "#8a5a34" },
    -1
  );

  drawBoat(
    338, 293, 158, 44, 0.14,
    { edge: "#52341f", mid: "#302117", dark: "#11100e", rim: "#79502f" },
    1
  );

  drawBoat(
    257, 386, 194, 55, -0.035,
    { edge: "#704627", mid: "#3d291a", dark: "#12110f", rim: "#93603a" },
    -1
  );

  // Small disturbances around hulls
  ctx.save();
  ctx.lineCap = "round";
  const wakes = [
    [84, 292, 58], [225, 299, 48], [269, 325, 50], [410, 321, 47],
    [154, 430, 54], [353, 432, 61], [180, 452, 36], [332, 460, 42]
  ];
  for (const [x, y, l] of wakes) {
    ctx.strokeStyle = "rgba(174,229,232,.22)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + l * 0.3, y - 2, x + l * 0.65, y + 2, x + l, y);
    ctx.stroke();
  }
  ctx.restore();

  // Vignette and subtle photographic grain
  g = ctx.createRadialGradient(256, 260, 150, 256, 260, 365);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(0.72, "rgba(0,18,20,.025)");
  g.addColorStop(1, "rgba(0,12,15,.28)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  ctx.save();
  ctx.globalAlpha = 0.055;
  for (let i = 0; i < 5000; i++) {
    const v = rnd() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect((rnd() * 512) | 0, (rnd() * 512) | 0, 0.55, 0.55);
  }
  ctx.restore();
}