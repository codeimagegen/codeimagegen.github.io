async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#111";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;

  const bg = ctx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, "#55545a");
  bg.addColorStop(0.35, "#303137");
  bg.addColorStop(0.7, "#202126");
  bg.addColorStop(1, "#111216");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(256, 260);
  ctx.rotate(-0.035);

  const panelX = -238, panelY = -165, panelW = 476, panelH = 375;

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.75)";
  ctx.shadowBlur = 25;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = "#090a0c";
  ctx.fillRect(panelX, panelY, panelW, panelH);
  ctx.restore();

  const outer = ctx.createLinearGradient(panelX, panelY, panelX + panelW, panelY + panelH);
  outer.addColorStop(0, "#a6a4a3");
  outer.addColorStop(.08, "#55565a");
  outer.addColorStop(.16, "#1a1b1e");
  outer.addColorStop(.84, "#25262a");
  outer.addColorStop(1, "#08090b");
  ctx.fillStyle = outer;
  ctx.fillRect(panelX, panelY, panelW, panelH);

  ctx.fillStyle = "#17181b";
  ctx.fillRect(panelX + 10, panelY + 10, panelW - 20, panelH - 20);

  const inner = ctx.createLinearGradient(panelX + 15, panelY + 15, panelX + panelW - 15, panelY + panelH - 15);
  inner.addColorStop(0, "#515257");
  inner.addColorStop(.2, "#303137");
  inner.addColorStop(.55, "#202126");
  inner.addColorStop(1, "#0e0f12");
  ctx.fillStyle = inner;
  ctx.fillRect(panelX + 15, panelY + 15, panelW - 30, panelH - 30);

  ctx.strokeStyle = "rgba(255,255,255,.13)";
  ctx.lineWidth = 1;
  ctx.strokeRect(panelX + 17, panelY + 17, panelW - 34, panelH - 34);

  // top plate
  const topPlate = ctx.createLinearGradient(0, panelY + 15, 0, panelY + 75);
  topPlate.addColorStop(0, "#696a6e");
  topPlate.addColorStop(.35, "#3c3d42");
  topPlate.addColorStop(1, "#17181c");
  ctx.fillStyle = topPlate;
  ctx.fillRect(panelX + 27, panelY + 21, panelW - 54, 49);

  ctx.save();
  ctx.font = "bold 10px Arial, sans-serif";
  ctx.fillStyle = "rgba(235,235,235,.7)";
  ctx.letterSpacing = "1px";
  ctx.fillText("UNITED STATES", panelX + 239, panelY + 49);
  ctx.font = "7px Arial, sans-serif";
  ctx.fillStyle = "rgba(205,205,205,.35)";
  ctx.fillText("FLOOR SELECTION PANEL", panelX + 160, panelY + 61);
  ctx.restore();

  // decorative lower divider
  const divider = ctx.createLinearGradient(0, 0, 0, 10);
  divider.addColorStop(0, "#737478");
  divider.addColorStop(.2, "#28292d");
  divider.addColorStop(1, "#0b0c0e");
  ctx.fillStyle = divider;
  ctx.fillRect(panelX + 24, panelY + 74, panelW - 48, 8);
  ctx.fillStyle = "rgba(255,255,255,.1)";
  ctx.fillRect(panelX + 29, panelY + 74, panelW - 58, 1);

  const rows = [
    { count: 4, x: 48, y: 86 },
    { count: 5, x: 43, y: 132 },
    { count: 5, x: 38, y: 178 },
    { count: 6, x: 33, y: 224 },
    { count: 6, x: 28, y: 270 },
    { count: 6, x: 23, y: 316 },
    { count: 6, x: 18, y: 362 },
    { count: 6, x: 13, y: 408 }
  ];

  const labels = ["G", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15"];

  function roundedRect(x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  }

  function drawButton(x, y, w, h, r, n) {
    ctx.save();

    ctx.shadowColor = "rgba(0,0,0,.85)";
    ctx.shadowBlur = 5;
    ctx.shadowOffsetY = 3;
    roundedRect(x, y, w, h, r, "#08090b");
    ctx.restore();

    const face = ctx.createLinearGradient(x, y, x + w, y + h);
    face.addColorStop(0, "#4b4d51");
    face.addColorStop(.18, "#25272b");
    face.addColorStop(.6, "#111216");
    face.addColorStop(1, "#050608");
    roundedRect(x + 1, y + 1, w - 2, h - 2, r - 1, face, "rgba(255,255,255,.16)");

    ctx.strokeStyle = "rgba(255,255,255,.17)";
    ctx.lineWidth = .65;
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h / 2, (w - 5) / 2, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "rgba(255,255,255,.06)";
    ctx.beginPath();
    ctx.ellipse(x + w / 2 - 3, y + h * .28, w * .3, h * .12, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#d8d5ca";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `bold ${Math.max(10, Math.min(15, h * .48))} Arial, sans-serif`;
    ctx.fillText(n, x + w / 2, y + h / 2 + .7);
    ctx.font = "5px Arial, sans-serif";
    ctx.fillStyle = "rgba(220,220,215,.45)";
    ctx.fillText(n.charAt(0), x + w / 2, y + h / 2 + 5);

    ctx.restore();
  }

  for (const row of rows) {
    const startX = panelX + row.x;
    const gap = 3;
    const cellW = (panelW - 25 - (row.count - 1) * gap) / row.count;
    const cellH = 26;
    for (let i = 0; i < row.count; i++) {
      drawButton(
        startX + i * (cellW + gap),
        panelY + row.y,
        cellW,
        cellH,
        5,
        labels[(i + (rows.indexOf(row) * 15)) % labels.length]
      );
    }
  }

  // status indicator
  ctx.fillStyle = "#0a0b0d";
  ctx.fillRect(panelX + 47, panelY + 98, 72, 32);
  ctx.fillStyle = "#b73730";
  ctx.shadowColor = "#ed5549";
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.arc(panelX + 83, panelY + 114, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.fillStyle = "rgba(230,230,230,.45)";
  ctx.font = "6px Arial";
  ctx.fillText("FLOOR SELECT", panelX + 55, panelY + 108);

  // panel edge highlights
  ctx.fillStyle = "rgba(255,255,255,.23)";
  ctx.fillRect(panelX + 3, panelY + 3, 2, panelH - 6);
  ctx.fillStyle = "rgba(0,0,0,.65)";
  ctx.fillRect(panelX + panelW - 3, panelY + 3, 2, panelH - 6);

  ctx.restore();

  // photographic vignette
  const vignette = ctx.createRadialGradient(256, 245, 150, 256, 250, 370);
  vignette.addColorStop(0, "rgba(255,255,255,0)");
  vignette.addColorStop(.7, "rgba(0,0,0,.13)");
  vignette.addColorStop(1, "rgba(0,0,0,.72)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  // subtle film grain
  const img = ctx.getImageData(0, 0, 1024, 1024);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - .5) * 5;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}