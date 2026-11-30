async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";

  const canvas = document.createElement("canvas");
  const S = 1024;
  canvas.width = S;
  canvas.height = S;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rand = (() => {
    let seed = 873421;
    return () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  })();

  // Water base
  const water = ctx.createLinearGradient(0, 0, 0, H);
  water.addColorStop(0, "#4db9e8");
  water.addColorStop(0.35, "#219fd2");
  water.addColorStop(0.72, "#087fb9");
  water.addColorStop(1, "#056796");
  ctx.fillStyle = water;
  ctx.fillRect(0, 0, W, H);

  // Soft sky reflection
  const skyReflection = ctx.createRadialGradient(255, 80, 10, 255, 80, 390);
  skyReflection.addColorStop(0, "rgba(190,239,255,0.55)");
  skyReflection.addColorStop(0.35, "rgba(111,211,242,0.22)");
  skyReflection.addColorStop(1, "rgba(0,90,150,0)");
  ctx.fillStyle = skyReflection;
  ctx.fillRect(0, 0, W, H);

  // Subtle horizontal water currents
  for (let i = 0; i < 220; i++) {
    const y = rand() * H;
    const x = rand() * W;
    const len = 15 + rand() * 90;
    const alpha = 0.025 + rand() * 0.06;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.45, y + (rand() - 0.5) * 2, x + len, y + (rand() - 0.5) * 1.5);
    ctx.strokeStyle = `rgba(220,248,255,${alpha})`;
    ctx.lineWidth = 0.4 + rand() * 1.2;
    ctx.stroke();
  }

  // Tiny surface glints
  for (let i = 0; i < 350; i++) {
    const x = rand() * W, y = rand() * H;
    const r = rand() * 1.1;
    ctx.fillStyle = `rgba(235,252,255,${0.08 + rand() * 0.18})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r * 2.5, r * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function ripple(cx, cy, radius, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, 0.32);
    for (let j = 0; j < 3; j++) {
      ctx.beginPath();
      ctx.arc(0, 0, radius + j * 7, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(220,248,255,${alpha * (1 - j * 0.25)})`;
      ctx.lineWidth = 1.2 - j * 0.25;
      ctx.stroke();
    }
    ctx.restore();
  }

  // Ripples behind flowers
  ripple(145, 158, 42, 0.28);
  ripple(365, 132, 38, 0.25);
  ripple(267, 347, 58, 0.32);
  ripple(267, 347, 82, 0.16);
  ripple(145, 158, 68, 0.14);
  ripple(365, 132, 62, 0.13);

  function petal(cx, cy, angle, length, width, shade) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);

    const grad = ctx.createLinearGradient(0, 0, length, 0);
    grad.addColorStop(0, shade[0]);
    grad.addColorStop(0.55, shade[1]);
    grad.addColorStop(1, shade[2]);

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(length * 0.18, -width * 0.55, length * 0.72, -width * 0.72, length, 0);
    ctx.bezierCurveTo(length * 0.72, width * 0.72, length * 0.18, width * 0.55, 0, 0);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(2, 0);
    ctx.quadraticCurveTo(length * 0.52, -width * 0.08, length * 0.92, 0);
    ctx.strokeStyle = "rgba(180,205,210,0.28)";
    ctx.lineWidth = 0.55;
    ctx.stroke();

    ctx.restore();
  }

  function flower(cx, cy, scale) {
    // shadow beneath bloom
    ctx.save();
    ctx.translate(cx, cy + 3 * scale);
    ctx.scale(1, 0.35);
    const shadow = ctx.createRadialGradient(0, 0, 2, 0, 0, 34 * scale);
    shadow.addColorStop(0, "rgba(0,65,100,0.30)");
    shadow.addColorStop(1, "rgba(0,65,100,0)");
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.arc(0, 0, 34 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // outer petals
    const outer = 11;
    for (let i = 0; i < outer; i++) {
      const a = (Math.PI * 2 * i) / outer + 0.08;
      petal(cx, cy, a, (29 + (i % 3) * 2) * scale, (11 + (i % 2) * 2) * scale,
        ["#e8f1f2", "#ffffff", "#dcebed"]);
    }

    // inner petals
    const inner = 9;
    for (let i = 0; i < inner; i++) {
      const a = (Math.PI * 2 * i) / inner + 0.28;
      petal(cx, cy, a, 19 * scale, 8.5 * scale,
        ["#f4faf9", "#ffffff", "#e4f0ef"]);
    }

    // yellow center
    const center = ctx.createRadialGradient(cx - 2 * scale, cy - 2 * scale, 1, cx, cy, 8 * scale);
    center.addColorStop(0, "#fff5a0");
    center.addColorStop(0.45, "#f7d72e");
    center.addColorStop(1, "#d9a914");
    ctx.fillStyle = center;
    ctx.beginPath();
    ctx.arc(cx, cy, 7 * scale, 0, Math.PI * 2);
    ctx.fill();

    // stamens
    for (let i = 0; i < 14; i++) {
      const a = (Math.PI * 2 * i) / 14;
      const r = 4 + (i % 3) * 1.3;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 2 * scale, cy + Math.sin(a) * 2 * scale);
      ctx.lineTo(cx + Math.cos(a) * r * scale, cy + Math.sin(a) * r * scale);
      ctx.strokeStyle = "rgba(255,240,90,0.9)";
      ctx.lineWidth = 0.7 * scale;
      ctx.stroke();
      ctx.fillStyle = "#fff06a";
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * r * scale, cy + Math.sin(a) * r * scale, 1.1 * scale, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Flowers arranged naturally across pond
  flower(145, 158, 0.82);
  flower(365, 132, 0.72);
  flower(267, 347, 1.08);

  // Foreground ripple highlights
  ctx.save();
  ctx.translate(267, 350);
  ctx.scale(1, 0.3);
  ctx.beginPath();
  ctx.arc(0, 0, 72, 0.15, Math.PI - 0.15);
  ctx.strokeStyle = "rgba(235,252,255,0.22)";
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.restore();

  // Vignette
  const vignette = ctx.createRadialGradient(256, 245, 180, 256, 256, 390);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,45,80,0.18)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}