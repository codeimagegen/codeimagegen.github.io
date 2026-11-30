async function render(stage) {
  const size = 512;
  stage.replaceChildren();
  Object.assign(stage.style, {
    width: `${size}px`,
    height: `${size}px`,
    position: "relative",
    overflow: "hidden",
    background: "#b9854c"
  });

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  Object.assign(canvas.style, { width: "100%", height: "100%", display: "block" });
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  let seed = 314159;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Warm cork surface with soft directional illumination.
  ctx.fillStyle = "#b9854c";
  ctx.fillRect(0, 0, size, size);

  const light = ctx.createRadialGradient(170, 125, 20, 255, 250, 390);
  light.addColorStop(0, "rgba(255,225,166,0.32)");
  light.addColorStop(0.55, "rgba(255,211,143,0.09)");
  light.addColorStop(1, "rgba(55,28,10,0.24)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, size, size);

  // Fine irregular cork granules and fibers.
  for (let i = 0; i < 14500; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.25 + rand() * 1.15;
    const warm = rand() > 0.48;
    ctx.fillStyle = warm
      ? `rgba(255,226,174,${0.035 + rand() * 0.11})`
      : `rgba(68,37,16,${0.025 + rand() * 0.095})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r * (0.8 + rand()), r * (0.5 + rand() * 0.7), rand() * 3, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 850; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 1 + rand() * 5;
    ctx.strokeStyle = rand() > 0.5
      ? `rgba(255,229,184,${0.035 + rand() * 0.08})`
      : `rgba(66,37,19,${0.025 + rand() * 0.075})`;
    ctx.lineWidth = 0.35 + rand() * 0.55;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y + (rand() - 0.5) * 1.8);
    ctx.stroke();
  }

  // A single, continuous guide line making exactly three outward turns.
  const cx = 256;
  const cy = 256;
  const turns = 3;
  const startRadius = 14;
  const endRadius = 208;
  const maxAngle = turns * Math.PI * 2;
  const growth = (endRadius - startRadius) / maxAngle;

  ctx.beginPath();
  for (let s = 0; s <= 1200; s++) {
    const t = maxAngle * s / 1200;
    const radius = startRadius + growth * t;
    const x = cx + radius * Math.cos(t);
    const y = cy + radius * Math.sin(t);
    if (s === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "rgba(48,43,37,0.32)";
  ctx.lineWidth = 4.2;
  ctx.stroke();
  ctx.strokeStyle = "rgba(225,214,187,0.76)";
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Exactly seven pins on each of the three turns: 21 total.
  for (let i = 0; i < 21; i++) {
    const t = (i / 7) * Math.PI * 2;
    const radius = startRadius + growth * t;
    const x = cx + radius * Math.cos(t);
    const y = cy + radius * Math.sin(t);
    const headR = 8.1;

    // Soft cast shadow.
    ctx.save();
    ctx.shadowColor = "rgba(35,22,13,0.48)";
    ctx.shadowBlur = 5;
    ctx.shadowOffsetX = 2.2;
    ctx.shadowOffsetY = 3.1;
    ctx.beginPath();
    ctx.arc(x, y, headR + 0.5, 0, Math.PI * 2);
    ctx.fillStyle = "#124b91";
    ctx.fill();
    ctx.restore();

    // Slightly darker outer rim and rounded blue plastic head.
    ctx.beginPath();
    ctx.arc(x, y, headR, 0, Math.PI * 2);
    ctx.fillStyle = "#103f79";
    ctx.fill();

    const dome = ctx.createRadialGradient(x - 2.7, y - 3.2, 0.7, x, y, headR);
    dome.addColorStop(0, "#8dc9ff");
    dome.addColorStop(0.22, "#3987d2");
    dome.addColorStop(0.68, "#1761ac");
    dome.addColorStop(1, "#08396e");
    ctx.beginPath();
    ctx.arc(x, y, headR - 0.9, 0, Math.PI * 2);
    ctx.fillStyle = dome;
    ctx.fill();

    // Fine rim highlight and a small glossy reflection.
    ctx.beginPath();
    ctx.arc(x, y, headR - 1.15, -2.55, 0.2);
    ctx.strokeStyle = "rgba(190,224,255,0.55)";
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(x - 2.6, y - 3.1, 1.45, 0.78, -0.55, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.76)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x + 2.8, y + 2.7, 0.75, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(4,27,54,0.38)";
    ctx.fill();
  }

  // Subtle edge falloff for a natural photographed surface.
  const vignette = ctx.createRadialGradient(cx, cy, 175, cx, cy, 365);
  vignette.addColorStop(0, "rgba(40,20,8,0)");
  vignette.addColorStop(1, "rgba(40,20,8,0.20)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, size, size);
}