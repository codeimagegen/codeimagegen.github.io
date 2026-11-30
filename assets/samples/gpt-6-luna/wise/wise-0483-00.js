async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  canvas.style.cssText = "display:block;width:100%;height:100%;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  let seed = 74123;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  // Muted, overcast late-autumn sky
  const sky = ctx.createLinearGradient(0, 0, 0, 286);
  sky.addColorStop(0, "#89969b");
  sky.addColorStop(0.48, "#b5b8b2");
  sky.addColorStop(0.78, "#d1c8ae");
  sky.addColorStop(1, "#c7b48a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // Soft breaks in the cloud cover
  for (let i = 0; i < 34; i++) {
    const x = rand() * 610 - 50;
    const y = 26 + rand() * 188;
    const rx = 30 + rand() * 75;
    const ry = 10 + rand() * 29;
    const glow = ctx.createRadialGradient(x, y, 1, x, y, rx);
    glow.addColorStop(0, `rgba(231,224,205,${0.045 + rand() * 0.07})`);
    glow.addColorStop(1, "rgba(231,224,205,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, (rand() - 0.5) * 0.12, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine atmospheric cloud streaks
  for (let i = 0; i < 85; i++) {
    const y = rand() * 220;
    const x = rand() * 560 - 30;
    const w = 14 + rand() * 105;
    ctx.strokeStyle = `rgba(${rand() > 0.5 ? "67,77,78" : "238,229,207"},${0.025 + rand() * 0.055})`;
    ctx.lineWidth = 1 + rand() * 5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + w * 0.3, y - 3, x + w * 0.7, y + 2, x + w, y - 1);
    ctx.stroke();
  }

  // Low, distant land
  const land = ctx.createLinearGradient(0, 226, 0, 295);
  land.addColorStop(0, "#777767");
  land.addColorStop(0.48, "#837c5b");
  land.addColorStop(1, "#9b8752");
  ctx.fillStyle = land;
  ctx.beginPath();
  ctx.moveTo(0, 259);
  ctx.bezierCurveTo(86, 249, 139, 265, 222, 251);
  ctx.bezierCurveTo(304, 238, 381, 261, 512, 245);
  ctx.lineTo(512, 300);
  ctx.lineTo(0, 300);
  ctx.closePath();
  ctx.fill();

  // Distant tree line
  ctx.fillStyle = "#55594a";
  for (let i = 0; i < 63; i++) {
    const x = i * 8.7 + rand() * 5 - 3;
    const base = 263 + rand() * 13;
    const h = 8 + rand() * 25;
    const w = 5 + rand() * 11;
    ctx.beginPath();
    ctx.moveTo(x - w, base);
    ctx.lineTo(x - w * 0.63, base - h * 0.63);
    ctx.lineTo(x - w * 0.24, base - h);
    ctx.lineTo(x + w * 0.08, base - h * 0.58);
    ctx.lineTo(x + w * 0.7, base - h * 0.76);
    ctx.lineTo(x + w, base);
    ctx.closePath();
    ctx.fill();
  }

  // Far field, fading into the horizon
  const field = ctx.createLinearGradient(0, 255, 0, 512);
  field.addColorStop(0, "#a58e55");
  field.addColorStop(0.36, "#9b7f3d");
  field.addColorStop(1, "#64502d");
  ctx.fillStyle = field;
  ctx.fillRect(0, 270, 512, 242);

  // Subtle bands and rows in the field
  for (let i = 0; i < 75; i++) {
    const y = 278 + rand() * 238;
    const x = rand() * 530 - 10;
    const w = 15 + rand() * 120;
    ctx.strokeStyle = `rgba(${rand() > 0.5 ? "219,183,103" : "53,54,33"},${0.035 + rand() * 0.075})`;
    ctx.lineWidth = 1 + rand() * 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w * 0.48, y - 4 + rand() * 8, x + w, y + rand() * 3);
    ctx.stroke();
  }

  // Draw individual wheat stalks from far to near.
  const stalks = [];
  for (let i = 0; i < 1050; i++) {
    const y = 266 + Math.pow(rand(), 0.82) * 292;
    stalks.push({ x: rand() * 540 - 14, y, r: rand() });
  }
  stalks.sort((a, b) => a.y - b.y);

  for (const s of stalks) {
    const depth = Math.max(0, Math.min(1, (s.y - 262) / 280));
    const scale = 0.22 + depth * 0.98;
    const height = (17 + s.r * 43) * scale;
    const lean = (rand() - 0.52) * (8 + depth * 18);
    const x = s.x;
    const baseY = s.y;
    const headX = x + lean;
    const headY = baseY - height;
    const bend = lean * 0.56;

    const stemHue = rand();
    ctx.strokeStyle = stemHue > 0.55
      ? `rgba(190,${145 + Math.floor(rand() * 35)},${58 + Math.floor(rand() * 27)},${0.38 + depth * 0.44})`
      : `rgba(117,${105 + Math.floor(rand() * 35)},${48 + Math.floor(rand() * 20)},${0.36 + depth * 0.42})`;
    ctx.lineWidth = (0.55 + depth * 1.05) * scale;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.quadraticCurveTo(x + bend, baseY - height * 0.55, headX, headY + height * 0.13);
    ctx.stroke();

    // Small, tapered wheat head
    const headLen = (7 + rand() * 10) * scale;
    const direction = rand() > 0.35 ? -1 : 1;
    const hx = headX;
    const hy = headY + height * 0.12;
    const gold = rand();
    const grainColor = gold > 0.55 ? "#d3a746" : gold > 0.23 ? "#bd913c" : "#9c7835";
    ctx.strokeStyle = grainColor;
    ctx.lineWidth = Math.max(0.65, 1.15 * scale);
    ctx.beginPath();
    ctx.moveTo(hx, hy + headLen * 0.37);
    ctx.quadraticCurveTo(hx + lean * 0.08, hy, hx + lean * 0.13, hy - headLen * 0.62);
    ctx.stroke();

    if (scale > 0.3) {
      for (let k = 0; k < 5; k++) {
        const t = k / 5;
        const ky = hy + headLen * 0.22 - t * headLen * 0.71;
        const side = k % 2 === 0 ? 1 : -1;
        const awn = (2.6 + rand() * 2.2) * scale;
        const kx = hx + lean * 0.1 * (1 - t);
        ctx.strokeStyle = k % 2 ? "#d9b65f" : "#ad8437";
        ctx.lineWidth = Math.max(0.5, 0.85 * scale);
        ctx.beginPath();
        ctx.moveTo(kx, ky);
        ctx.quadraticCurveTo(kx + side * awn * 0.45, ky - awn * 0.18, kx + side * awn, ky - awn * 0.73);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(kx, ky);
        ctx.lineTo(kx - side * awn * 0.75, ky - awn * 0.47);
        ctx.stroke();
      }
    }
  }

  // A few near-camera leaves crossing the lower foreground
  for (let i = 0; i < 48; i++) {
    const x = rand() * 580 - 30;
    const y = 440 + rand() * 95;
    const len = 28 + rand() * 48;
    const lean = (rand() - 0.5) * 56;
    ctx.strokeStyle = `rgba(${rand() > 0.45 ? "188,148,63" : "111,104,49"},${0.34 + rand() * 0.3})`;
    ctx.lineWidth = 0.8 + rand() * 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + lean * 0.35, y - len * 0.5, x + lean, y - len);
    ctx.stroke();
  }

  // Gentle vignette and a restrained film-like texture
  const vignette = ctx.createRadialGradient(256, 252, 120, 256, 252, 395);
  vignette.addColorStop(0, "rgba(25,23,15,0)");
  vignette.addColorStop(1, "rgba(27,27,22,0.22)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  const image = ctx.getImageData(0, 0, 512, 512);
  const pixels = image.data;
  for (let i = 0; i < pixels.length; i += 4) {
    const n = (rand() - 0.5) * 7;
    pixels[i] = Math.max(0, Math.min(255, pixels[i] + n));
    pixels[i + 1] = Math.max(0, Math.min(255, pixels[i + 1] + n));
    pixels[i + 2] = Math.max(0, Math.min(255, pixels[i + 2] + n));
  }
  ctx.putImageData(image, 0, 0);
}