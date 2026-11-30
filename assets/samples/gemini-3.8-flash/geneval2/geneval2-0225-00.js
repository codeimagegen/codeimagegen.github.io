async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Pseudo-random helper for deterministic organic noise
  let seed = 42;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  // --- 1. BACKGROUND: Warm Kitchen Wooden Floor & Soft Depth of Field ---
  const bgGrad = ctx.createLinearGradient(0, 0, 0, 512);
  bgGrad.addColorStop(0, '#2e1c14');
  bgGrad.addColorStop(0.4, '#4a2c1f');
  bgGrad.addColorStop(0.7, '#633c2a');
  bgGrad.addColorStop(1, '#3b2216');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Floor planks perspective
  ctx.save();
  ctx.strokeStyle = 'rgba(25, 12, 6, 0.4)';
  ctx.lineWidth = 2;
  const plankWidth = 90;
  for (let x = -100; x < 650; x += plankWidth) {
    ctx.beginPath();
    ctx.moveTo(x + 50, 150);
    ctx.lineTo(x * 1.3 - 40, 512);
    ctx.stroke();
  }
  // Soft ambient lighting vignette
  const vigGrad = ctx.createRadialGradient(256, 320, 50, 256, 256, 360);
  vigGrad.addColorStop(0, 'rgba(255, 230, 180, 0.15)');
  vigGrad.addColorStop(0.7, 'rgba(0, 0, 0, 0.1)');
  vigGrad.addColorStop(1, 'rgba(0, 0, 0, 0.7)');
  ctx.fillStyle = vigGrad;
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();

  // Helper for fur rendering
  function drawFurPatch(cx, cy, radiusX, radiusY, angle, color1, color2, count, length) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    for (let i = 0; i < count; i++) {
      const u = (random() - 0.5) * 2;
      const v = (random() - 0.5) * 2;
      if (u * u + v * v > 1) continue;
      const px = u * radiusX;
      const py = v * radiusY;
      const dir = Math.atan2(py, px) + (random() - 0.5) * 0.5;
      const len = length * (0.6 + random() * 0.8);
      
      ctx.strokeStyle = random() > 0.5 ? color1 : color2;
      ctx.lineWidth = 0.8 + random() * 1.2;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + Math.cos(dir) * len, py + Math.sin(dir) * len);
      ctx.stroke();
    }
    ctx.restore();
  }

  // --- 2. DOG 1 (LEFT): Golden Retriever / Lab mix ---
  // Head position approx: x: 105, y: 190
  ctx.save();
  // Body shadow/torso
  ctx.fillStyle = '#634423';
  ctx.beginPath();
  ctx.ellipse(80, 310, 85, 120, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Torso fur
  drawFurPatch(80, 300, 75, 100, 0.2, '#855d32', '#523417', 400, 14);

  // Left Dog Left Ear (back)
  ctx.fillStyle = '#6e4720';
  ctx.beginPath();
  ctx.ellipse(35, 180, 30, 65, 0.4, 0, Math.PI * 2);
  ctx.fill();
  drawFurPatch(35, 180, 25, 60, 0.4, '#8a5c2d', '#4a2f14', 300, 12);

  // Head base
  const dog1Grad = ctx.createRadialGradient(110, 190, 20, 110, 190, 80);
  dog1Grad.addColorStop(0, '#c99859');
  dog1Grad.addColorStop(0.6, '#9c6f37');
  dog1Grad.addColorStop(1, '#543617');
  ctx.fillStyle = dog1Grad;
  ctx.beginPath();
  ctx.ellipse(115, 190, 68, 70, 0.15, 0, Math.PI * 2);
  ctx.fill();
  drawFurPatch(115, 190, 64, 66, 0.15, '#cba068', '#785024', 600, 10);

  // Right Floppy Ear (closer to center)
  ctx.fillStyle = '#6b431c';
  ctx.beginPath();
  ctx.ellipse(165, 195, 26, 62, -0.25, 0, Math.PI * 2);
  ctx.fill();
  drawFurPatch(165, 195, 24, 60, -0.25, '#915e29', '#543312', 350, 14);

  // Snout
  const d1SnoutGrad = ctx.createRadialGradient(135, 235, 5, 135, 235, 45);
  d1SnoutGrad.addColorStop(0, '#c79d69');
  d1SnoutGrad.addColorStop(0.7, '#8e6231');
  d1SnoutGrad.addColorStop(1, '#4f3013');
  ctx.fillStyle = d1SnoutGrad;
  ctx.beginPath();
  ctx.ellipse(138, 238, 36, 32, 0.35, 0, Math.PI * 2);
  ctx.fill();
  drawFurPatch(138, 238, 32, 28, 0.35, '#d9ab75', '#734b20', 300, 8);

  // Nose
  ctx.fillStyle = '#181311';
  ctx.beginPath();
  ctx.ellipse(154, 252, 14, 10, 0.2, 0, Math.PI * 2);
  ctx.fill();
  // Nostrils & highlight
  ctx.fillStyle = '#080605';
  ctx.beginPath();
  ctx.arc(149, 253, 3.5, 0, Math.PI * 2);
  ctx.arc(159, 255, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.beginPath();
  ctx.ellipse(153, 249, 7, 3, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Eye (soulful, gazing down-right at the cookie)
  function renderEye(ex, ey, er, lookX, lookY) {
    // Eyelid / socket shadow
    ctx.fillStyle = '#1c1109';
    ctx.beginPath();
    ctx.arc(ex, ey, er + 2.5, 0, Math.PI * 2);
    ctx.fill();
    // Eyeball base
    const eyeGrad = ctx.createRadialGradient(ex + 1, ey + 1, 1, ex, ey, er);
    eyeGrad.addColorStop(0, '#593214');
    eyeGrad.addColorStop(0.7, '#241205');
    eyeGrad.addColorStop(1, '#080402');
    ctx.fillStyle = eyeGrad;
    ctx.beginPath();
    ctx.arc(ex, ey, er, 0, Math.PI * 2);
    ctx.fill();
    // Pupil
    ctx.fillStyle = '#050302';
    ctx.beginPath();
    ctx.arc(ex + lookX, ey + lookY, er * 0.58, 0, Math.PI * 2);
    ctx.fill();
    // Specular Catchlights
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    ctx.arc(ex - er * 0.28, ey - er * 0.28, er * 0.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.beginPath();
    ctx.arc(ex + er * 0.3, ey + er * 0.25, er * 0.14, 0, Math.PI * 2);
    ctx.fill();
  }

  // Dog 1 Eye
  renderEye(105, 175, 7.5, 2, 2.5);
  // Brow ridge fur
  drawFurPatch(102, 166, 18, 6, 0.2, '#d6aa75', '#523417', 80, 6);

  // Whiskers
  ctx.strokeStyle = 'rgba(240, 230, 215, 0.45)';
  ctx.lineWidth = 0.8;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(150 + i * 2, 256 + i * 2);
    ctx.quadraticCurveTo(175 + i * 3, 260 + i * 5, 195 + i * 2, 275 + i * 4);
    ctx.stroke();
  }
  ctx.restore();

  // --- 3. DOG 2 (RIGHT): Tricolor Beagle / Jack Russell ---
  // Head position approx: x: 395, y: 195
  ctx.save();
  // Body shadow/torso
  ctx.fillStyle = '#211713';
  ctx.beginPath();
  ctx.ellipse(430, 315, 80, 115, -0.2, 0, Math.PI * 2);
  ctx.fill();
  drawFurPatch(430, 315, 75, 105, -0.2, '#38281d', '#140e0b', 350, 13);

  // Dog 2 Right Ear (hanging back)
  ctx.fillStyle = '#452614';
  ctx.beginPath();
  ctx.ellipse(465, 190, 28, 65, -0.35, 0, Math.PI * 2);
  ctx.fill();
  drawFurPatch(465, 190, 25, 60, -0.35, '#693c20', '#2d180b', 300, 12);

  // Dog 2 Head Base
  const dog2Grad = ctx.createRadialGradient(395, 195, 20, 395, 195, 75);
  dog2Grad.addColorStop(0, '#c28546');
  dog2Grad.addColorStop(0.5, '#995c27');
  dog2Grad.addColorStop(1, '#3b220d');
  ctx.fillStyle = dog2Grad;
  ctx.beginPath();
  ctx.ellipse(395, 195, 65, 68, -0.15, 0, Math.PI * 2);
  ctx.fill();

  // White blaze down the forehead & muzzle
  const blazeGrad = ctx.createLinearGradient(390, 140, 365, 270);
  blazeGrad.addColorStop(0, '#e8ded4');
  blazeGrad.addColorStop(0.6, '#f7f4ee');
  blazeGrad.addColorStop(1, '#dad1c5');
  ctx.fillStyle = blazeGrad;
  ctx.beginPath();
  ctx.moveTo(395, 140);
  ctx.quadraticCurveTo(402, 175, 385, 205);
  ctx.quadraticCurveTo(395, 245, 360, 265);
  ctx.quadraticCurveTo(340, 240, 355, 215);
  ctx.quadraticCurveTo(380, 175, 385, 140);
  ctx.closePath();
  ctx.fill();

  drawFurPatch(420, 185, 35, 45, -0.2, '#874f22', '#522f12', 300, 9);
  drawFurPatch(375, 215, 25, 35, -0.2, '#fcfaf5', '#d6cbbe', 350, 8);

  // Dog 2 Left Ear (near center)
  ctx.fillStyle = '#3d2010';
  ctx.beginPath();
  ctx.ellipse(345, 190, 24, 58, 0.25, 0, Math.PI * 2);
  ctx.fill();
  drawFurPatch(345, 190, 22, 54, 0.25, '#66381c', '#291408', 250, 12);

  // Snout & Nose
  ctx.fillStyle = '#1a1412';
  ctx.beginPath();
  ctx.ellipse(355, 252, 13, 10, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#080605';
  ctx.beginPath();
  ctx.arc(351, 253, 3.2, 0, Math.PI * 2);
  ctx.arc(360, 251, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.beginPath();
  ctx.ellipse(355, 249, 6, 2.5, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Eye (longing look directed down-left at cookie)
  renderEye(395, 175, 7.5, -2, 2.5);
  drawFurPatch(398, 166, 16, 6, -0.2, '#ba7b3b', '#42240b', 80, 6);

  // Whiskers
  ctx.strokeStyle = 'rgba(240, 230, 215, 0.45)';
  ctx.lineWidth = 0.8;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(355 - i * 2, 256 + i * 2);
    ctx.quadraticCurveTo(330 - i * 3, 262 + i * 4, 305 - i * 2, 275 + i * 4);
    ctx.stroke();
  }
  ctx.restore();

  // --- 4. THE PIG (CENTER): Rosy Pink Mini Piglet ---
  // Positioned directly behind the cookie, peering excitedly over it
  ctx.save();
  const pigCenterX = 256;
  const pigCenterY = 230;

  // Body / Shoulders
  const pigBodyGrad = ctx.createRadialGradient(pigCenterX, 290, 30, pigCenterX, 290, 90);
  pigBodyGrad.addColorStop(0, '#f2af9b');
  pigBodyGrad.addColorStop(0.7, '#d68a76');
  pigBodyGrad.addColorStop(1, '#8f4e3f');
  ctx.fillStyle = pigBodyGrad;
  ctx.beginPath();
  ctx.ellipse(pigCenterX, 295, 75, 70, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pig Ears
  // Left Ear
  ctx.save();
  ctx.translate(210, 165);
  ctx.rotate(-0.35);
  const pEarL = ctx.createLinearGradient(0, 40, 0, -35);
  pEarL.addColorStop(0, '#d98b79');
  pEarL.addColorStop(0.6, '#fcaea0');
  pEarL.addColorStop(1, '#fca495');
  ctx.fillStyle = pEarL;
  ctx.beginPath();
  ctx.moveTo(-18, 30);
  ctx.quadraticCurveTo(-22, -15, 0, -38);
  ctx.quadraticCurveTo(24, -15, 15, 30);
  ctx.closePath();
  ctx.fill();
  // Inner ear pink shadow
  ctx.fillStyle = 'rgba(180, 70, 70, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 9, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Right Ear
  ctx.save();
  ctx.translate(302, 165);
  ctx.rotate(0.35);
  const pEarR = ctx.createLinearGradient(0, 40, 0, -35);
  pEarR.addColorStop(0, '#d98b79');
  pEarR.addColorStop(0.6, '#fcaea0');
  pEarR.addColorStop(1, '#fca495');
  ctx.fillStyle = pEarR;
  ctx.beginPath();
  ctx.moveTo(-15, 30);
  ctx.quadraticCurveTo(-24, -15, 0, -38);
  ctx.quadraticCurveTo(22, -15, 18, 30);
  ctx.closePath();
  ctx.fill();
  // Inner ear pink shadow
  ctx.fillStyle = 'rgba(180, 70, 70, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 9, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Pig Head
  const pigHeadGrad = ctx.createRadialGradient(pigCenterX, pigCenterY - 10, 15, pigCenterX, pigCenterY, 65);
  pigHeadGrad.addColorStop(0, '#ffc4b5');
  pigHeadGrad.addColorStop(0.6, '#f2a08f');
  pigHeadGrad.addColorStop(0.9, '#db816e');
  pigHeadGrad.addColorStop(1, '#aa5444');
  ctx.fillStyle = pigHeadGrad;
  ctx.beginPath();
  ctx.ellipse(pigCenterX, pigCenterY, 60, 54, 0, 0, Math.PI * 2);
  ctx.fill();

  // Soft subtle bristles/hairs on pig head
  ctx.strokeStyle = 'rgba(255, 235, 230, 0.4)';
  ctx.lineWidth = 0.75;
  for (let i = 0; i < 280; i++) {
    const a = random() * Math.PI * 2;
    const r = random() * 52;
    const hx = pigCenterX + Math.cos(a) * r;
    const hy = pigCenterY + Math.sin(a) * (r * 0.9);
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(hx + (random() - 0.5) * 3, hy - 4 - random() * 4);
    ctx.stroke();
  }

  // Pig Eyes (cute, shiny, wide-eyed gaze down at the cookie)
  renderEye(226, 205, 6, 0.8, 2.2);
  renderEye(286, 205, 6, -0.8, 2.2);

  // Cheeks blushing glow
  const cheekGradL = ctx.createRadialGradient(215, 230, 2, 215, 230, 22);
  cheekGradL.addColorStop(0, 'rgba(240, 100, 100, 0.35)');
  cheekGradL.addColorStop(1, 'rgba(240, 100, 100, 0)');
  ctx.fillStyle = cheekGradL;
  ctx.beginPath();
  ctx.arc(215, 230, 22, 0, Math.PI * 2);
  ctx.fill();

  const cheekGradR = ctx.createRadialGradient(297, 230, 2, 297, 230, 22);
  cheekGradR.addColorStop(0, 'rgba(240, 100, 100, 0.35)');
  cheekGradR.addColorStop(1, 'rgba(240, 100, 100, 0)');
  ctx.fillStyle = cheekGradR;
  ctx.beginPath();
  ctx.arc(297, 230, 22, 0, Math.PI * 2);
  ctx.fill();

  // Pig Snout (Classic oval, soft cartilage shading)
  const snoutX = pigCenterX;
  const snoutY = 246;
  // Snout cast shadow underneath
  ctx.fillStyle = 'rgba(100, 40, 30, 0.35)';
  ctx.beginPath();
  ctx.ellipse(snoutX, snoutY + 7, 27, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Snout body
  const snoutGrad = ctx.createRadialGradient(snoutX, snoutY - 4, 6, snoutX, snoutY, 26);
  snoutGrad.addColorStop(0, '#ffa89e');
  snoutGrad.addColorStop(0.7, '#f08678');
  snoutGrad.addColorStop(1, '#bd5244');
  ctx.fillStyle = snoutGrad;
  ctx.beginPath();
  ctx.ellipse(snoutX, snoutY, 25, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Snout rim highlight
  ctx.strokeStyle = 'rgba(255, 220, 215, 0.6)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(snoutX, snoutY - 2, 23, 15, 0, Math.PI * 0.8, Math.PI * 2.2);
  ctx.stroke();

  // Nostrils
  function renderNostril(nx, ny) {
    const nGrad = ctx.createRadialGradient(nx, ny, 1, nx, ny, 6);
    nGrad.addColorStop(0, '#381412');
    nGrad.addColorStop(0.7, '#632520');
    nGrad.addColorStop(1, '#944138');
    ctx.fillStyle = nGrad;
    ctx.beginPath();
    ctx.ellipse(nx, ny, 5.2, 7, 0.1, 0, Math.PI * 2);
    ctx.fill();
    // Inner shadow & soft rim
    ctx.fillStyle = '#1c0706';
    ctx.beginPath();
    ctx.ellipse(nx, ny + 0.5, 3.2, 4.8, 0.1, 0, Math.PI * 2);
    ctx.fill();
  }
  renderNostril(snoutX - 9.5, snoutY + 1.5);
  renderNostril(snoutX + 9.5, snoutY + 1.5);

  // Pig cute smile crease under snout
  ctx.strokeStyle = 'rgba(130, 50, 40, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(snoutX, snoutY + 16, 12, 0.25 * Math.PI, 0.75 * Math.PI);
  ctx.stroke();

  ctx.restore();

  // Paws leaning on the floor right by the cookie!
  // Left dog paw
  ctx.save();
  ctx.fillStyle = '#9c6f37';
  ctx.beginPath();
  ctx.ellipse(140, 395, 32, 20, 0.1, 0, Math.PI * 2);
  ctx.fill();
  drawFurPatch(140, 395, 30, 18, 0.1, '#c29661', '#6b471c', 160, 8);

  // Right dog paw
  ctx.fillStyle = '#f5ede1';
  ctx.beginPath();
  ctx.ellipse(372, 395, 30, 20, -0.1, 0, Math.PI * 2);
  ctx.fill();
  drawFurPatch(372, 395, 28, 18, -0.1, '#ffffff', '#c7bcab', 160, 8);

  // Pig front hooves/trotters resting adorably close
  function drawHoof(hx, hy) {
    ctx.fillStyle = '#e89c8b';
    ctx.beginPath();
    ctx.ellipse(hx, hy, 14, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    // Two hoof toes
    ctx.fillStyle = '#c77262';
    ctx.beginPath();
    ctx.arc(hx - 4, hy + 5, 5, 0, Math.PI * 2);
    ctx.arc(hx + 4, hy + 5, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3a201c';
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(hx, hy + 11);
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  drawHoof(232, 372);
  drawHoof(280, 372);
  ctx.restore();

  // --- 5. THE HERO: Giant Delicious Chocolate Chip Cookie ---
  ctx.save();
  const cookieX = 256;
  const cookieY = 415;
  const radiusX = 105;
  const radiusY = 62;

  // Deep Contact Shadow
  const shadowGrad = ctx.createRadialGradient(cookieX, cookieY + 22, 15, cookieX, cookieY + 24, 125);
  shadowGrad.addColorStop(0, 'rgba(15, 8, 4, 0.88)');
  shadowGrad.addColorStop(0.4, 'rgba(25, 12, 6, 0.65)');
  shadowGrad.addColorStop(0.8, 'rgba(30, 15, 8, 0.25)');
  shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(cookieX, cookieY + 22, 125, 60, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cookie base shape (rough, organic polygon)
  const points = 48;
  const cookiePath = new Path2D();
  for (let i = 0; i < points; i++) {
    const angle = (i / points) * Math.PI * 2;
    // Layered sine perturbations for authentic baked edge
    const rVar = Math.sin(angle * 7) * 4 + Math.cos(angle * 13) * 2.5 + (random() - 0.5) * 3.5;
    const px = cookieX + Math.cos(angle) * (radiusX + rVar);
    const py = cookieY + Math.sin(angle) * (radiusY + rVar * 0.65);
    if (i === 0) cookiePath.moveTo(px, py);
    else cookiePath.lineTo(px, py);
  }
  cookiePath.closePath();

  // Cookie base gradient (buttery golden-brown center with caramelized baked edges)
  const cGrad = ctx.createRadialGradient(cookieX - 15, cookieY - 12, 10, cookieX, cookieY, radiusX);
  cGrad.addColorStop(0, '#fed18c');
  cGrad.addColorStop(0.35, '#e5a758');
  cGrad.addColorStop(0.75, '#b86e28');
  cGrad.addColorStop(0.95, '#783e12');
  cGrad.addColorStop(1, '#4f2409');
  ctx.fillStyle = cGrad;
  ctx.fill(cookiePath);

  // Cookie Surface Cracks & Pores (Baked Texture)
  ctx.clip(cookiePath);

  // Grainy baked texture overlay
  for (let i = 0; i < 700; i++) {
    const u = (random() - 0.5) * 1.9;
    const v = (random() - 0.5) * 1.9;
    if (u * u + v * v > 1) continue;
    const px = cookieX + u * radiusX;
    const py = cookieY + v * radiusY;
    ctx.fillStyle = random() > 0.4 ? 'rgba(80, 40, 10, 0.16)' : 'rgba(255, 230, 170, 0.25)';
    ctx.beginPath();
    ctx.arc(px, py, 0.8 + random() * 1.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cracks across surface
  function drawCrack(startX, startY, len, angle) {
    ctx.strokeStyle = 'rgba(74, 34, 10, 0.7)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    let cx = startX;
    let cy = startY;
    ctx.moveTo(cx, cy);
    const steps = 7;
    for (let s = 0; s < steps; s++) {
      angle += (random() - 0.5) * 0.9;
      cx += Math.cos(angle) * (len / steps);
      cy += Math.sin(angle) * (len / steps) * 0.6;
      ctx.lineTo(cx, cy);
    }
    ctx.stroke();

    // Crack highlight rim
    ctx.strokeStyle = 'rgba(255, 225, 175, 0.4)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(startX, startY - 1);
    ctx.lineTo(cx, cy - 1);
    ctx.stroke();
  }

  drawCrack(200, 400, 35, 0.3);
  drawCrack(280, 410, 42, -0.4);
  drawCrack(240, 435, 30, 0.1);
  drawCrack(225, 390, 25, -0.8);
  drawCrack(295, 395, 30, 2.5);

  // Delicious Dark Chocolate Chunks / Chips
  const chips = [
    { x: 215, y: 395, rx: 14, ry: 9, rot: 0.2 },
    { x: 265, y: 390, rx: 18, ry: 11, rot: -0.3 },
    { x: 310, y: 405, rx: 15, ry: 10, rot: 0.5 },
    { x: 230, y: 425, rx: 16, ry: 10, rot: -0.1 },
    { x: 285, y: 430, rx: 17, ry: 11, rot: 0.4 },
    { x: 180, y: 418, rx: 13, ry: 8, rot: -0.5 },
    { x: 325, y: 425, rx: 12, ry: 8, rot: 0.2 },
    { x: 252, y: 442, rx: 14, ry: 8, rot: 0.1 }
  ];

  chips.forEach(chip => {
    ctx.save();
    ctx.translate(chip.x, chip.y);
    ctx.rotate(chip.rot);

    // Chocolate chunk body (semi-melted glossy dark chocolate)
    const chipGrad = ctx.createRadialGradient(-3, -3, 2, 0, 0, chip.rx);
    chipGrad.addColorStop(0, '#3b1c11');
    chipGrad.addColorStop(0.6, '#230e07');
    chipGrad.addColorStop(1, '#110502');
    ctx.fillStyle = chipGrad;

    ctx.beginPath();
    // irregular rounded polygon for melted chip
    const nSides = 7;
    for (let j = 0; j < nSides; j++) {
      const a = (j / nSides) * Math.PI * 2;
      const rad = chip.rx * (0.8 + Math.sin(j * 2.8) * 0.22);
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * (rad * (chip.ry / chip.rx));
      if (j === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    // Crease shadow in the dough around the chip
    ctx.strokeStyle = 'rgba(60, 25, 8, 0.75)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Glossy specular highlight
    ctx.fillStyle = 'rgba(255, 245, 235, 0.55)';
    ctx.beginPath();
    ctx.ellipse(-chip.rx * 0.25, -chip.ry * 0.25, chip.rx * 0.35, chip.ry * 0.22, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Secondary softer bounce highlight
    ctx.fillStyle = 'rgba(255, 200, 150, 0.2)';
    ctx.beginPath();
    ctx.ellipse(chip.rx * 0.3, chip.ry * 0.3, chip.rx * 0.25, chip.ry * 0.18, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  });

  ctx.restore(); // end cookie clipping

  // --- 6. FOREGROUND DETAILS: Cookie Crumbs & Flaky Sea Salt ---
  ctx.save();
  const crumbs = [
    { x: 155, y: 440, r: 2.2, col: '#a36124' },
    { x: 168, y: 450, r: 1.5, col: '#fed18c' },
    { x: 190, y: 458, r: 3.2, col: '#824616' },
    { x: 210, y: 465, r: 2.0, col: '#2a1208' }, // chocolate crumb
    { x: 245, y: 462, r: 1.8, col: '#c48039' },
    { x: 275, y: 468, r: 2.8, col: '#210d06' }, // chocolate crumb
    { x: 310, y: 464, r: 3.5, col: '#9c5a1f' },
    { x: 335, y: 452, r: 2.2, col: '#fed18c' },
    { x: 350, y: 446, r: 1.6, col: '#703810' },
    { x: 362, y: 435, r: 2.4, col: '#2a1208' },
    { x: 220, y: 452, r: 1.2, col: '#ffdca8' },
    { x: 295, y: 458, r: 1.4, col: '#ffdca8' }
  ];

  crumbs.forEach(c => {
    // Crumb shadow
    ctx.fillStyle = 'rgba(20, 10, 5, 0.45)';
    ctx.beginPath();
    ctx.ellipse(c.x + 1, c.y + 1.5, c.r * 1.3, c.r * 0.7, 0, 0, Math.PI * 2);
    ctx.fill();
    // Crumb body
    ctx.fillStyle = c.col;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();
    // Tiny highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.beginPath();
    ctx.arc(c.x - c.r * 0.3, c.y - c.r * 0.3, c.r * 0.35, 0, Math.PI * 2);
    ctx.fill();
  });

  // Sea salt flakes on cookie
  const salts = [
    { x: 235, y: 405 }, { x: 275, y: 398 }, { x: 248, y: 420 },
    { x: 300, y: 422 }, { x: 205, y: 412 }, { x: 315, y: 415 }
  ];
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  salts.forEach(s => {
    ctx.fillRect(s.x, s.y, 2.2, 1.8);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.fillRect(s.x - 0.5, s.y - 0.5, 3.2, 2.8);
  });

  // --- 7. ATMOSPHERIC WARM LIGHTING & DEPTH POLISH ---
  // Gentle warm overhead keylight sheen across the entire scene
  const warmGlow = ctx.createRadialGradient(256, 200, 80, 256, 256, 320);
  warmGlow.addColorStop(0, 'rgba(255, 200, 120, 0.12)');
  warmGlow.addColorStop(0.6, 'rgba(255, 170, 80, 0.05)');
  warmGlow.addColorStop(1, 'rgba(0, 0, 0, 0.3)');
  ctx.fillStyle = warmGlow;
  ctx.fillRect(0, 0, 512, 512);

  // Final subtle perimeter vignette to focus deeply on the animals and their prized cookie
  const finalVignette = ctx.createRadialGradient(256, 280, 160, 256, 280, 300);
  finalVignette.addColorStop(0, 'rgba(0,0,0,0)');
  finalVignette.addColorStop(1, 'rgba(10, 4, 2, 0.5)');
  ctx.fillStyle = finalVignette;
  ctx.fillRect(0, 0, 512, 512);

  ctx.restore();
}