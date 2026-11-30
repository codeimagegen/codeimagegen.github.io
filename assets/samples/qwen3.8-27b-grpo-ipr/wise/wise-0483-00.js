async function render(stage) {
  const W = 1024, H = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const rand = (() => {
    let s = 918273;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function lerp(a, b, t) { return a + (b - a) * t; }
  function rgba(r, g, b, a) { return `rgba(${r},${g},${b},${a})`; }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 560);
  sky.addColorStop(0, "#8da3ad");
  sky.addColorStop(0.35, "#b8c0bc");
  sky.addColorStop(0.72, "#d8d0bc");
  sky.addColorStop(1, "#c9b58e");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft clouds
  ctx.save();
  ctx.filter = "blur(28px)";
  for (let i = 0; i < 35; i++) {
    const x = rand() * W;
    const y = 40 + rand() * 330;
    const w = 100 + rand() * 280;
    const h = 15 + rand() * 55;
    ctx.fillStyle = rand() > 0.45 ? rgba(245, 242, 228, 0.18) : rgba(75, 91, 96, 0.10);
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Distant tree line
  ctx.save();
  ctx.filter = "blur(2px)";
  ctx.fillStyle = "#536052";
  ctx.beginPath();
  ctx.moveTo(0, 475);
  for (let x = 0; x <= W; x += 8) {
    const y = 445 + Math.sin(x * 0.025) * 8 + rand() * 22;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, 530);
  ctx.lineTo(0, 530);
  ctx.closePath();
  ctx.fill();

  for (let i = 0; i < 90; i++) {
    const x = rand() * W;
    const y = 420 + rand() * 55;
    const r = 8 + rand() * 22;
    ctx.fillStyle = rand() > 0.5 ? "#4b5748" : "#68705a";
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.4, r, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Horizon haze
  const haze = ctx.createLinearGradient(0, 430, 0, 570);
  haze.addColorStop(0, rgba(225, 216, 190, 0));
  haze.addColorStop(0.5, rgba(225, 211, 177, 0.45));
  haze.addColorStop(1, rgba(180, 145, 87, 0));
  ctx.fillStyle = haze;
  ctx.fillRect(0, 400, W, 200);

  // Field base
  const field = ctx.createLinearGradient(0, 470, 0, H);
  field.addColorStop(0, "#a88d55");
  field.addColorStop(0.35, "#8e7040");
  field.addColorStop(0.7, "#6d522e");
  field.addColorStop(1, "#49371f");
  ctx.fillStyle = field;
  ctx.fillRect(0, 470, W, H - 470);

  // Furrows converging toward horizon
  ctx.save();
  ctx.globalAlpha = 0.28;
  for (let i = -12; i <= 12; i++) {
    const hx = 512 + i * 28;
    const bx = 512 + i * 145;
    ctx.strokeStyle = i % 2 === 0 ? "#3d2e1c" : "#c3a061";
    ctx.lineWidth = 5 + Math.abs(i) * 1.5;
    ctx.beginPath();
    ctx.moveTo(hx, 475);
    ctx.quadraticCurveTo(lerp(hx, bx, 0.45), 700, bx, 1024);
    ctx.stroke();
  }
  ctx.restore();

  // Wheat stalks, distant to foreground
  function stalk(x, baseY, height, bend, color, width, head) {
    const topX = x + bend;
    const topY = baseY - height;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.quadraticCurveTo(x + bend * 0.25, baseY - height * 0.55, topX, topY);
    ctx.stroke();

    if (head) {
      const angle = Math.atan2(topY - (baseY - height * 0.72), topX - (x + bend * 0.25));
      ctx.save();
      ctx.translate(topX, topY + height * 0.12);
      ctx.rotate(angle + Math.PI / 2);
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1, width * 0.7);
      for (let j = 0; j < 7; j++) {
        const yy = j * height * 0.035;
        ctx.beginPath();
        ctx.moveTo(0, yy);
        ctx.lineTo(-height * 0.09, yy - height * 0.045);
        ctx.moveTo(0, yy + 2);
        ctx.lineTo(height * 0.09, yy - height * 0.045);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // Distant wheat
  for (let i = 0; i < 900; i++) {
    const y = 475 + rand() * 180;
    const scale = (y - 460) / 220;
    const x = rand() * W;
    const h = 12 + scale * 45 * rand();
    const colors = ["#927542", "#a9874a", "#765d35", "#b59658"];
    stalk(x, y, h, (rand() - 0.5) * 12, colors[i % colors.length], 0.5 + scale, rand() > 0.35);
  }

  // Midground wheat
  for (let i = 0; i < 750; i++) {
    const y = 570 + rand() * 280;
    const scale = (y - 500) / 350;
    const x = rand() * W;
    const h = 35 + scale * 110 * rand();
    const colors = ["#76572d", "#8f6c35", "#a77e3e", "#684b28", "#b18a48"];
    stalk(x, y, h, (rand() - 0.5) * 30, colors[i % colors.length], 1 + scale * 1.5, true);
  }

  // Foreground wheat
  for (let i = 0; i < 550; i++) {
    const y = 760 + rand() * 280;
    const scale = (y - 700) / 350;
    const x = rand() * W;
    const h = 80 + scale * 220 * rand();
    const colors = ["#4e381e", "#604522", "#755326", "#8a642d", "#9d7535", "#3f301c"];
    stalk(x, y, h, (rand() - 0.5) * 55, colors[i % colors.length], 2 + scale * 2, true);
  }

  // Fallen leaves and earth texture
  for (let i = 0; i < 1800; i++) {
    const y = 500 + rand() * 524;
    const x = rand() * W;
    const size = 1 + ((y - 500) / 524) * 5 * rand();
    const palette = ["#3e2c1a", "#5a4020", "#765126", "#9a6e31", "#b18a48", "#2f2719"];
    ctx.fillStyle = palette[Math.floor(rand() * palette.length)];
    ctx.globalAlpha = 0.35 + rand() * 0.5;
    ctx.beginPath();
    ctx.ellipse(x, y, size * 1.8, size * 0.55, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Warm autumn light
  const light = ctx.createRadialGradient(720, 310, 30, 720, 310, 700);
  light.addColorStop(0, rgba(255, 226, 166, 0.18));
  light.addColorStop(0.55, rgba(224, 177, 105, 0.06));
  light.addColorStop(1, rgba(35, 28, 18, 0.18));
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, W, H);

  // Subtle film grain
  const image = ctx.getImageData(0, 0, W, H);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rand() - 0.5) * 7;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  ctx.putImageData(image, 0, 0);

  // Vignette
  const vignette = ctx.createRadialGradient(512, 480, 300, 512, 500, 780);
  vignette.addColorStop(0, rgba(0, 0, 0, 0));
  vignette.addColorStop(1, rgba(20, 15, 10, 0.38));
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}