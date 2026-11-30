async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#8d6a49";

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const canvas = document.createElement("canvas");
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 918273;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const W = 512, H = 512;

  const base = ctx.createRadialGradient(250, 220, 30, 256, 256, 370);
  base.addColorStop(0, "#bd936a");
  base.addColorStop(0.5, "#a97c55");
  base.addColorStop(1, "#795536");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.globalAlpha = 0.18;
  for (let i = 0; i < 2200; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const r = 0.25 + rand() * 1.7;
    const warm = rand() > 0.45;
    ctx.fillStyle = warm
      ? `rgba(238,194,145,${0.12 + rand() * 0.22})`
      : `rgba( seventy, forty, twenty, 0.18)`.replace("seventy", "70").replace("forty", "40").replace("twenty", "20");
    ctx.beginPath();
    ctx.ellipse(x, y, r * (1.5 + rand()), r * 0.65, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = 0.09;
  ctx.strokeStyle = "#f2c795";
  ctx.lineWidth = 0.45;
  for (let i = 0; i < 260; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const len = 3 + rand() * 18;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(
      x + len * 0.35, y + (rand() - 0.5) * 3,
      x + len * 0.7, y + (rand() - 0.5) * 3,
      x + len, y + (rand() - 0.5) * 4
    );
    ctx.stroke();
  }
  ctx.restore();

  const edge = ctx.createRadialGradient(256, 256, 170, 256, 256, 360);
  edge.addColorStop(0, "rgba(0,0,0,0)");
  edge.addColorStop(0.72, "rgba(35,18,8,0.04)");
  edge.addColorStop(1, "rgba(24,12,5,0.3)");
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, W, H);

  const cx = 256, cy = 256;
  const turns = 3;
  const maxTheta = turns * Math.PI * 2;
  const radiusAt = theta => 23 + (166 / maxTheta) * theta;

  ctx.save();
  ctx.shadowColor = "rgba(35,18,8,0.38)";
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 1.5;
  ctx.strokeStyle = "rgba(62,39,24,0.65)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  for (let i = 0; i <= 420; i++) {
    const t = maxTheta * i / 420;
    const r = radiusAt(t);
    const x = cx + Math.cos(t) * r;
    const y = cy + Math.sin(t) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  ctx.shadowColor = "rgba(235,202,163,0.34)";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = -0.7;
  ctx.strokeStyle = "rgba(225,181,135,0.62)";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  for (let i = 0; i <= 420; i++) {
    const t = maxTheta * i / 420;
    const r = radiusAt(t);
    const x = cx + Math.cos(t) * r;
    const y = cy + Math.sin(t) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();

  for (let k = 0; k < 21; k++) {
    const theta = (k / 7) * Math.PI * 2;
    const r = radiusAt(theta);
    const x = cx + Math.cos(theta) * r;
    const y = cy + Math.sin(theta) * r;

    ctx.save();
    ctx.translate(x, y);

    ctx.fillStyle = "rgba(31,18,10,0.38)";
    ctx.shadowColor = "rgba(25,14,7,0.55)";
    ctx.shadowBlur = 7;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 3;
    ctx.beginPath();
    ctx.ellipse(1.5, 3.2, 13.1, 10.8, 0.15, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowColor = "transparent";
    const rim = ctx.createRadialGradient(-3.8, -4.5, 1, 0, 0, 14);
    rim.addColorStop(0, "#65b6ef");
    rim.addColorStop(0.28, "#197dcc");
    rim.addColorStop(0.72, "#075a9e");
    rim.addColorStop(0.94, "#034477");
    rim.addColorStop(1, "#022f57");
    ctx.fillStyle = rim;
    ctx.beginPath();
    ctx.arc(0, 0, 12.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(0,25,50,0.58)";
    ctx.lineWidth = 0.8;
    ctx.stroke();

    const sheen = ctx.createRadialGradient(-4.8, -5.4, 0, -3.8, -4.1, 7);
    sheen.addColorStop(0, "rgba(255,255,255,0.88)");
    sheen.addColorStop(0.22, "rgba(191,231,255,0.48)");
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sheen;
    ctx.beginPath();
    ctx.ellipse(-3.6, -4.2, 5.3, 3.1, -0.45, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(0,31,62,0.34)";
    ctx.beginPath();
    ctx.ellipse(1.8, 2.1, 3.2, 2.1, 0.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(226,245,255,0.45)";
    ctx.beginPath();
    ctx.arc(-2.3, -2.9, 1.15, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  ctx.save();
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = "#3c2415";
  ctx.fillRect(0, 0, W, 2);
  ctx.fillRect(0, H - 2, W, 2);
  ctx.fillRect(0, 0, 2, H);
  ctx.fillRect(W - 2, 0, 2, H);
  ctx.restore();
}