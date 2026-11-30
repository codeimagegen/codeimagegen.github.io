async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, devicePixelRatio || 1));
  canvas.width = canvas.height = 512 * dpr;
  canvas.style.width = canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const TAU = Math.PI * 2;
  const W = 512, H = 512;
  const CX = 256, CY = 256;

  function noise(x, y, amount = 1) {
    const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    return (n - Math.floor(n)) * amount;
  }

  // Warm paper / cork board background
  const bg = ctx.createRadialGradient(248, 220, 20, 256, 256, 410);
  bg.addColorStop(0, "#eee3ca");
  bg.addColorStop(.55, "#e3d1b0");
  bg.addColorStop(1, "#b99e77");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.globalAlpha = .16;
  for (let y = 0; y < H; y += 3) {
    for (let x = 0; x < W; x += 3) {
      const n = noise(x * .032, y * .032, .9);
      const r = 70 + Math.floor(n * 80);
      ctx.fillStyle = `rgb(${r},${r - 15},${r - 42})`;
      ctx.fillRect(x + noise(x, y, 2), y + noise(y, x, 2), 1.5, 1.5);
    }
  }
  ctx.globalAlpha = 1;

  // faint circular grain and vignette
  ctx.strokeStyle = "rgba(104,75,42,.055)";
  ctx.lineWidth = 1;
  for (let r = 34; r < 285; r += 17) {
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, TAU);
    ctx.stroke();
  }

  const vignette = ctx.createRadialGradient(256, 256, 160, 256, 256, 370);
  vignette.addColorStop(0, "rgba(255,255,255,0)");
  vignette.addColorStop(1, "rgba(53,35,18,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  const startAngle = -.32;
  const turns = 3;
  const a0 = startAngle;
  const a1 = startAngle + TAU * turns;
  const radius = t => 43 + (43 + 168) * t;

  // soft guide shadow
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= 800; i++) {
    const t = i / 800;
    const a = a0 + (a1 - a0) * t;
    const r = radius(t);
    const x = CX + Math.cos(a) * r;
    const y = CY + Math.sin(a) * r;
    if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = "rgba(55,43,30,.22)";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.filter = "blur(4px)";
  ctx.stroke();
  ctx.restore();

  // thin metallic guide spiral
  ctx.beginPath();
  for (let i = 0; i <= 800; i++) {
    const t = i / 800;
    const a = a0 + (a1 - a0) * t;
    const r = radius(t);
    const x = CX + Math.cos(a) * r;
    const y = CY + Math.sin(a) * r;
    if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = "rgba(89,83,73,.78)";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.save();
  ctx.translate(-.65, -1.1);
  ctx.beginPath();
  for (let i = 0; i <= 800; i++) {
    const t = i / 800;
    const a = a0 + (a1 - a0) * t;
    const r = radius(t);
    const x = CX + Math.cos(a) * r;
    const y = CY + Math.sin(a) * r;
    if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = "rgba(255,255,255,.72)";
  ctx.lineWidth = .65;
  ctx.stroke();
  ctx.restore();

  function pin(x, y, s, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);

    // cast shadow
    ctx.save();
    ctx.translate(4.5, 5.2);
    ctx.beginPath();
    ctx.ellipse(0, 0, s * .84, s * .56, 0, 0, TAU);
    ctx.fillStyle = "rgba(38,29,24,.28)";
    ctx.filter = "blur(2.7px)";
    ctx.fill();
    ctx.restore();

    // tiny lower pin head rim
    const rim = ctx.createRadialGradient(-s*.25, -s*.34, s*.08, 0, 0, s*1.12);
    rim.addColorStop(0, "#29b9ee");
    rim.addColorStop(.26, "#087bc4");
    rim.addColorStop(.68, "#07559d");
    rim.addColorStop(1, "#06366f");
    ctx.beginPath();
    ctx.arc(0, 0, s, 0, TAU);
    ctx.fillStyle = rim;
    ctx.fill();

    ctx.strokeStyle = "rgba(0,28,70,.8)";
    ctx.lineWidth = .9;
    ctx.stroke();

    const gloss = ctx.createRadialGradient(-s*.34, -s*.43, .2, -s*.25, -s*.3, s*.72);
    gloss.addColorStop(0, "rgba(255,255,255,.96)");
    gloss.addColorStop(.12, "rgba(180,239,255,.72)");
    gloss.addColorStop(.4, "rgba(255,255,255,.12)");
    gloss.addColorStop(1, "rgba(255,255,255,0)");
    ctx.beginPath();
    ctx.arc(0, 0, s*.91, 0, TAU);
    ctx.fillStyle = gloss;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(-s*.15, -s*.12, s*.14, 0, TAU);
    ctx.fillStyle = "rgba(220,250,255,.72)";
    ctx.fill();

    ctx.restore();
  }

  // exactly 21 separate pins: 7 per full turn, exactly 3 turns
  const positions = [];
  for (let turn = 0; turn < 3; turn++) {
    for (let k = 0; k < 7; k++) {
      const index = turn * 7 + k;
      const t = (turn + (k + .5) / 7) / turns;
      const a = a0 + (a1 - a0) * t;
      const r = radius(t);
      const x = CX + Math.cos(a) * r;
      const y = CY + Math.sin(a) * r;
      positions.push({ x, y, a });
      pin(x, y, index < 7 ? 5.3 : index < 14 ? 5.0 : 4.8, a);
    }
  }
}