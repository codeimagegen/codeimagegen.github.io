async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // --- HELPER FUNCTIONS ---
  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  // Deterministic pseudo-random for consistent texture
  let seed = 42;
  function sRand(min, max) {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return min + (seed / 4294967296) * (max - min);
  }

  function drawFurCluster(ctx, x, y, radius, count, length, baseAngle, spread, colorPalette) {
    for (let i = 0; i < count; i++) {
      const r = Math.sqrt(sRand(0, 1)) * radius;
      const theta = sRand(0, Math.PI * 2);
      const sx = x + Math.cos(theta) * r;
      const sy = y + Math.sin(theta) * r;

      const angle = baseAngle + sRand(-spread, spread);
      const len = length * sRand(0.6, 1.3);
      const cx = sx + Math.cos(angle + sRand(-0.3, 0.3)) * (len * 0.5);
      const cy = sy + Math.sin(angle + sRand(-0.3, 0.3)) * (len * 0.5);
      const ex = sx + Math.cos(angle) * len;
      const ey = sy + Math.sin(angle) * len;

      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(cx, cy, ex, ey);
      ctx.strokeStyle = colorPalette[Math.floor(sRand(0, colorPalette.length))];
      ctx.lineWidth = sRand(0.8, 2.4);
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  }

  // --- 1. BACKGROUND & STAGE ---
  const bgGrad = ctx.createRadialGradient(256, 200, 30, 256, 256, 380);
  bgGrad.addColorStop(0, '#2a163d');
  bgGrad.addColorStop(0.5, '#140824');
  bgGrad.addColorStop(1, '#07020d');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Concert spotlights
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const drawSpotlight = (x0, y0, x1, y1, r1, color) => {
    const grad = ctx.createRadialGradient(x0, y0, 5, x1, y1, r1);
    grad.addColorStop(0, color);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x1, y1, r1, 0, Math.PI * 2);
    ctx.fill();
  };
  drawSpotlight(140, 0, 160, 220, 240, 'rgba(180, 60, 255, 0.22)');
  drawSpotlight(370, 0, 350, 220, 240, 'rgba(80, 190, 255, 0.18)');
  drawSpotlight(256, 100, 256, 300, 280, 'rgba(255, 160, 60, 0.12)');
  ctx.restore();

  // Bokeh / Stage lights in background
  ctx.save();
  for (let i = 0; i < 35; i++) {
    const bx = sRand(20, 492);
    const by = sRand(20, 360);
    const br = sRand(4, 22);
    const bColors = ['rgba(220,120,255,0.08)', 'rgba(255,180,90,0.07)', 'rgba(100,220,255,0.07)'];
    ctx.fillStyle = bColors[Math.floor(sRand(0, bColors.length))];
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Wooden Stage Floor
  const floorY = 400;
  const floorGrad = ctx.createLinearGradient(0, floorY, 0, 512);
  floorGrad.addColorStop(0, '#160b21');
  floorGrad.addColorStop(0.3, '#221030');
  floorGrad.addColorStop(1, '#0b0410');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, floorY, 512, 512 - floorY);

  // Stage Plank Perspective Lines
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.lineWidth = 1.5;
  for (let i = -8; i <= 8; i++) {
    ctx.beginPath();
    ctx.moveTo(256 + i * 22, floorY);
    ctx.lineTo(256 + i * 95, 512);
    ctx.stroke();
  }
  for (let y = floorY + 12; y < 512; y += (y - floorY) * 0.35 + 6) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Floor Rim Highlight
  ctx.strokeStyle = 'rgba(210, 140, 255, 0.2)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, floorY);
  ctx.lineTo(512, floorY);
  ctx.stroke();

  // --- COLOR PALETTES FOR PURPLE LIONS ---
  const maneDark = ['#17072b', '#220b3b', '#2c104c', '#120421'];
  const maneMid = ['#3c1669', '#4a1c7d', '#582294', '#311257'];
  const maneLight = ['#7a38c2', '#944be0', '#b36ef7', '#d29eff'];
  const furBase = ['#52237c', '#612b91', '#7034a6', '#451b6b'];
  const furHighlight = ['#8c4bc7', '#a362de', '#bc7ff5', '#d5a6ff'];
  const furShadow = ['#2c0e47', '#381459', '#1f0836'];
  const muzzleLight = ['#c39be8', '#d7baf2', '#ebdcf9', '#aa7bd4'];

  // --- LION DRAWING FUNCTION ---
  function drawPurpleLion(cfg) {
    ctx.save();
    ctx.translate(cfg.x, cfg.y);
    if (cfg.flip) ctx.scale(-1, 1);

    // 1. Floor Shadow
    ctx.save();
    ctx.fillStyle = 'rgba(5, 1, 10, 0.7)';
    ctx.beginPath();
    ctx.ellipse(0, 175, 105, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 2. Tail
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-55, 140);
    ctx.bezierCurveTo(-115, 135, -135, 70, -105, 35);
    ctx.strokeStyle = '#4a1c7d';
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.stroke();
    drawFurCluster(ctx, -105, 30, 14, 90, 20, -Math.PI / 2, 1.2, maneDark.concat(maneMid));
    ctx.restore();

    // 3. Hind Legs & Haunches
    ctx.fillStyle = '#381459';
    ctx.beginPath();
    ctx.ellipse(-45, 115, 40, 52, -0.2, 0, Math.PI * 2);
    ctx.fill();
    drawFurCluster(ctx, -45, 115, 36, 120, 15, 1.5, 0.8, furShadow.concat(furBase));

    // Lower Foot (Back)
    ctx.fillStyle = '#4a1c7d';
    ctx.beginPath();
    ctx.ellipse(-60, 162, 24, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    drawFurCluster(ctx, -60, 162, 18, 70, 10, 0.2, 0.6, furBase.concat(furHighlight));

    // 4. Torso / Body
    const bodyGrad = ctx.createLinearGradient(-40, 0, 50, 140);
    bodyGrad.addColorStop(0, '#6a2e9e');
    bodyGrad.addColorStop(1, '#2b0e47');
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.ellipse(0, 80, 62, 82, 0.08, 0, Math.PI * 2);
    ctx.fill();

    // Body Fur Texture
    drawFurCluster(ctx, 0, 85, 58, 280, 18, Math.PI / 2, 0.6, furBase);
    drawFurCluster(ctx, 25, 75, 40, 140, 16, Math.PI / 2 - 0.2, 0.5, furHighlight);

    // 5. Outer / Back Mane (Voluminous aura around head & chest)
    const headX = 12;
    const headY = -42;

    // Deep dark mane base
    for (let a = 0; a < Math.PI * 2; a += 0.12) {
      const r = 68 + sRand(-8, 12);
      const mx = headX + Math.cos(a) * (r * 0.85);
      const my = headY + 12 + Math.sin(a) * (r * 1.05);
      drawFurCluster(ctx, mx, my, 20, 38, 32, a, 0.55, maneDark);
    }

    // Mid-tone mane layer
    for (let a = 0; a < Math.PI * 2; a += 0.14) {
      const r = 56 + sRand(-6, 10);
      const mx = headX + Math.cos(a) * (r * 0.85);
      const my = headY + 10 + Math.sin(a) * (r * 1.0);
      drawFurCluster(ctx, mx, my, 16, 35, 26, a, 0.5, maneMid);
    }

    // Chest Mane (hanging down over upper torso)
    drawFurCluster(ctx, headX + 8, headY + 78, 38, 180, 30, Math.PI / 2, 0.55, maneDark.concat(maneMid));
    drawFurCluster(ctx, headX + 12, headY + 65, 28, 110, 24, Math.PI / 2 - 0.1, 0.45, maneLight);

    // 6. Ears (nestled in the mane)
    const drawEar = (ex, ey, rot) => {
      ctx.save();
      ctx.translate(ex, ey);
      ctx.rotate(rot);
      // Outer ear
      ctx.fillStyle = '#3c1669';
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.fill();
      drawFurCluster(ctx, 0, 0, 15, 45, 10, -Math.PI / 2, 0.8, furBase);
      // Inner ear tuft
      ctx.fillStyle = '#1f0836';
      ctx.beginPath();
      ctx.arc(0, 2, 10, 0, Math.PI * 2);
      ctx.fill();
      drawFurCluster(ctx, 0, 5, 8, 30, 12, -Math.PI / 2, 0.5, muzzleLight);
      ctx.restore();
    };
    drawEar(headX - 38, headY - 42, -0.45);
    drawEar(headX + 34, headY - 44, 0.35);

    // 7. Inner Mane Framing Face
    for (let a = 0; a < Math.PI * 2; a += 0.18) {
      const r = 42;
      const mx = headX + Math.cos(a) * r;
      const my = headY + Math.sin(a) * r;
      drawFurCluster(ctx, mx, my, 12, 28, 20, a, 0.4, maneMid.concat(maneLight));
    }

    // 8. Head & Face Structure
    ctx.save();
    ctx.translate(headX, headY);
    ctx.rotate(cfg.headTilt || 0);

    // Base cranium
    const faceGrad = ctx.createRadialGradient(5, -5, 5, 0, 0, 44);
    faceGrad.addColorStop(0, '#8847c2');
    faceGrad.addColorStop(0.7, '#552485');
    faceGrad.addColorStop(1, '#311152');
    ctx.fillStyle = faceGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, 37, 35, 0, 0, Math.PI * 2);
    ctx.fill();

    // Fine facial fur
    drawFurCluster(ctx, 0, -14, 22, 95, 10, -Math.PI / 2, 0.7, furBase.concat(furHighlight));
    drawFurCluster(ctx, -22, 4, 15, 70, 11, Math.PI - 0.4, 0.5, furBase);
    drawFurCluster(ctx, 22, 4, 15, 70, 11, 0.4, 0.5, furBase.concat(furHighlight));

    // Brow ridges
    drawFurCluster(ctx, -14, -12, 9, 45, 9, -2.3, 0.4, furHighlight);
    drawFurCluster(ctx, 16, -12, 9, 45, 9, -0.8, 0.4, furHighlight);

    // Muzzle / Snout Bridge
    ctx.fillStyle = '#7338a8';
    ctx.beginPath();
    ctx.moveTo(-13, -8);
    ctx.lineTo(15, -8);
    ctx.lineTo(20, 16);
    ctx.lineTo(-14, 16);
    ctx.closePath();
    ctx.fill();
    drawFurCluster(ctx, 2, 4, 13, 65, 8, Math.PI / 2, 0.3, furHighlight);

    // Whisker Pads (Puffy cheeks)
    drawFurCluster(ctx, -12, 22, 13, 75, 10, 2.2, 0.6, muzzleLight);
    drawFurCluster(ctx, 16, 22, 13, 75, 10, 0.9, 0.6, muzzleLight);

    // Chin
    drawFurCluster(ctx, 2, 34, 11, 60, 10, Math.PI / 2, 0.5, muzzleLight);

    // Mouth / Roar or Cool Smirk
    ctx.fillStyle = '#190529';
    ctx.beginPath();
    if (cfg.roaring) {
      ctx.ellipse(2, 28, 12, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      // Tongue
      ctx.fillStyle = '#d4487e';
      ctx.beginPath();
      ctx.ellipse(2, 31, 7, 5, 0, 0, Math.PI);
      ctx.fill();
      // Fangs
      ctx.fillStyle = '#fff9f0';
      ctx.beginPath();
      ctx.moveTo(-6, 22); ctx.lineTo(-4, 29); ctx.lineTo(-2, 23);
      ctx.moveTo(10, 22); ctx.lineTo(8, 29); ctx.lineTo(6, 23);
      ctx.fill();
    } else {
      ctx.moveTo(2, 20);
      ctx.lineTo(2, 27);
      ctx.moveTo(-10, 29);
      ctx.quadraticCurveTo(2, 24, 14, 29);
      ctx.strokeStyle = '#1b062e';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    // Lion Nose (Triangular leather pad)
    const noseGrad = ctx.createLinearGradient(0, 10, 0, 21);
    noseGrad.addColorStop(0, '#e07a9b');
    noseGrad.addColorStop(0.5, '#9e3963');
    noseGrad.addColorStop(1, '#2b0928');
    ctx.fillStyle = noseGrad;
    ctx.beginPath();
    ctx.moveTo(-11, 12);
    ctx.quadraticCurveTo(2, 9, 15, 12);
    ctx.lineTo(2, 23);
    ctx.closePath();
    ctx.fill();

    // Nostrils
    ctx.fillStyle = '#1a041c';
    ctx.beginPath();
    ctx.ellipse(-4, 16, 3.5, 1.8, 0.5, 0, Math.PI * 2);
    ctx.ellipse(8, 16, 3.5, 1.8, -0.5, 0, Math.PI * 2);
    ctx.fill();

    // Glowing Golden / Amber Fierce Eyes
    const drawEye = (ex, ey, tilt) => {
      ctx.save();
      ctx.translate(ex, ey);
      ctx.rotate(tilt);

      // Dark eye liner / socket
      ctx.fillStyle = '#120321';
      ctx.beginPath();
      ctx.ellipse(0, 0, 9.5, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Glowing Iris
      const eyeGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, 7);
      eyeGrad.addColorStop(0, '#fff380');
      eyeGrad.addColorStop(0.5, '#ff9d00');
      eyeGrad.addColorStop(1, '#9e3200');
      ctx.fillStyle = eyeGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, 7.5, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Vertical Feline Pupil
      ctx.fillStyle = '#0d0217';
      ctx.beginPath();
      ctx.ellipse(0, 0, 2.2, 4.8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Specular Glint
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-2.5, -1.8, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(2, 1.5, 0.9, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };
    drawEye(-14, -5, 0.18);
    drawEye(17, -5, -0.15);

    // Whiskers
    ctx.strokeStyle = 'rgba(240, 220, 255, 0.65)';
    ctx.lineWidth = 1.1;
    for (let w = 0; w < 4; w++) {
      // Left whiskers
      ctx.beginPath();
      ctx.moveTo(-14, 21 + w * 2.5);
      ctx.quadraticCurveTo(-36, 20 + w * 4, -55, 27 + w * 7);
      ctx.stroke();
      // Right whiskers
      ctx.beginPath();
      ctx.moveTo(18, 21 + w * 2.5);
      ctx.quadraticCurveTo(40, 20 + w * 4, 58, 27 + w * 7);
      ctx.stroke();
    }

    ctx.restore(); // End Head

    // 9. Guitar Strap over Shoulder
    ctx.save();
    ctx.strokeStyle = '#1a0c26';
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(-25, 0);
    ctx.quadraticCurveTo(-8, 45, 10, 95);
    ctx.stroke();
    // Gold studs on strap
    ctx.fillStyle = '#ffd56b';
    for (let s = 0.15; s < 0.85; s += 0.18) {
      const sx = -25 * (1 - s) + 10 * s;
      const sy = 95 * s;
      ctx.beginPath();
      ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.restore(); // End Lion Base

    // 10. Draw the Guitar (Sandwiched between torso and front paws)
    cfg.drawGuitar();

    // 11. Front Arms & Paws (Holding & Strumming the Guitar)
    ctx.save();
    ctx.translate(cfg.x, cfg.y);
    if (cfg.flip) ctx.scale(-1, 1);

    // Strumming Arm (Lion's Right Arm -> Viewer's Left side of lion)
    ctx.save();
    ctx.strokeStyle = '#4e1f7a';
    ctx.lineWidth = 28;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-42, 22);
    ctx.lineTo(-68, 70);
    ctx.lineTo(-22, 86);
    ctx.stroke();
    drawFurCluster(ctx, -55, 48, 20, 90, 14, 1.8, 0.6, furBase.concat(furHighlight));
    drawFurCluster(ctx, -45, 78, 18, 80, 12, 0.3, 0.5, furBase.concat(furHighlight));

    // Strumming Paw
    ctx.translate(-15, 88);
    ctx.fillStyle = '#7338a8';
    ctx.beginPath();
    ctx.ellipse(0, 0, 18, 13, 0.2, 0, Math.PI * 2);
    ctx.fill();
    drawFurCluster(ctx, -2, 0, 14, 55, 9, 0.2, 0.5, furHighlight);
    // Paw toes & Guitar Pick
    for (let t = -1; t <= 1; t++) {
      ctx.fillStyle = '#5c288c';
      ctx.beginPath();
      ctx.ellipse(10, t * 6, 7, 4, 0.1, 0, Math.PI * 2);
      ctx.fill();
    }
    // Glowing Guitar Pick held in claws
    ctx.fillStyle = '#ff3877';
    ctx.beginPath();
    ctx.moveTo(14, -2);
    ctx.lineTo(25, 3);
    ctx.lineTo(13, 7);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Fretting Arm (Lion's Left Arm -> Viewer's Right side, reaching neck)
    ctx.save();
    ctx.strokeStyle = '#582487';
    ctx.lineWidth = 26;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(42, 26);
    ctx.lineTo(72, 66);
    ctx.lineTo(84, 38);
    ctx.stroke();
    drawFurCluster(ctx, 58, 48, 18, 85, 14, 1.1, 0.6, furBase.concat(furHighlight));

    // Fretting Paw wrapping around neck
    ctx.translate(86, 34);
    ctx.fillStyle = '#8443bd';
    ctx.beginPath();
    ctx.ellipse(0, 0, 16, 13, -0.5, 0, Math.PI * 2);
    ctx.fill();
    drawFurCluster(ctx, 0, 2, 12, 50, 8, -0.5, 0.5, furHighlight);
    // Curled fingers over fretboard
    for (let f = -1.5; f <= 1.5; f++) {
      ctx.fillStyle = '#a05cd9';
      ctx.beginPath();
      ctx.ellipse(f * 5, -9, 4, 7, 0.2, 0, Math.PI * 2);
      ctx.fill();
      // Small ivory claws
      ctx.fillStyle = '#ede3f5';
      ctx.beginPath();
      ctx.arc(f * 5, -14, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.restore();
  }

  // --- GUITAR 1: ACOUSTIC DREADNOUGHT (Left Lion) ---
  function drawAcousticGuitar(cx, cy, angle) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);

    // Drop Shadow on Lion's Body
    ctx.save();
    ctx.translate(-5, 10);
    ctx.fillStyle = 'rgba(10, 2, 20, 0.65)';
    ctx.beginPath();
    ctx.ellipse(-28, 0, 52, 46, 0, 0, Math.PI * 2);
    ctx.ellipse(22, 0, 38, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3D Wood Rim / Depth (Bottom/Back offset)
    ctx.fillStyle = '#4a1e05';
    ctx.beginPath();
    ctx.moveTo(-72, 6);
    ctx.bezierCurveTo(-72, -55, -15, -48, -2, -24);
    ctx.bezierCurveTo(10, -4, 16, -38, 42, -36);
    ctx.bezierCurveTo(68, -34, 68, 44, 42, 46);
    ctx.bezierCurveTo(16, 48, 10, 14, -2, 34);
    ctx.bezierCurveTo(-15, 58, -72, 65, -72, 6);
    ctx.fill();

    // Soundboard (Warm Honey Sunburst Spruce Top)
    const bodyGrad = ctx.createRadialGradient(-18, 0, 8, -15, 0, 68);
    bodyGrad.addColorStop(0, '#ffcc66');
    bodyGrad.addColorStop(0.55, '#d97724');
    bodyGrad.addColorStop(0.85, '#7a2806');
    bodyGrad.addColorStop(1, '#2e0b00');

    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(-70, 0);
    ctx.bezierCurveTo(-70, -58, -14, -50, -1, -27);
    ctx.bezierCurveTo(10, -7, 16, -40, 42, -38);
    ctx.bezierCurveTo(67, -36, 67, 36, 42, 38);
    ctx.bezierCurveTo(16, 40, 10, 7, -1, 27);
    ctx.bezierCurveTo(-14, 50, -70, 58, -70, 0);
    ctx.fill();

    // Cream Binding Edge
    ctx.strokeStyle = '#f5e1be';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Subtle Wood Grain Lines
    ctx.save();
    ctx.clip();
    ctx.strokeStyle = 'rgba(90, 30, 0, 0.12)';
    ctx.lineWidth = 1;
    for (let g = -42; g <= 42; g += 3) {
      ctx.beginPath();
      ctx.moveTo(-70, g);
      ctx.lineTo(68, g + Math.sin(g) * 2);
      ctx.stroke();
    }
    // Glossy Finish Highlight
    const gloss = ctx.createLinearGradient(-40, -50, 20, 20);
    gloss.addColorStop(0, 'rgba(255,255,255,0.28)');
    gloss.addColorStop(0.4, 'rgba(255,255,255,0.0)');
    ctx.fillStyle = gloss;
    ctx.fillRect(-75, -60, 145, 60);
    ctx.restore();

    // Tortoiseshell Pickguard
    ctx.fillStyle = '#3d0c05';
    ctx.beginPath();
    ctx.moveTo(6, 15);
    ctx.quadraticCurveTo(28, 17, 34, 30);
    ctx.quadraticCurveTo(10, 36, -6, 23);
    ctx.quadraticCurveTo(4, 21, 6, 15);
    ctx.fill();

    // Abalone & Gold Rosette Rings
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(16, 0, 19.5, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#5ce6cc';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(16, 0, 17.5, 0, Math.PI * 2);
    ctx.stroke();

    // Soundhole (Deep Dark Interior)
    ctx.fillStyle = '#120602';
    ctx.beginPath();
    ctx.arc(16, 0, 15.5, 0, Math.PI * 2);
    ctx.fill();

    // Rosewood Bridge
    ctx.fillStyle = '#260e05';
    ctx.beginPath();
    ctx.roundRect(-38, -18, 11, 36, 3);
    ctx.fill();

    // Bone Saddle & Bridge Pins
    ctx.fillStyle = '#fff5e4';
    ctx.fillRect(-31, -14, 2, 28);
    for (let p = -12; p <= 12; p += 4.8) {
      ctx.beginPath();
      ctx.arc(-35, p, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Guitar Neck & Rosewood Fretboard
    ctx.fillStyle = '#240f07';
    ctx.beginPath();
    ctx.moveTo(40, -8.5);
    ctx.lineTo(148, -6.5);
    ctx.lineTo(148, 6.5);
    ctx.lineTo(40, 8.5);
    ctx.closePath();
    ctx.fill();

    // Metal Frets & Pearl Inlays
    for (let f = 46; f < 146; f += 7.5) {
      ctx.strokeStyle = '#c7c2ba';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(f, -7.5);
      ctx.lineTo(f, 7.5);
      ctx.stroke();
    }
    const inlayFrets = [65, 80, 95, 110, 125];
    ctx.fillStyle = '#e8f4f8';
    inlayFrets.forEach((fx, idx) => {
      if (idx === 3) {
        ctx.beginPath(); ctx.arc(fx, -3, 1.6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(fx, 3, 1.6, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(fx, 0, 1.8, 0, Math.PI * 2); ctx.fill();
      }
    });

    // Bone Nut
    ctx.fillStyle = '#faf0dc';
    ctx.fillRect(146, -6.8, 2.5, 13.6);

    // Headstock
    ctx.fillStyle = '#381505';
    ctx.beginPath();
    ctx.moveTo(148, -6.5);
    ctx.lineTo(182, -10.5);
    ctx.lineTo(185, 0);
    ctx.lineTo(182, 10.5);
    ctx.lineTo(148, 6.5);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Gold Tuning Pegs (3x3)
    ctx.fillStyle = '#ffd24d';
    for (let t = 0; t < 3; t++) {
      const tx = 156 + t * 8.5;
      // Top pegs
      ctx.fillRect(tx - 1, -14, 2, 4);
      ctx.beginPath(); ctx.ellipse(tx, -15, 3, 1.8, 0, 0, Math.PI * 2); ctx.fill();
      // Bottom pegs
      ctx.fillRect(tx - 1, 10, 2, 4);
      ctx.beginPath(); ctx.ellipse(tx, 15, 3, 1.8, 0, 0, Math.PI * 2); ctx.fill();
      // Tuning posts
      ctx.fillStyle = '#e6e6e6';
      ctx.beginPath(); ctx.arc(tx, -6.5, 1.6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(tx, 6.5, 1.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd24d';
    }

    // 6 Bronze & Steel Strings
    for (let s = 0; s < 6; s++) {
      const syBridge = -12 + s * 4.8;
      const syNut = -5.2 + s * 2.1;
      ctx.strokeStyle = s < 3 ? '#e0ab65' : '#e8eef2';
      ctx.lineWidth = 1.2 - s * 0.12;
      ctx.beginPath();
      ctx.moveTo(-31, syBridge);
      ctx.lineTo(148, syNut);
      ctx.stroke();
    }

    ctx.restore();
  }

  // --- GUITAR 2: ELECTRIC DOUBLE-CUTAWAY ROCK GUITAR (Right Lion) ---
  function drawElectricGuitar(cx, cy, angle) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(-1, 1); // Mirror so neck points left-upward across right lion
    ctx.rotate(angle);

    // Drop Shadow
    ctx.save();
    ctx.translate(-6, 12);
    ctx.fillStyle = 'rgba(8, 2, 16, 0.7)';
    ctx.beginPath();
    ctx.ellipse(-15, 4, 52, 40, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3D Body Bevel / Edge Depth
    ctx.fillStyle = '#042a38';
    ctx.beginPath();
    ctx.moveTo(-64, 5);
    ctx.bezierCurveTo(-64, -44, -18, -46, 5, -26);
    ctx.bezierCurveTo(22, -40, 56, -42, 62, -26);
    ctx.bezierCurveTo(64, -18, 44, -12, 34, -9);
    ctx.lineTo(34, 15);
    ctx.bezierCurveTo(42, 17, 56, 20, 52, 30);
    ctx.bezierCurveTo(47, 42, 20, 42, 5, 28);
    ctx.bezierCurveTo(-18, 48, -64, 48, -64, 5);
    ctx.fill();

    // Electric Body (Candy Teal / Cyan Burst with Flame Maple look)
    const eGrad = ctx.createRadialGradient(-15, 0, 5, -10, 0, 62);
    eGrad.addColorStop(0, '#99ffff');
    eGrad.addColorStop(0.45, '#00b8d4');
    eGrad.addColorStop(0.82, '#004d73');
    eGrad.addColorStop(1, '#021c2e');

    ctx.fillStyle = eGrad;
    ctx.beginPath();
    ctx.moveTo(-62, 0);
    ctx.bezierCurveTo(-62, -46, -18, -48, 5, -28);
    // Upper Horn
    ctx.bezierCurveTo(22, -42, 56, -44, 62, -28);
    ctx.bezierCurveTo(64, -20, 44, -14, 34, -11);
    // Neck Pocket
    ctx.lineTo(34, 11);
    // Lower Horn
    ctx.bezierCurveTo(42, 13, 56, 16, 52, 26);
    ctx.bezierCurveTo(47, 38, 20, 38, 5, 24);
    // Lower Bout
    ctx.bezierCurveTo(-18, 44, -62, 44, -62, 0);
    ctx.fill();

    // High-gloss Contour Highlight
    ctx.strokeStyle = 'rgba(210, 255, 255, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // White Pearloid Pickguard
    ctx.fillStyle = '#f2f6fa';
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-22, -22);
    ctx.bezierCurveTo(5, -26, 32, -26, 46, -18);
    ctx.lineTo(34, -8);
    ctx.lineTo(34, 10);
    ctx.lineTo(42, 18);
    ctx.bezierCurveTo(24, 30, -8, 28, -24, 15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Chrome Whammy Bridge / Tremolo Block
    ctx.fillStyle = '#d4dde6';
    ctx.strokeStyle = '#4a555e';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(-34, -14, 13, 28, 2);
    ctx.fill();
    ctx.stroke();

    // Individual String Saddles
    for (let s = -11; s <= 11; s += 4.4) {
      ctx.fillStyle = '#8c99a6';
      ctx.fillRect(-29, s - 1.5, 6, 3);
    }

    // Whammy Bar (Tremolo Arm)
    ctx.strokeStyle = '#e6eef5';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-24, 12);
    ctx.quadraticCurveTo(-5, 26, 14, 21);
    ctx.stroke();
    // White plastic tip
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(9, 22);
    ctx.lineTo(16, 20.5);
    ctx.stroke();

    // Dual Humbucker / Single-Coil Pickups
    const drawPickup = (px) => {
      ctx.fillStyle = '#1a1821';
      ctx.beginPath();
      ctx.roundRect(px, -13, 9, 26, 3);
      ctx.fill();
      ctx.strokeStyle = '#88929b';
      ctx.lineWidth = 0.8;
      ctx.stroke();
      // Silver pole pieces
      ctx.fillStyle = '#d8e2eb';
      for (let p = -10; p <= 10; p += 4) {
        ctx.beginPath();
        ctx.arc(px + 4.5, p, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    drawPickup(-8);
    drawPickup(7);
    drawPickup(21);

    // Volume & Tone Control Knobs
    const knobs = [[-16, 20], [-4, 25], [8, 27]];
    knobs.forEach(([kx, ky]) => {
      ctx.fillStyle = '#222';
      ctx.beginPath();
      ctx.arc(kx, ky, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffd700';
      ctx.beginPath();
      ctx.arc(kx, ky, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Maple Neck & Fretboard
    ctx.fillStyle = '#e8c382';
    ctx.strokeStyle = '#785018';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(32, -8);
    ctx.lineTo(148, -6);
    ctx.lineTo(148, 6);
    ctx.lineTo(32, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Frets & Black Dot Inlays
    for (let f = 40; f < 146; f += 7.5) {
      ctx.strokeStyle = '#a8b0b8';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(f, -7);
      ctx.lineTo(f, 7);
      ctx.stroke();
    }
    ctx.fillStyle = '#1e1b24';
    [58, 73, 88, 103, 118, 133].forEach((fx, i) => {
      if (i === 3) {
        ctx.beginPath(); ctx.arc(fx, -2.8, 1.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(fx, 2.8, 1.5, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(fx, 0, 1.7, 0, Math.PI * 2); ctx.fill();
      }
    });

    // Classic 6-in-line Strat Headstock
    ctx.fillStyle = '#e8c382';
    ctx.strokeStyle = '#785018';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(148, -6);
    ctx.lineTo(186, -12);
    ctx.bezierCurveTo(192, -10, 192, 6, 182, 9);
    ctx.quadraticCurveTo(166, 10, 148, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 6-in-line Chrome Tuners on Top Edge
    for (let t = 0; t < 6; t++) {
      const tx = 153 + t * 5.5;
      const ty = -6.5 - t * 0.8;
      ctx.fillStyle = '#c8d2dc';
      ctx.fillRect(tx - 1, ty - 7, 2, 5);
      ctx.beginPath();
      ctx.ellipse(tx, ty - 8, 2.4, 1.4, -0.2, 0, Math.PI * 2);
      ctx.fill();
      // String post
      ctx.fillStyle = '#7a8691';
      ctx.beginPath();
      ctx.arc(tx, ty + 2, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // 6 Nickel Strings
    for (let s = 0; s < 6; s++) {
      const syBridge = -11 + s * 4.4;
      const syNut = -4.8 + s * 1.9;
      ctx.strokeStyle = '#eef5fc';
      ctx.lineWidth = 1.1 - s * 0.1;
      ctx.beginPath();
      ctx.moveTo(-28, syBridge);
      ctx.lineTo(148, syNut);
      ctx.stroke();
    }

    ctx.restore();
  }

  // --- DRAW BOTH PURPLE LIONS & THEIR GUITARS ---

  // Left Lion (Cool expressive rocker with Acoustic Sunburst Guitar)
  drawPurpleLion({
    x: 138,
    y: 255,
    flip: false,
    roaring: false,
    headTilt: -0.06,
    drawGuitar: () => drawAcousticGuitar(136, 336, -0.42)
  });

  // Right Lion (Fierce roaring lead guitarist with Teal Electric Guitar)
  drawPurpleLion({
    x: 374,
    y: 255,
    flip: true,
    roaring: true,
    headTilt: -0.1,
    drawGuitar: () => drawElectricGuitar(376, 336, -0.44)
  });

  // --- FOREGROUND ATMOSPHERE & LIGHTING POLISH ---
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Subtle stage mist / haze at bottom
  const mistGrad = ctx.createLinearGradient(0, 410, 0, 512);
  mistGrad.addColorStop(0, 'rgba(120, 50, 190, 0)');
  mistGrad.addColorStop(0.6, 'rgba(140, 70, 210, 0.12)');
  mistGrad.addColorStop(1, 'rgba(80, 170, 255, 0.18)');
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, 410, 512, 102);

  // Floating golden & violet light motes (concert dust/sparks)
  for (let i = 0; i < 45; i++) {
    const px = sRand(15, 497);
    const py = sRand(40, 490);
    const pr = sRand(0.8, 2.4);
    const pCol = i % 2 === 0 ? 'rgba(255, 210, 110, 0.55)' : 'rgba(210, 130, 255, 0.55)';
    ctx.fillStyle = pCol;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Cinematic Vignette
  const vig = ctx.createRadialGradient(256, 256, 190, 256, 256, 365);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(4,0,10,0.55)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);
}