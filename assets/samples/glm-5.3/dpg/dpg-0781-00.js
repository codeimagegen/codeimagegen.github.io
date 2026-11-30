async function render(stage) {
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const W = 512, H = 512;

  // ---------- Background wall ----------
  const wallGrad = ctx.createLinearGradient(0, 0, 0, H * 0.55);
  wallGrad.addColorStop(0, '#8a7a68');
  wallGrad.addColorStop(1, '#c4b49c');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, W, H * 0.55);
  // soft ambient light from ceiling
  const lightGrad = ctx.createRadialGradient(W / 2, H * 0.1, 20, W / 2, H * 0.2, 380);
  lightGrad.addColorStop(0, 'rgba(255,240,215,0.35)');
  lightGrad.addColorStop(1, 'rgba(255,240,215,0)');
  ctx.fillStyle = lightGrad;
  ctx.fillRect(0, 0, W, H * 0.6);

  // ---------- Hardwood floor ----------
  const floorY = H * 0.52;
  const floorGrad = ctx.createLinearGradient(0, floorY, 0, H);
  floorGrad.addColorStop(0, '#6b4a2f');
  floorGrad.addColorStop(1, '#3f2a1a');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, floorY, W, H - floorY);

  // planks: perspective lines converging
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, floorY, W, H - floorY);
  ctx.clip();

  const plankColors = ['#7a5433', '#6e4a2c', '#835b39', '#64432a', '#77502f'];
  const rows = 14;
  for (let i = 0; i < rows; i++) {
    const t = i / rows;
    const t2 = (i + 1) / rows;
    const y1 = floorY + Math.pow(t, 1.8) * (H - floorY);
    const y2 = floorY + Math.pow(t2, 1.8) * (H - floorY);
    ctx.fillStyle = plankColors[i % plankColors.length];
    ctx.fillRect(0, y1, W, y2 - y1 + 1);
    // horizontal seam
    ctx.strokeStyle = 'rgba(30,18,8,0.55)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, y1); ctx.lineTo(W, y1); ctx.stroke();
    // vertical seams with stagger
    const off = (i % 3) * 90;
    for (let x = -200 + off; x < W + 260; x += 170) {
      const cx = x + (x - W / 2) * t * 1.2; // slight spread toward viewer
      ctx.beginPath(); ctx.moveTo(cx, y1); ctx.lineTo(cx + (cx - W / 2) * 0.08, y2); ctx.stroke();
    }
    // wood grain streaks
    ctx.strokeStyle = 'rgba(50,30,15,0.18)';
    for (let g = 0; g < 5; g++) {
      const gy = y1 + Math.random() * (y2 - y1);
      ctx.beginPath();
      ctx.moveTo(0, gy);
      for (let x = 0; x <= W; x += 32) {
        ctx.lineTo(x, gy + Math.sin(x * 0.05 + i * 3 + g) * (y2 - y1) * 0.25);
      }
      ctx.stroke();
    }
  }
  // floor sheen from overhead light
  const sheen = ctx.createRadialGradient(W / 2, floorY + 30, 10, W / 2, floorY + 80, 300);
  sheen.addColorStop(0, 'rgba(255,235,200,0.22)');
  sheen.addColorStop(1, 'rgba(255,235,200,0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, floorY, W, H - floorY);
  ctx.restore();

  // baseboard
  ctx.fillStyle = '#5d4433';
  ctx.fillRect(0, floorY - 14, W, 14);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(0, floorY - 3, W, 3);

  // ---------- Figure helpers ----------
  const skin = '#c99772';
  const skinDark = '#a57752';
  const skinLight = '#e2b48c';
  const shirt = '#5a6f7d';
  const shirtDark = '#42525e';
  const pants = '#3b4457';
  const pantsDark = '#2c3343';

  function limb(p0, p1, p2, w0, w1, color, colorDark) {
    // tapered two-segment limb with shading
    ctx.lineCap = 'round';
    // dark side
    ctx.strokeStyle = colorDark;
    ctx.lineWidth = w0 * 2 + 2;
    ctx.beginPath(); ctx.moveTo(p0.x + 1.5, p0.y + 1.5);
    ctx.lineTo(p1.x + 1.5, p1.y + 1.5);
    ctx.lineWidth = w1 * 2 + 2;
    ctx.lineTo(p2.x + 1.5, p2.y + 1.5);
    ctx.stroke();
    // main
    ctx.strokeStyle = color;
    ctx.lineWidth = w0 * 2;
    ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y);
    ctx.lineWidth = w1 * 2;
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
    // highlight
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = Math.max(1, w0 * 0.7);
    ctx.beginPath(); ctx.moveTo(p0.x - w0 * 0.4, p0.y - w0 * 0.4);
    ctx.lineTo(p1.x - w1 * 0.4, p1.y - w1 * 0.4); ctx.stroke();
  }

  function ellipse(x, y, rx, ry, rot, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  const cx = 250; // figure center x
  const hipY = 352;

  // ---------- Contact shadows on floor ----------
  ctx.save();
  ctx.filter = 'blur(8px)';
  ellipse(cx, 430, 120, 18, 0, 'rgba(20,10,5,0.45)');
  ellipse(cx - 70, 400, 55, 12, 0, 'rgba(20,10,5,0.4)');
  ellipse(cx + 70, 398, 55, 12, 0, 'rgba(20,10,5,0.4)');
  ellipse(cx - 105, 392, 22, 9, 0, 'rgba(20,10,5,0.45)');
  ellipse(cx + 105, 390, 22, 9, 0, 'rgba(20,10,5,0.45)');
  ctx.restore();

  // ---------- Arms (behind body, hands on floor) ----------
  // left arm (viewer's left)
  limb({ x: cx - 38, y: hipY - 40 }, { x: cx - 85, y: hipY - 5 }, { x: cx - 108, y: hipY + 38 }, 13, 9, shirt, shirtDark);
  // sleeve upper part
  limb({ x: cx - 30, y: hipY - 48 }, { x: cx - 55, y: hipY - 30 }, 15, 13, shirt, shirtDark);
  // right arm
  limb({ x: cx + 38, y: hipY - 40 }, { x: cx + 85, y: hipY - 5 }, { x: cx + 108, y: hipY + 38 }, 13, 9, shirt, shirtDark);
  limb({ x: cx + 30, y: hipY - 48 }, { x: cx + 55, y: hipY - 30 }, 15, 13, shirt, shirtDark);

  // hands on floor, palms turned outward, fingers outstretched
  function hand(hx, hy, dir) {
    ellipse(hx, hy, 11, 7, dir * 0.3, skin);
    // fingers spread
    ctx.strokeStyle = skin;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (let f = 0; f < 4; f++) {
      const ang = (0.5 + f * 0.35) * dir;
      ctx.beginPath();
      ctx.moveTo(hx + dir * 4, hy);
      ctx.lineTo(hx + dir * (14 + Math.cos(ang) * 14), hy + 3 + Math.sin(ang) * 10);
      ctx.stroke();
    }
    // thumb
    ctx.beginPath();
    ctx.moveTo(hx - dir * 5, hy - 2);
    ctx.lineTo(hx - dir * 14, hy - 10);
    ctx.stroke();
  }
  hand(cx - 108, hipY + 42, -1);
  hand(cx + 108, hipY + 42, 1);

  // ---------- Legs (seated, extended, slightly bent) ----------
  // Right leg (viewer's right): extended, slight bend
  limb(
    { x: cx + 18, y: hipY + 8 },   // hip
    { x: cx + 70, y: hipY + 55 },  // knee (slightly bent)
    { x: cx + 100, y: hipY + 78 }, // ankle
    18, 10, pants, pantsDark
  );
  // Right foot
  ctx.save();
  ctx.translate(cx + 112, hipY + 76);
  ctx.rotate(0.35);
  ellipse(10, 4, 15, 7, 0, skin);
  ctx.restore();

  // Left leg: folded at a more acute angle (knee up more, foot tucked closer)
  limb(
    { x: cx - 20, y: hipY + 8 },
    { x: cx - 60, y: hipY + 42 },  // knee drawn up/acutely bent
    { x: cx - 78, y: hipY + 82 },  // ankle closer to body
    18, 10, pants, pantsDark
  );
  ctx.save();
  ctx.translate(cx - 86, hipY + 82);
  ctx.rotate(1.15);
  ellipse(10, 3, 15, 7, 0, skin);
  ctx.restore();

  // ---------- Torso ----------
  // torso leaning slightly back (gaze upward), supported by arms
  ctx.save();
  ctx.translate(cx, hipY);
  ctx.rotate(-0.12);
  // pants/hip area
  ellipse(0, 4, 42, 26, 0, pants);
  ellipse(0, 10, 40, 22, 0, pantsDark);
  // shirt torso
  const torsoGrad = ctx.createLinearGradient(-40, -110, 40, 10);
  torsoGrad.addColorStop(0, '#6c8290');
  torsoGrad.addColorStop(0.6, shirt);
  torsoGrad.addColorStop(1, shirtDark);
  ctx.beginPath();
  ctx.moveTo(-34, 6);
  ctx.quadraticCurveTo(-44, -60, -30, -100);
  ctx.quadraticCurveTo(0, -118, 30, -100);
  ctx.quadraticCurveTo(44, -60, 34, 6);
  ctx.closePath();
  ctx.fillStyle = torsoGrad;
  ctx.fill();
  // shirt fold shadows
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-12, -70); ctx.quadraticCurveTo(-18, -30, -10, 5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(16, -65); ctx.quadraticCurveTo(22, -30, 15, 5); ctx.stroke();
  ctx.restore();

  // ---------- Neck & Head (gazing upward) ----------
  const neckBaseX = cx + 2, neckBaseY = hipY - 100;
  ctx.strokeStyle = skin;
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(neckBaseX, neckBaseY + 6);
  ctx.lineTo(neckBaseX + 5, neckBaseY - 14);
  ctx.stroke();

  const headX = cx + 10, headY = neckBaseY - 32;
  ctx.save();
  ctx.translate(headX, headY);
  ctx.rotate(-0.35); // tilting head back to look at ceiling

  // head shape
  const headGrad = ctx.createLinearGradient(-16, -22, 16, 22);
  headGrad.addColorStop(0, skinLight);
  headGrad.addColorStop(0.7, skin);
  headGrad.addColorStop(1, skinDark);
  ctx.beginPath();
  ctx.ellipse(0, 0, 17, 21, 0, 0, Math.PI * 2);
  ctx.fillStyle = headGrad;
  ctx.fill();

  // hair (falls back as head tilts up)
  ctx.beginPath();
  ctx.moveTo(-18, -4);
  ctx.quadraticCurveTo(-22, -26, -4, -30);
  ctx.quadraticCurveTo(14, -32, 20, -16);
  ctx.quadraticCurveTo(22, -2, 18, 2);
  ctx.quadraticCurveTo(12, -14, 0, -16);
  ctx.quadraticCurveTo(-12, -18, -18, -4);
  ctx.closePath();
  ctx.fillStyle = '#3a2a1e';
  ctx.fill();

  // face looking up: eyes (narrowed, concentrated), looking ceiling-ward
  // eyes near top of face since head is tilted back
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.ellipse(-7, -6, 5, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(7, -6, 5, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a3220';
  ctx.beginPath(); ctx.arc(-7, -7, 2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(7, -7, 2, 0, Math.PI * 2); ctx.fill();
  // brows knit in concentration
  ctx.strokeStyle = '#2e2016';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(-12, -11); ctx.lineTo(-3, -9); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(12, -11); ctx.lineTo(3, -9); ctx.stroke();

  // nose pointing up
  ctx.strokeStyle = skinDark;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -3); ctx.quadraticCurveTo(2, 4, -2, 6); ctx.stroke();
  // mouth slight, focused
  ctx.strokeStyle = '#8a5a48';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-4, 11); ctx.lineTo(4, 10.5); ctx.stroke();
  // jaw shadow
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.beginPath(); ctx.ellipse(0, 15, 13, 6, 0, 0, Math.PI * 2); ctx.fill();

  ctx.restore();

  // ---------- Overall atmosphere vignette ----------
  const vig = ctx.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 420);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.3)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
}