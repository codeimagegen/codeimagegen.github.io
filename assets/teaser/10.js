async function render(stage) {
  const canvas = document.createElement("canvas");
  const W = 512, H = 512, dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 928374;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Starry space background
  const bg = ctx.createRadialGradient(256, 250, 40, 256, 250, 390);
  bg.addColorStop(0, "#10192d");
  bg.addColorStop(0.55, "#070d1d");
  bg.addColorStop(1, "#02050d");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 220; i++) {
    const x = rnd() * W, y = rnd() * H;
    const r = rnd() < 0.88 ? rnd() * 0.7 + 0.15 : rnd() * 1.35 + 0.5;
    const a = rnd() * 0.65 + 0.2;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${180 + rnd() * 60},${190 + rnd() * 50},255,${a})`;
    ctx.fill();
  }

  const cx = 256, cy = 256, R = 190;

  // Ambient planetary glow
  ctx.save();
  ctx.shadowColor = "rgba(255,130,40,.45)";
  ctx.shadowBlur = 28;
  ctx.beginPath();
  ctx.arc(cx, cy, R + 2, 0, Math.PI * 2);
  ctx.fillStyle = "#4a2418";
  ctx.fill();
  ctx.restore();

  // Outer atmosphere rim
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  const rim = ctx.createRadialGradient(cx - 45, cy - 55, 100, cx, cy, R);
  rim.addColorStop(0, "#f2c46a");
  rim.addColorStop(0.72, "#c87835");
  rim.addColorStop(1, "#542719");
  ctx.fillStyle = rim;
  ctx.fill();

  function circlePath(r) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
  }

  // Outer core
  circlePath(157);
  const outerCore = ctx.createRadialGradient(cx - 20, cy - 28, 8, cx, cy, 158);
  outerCore.addColorStop(0, "#ffd36a");
  outerCore.addColorStop(0.28, "#f58b2e");
  outerCore.addColorStop(0.72, "#d94d1e");
  outerCore.addColorStop(1, "#8e2418");
  ctx.fillStyle = outerCore;
  ctx.fill();

  // Mantle
  circlePath(111);
  const mantle = ctx.createRadialGradient(cx - 28, cy - 35, 10, cx, cy, 112);
  mantle.addColorStop(0, "#e76a27");
  mantle.addColorStop(0.45, "#b9361e");
  mantle.addColorStop(0.8, "#7d241c");
  mantle.addColorStop(1, "#4a1b19");
  ctx.fillStyle = mantle;
  ctx.fill();

  // Mantle convection swirls
  ctx.save();
  circlePath(110);
  ctx.clip();
  ctx.lineCap = "round";
  for (let i = 0; i < 42; i++) {
    const angle = rnd() * Math.PI * 2;
    const rr = 35 + rnd() * 72;
    const x = cx + Math.cos(angle) * rr;
    const y = cy + Math.sin(angle) * rr;
    const len = 10 + rnd() * 28;
    const curl = (rnd() - 0.5) * 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(
      x + Math.cos(angle + 1.5) * len * 0.35,
      y + Math.sin(angle + 1.5) * len * 0.35,
      x + Math.cos(angle + curl) * len,
      y + Math.sin(angle + curl) * len,
      x + Math.cos(angle + curl + 1.1) * len * 0.7,
      y + Math.sin(angle + curl + 1.1) * len * 0.7
    );
    ctx.strokeStyle = rnd() > 0.45
      ? `rgba(255,190,72,${0.22 + rnd() * 0.3})`
      : `rgba(72,15,18,${0.2 + rnd() * 0.28})`;
    ctx.lineWidth = 1 + rnd() * 2.5;
    ctx.stroke();
  }
  ctx.restore();

  // Inner core
  ctx.save();
  ctx.shadowColor = "rgba(255,220,110,.9)";
  ctx.shadowBlur = 22;
  circlePath(58);
  const core = ctx.createRadialGradient(cx - 12, cy - 18, 3, cx, cy, 60);
  core.addColorStop(0, "#fffef0");
  core.addColorStop(0.28, "#fff3a0");
  core.addColorStop(0.68, "#ffd34d");
  core.addColorStop(1, "#e88a20");
  ctx.fillStyle = core;
  ctx.fill();
  ctx.restore();

  // Core subtle crystalline streaks
  ctx.save();
  circlePath(55);
  ctx.clip();
  for (let i = 0; i < 22; i++) {
    const a = rnd() * Math.PI * 2;
    const r = rnd() * 43;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a + 0.8) * (5 + rnd() * 12), y + Math.sin(a + 0.8) * (5 + rnd() * 12));
    ctx.strokeStyle = `rgba(255,255,220,${0.25 + rnd() * 0.4})`;
    ctx.lineWidth = 0.7 + rnd();
    ctx.stroke();
  }
  ctx.restore();

  // Crust ring
  ctx.beginPath();
  ctx.arc(cx, cy, 190, 0, Math.PI * 2);
  ctx.arc(cx, cy, 169, 0, Math.PI * 2, true);
  ctx.fillStyle = "#174c67";
  ctx.fill("evenodd");

  // Ocean texture
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 188, 0, Math.PI * 2);
  ctx.arc(cx, cy, 170, 0, Math.PI * 2, true);
  ctx.clip("evenodd");
  for (let i = 0; i < 90; i++) {
    const a = rnd() * Math.PI * 2;
    const r = 171 + rnd() * 17;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * (2 + rnd() * 6), y + Math.sin(a) * (2 + rnd() * 6));
    ctx.strokeStyle = `rgba(105,190,207,${0.12 + rnd() * 0.2})`;
    ctx.lineWidth = 0.5 + rnd();
    ctx.stroke();
  }

  // Continents
  function landmass(points) {
    ctx.beginPath();
    ctx.moveTo(cx + points[0][0], cy + points[0][1]);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(cx + points[i][0], cy + points[i][1]);
    }
    ctx.closePath();
    const g = ctx.createLinearGradient(cx - 15, cy - 185, cx + 50, cy + 185);
    g.addColorStop(0, "#a89b58");
    g.addColorStop(0.45, "#718044");
    g.addColorStop(1, "#3f5938");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = "rgba(225,196,105,.55)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  landmass([[-160,-72],[-143,-88],[-121,-82],[-108,-66],[-116,-51],[-137,-43],[-151,-30],[-171,-35],[-180,-54]]);
  landmass([[126,-103],[148,-95],[166,-77],[157,-58],[137,-53],[126,-38],[105,-42],[111,-62],[96,-76],[101,-94]]);
  landmass([[-88,72],[-67,57],[-40,62],[-28,82],[-45,101],[-69,106],[-86,94]]);
  landmass([[66,66],[91,48],[116,57],[129,78],[115,98],[88,101],[72,88]]);
  landmass([[144,38],[166,25],[181,42],[175,60],[155,65],[140,55]]);

  // Mountain ranges
  function mountain(x, y, scale) {
    ctx.beginPath();
    ctx.moveTo(x - 8 * scale, y + 4 * scale);
    ctx.lineTo(x - 3 * scale, y - 7 * scale);
    ctx.lineTo(x, y);
    ctx.lineTo(x + 3 * scale, y - 9 * scale);
    ctx.lineTo(x + 9 * scale, y + 4 * scale);
    ctx.closePath();
    ctx.fillStyle = "#493d2d";
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - 3 * scale, y - 7 * scale);
    ctx.lineTo(x, y);
    ctx.lineTo(x - 1 * scale, y - 3 * scale);
    ctx.fillStyle = "#e4d9ae";
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + 3 * scale, y - 9 * scale);
    ctx.lineTo(x + 9 * scale, y + 4 * scale);
    ctx.lineTo(x + 2 * scale, y + 1 * scale);
    ctx.fillStyle = "#c7b879";
    ctx.fill();
  }
  mountain(-130, -60, 1.1);
  mountain(-122, -52, 0.8);
  mountain(128, -73, 0.9);
  mountain(140, -62, 0.8);
  mountain(-57, 72, 0.8);
  mountain(-46, 77, 0.7);
  mountain(88, 72, 0.8);

  // Ice caps
  ctx.fillStyle = "rgba(225,240,235,.8)";
  ctx.beginPath();
  ctx.ellipse(cx, cy - 178, 42, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx + 2, cy + 179, 47, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Thin layer boundary rings
  ctx.strokeStyle = "rgba(255,210,125,.55)";
  ctx.lineWidth = 1;
  circlePath(169); ctx.stroke();
  circlePath(111); ctx.stroke();
  circlePath(58); ctx.stroke();

  // Labels
  const labels = [
    { text: "INNER CORE", x: 91, y: 103, tx: 226, ty: 226, align: "right" },
    { text: "OUTER CORE", x: 76, y: 174, tx: 194, ty: 164, align: "right" },
    { text: "MANTLE", x: 83, y: 286, tx: 183, ty: 286, align: "right" },
    { text: "CRUST", x: 73, y: 365, tx: 198, ty: 348, align: "right" }
  ];

  ctx.font = "10px Arial, sans-serif";
  ctx.letterSpacing = "1px";
  for (const l of labels) {
    ctx.beginPath();
    ctx.moveTo(l.x, l.y);
    ctx.lineTo(l.tx, l.ty);
    ctx.strokeStyle = "rgba(210,225,235,.72)";
    ctx.lineWidth = 0.75;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(l.tx, l.ty, 2, 0, Math.PI * 2);
    ctx.fillStyle = "#f6d98d";
    ctx.fill();
    ctx.fillStyle = "#dce8ee";
    ctx.textAlign = l.align;
    ctx.fillText(l.text, l.x - 4, l.y + 3);
  }

  // Right-side small title
  ctx.font = "bold 11px Arial, sans-serif";
  ctx.fillStyle = "rgba(220,232,238,.8)";
  ctx.textAlign = "center";
  ctx.fillText("EARTH", 256, 29);
  ctx.font = "7px Arial, sans-serif";
  ctx.fillStyle = "rgba(180,205,218,.65)";
  ctx.fillText("INTERNAL STRUCTURE", 256, 40);
}