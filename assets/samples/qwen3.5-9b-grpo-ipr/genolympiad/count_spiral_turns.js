async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#e8e2d7";

  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  // Soft studio tabletop
  const bg = ctx.createRadialGradient(258, 244, 20, 256, 256, 390);
  bg.addColorStop(0, "#f4f0e8");
  bg.addColorStop(0.62, "#ebe4d9");
  bg.addColorStop(1, "#d8d0c4");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle paper/table grain
  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const a = Math.random() * 0.025;
    ctx.fillStyle = `rgba(80,67,52,${a})`;
    ctx.fillRect(x, y, 1, 1);
  }

  // Shadow beneath the whole spiral guide
  ctx.save();
  ctx.translate(3, 4);
  ctx.fillStyle = "rgba(35,28,20,0.18)";
  ctx.beginPath();
  ctx.moveTo(257, 258);
  ctx.arc(257, 258, 160, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Blue spiral guide line
  ctx.save();
  ctx.strokeStyle = "rgba(19,52,77,0.33)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let t = 0; t < Math.PI * 2 * 29; t += 0.008) {
    const turn = t / (Math.PI * 2);
    const r = 6 + turn * 38;
    const ang = t + 0.45;
    const x = 257 + Math.cos(ang) * r;
    const y = 256 + Math.sin(ang) * r;
    if (t === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  ctx.strokeStyle = "rgba(23,72,102,0.72)";
  ctx.lineWidth = 1.35;
  ctx.beginPath();
  for (let t = 0; t < Math.PI * 2 * 29; t += 0.008) {
    const turn = t / (Math.PI * 2);
    const r = 5.8 + turn * 37.6;
    const ang = t + 0.45;
    const x = 257 + Math.cos(ang) * r;
    const y = 256 + Math.sin(ang) * r;
    if (t === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Guide line highlights
  ctx.strokeStyle = "rgba(92,153,184,0.65)";
  ctx.lineWidth = 0.6;
  ctx.setLineDash([2, 3]);
  ctx.beginPath();
  for (let t = 0; t < Math.PI * 2 * 29; t += 0.008) {
    const turn = t / (Math.PI * 2);
    const r = 5.8 + turn * 37.6;
    const ang = t + 0.45;
    const x = 257 + Math.cos(ang) * r;
    const y = 256 + Math.sin(ang) * r;
    if (t === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // Exact 21 pins following the spiral
  const pins = [];
  const turns = 3;
  const perTurn = 7;
  const total = turns * perTurn;

  for (let i = 0; i < total; i++) {
    const turnIndex = i / perTurn;
    const angle = turnIndex * Math.PI * 2 + 0.45;
    const radius = 6.2 + turnIndex * 37.6;
    pins.push({
      angle,
      radius,
      turnIndex
    });
  }

  for (const p of pins) {
    const x = 257 + Math.cos(p.angle) * p.radius;
    const y = 256 + Math.sin(p.angle) * p.radius;

    // Contact shadow
    ctx.save();
    ctx.translate(x + 1.3, y + 2.2);
    ctx.rotate(p.angle + Math.PI / 2);
    ctx.fillStyle = "rgba(20,28,34,0.31)";
    ctx.beginPath();
    ctx.ellipse(0, 0, 8.2, 4.1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Pin head shadow
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(p.angle + Math.PI / 2);

    const headGrad = ctx.createLinearGradient(0, -7, 0, 7);
    headGrad.addColorStop(0, "#6195b5");
    headGrad.addColorStop(0.28, "#2c6d96");
    headGrad.addColorStop(0.72, "#174d76");
    headGrad.addColorStop(1, "#0d3155");

    ctx.fillStyle = headGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, 7.6, 5.1, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pin highlight
    ctx.strokeStyle = "rgba(165,208,226,0.62)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.ellipse(-0.7, -0.7, 5.3, 2.7, -0.15, 3.45, 5.65);
    ctx.stroke();

    // Narrow flat tip showing guide line
    ctx.fillStyle = "#174869";
    ctx.fillRect(0, 0.5, 10.8, 1.35);

    // Tiny glossy reflection
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.beginPath();
    ctx.ellipse(-2.5, -2.5, 1.4, 0.75, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // A few very faint pin edge glints
  ctx.strokeStyle = "rgba(255,255,255,0.28)";
  ctx.lineWidth = 0.55;
  ctx.beginPath();
  for (let i = 0; i < 21; i++) {
    const p = pins[i];
    const x = 257 + Math.cos(p.angle) * p.radius;
    const y = 256 + Math.sin(p.angle) * p.radius;
    ctx.moveTo(x - Math.cos(p.angle) * 7.3, y - Math.sin(p.angle) * 7.3);
    if (i === 0) ctx.moveTo(x + Math.cos(p.angle) * 7.3, y + Math.sin(p.angle) * 7.3);
  }
  ctx.stroke();
}