async function render(stage) {
  const width = 512;
  const height = 512;

  const canvas = document.createElement('canvas');
  canvas.width = width * 2;
  canvas.height = height * 2;
  canvas.style.width = width + 'px';
  canvas.style.height = height + 'px';
  canvas.style.borderRadius = '8px';
  canvas.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  // Pseudo-random seeded generator for reproducible, organic distribution
  let seed = 42891;
  function random() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }
  function range(min, max) {
    return min + random() * (max - min);
  }

  // ==========================================
  // 1. ATMOSPHERIC BACKGROUND
  // ==========================================
  // Deep twilight / dusk sky with warm cinematic sunset glow
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  skyGrad.addColorStop(0.0, '#0a0d24'); // Deep cosmic twilight indigo
  skyGrad.addColorStop(0.35, '#1e1b4b'); // Mystical purple
  skyGrad.addColorStop(0.55, '#5c1d4a'); // Deep magenta
  skyGrad.addColorStop(0.72, '#a83c3b'); // Warm ember
  skyGrad.addColorStop(0.85, '#e07a38'); // Radiant sunset orange
  skyGrad.addColorStop(1.0, '#fcd34d'); // Horizon gold
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle distant celestial stars & cosmic dust in upper sky
  for (let i = 0; i < 90; i++) {
    const sx = random() * width;
    const sy = random() * (height * 0.45);
    const sz = range(0.4, 1.8);
    const op = range(0.2, 0.85);
    ctx.fillStyle = `rgba(255, 245, 230, ${op})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sz, 0, Math.PI * 2);
    ctx.fill();
  }

  // Giant low sunset / moon glow behind the leap apex
  const sunGlow = ctx.createRadialGradient(280, 220, 10, 280, 220, 260);
  sunGlow.addColorStop(0.0, 'rgba(255, 235, 180, 0.45)');
  sunGlow.addColorStop(0.3, 'rgba(255, 140, 60, 0.22)');
  sunGlow.addColorStop(0.7, 'rgba(160, 40, 80, 0.08)');
  sunGlow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, width, height);

  // Distant Serengeti / fantasy mountain ridges & plateau silhouettes
  ctx.fillStyle = '#2d0f2b';
  ctx.beginPath();
  ctx.moveTo(0, 360);
  ctx.bezierCurveTo(70, 340, 130, 348, 200, 335);
  ctx.bezierCurveTo(280, 320, 360, 340, 440, 328);
  ctx.bezierCurveTo(480, 322, 500, 330, width, 334);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  // Distant acacia tree silhouette on left horizon
  ctx.fillStyle = 'rgba(38, 12, 34, 0.85)';
  const treeBaseX = 55;
  const treeBaseY = 345;
  ctx.beginPath();
  ctx.moveTo(treeBaseX - 3, treeBaseY);
  ctx.quadraticCurveTo(treeBaseX, treeBaseY - 35, treeBaseX + 6, treeBaseY - 60);
  ctx.quadraticCurveTo(treeBaseX + 12, treeBaseY - 35, treeBaseX + 4, treeBaseY);
  ctx.closePath();
  ctx.fill();
  // Canopy flat umbrella clusters
  function drawAcaciaCanopy(cx, cy, rx, ry) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, -0.05, 0, Math.PI * 2);
    ctx.fill();
  }
  drawAcaciaCanopy(treeBaseX + 5, treeBaseY - 62, 28, 6);
  drawAcaciaCanopy(treeBaseX - 12, treeBaseY - 55, 18, 4.5);
  drawAcaciaCanopy(treeBaseX + 22, treeBaseY - 57, 16, 4.5);

  // Ground landscape layers
  const groundGrad = ctx.createLinearGradient(0, 380, 0, height);
  groundGrad.addColorStop(0, '#1a0b1c');
  groundGrad.addColorStop(0.5, '#120716');
  groundGrad.addColorStop(1, '#08030c');
  ctx.fillStyle = groundGrad;
  ctx.beginPath();
  ctx.moveTo(0, 395);
  ctx.bezierCurveTo(120, 380, 260, 410, 380, 385);
  ctx.bezierCurveTo(440, 375, 480, 385, width, 380);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  // Ambient ground mist
  const mist = ctx.createLinearGradient(0, 380, 0, 450);
  mist.addColorStop(0, 'rgba(180, 120, 220, 0.15)');
  mist.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = mist;
  ctx.fillRect(0, 370, width, 100);

  // Helper star / sparkle drawer
  function drawStarSparkle(x, y, radius, spikes = 4, innerRatio = 0.25, color = '#ffffff', glowColor = 'rgba(160, 220, 255, 0.5)') {
    ctx.save();
    // Soft outer glow
    const g = ctx.createRadialGradient(x, y, 0, x, y, radius * 2.2);
    g.addColorStop(0, glowColor);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, radius * 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Sharp cross spike
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const r = (i % 2 === 0) ? radius : radius * innerRatio;
      const angle = (i * Math.PI) / spikes - Math.PI / 2;
      const px = x + Math.cos(angle) * r;
      const py = y + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // ==========================================
  // 2. THE SPARKLING DOG (Ground Level, Mid-Right, looking up in awe)
  // ==========================================
  // Dog is nestled happily on the savannah ground, radiant celestial body
  const dogX = 245;
  const dogY = 380;

  // Luminous aura underneath the dog
  const dogGroundAura = ctx.createRadialGradient(dogX + 15, dogY + 35, 10, dogX + 15, dogY + 35, 110);
  dogGroundAura.addColorStop(0, 'rgba(140, 225, 255, 0.65)');
  dogGroundAura.addColorStop(0.3, 'rgba(110, 160, 255, 0.35)');
  dogGroundAura.addColorStop(0.7, 'rgba(190, 100, 255, 0.12)');
  dogGroundAura.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = dogGroundAura;
  ctx.beginPath();
  ctx.ellipse(dogX + 15, dogY + 35, 115, 38, -0.05, 0, Math.PI * 2);
  ctx.fill();

  // Dog Silhouette / Base Form (Golden Retriever / Collie reclining/sitting pose looking up at lion)
  ctx.save();

  // Draw dog base crystalline glowing body
  function defineDogPath() {
    ctx.beginPath();
    // Dog nose / muzzle pointing upward & slightly left toward leaping lion
    ctx.moveTo(dogX - 22, dogY - 32);
    // Upper snout & forehead
    ctx.bezierCurveTo(dogX - 16, dogY - 36, dogX - 8, dogY - 42, dogX - 2, dogY - 43);
    // Ears alert & swept back with excitement
    ctx.bezierCurveTo(dogX + 6, dogY - 47, dogX + 16, dogY - 42, dogX + 22, dogY - 28);
    ctx.bezierCurveTo(dogX + 24, dogY - 20, dogX + 26, dogY - 10, dogX + 30, dogY - 4);
    // Neck and arching back
    ctx.bezierCurveTo(dogX + 45, dogY + 8, dogX + 65, dogY + 12, dogX + 85, dogY + 22);
    // Rump & tail curling upward with radiant fluff
    ctx.bezierCurveTo(dogX + 98, dogY + 28, dogX + 108, dogY + 22, dogX + 115, dogY + 10);
    ctx.bezierCurveTo(dogX + 118, dogY + 2, dogX + 112, dogY - 8, dogX + 118, dogY - 14);
    ctx.bezierCurveTo(dogX + 125, dogY - 10, dogX + 126, dogY + 15, dogX + 108, dogY + 35);
    ctx.bezierCurveTo(dogX + 95, dogY + 45, dogX + 80, dogY + 44, dogX + 65, dogY + 44);
    // Hind paw resting
    ctx.bezierCurveTo(dogX + 55, dogY + 46, dogX + 40, dogY + 46, dogX + 35, dogY + 42);
    // Belly
    ctx.bezierCurveTo(dogX + 20, dogY + 40, dogX + 8, dogY + 42, dogX - 5, dogY + 42);
    // Front paws extended forward resting comfortably
    ctx.bezierCurveTo(dogX - 20, dogY + 43, dogX - 42, dogY + 42, dogX - 48, dogY + 40);
    ctx.bezierCurveTo(dogX - 52, dogY + 36, dogX - 45, dogY + 32, dogX - 35, dogY + 31);
    ctx.bezierCurveTo(dogX - 25, dogY + 31, dogX - 12, dogY + 28, dogX - 10, dogY + 20);
    // Chest / throat arched upwards
    ctx.bezierCurveTo(dogX - 14, dogY + 8, dogX - 22, dogY - 2, dogX - 28, dogY - 14);
    // Lower jaw
    ctx.bezierCurveTo(dogX - 30, dogY - 22, dogX - 28, dogY - 28, dogX - 22, dogY - 32);
    ctx.closePath();
  }

  // Draw inner magical translucent gradient
  defineDogPath();
  const dogBodyGrad = ctx.createLinearGradient(dogX - 30, dogY - 45, dogX + 90, dogY + 45);
  dogBodyGrad.addColorStop(0.0, '#ffffff'); // pure radiant light at head
  dogBodyGrad.addColorStop(0.2, '#cffafe'); // ice cyan
  dogBodyGrad.addColorStop(0.5, '#a5f3fc'); // bright turquoise crystal
  dogBodyGrad.addColorStop(0.8, '#818cf8'); // magical periwinkle
  dogBodyGrad.addColorStop(1.0, '#c084fc'); // sparkling amethyst
  ctx.fillStyle = dogBodyGrad;
  ctx.fill();

  // Inner ethereal glow / crystalline fur shading
  ctx.save();
  ctx.clip(); // clip to dog body

  // Core internal radiance
  const dogHeartGlow = ctx.createRadialGradient(dogX + 5, dogY - 5, 2, dogX + 15, dogY + 5, 75);
  dogHeartGlow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  dogHeartGlow.addColorStop(0.3, 'rgba(224, 242, 254, 0.7)');
  dogHeartGlow.addColorStop(0.7, 'rgba(167, 139, 250, 0.35)');
  dogHeartGlow.addColorStop(1, 'rgba(125, 211, 252, 0)');
  ctx.fillStyle = dogHeartGlow;
  ctx.fill();

  // Shimmering fur crystalline texture lines inside dog
  for (let i = 0; i < 350; i++) {
    const fx = range(dogX - 45, dogX + 120);
    const fy = range(dogY - 45, dogY + 45);
    const flen = range(4, 12);
    const fAngle = range(-0.6, 0.2);
    ctx.strokeStyle = (i % 2 === 0) ? 'rgba(255, 255, 255, 0.75)' : 'rgba(186, 230, 253, 0.5)';
    ctx.lineWidth = range(0.5, 1.4);
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(fx + Math.cos(fAngle) * flen, fy + Math.sin(fAngle) * flen);
    ctx.stroke();
  }

  // Sparkling diamond specks clustered tightly on dog's body
  for (let j = 0; j < 90; j++) {
    const px = range(dogX - 40, dogX + 110);
    const py = range(dogY - 40, dogY + 42);
    const prad = range(1, 3.5);
    const pAlpha = range(0.4, 0.95);
    ctx.fillStyle = `rgba(255, 255, 255, ${pAlpha})`;
    ctx.beginPath();
    ctx.arc(px, py, prad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Dog eye - shining with warm diamond magic
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(dogX - 12, dogY - 26, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0284c7';
  ctx.beginPath();
  ctx.arc(dogX - 12, dogY - 26, 1.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore(); // unclip dog

  // Glowing diamond rim / aura edge around dog
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 1.8;
  defineDogPath();
  ctx.stroke();

  // Floating sparkling particles swirling around the dog
  for (let s = 0; s < 75; s++) {
    const spX = dogX + range(-50, 130);
    const spY = dogY + range(-55, 48);
    const size = range(2, 7.5);
    const col = (s % 3 === 0) ? '#ffffff' : (s % 3 === 1 ? '#bae6fd' : '#fbcfe8');
    const glow = (s % 2 === 0) ? 'rgba(147, 197, 253, 0.8)' : 'rgba(232, 121, 249, 0.6)';
    drawStarSparkle(spX, spY, size, (s % 4 === 0) ? 6 : 4, 0.22, col, glow);
  }

  // Large hero glints on dog (forehead, chest, fluffy tail tip, paws)
  drawStarSparkle(dogX - 14, dogY - 32, 11, 4, 0.18, '#ffffff', 'rgba(186, 230, 253, 0.9)');
  drawStarSparkle(dogX - 22, dogY - 12, 13, 6, 0.2, '#ffffff', 'rgba(224, 231, 255, 0.9)');
  drawStarSparkle(dogX + 25, dogY + 12, 10, 4, 0.22, '#ffffff', 'rgba(192, 132, 252, 0.8)');
  drawStarSparkle(dogX + 116, dogY - 10, 14, 4, 0.16, '#ffffff', 'rgba(255, 255, 255, 0.95)');
  drawStarSparkle(dogX - 44, dogY + 36, 8, 4, 0.25, '#ffffff', 'rgba(147, 197, 253, 0.85)');

  ctx.restore();

  // ==========================================
  // 3. THE MAJESTIC JUMPING LION
  // ==========================================
  // Leaping dynamically over the dog:
  // Body arched horizontally mid-air (y ~ 140-220), soaring from left to right.
  // Front legs thrusting forward/downward in landing anticipation;
  // Hind legs extended straight back powerfully;
  // Huge thick mane billowing backwards;
  // Glowing rim light from sunset above & sparkling blue light from dog beneath!

  ctx.save();

  // Upward sparkling light cone connecting dog to lion's underbelly
  const lightBeams = ctx.createLinearGradient(dogX + 20, dogY, 240, 220);
  lightBeams.addColorStop(0, 'rgba(165, 243, 252, 0.3)');
  lightBeams.addColorStop(0.6, 'rgba(192, 132, 252, 0.15)');
  lightBeams.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = lightBeams;
  ctx.beginPath();
  ctx.moveTo(dogX - 30, dogY + 10);
  ctx.lineTo(160, 230);
  ctx.lineTo(340, 220);
  ctx.lineTo(dogX + 80, dogY + 10);
  ctx.closePath();
  ctx.fill();

  // Helper function for drawing lion's muscular limbs and body
  // Lion coordinate origin center roughly at leap pivot (240, 180)
  const lX = 240;
  const lY = 175;

  // LION PATH: Realistic leap anatomy
  function defineLionBodyPath() {
    ctx.beginPath();
    // 1. Nose & muzzle (pointed forward-down, intense gaze)
    ctx.moveTo(lX + 142, lY - 12);
    // Upper muzzle & bridge of nose
    ctx.bezierCurveTo(lX + 138, lY - 24, lX + 124, lY - 32, lX + 112, lY - 34);
    // Forehead & brow
    ctx.bezierCurveTo(lX + 98, lY - 36, lX + 86, lY - 32, lX + 75, lY - 26);
    // Top of neck / massive muscular shoulders under upper mane
    ctx.bezierCurveTo(lX + 45, lY - 38, lX + 10, lY - 42, lX - 30, lY - 35);
    // Arched back / spine flexing during leap
    ctx.bezierCurveTo(lX - 60, lY - 30, lX - 95, lY - 22, lX - 120, lY - 8);
    // Powerful muscular pelvis / hip
    ctx.bezierCurveTo(lX - 138, lY + 2, lX - 150, lY + 18, lX - 165, lY + 26);

    // TAIL extending high and sweeping back majestically
    ctx.bezierCurveTo(lX - 180, lY + 18, lX - 198, lY - 8, lX - 215, lY - 32);
    ctx.bezierCurveTo(lX - 222, lY - 42, lX - 228, lY - 38, lX - 224, lY - 28);
    ctx.bezierCurveTo(lX - 212, lY + 6, lX - 188, lY + 36, lX - 168, lY + 40);

    // HIND LEG 1 (Left / far hind leg trailing behind in extension)
    ctx.bezierCurveTo(lX - 175, lY + 52, lX - 188, lY + 66, lX - 198, lY + 82);
    ctx.bezierCurveTo(lX - 192, lY + 86, lX - 180, lY + 80, lX - 170, lY + 70);

    // HIND LEG 2 (Near powerful thigh and kicking paw)
    ctx.bezierCurveTo(lX - 152, lY + 58, lX - 145, lY + 74, lX - 155, lY + 95);
    ctx.bezierCurveTo(lX - 158, lY + 108, lX - 148, lY + 110, lX - 140, lY + 102);
    ctx.bezierCurveTo(lX - 132, lY + 90, lX - 128, lY + 68, lX - 122, lY + 48);

    // Flank / Tucked athletic belly (illuminated from sparkles below!)
    ctx.bezierCurveTo(lX - 85, lY + 42, lX - 45, lY + 38, lX - 10, lY + 36);

    // Deep ribcage & chest
    ctx.bezierCurveTo(lX + 15, lY + 45, lX + 40, lY + 52, lX + 55, lY + 48);

    // FORELEG 1 (Far front leg stretching forward)
    ctx.bezierCurveTo(lX + 70, lY + 58, lX + 85, lY + 78, lX + 102, lY + 102);
    ctx.bezierCurveTo(lX + 109, lY + 105, lX + 115, lY + 98, lX + 111, lY + 92);
    ctx.bezierCurveTo(lX + 96, lY + 70, lX + 84, lY + 48, lX + 78, lY + 34);

    // FORELEG 2 (Near front leg reaching down and forward, claws ready)
    ctx.bezierCurveTo(lX + 82, lY + 48, lX + 98, lY + 82, lX + 118, lY + 120);
    ctx.bezierCurveTo(lX + 126, lY + 124, lX + 132, lY + 116, lX + 125, lY + 106);
    ctx.bezierCurveTo(lX + 112, lY + 74, lX + 100, lY + 40, lX + 92, lY + 18);

    // Lower neck / chest transition
    ctx.bezierCurveTo(lX + 96, lY + 12, lX + 108, lY + 10, lX + 118, lY + 6);

    // Open mouth / jaw (powerful roar/snarl of determination)
    ctx.bezierCurveTo(lX + 128, lY + 12, lX + 138, lY + 14, lX + 140, lY + 6);
    ctx.bezierCurveTo(lX + 135, lY - 2, lX + 136, lY - 6, lX + 142, lY - 12);
    ctx.closePath();
  }

  // Draw Lion Body Base Shading
  defineLionBodyPath();
  const lionBodyGrad = ctx.createLinearGradient(lX - 100, lY - 50, lX + 80, lY + 80);
  lionBodyGrad.addColorStop(0.0, '#f59e0b'); // Golden amber upper coat
  lionBodyGrad.addColorStop(0.3, '#d97706'); // Warm tawny lion coat
  lionBodyGrad.addColorStop(0.65, '#92400e'); // Deep muscular shadow
  lionBodyGrad.addColorStop(0.9, '#451a03'); // Dark belly silhouette
  lionBodyGrad.addColorStop(1.0, '#311202');
  ctx.fillStyle = lionBodyGrad;
  ctx.fill();

  // Muscle definition, volumetric shading & glowing underbelly
  ctx.save();
  defineLionBodyPath();
  ctx.clip();

  // 1. Sparkling cool blue/cyan rim light hitting underside from the sparkling dog below!
  const dogReflectionLight = ctx.createRadialGradient(lX - 10, lY + 60, 5, lX - 10, lY + 60, 110);
  dogReflectionLight.addColorStop(0.0, 'rgba(165, 243, 252, 0.85)'); // brilliant cyan bounce
  dogReflectionLight.addColorStop(0.4, 'rgba(129, 140, 248, 0.5)'); // purple celestial transition
  dogReflectionLight.addColorStop(0.8, 'rgba(99, 102, 241, 0.15)');
  dogReflectionLight.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = dogReflectionLight;
  ctx.fillRect(lX - 200, lY - 20, 360, 160);

  // 2. Muscular contour shading on shoulder, ribcage, and hindquarters
  // Shoulder blade highlight
  const shoulderGlow = ctx.createRadialGradient(lX + 68, lY - 5, 4, lX + 68, lY - 5, 42);
  shoulderGlow.addColorStop(0, 'rgba(254, 215, 170, 0.6)');
  shoulderGlow.addColorStop(0.6, 'rgba(217, 119, 6, 0.2)');
  shoulderGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = shoulderGlow;
  ctx.beginPath();
  ctx.ellipse(lX + 68, lY - 5, 42, 26, 0.4, 0, Math.PI * 2);
  ctx.fill();

  // Hip / Thigh muscle highlight
  const thighGlow = ctx.createRadialGradient(lX - 128, lY + 22, 6, lX - 128, lY + 22, 45);
  thighGlow.addColorStop(0, 'rgba(251, 191, 36, 0.55)');
  thighGlow.addColorStop(0.6, 'rgba(180, 83, 9, 0.25)');
  thighGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = thighGlow;
  ctx.beginPath();
  ctx.ellipse(lX - 128, lY + 22, 38, 28, -0.3, 0, Math.PI * 2);
  ctx.fill();

  // Fur directional strokes across lion torso
  for (let f = 0; f < 600; f++) {
    const rx = range(lX - 160, lX + 130);
    const ry = range(lY - 35, lY + 95);
    const len = range(5, 14);
    const dir = range(0.1, 0.45);
    ctx.strokeStyle = (f % 3 === 0) ? 'rgba(254, 243, 199, 0.22)' : 'rgba(120, 53, 15, 0.28)';
    ctx.lineWidth = range(0.6, 1.2);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + Math.cos(dir) * len, ry + Math.sin(dir) * len);
    ctx.stroke();
  }

  // Head details: White muzzle patch, dark nose, fierce golden eye
  ctx.fillStyle = '#fef3c7';
  ctx.beginPath();
  ctx.ellipse(lX + 128, lY - 6, 12, 7, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Dark nose leather
  ctx.fillStyle = '#261208';
  ctx.beginPath();
  ctx.moveTo(lX + 139, lY - 14);
  ctx.lineTo(lX + 143, lY - 8);
  ctx.lineTo(lX + 136, lY - 8);
  ctx.closePath();
  ctx.fill();

  // Lion's intense golden eye focused forward
  ctx.fillStyle = '#1c0a02';
  ctx.beginPath();
  ctx.ellipse(lX + 112, lY - 22, 5, 3.5, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(lX + 112, lY - 22, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(lX + 113, lY - 23, 1, 0, Math.PI * 2);
  ctx.fill();

  // Inside open snarling mouth: tongue & sharp white canine teeth
  ctx.fillStyle = '#991b1b';
  ctx.beginPath();
  ctx.ellipse(lX + 133, lY + 2, 6, 4, 0.1, 0, Math.PI * 2);
  ctx.fill();
  // Teeth
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(lX + 136, lY - 3);
  ctx.lineTo(lX + 138, lY + 2);
  ctx.lineTo(lX + 134, lY - 2);
  ctx.closePath();
  ctx.fill();

  ctx.restore(); // unclip lion body

  // ==========================================
  // 4. THE BILLOWING MAJESTIC MANE
  // ==========================================
  // Thick, heroic mane blown back violently by the speed of the leap
  const maneCenterX = lX + 50;
  const maneCenterY = lY - 10;

  // Layered strand rendering for deep realistic volume
  const maneColors = [
    'rgba(45, 15, 5, 0.85)', // deep shadowed under-strands
    'rgba(120, 53, 15, 0.8)', // rich chestnut
    'rgba(180, 83, 9, 0.85)', // burnt orange
    'rgba(217, 119, 6, 0.9)', // bright amber
    'rgba(245, 158, 11, 0.85)', // golden mid-tones
    'rgba(253, 230, 138, 0.95)' // rim sun-lit wisps
  ];

  for (let pass = 0; pass < maneColors.length; pass++) {
    ctx.strokeStyle = maneColors[pass];
    const strandCount = (pass === maneColors.length - 1) ? 140 : 90;

    for (let s = 0; s < strandCount; s++) {
      // Mane locks originating around neck & head, trailing back over shoulders and chest
      const angle = range(Math.PI * 0.65, Math.PI * 1.45);
      const rootDist = range(10, 48);
      const rootX = (lX + 75) + Math.cos(angle) * rootDist * 0.8;
      const rootY = (lY - 12) + Math.sin(angle) * rootDist;

      // Trajectory of lock: sweeping backwards (-X) and billowing slightly up or down
      const lockLen = range(45, 110) * (pass === 0 ? 0.8 : 1.05);
      const curveY = rootY + range(-25, 45);
      const endX = rootX - lockLen;
      const endY = curveY + range(-15, 25);

      ctx.lineWidth = range(0.8, 2.6 - pass * 0.25);
      ctx.beginPath();
      ctx.moveTo(rootX, rootY);
      ctx.quadraticCurveTo(rootX - lockLen * 0.45, rootY + range(-12, 18), endX, endY);
      ctx.stroke();
    }
  }

  // Whiskers on lion muzzle
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.lineWidth = 0.9;
  for (let w = 0; w < 12; w++) {
    const wy = lY - 6 + (w % 4) * 2.2;
    ctx.beginPath();
    ctx.moveTo(lX + 132, wy);
    ctx.quadraticCurveTo(lX + 148, wy + range(2, 8), lX + 162 + range(0, 12), wy + range(-2, 14));
    ctx.stroke();
  }

  // Tail tuft: rich dark fluffy brush
  ctx.fillStyle = '#2d1105';
  ctx.beginPath();
  ctx.ellipse(lX - 225, lY - 32, 14, 8, -0.4, 0, Math.PI * 2);
  ctx.fill();
  for (let t = 0; t < 40; t++) {
    const tx = lX - 225 + range(-12, 12);
    const ty = lY - 32 + range(-7, 7);
    ctx.strokeStyle = (t % 2 === 0) ? '#f59e0b' : '#1a0802';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(tx + range(-12, 4), ty + range(-10, 10));
    ctx.stroke();
  }

  // Golden Sun Rim-lighting on Lion's spine, mane, and back paws
  ctx.save();
  ctx.strokeStyle = 'rgba(254, 240, 138, 0.9)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  // Dorsal rim highlight
  ctx.moveTo(lX - 165, lY + 26);
  ctx.bezierCurveTo(lX - 138, lY + 2, lX - 95, lY - 22, lX - 30, lY - 35);
  ctx.bezierCurveTo(lX + 10, lY - 42, lX + 45, lY - 38, lX + 75, lY - 26);
  ctx.bezierCurveTo(lX + 86, lY - 32, lX + 98, lY - 36, lX + 112, lY - 34);
  ctx.stroke();
  ctx.restore();

  // ==========================================
  // 5. DRAMATIC DUST, SPARKLE PARTICLES & CINEMATIC EFFECTS
  // ==========================================
  // Stardust swirls connecting the leap: sparks drifting up from the dog and flowing
  // around the lion's paws and body
  for (let p = 0; p < 130; p++) {
    // Interpolated particle path between dog and lion's wake
    const t = random();
    const bx = (1 - t) * (dogX + range(-20, 50)) + t * (lX + range(-150, 120));
    const by = (1 - t) * (dogY - range(0, 40)) + t * (lY + range(-20, 80));
    const rad = range(1, 4.5);
    const bright = range(0.3, 0.95);

    // Color variety: diamond blue, warm starlight gold, rose crystal
    let pCol = `rgba(255, 255, 255, ${bright})`;
    let gCol = 'rgba(147, 197, 253, 0.6)';
    if (p % 3 === 0) {
      pCol = `rgba(254, 240, 138, ${bright})`;
      gCol = 'rgba(251, 191, 36, 0.4)';
    } else if (p % 3 === 1) {
      pCol = `rgba(224, 231, 255, ${bright})`;
      gCol = 'rgba(192, 132, 252, 0.5)';
    }

    if (random() > 0.65) {
      drawStarSparkle(bx, by, rad * 2, 4, 0.25, pCol, gCol);
    } else {
      ctx.fillStyle = pCol;
      ctx.beginPath();
      ctx.arc(bx, by, rad, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Foreground savannah grass silhouettes with rim highlights
  ctx.fillStyle = '#08020a';
  for (let g = 0; g < 45; g++) {
    const gx = range(0, width);
    const gy = height + 5;
    const gHeight = range(45, 95);
    const bend = range(-22, 22);

    ctx.beginPath();
    ctx.moveTo(gx - 3, gy);
    ctx.quadraticCurveTo(gx + bend * 0.4, gy - gHeight * 0.6, gx + bend, gy - gHeight);
    ctx.quadraticCurveTo(gx + bend * 0.4 + 2, gy - gHeight * 0.5, gx + 3, gy);
    ctx.closePath();
    ctx.fill();

    // Occasional glowing edge on grass near dog
    if (Math.abs(gx - dogX) < 140 && random() > 0.5) {
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.5)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
  }

  // Soft atmospheric cinematic vignette
  const vignette = ctx.createRadialGradient(width / 2, height / 2, 180, width / 2, height / 2, 360);
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(0.7, 'rgba(10, 3, 15, 0.25)');
  vignette.addColorStop(1.0, 'rgba(5, 1, 8, 0.65)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  ctx.restore();
}