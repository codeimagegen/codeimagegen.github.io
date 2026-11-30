async function render(stage) {
  const W = 1024, H = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  const rand = (() => {
    let s = 918273;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  })();

  const lerp = (a, b, t) => a + (b - a) * t;
  const haze = (x, y, r, color, alpha) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color.replace("ALPHA", alpha));
    g.addColorStop(1, color.replace("ALPHA", "0"));
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  };

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 570);
  sky.addColorStop(0, "#8297a0");
  sky.addColorStop(0.30, "#aab5b5");
  sky.addColorStop(0.63, "#d5c7a8");
  sky.addColorStop(1, "#b6a67d");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft late-autumn clouds
  ctx.save();
  ctx.filter = "blur(22px)";
  for (let i = 0; i < 34; i++) {
    const x = rand() * W;
    const y = 40 + rand() * 330;
    const rx = 90 + rand() * 220;
    const ry = 18 + rand() * 48;
    ctx.fillStyle = `rgba(${205 + (rand()*25|0)},${207 + (rand()*20|0)},${199 + (rand()*18|0)},${0.08 + rand()*0.12})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rand() * 0.12 - 0.06, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Thin cloud streaks
  ctx.save();
  ctx.globalAlpha = 0.17;
  ctx.strokeStyle = "#f0e9d9";
  ctx.lineWidth = 5;
  for (let i = 0; i < 13; i++) {
    const y = 80 + i * 24 + rand() * 13;
    ctx.beginPath();
    ctx.moveTo(-50, y);
    ctx.bezierCurveTo(220, y - 25, 430, y + 15, 720, y - 8);
    ctx.bezierCurveTo(850, y - 16, 950, y + 8, 1080, y - 18);
    ctx.stroke();
  }
  ctx.restore();

  // Distant tree line
  ctx.fillStyle = "#6e725b";
  ctx.beginPath();
  ctx.moveTo(0, 486);
  for (let x = 0; x <= W; x += 10) {
    const y = 456 + Math.sin(x * 0.021) * 8 + rand() * 18;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, 545);
  ctx.lineTo(0, 545);
  ctx.fill();

  // Distant dark individual trees
  for (let i = 0; i < 80; i++) {
    const x = i * 14 + rand() * 10;
    const y = 464 + rand() * 25;
    const h = 18 + rand() * 46;
    ctx.fillStyle = `rgba(65,72,56,${0.45 + rand() * 0.3})`;
    ctx.beginPath();
    ctx.moveTo(x, y + 10);
    ctx.lineTo(x + 5 + rand() * 5, y - h);
    ctx.lineTo(x + 12 + rand() * 7, y + 10);
    ctx.fill();
  }

  // Field base
  const field = ctx.createLinearGradient(0, 500, 0, H);
  field.addColorStop(0, "#9d8955");
  field.addColorStop(0.35, "#b99553");
  field.addColorStop(0.72, "#a5783b");
  field.addColorStop(1, "#765127");
  ctx.fillStyle = field;
  ctx.fillRect(0, 505, W, H - 505);

  // Field light patches
  ctx.save();
  ctx.globalAlpha = 0.23;
  for (let i = 0; i < 75; i++) {
    const x = rand() * W, y = 530 + rand() * 494;
    const w = 20 + rand() * 130, h = 5 + rand() * 28;
    ctx.fillStyle = rand() > 0.45 ? "#d4b56c" : "#6d522d";
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, -0.08 + rand() * 0.16, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Curving mown lanes
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 5; i++) {
    const sx = 380 + i * 95;
    ctx.strokeStyle = `rgba(92,65,31,${0.12 + i * 0.02})`;
    ctx.lineWidth = 15 + i * 5;
    ctx.beginPath();
    ctx.moveTo(sx, 510);
    ctx.bezierCurveTo(sx - 30, 650, sx + 125, 790, sx + 150, 1024);
    ctx.stroke();
  }
  ctx.restore();

  // Wheat stalks, ordered from horizon toward foreground
  function stalk(x, baseY, topY, bend, color, grain, width) {
    const cx = x + bend * 0.48;
    const cy = (baseY + topY) * 0.52;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.quadraticCurveTo(cx, cy, x + bend, topY);
    ctx.stroke();

    const tx = x + bend, ty = topY;
    const ang = Math.atan2(bend * 0.55, topY - baseY);
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(ang + Math.PI / 2);
    const seedH = grain * 0.72, seedW = grain * 0.32;
    for (let row = 0; row < 4; row++) {
      const yy = row * seedH * 0.60;
      const side = row === 0 ? 0 : -1;
      for (let k = 0; k < 3; k++) {
        const px = side * (k + 1) * seedW * 0.85;
        const py = yy + k * 1.3;
        ctx.fillStyle = row === 0 ? "#d0b36b" : "#b8924a";
        ctx.beginPath();
        ctx.ellipse(px, py, seedW, seedH * 0.55, side * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.strokeStyle = "#b9974d";
    ctx.lineWidth = Math.max(0.7, grain * 0.1);
    for (let a = 0; a < 7; a++) {
      const side = a % 2 ? 1 : -1;
      ctx.beginPath();
      ctx.moveTo(0, row => 0);
      ctx.moveTo(0, -2);
      ctx.lineTo(side * (seedW * 4 + a * seedW), -seedH * (1.4 + a * 0.42));
      ctx.stroke();
    }
    ctx.restore();
  }

  // Far wheat mass
  for (let i = 0; i < 950; i++) {
    const x = rand() * W;
    const y = 505 + rand() * 115;
    const depth = (y - 505) / 115;
    const h = 8 + rand() * 30 + depth * 20;
    const bend = (rand() - 0.5) * 18;
    const col = rand() > 0.5 ? "#847443" : "#9e8448";
    stalk(x, y, y - h, bend, col, 2 + rand() * 3, 0.7 + depth * 0.8);
  }

  // Midground rows, subtle perspective convergence
  for (let i = 0; i < 560; i++) {
    const t = rand();
    const x = rand() * W;
    const y = 585 + t * 245;
    const h = 30 + t * 58 + rand() * 38;
    const bend = (rand() - 0.5) * (10 + t * 22);
    const col = rand() > 0.58 ? "#c09a4c" : "#987536";
    stalk(x, y, y - h, bend, col, 4 + t * 4, 1.1 + t * 1.4);
  }

  // Foreground dense wheat
  for (let i = 0; i < 850; i++) {
    const t = rand();
    const x = -30 + rand() * (W + 60);
    const y = 830 + t * 230;
    const h = 80 + t * 150 + rand() * 100;
    const bend = (rand() - 0.5) * (24 + t * 54);
    const col =
      rand() < 0.22 ? "#6e4c25" :
      rand() < 0.55 ? "#b9893c" :
      "#d1a95b";
    stalk(x, y, y - h, bend, col, 7 + t * 10, 1.7 + t * 2.8);
  }

  // Foreground loose seed heads
  for (let i = 0; i < 115; i++) {
    const x = rand() * W;
    const y = 770 + rand() * 260;
    const h = 90 + rand() * 180;
    const bend = (rand() - 0.5) * 70;
    ctx.strokeStyle = "rgba(91,57,23,.68)";
    ctx.lineWidth = 2 + rand() * 2.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + bend * 0.45, y - h * 0.55, x + bend, y - h);
    ctx.stroke();
  }

  // Warm haze over horizon
  const horizonGlow = ctx.createLinearGradient(0, 430, 0, 640);
  horizonGlow.addColorStop(0, "rgba(232,211,164,.25)");
  horizonGlow.addColorStop(1, "rgba(232,211,164,0)");
  ctx.fillStyle = horizonGlow;
  ctx.fillRect(0, 420, W, 240);

  // Vignette
  const vignette = ctx.createRadialGradient(W * 0.52, H * 0.48, 330, W * 0.52, H * 0.5, 770);
  vignette.addColorStop(0, "rgba(39,29,18,0)");
  vignette.addColorStop(1, "rgba(38,27,17,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  // Fine film grain
  const image = ctx.getImageData(0, 0, W, H);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rand() - 0.5) * 7;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
  }
  ctx.putImageData(image, 0, 0);
}