async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#090807";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let seed = 918273;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  function roundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function bowlPath(x, y, w, h) {
    ctx.beginPath();
    ctx.moveTo(x, y + h * 0.63);
    ctx.bezierCurveTo(x + 1, y + h * 0.47, x + 2, y + h * 0.34, x + 7, y + h * 0.27);
    ctx.bezierCurveTo(x + 11, y + h * 0.19, x + 17, y + h * 0.17, x + 22, y + h * 0.19);
    ctx.bezierCurveTo(x + 27, y + h * 0.14, x + 39, y + h * 0.14, x + 44, y + h * 0.19);
    ctx.bezierCurveTo(x + 49, y + h * 0.17, x + 55, y + h * 0.2, x + 59, y + h * 0.28);
    ctx.bezierCurveTo(x + 64, y + h * 0.36, x + 66, y + h * 0.49, x + 67, y + h * 0.63);
    ctx.closePath();
  }

  function handlePath(x, y) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - 5, y + 18, x - 6, y + 38, x - 7, y + 56);
    ctx.bezierCurveTo(x - 8, y + 78, x - 10, y + 92, x - 8, y + 110);
    ctx.bezierCurveTo(x - 7, y + 120, x - 4, y + 126, x - 10, y + 133);
    ctx.bezierCurveTo(x - 17, y + 142, x - 22, y + 160, x - 22, y + 177);
    ctx.bezierCurveTo(x - 22, y + 193, x - 17, y + 202, x - 10, y + 207);
    ctx.bezierCurveTo(x - 3, y + 212, x + 3, y + 212, x + 10, y + 207);
    ctx.bezierCurveTo(x + 17, y + 202, x + 22, y + 193, x + 22, y + 177);
    ctx.bezierCurveTo(x + 22, y + 160, x + 17, y + 142, x + 10, y + 133);
    ctx.bezierCurveTo(x + 4, y + 126, x + 7, y + 120, x + 8, y + 110);
    ctx.bezierCurveTo(x + 10, y + 92, x + 8, y + 78, x + 7, y + 56);
    ctx.bezierCurveTo(x + 6, y + 38, x + 5, y + 18, x, y);
    ctx.closePath();
  }

  function drawFloralFlourish(cx, cy, scale = 1, flip = 1) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(flip * scale, scale);

    ctx.beginPath();
    ctx.moveTo(-11, 0);
    ctx.bezierCurveTo(-22, -10, -21, -24, -8, -28);
    ctx.bezierCurveTo(3, -32, 11, -21, 7, -10);
    ctx.bezierCurveTo(5, -4, 2, -2, 0, -1);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.bezierCurveTo(5, -17, 18, -21, 23, -12);
    ctx.bezierCurveTo(27, -5, 20, 5, 10, 7);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-7, 8);
    ctx.bezierCurveTo(-18, 10, -25, 18, -20, 25);
    ctx.bezierCurveTo(-15, 30, -6, 24, -3, 16);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(8, 3);
    ctx.bezierCurveTo(12, 12, 25, 14, 28, 6);
    ctx.bezierCurveTo(31, -1, 20, -5, 13, -1);
    ctx.stroke();

    for (const p of [
      [-14, -18, 3.2], [-2, -24, 3.7], [10, -19, 3.1],
      [18, -10, 3.7], [-15, 18, 3.1], [18, 5, 3.1]
    ]) {
      ctx.beginPath();
      ctx.arc(p[0], p[1], p[2], 0, Math.PI * 2);
      ctx.fillStyle = "#c8c4b8";
      ctx.fill();
      ctx.strokeStyle = "#77756f";
      ctx.lineWidth = 0.45;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawBowl(x, y, w, h) {
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.72)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 8;
    bowlPath(x, y, w, h);
    const metal = ctx.createLinearGradient(x, y, x + w, y + h);
    metal.addColorStop(0, "#55585a");
    metal.addColorStop(0.18, "#e3e3db");
    metal.addColorStop(0.34, "#8e9294");
    metal.addColorStop(0.52, "#f2eee2");
    metal.addColorStop(0.7, "#96999b");
    metal.addColorStop(0.86, "#d9d7ce");
    metal.addColorStop(1, "#4d5154");
    ctx.fillStyle = metal;
    ctx.fill();
    ctx.shadowColor = "transparent";

    ctx.save();
    bowlPath(x, y, w, h);
    ctx.clip();

    const inner = ctx.createRadialGradient(
      x + w * 0.48, y + h * 0.28, 2,
      x + w * 0.47, y + h * 0.4, w * 0.75
    );
    inner.addColorStop(0, "#464b4e");
    inner.addColorStop(0.23, "#171b1e");
    inner.addColorStop(0.56, "#555b5d");
    inner.addColorStop(0.78, "#bfc2bf");
    inner.addColorStop(1, "#303437");
    ctx.fillStyle = inner;
    ctx.fillRect(x, y, w, h);

    ctx.globalAlpha = 0.55;
    ctx.strokeStyle = "#eeeeea";
    ctx.lineWidth = 1.2;
    for (let i = -30; i < w + 40; i += 6) {
      ctx.beginPath();
      ctx.moveTo(x + i, y);
      ctx.lineTo(x + i - 14, y + h);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.ellipse(x + w * 0.35, y + h * 0.27, w * 0.14, h * 0.08, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = "#25282a";
    ctx.lineWidth = 1.5;
    bowlPath(x, y, w, h);
    ctx.stroke();

    ctx.strokeStyle = "rgba(255,255,250,.68)";
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.moveTo(x + 8, y + h * 0.31);
    ctx.bezierCurveTo(x + 17, y + h * 0.17, x + 35, y + h * 0.18, x + 42, y + h * 0.27);
    ctx.bezierCurveTo(x + 51, y + h * 0.37, x + 53, y + h * 0.51, x + 51, y + h * 0.62);
    ctx.stroke();
    ctx.restore();
  }

  function drawHandle(x, y, w, h, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);

    ctx.shadowColor = "rgba(0,0,0,.75)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 8;

    handlePath(0, 0, w, h);
    const metal = ctx.createLinearGradient(0, 0, w, 0);
    metal.addColorStop(0, "#4a4e51");
    metal.addColorStop(0.18, "#d8d9d4");
    metal.addColorStop(0.38, "#8e9294");
    metal.addColorStop(0.55, "#f3efe4");
    metal.addColorStop(0.72, "#939799");
    metal.addColorStop(0.9, "#dedbd0");
    metal.addColorStop(1, "#505457");
    ctx.fillStyle = metal;
    ctx.fill();
    ctx.shadowColor = "transparent";

    ctx.strokeStyle = "#262a2d";
    ctx.lineWidth = 1.4;
    handlePath(0, 0, w, h);
    ctx.stroke();

    ctx.save();
    handlePath(0, 0, w, h);
    ctx.clip();

    const shine = ctx.createLinearGradient(0, 0, w, 0);
    shine.addColorStop(0, "rgba(255,255,255,0)");
    shine.addColorStop(0.34, "rgba(255,255,255,.27)");
    shine.addColorStop(0.48, "rgba(255,255,255,0)");
    shine.addColorStop(0.7, "rgba(255,255,255,.22)");
    shine.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = shine;
    ctx.fillRect(0, 0, w, h);

    ctx.globalAlpha = 0.25;
    for (let i = 0; i < 100; i++) {
      ctx.fillStyle = rand() > 0.5 ? "#fff" : "#24282a";
      ctx.fillRect(2 + rand() * (w - 4), rand() * h, 0.35 + rand() * 0.6, 0.35 + rand() * 0.6);
    }
    ctx.restore();

    ctx.beginPath();
    ctx.moveTo(13, h * 0.45);
    ctx.bezierCurveTo(w * 0.38, h * 0.37, w * 0.57, h * 0.44, w * 0.68, h * 0.34);
    ctx.strokeStyle = "rgba(255,255,247,.58)";
    ctx.lineWidth = 1;
    ctx.stroke();

    drawFloralFlourish(w * 0.38, h * 0.57, 0.76, 1);
    drawFloralFlourish(w * 0.66, h * 0.72, 0.62, -1);

    ctx.font = "bold 5px Georgia";
    ctx.fillStyle = "rgba(52,55,56,.82)";
    ctx.textAlign = "center";
    ctx.fillText("1847", w * 0.48, h * 0.57 + 2);
    ctx.font = "italic 4px Georgia";
    ctx.fillText("ROGERS", w * 0.48, h * 0.63);

    ctx.restore();
  }

  function drawSpoon(x, y, angle, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.85)";
    ctx.shadowBlur = 15;
    ctx.shadowOffsetY = 11;
    ctx.beginPath();
    ctx.ellipse(0, 49, 47, 12, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#000";
    ctx.fill();
    ctx.restore();

    drawBowl(-20, 35, 86, 50);
    drawHandle(0, 52, 37, 142, 0);

    ctx.restore();
  }

  // Velvet background
  const bg = ctx.createRadialGradient(256, 235, 20, 256, 260, 390);
  bg.addColorStop(0, "#28201d");
  bg.addColorStop(0.48, "#171314");
  bg.addColorStop(1, "#050505");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  ctx.save();
  ctx.globalAlpha = 0.13;
  for (let i = 0; i < 7000; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = rand() * 0.75;
    ctx.fillStyle = rand() > 0.5 ? "#b08b78" : "#000";
    ctx.fillRect(x, y, r, r);
  }
  ctx.restore();

  // subtle velvet folds
  for (let i = 0; i < 18; i++) {
    const x = i * 31 - 15;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x - 18, 110, x + 15, 195, x - 8, 286);
    ctx.bezierCurveTo(x - 25, 380, x + 20, 444, x + 3, 512);
    ctx.strokeStyle = "rgba(0,0,0,.16)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Six vintage spoons, deliberately aligned yet slightly varied
  drawSpoon(84, 48, -0.105, 0.91);
  drawSpoon(168, 52, -0.055, 0.94);
  drawSpoon(256, 48, -0.005, 0.96);
  drawSpoon(344, 52, 0.055, 0.94);
  drawSpoon(428, 48, 0.105, 0.91);
  drawSpoon(256, 368, -0.005, 0.98);

  // Soft overall highlight and vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 256, 360);
  vignette.addColorStop(0, "rgba(255,255,255,0)");
  vignette.addColorStop(0.72, "rgba(0,0,0,.08)");
  vignette.addColorStop(1, "rgba(0,0,0,.72)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}