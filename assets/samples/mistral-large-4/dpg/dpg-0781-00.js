async function render(stage) {
  stage.innerHTML = "";
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  // ---------- room ----------
  const wall = ctx.createLinearGradient(0, 0, 0, 312);
  wall.addColorStop(0, "#f4efe7");
  wall.addColorStop(0.72, "#ddd4c7");
  wall.addColorStop(1, "#c9beb0");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 512, 312);

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 300, 512, 212);
  ctx.clip();
  const floor = ctx.createLinearGradient(0, 300, 0, 512);
  floor.addColorStop(0, "#8a5a36");
  floor.addColorStop(0.45, "#6f4526");
  floor.addColorStop(1, "#472a17");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 300, 512, 212);

  // perspective plank seams
  ctx.strokeStyle = "rgba(35,18,9,0.55)";
  ctx.lineWidth = 1.2;
  for (let i = -9; i <= 9; i++) {
    ctx.beginPath();
    ctx.moveTo(256 + i * 58, 512);
    ctx.lineTo(256 + i * 9, 300);
    ctx.stroke();
  }
  // board joints
  const ys = [318, 338, 362, 392, 428, 470, 512];
  for (let j = 0; j < ys.length; j++) {
    ctx.strokeStyle = `rgba(30,15,7,${0.18 + j * 0.055})`;
    ctx.lineWidth = 1 + j * 0.12;
    ctx.beginPath();
    ctx.moveTo(0, ys[j]);
    ctx.lineTo(512, ys[j]);
    ctx.stroke();
  }
  // deterministic grain
  ctx.lineWidth = 0.7;
  for (let i = 0; i < 130; i++) {
    const x = (i * 73.3) % 512;
    const y = 304 + ((i * 41.7) % 204);
    const len = 12 + ((i * 13) % 38);
    const bend = ((i * 7) % 9) - 4;
    ctx.strokeStyle = `rgba(${90 + (i % 40)},${55 + (i % 25)},28,${0.10 + (i % 5) * 0.025})`;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + bend, y + len * 0.5, x + bend * 1.7, y + len);
    ctx.stroke();
  }
  ctx.restore();

  // baseboard
  ctx.fillStyle = "#b7aa99";
  ctx.fillRect(0, 288, 512, 14);
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.fillRect(0, 300, 512, 3);

  // soft window/key light from upper left
  let light = ctx.createRadialGradient(120, 40, 20, 120, 40, 430);
  light.addColorStop(0, "rgba(255,244,220,0.42)");
  light.addColorStop(0.45, "rgba(255,236,200,0.12)");
  light.addColorStop(1, "rgba(255,236,200,0)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 512, 512);

  const vignette = ctx.createRadialGradient(256, 250, 150, 256, 260, 430);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(20,10,5,0.42)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  // ---------- helpers ----------
  function shadow(cx, cy, rx, ry, a) {
    const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, rx);
    g.addColorStop(0, `rgba(15,8,4,${a})`);
    g.addColorStop(1, "rgba(15,8,4,0)");
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    ctx.translate(-cx, -cy);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function limb(points, w1, w2, color, shade) {
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = shade;
    ctx.lineWidth = w1 + 5;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length - 1; i++) {
      const p = points[i], q = points[i + 1];
      ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
    }
    ctx.stroke();
    ctx.strokeStyle = color;
    ctx.lineWidth = w1;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length - 1; i++) {
      const p = points[i], q = points[i + 1];
      ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
    }
    ctx.stroke();
    if (w2) {
      ctx.strokeStyle = color;
      ctx.lineWidth = w2;
      const a = points[points.length - 2], b = points[points.length - 1];
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
    }
  }
  function hand(cx, cy, dir) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(dir * 0.35);
    const skin = ctx.createLinearGradient(-18, -14, 20, 22);
    skin.addColorStop(0, "#f0bd93");
    skin.addColorStop(0.55, "#cf9268");
    skin.addColorStop(1, "#9d6543");
    ctx.fillStyle = skin;
    ctx.strokeStyle = "rgba(70,38,22,0.55)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(0, 0, 17, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.lineCap = "round";
    for (let f = -2; f <= 2; f++) {
      const ang = (f * 0.42) + (dir > 0 ? -0.18 : 0.18);
      const len = 20 + (f === 0 ? 5 : Math.abs(f) === 2 ? 2 : 0);
      ctx.strokeStyle = f === 0 ? "#e6b287" : "#d9a075";
      ctx.lineWidth = f === 0 ? 4.4 : 3.7;
      ctx.beginPath();
      ctx.moveTo(Math.sin(ang) * 10, 8);
      ctx.quadraticCurveTo(Math.sin(ang) * 18, 8 + len * 0.55, Math.sin(ang) * 24, 8 + len);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---------- contact shadows ----------
  shadow(256, 376, 132, 34, 0.34);
  shadow(176, 338, 42, 14, 0.28);
  shadow(336, 338, 42, 14, 0.28);
  shadow(178, 505, 42, 12, 0.25);
  shadow(292, 492, 38, 12, 0.25);

  // ---------- arms behind (support) ----------
  const skin = ctx.createLinearGradient(180, 250, 340, 360);
  skin.addColorStop(0, "#edb78b");
  skin.addColorStop(0.55, "#c98a5f");
  skin.addColorStop(1, "#8f5b39");
  limb([[232, 258], [205, 296], [184, 326]], 21, 16, skin, "rgba(80,45,25,0.45)");
  limb([[280, 258], [307, 296], [328, 326]], 21, 16, skin, "rgba(80,45,25,0.45)");
  hand(176, 332, -1);
  hand(336, 332, 1);

  // ---------- legs (person's left = image right is more folded) ----------
  // image-left / person's right: straighter extended leg
  limb([[240, 358], [218, 405], [200, 452], [184, 500]], 31, 22,
    "#e2ad83", "rgba(82,45,25,0.38)");
  // image-right / person's left: more acute fold at knee
  limb([[272, 358], [303, 386], [329, 414], [306, 462], [292, 484]], 31, 22,
    "#dca67c", "rgba(82,45,25,0.38)");

  // knees and shin highlights
  ctx.fillStyle = "rgba(255,225,190,0.28)";
  ctx.beginPath(); ctx.ellipse(203, 448, 10, 16, -0.45, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(326, 414, 11, 13, 0.5, 0, Math.PI * 2); ctx.fill();

  // feet
  ctx.save();
  ctx.translate(172, 506); ctx.rotate(-0.35);
  ctx.fillStyle = "#d99f74";
  ctx.strokeStyle = "rgba(70,38,22,0.5)";
  ctx.beginPath(); ctx.ellipse(0, 0, 24, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  for (let t = -2; t <= 2; t++) {
    ctx.fillStyle = "#e7b58b";
    ctx.beginPath(); ctx.ellipse(t * 7, -8, 3.2, 6, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  ctx.save();
  ctx.translate(286, 486); ctx.rotate(0.25);
  ctx.fillStyle = "#d59a6f";
  ctx.beginPath(); ctx.ellipse(0, 0, 22, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  for (let t = -2; t <= 2; t++) {
    ctx.fillStyle = "#e2ad83";
    ctx.beginPath(); ctx.ellipse(t * 6.5, -7, 3, 5.5, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  // shorts
  const shorts = ctx.createLinearGradient(220, 325, 300, 380);
  shorts.addColorStop(0, "#31545c");
  shorts.addColorStop(1, "#1d3238");
  ctx.fillStyle = shorts;
  ctx.beginPath();
  ctx.moveTo(218, 332);
  ctx.quadraticCurveTo(256, 318, 294, 332);
  ctx.quadraticCurveTo(305, 360, 296, 382);
  ctx.quadraticCurveTo(256, 394, 216, 382);
  ctx.quadraticCurveTo(207, 360, 218, 332);
  ctx.fill();
  ctx.strokeStyle = "rgba(0,0,0,0.35)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // ---------- torso ----------
  const shirt = ctx.createLinearGradient(220, 245, 305, 375);
  shirt.addColorStop(0, "#f2f0ea");
  shirt.addColorStop(0.55, "#cfc9bd");
  shirt.addColorStop(1, "#9f978b");
  ctx.fillStyle = shirt;
  ctx.beginPath();
  ctx.moveTo(219, 366);
  ctx.quadraticCurveTo(207, 318, 226, 272);
  ctx.quadraticCurveTo(238, 250, 256, 247);
  ctx.quadraticCurveTo(274, 250, 286, 272);
  ctx.quadraticCurveTo(305, 318, 293, 366);
  ctx.quadraticCurveTo(256, 382, 219, 366);
  ctx.fill();
  ctx.strokeStyle = "rgba(60,50,40,0.35)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // collar and wrinkles
  ctx.strokeStyle = "rgba(80,70,60,0.35)";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(240, 255); ctx.quadraticCurveTo(256, 266, 272, 255); ctx.stroke();
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(232 + i * 14, 300 + (i % 2) * 18);
    ctx.quadraticCurveTo(248 + i * 9, 326, 238 + i * 15, 352);
    ctx.strokeStyle = `rgba(70,60,50,${0.12 + (i % 3) * 0.04})`;
    ctx.stroke();
  }
  // rim light on left side
  ctx.strokeStyle = "rgba(255,250,230,0.55)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(226, 272);
  ctx.quadraticCurveTo(209, 318, 219, 364);
  ctx.stroke();

  // ---------- neck and head, gazing upward ----------
  ctx.fillStyle = "#cf9268";
  ctx.beginPath();
  ctx.moveTo(245, 255);
  ctx.quadraticCurveTo(250, 232, 252, 216);
  ctx.lineTo(262, 216);
  ctx.quadraticCurveTo(264, 236, 267, 255);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(90,50,30,0.25)";
  ctx.fillRect(245, 246, 22, 10);

  ctx.save();
  ctx.translate(256, 190);
  ctx.rotate(-0.10); // chin lifted, face turned toward ceiling
  const face = ctx.createRadialGradient(-12, -18, 8, 0, 0, 52);
  face.addColorStop(0, "#f3c49b");
  face.addColorStop(0.62, "#d79b70");
  face.addColorStop(1, "#a96f4b");
  ctx.fillStyle = face;
  ctx.beginPath();
  ctx.ellipse(0, 0, 38, 47, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(80,45,25,0.45)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // hair cap, swept back because head is tilted
  ctx.fillStyle = "#3a2418";
  ctx.beginPath();
  ctx.ellipse(0, -18, 39, 28, 0, Math.PI * 1.02, Math.PI * 1.98);
  ctx.quadraticCurveTo(24, -34, 8, -45);
  ctx.quadraticCurveTo(-18, -48, -31, -28);
  ctx.quadraticCurveTo(-42, -12, -39, 6);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(255,220,180,0.25)";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-24, -34); ctx.quadraticCurveTo(0, -43, 22, -32); ctx.stroke();

  // upward-looking concentrated eyes (high in the face, pupils toward top)
  function eye(x) {
    ctx.fillStyle = "#fff8ef";
    ctx.beginPath(); ctx.ellipse(x, -10, 7.2, 4.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#3a2417";
    ctx.beginPath(); ctx.arc(x, -12.2, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.beginPath(); ctx.arc(x - 0.8, -13, 0.8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(70,40,25,0.7)";
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(x, -10, 7.2, 4.6, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "#2d1a10";
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(x - 7, -18); ctx.quadraticCurveTo(x, -21, x + 7, -18); ctx.stroke();
  }
  eye(-14);
  eye(14);

  // nose, focused mouth, jaw/chin shadow from looking up
  ctx.strokeStyle = "rgba(120,70,45,0.55)";
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(0, -4); ctx.quadraticCurveTo(3, 8, 0, 13); ctx.stroke();
  ctx.fillStyle = "rgba(120,70,45,0.35)";
  ctx.beginPath(); ctx.ellipse(0, 14, 4, 2.4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#8a4b34";
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-8, 27); ctx.quadraticCurveTo(0, 31, 8, 27); ctx.stroke();
  ctx.fillStyle = "rgba(255,220,190,0.22)";
  ctx.beginPath(); ctx.ellipse(-12, -28, 12, 8, -0.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(90,50,30,0.22)";
  ctx.beginPath(); ctx.ellipse(8, 36, 22, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // final warm grade
  const grade = ctx.createLinearGradient(0, 0, 512, 512);
  grade.addColorStop(0, "rgba(255,230,190,0.10)");
  grade.addColorStop(0.5, "rgba(0,0,0,0)");
  grade.addColorStop(1, "rgba(30,15,5,0.16)");
  ctx.fillStyle = grade;
  ctx.fillRect(0, 0, 512, 512);
}