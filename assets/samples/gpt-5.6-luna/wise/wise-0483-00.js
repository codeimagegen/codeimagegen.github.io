async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";
  stage.style.background = "#c7a85a";

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  let seed = 913724;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const noise = (n = 1) => (rand() - 0.5) * n;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function path(points) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 285);
  sky.addColorStop(0, "#7898a2");
  sky.addColorStop(0.35, "#a9b8b1");
  sky.addColorStop(0.7, "#d5c9a8");
  sky.addColorStop(1, "#e3bd78");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 300);

  // Soft autumn haze
  const haze = ctx.createLinearGradient(0, 165, 0, 310);
  haze.addColorStop(0, "rgba(255,237,184,0)");
  haze.addColorStop(0.65, "rgba(255,220,146,.32)");
  haze.addColorStop(1, "rgba(241,180,82,.55)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 130, W, 190);

  // Sun glow
  const glow = ctx.createRadialGradient(392, 126, 4, 392, 126, 95);
  glow.addColorStop(0, "rgba(255,244,190,.82)");
  glow.addColorStop(.22, "rgba(255,224,145,.35)");
  glow.addColorStop(1, "rgba(255,215,127,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(290, 25, 205, 205);

  ctx.fillStyle = "rgba(255,236,174,.74)";
  ctx.beginPath();
  ctx.arc(392, 126, 14, 0, Math.PI * 2);
  ctx.fill();

  // Wispy clouds
  function cloud(x, y, s, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#f2eee0";
    ctx.beginPath();
    ctx.ellipse(x, y + 8 * s, 52 * s, 11 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x - 32 * s, y + 9 * s, 30 * s, 8 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 24 * s, y + 1 * s, 37 * s, 12 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 4 * s, y - 8 * s, 27 * s, 15 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  cloud(88, 82, 0.9, .26);
  cloud(230, 53, 0.7, .18);
  cloud(304, 155, 1.1, .18);
  cloud(458, 65, .6, .2);

  // Distant low hills
  ctx.fillStyle = "#9c875e";
  ctx.beginPath();
  ctx.moveTo(0, 245);
  ctx.bezierCurveTo(54, 222, 97, 230, 142, 241);
  ctx.bezierCurveTo(190, 252, 230, 215, 286, 224);
  ctx.bezierCurveTo(337, 232, 362, 212, 411, 228);
  ctx.bezierCurveTo(457, 242, 480, 224, 512, 216);
  ctx.lineTo(512, 290);
  ctx.lineTo(0, 290);
  ctx.closePath();
  ctx.fill();

  // Far tree line
  for (let x = -4; x < 520; x += 6 + rand() * 10) {
    const y = 241 + noise(13);
    const h = 10 + rand() * 25;
    const w = 9 + rand() * 13;
    ctx.fillStyle = `rgba(${65 + Math.floor(rand() * 35)},${77 + Math.floor(rand() * 30)},${49 + Math.floor(rand() * 18)},${.53 + rand() * .25})`;
    ctx.beginPath();
    ctx.moveTo(x - w, y + 15);
    ctx.lineTo(x - w * .45, y - h * .35);
    ctx.lineTo(x - w * .15, y - h);
    ctx.lineTo(x + w * .2, y - h * .35);
    ctx.lineTo(x + w, y + 15);
    ctx.closePath();
    ctx.fill();
  }

  // Field base
  const field = ctx.createLinearGradient(0, 245, 0, 512);
  field.addColorStop(0, "#a57d35");
  field.addColorStop(.25, "#ad8132");
  field.addColorStop(.62, "#bd8c37");
  field.addColorStop(1, "#8d652d");
  ctx.fillStyle = field;
  ctx.fillRect(0, 245, W, H - 245);

  // Broad field bands and perspective rows
  ctx.save();
  ctx.globalAlpha = .18;
  for (let i = 0; i < 22; i++) {
    const y = 258 + i * 13;
    ctx.strokeStyle = i % 2 ? "#f3c76c" : "#674723";
    ctx.lineWidth = 2 + i * .12;
    ctx.beginPath();
    ctx.moveTo(-40, y + noise(4));
    ctx.bezierCurveTo(125, y - 5 + noise(4), 360, y + 7 + noise(4), 550, y - 2 + noise(5));
    ctx.stroke();
  }
  ctx.restore();

  // Distant golden seed heads
  for (let i = 0; i < 460; i++) {
    const x = rand() * W;
    const y = 248 + rand() * 100;
    const h = 10 + rand() * 22;
    const lean = noise(9);
    ctx.strokeStyle = `rgba(${137 + Math.floor(rand() * 38)},${92 + Math.floor(rand() * 30)},${34 + Math.floor(rand() * 16)},${.48 + rand() * .32})`;
    ctx.lineWidth = .65 + rand() * .7;
    ctx.beginPath();
    ctx.moveTo(x, y + 25);
    ctx.quadraticCurveTo(x + lean * .25, y + h * .55, x + lean, y - h);
    ctx.stroke();
    ctx.fillStyle = "rgba(229,177,66,.72)";
    ctx.beginPath();
    ctx.ellipse(x + lean, y - h, 1.8, 4 + rand() * 3, noise(.5), 0, Math.PI * 2);
    ctx.fill();
  }

  // Wheat plants
  function wheat(x, baseY, height, sway, depth) {
    const topX = x + sway;
    const topY = baseY - height;
    const stem = depth > .65 ? "#6d4a1f" : "#896326";
    const gold = depth > .7 ? "#d29a34" : "#c89435";
    const light = depth > .7 ? "#e2b84f" : "#d8ab45";

    ctx.strokeStyle = stem;
    ctx.lineWidth = Math.max(.65, 1.45 - depth * .55);
    ctx.beginPath();
    ctx.moveTo(x, baseY + 3);
    ctx.bezierCurveTo(
      x + sway * .08, baseY - height * .3,
      x + sway * .62, baseY - height * .7,
      topX, topY
    );
    ctx.stroke();

    ctx.save();
    ctx.translate(topX, topY);
    ctx.rotate(sway * .018);
    ctx.strokeStyle = gold;
    ctx.fillStyle = gold;

    const grains = Math.floor(5 + height / 15);
    for (let j = 0; j < grains; j++) {
      const yy = j * 5.1;
      const width = 2.1 + (1 - j / grains) * 1.5;
      ctx.beginPath();
      ctx.ellipse(-width * .7, yy, width, 2.6, -.48, 0, Math.PI * 2);
      ctx.ellipse(width * .7, yy + 2.1, width, 2.6, .48, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = light;
      ctx.lineWidth = .45;
      ctx.beginPath();
      ctx.moveTo(-width, yy - 1);
      ctx.lineTo(-width - 4 - rand() * 2, yy - 5);
      ctx.moveTo(width, yy + 2);
      ctx.lineTo(width + 4 + rand() * 2, yy + 5);
      ctx.stroke();
      ctx.strokeStyle = gold;
    }
    ctx.restore();

    // Side leaves
    if (height > 45 && rand() > .3) {
      ctx.strokeStyle = "rgba(113,76,27,.72)";
      ctx.lineWidth = .75;
      ctx.beginPath();
      ctx.moveTo(x + sway * .35, baseY - height * .45);
      ctx.quadraticCurveTo(x + sway * .1 - 8, baseY - height * .52, x + sway * .1 - 18, baseY - height * .47);
      ctx.stroke();
    }
  }

  // Layered plants, back to front
  for (let layer = 0; layer < 5; layer++) {
    const minY = 268 + layer * 35;
    const maxY = minY + 50;
    const count = 160 + layer * 55;
    for (let i = 0; i < count; i++) {
      const y = minY + rand() * (maxY - minY);
      const x = rand() * W;
      const perspective = clamp((y - 245) / 267, 0, 1);
      const h = (20 + rand() * 38) * (.7 + perspective * 1.25);
      const sway = noise(16 + perspective * 18);
      wheat(x, y, h, sway, 1 - perspective);
    }
  }

  // Prominent foreground stalks
  for (let i = 0; i < 260; i++) {
    const x = rand() * W;
    const y = 405 + rand() * 122;
    const h = 58 + rand() * 91;
    wheat(x, y, h, noise(26), .82 + rand() * .18);
  }

  // Dark foreground silhouettes
  ctx.save();
  ctx.globalAlpha = .28;
  for (let i = 0; i < 95; i++) {
    const x = rand() * W;
    const y = 485 + rand() * 32;
    const h = 28 + rand() * 58;
    ctx.strokeStyle = "#49361d";
    ctx.lineWidth = .8 + rand() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y + 26);
    ctx.quadraticCurveTo(x + noise(9), y - h * .35, x + noise(16), y - h);
    ctx.stroke();
  }
  ctx.restore();

  // Warm sunlight across the field
  const lightSweep = ctx.createLinearGradient(0, 260, 512, 460);
  lightSweep.addColorStop(0, "rgba(255,226,134,.03)");
  lightSweep.addColorStop(.48, "rgba(255,220,119,.17)");
  lightSweep.addColorStop(1, "rgba(86,48,16,.1)");
  ctx.fillStyle = lightSweep;
  ctx.fillRect(0, 245, W, 267);

  // Fine film-like texture
  const grain = ctx.createImageData(W, H);
  for (let i = 0; i < grain.data.length; i += 4) {
    const v = Math.floor(rand() * 255);
    grain.data[i] = v;
    grain.data[i + 1] = v;
    grain.data[i + 2] = v;
    grain.data[i + 3] = 7;
  }
  ctx.putImageData(grain, 0, 0);

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 255, 170, 256, 255, 380);
  vignette.addColorStop(.65, "rgba(22,18,9,0)");
  vignette.addColorStop(1, "rgba(23,18,8,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}