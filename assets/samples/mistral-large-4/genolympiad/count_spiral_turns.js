async function render(stage) {
  const S = 512;
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.innerHTML = "";

  const cv = document.createElement("canvas");
  cv.width = S;
  cv.height = S;
  cv.style.width = "100%";
  cv.style.height = "100%";
  cv.style.display = "block";
  stage.appendChild(cv);

  const ctx = cv.getContext("2d");
  const cx = S / 2, cy = S / 2;
  const TAU = Math.PI * 2;
  const TURNS = 3;
  const PER_TURN = 7;
  const TOTAL = TURNS * PER_TURN;
  const r0 = 25, r1 = 215;

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  ctx.fillStyle = "#15181d";
  ctx.fillRect(0, 0, S, S);

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.62)";
  ctx.shadowBlur = 34;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 12;
  rr(14, 12, S - 28, S - 24, 26);
  const wood = ctx.createLinearGradient(0, 0, S, S);
  wood.addColorStop(0, "#c99a6d");
  wood.addColorStop(.45, "#b98357");
  wood.addColorStop(1, "#8f6142");
  ctx.fillStyle = wood;
  ctx.fill();
  ctx.restore();

  for (let i = 0; i < 90; i++) {
    const x = 14 + Math.random() * (S - 28);
    const y = 12 + Math.random() * (S - 24);
    const r = 18 + Math.random() * 70;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const a = 0.025 + Math.random() * 0.045;
    g.addColorStop(0, `rgba(${Math.random() > .5 ? "255,225,190" : "70,45,28"},${a})`);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  const grain = document.createElement("canvas");
  grain.width = grain.height = 180;
  const gctx = grain.getContext("2d");
  const id = gctx.createImageData(180, 180);
  for (let i = 0; i < id.data.length; i += 4) {
    const v = 120 + Math.random() * 135 | 0;
    id.data[i] = v;
    id.data[i + 1] = v;
    id.data[i + 2] = v;
    id.data[i + 3] = 255;
  }
  gctx.putImageData(id, 0, 0);
  const pat = ctx.createPattern(grain, "repeat");
  ctx.save();
  rr(14, 12, S - 28, S - 24, 26);
  ctx.clip();
  ctx.globalAlpha = 0.055;
  ctx.fillStyle = pat;
  ctx.fillRect(0, 0, S, S);
  ctx.restore();

  const light = ctx.createRadialGradient(cx, cy - 55, 40, cx, cy, 360);
  light.addColorStop(0, "rgba(255,244,220,.16)");
  light.addColorStop(.55, "rgba(255,255,255,.04)");
  light.addColorStop(1, "rgba(0,0,0,.10)");
  ctx.save();
  rr(14, 12, S - 28, S - 24, 26);
  ctx.clip();
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, S, S);
  ctx.restore();

  const spiral = new Path2D();
  const STEPS = 900;
  for (let s = 0; s <= STEPS; s++) {
    const th = (s / STEPS) * TURNS * TAU;
    const r = r0 + (r1 - r0) * (s / STEPS);
    const x = cx + r * Math.cos(th);
    const y = cy + r * Math.sin(th);
    if (s === 0) spiral.moveTo(x, y); else spiral.lineTo(x, y);
  }

  ctx.save();
  rr(14, 12, S - 28, S - 24, 26);
  ctx.clip();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.save();
  ctx.translate(1.4, 2.1);
  ctx.strokeStyle = "rgba(28,17,9,.50)";
  ctx.lineWidth = 4.4;
  ctx.stroke(spiral);
  ctx.restore();

  ctx.save();
  ctx.translate(-0.9, -1.1);
  ctx.strokeStyle = "rgba(255,236,205,.20)";
  ctx.lineWidth = 1.2;
  ctx.stroke(spiral);
  ctx.restore();

  ctx.strokeStyle = "rgba(82,54,32,.92)";
  ctx.lineWidth = 2.0;
  ctx.stroke(spiral);

  const pins = [];
  for (let i = 0; i < TOTAL; i++) {
    const th = i * (TAU / PER_TURN);
    const t = th / (TURNS * TAU);
    const r = r0 + (r1 - r0) * t;
    pins.push({ x: cx + r * Math.cos(th), y: cy + r * Math.sin(th), i });
  }

  for (const p of pins) {
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,.30)";
    ctx.beginPath();
    ctx.ellipse(p.x + 3.2, p.y + 4.4, 15.5, 13.5, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  for (const p of pins) {
    const x = p.x, y = p.y;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.46)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetX = 5;
    ctx.shadowOffsetY = 7;
    ctx.fillStyle = "#08275c";
    ctx.beginPath();
    ctx.arc(x, y, 13.2, 0, TAU);
    ctx.fill();
    ctx.restore();

    const g = ctx.createRadialGradient(x - 4.5, y - 5.5, 1.2, x, y, 13.4);
    g.addColorStop(0, "#e7f6ff");
    g.addColorStop(.22, "#79bdff");
    g.addColorStop(.52, "#2478dd");
    g.addColorStop(.82, "#0d4aa6");
    g.addColorStop(1, "#062a68");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, 12.6, 0, TAU);
    ctx.fill();

    ctx.strokeStyle = "rgba(3,18,42,.55)";
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, 12.6, Math.PI * .08, Math.PI * .92);
    ctx.strokeStyle = "rgba(255,255,255,.20)";
    ctx.lineWidth = 1.0;
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(x - 4.4, y - 5.4);
    ctx.rotate(-0.65);
    ctx.fillStyle = "rgba(255,255,255,.88)";
    ctx.beginPath();
    ctx.ellipse(0, 0, 3.5, 2.1, 0, 0, TAU);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = "rgba(255,255,255,.45)";
    ctx.beginPath();
    ctx.arc(x + 3.2, y + 1.2, 1.0, 0, TAU);
    ctx.fill();
  }

  ctx.save();
  rr(14, 12, S - 28, S - 24, 26);
  ctx.clip();
  const glare = ctx.createLinearGradient(0, 0, S, S);
  glare.addColorStop(0, "rgba(255,255,255,.075)");
  glare.addColorStop(.35, "rgba(255,255,255,0)");
  glare.addColorStop(1, "rgba(0,0,0,.08)");
  ctx.fillStyle = glare;
  ctx.fillRect(0, 0, S, S);

  const vig = ctx.createRadialGradient(cx, cy, 150, cx, cy, 365);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(.78, "rgba(0,0,0,.10)");
  vig.addColorStop(1, "rgba(0,0,0,.34)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, S, S);

  ctx.globalAlpha = 0.035;
  ctx.fillStyle = pat;
  ctx.fillRect(0, 0, S, S);
  ctx.restore();
}