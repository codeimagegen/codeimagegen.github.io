async function render(stage) {
  const W = 512, H = 512, dpr = Math.max(1, devicePixelRatio || 1);
  const canvas = document.createElement("canvas");
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 87421;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#79b8d0");
  sky.addColorStop(0.45, "#b8d8d5");
  sky.addColorStop(0.78, "#e8d9ae");
  sky.addColorStop(1, "#d9bd78");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft clouds
  ctx.save();
  ctx.globalAlpha = 0.22;
  for (let i = 0; i < 18; i++) {
    const x = rand() * 560 - 20, y = 35 + rand() * 145;
    const rx = 35 + rand() * 70, ry = 8 + rand() * 18;
    const g = ctx.createRadialGradient(x, y, 0, x, y, rx);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Distant hills
  ctx.beginPath();
  ctx.moveTo(0, 278);
  ctx.quadraticCurveTo(65, 225, 135, 263);
  ctx.quadraticCurveTo(210, 195, 285, 258);
  ctx.quadraticCurveTo(370, 205, 512, 255);
  ctx.lineTo(512, 350);
  ctx.lineTo(0, 350);
  ctx.closePath();
  const hills = ctx.createLinearGradient(0, 210, 0, 350);
  hills.addColorStop(0, "#718d68");
  hills.addColorStop(1, "#a8a66a");
  ctx.fillStyle = hills;
  ctx.fill();

  // Hill texture
  ctx.save();
  ctx.globalAlpha = 0.25;
  ctx.strokeStyle = "#536e4d";
  ctx.lineWidth = 1;
  for (let i = 0; i < 90; i++) {
    const x = rand() * W, y = 245 + rand() * 75;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 8, y - 8 - rand() * 12, x + 18 + rand() * 20, y - 3);
    ctx.stroke();
  }
  ctx.restore();

  // Olive grove in distance
  for (let i = 0; i < 42; i++) {
    const x = rand() * W;
    const y = 278 + rand() * 48;
    const r = 3 + rand() * 7;
    ctx.fillStyle = `rgba(${70 + rand()*30},${91 + rand()*35},${57 + rand()*25},0.7)`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Ground
  const ground = ctx.createLinearGradient(0, 305, 0, 512);
  ground.addColorStop(0, "#b8a35d");
  ground.addColorStop(0.45, "#9b8040");
  ground.addColorStop(1, "#6d542b");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 305, W, 207);

  // Furrows
  ctx.save();
  ctx.globalAlpha = 0.45;
  for (let i = 0; i < 22; i++) {
    const y = 330 + i * 9 + rand() * 5;
    ctx.strokeStyle = i % 2 ? "#d0b76b" : "#6f572d";
    ctx.lineWidth = 1 + rand() * 2;
    ctx.beginPath();
    ctx.moveTo(-20, y);
    ctx.quadraticCurveTo(180, y - 18 + rand() * 10, 530, y + rand() * 14);
    ctx.stroke();
  }
  ctx.restore();

  // Tree shadow
  ctx.save();
  ctx.globalAlpha = 0.3;
  const shadow = ctx.createRadialGradient(265, 438, 10, 265, 438, 170);
  shadow.addColorStop(0, "#332719");
  shadow.addColorStop(1, "rgba(51,39,25,0)");
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.ellipse(265, 438, 175, 38, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Trunk and major branches
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  function branch(x1, y1, x2, y2, width, depth) {
    ctx.strokeStyle = depth > 3 ? "#4a3420" : "#5b4025";
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    const mx = (x1 + x2) / 2 + (rand() - 0.5) * 22;
    const my = (y1 + y2) / 2 - 8;
    ctx.quadraticCurveTo(mx, my, x2, y2);
    ctx.stroke();

    if (depth > 0) {
      const dx = x2 - x1, dy = y2 - y1;
      const len = Math.sqrt(dx * dx + dy * dy);
      const ux = dx / len, uy = dy / len;
      const count = depth > 2 ? 2 : 1 + (rand() > 0.5 ? 1 : 0);
      for (let i = 0; i < count; i++) {
        const ang = (rand() - 0.5) * 1.45;
        const nx = -uy * Math.sin(ang) - ux * Math.cos(ang);
        const ny = ux * Math.sin(ang) - uy * Math.cos(ang);
        const t = 0.45 + rand() * 0.35;
        const sx = x1 + dx * t + (rand() - 0.5) * 8;
        const sy = y1 + dy * t;
        const nl = len * (0.48 + rand() * 0.22);
        branch(sx, sy, sx + nx * nl, sy + ny * nl - 8, width * 0.58, depth - 1);
      }
    }
  }

  // Roots
  ctx.strokeStyle = "#4a321e";
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.moveTo(257, 405);
  ctx.quadraticCurveTo(215, 425, 166, 443);
  ctx.moveTo(260, 408);
  ctx.quadraticCurveTo(305, 423, 355, 445);
  ctx.moveTo(255, 408);
  ctx.quadraticCurveTo(245, 438, 228, 458);
  ctx.stroke();

  branch(258, 420, 247, 278, 34, 4);
  branch(250, 345, 177, 245, 19, 3);
  branch(252, 330, 315, 220, 20, 3);
  branch(248, 300, 210, 178, 15, 3);
  branch(258, 292, 345, 175, 14, 3);
  branch(246, 370, 145, 295, 13, 3);
  branch(265, 365, 370, 278, 13, 3);

  // Trunk highlight and bark
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.strokeStyle = "#9a7040";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(253, 410);
  ctx.quadraticCurveTo(244, 340, 255, 280);
  ctx.quadraticCurveTo(251, 235, 222, 190);
  ctx.stroke();
  ctx.strokeStyle = "#2e2117";
  ctx.lineWidth = 3;
  for (let i = 0; i < 18; i++) {
    const x = 235 + rand() * 35, y = 285 + rand() * 125;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x - 8 + rand() * 12, y + 15, x + (rand() - 0.5) * 10, y + 32);
    ctx.stroke();
  }
  ctx.restore();

  // Crown mass silhouettes
  const clusters = [
    [145,175,55],[190,145,58],[245,130,62],[302,145,62],[355,175,57],
    [112,220,48],[165,210,62],[225,190,68],[285,195,68],[345,215,58],
    [397,230,43],[135,265,48],[195,255,60],[265,245,65],[330,265,58]
  ];

  for (const [x, y, r] of clusters) {
    const g = ctx.createRadialGradient(x - r * 0.25, y - r * 0.3, 3, x, y, r);
    g.addColorStop(0, "#8fa85a");
    g.addColorStop(0.5, "#667d3e");
    g.addColorStop(1, "#3d572f");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Individual leaves
  for (let i = 0; i < 720; i++) {
    const c = clusters[Math.floor(rand() * clusters.length)];
    const a = rand() * Math.PI * 2;
    const rr = Math.sqrt(rand()) * c[2];
    const x = c[0] + Math.cos(a) * rr;
    const y = c[1] + Math.sin(a) * rr * 0.72;
    const size = 2 + rand() * 4.5;
    const light = rand();
    ctx.fillStyle = light > 0.78 ? "#b4bd70" : light > 0.35 ? "#718846" : "#4a6536";
    ctx.globalAlpha = 0.72 + rand() * 0.28;
    ctx.beginPath();
    ctx.ellipse(x, y, size, size * 0.48, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Olive fruits
  for (let i = 0; i < 48; i++) {
    const c = clusters[Math.floor(rand() * clusters.length)];
    const a = rand() * Math.PI * 2, rr = Math.sqrt(rand()) * c[2] * 0.85;
    const x = c[0] + Math.cos(a) * rr, y = c[1] + Math.sin(a) * rr * 0.7;
    ctx.fillStyle = rand() > 0.5 ? "#3d4a2e" : "#777344";
    ctx.beginPath();
    ctx.arc(x, y, 2 + rand() * 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Foreground grasses
  ctx.save();
  ctx.globalAlpha = 0.65;
  ctx.strokeStyle = "#d1b967";
  ctx.lineWidth = 1;
  for (let i = 0; i < 110; i++) {
    const x = rand() * W, y = 420 + rand() * 92;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rand() - 0.5) * 10, y - 12, x + (rand() - 0.5) * 15, y - 25 - rand() * 18);
    ctx.stroke();
  }
  ctx.restore();

  // Warm vignette
  const vignette = ctx.createRadialGradient(256, 245, 180, 256, 256, 390);
  vignette.addColorStop(0, "rgba(255,245,205,0)");
  vignette.addColorStop(1, "rgba(42,29,14,0.32)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}