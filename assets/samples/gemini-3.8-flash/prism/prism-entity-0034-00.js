async function render(stage) {
  const width = 512;
  const height = 512;

  stage.style.width = `${width}px`;
  stage.style.height = `${height}px`;
  stage.style.overflow = 'hidden';
  stage.style.position = 'relative';
  stage.style.backgroundColor = '#05030a';

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Utility random seeded
  let seed = 42;
  function rand() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }

  // --- BACKGROUND: Stadium Arena & Dark Stage Atmosphere ---
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, '#04020c');
  bgGrad.addColorStop(0.4, '#0a0518');
  bgGrad.addColorStop(0.7, '#120b22');
  bgGrad.addColorStop(1, '#08040f');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Distant stadium background haze / audience glow
  const ambGrad = ctx.createRadialGradient(256, 180, 20, 256, 200, 320);
  ambGrad.addColorStop(0, 'rgba(120, 30, 160, 0.25)');
  ambGrad.addColorStop(0.5, 'rgba(20, 40, 120, 0.2)');
  ambGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = ambGrad;
  ctx.fillRect(0, 0, width, height);

  // Stage Floor with slight reflective gloss
  const floorGrad = ctx.createLinearGradient(0, 360, 0, 512);
  floorGrad.addColorStop(0, '#100c1a');
  floorGrad.addColorStop(0.3, '#161024');
  floorGrad.addColorStop(1, '#06030a');
  ctx.beginPath();
  ctx.moveTo(0, 370);
  ctx.lineTo(width, 370);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fillStyle = floorGrad;
  ctx.fill();

  // Subtle floor grid / planks / reflective sheen
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.lineWidth = 1;
  for (let i = -100; i < width + 100; i += 38) {
    ctx.beginPath();
    ctx.moveTo(i, 370);
    ctx.lineTo(i * 1.4 - 100, height);
    ctx.stroke();
  }

  // --- VOLUMETRIC CONCERT LIGHT BEAMS ---
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  function drawLightCone(x, y, angle, spread, length, color, coreColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const grad = ctx.createRadialGradient(0, 0, 0, 0, length * 0.6, length);
    grad.addColorStop(0, color);
    grad.addColorStop(0.5, color.replace(/[\d\.]+\)$/, '0.25)'));
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-Math.tan(spread) * length, length);
    ctx.lineTo(Math.tan(spread) * length, length);
    ctx.closePath();
    ctx.fill();

    // Central intense beam
    const coreGrad = ctx.createLinearGradient(0, 0, 0, length * 0.8);
    coreGrad.addColorStop(0, coreColor);
    coreGrad.addColorStop(0.3, coreColor.replace(/[\d\.]+\)$/, '0.2)'));
    coreGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-Math.tan(spread * 0.25) * length, length * 0.8);
    ctx.lineTo(Math.tan(spread * 0.25) * length, length * 0.8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Concert lights angled down from truss
  drawLightCone(60, 20, 0.52, 0.28, 480, 'rgba(230, 40, 140, 0.45)', 'rgba(255, 180, 220, 0.6)');
  drawLightCone(450, 30, -0.48, 0.26, 490, 'rgba(0, 210, 255, 0.45)', 'rgba(180, 245, 255, 0.6)');
  drawLightCone(180, 10, 0.22, 0.22, 450, 'rgba(255, 170, 30, 0.4)', 'rgba(255, 230, 160, 0.55)');
  drawLightCone(340, 15, -0.22, 0.24, 460, 'rgba(160, 40, 240, 0.4)', 'rgba(230, 190, 255, 0.55)');
  drawLightCone(256, 10, -0.05, 0.25, 420, 'rgba(255, 240, 200, 0.3)', 'rgba(255, 255, 255, 0.4)');

  ctx.restore();

  // Rigging Truss Bar
  ctx.fillStyle = '#080610';
  ctx.fillRect(0, 8, width, 12);
  ctx.strokeStyle = '#1d172e';
  ctx.lineWidth = 2;
  for (let x = 0; x < width; x += 18) {
    ctx.beginPath();
    ctx.moveTo(x, 8);
    ctx.lineTo(x + 18, 20);
    ctx.lineTo(x + 36, 8);
    ctx.stroke();
  }

  // Spotlights hanging on truss
  const spotPositions = [60, 180, 256, 340, 450];
  spotPositions.forEach(px => {
    ctx.fillStyle = '#1c152a';
    ctx.fillRect(px - 10, 20, 20, 14);
    ctx.beginPath();
    ctx.arc(px, 34, 9, 0, Math.PI);
    ctx.fillStyle = '#ffeedd';
    ctx.fill();

    // Glow at lamp
    const lampGlow = ctx.createRadialGradient(px, 34, 2, px, 34, 24);
    lampGlow.addColorStop(0, 'rgba(255,255,240,0.9)');
    lampGlow.addColorStop(0.5, 'rgba(255,180,100,0.3)');
    lampGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = lampGlow;
    ctx.beginPath();
    ctx.arc(px, 34, 24, 0, Math.PI * 2);
    ctx.fill();
  });

  // --- BACKGROUND DRUMMER (WILL CHAMPION STYLE) ON RISER ---
  const riserX = 330;
  const riserY = 220;

  // Drum Riser Platform
  ctx.fillStyle = '#0e0b16';
  ctx.fillRect( riserX - 60, riserY + 95, 150, 45 );
  ctx.fillStyle = '#1b1428';
  ctx.fillRect( riserX - 62, riserY + 93, 154, 4 );

  // Drum Kit
  // Bass drum
  ctx.save();
  ctx.translate(riserX + 10, riserY + 70);
  ctx.beginPath();
  ctx.arc(0, 0, 32, 0, Math.PI * 2);
  ctx.fillStyle = '#14141e';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#2a243a';
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#6e5a88';
  ctx.stroke();

  // Subtle band logo hint on bass drum skin
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.fillStyle = '#0d0c14';
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.beginPath();
  ctx.arc(-8, -4, 10, 0, Math.PI*2);
  ctx.arc(8, -4, 10, 0, Math.PI*2);
  ctx.arc(0, 8, 10, 0, Math.PI*2);
  ctx.fill();
  ctx.restore();

  // Snare & Toms
  function drawTom(tx, ty, w, h, angle) {
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(angle);
    ctx.fillStyle = '#1e1c28';
    ctx.beginPath();
    ctx.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8d80a8';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // Rim highlight
    ctx.strokeStyle = 'rgba(255,200,240,0.5)';
    ctx.beginPath();
    ctx.ellipse(0, 0, w - 2, h - 2, 0, -Math.PI * 0.8, -Math.PI * 0.1);
    ctx.stroke();
    ctx.restore();
  }
  drawTom(riserX - 25, riserY + 50, 14, 6, -0.15); // Snare
  drawTom(riserX, riserY + 32, 12, 5, 0.1);        // Rack Tom 1
  drawTom(riserX + 24, riserY + 34, 13, 5.5, 0.2); // Rack Tom 2
  drawTom(riserX + 46, riserY + 60, 16, 7, -0.05); // Floor Tom

  // Cymbal Stands (Chrome thin lines)
  ctx.strokeStyle = '#5a556b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  // Crash 1 stand
  ctx.moveTo(riserX - 42, riserY + 80); ctx.lineTo(riserX - 42, riserY + 12);
  // Ride stand
  ctx.moveTo(riserX + 54, riserY + 80); ctx.lineTo(riserX + 54, riserY + 18);
  // Hi-hat stand
  ctx.moveTo(riserX - 35, riserY + 80); ctx.lineTo(riserX - 35, riserY + 36);
  ctx.stroke();

  // Cymbals (Warm metallic brass + rim reflections)
  function drawCymbal(cx, cy, rx, ry, tilt, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);
    const cymGrad = ctx.createLinearGradient(-rx, 0, rx, 0);
    cymGrad.addColorStop(0, '#c9933b');
    cymGrad.addColorStop(0.3, '#fae19a');
    cymGrad.addColorStop(0.7, '#8e621d');
    cymGrad.addColorStop(1, '#ffebaa');
    ctx.fillStyle = cymGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    // Cymbal bell center
    ctx.fillStyle = '#ffe9b3';
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * 0.2, ry * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
    // Edge highlight glow
    ctx.strokeStyle = 'rgba(255, 240, 180, 0.7)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  }
  drawCymbal(riserX - 44, riserY + 12, 22, 5, -0.22);
  drawCymbal(riserX + 55, riserY + 18, 24, 5.5, 0.2);
  drawCymbal(riserX - 35, riserY + 34, 15, 4, 0.05); // Hi-hats

  // Drummer Figure (Will) - Energetic silhouette with rim lighting
  ctx.save();
  // Body torso
  ctx.fillStyle = '#0f0c18';
  ctx.beginPath();
  ctx.moveTo(riserX - 10, riserY + 45);
  ctx.quadraticCurveTo(riserX - 16, riserY + 16, riserX - 6, riserY + 8);
  ctx.lineTo(riserX + 16, riserY + 8);
  ctx.quadraticCurveTo(riserX + 24, riserY + 20, riserX + 20, riserY + 45);
  ctx.closePath();
  ctx.fill();

  // Drummer Head & Hair
  ctx.beginPath();
  ctx.arc(riserX + 5, riserY - 2, 8.5, 0, Math.PI * 2);
  ctx.fillStyle = '#120f1b';
  ctx.fill();

  // Drummer Left Arm raised with stick in action
  ctx.strokeStyle = '#181224';
  ctx.lineWidth = 5.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(riserX - 12, riserY + 14);
  ctx.quadraticCurveTo(riserX - 28, riserY - 4, riserX - 22, riserY - 22);
  ctx.stroke();

  // Drumstick left (pointing down at cymbal/snare)
  ctx.strokeStyle = '#e0c89a';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(riserX - 22, riserY - 22);
  ctx.lineTo(riserX - 38, riserY + 4);
  ctx.stroke();

  // Drummer Right Arm mid-strike
  ctx.strokeStyle = '#181224';
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(riserX + 18, riserY + 14);
  ctx.quadraticCurveTo(riserX + 34, riserY + 6, riserX + 32, riserY + 22);
  ctx.stroke();

  // Drumstick right
  ctx.strokeStyle = '#e0c89a';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(riserX + 32, riserY + 22);
  ctx.lineTo(riserX + 12, riserY + 32);
  ctx.stroke();

  // Drummer Cyan/Pink Rimlight Highlights
  ctx.strokeStyle = 'rgba(0, 215, 255, 0.7)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(riserX + 6, riserY - 2, 8.5, -Math.PI * 0.7, -Math.PI * 0.15);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(riserX + 14, riserY + 8);
  ctx.lineTo(riserX + 22, riserY + 28);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 60, 160, 0.6)';
  ctx.beginPath();
  ctx.moveTo(riserX - 12, riserY + 12);
  ctx.lineTo(riserX - 24, riserY - 14);
  ctx.stroke();
  ctx.restore();

  // --- STAGE AMPS & MONITOR WEDGES ---
  // Amp stacks in mid-ground left
  ctx.fillStyle = '#0c0816';
  ctx.fillRect(25, 270, 48, 85);
  ctx.fillRect(78, 280, 42, 75);
  // Amp grilles
  ctx.fillStyle = '#181224';
  ctx.fillRect(28, 274, 42, 36);
  ctx.fillRect(28, 314, 42, 38);
  ctx.fillRect(81, 284, 36, 32);
  ctx.fillRect(81, 320, 36, 32);
  // Red LED power lights
  ctx.fillStyle = '#ff2020';
  ctx.beginPath();
  ctx.arc(32, 277, 1.5, 0, Math.PI * 2);
  ctx.arc(85, 287, 1.5, 0, Math.PI * 2);
  ctx.fill();

  // Stage wedge monitor near front
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(110, 420);
  ctx.lineTo(165, 415);
  ctx.lineTo(155, 442);
  ctx.lineTo(95, 442);
  ctx.closePath();
  ctx.fillStyle = '#0a0812';
  ctx.fill();
  ctx.strokeStyle = '#221935';
  ctx.stroke();
  ctx.restore();

  // Stage Cables across floor
  ctx.strokeStyle = '#08050e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(20, 440);
  ctx.bezierCurveTo(90, 420, 140, 470, 220, 430);
  ctx.bezierCurveTo(270, 410, 310, 440, 490, 430);
  ctx.stroke();

  // --- FOREGROUND HERO: CHRIS MARTIN PERFORMING ---
  // Position anchor
  const cmX = 222;
  const cmY = 145;

  ctx.save();

  // 1. Backlight Silhouette & Stage Halo behind Chris
  const chrisGlow = ctx.createRadialGradient(cmX + 20, cmY + 90, 20, cmX + 20, cmY + 90, 170);
  chrisGlow.addColorStop(0, 'rgba(255, 120, 190, 0.45)');
  chrisGlow.addColorStop(0.4, 'rgba(40, 170, 255, 0.25)');
  chrisGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = chrisGlow;
  ctx.fillRect(cmX - 160, cmY - 80, 380, 380);

  // 2. Microphone Stand & Cable (Behind parts of Chris, in front of stage)
  const micStandX = 186;
  const micStandY = 168;

  // Base and lower pole
  ctx.strokeStyle = '#2d2838';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(micStandX - 4, micStandY + 270);
  ctx.lineTo(micStandX + 6, micStandY + 40);
  ctx.stroke();

  // Chrome highlight on mic pole
  ctx.strokeStyle = 'rgba(255, 230, 255, 0.4)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(micStandX - 3, micStandY + 270);
  ctx.lineTo(micStandX + 7, micStandY + 40);
  ctx.stroke();

  // Mic Boom Arm angled toward Chris's mouth
  ctx.strokeStyle = '#433c52';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(micStandX + 6, micStandY + 55);
  ctx.lineTo(micStandX + 28, micStandY - 10);
  ctx.stroke();

  // Cable coiling around pole
  ctx.strokeStyle = '#120d1c';
  ctx.lineWidth = 1.8;
  for (let cy = micStandY + 60; cy < micStandY + 260; cy += 22) {
    ctx.beginPath();
    ctx.ellipse(micStandX + 1, cy, 5, 8, 0.3, 0, Math.PI);
    ctx.stroke();
  }

  // 3. Chris Martin - Legs & Trousers
  // Dark concert jeans/cargo pants with subtle creases and rim reflections
  ctx.fillStyle = '#110e19';

  // Left leg (stepped forward slightly, dynamic stance)
  ctx.beginPath();
  ctx.moveTo(cmX - 15, cmY + 225);
  ctx.lineTo(cmX - 42, cmY + 345);
  ctx.lineTo(cmX - 22, cmY + 350);
  ctx.lineTo(cmX + 2, cmY + 235);
  ctx.closePath();
  ctx.fill();

  // Right leg
  ctx.beginPath();
  ctx.moveTo(cmX + 5, cmY + 225);
  ctx.lineTo(cmX + 52, cmY + 340);
  ctx.lineTo(cmX + 72, cmY + 335);
  ctx.lineTo(cmX + 28, cmY + 220);
  ctx.closePath();
  ctx.fill();

  // Boots/Sneakers (typical concert trainers)
  ctx.fillStyle = '#221b2f';
  // Left shoe
  ctx.beginPath();
  ctx.ellipse(cmX - 40, cmY + 348, 16, 7, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(cmX - 52, cmY + 351, 24, 2.5); // white sole trim
  // Right shoe
  ctx.fillStyle = '#221b2f';
  ctx.beginPath();
  ctx.ellipse(cmX + 62, cmY + 342, 17, 7, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(cmX + 52, cmY + 345, 24, 2.5);

  // 4. Chris Martin Torso & T-shirt
  // Dark charcoal/blue fitted concert tee with fabric folds
  const torsoGrad = ctx.createLinearGradient(cmX - 30, cmY + 50, cmX + 45, cmY + 220);
  torsoGrad.addColorStop(0, '#241b2a');
  torsoGrad.addColorStop(0.5, '#181220');
  torsoGrad.addColorStop(1, '#0e0a14');

  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.moveTo(cmX - 18, cmY + 62);  // neck base
  ctx.lineTo(cmX - 42, cmY + 88);  // left shoulder
  ctx.lineTo(cmX - 30, cmY + 145); // left rib
  ctx.lineTo(cmX - 18, cmY + 225); // left waist
  ctx.lineTo(cmX + 28, cmY + 225); // right waist
  ctx.lineTo(cmX + 38, cmY + 145); // right rib
  ctx.lineTo(cmX + 44, cmY + 84);  // right shoulder
  ctx.lineTo(cmX + 12, cmY + 62);  // neck right
  ctx.closePath();
  ctx.fill();

  // Folds and creases on T-shirt
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cmX - 25, cmY + 115);
  ctx.quadraticCurveTo(cmX - 5, cmY + 130, cmX + 15, cmY + 120);
  ctx.moveTo(cmX - 20, cmY + 160);
  ctx.quadraticCurveTo(cmX, cmY + 172, cmX + 24, cmY + 158);
  ctx.stroke();

  // Subtle concert suspenders or harness straps (frequent Chris Martin concert look)
  ctx.strokeStyle = '#2b213c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cmX - 22, cmY + 82);
  ctx.lineTo(cmX - 10, cmY + 220);
  ctx.moveTo(cmX + 26, cmY + 80);
  ctx.lineTo(cmX + 14, cmY + 220);
  ctx.stroke();

  // 5. Left Arm (reaching up neck of guitar, fretting)
  // Skin tone base with concert stage lighting
  const skinTone = '#b8816c';
  const skinShadow = '#512d35';

  // Left upper arm & bicep
  ctx.save();
  ctx.fillStyle = skinTone;
  ctx.beginPath();
  ctx.moveTo(cmX - 42, cmY + 88);
  ctx.lineTo(cmX - 68, cmY + 122);
  ctx.lineTo(cmX - 54, cmY + 136);
  ctx.lineTo(cmX - 32, cmY + 104);
  ctx.closePath();
  ctx.fill();

  // Chris Martin Iconic Colorful Armband (Viva / Mylo era)
  const armBandY = cmY + 102;
  const bandColors = ['#44c2fd', '#ffe600', '#ff3366', '#a133ff', '#2bd980'];
  bandColors.forEach((col, idx) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cmX - 62 + idx * 2.2, armBandY + idx * 2.2);
    ctx.lineTo(cmX - 44 + idx * 2.2, armBandY + 12 + idx * 2.2);
    ctx.stroke();
  });

  // Left Forearm extending outward to hold guitar fretboard
  ctx.fillStyle = skinTone;
  ctx.beginPath();
  ctx.moveTo(cmX - 68, cmY + 122);
  ctx.lineTo(cmX - 110, cmY + 108);
  ctx.lineTo(cmX - 116, cmY + 120);
  ctx.lineTo(cmX - 54, cmY + 138);
  ctx.closePath();
  ctx.fill();

  // Left Hand fretting
  ctx.beginPath();
  ctx.ellipse(cmX - 115, cmY + 114, 9, 7, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 6. Acoustic Guitar (Central Piece)
  // Slung diagonally across torso
  ctx.save();
  ctx.translate(cmX - 10, cmY + 155);
  ctx.rotate(-0.32); // passionate energetic upward angle

  // Guitar Strap over right shoulder
  ctx.strokeStyle = '#221932';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(12, -45);
  ctx.lineTo(55, -95);
  ctx.stroke();
  // Strap neon thread accent
  ctx.strokeStyle = '#ff2a7a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(14, -45);
  ctx.lineTo(56, -95);
  ctx.stroke();

  // Guitar Body (Acoustic Dreadnought silhouette)
  // Warm natural spruce / aged mahogany top with custom colorful art splatters
  const guitarGrad = ctx.createLinearGradient(-50, -40, 50, 60);
  guitarGrad.addColorStop(0, '#caa268');
  guitarGrad.addColorStop(0.35, '#a4713c');
  guitarGrad.addColorStop(0.8, '#5c3312');
  guitarGrad.addColorStop(1, '#2c1404');

  // Draw acoustic body figure-8 shape
  ctx.beginPath();
  // Lower bout
  ctx.arc(32, 2, 42, -Math.PI * 0.45, Math.PI * 0.45, false);
  // Waist pinch bottom
  ctx.quadraticCurveTo(0, 32, -18, 18);
  // Upper bout left
  ctx.arc(-32, 2, 34, Math.PI * 0.35, Math.PI * 1.45, false);
  // Waist pinch top
  ctx.quadraticCurveTo(0, -32, 32, -40);
  ctx.closePath();
  ctx.fillStyle = guitarGrad;
  ctx.fill();

  // Guitar Purfling & Edge Binding
  ctx.strokeStyle = '#241203';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 235, 180, 0.4)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Custom colorful graffiti / spray accents on Martin's guitar (Coldplay concert trademark)
  ctx.save();
  ctx.clip(); // stay inside guitar body
  // Splatters
  const splatterColors = ['#00e5ff', '#ff007f', '#ffd600', '#ffffff'];
  splatterColors.forEach((sc, i) => {
    ctx.fillStyle = sc;
    ctx.beginPath();
    ctx.arc(15 + i * 8, -12 + (i % 2) * 16, 6 - i, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = sc;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(10 + i * 10, -18 + i * 8);
    ctx.lineTo(26 + i * 6, -4 + i * 12);
    ctx.stroke();
  });
  ctx.restore();

  // Sound hole with rosette rings
  ctx.beginPath();
  ctx.arc(-8, -2, 13.5, 0, Math.PI * 2);
  ctx.fillStyle = '#100702';
  ctx.fill();
  ctx.strokeStyle = '#f3ddb3';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-8, -2, 16.5, 0, Math.PI * 2);
  ctx.strokeStyle = '#4e2808';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Bridge
  ctx.fillStyle = '#1c0c04';
  ctx.fillRect(28, -12, 8, 22);
  ctx.fillStyle = '#ede2cf';
  ctx.fillRect(30, -10, 2, 18); // Bridge saddle

  // Guitar Neck extending left
  const neckGrad = ctx.createLinearGradient(-40, -4, -135, -4);
  neckGrad.addColorStop(0, '#532a10');
  neckGrad.addColorStop(1, '#2c1204');
  ctx.fillStyle = neckGrad;
  ctx.fillRect(-135, -7, 95, 12);

  // Fretboard surface (Rosewood)
  ctx.fillStyle = '#180e07';
  ctx.fillRect(-135, -6, 95, 10);

  // Frets & Markers
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 1;
  for (let f = -130; f < -42; f += 8.5) {
    ctx.beginPath();
    ctx.moveTo(f, -6);
    ctx.lineTo(f, 4);
    ctx.stroke();
  }

  // Headstock
  ctx.fillStyle = '#220e03';
  ctx.beginPath();
  ctx.moveTo(-135, -8);
  ctx.lineTo(-158, -9);
  ctx.lineTo(-160, 5);
  ctx.lineTo(-135, 5);
  ctx.closePath();
  ctx.fill();
  // Tuning pegs
  ctx.fillStyle = '#dcd2bf';
  for (let tp = -154; tp <= -138; tp += 6) {
    ctx.fillRect(tp, -12, 2.5, 3);
    ctx.fillRect(tp, 5.5, 2.5, 3);
  }

  // Guitar Strings catching brilliant stage light
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 0.8;
  for (let s = -4.5; s <= 3.5; s += 1.6) {
    ctx.beginPath();
    ctx.moveTo(-135, s * 0.7);
    ctx.lineTo(29, s);
    ctx.stroke();
  }

  ctx.restore();

  // 7. Right Arm & Strumming Hand
  ctx.save();
  // Right Shoulder & Bicep
  ctx.fillStyle = skinTone;
  ctx.beginPath();
  ctx.moveTo(cmX + 42, cmY + 84);
  ctx.lineTo(cmX + 64, cmY + 120);
  ctx.lineTo(cmX + 46, cmY + 132);
  ctx.lineTo(cmX + 28, cmY + 98);
  ctx.closePath();
  ctx.fill();

  // Forearm angling down across guitar body (mid-strum motion)
  ctx.beginPath();
  ctx.moveTo(cmX + 64, cmY + 120);
  ctx.lineTo(cmX + 24, cmY + 158);
  ctx.lineTo(cmX + 16, cmY + 144);
  ctx.lineTo(cmX + 48, cmY + 114);
  ctx.closePath();
  ctx.fill();

  // Hand & Strumming Fingers / Pick
  ctx.beginPath();
  ctx.ellipse(cmX + 16, cmY + 155, 8, 6, 0.4, 0, Math.PI * 2);
  ctx.fillStyle = skinTone;
  ctx.fill();
  // Plectrum flash highlight
  ctx.fillStyle = '#ffea70';
  ctx.beginPath();
  ctx.arc(cmX + 12, cmY + 158, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 8. Chris Martin Neck & Head (Tilted back, passionate singing expression)
  ctx.save();

  // Neck with tendon strain / singing exertion
  const neckX = cmX - 2;
  const neckY = cmY + 38;

  ctx.fillStyle = skinTone;
  ctx.beginPath();
  ctx.moveTo(neckX - 15, neckY + 25);
  ctx.lineTo(neckX - 11, neckY - 2);
  ctx.lineTo(neckX + 15, neckY - 2);
  ctx.lineTo(neckX + 18, neckY + 25);
  ctx.closePath();
  ctx.fill();

  // Neck muscle / throat contour
  ctx.strokeStyle = skinShadow;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(neckX - 2, neckY + 2);
  ctx.lineTo(neckX - 5, neckY + 22);
  ctx.stroke();

  // Head base - tilted up and slightly toward the microphone
  const headX = cmX + 2;
  const headY = cmY + 10;

  ctx.save();
  ctx.translate(headX, headY);
  ctx.rotate(-0.18); // passionate tilt back

  // Jaw & Face profile/3-quarter
  ctx.fillStyle = skinTone;
  ctx.beginPath();
  ctx.moveTo(-16, -14); // ear
  ctx.quadraticCurveTo(-14, 12, -4, 23); // jawline to chin
  ctx.quadraticCurveTo(8, 24, 14, 18);  // chin
  ctx.lineTo(19, 10);                  // lower lip
  ctx.lineTo(13, 3);                   // mouth cavity
  ctx.lineTo(21, -2);                  // upper lip & nose base
  ctx.lineTo(25, -12);                 // bridge of nose
  ctx.lineTo(18, -20);                 // forehead
  ctx.quadraticCurveTo(-2, -26, -16, -14); // brow to temple
  ctx.closePath();
  ctx.fill();

  // Ear
  ctx.fillStyle = '#a86a58';
  ctx.beginPath();
  ctx.ellipse(-14, -4, 4.5, 7, 0.1, 0, Math.PI * 2);
  ctx.fill();
  // In-ear stage monitor (Coldplay concert essential)
  ctx.fillStyle = '#2de2e6';
  ctx.beginPath();
  ctx.arc(-13, -3, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-13, -1);
  ctx.lineTo(-12, 10);
  ctx.stroke();

  // Open mouth singing passionately (singing high note)
  ctx.fillStyle = '#22080c';
  ctx.beginPath();
  ctx.ellipse(13, 8, 4.5, 6, 0.2, 0, Math.PI * 2);
  ctx.fill();
  // Teeth highlight
  ctx.fillStyle = '#fbf0eb';
  ctx.beginPath();
  ctx.arc(13, 5, 3.2, Math.PI, Math.PI * 2);
  ctx.fill();

  // Squinted / closed eye in emotional expression
  ctx.strokeStyle = '#43211b';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(8, -8);
  ctx.quadraticCurveTo(13, -6, 17, -10);
  ctx.stroke();

  // Eyebrow furrowed with emotion
  ctx.strokeStyle = '#321c17';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(6, -14);
  ctx.lineTo(18, -16);
  ctx.stroke();

  // Light stubble / beard shadow
  ctx.fillStyle = 'rgba(40, 20, 15, 0.22)';
  ctx.beginPath();
  ctx.arc(10, 16, 11, 0, Math.PI);
  ctx.fill();

  // Chris Martin signature messy, curly/textured hair
  ctx.fillStyle = '#2b1b13';
  ctx.beginPath();
  ctx.arc(0, -22, 18, Math.PI * 0.8, Math.PI * 2.1);
  ctx.fill();

  // Curls / locks clumps
  const hairCurls = [
    [-12, -26, 7], [-4, -30, 8.5], [6, -29, 8], [14, -25, 7],
    [2, -22, 9], [-8, -18, 8], [12, -18, 7.5], [-16, -14, 6]
  ];
  hairCurls.forEach(([hx, hy, hr]) => {
    ctx.beginPath();
    ctx.arc(hx, hy, hr, 0, Math.PI * 2);
    ctx.fillStyle = '#22150e';
    ctx.fill();
  });

  // Hair rimlight strands
  ctx.strokeStyle = 'rgba(255, 140, 220, 0.8)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(1, -24, 18, -Math.PI * 0.9, -Math.PI * 0.2);
  ctx.stroke();

  ctx.restore(); // Head transform
  ctx.restore(); // Neck/overall Chris

  // 9. Microphone Head right in front of Chris Martin's mouth
  ctx.save();
  const micHeadX = cmX + 22;
  const micHeadY = cmY + 22;

  // Shure SM58 metal grille
  const micGrad = ctx.createRadialGradient(micHeadX, micHeadY, 1, micHeadX, micHeadY, 8);
  micGrad.addColorStop(0, '#f2f2f7');
  micGrad.addColorStop(0.5, '#8c8c9a');
  micGrad.addColorStop(1, '#2c2b33');
  ctx.fillStyle = micGrad;
  ctx.beginPath();
  ctx.arc(micHeadX, micHeadY, 6.5, 0, Math.PI * 2);
  ctx.fill();
  // Mesh detail
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Mic handle
  ctx.fillStyle = '#18171f';
  ctx.save();
  ctx.translate(micHeadX, micHeadY);
  ctx.rotate(-0.55);
  ctx.fillRect(-3, 5, 6, 14);
  ctx.restore();
  ctx.restore();

  // 10. Powerful Rimlights on Chris Martin (Stage Concert Atmosphere)
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Magenta rim on left edges
  ctx.strokeStyle = 'rgba(255, 45, 150, 0.85)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  // Hair & face rim
  ctx.moveTo(cmX - 12, cmY - 14);
  ctx.quadraticCurveTo(cmX - 22, cmY + 10, cmX - 22, cmY + 45);
  // Left arm rim
  ctx.moveTo(cmX - 44, cmY + 88);
  ctx.lineTo(cmX - 70, cmY + 120);
  ctx.lineTo(cmX - 114, cmY + 112);
  // Torso rim
  ctx.moveTo(cmX - 32, cmY + 130);
  ctx.lineTo(cmX - 20, cmY + 220);
  ctx.stroke();

  // Cyan rim on right edges
  ctx.strokeStyle = 'rgba(0, 225, 255, 0.85)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  // Face & neck rim
  ctx.moveTo(cmX + 16, cmY - 8);
  ctx.lineTo(cmX + 24, cmY + 14);
  // Right shoulder & arm
  ctx.moveTo(cmX + 44, cmY + 84);
  ctx.lineTo(cmX + 66, cmY + 122);
  ctx.lineTo(cmX + 26, cmY + 158);
  // Right leg rim
  ctx.moveTo(cmX + 28, cmY + 225);
  ctx.lineTo(cmX + 70, cmY + 338);
  ctx.stroke();

  ctx.restore();

  // --- CONFETTI & DUST MOTES FLOATING IN LIGHT (Coldplay Signature) ---
  ctx.save();
  const confettiColors = ['#ff3377', '#00f0ff', '#ffe600', '#ffffff', '#a855f7', '#34d399'];
  for (let i = 0; i < 90; i++) {
    const px = (rand() * width);
    const py = (rand() * 410);
    const sz = 1.2 + rand() * 3.5;
    const rot = rand() * Math.PI;

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rot);
    ctx.fillStyle = confettiColors[Math.floor(rand() * confettiColors.length)];
    ctx.globalAlpha = 0.25 + rand() * 0.6;

    if (rand() > 0.4) {
      // Butterfly / rectangle confetti
      ctx.fillRect(-sz, -sz * 0.6, sz * 2, sz * 1.2);
    } else {
      // Glowing circular dust mote in spotlight
      ctx.beginPath();
      ctx.arc(0, 0, sz * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();

  // --- FOREGROUND: AUDIENCE SILHOUETTE & COLDPLAY XYBLOBANDS GLOW ---
  const crowdY = 465;

  // Crowd body mass silhouette
  ctx.fillStyle = '#040208';
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, crowdY + 15);
  for (let x = 0; x <= width; x += 12) {
    const wave = Math.sin(x * 0.08) * 6 + Math.cos(x * 0.03) * 8;
    ctx.lineTo(x, crowdY + wave);
  }
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  // Raised audience hands & arms
  const handPositions = [
    [24, 420], [52, 400], [85, 412], [120, 392], [148, 415],
    [175, 430], [210, 435], [260, 440], [295, 425], [330, 410],
    [372, 396], [405, 418], [440, 405], [475, 388], [498, 412]
  ];

  handPositions.forEach(([hx, hy]) => {
    ctx.fillStyle = '#040208';
    ctx.beginPath();
    ctx.moveTo(hx - 7, crowdY + 30);
    ctx.quadraticCurveTo(hx - 4, hy + 20, hx - 2, hy);
    // Finger splay
    ctx.lineTo(hx - 5, hy - 8);
    ctx.lineTo(hx - 2, hy - 3);
    ctx.lineTo(hx + 1, hy - 10);
    ctx.lineTo(hx + 3, hy - 4);
    ctx.lineTo(hx + 6, hy - 8);
    ctx.lineTo(hx + 5, hy);
    ctx.quadraticCurveTo(hx + 6, hy + 20, hx + 9, crowdY + 30);
    ctx.closePath();
    ctx.fill();

    // Coldplay LED Wristbands (Xylobands) illuminating wrists in crowd
    const bandColor = confettiColors[Math.floor(rand() * confettiColors.length)];
    ctx.fillStyle = bandColor;
    ctx.beginPath();
    ctx.arc(hx, hy + 12, 2.8, 0, Math.PI * 2);
    ctx.fill();

    // Wristband light bloom
    const wristGlow = ctx.createRadialGradient(hx, hy + 12, 1, hx, hy + 12, 14);
    wristGlow.addColorStop(0, bandColor);
    wristGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = wristGlow;
    ctx.beginPath();
    ctx.arc(hx, hy + 12, 14, 0, Math.PI * 2);
    ctx.fill();
  });

  // --- LENS OPTICS & CINEMATIC ATMOSPHERE ---
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Anamorphic horizontal lens flare streak from stage backlight
  const flareGrad = ctx.createLinearGradient(0, 0, width, 0);
  flareGrad.addColorStop(0, 'rgba(0, 200, 255, 0)');
  flareGrad.addColorStop(0.3, 'rgba(0, 220, 255, 0.15)');
  flareGrad.addColorStop(0.5, 'rgba(255, 230, 255, 0.45)');
  flareGrad.addColorStop(0.7, 'rgba(255, 60, 180, 0.2)');
  flareGrad.addColorStop(1, 'rgba(255, 40, 120, 0)');

  ctx.fillStyle = flareGrad;
  ctx.fillRect(0, 140, width, 4.5);
  ctx.fillRect(0, 141.5, width, 1.5);

  // Big gentle bokeh circles
  const bokehList = [
    [100, 120, 48, 'rgba(255, 60, 160, 0.08)'],
    [410, 160, 56, 'rgba(0, 200, 255, 0.08)'],
    [220, 80, 36, 'rgba(255, 220, 140, 0.1)'],
    [320, 260, 42, 'rgba(160, 50, 240, 0.06)']
  ];
  bokehList.forEach(([bx, by, br, bcol]) => {
    ctx.fillStyle = bcol;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();

  // Subtle vignette
  const vigGrad = ctx.createRadialGradient(width / 2, height / 2, 180, width / 2, height / 2, 330);
  vigGrad.addColorStop(0, 'rgba(0,0,0,0)');
  vigGrad.addColorStop(0.75, 'rgba(0,0,0,0.25)');
  vigGrad.addColorStop(1, 'rgba(0,0,0,0.7)');
  ctx.fillStyle = vigGrad;
  ctx.fillRect(0, 0, width, height);
}