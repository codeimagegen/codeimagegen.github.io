async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");

  // Seeded random for repeatable patina texture
  let seed = 1776;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // ---------- Sky: dusk gradient ----------
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#0b1a33");
  sky.addColorStop(0.45, "#2d4f7a");
  sky.addColorStop(0.8, "#c9a27a");
  sky.addColorStop(1, "#f2c48d");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 330);

  // Stars
  for (let i = 0; i < 90; i++) {
    const x = rnd() * 512;
    const y = rnd() * 150;
    const a = 0.3 + rnd() * 0.7;
    ctx.fillStyle = `rgba(255,255,240,${a})`;
    ctx.beginPath();
    ctx.arc(x, y, rnd() * 1.2 + 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // ---------- Water ----------
  const water = ctx.createLinearGradient(0, 470, 0, 512);
  water.addColorStop(0, "#2e4a63");
  water.addColorStop(1, "#0d1c2b");
  ctx.fillStyle = water;
  ctx.fillRect(0, 470, 512, 42);

  // Water ripples
  ctx.strokeStyle = "rgba(255,220,170,0.25)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 26; i++) {
    const y = 478 + rnd() * 32;
    const x = rnd() * 512;
    const w = 20 + rnd() * 60;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.stroke();
  }

  // Distant shoreline
  ctx.fillStyle = "#1a2530";
  ctx.beginPath();
  ctx.moveTo(0, 468);
  ctx.lineTo(90, 462);
  ctx.lineTo(160, 466);
  ctx.lineTo(512, 470);
  ctx.lineTo(512, 480);
  ctx.lineTo(0, 480);
  ctx.closePath();
  ctx.fill();

  // ---------- Pedestal ----------
  const stone = ctx.createLinearGradient(196, 0, 318, 0);
  stone.addColorStop(0, "#8a8377");
  stone.addColorStop(0.5, "#b9b1a2");
  stone.addColorStop(1, "#6d675d");

  // Main pedestal
  ctx.fillStyle = stone;
  ctx.fillRect(200, 372, 112, 90);
  // Top cornice
  ctx.fillStyle = "#a59d8e";
  ctx.fillRect(192, 364, 128, 10);
  // Base steps
  ctx.fillStyle = "#9b9385";
  ctx.fillRect(184, 452, 144, 12);
  ctx.fillStyle = "#7f786b";
  ctx.fillRect(172, 462, 168, 12);
  ctx.fillStyle = "#5f5a50";
  ctx.fillRect(162, 472, 188, 8);

  // Stone block lines
  ctx.strokeStyle = "rgba(40,35,30,0.35)";
  ctx.lineWidth = 1;
  for (let y = 386; y < 452; y += 16) {
    ctx.beginPath();
    ctx.moveTo(200, y);
    ctx.lineTo(312, y);
    ctx.stroke();
  }
  for (let x = 228; x < 312; x += 28) {
    ctx.beginPath();
    ctx.moveTo(x, 372);
    ctx.lineTo(x, 462);
    ctx.stroke();
  }

  // Weathering noise on stone
  for (let i = 0; i < 300; i++) {
    ctx.fillStyle = `rgba(30,25,20,${rnd() * 0.18})`;
    ctx.fillRect(200 + rnd() * 112, 372 + rnd() * 90, 1.5, 1.5);
  }

  // ---------- Statue helpers ----------
  const verdigris = (x0, x1) => {
    const g = ctx.createLinearGradient(x0, 0, x1, 0);
    g.addColorStop(0, "#2f6e5c");
    g.addColorStop(0.35, "#5fa38b");
    g.addColorStop(0.6, "#8fc7ae");
    g.addColorStop(0.85, "#4a8a74");
    g.addColorStop(1, "#24574a");
    return g;
  };

  // ---------- Robe / body ----------
  ctx.beginPath();
  ctx.moveTo(224, 188); // left shoulder
  ctx.quadraticCurveTo(256, 176, 290, 188); // neckline/shoulder top
  ctx.quadraticCurveTo(302, 230, 312, 290);
  ctx.quadraticCurveTo(322, 340, 330, 372); // right hem
  ctx.lineTo(186, 372);
  ctx.quadraticCurveTo(194, 340, 202, 290);
  ctx.quadraticCurveTo(210, 230, 224, 188);
  ctx.closePath();
  ctx.fillStyle = verdigris(186, 330);
  ctx.fill();

  // Drapery folds
  ctx.lineWidth = 2;
  const folds = [
    [225, 200, 214, 360, 0.35],
    [240, 196, 232, 366, 0.3],
    [256, 190, 256, 372, 0.25],
    [272, 196, 280, 366, 0.3],
    [288, 200, 298, 360, 0.35],
  ];
  folds.forEach(([x1, y1, x2, y2, a]) => {
    ctx.strokeStyle = `rgba(20,60,50,${a})`;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.bezierCurveTo(x1 + 6, y1 + 60, x2 - 6, y2 - 60, x2, y2);
    ctx.stroke();
    ctx.strokeStyle = `rgba(190,235,215,${a * 0.5})`;
    ctx.beginPath();
    ctx.moveTo(x1 + 3, y1);
    ctx.bezierCurveTo(x1 + 9, y1 + 60, x2 - 3, y2 - 60, x2 + 3, y2);
    ctx.stroke();
  });

  // Stola belt line
  ctx.strokeStyle = "rgba(20,55,45,0.5)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(206, 262);
  ctx.quadraticCurveTo(256, 270, 310, 262);
  ctx.stroke();

  // ---------- Tablet arm (statue's left, viewer's right) ----------
  ctx.fillStyle = verdigris(270, 306);
  ctx.beginPath();
  ctx.moveTo(282, 192);
  ctx.quadraticCurveTo(300, 210, 296, 240);
  ctx.lineTo(288, 252);
  ctx.lineTo(282, 246);
  ctx.quadraticCurveTo(284, 214, 270, 198);
  ctx.closePath();
  ctx.fill();

  // Tablet
  ctx.save();
  ctx.translate(278, 262);
  ctx.rotate(-0.08);
  ctx.fillStyle = "#3e8270";
  ctx.fillRect(-24, -34, 48, 66);
  ctx.strokeStyle = "#8fcdb4";
  ctx.lineWidth = 2;
  ctx.strokeRect(-24, -34, 48, 66);
  ctx.strokeStyle = "rgba(200,240,225,0.55)";
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 6; i++) {
    const w = 30 - (i % 2) * 6;
    ctx.beginPath();
    ctx.moveTo(-w / 2, -22 + i * 9);
    ctx.lineTo(w / 2, -22 + i * 9);
    ctx.stroke();
  }
  ctx.restore();

  // ---------- Torch arm (statue's right, viewer's left) ----------
  ctx.fillStyle = verdigris(180, 232);
  ctx.beginPath();
  ctx.moveTo(228, 192);
  ctx.quadraticCurveTo(206, 160, 200, 120);
  ctx.lineTo(188, 92);
  ctx.lineTo(198, 88);
  ctx.lineTo(214, 112);
  ctx.quadraticCurveTo(222, 150, 240, 188);
  ctx.closePath();
  ctx.fill();

  // Upper arm/shoulder mass
  ctx.beginPath();
  ctx.ellipse(232, 190, 16, 14, 0, 0, Math.PI * 2);
  ctx.fillStyle = verdigris(216, 250);
  ctx.fill();

  // Torch handle
  ctx.fillStyle = "#c69a4a";
  ctx.beginPath();
  ctx.moveTo(190, 96);
  ctx.lineTo(196, 86);
  ctx.lineTo(206, 100);
  ctx.lineTo(200, 108);
  ctx.closePath();
  ctx.fill();

  // Torch flame glow
  const glow = ctx.createRadialGradient(198, 62, 4, 198, 62, 90);
  glow.addColorStop(0, "rgba(255,240,180,0.95)");
  glow.addColorStop(0.25, "rgba(255,190,90,0.55)");
  glow.addColorStop(0.6, "rgba(255,150,60,0.15)");
  glow.addColorStop(1, "rgba(255,150,60,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(100, 0, 200, 150);

  // Flame
  const flame = ctx.createRadialGradient(198, 72, 2, 198, 72, 18);
  flame.addColorStop(0, "#fffbe0");
  flame.addColorStop(0.4, "#ffd466");
  flame.addColorStop(1, "rgba(255,120,40,0)");
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.moveTo(186, 88);
  ctx.quadraticCurveTo(190, 60, 198, 44);
  ctx.quadraticCurveTo(204, 62, 210, 88);
  ctx.quadraticCurveTo(198, 96, 186, 88);
  ctx.closePath();
  ctx.fill();

  // Gold leaf flame accents
  ctx.fillStyle = "rgba(255,230,150,0.9)";
  ctx.beginPath();
  ctx.ellipse(198, 74, 5, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // ---------- Neck & head ----------
  ctx.fillStyle = verdigris(230, 282);
  ctx.beginPath();
  ctx.moveTo(244, 180);
  ctx.lineTo(268, 180);
  ctx.lineTo(270, 192);
  ctx.lineTo(242, 192);
  ctx.closePath();
  ctx.fill();

  const head = ctx.createRadialGradient(250, 150, 4, 256, 152, 24);
  head.addColorStop(0, "#b8e6d2");
  head.addColorStop(0.5, "#6fb29a");
  head.addColorStop(1, "#2f6e5c");
  ctx.fillStyle = head;
  ctx.beginPath();
  ctx.ellipse(256, 152, 20, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  // Profile hint: nose and brow shading
  ctx.fillStyle = "rgba(30,80,65,0.45)";
  ctx.beginPath();
  ctx.moveTo(270, 148);
  ctx.lineTo(278, 160);
  ctx.lineTo(270, 161);
  ctx.closePath();
  ctx.fill();

  // Hair / ridges under crown
  ctx.strokeStyle = "rgba(30,80,65,0.4)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(238 + i * 4, 136);
    ctx.quadraticCurveTo(232, 152, 240 + i * 3, 172);
    ctx.stroke();
  }

  // ---------- Crown with seven rays ----------
  const crownY = 128;
  ctx.fillStyle = verdigris(236, 276);
  ctx.beginPath();
  ctx.moveTo(234, crownY + 6);
  ctx.quadraticCurveTo(256, crownY - 4, 278, crownY + 6);
  ctx.lineTo(276, crownY + 14);
  ctx.quadraticCurveTo(256, crownY + 8, 236, crownY + 14);
  ctx.closePath();
  ctx.fill();

  for (let i = 0; i < 7; i++) {
    const angle = Math.PI + (i + 0.5) * (Math.PI / 7) * 1.0;
    const a = -Math.PI / 2 + (i - 3) * 0.36;
    const baseX = 256 + Math.cos(a) * 18;
    const baseY = crownY + 4 + Math.sin(a) * 6;
    const tipX = 256 + Math.cos(a) * 44;
    const tipY = crownY + 4 + Math.sin(a) * 36;
    const px = Math.cos(a + Math.PI / 2) * 3.5;
    const py = Math.sin(a + Math.PI / 2) * 3.5;

    ctx.fillStyle = "#6fb29a";
    ctx.beginPath();
    ctx.moveTo(baseX + px, baseY + py);
    ctx.lineTo(tipX, tipY);
    ctx.lineTo(baseX - px, baseY - py);
    ctx.closePath();
    ctx.fill();

    // Ray glow
    ctx.fillStyle = "rgba(255,245,200,0.9)";
    ctx.beginPath();
    ctx.arc(tipX, tipY, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Crown glow
  const crownGlow = ctx.createRadialGradient(256, crownY, 10, 256, crownY, 60);
  crownGlow.addColorStop(0, "rgba(255,250,220,0.35)");
  crownGlow.addColorStop(1, "rgba(255,250,220,0)");
  ctx.fillStyle = crownGlow;
  ctx.beginPath();
  ctx.arc(256, crownY, 60, 0, Math.PI * 2);
  ctx.fill();

  // ---------- Tablet tablet top / feet ----------
  ctx.fillStyle = "#2a5a4c";
  ctx.beginPath();
  ctx.moveTo(240, 362);
  ctx.lineTo(272, 362);
  ctx.lineTo(274, 374);
  ctx.lineTo(238, 374);
  ctx.closePath();
  ctx.fill();

  // Sandal hint
  ctx.fillStyle = "#3d7d6a";
  ctx.beginPath();
  ctx.ellipse(252, 372, 10, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // ---------- Verdigris patina speckling over statue ----------
  for (let i = 0; i < 500; i++) {
    const x = 186 + rnd() * 150;
    const y = 90 + rnd() * 280;
    ctx.fillStyle = rnd() > 0.5
      ? `rgba(160,220,195,${rnd() * 0.25})`
      : `rgba(30,80,65,${rnd() * 0.25})`;
    ctx.fillRect(x, y, 1.2, 1.2);
  }

  // ---------- Reflection in water ----------
  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.translate(0, 952);
  ctx.scale(1, -1);
  ctx.drawImage(canvas, 0, 0, 512, 476, 0, 0, 512, 476);
  ctx.restore();

  // Water shimmer over reflection
  const shimmer = ctx.createLinearGradient(0, 476, 0, 512);
  shimmer.addColorStop(0, "rgba(13,28,43,0.55)");
  shimmer.addColorStop(1, "rgba(13,28,43,0.85)");
  ctx.fillStyle = shimmer;
  ctx.fillRect(0, 476, 512, 36);

  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(255,210,150,${rnd() * 0.25})`;
    ctx.fillRect(rnd() * 512, 478 + rnd() * 32, 6 + rnd() * 14, 1);
  }

  // ---------- Final atmospheric vignette ----------
  const vig = ctx.createRadialGradient(256, 256, 180, 256, 256, 380);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(0,0,0,0.45)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);
}