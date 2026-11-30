<script>
async function render(stage) {
  stage.style.width = '512px';
  stage.style.height = '512px';
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // --- Background: warm room wall + ceiling ---
  const wallGrad = ctx.createLinearGradient(0, 0, 0, 512);
  wallGrad.addColorStop(0, '#e8dcc8');   // ceiling area
  wallGrad.addColorStop(0.35, '#d8c8ae'); // wall
  wallGrad.addColorStop(1, '#c8b394');   // lower wall
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, 512, 512);

  // ceiling line
  ctx.strokeStyle = 'rgba(120,100,75,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 70); ctx.lineTo(512, 70);
  ctx.stroke();

  // soft window light glow on wall (left)
  const glow = ctx.createRadialGradient(90, 180, 10, 90, 180, 260);
  glow.addColorStop(0, 'rgba(255,245,220,0.55)');
  glow.addColorStop(1, 'rgba(255,245,220,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 360, 480);

  // --- Hardwood floor (perspective planks) ---
  const horizon = 300;
  const floorGrad = ctx.createLinearGradient(0, horizon, 0, 512);
  floorGrad.addColorStop(0, '#a87845');
  floorGrad.addColorStop(1, '#8a5a30');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, horizon, 512, 212);

  // perspective plank seams
  ctx.strokeStyle = 'rgba(70,40,15,0.45)';
  for (let i = 0; i <= 10; i++) {
    const xTop = i * 70 - 100;
    const xBot = i * 110 - 190;
    ctx.beginPath();
    ctx.moveTo(xTop, horizon);
    ctx.lineTo(xBot, 512);
    ctx.stroke();
  }
  // horizontal plank divisions with perspective spacing
  const divs = [308, 320, 336, 356, 380, 408, 440, 478];
  ctx.strokeStyle = 'rgba(70,40,15,0.35)';
  divs.forEach(y => {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
  });
  // wood grain streaks
  ctx.strokeStyle = 'rgba(90,55,25,0.25)';
  for (let i = 0; i < 40; i++) {
    const y = horizon + 10 + Math.random() * 190;
    ctx.beginPath();
    const x = Math.random() * 450;
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 25, y + 2, x + 55, y + Math.random() * 4 - 2);
    ctx.stroke();
  }

  // --- Soft shadow under figure ---
  ctx.save();
  ctx.filter = 'blur(10px)';
  ctx.fillStyle = 'rgba(40,20,5,0.45)';
  ctx.beginPath();
  ctx.ellipse(300, 470, 150, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.filter = 'blur(6px)';
  ctx.beginPath();
  ctx.ellipse(255, 425, 65, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const skin = '#c99765';
  const skinShade = '#b0804e';
  const hair = '#2e2018';
  const shirt = '#4a7c99';
  const shirtDark = '#3a6478';
  const pants = '#5a5648';
  const pantsDark = '#474438';

  // ================= ARMS (behind body, drawn first) =================
  // shoulders at ~ (255,290). Arms go back and out to sides, palms out on floor.
  function drawArm(back) {
    // back: -1 = left arm (viewer's left / person's right), 1 = right arm
    const sx = 258, sy = 292;             // shoulder
    const ex = 258 + back * 105;          // elbow, wide and behind
    const ey = 360;
    const hx = 258 + back * 145;          // hand on floor
    const hy = 438;
    ctx.strokeStyle = shirtDark;
    ctx.lineCap = 'round';
    ctx.lineWidth = 24;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
    // forearm (skin)
    ctx.strokeStyle = skin;
    ctx.lineWidth = 17;
    ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(hx, hy - 8); ctx.stroke();
    // hand with outstretched fingers, palm turned outward
    ctx.strokeStyle = skin;
    ctx.lineWidth = 6;
    for (let f = 0; f < 4; f++) {
      const spread = (f - 1.5) * 11;
      ctx.beginPath();
      ctx.moveTo(hx, hy - 8);
      ctx.lineTo(hx + back * 20 + spread * 0.4 * back, hy + 14 + f * 3 - Math.abs(f - 1.5) * 4);
      ctx.stroke();
    }
    // thumb
    ctx.beginPath();
    ctx.moveTo(hx, hy - 8);
    ctx.lineTo(hx - back * 14, hy + 8);
    ctx.stroke();
  }
  drawArm(-1);
  drawArm(1);

  // ================= LEGS =================
  // Person sits, legs extended forward (toward viewer-left), slightly bent.
  // Left leg (person's left = viewer right) folded at more acute angle.
  // hip
  const hipX = 265, hipY = 360;
  function drawLeg(kneeX, kneeY, footX, footY, w1, w2) {
    ctx.strokeStyle = pants;
    ctx.lineCap = 'round';
    ctx.lineWidth = w1;
    ctx.beginPath(); ctx.moveTo(hipX, hipY); ctx.lineTo(kneeX, kneeY); ctx.stroke();
    ctx.lineWidth = w2;
    ctx.beginPath(); ctx.moveTo(kneeX, kneeY); ctx.lineTo(footX, footY); ctx.stroke();
    // shoe
    ctx.fillStyle = '#3a352c';
    ctx.beginPath();
    ctx.ellipse(footX + 8, footY + 4, 17, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#2a261f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(footX - 6, footY + 8); ctx.lineTo(footX + 22, footY + 8);
    ctx.stroke();
  }
  // Right leg (person's right, viewer left) — milder bend
  drawLeg(190, 390, 105, 445, 30, 24);
  // Left leg (person's left, viewer right) — more acute fold
  drawLeg(340, 400, 395, 448, 30, 24);

  // knee highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(336, 396); ctx.lineTo(346, 402); ctx.stroke();

  // ================= TORSO =================
  ctx.fillStyle = shirt;
  ctx.beginPath();
  ctx.moveTo(232, 268);
  ctx.quadraticCurveTo(222, 330, 240, 372);
  ctx.lineTo(300, 378);
  ctx.quadraticCurveTo(312, 325, 296, 268);
  ctx.closePath();
  ctx.fill();
  // shirt shading
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.beginPath();
  ctx.moveTo(296, 268);
  ctx.quadraticCurveTo(312, 325, 300, 378);
  ctx.lineTo(288, 378);
  ctx.quadraticCurveTo(300, 325, 286, 268);
  ctx.closePath();
  ctx.fill();
  // hem
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(240, 371); ctx.lineTo(300, 377); ctx.stroke();

  // ================= HEAD (tilted up, gaze to ceiling) =================
  const headX = 268, headY = 232;
  // neck
  ctx.strokeStyle = skin;
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(266, 272); ctx.lineTo(headX, headY + 18); ctx.stroke();

  // head shape, tilted back
  ctx.save();
  ctx.translate(headX, headY);
  ctx.rotate(-0.35); // tilt back/up
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(0, 0, 32, 38, 0, 0, Math.PI * 2);
  ctx.fill();
  // jaw shade
  ctx.fillStyle = skinShade;
  ctx.beginPath();
  ctx.ellipse(0, 12, 26, 20, 0, 0, Math.PI);
  ctx.fill();

  // hair — short dark hair gathered at top/back
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(0, -10, 33, Math.PI * 0.75, Math.PI * 2.1);
  ctx.quadraticCurveTo(10, -30, 0, -42);
  ctx.quadraticCurveTo(-22, -40, -30, -18);
  ctx.closePath();
  ctx.fill();

  // face features (facing up-left in local frame => person looks at ceiling)
  // eyes closed-ish / gazing up: small arcs
  ctx.strokeStyle = '#3a2818';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(-14, -2, 5, Math.PI * 1.15, Math.PI * 1.95); ctx.stroke();
  ctx.beginPath(); ctx.arc(6, -2, 5, Math.PI * 1.15, Math.PI * 1.95); ctx.stroke();
  // brows (raised, concentration)
  ctx.beginPath(); ctx.moveTo(-20, -12); ctx.lineTo(-8, -15); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(12, -12); ctx.stroke();
  // nose (upturned profile hint)
  ctx.strokeStyle = skinShade;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-3, 2); ctx.lineTo(-6, 10); ctx.stroke();
  // mouth — relaxed, slightly open
  ctx.strokeStyle = '#8a5a45';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(-6, 20, 5, 0.15, Math.PI - 0.15); ctx.stroke();
  // cheek blush
  ctx.fillStyle = 'rgba(200,110,80,0.18)';
  ctx.beginPath(); ctx.ellipse(14, 8, 7, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // collar
  ctx.fillStyle = shirtDark;
  ctx.beginPath();
  ctx.ellipse(266, 268, 16, 7, 0, 0, Math.PI * 2);
  ctx.fill();
}
</script>