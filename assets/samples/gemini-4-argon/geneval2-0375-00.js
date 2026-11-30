async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Seeded random for consistent realism
  let seed = 42;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  // 1. Background - African Savanna at Golden Hour
  function drawBackground() {
    // Sky
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 260);
    skyGrad.addColorStop(0, '#5a8bbd');
    skyGrad.addColorStop(0.5, '#9ec2d8');
    skyGrad.addColorStop(0.85, '#e8d7b9');
    skyGrad.addColorStop(1, '#f5c77e');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, 512, 260);

    // Distant hazy mountains
    ctx.fillStyle = '#bca99c';
    ctx.beginPath();
    ctx.moveTo(0, 250);
    ctx.lineTo(60, 225);
    ctx.lineTo(140, 238);
    ctx.lineTo(240, 215);
    ctx.lineTo(350, 240);
    ctx.lineTo(440, 220);
    ctx.lineTo(512, 235);
    ctx.lineTo(512, 260);
    ctx.lineTo(0, 260);
    ctx.fill();

    // Distant Acacia Trees
    function drawAcacia(x, y, scale) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.strokeStyle = '#4a3d33';
      ctx.lineWidth = 3;
      // Trunk & branches
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(-2, -25);
      ctx.moveTo(-2, -25); ctx.lineTo(-25, -45);
      ctx.moveTo(-2, -25); ctx.lineTo(20, -42);
      ctx.moveTo(-12, -35); ctx.lineTo(5, -48);
      ctx.stroke();
      // Canopy
      ctx.fillStyle = '#5c5336';
      ctx.beginPath();
      ctx.ellipse(-20, -47, 22, 5, 0, 0, Math.PI * 2);
      ctx.ellipse(18, -44, 20, 4, 0, 0, Math.PI * 2);
      ctx.ellipse(0, -50, 28, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    drawAcacia(85, 252, 0.8);
    drawAcacia(430, 248, 0.6);
    drawAcacia(395, 250, 0.45);

    // Ground base
    const groundGrad = ctx.createLinearGradient(0, 248, 0, 512);
    groundGrad.addColorStop(0, '#d2b47c');
    groundGrad.addColorStop(0.25, '#bc9653');
    groundGrad.addColorStop(0.6, '#9c7838');
    groundGrad.addColorStop(1, '#6e5222');
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, 248, 512, 264);

    // Ground texture / dirt patches
    for (let i = 0; i < 400; i++) {
      const y = 250 + Math.pow(rand(), 1.5) * 262;
      const x = rand() * 512;
      const w = (y - 240) * 0.25 * (0.5 + rand());
      ctx.fillStyle = rand() > 0.5 ? 'rgba(130, 95, 40, 0.18)' : 'rgba(235, 205, 145, 0.15)';
      ctx.fillRect(x, y, w, w * 0.18);
    }
  }

  function drawGrassLayer(minY, maxY, count) {
    for (let i = 0; i < count; i++) {
      const y = minY + rand() * (maxY - minY);
      const x = rand() * 512;
      const scale = (y - 220) / 290;
      const h = (12 + rand() * 18) * scale;
      
      ctx.beginPath();
      ctx.moveTo(x, y);
      const lean = (rand() - 0.5) * 12 * scale;
      ctx.quadraticCurveTo(x + lean * 0.5, y - h * 0.5, x + lean, y - h);
      
      const r = 165 + Math.floor(rand() * 55);
      const g = 135 + Math.floor(rand() * 45);
      const b = 55 + Math.floor(rand() * 30);
      ctx.strokeStyle = `rgba(${r},${g},${b},${0.5 + rand() * 0.4})`;
      ctx.lineWidth = (1 + rand() * 1.5) * scale;
      ctx.stroke();
    }
  }

  // 2. Yellow Zebra Generator
  function drawYellowZebra(x, y, scale, flip, pose = 'stand', seedOffset = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip ? -scale : scale, scale);

    const isGrazing = pose === 'graze';
    const isLookBack = pose === 'lookback';

    // Ground Shadow
    ctx.save();
    ctx.scale(1, -1); // neutral flip for shadow calculation
    ctx.restore();
    ctx.fillStyle = 'rgba(35, 25, 10, 0.38)';
    ctx.beginPath();
    ctx.ellipse(0, 72, 62, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    // Helper for striped legs
    function drawLeg(hipX, hipY, kneeX, kneeY, ankleX, ankleY, hoofX, hoofY, isBackLayer) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(hipX - 11, hipY);
      ctx.lineTo(kneeX - 6, kneeY);
      ctx.lineTo(ankleX - 4.5, ankleY);
      ctx.lineTo(hoofX - 5.5, hoofY);
      ctx.lineTo(hoofX + 5.5, hoofY);
      ctx.lineTo(ankleX + 4.5, ankleY);
      ctx.lineTo(kneeX + 7, kneeY);
      ctx.lineTo(hipX + 11, hipY);
      ctx.closePath();

      // Base yellow coat
      const legGrad = ctx.createLinearGradient(hipX - 10, hipY, hipX + 10, hipY);
      if (isBackLayer) {
        legGrad.addColorStop(0, '#b58d1e');
        legGrad.addColorStop(0.5, '#d4aa2c');
        legGrad.addColorStop(1, '#9c7816');
      } else {
        legGrad.addColorStop(0, '#e3b932');
        legGrad.addColorStop(0.4, '#ffdf6b');
        legGrad.addColorStop(1, '#bd941c');
      }
      ctx.fillStyle = legGrad;
      ctx.fill();

      // Clip for leg stripes & hooves
      ctx.clip();

      // Stripes down the leg
      ctx.strokeStyle = isBackLayer ? '#1a1405' : '#241b07';
      ctx.lineWidth = 2.6;
      for (let sy = hipY; sy < hoofY - 6; sy += 6.5) {
        ctx.beginPath();
        ctx.moveTo(hipX - 25, sy);
        ctx.quadraticCurveTo(kneeX, sy + 3, hipX + 25, sy - 1);
        ctx.stroke();
      }

      // Dark pastern & hoof
      ctx.fillStyle = '#1a150e';
      ctx.fillRect(hoofX - 10, hoofY - 7, 20, 10);
      ctx.restore();
    }

    // Back Layer Legs (Far side)
    drawLeg(-42, 10, -47, 42, -51, 58, -49, 72, true); // Back left
    drawLeg(32, 12, 29, 42, 27, 58, 29, 72, true);     // Front left

    // Tail
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-54, -18);
    ctx.quadraticCurveTo(-72, 2, -67, 42);
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = '#ebd046';
    ctx.stroke();
    // Tail stripes
    ctx.strokeStyle = '#241b07';
    ctx.lineWidth = 2;
    for(let ty = -15; ty < 15; ty += 5) {
      ctx.beginPath();
      ctx.moveTo(-58, ty);
      ctx.lineTo(-66, ty + 2);
      ctx.stroke();
    }
    // Tail tuft
    ctx.fillStyle = '#1f1707';
    ctx.beginPath();
    ctx.moveTo(-64, 22);
    ctx.quadraticCurveTo(-74, 42, -68, 56);
    ctx.quadraticCurveTo(-59, 42, -62, 22);
    ctx.fill();
    ctx.restore();

    // Erect Mane (Drawn before neck so neck overlaps base)
    ctx.save();
    const manePath = new Path2D();
    if (isGrazing) {
      manePath.moveTo(22, -22);
      manePath.quadraticCurveTo(55, -2, 85, 22);
      manePath.lineTo(78, 30);
      manePath.lineTo(15, -12);
    } else if (isLookBack) {
      manePath.moveTo(22, -22);
      manePath.quadraticCurveTo(32, -50, 28, -72);
      manePath.lineTo(38, -70);
      manePath.lineTo(35, -18);
    } else {
      manePath.moveTo(20, -24);
      manePath.quadraticCurveTo(42, -52, 58, -76);
      manePath.lineTo(66, -70);
      manePath.quadraticCurveTo(48, -42, 30, -16);
    }
    ctx.clip(manePath);
    ctx.fillStyle = '#f7dc59';
    ctx.fill(manePath);
    ctx.strokeStyle = '#1f1707';
    ctx.lineWidth = 3.8;
    for (let i = -30; i < 90; i += 6.5) {
      ctx.beginPath();
      if (isGrazing) {
        ctx.moveTo(15 + i, -30 + i * 0.6);
        ctx.lineTo(5 + i, 10 + i * 0.6);
      } else {
        ctx.moveTo(10 + i * 0.6, -15 - i);
        ctx.lineTo(50 + i * 0.6, -5 - i);
      }
      ctx.stroke();
    }
    ctx.restore();

    // Main Body, Neck & Head Path
    const bodyPath = new Path2D();
    // Rump
    bodyPath.moveTo(-56, -14);
    bodyPath.bezierCurveTo(-58, -34, -36, -38, -20, -34);
    // Back
    bodyPath.quadraticCurveTo(4, -27, 24, -24);

    if (isGrazing) {
      // Lowered neck & head
      bodyPath.quadraticCurveTo(55, -5, 84, 24); // Top of neck
      bodyPath.lineTo(100, 48); // Snout bridge
      bodyPath.quadraticCurveTo(102, 56, 94, 57); // Muzzle
      bodyPath.lineTo(75, 43); // Jaw
      bodyPath.quadraticCurveTo(68, 44, 64, 34); // Cheek
      bodyPath.quadraticCurveTo(48, 22, 36, 12); // Throat
    } else if (isLookBack) {
      // Turned neck & head looking back
      bodyPath.quadraticCurveTo(34, -50, 32, -72);
      bodyPath.lineTo(10, -64); // Bridge looking back
      bodyPath.quadraticCurveTo(4, -58, 12, -53); // Muzzle
      bodyPath.lineTo(28, -50); // Jaw
      bodyPath.quadraticCurveTo(46, -25, 42, 5); // Front chest
    } else {
      // Upright alert neck & head
      bodyPath.quadraticCurveTo(44, -52, 58, -74); // Crest
      bodyPath.lineTo(84, -58); // Forehead to nose
      bodyPath.quadraticCurveTo(90, -52, 82, -47); // Muzzle tip
      bodyPath.lineTo(66, -48); // Mouth/chin
      bodyPath.quadraticCurveTo(57, -45, 53, -52); // Cheekbone
      bodyPath.quadraticCurveTo(50, -24, 42, 6); // Throat to chest
    }

    // Chest & Belly
    bodyPath.quadraticCurveTo(38, 18, 24, 18); // Chest
    bodyPath.bezierCurveTo(5, 24, -18, 22, -32, 12); // Belly
    bodyPath.quadraticCurveTo(-54, 10, -56, -14); // Flank
    bodyPath.closePath();

    // Fill Base Yellow Body with 3D Shading
    ctx.save();
    ctx.clip(bodyPath);

    const bodyGrad = ctx.createLinearGradient(0, -65, 0, 25);
    bodyGrad.addColorStop(0, '#ffea75');   // Sunlit top back
    bodyGrad.addColorStop(0.35, '#f5cc3b'); // Rich golden yellow mid
    bodyGrad.addColorStop(0.78, '#d4a61c'); // Shaded lower flank
    bodyGrad.addColorStop(0.92, '#fae278'); // Lighter yellow underbelly
    bodyGrad.addColorStop(1, '#b08812');    // Deep belly shadow
    ctx.fillStyle = bodyGrad;
    ctx.fillRect(-70, -90, 180, 160);

    // Subtle muscular highlight on rump and shoulder
    const rumpGrad = ctx.createRadialGradient(-35, -18, 2, -35, -18, 26);
    rumpGrad.addColorStop(0, 'rgba(255, 250, 180, 0.45)');
    rumpGrad.addColorStop(1, 'rgba(255, 250, 180, 0)');
    ctx.fillStyle = rumpGrad;
    ctx.fillRect(-70, -50, 70, 70);

    // ZEBRA STRIPES
    ctx.strokeStyle = '#211806';
    ctx.lineCap = 'round';

    // 1. Neck & Head Stripes
    if (isGrazing) {
      ctx.lineWidth = 3.8;
      for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        const nx = 26 + i * 7.5;
        const ny = -22 + i * 6;
        ctx.moveTo(nx, ny);
        ctx.quadraticCurveTo(nx - 6, ny + 14, nx - 14, ny + 28);
        ctx.stroke();
      }
      // Face stripes
      ctx.lineWidth = 2.2;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(78 + i * 4, 24 + i * 4);
        ctx.lineTo(66 + i * 4, 38 + i * 3);
        ctx.stroke();
      }
      // Dark yellow-black muzzle
      ctx.fillStyle = '#241c0c';
      ctx.beginPath();
      ctx.arc(96, 52, 9, 0, Math.PI * 2);
      ctx.fill();
    } else if (isLookBack) {
      ctx.lineWidth = 3.8;
      for (let i = 0; i < 7; i++) {
        ctx.beginPath();
        const ny = -65 + i * 7.5;
        ctx.moveTo(22, ny);
        ctx.quadraticCurveTo(32, ny + 4, 46, ny + 10);
        ctx.stroke();
      }
      ctx.fillStyle = '#241c0c';
      ctx.beginPath();
      ctx.arc(10, -58, 8, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.lineWidth = 4;
      for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        const nx = 24 + i * 4.2;
        const ny = -22 - i * 6.5;
        ctx.moveTo(nx, ny);
        ctx.quadraticCurveTo(nx + 10, ny + 10, nx + 22, ny + 22);
        ctx.stroke();
      }
      // Intricate facial stripes
      ctx.lineWidth = 2.2;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(62 + i * 4, -68 + i * 2);
        ctx.quadraticCurveTo(60 + i * 3, -55, 54 + i * 4, -46);
        ctx.stroke();
      }
      // Dark Muzzle
      ctx.fillStyle = '#241c0c';
      ctx.beginPath();
      ctx.arc(83, -52, 9, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Shoulder & Barrel Vertical Stripes (with Y-splits)
    ctx.lineWidth = 4.2;
    for (let i = 0; i < 7; i++) {
      const bx = 20 - i * 6.8 + (seedOffset % 3);
      ctx.beginPath();
      ctx.moveTo(bx, -30);
      ctx.bezierCurveTo(bx - 5, -10, bx + 4, 6, bx - 2, 19);
      ctx.stroke();

      // Occasional Y-branch
      if (i % 2 === 1) {
        ctx.beginPath();
        ctx.moveTo(bx - 1, -8);
        ctx.quadraticCurveTo(bx + 3, 5, bx + 2, 19);
        ctx.stroke();
      }
    }

    // 3. Hindquarters / Rump Chevron & Horizontal Stripes
    ctx.lineWidth = 4.4;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      const ry = -32 + i * 7.5;
      ctx.moveTo(-22, ry);
      ctx.quadraticCurveTo(-36, ry - 3, -58, ry + 8 + i * 2);
      ctx.stroke();
    }

    // Top dorsal shadow line & belly shadow
    const bellyShadow = ctx.createLinearGradient(0, 5, 0, 24);
    bellyShadow.addColorStop(0, 'rgba(80, 55, 5, 0)');
    bellyShadow.addColorStop(1, 'rgba(60, 40, 5, 0.45)');
    ctx.fillStyle = bellyShadow;
    ctx.fillRect(-60, 5, 110, 20);

    ctx.restore(); // End body clip

    // Ears & Eyes
    ctx.save();
    let earX = 56, earY = -72, eyeX = 64, eyeY = -61;
    if (isGrazing) {
      earX = 82; earY = 23; eyeX = 84; eyeY = 35;
    } else if (isLookBack) {
      earX = 30; earY = -71; eyeX = 22; eyeY = -61;
    }

    // Back Ear
    ctx.fillStyle = '#cca021';
    ctx.beginPath();
    ctx.ellipse(earX + 4, earY - 5, 3.5, 8.5, 0.35, 0, Math.PI * 2);
    ctx.fill();

    // Front Ear (Yellow with dark tip)
    ctx.fillStyle = '#f5cf42';
    ctx.beginPath();
    ctx.ellipse(earX - 2, earY - 5, 4, 9, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#241c0c';
    ctx.beginPath();
    ctx.ellipse(earX - 2.5, earY - 10, 2.8, 3.5, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5c481c';
    ctx.beginPath();
    ctx.ellipse(earX - 2, earY - 4, 2, 5.5, -0.15, 0, Math.PI * 2);
    ctx.fill();

    // Eye & White eyelashes/ring
    ctx.fillStyle = '#140f04';
    ctx.beginPath();
    ctx.arc(eyeX, eyeY, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff9d6';
    ctx.beginPath();
    ctx.arc(eyeX + 0.8, eyeY - 0.8, 0.9, 0, Math.PI * 2);
    ctx.fill();
    // Nostril highlight
    if (!isLookBack) {
      ctx.fillStyle = '#120d04';
      ctx.beginPath();
      ctx.ellipse(isGrazing ? 96 : 83, isGrazing ? 50 : -54, 2.2, 1.4, 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Foreground Legs (Near side)
    drawLeg(-33, 8, -36, 42, -39, 58, -37, 72, false); // Back right
    if (isGrazing) {
      drawLeg(35, 10, 42, 42, 45, 58, 46, 72, false);  // Front right stepped forward
    } else {
      drawLeg(38, 10, 37, 42, 36, 58, 38, 72, false);  // Front right
    }

    ctx.restore();
  }

  // 3. Yellow Dog Generator (Realistic Golden/Yellow Labradors)
  function drawYellowDog(x, y, scale, flip, pose = 'stand') {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip ? -scale : scale, scale);

    const isSitting = pose === 'sit';

    // Shadow
    ctx.fillStyle = 'rgba(30, 20, 8, 0.42)';
    ctx.beginPath();
    ctx.ellipse(isSitting ? 4 : 0, 52, isSitting ? 38 : 48, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    function drawDogLeg(x1, y1, x2, y2, x3, y3, w1, w2, isBack) {
      ctx.fillStyle = isBack ? '#c7991e' : '#f2c438';
      ctx.beginPath();
      ctx.moveTo(x1 - w1, y1);
      ctx.quadraticCurveTo(x2 - w2, y2, x3 - w2 * 0.8, y3);
      // Paw
      ctx.quadraticCurveTo(x3 + w2 * 1.6, y3 + 2, x3 + w2 * 1.5, y3 - 3);
      ctx.lineTo(x3 + w2 * 0.7, y3 - 5);
      ctx.quadraticCurveTo(x2 + w2, y2, x1 + w1, y1);
      ctx.closePath();
      ctx.fill();

      // Fur shading on leg
      const legShade = ctx.createLinearGradient(x1 - w1, y1, x1 + w1, y1);
      legShade.addColorStop(0, 'rgba(160, 115, 10, 0.4)');
      legShade.addColorStop(0.5, 'rgba(255, 235, 130, 0.2)');
      legShade.addColorStop(1, 'rgba(140, 95, 5, 0.5)');
      ctx.fillStyle = legShade;
      ctx.fill();
    }

    if (!isSitting) {
      // Standing Pose (Playful / Alert)
      // Back layer legs
      drawDogLeg(-30, 10, -36, 32, -38, 51, 9, 4.5, true);
      drawDogLeg(22, 12, 18, 32, 19, 51, 8, 4.2, true);

      // Wagging Tail
      ctx.beginPath();
      ctx.moveTo(-36, -6);
      ctx.quadraticCurveTo(-56, -12, -68, -26);
      ctx.quadraticCurveTo(-54, -2, -35, 3);
      ctx.fillStyle = '#e8b92e';
      ctx.fill();

      // Body & Neck
      const dogBody = new Path2D();
      dogBody.moveTo(-38, -4);
      dogBody.quadraticCurveTo(-40, -18, -22, -17); // Rump
      dogBody.quadraticCurveTo(2, -15, 20, -18); // Back
      dogBody.quadraticCurveTo(30, -32, 36, -42); // Neck crest
      dogBody.quadraticCurveTo(46, -46, 52, -37); // Skull top
      dogBody.lineTo(66, -31); // Muzzle bridge
      dogBody.quadraticCurveTo(68, -24, 61, -22); // Nose to upper lip
      dogBody.lineTo(48, -22); // Mouth line
      dogBody.quadraticCurveTo(45, -12, 36, 6); // Throat & chest
      dogBody.quadraticCurveTo(28, 17, 16, 14); // Brisket
      dogBody.quadraticCurveTo(-4, 15, -18, 6); // Tuck-up belly
      dogBody.quadraticCurveTo(-34, 8, -38, -4);
      dogBody.closePath();

      ctx.save();
      ctx.clip(dogBody);
      const coatGrad = ctx.createLinearGradient(0, -45, 0, 18);
      coatGrad.addColorStop(0, '#ffea70');
      coatGrad.addColorStop(0.4, '#f5c736');
      coatGrad.addColorStop(0.8, '#d4a017');
      coatGrad.addColorStop(1, '#a87b08');
      ctx.fillStyle = coatGrad;
      ctx.fillRect(-50, -55, 130, 80);

      // Soft golden fur highlights
      const chestHighlight = ctx.createRadialGradient(32, -5, 2, 32, -5, 22);
      chestHighlight.addColorStop(0, 'rgba(255, 248, 175, 0.65)');
      chestHighlight.addColorStop(1, 'rgba(255, 248, 175, 0)');
      ctx.fillStyle = chestHighlight;
      ctx.fillRect(5, -30, 50, 50);
      ctx.restore();

      // Happy Open Mouth & Pink Tongue
      ctx.fillStyle = '#362214';
      ctx.beginPath();
      ctx.moveTo(50, -23);
      ctx.lineTo(61, -21);
      ctx.lineTo(58, -16);
      ctx.quadraticCurveTo(51, -17, 48, -22);
      ctx.fill();
      // Tongue
      ctx.fillStyle = '#e86b7e';
      ctx.beginPath();
      ctx.moveTo(54, -20);
      ctx.quadraticCurveTo(61, -15, 58, -11);
      ctx.quadraticCurveTo(53, -12, 51, -19);
      ctx.fill();

      // Foreground Legs
      drawDogLeg(-24, 8, -28, 32, -29, 51, 10, 4.8, false);
      drawDogLeg(28, 10, 27, 32, 29, 51, 8.5, 4.5, false);

      // Floppy Ear
      ctx.fillStyle = '#c99614';
      ctx.beginPath();
      ctx.moveTo(39, -39);
      ctx.quadraticCurveTo(30, -34, 32, -20);
      ctx.quadraticCurveTo(38, -17, 44, -27);
      ctx.quadraticCurveTo(45, -36, 39, -39);
      ctx.fill();

      // Nose & Eye
      ctx.fillStyle = '#1f1712';
      ctx.beginPath();
      ctx.arc(65, -29, 3.2, 0, Math.PI * 2); // Nose
      ctx.fill();
      ctx.beginPath();
      ctx.arc(51, -34, 2.3, 0, Math.PI * 2); // Eye
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(51.7, -34.7, 0.8, 0, Math.PI * 2);
      ctx.fill();

    } else {
      // Sitting Pose
      // Tail resting on ground
      ctx.beginPath();
      ctx.moveTo(-22, 38);
      ctx.quadraticCurveTo(-48, 44, -56, 34);
      ctx.quadraticCurveTo(-44, 52, -18, 46);
      ctx.fillStyle = '#d9a921';
      ctx.fill();

      // Back leg tucked
      drawDogLeg(14, 15, 12, 34, 14, 50, 7.5, 4.2, true);

      // Sitting Body
      const sitBody = new Path2D();
      sitBody.moveTo(-24, 42); // Rump base
      sitBody.quadraticCurveTo(-28, 18, -8, -4); // Sloped back
      sitBody.quadraticCurveTo(6, -18, 14, -36); // Neck
      sitBody.quadraticCurveTo(22, -44, 31, -36); // Head top
      sitBody.lineTo(44, -30); // Snout
      sitBody.quadraticCurveTo(46, -22, 38, -21); // Muzzle
      sitBody.lineTo(27, -21); // Jaw
      sitBody.quadraticCurveTo(28, -5, 24, 14); // Chest
      sitBody.quadraticCurveTo(14, 34, -2, 44); // Belly to haunch
      sitBody.quadraticCurveTo(-16, 48, -24, 42);
      sitBody.closePath();

      ctx.save();
      ctx.clip(sitBody);
      const sitGrad = ctx.createLinearGradient(-20, -40, 30, 45);
      sitGrad.addColorStop(0, '#ffeb75');
      sitGrad.addColorStop(0.5, '#f2c335');
      sitGrad.addColorStop(0.85, '#cf9b15');
      sitGrad.addColorStop(1, '#9e7206');
      ctx.fillStyle = sitGrad;
      ctx.fillRect(-35, -50, 90, 105);
      ctx.restore();

      // Folded Hind Leg (Haunch)
      ctx.fillStyle = '#e6b627';
      ctx.beginPath();
      ctx.ellipse(-8, 33, 14, 11, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f2c63d';
      ctx.beginPath();
      ctx.roundRect(-8, 42, 18, 7, 3.5);
      ctx.fill();

      // Front Near Leg
      drawDogLeg(20, 12, 20, 33, 22, 51, 8, 4.5, false);

      // Floppy Ear
      ctx.fillStyle = '#c49110';
      ctx.beginPath();
      ctx.moveTo(18, -36);
      ctx.quadraticCurveTo(10, -30, 12, -17);
      ctx.quadraticCurveTo(18, -15, 23, -25);
      ctx.fill();

      // Nose & Eye
      ctx.fillStyle = '#1f1712';
      ctx.beginPath();
      ctx.arc(43, -28, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(29, -33, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(29.7, -33.7, 0.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // --- EXECUTE SCENE ---
  drawBackground();
  drawGrassLayer(250, 310, 450);

  // Back Row Zebras (Zebra 1, 2, 3)
  drawYellowZebra(105, 272, 0.68, false, 'stand', 1);    // Zebra 1: Left mid-ground
  drawYellowZebra(265, 264, 0.64, true, 'graze', 2);     // Zebra 2: Center mid-ground grazing
  drawYellowZebra(425, 274, 0.70, true, 'lookback', 3);  // Zebra 3: Right mid-ground looking back

  drawGrassLayer(305, 360, 500);

  // Mid-Foreground Zebras (Zebra 4, 5)
  drawYellowZebra(175, 325, 0.94, false, 'graze', 4);    // Zebra 4: Left-center foreground grazing
  drawYellowZebra(375, 332, 0.98, true, 'stand', 5);     // Zebra 5: Right foreground alert

  drawGrassLayer(355, 415, 500);

  // Foreground Yellow Dogs (Dog 1, 2)
  drawYellowDog(115, 412, 1.05, false, 'stand');         // Dog 1: Left foreground standing happily
  drawYellowDog(285, 420, 1.08, true, 'sit');            // Dog 2: Center-right foreground sitting

  // Foreground grass tufts overlapping paws/hooves for realism
  drawGrassLayer(410, 512, 750);

  // Warm Golden Hour Atmospheric Lighting Overlay
  const sunGlow = ctx.createRadialGradient(460, 40, 20, 300, 200, 520);
  sunGlow.addColorStop(0, 'rgba(255, 230, 150, 0.28)');
  sunGlow.addColorStop(0.5, 'rgba(255, 200, 90, 0.08)');
  sunGlow.addColorStop(1, 'rgba(40, 25, 5, 0.15)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, 512, 512);
}