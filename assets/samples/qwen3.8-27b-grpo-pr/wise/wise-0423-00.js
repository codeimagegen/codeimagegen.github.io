async function render(stage) {
  const W = 512, H = 512;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const canvas = document.createElement("canvas");
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 873421;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const range = (a, b) => a + (b - a) * rand();

  function ellipse(x, y, rx, ry, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function blurBlob(x, y, r, color, alpha) {
    ctx.save();
    ctx.filter = `blur(${r * 0.45}px)`;
    ellipse(x, y, r, r * range(0.55, 1), color, alpha);
    ctx.restore();
  }

  // Sky and distant sunlit garden
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#9bc8d4");
  sky.addColorStop(0.32, "#c8dbbd");
  sky.addColorStop(0.62, "#719653");
  sky.addColorStop(1, "#315b32");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft sunlight
  const sun = ctx.createRadialGradient(395, 55, 5, 395, 55, 250);
  sun.addColorStop(0, "rgba(255,248,190,.72)");
  sun.addColorStop(0.4, "rgba(255,238,165,.22)");
  sun.addColorStop(1, "rgba(255,240,180,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, W, H);

  // Distant hedge
  for (let i = 0; i < 110; i++) {
    const x = range(-10, 522), y = range(105, 245);
    const r = range(12, 34);
    blurBlob(x, y, r, rand() > 0.45 ? "#4e7d42" : "#668c4b", range(0.25, 0.6));
  }

  // Garden path
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(235, 512);
  ctx.bezierCurveTo(255, 420, 290, 355, 335, 278);
  ctx.bezierCurveTo(355, 248, 370, 225, 390, 205);
  ctx.lineTo(425, 205);
  ctx.bezierCurveTo(395, 260, 375, 320, 365, 385);
  ctx.bezierCurveTo(355, 435, 365, 475, 385, 512);
  ctx.closePath();
  const path = ctx.createLinearGradient(250, 512, 400, 210);
  path.addColorStop(0, "#b59a68");
  path.addColorStop(0.5, "#c9ae78");
  path.addColorStop(1, "#d8c58d");
  ctx.fillStyle = path;
  ctx.fill();
  ctx.restore();

  // Path texture
  for (let i = 0; i < 180; i++) {
    const y = range(250, 512);
    const t = (y - 250) / 262;
    const cx = 370 - t * 55 + range(-35, 35) * t;
    ellipse(cx, y, range(1, 4), range(0.5, 2), rand() > 0.5 ? "#8e774f" : "#e0c993", range(0.15, 0.45));
  }

  // Ground foliage
  for (let i = 0; i < 420; i++) {
    const x = range(-10, 522), y = range(235, 515);
    const depth = (y - 220) / 300;
    const size = range(2, 7) * (0.5 + depth);
    const colors = ["#294f2c", "#3b6832", "#4d7a37", "#668b3e", "#78984a", "#234a2c"];
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(range(-1.2, 1.2));
    ctx.fillStyle = colors[(rand() * colors.length) | 0];
    ctx.globalAlpha = range(0.45, 0.9);
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.45, size, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Stems
  for (let i = 0; i < 95; i++) {
    const x = range(10, 505), y = range(290, 510);
    const h = range(20, 90) * ((y - 250) / 260);
    ctx.strokeStyle = rand() > 0.5 ? "#356b32" : "#4c8038";
    ctx.lineWidth = range(0.7, 2);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + range(-12, 12), y - h * 0.5, x + range(-8, 8), y - h);
    ctx.stroke();
  }

  function flower(x, y, scale, petal, center) {
    const petals = 5 + ((rand() * 4) | 0);
    ctx.save();
    ctx.translate(x, y);
    for (let i = 0; i < petals; i++) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * i) / petals + range(-0.12, 0.12));
      const g = ctx.createRadialGradient(0, -scale * 0.55, 1, 0, -scale * 0.55, scale);
      g.addColorStop(0, "#fff8dd");
      g.addColorStop(0.25, petal);
      g.addColorStop(1, petal);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(0, -scale * 0.62, scale * 0.42, scale * 0.75, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ellipse(0, 0, scale * 0.32, scale * 0.32, center);
    ellipse(-scale * 0.08, -scale * 0.1, scale * 0.1, scale * 0.1, "#ffe978", 0.8);
    ctx.restore();
  }

  // Midground flowers
  const palettes = [
    ["#f4d7e8", "#e8a4c5", "#e8a62e"],
    ["#fff4d1", "#f5c84c", "#a86622"],
    ["#d9e8ff", "#8eb8e8", "#e7c83e"],
    ["#f8f0f5", "#f2b8c8", "#d88828"],
    ["#ffffff", "#eaf2ee", "#e3b52d"]
  ];
  for (let i = 0; i < 75; i++) {
    const y = range(265, 455);
    const x = rand() < 0.48 ? range(5, 225) : range(385, 510);
    const s = range(2.5, 7) * ((y - 230) / 220);
    const p = palettes[(rand() * palettes.length) | 0];
    flower(x, y, s, p[1], p[2]);
  }

  // Foreground large flowers
  for (let i = 0; i < 28; i++) {
    const side = rand() < 0.55 ? 1 : -1;
    const x = side > 0 ? range(280, 510) : range(0, 220);
    const y = range(390, 520);
    const s = range(7, 15);
    const p = palettes[(rand() * palettes.length) | 0];
    flower(x, y, s, p[1], p[2]);
  }

  // Foreground grass blades
  for (let i = 0; i < 160; i++) {
    const x = range(0, 512), y = range(440, 515);
    ctx.strokeStyle = rand() > 0.5 ? "#28572b" : "#477638";
    ctx.lineWidth = range(0.7, 1.8);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + range(-12, 12), y - range(15, 45), x + range(-20, 20), y - range(25, 70));
    ctx.stroke();
  }

  function butterfly(x, y, s, angle, colors) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    // shadow
    ctx.save();
    ctx.filter = "blur(3px)";
    ellipse(2, 4, s * 1.15, s * 0.35, "#23351f", 0.25);
    ctx.restore();

    // wings
    ctx.fillStyle = colors[0];
    ctx.strokeStyle = "rgba(55,42,38,.7)";
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(-1, 0);
    ctx.bezierCurveTo(-s * 1.25, -s * 1.25, -s * 1.55, -s * 0.2, -s * 0.35, s * 0.18);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-1, 1);
    ctx.bezierCurveTo(-s * 1.25, s * 0.05, -s * 1.05, s * 1.05, -s * 0.15, s * 0.42);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = colors[1];
    ctx.beginPath();
    ctx.moveTo(1, 0);
    ctx.bezierCurveTo(s * 1.25, -s * 1.25, s * 1.55, -s * 0.2, s * 0.35, s * 0.18);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(1, 1);
    ctx.bezierCurveTo(s * 1.25, s * 0.05, s * 1.05, s * 1.05, s * 0.15, s * 0.42);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // wing spots
    ellipse(-s * 0.65, -s * 0.42, s * 0.18, s * 0.22, colors[2], 0.9);
    ellipse(s * 0.65, -s * 0.42, s * 0.18, s * 0.22, colors[2], 0.9);
    ellipse(-s * 0.55, s * 0.38, s * 0.1, s * 0.12, "#fff5c8", 0.8);
    ellipse(s * 0.55, s * 0.38, s * 0.1, s * 0.12, "#fff5c8", 0.8);

    // body and antennae
    ctx.strokeStyle = "#30251e";
    ctx.lineWidth = Math.max(0.7, s * 0.12);
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.25);
    ctx.lineTo(0, s * 0.55);
    ctx.stroke();
    ctx.lineWidth = 0.55;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.2);
    ctx.quadraticCurveTo(-s * 0.25, -s * 0.7, -s * 0.42, -s * 0.72);
    ctx.moveTo(0, -s * 0.2);
    ctx.quadraticCurveTo(s * 0.25, -s * 0.7, s * 0.42, -s * 0.72);
    ctx.stroke();
    ctx.restore();
  }

  // Butterflies fluttering at varied depths
  butterfly(105, 178, 11, -0.25, ["#f6c840", "#e88b2e", "#fff7c4"]);
  butterfly(205, 268, 8, 0.55, ["#7eb8e8", "#5b83c9", "#f5fbff"]);
  butterfly(332, 155, 13, -0.45, ["#e8799a", "#c94d78", "#ffe0a0"]);
  butterfly(425, 278, 7, 0.2, ["#f5eee0", "#e8a84e", "#fff8d0"]);
  butterfly(278, 342, 10, -0.7, ["#e99a35", "#d96b28", "#fff1a0"]);
  butterfly(465, 125, 6, 0.35, ["#c783d8", "#8e54a8", "#f9d8ff"]);
  butterfly(62, 330, 5, -0.5, ["#f7f3df", "#e8c84a", "#fff"]);

  // Warm vignette
  const vignette = ctx.createRadialGradient(256, 245, 180, 256, 256, 390);
  vignette.addColorStop(0, "rgba(255,245,190,0)");
  vignette.addColorStop(1, "rgba(20,45,22,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}