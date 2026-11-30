async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";

  const W = 512, H = 512;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");

  // Seeded random for repeatable results
  let seed = 1337;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const rr = (a, b) => a + (b - a) * rnd();
  const gauss = () => {
    let u = 0, v = 0;
    while (u === 0) u = rnd();
    while (v === 0) v = rnd();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };

  // ---------- SKY ----------
  const sky = ctx.createLinearGradient(0, 0, 0, 260);
  sky.addColorStop(0, "#7fa3c4");
  sky.addColorStop(0.55, "#c4d8e6");
  sky.addColorStop(1, "#eef4f8");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 260);

  // ---------- DISTANT HILLS ----------
  function ridge(baseY, amp, color, freq, phase) {
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 4) {
      const y =
        baseY -
        amp * (0.5 * Math.sin(x * freq + phase) +
          0.3 * Math.sin(x * freq * 2.3 + phase * 1.7) +
          0.2 * Math.sin(x * freq * 5.1 + phase * 0.4));
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }
  ridge(230, 38, "#a9bfd3", 0.021, 0.7);
  ridge(248, 22, "#d6e3ee", 0.035, 2.1);

  // ---------- SNOW GROUND ----------
  const ground = ctx.createLinearGradient(0, 245, 0, H);
  ground.addColorStop(0, "#e9f1f7");
  ground.addColorStop(0.5, "#f7fbff");
  ground.addColorStop(1, "#dfe9f1");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 245, W, H - 245);

  // Snow surface undulation: soft mounds
  for (let i = 0; i < 90; i++) {
    const x = rr(-20, W + 20);
    const y = rr(255, H);
    const r = rr(10, 40) * (0.5 + (y - 245) / 300);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "rgba(255,255,255,0.55)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.8, r * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Blue-gray shadow hollows
  for (let i = 0; i < 260; i++) {
    const x = rr(0, W);
    const y = rr(260, H);
    const r = rr(2, 9);
    ctx.fillStyle = `rgba(120,145,170,${rr(0.05, 0.18)})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.6, r * 0.5, rr(-0.2, 0.2), 0, Math.PI * 2);
    ctx.fill();
  }

  // Sparkle grains
  for (let i = 0; i < 900; i++) {
    const x = rr(0, W);
    const y = rr(255, H);
    ctx.fillStyle = `rgba(255,255,255,${rr(0.5, 1)})`;
    ctx.fillRect(x, y, rr(0.8, 2), rr(0.8, 1.5));
  }

  // ---------- FOX SHADOW ----------
  ctx.save();
  ctx.filter = "blur(5px)";
  ctx.fillStyle = "rgba(60,80,105,0.35)";
  ctx.beginPath();
  ctx.ellipse(262, 398, 120, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // ---------- FOX GEOMETRY ----------
  // Tail path (bushy, sweeping back-left)
  function tailPath() {
    ctx.moveTo(180, 298);
    ctx.bezierCurveTo(140, 258, 78, 262, 40, 300);
    ctx.bezierCurveTo(30, 312, 36, 330, 58, 332);
    ctx.bezierCurveTo(95, 336, 140, 330, 180, 326);
    ctx.closePath();
  }

  function bodyPath() {
    ctx.moveTo(165, 300);
    ctx.bezierCurveTo(172, 256, 240, 240, 298, 252);
    ctx.bezierCurveTo(325, 256, 340, 262, 352, 276);
    ctx.bezierCurveTo(356, 300, 340, 322, 305, 330);
    ctx.bezierCurveTo(260, 340, 200, 336, 172, 328);
    ctx.bezierCurveTo(160, 322, 158, 310, 165, 300);
    ctx.closePath();
  }

  function headPath() {
    ctx.moveTo(318, 238);
    ctx.bezierCurveTo(330, 212, 372, 210, 384, 232);
    ctx.bezierCurveTo(396, 244, 404, 256, 400, 265);
    ctx.quadraticCurveTo(388, 272, 366, 268);
    ctx.bezierCurveTo(345, 276, 326, 268, 316, 256);
    ctx.closePath();
  }

  function legPath(x, yTop, yBot, w) {
    const r = w / 2;
    ctx.moveTo(x, yTop);
    ctx.lineTo(x + w, yTop);
    ctx.lineTo(x + w - 1, yBot - r);
    ctx.quadraticCurveTo(x + w - 1, yBot, x + r, yBot);
    ctx.quadraticCurveTo(x - 1, yBot, x, yBot - r);
    ctx.closePath();
  }

  function allFoxPath() {
    tailPath();
    bodyPath();
    headPath();
    legPath(184, 318, 392, 14);
    legPath(204, 322, 394, 14);
    legPath(292, 322, 394, 14);
    legPath(314, 318, 392, 14);
  }

  // ---------- TAIL ----------
  ctx.save();
  ctx.beginPath();
  tailPath();
  const tailGrad = ctx.createLinearGradient(40, 280, 180, 330);
  tailGrad.addColorStop(0, "#f4f2ee");
  tailGrad.addColorStop(0.6, "#e4e3e0");
  tailGrad.addColorStop(1, "#b9bec6");
  ctx.fillStyle = tailGrad;
  ctx.fill();
  ctx.clip();
  for (let i = 0; i < 900; i++) {
    const x = rr(35, 185), y = rr(255, 340);
    const len = rr(6, 14), ang = rr(-0.6, 0.6) + Math.PI * 0.95;
    ctx.strokeStyle = rnd() > 0.5 ? "rgba(255,255,255,0.8)" : "rgba(150,158,170,0.45)";
    ctx.lineWidth = rr(0.6, 1.4);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(ang) * len * 0.5, y + 2, x + Math.cos(ang) * len, y + Math.sin(ang) * len * 0.3 + 3);
    ctx.stroke();
  }
  ctx.restore();

  // White tail tip
  ctx.save();
  ctx.beginPath();
  tailPath();
  ctx.clip();
  const tip = ctx.createRadialGradient(46, 308, 2, 46, 308, 22);
  tip.addColorStop(0, "#ffffff");
  tip.addColorStop(0.8, "#ffffff");
  tip.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = tip;
  ctx.fillRect(20, 280, 50, 60);
  ctx.restore();

  // ---------- LEGS ----------
  const legs = [
    [184, 318, 392, 14],
    [204, 322, 394, 14],
    [292, 322, 394, 14],
    [314, 318, 392, 14],
  ];
  for (const [x, t, b, w] of legs) {
    ctx.save();
    ctx.beginPath();
    legPath(x, t, b, w);
    const lg = ctx.createLinearGradient(x, t, x + w, t);
    lg.addColorStop(0, "#d9dde3");
    lg.addColorStop(0.5, "#f5f6f7");
    lg.addColorStop(1, "#aab2bc");
    ctx.fillStyle = lg;
    ctx.fill();
    ctx.clip();
    for (let i = 0; i < 60; i++) {
      const px = rr(x - 1, x + w + 1), py = rr(t, b);
      ctx.strokeStyle = "rgba(140,148,160,0.35)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + rr(-1, 1), py + rr(3, 6));
      ctx.stroke();
    }
    ctx.restore();

    // Dark paw pads
    ctx.fillStyle = "#3b3f46";
    ctx.beginPath();
    ctx.ellipse(x + w / 2, b - 1, w / 2 + 2, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.ellipse(x + w / 2, b - 3, w / 2 + 3, 3, 0, Math.PI, 0);
    ctx.fill();
  }

  // ---------- BODY + HEAD BASE ----------
  ctx.save();
  ctx.beginPath();
  bodyPath();
  headPath();
  const bodyGrad = ctx.createLinearGradient(0, 240, 0, 340);
  bodyGrad.addColorStop(0, "#fbfaf7");
  bodyGrad.addColorStop(0.45, "#eeede9");
  bodyGrad.addColorStop(0.8, "#cfd3d8");
  bodyGrad.addColorStop(1, "#9ca5af");
  ctx.fillStyle = bodyGrad;
  ctx.fill();

  // Fur texture clipped to body/head
  ctx.clip();
  for (let i = 0; i < 3800; i++) {
    const x = rr(155, 405), y = rr(205, 345);
    const len = rr(5, 12);
    const ang = Math.PI * 0.5 + rr(-0.5, 0.5) + gauss() * 0.15;
    const light = rnd() > 0.45;
    ctx.strokeStyle = light
      ? `rgba(255,255,255,${rr(0.5, 0.95)})`
      : `rgba(130,140,152,${rr(0.2, 0.45)})`;
    ctx.lineWidth = rr(0.6, 1.5);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(ang + 0.3) * len * 0.5, y + Math.sin(ang) * len * 0.5,
      x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.stroke();
  }

  // Soft belly/underside shadow
  const belly = ctx.createLinearGradient(0, 315, 0, 345);
  belly.addColorStop(0, "rgba(120,130,145,0)");
  belly.addColorStop(1, "rgba(120,130,145,0.45)");
  ctx.fillStyle = belly;
  ctx.fillRect(150, 315, 220, 40);

  // Warm cream chest/cheek highlight
  const chest = ctx.createRadialGradient(340, 275, 4, 340, 275, 40);
  chest.addColorStop(0, "rgba(255,250,240,0.9)");
  chest.addColorStop(1, "rgba(255,250,240,0)");
  ctx.fillStyle = chest;
  ctx.fillRect(300, 240, 90, 70);

  // Back shading (light from upper-left)
  const topShade = ctx.createLinearGradient(0, 235, 0, 290);
  topShade.addColorStop(0, "rgba(255,255,255,0)");
  topShade.addColorStop(1, "rgba(160,170,182,0.15)");
  ctx.fillStyle = topShade;
  ctx.fillRect(150, 230, 220, 70);
  ctx.restore();

  // ---------- EARS ----------
  function ear(pts, tip) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    ctx.lineTo(pts[1][0], pts[1][1]);
    ctx.lineTo(pts[2][0], pts[2][1]);
    ctx.quadraticCurveTo(pts[2][0] + 4, pts[2][1] + 8, pts[0][0] + 6, pts[0][1] + 6);
    ctx.closePath();
    const eg = ctx.createLinearGradient(pts[1][0], pts[1][1], pts[0][0], pts[0][1]);
    eg.addColorStop(0, "#5b626d");
    eg.addColorStop(0.6, "#8d96a2");
    eg.addColorStop(1, "#e6e9ec");
    ctx.fillStyle = eg;
    ctx.fill();
    ctx.restore();
  }
  ear([[330, 226], [332, 190], [352, 220]]);
  ear([[356, 222], [366, 186], [380, 226]]);

  // Inner ear
  ctx.fillStyle = "rgba(235,225,220,0.7)";
  ctx.beginPath();
  ctx.moveTo(338, 218); ctx.lineTo(334, 199); ctx.lineTo(346, 216); ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(361, 220); ctx.lineTo(367, 197); ctx.lineTo(375, 222); ctx.closePath();
  ctx.fill();

  // ---------- FACE ----------
  // Dark nose
  ctx.fillStyle = "#1d1f23";
  ctx.beginPath();
  ctx.ellipse(399, 262, 5.5, 4.5, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.beginPath();
  ctx.ellipse(397, 260, 2, 1.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Mouth line
  ctx.strokeStyle = "rgba(40,40,45,0.7)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(396, 268);
  ctx.quadraticCurveTo(384, 272, 368, 268);
  ctx.stroke();

  // Eye
  ctx.fillStyle = "#15171b";
  ctx.beginPath();
  ctx.ellipse(373, 247, 4.2, 2.8, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.beginPath();
  ctx.arc(374.4, 246.2, 0.9, 0, Math.PI * 2);
  ctx.fill();

  // Dark eye-line accent
  ctx.strokeStyle = "rgba(70,75,85,0.5)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(360, 243);
  ctx.quadraticCurveTo(372, 240, 386, 246);
  ctx.stroke();

  // Whisker dots
  ctx.fillStyle = "rgba(60,60,65,0.6)";
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(404 + rr(-2, 3), 258 + i * 1.2, 0.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Shoulder/body edge darkening for form
  ctx.save();
  ctx.beginPath();
  bodyPath();
  ctx.clip();
  const edge = ctx.createRadialGradient(260, 290, 60, 260, 290, 110);
  edge.addColorStop(0, "rgba(0,0,0,0)");
  edge.addColorStop(1, "rgba(90,100,115,0.25)");
  ctx.fillStyle = edge;
  ctx.fillRect(140, 230, 230, 120);
  ctx.restore();

  // ---------- CONTACT SHADOWS UNDER PAWS ----------
  for (const [x] of legs) {
    ctx.save();
    ctx.filter = "blur(2px)";
    ctx.fillStyle = "rgba(55,75,100,0.35)";
    ctx.beginPath();
    ctx.ellipse(x + 7, 397, 9, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ---------- FOOTPRINTS ----------
  for (let i = 0; i < 6; i++) {
    const x = 80 + i * 28 + rr(-3, 3);
    const y = 440 + (i % 2) * 6;
    ctx.fillStyle = "rgba(120,140,165,0.28)";
    ctx.beginPath();
    ctx.ellipse(x, y, 5, 3.4, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.beginPath();
    ctx.ellipse(x + 0.5, y + 1, 4.6, 2.6, 0.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // ---------- FALLING SNOW ----------
  for (let i = 0; i < 260; i++) {
    const x = rr(0, W), y = rr(0, H);
    const r = rr(0.6, 2.6);
    const a = rr(0.35, 0.95);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2);
    g.addColorStop(0, `rgba(255,255,255,${a})`);
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Snow settled on fox back
  for (let i = 0; i < 40; i++) {
    const x = rr(190, 330), y = rr(248, 262) + gauss() * 2;
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.beginPath();
    ctx.ellipse(x, y, rr(1.5, 3.5), rr(0.8, 1.6), 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // ---------- SUBTLE VIGNETTE & LIGHT ----------
  const vig = ctx.createRadialGradient(W / 2, H * 0.45, W * 0.3, W / 2, H / 2, W * 0.75);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(60,80,105,0.18)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  // Cool ambient haze at horizon
  const haze = ctx.createLinearGradient(0, 220, 0, 270);
  haze.addColorStop(0, "rgba(230,240,248,0)");
  haze.addColorStop(0.5, "rgba(230,240,248,0.25)");
  haze.addColorStop(1, "rgba(230,240,248,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 220, W, 50);

  return canvas;
}