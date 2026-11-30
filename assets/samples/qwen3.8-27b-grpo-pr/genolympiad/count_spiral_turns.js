async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;
  const cx = 257, cy = 260;

  // Soft neutral tabletop
  const bg = ctx.createRadialGradient(245, 235, 30, 260, 270, 390);
  bg.addColorStop(0, "#f4f2ed");
  bg.addColorStop(0.58, "#e9e6df");
  bg.addColorStop(1, "#d7d3ca");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Fine paper/board grain
  let seed = 91273;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  ctx.save();
  ctx.globalAlpha = 0.09;
  for (let i = 0; i < 17000; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const v = 105 + Math.floor(rand() * 55);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, rand() * 1.3 + 0.2, rand() * 1.3 + 0.2);
  }
  ctx.restore();

  // Subtle display panel
  ctx.save();
  ctx.shadowColor = "rgba(50,45,38,.18)";
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 9;
  ctx.fillStyle = "rgba(255,255,255,.34)";
  ctx.beginPath();
  ctx.roundRect(26, 22, 460, 466, 34);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.strokeStyle = "#aaa69d";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(26.5, 22.5, 459, 465, 34);
  ctx.stroke();
  ctx.restore();

  const turns = 3;
  const objectsPerTurn = 7;
  const total = turns * objectsPerTurn;

  function point(i) {
    const t = i / (total - 1);
    const theta = -1.28 + turns * Math.PI * 2 * t;
    const r = 13 + 190 * t;
    return {
      x: cx + Math.cos(theta) * r,
      y: cy + Math.sin(theta) * r * 0.965,
      theta
    };
  }

  // Spiral guide shadow
  ctx.save();
  ctx.beginPath();
  for (let j = 0; j <= 1500; j++) {
    const t = j / 1500;
    const theta = -1.28 + turns * Math.PI * 2 * t;
    const r = 13 + 190 * t;
    const x = cx + Math.cos(theta) * r;
    const y = cy + Math.sin(theta) * r * 0.965;
    if (j === 0) ctx.moveTo(x + 1.7, y + 2.4);
    else ctx.lineTo(x + 1.7, y + 2.4);
  }
  ctx.strokeStyle = "rgba(45,41,37,.16)";
  ctx.lineWidth = 4.2;
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(40,35,28,.18)";
  ctx.shadowBlur = 4;
  ctx.stroke();
  ctx.restore();

  // Spiral guide line
  ctx.save();
  ctx.beginPath();
  for (let j = 0; j <= 1500; j++) {
    const t = j / 1500;
    const theta = -1.28 + turns * Math.PI * 2 * t;
    const r = 13 + 190 * t;
    const x = cx + Math.cos(theta) * r;
    const y = cy + Math.sin(theta) * r * 0.965;
    if (j === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  const lineGrad = ctx.createLinearGradient(65, 50, 460, 450);
  lineGrad.addColorStop(0, "#aeb8ba");
  lineGrad.addColorStop(0.5, "#717f83");
  lineGrad.addColorStop(1, "#b3b9b6");
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 2.15;
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.restore();

  // Small center pivot
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.27)";
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 2;
  ctx.fillStyle = "#566469";
  ctx.beginPath();
  ctx.arc(cx, cy, 4.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#d8e0df";
  ctx.beginPath();
  ctx.arc(cx - 1.3, cy - 1.5, 1.65, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  function drawObject(i) {
    const p = point(i);
    const rotation = p.theta + 0.3;
    const w = 25.5 + (i % 3) * 0.45;
    const h = 16.8 + ((i + 2) % 4) * 0.35;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(rotation);

    // Object shadow
    ctx.save();
    ctx.translate(2.2, 4.5);
    ctx.filter = "blur(2.5px)";
    ctx.fillStyle = "rgba(32,27,23,.31)";
    ctx.beginPath();
    ctx.roundRect(-w / 2 - 0.5, -h / 2 + 1.7, w + 1, h, 3.1);
    ctx.fill();
    ctx.restore();

    // Notice backing card
    ctx.shadowColor = "rgba(38,31,25,.29)";
    ctx.shadowBlur = 2.4;
    ctx.shadowOffsetY = 1.3;
    const paper = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    paper.addColorStop(0, "#fffdf8");
    paper.addColorStop(0.62, "#f6f3ec");
    paper.addColorStop(1, "#d8d4cb");
    ctx.fillStyle = paper;
    ctx.beginPath();
    ctx.roundRect(-w / 2, -h / 2, w, h, 2.7);
    ctx.fill();
    ctx.shadowColor = "transparent";

    // Card edge
    ctx.strokeStyle = "rgba(112,108,99,.53)";
    ctx.lineWidth = 0.72;
    ctx.beginPath();
    ctx.roundRect(-w / 2 + 0.35, -h / 2 + 0.35, w - 0.7, h - 0.7, 2.3);
    ctx.stroke();

    // A faint horizontal paper impression, not readable text
    ctx.strokeStyle = "rgba(104,102,97,.18)";
    ctx.lineWidth = 0.65;
    ctx.beginPath();
    ctx.moveTo(-w / 2 + 4.1, 3.3);
    ctx.lineTo(w / 2 - 4.2, 3.3);
    ctx.stroke();

    // Blue pin shadow
    ctx.save();
    ctx.translate(-5.3, -2.3);
    ctx.shadowColor = "rgba(0,0,0,.38)";
    ctx.shadowBlur = 2;
    ctx.shadowOffsetY = 1.4;
    ctx.fillStyle = "#183f62";
    ctx.beginPath();
    ctx.ellipse(0, 0, 4.05, 3.15, -0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Pin base
    const blue = ctx.createRadialGradient(-1.7, -2.2, 0.5, 0, 0, 5.3);
    blue.addColorStop(0, "#bce9ff");
    blue.addColorStop(0.23, "#55b6ed");
    blue.addColorStop(0.63, "#1475ba");
    blue.addColorStop(1, "#073e79");
    ctx.fillStyle = blue;
    ctx.beginPath();
    ctx.ellipse(-5.3, -2.4, 4.1, 3.18, -0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(4,47,91,.85)";
    ctx.lineWidth = 0.55;
    ctx.stroke();

    // Pin glint
    ctx.fillStyle = "rgba(255,255,255,.72)";
    ctx.beginPath();
    ctx.ellipse(-6.65, -3.65, 1.12, 0.62, -0.22, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Objects are laid out as 3 full turns × 7 evenly spaced objects.
  for (let i = 0; i < total; i++) drawObject(i);

  // Very subtle vignette
  const vignette = ctx.createRadialGradient(256, 255, 190, 256, 256, 380);
  vignette.addColorStop(0.72, "rgba(255,255,255,0)");
  vignette.addColorStop(1, "rgba(67,58,47,.13)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}