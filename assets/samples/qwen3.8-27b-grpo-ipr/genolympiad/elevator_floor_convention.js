async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.background = "#b8b5ae";

  const canvas = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function noise(alpha) {
    const img = ctx.createImageData(512, 512);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255;
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = alpha;
    }
    ctx.putImageData(img, 0, 0);
  }

  // Brushed metal wall
  const wall = ctx.createLinearGradient(0, 0, 512, 512);
  wall.addColorStop(0, "#d4d2cc");
  wall.addColorStop(0.28, "#a9a7a1");
  wall.addColorStop(0.55, "#c8c6c0");
  wall.addColorStop(0.8, "#96958f");
  wall.addColorStop(1, "#bdbbb5");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 512, 512);

  ctx.save();
  ctx.globalAlpha = 0.12;
  for (let y = 0; y < 512; y += 2) {
    ctx.strokeStyle = Math.random() > 0.5 ? "#ffffff" : "#55534e";
    ctx.lineWidth = Math.random() * 0.7 + 0.2;
    ctx.beginPath();
    ctx.moveTo(0, y + Math.random() * 2);
    ctx.lineTo(512, y + Math.random() * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Side wall shadows
  let shadow = ctx.createLinearGradient(0, 0, 90, 0);
  shadow.addColorStop(0, "rgba(30,28,25,.35)");
  shadow.addColorStop(1, "rgba(30,28,25,0)");
  ctx.fillStyle = shadow;
  ctx.fillRect(0, 0, 90, 512);

  shadow = ctx.createLinearGradient(512, 0, 420, 0);
  shadow.addColorStop(0, "rgba(30,28,25,.3)");
  shadow.addColorStop(1, "rgba(30,28,25,0)");
  ctx.fillStyle = shadow;
  ctx.fillRect(420, 0, 92, 512);

  // Panel cast shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.55)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetX = 7;
  ctx.shadowOffsetY = 9;
  roundRect(112, 18, 288, 478, 10);
  ctx.fillStyle = "#555652";
  ctx.fill();
  ctx.restore();

  // Outer stainless steel frame
  const frame = ctx.createLinearGradient(112, 0, 400, 0);
  frame.addColorStop(0, "#6e706d");
  frame.addColorStop(0.04, "#d8d9d5");
  frame.addColorStop(0.12, "#8b8d89");
  frame.addColorStop(0.48, "#c5c6c1");
  frame.addColorStop(0.82, "#777975");
  frame.addColorStop(0.96, "#e0e0db");
  frame.addColorStop(1, "#666864");
  roundRect(112, 18, 288, 478, 10);
  ctx.fillStyle = frame;
  ctx.fill();

  // Inner dark recess
  roundRect(124, 30, 264, 454, 5);
  const recess = ctx.createLinearGradient(124, 30, 388, 484);
  recess.addColorStop(0, "#3b3d3b");
  recess.addColorStop(0.5, "#252725");
  recess.addColorStop(1, "#454744");
  ctx.fillStyle = recess;
  ctx.fill();

  // Inner bevel
  ctx.strokeStyle = "rgba(255,255,255,.25)";
  ctx.lineWidth = 1;
  roundRect(125.5, 31.5, 261, 451, 4);
  ctx.stroke();

  // Caption plate
  roundRect(145, 43, 222, 34, 3);
  const plate = ctx.createLinearGradient(0, 43, 0, 77);
  plate.addColorStop(0, "#e8e7e1");
  plate.addColorStop(0.45, "#b9b9b3");
  plate.addColorStop(1, "#858681");
  ctx.fillStyle = plate;
  ctx.fill();
  ctx.strokeStyle = "rgba(40,40,38,.7)";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = "#252624";
  ctx.font = "bold 14px Arial, Helvetica, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("UNITED STATES", 256, 60);

  // Button column, lowest floor at bottom
  const floors = [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
  const buttonX = 174;
  const buttonY = 96;
  const gap = 23;
  const radius = 10;

  floors.forEach((floor, i) => {
    const y = buttonY + i * gap;

    // recessed socket shadow
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.8)";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    ctx.beginPath();
    ctx.arc(buttonX + 34, y + 2, radius + 3, 0, Math.PI * 2);
    ctx.fillStyle = "#111211";
    ctx.fill();
    ctx.restore();

    // socket rim
    const rim = ctx.createRadialGradient(buttonX + 31, y - 3, 1, buttonX + 34, y, radius + 3);
    rim.addColorStop(0, "#777975");
    rim.addColorStop(0.65, "#4a4c49");
    rim.addColorStop(1, "#1c1e1c");
    ctx.beginPath();
    ctx.arc(buttonX + 34, y, radius + 2, 0, Math.PI * 2);
    ctx.fillStyle = rim;
    ctx.fill();

    // white pushbutton
    const btn = ctx.createRadialGradient(buttonX + 31, y - 4, 1, buttonX + 34, y, radius);
    btn.addColorStop(0, "#ffffff");
    btn.addColorStop(0.55, "#e8e8e4");
    btn.addColorStop(0.88, "#b8b9b5");
    btn.addColorStop(1, "#777975");
    ctx.beginPath();
    ctx.arc(buttonX + 34, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = btn;
    ctx.fill();

    ctx.strokeStyle = "rgba(255,255,255,.7)";
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.arc(buttonX + 34, y - 0.3, radius - 0.8, Math.PI * 1.05, Math.PI * 1.85);
    ctx.stroke();

    // Number
    ctx.fillStyle = "#1a1b1a";
    ctx.font = "bold 10px Arial, Helvetica, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(floor), buttonX + 34, y + 0.5);

    // Small indicator lamp
    ctx.beginPath();
    ctx.arc(286, y, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = "#171918";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(286, y, 2, 0, Math.PI * 2);
    ctx.fillStyle = floor === 1 ? "#e8a832" : "#3b403d";
    ctx.fill();

    // Braille-like tactile dots beside each button
    ctx.fillStyle = "rgba(210,210,204,.75)";
    const dots = [[307, y - 2], [313, y - 2], [307, y + 2], [313, y + 2]];
    dots.forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.arc(dx, dy, 0.8, 0, Math.PI * 2);
      ctx.fill();
    });
  });

  // Bottom label
  ctx.fillStyle = "rgba(220,220,214,.65)";
  ctx.font = "8px Arial, Helvetica, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("FLOOR SELECT", 256, 470);

  // Fine surface grain
  ctx.save();
  ctx.globalCompositeOperation = "overlay";
  noise(10);
  ctx.restore();

  // Vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 250, 390);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}