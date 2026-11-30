async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Helper for deterministic pseudo-random numbers
  let seed = 42;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  // --- 1. SKY & BACKGROUND ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 260);
  skyGrad.addColorStop(0, '#4A89DC');
  skyGrad.addColorStop(0.6, '#89B8F6');
  skyGrad.addColorStop(1, '#DCEBFA');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 300);

  // Soft clouds
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  for (let i = 0; i < 15; i++) {
    ctx.beginPath();
    ctx.arc(40 + i * 35, 60 + Math.sin(i) * 20, 25 + (i % 3) * 12, 0, Math.PI * 2);
    ctx.fill();
  }

  // Distant Left Background Building (Rue Norvins)
  ctx.fillStyle = '#D8CFC4';
  ctx.beginPath();
  ctx.moveTo(0, 80);
  ctx.lineTo(105, 125);
  ctx.lineTo(105, 340);
  ctx.lineTo(0, 340);
  ctx.fill();

  // Left building details (windows & shutters)
  ctx.fillStyle = '#5C5852';
  for (let y = 140; y < 270; y += 50) {
    for (let x = 15; x < 85; x += 35) {
      ctx.fillRect(x, y, 16, 34);
      ctx.fillStyle = '#7D8471'; // Shutters
      ctx.fillRect(x - 6, y, 5, 34);
      ctx.fillRect(x + 17, y, 5, 34);
      ctx.fillStyle = '#5C5852';
    }
  }
  // Left street level shop (Yellowish/ochre Montmartre souvenir shop)
  ctx.fillStyle = '#CBA358';
  ctx.fillRect(0, 275, 100, 65);
  ctx.fillStyle = '#2B2B2B';
  ctx.fillRect(10, 288, 75, 45);

  // Distant Right Background Building (Rue des Saules)
  ctx.fillStyle = '#DFD5C8';
  ctx.beginPath();
  ctx.moveTo(395, 65);
  ctx.lineTo(512, 35);
  ctx.lineTo(512, 350);
  ctx.lineTo(395, 350);
  ctx.fill();

  // Right building details
  for (let y = 95; y < 260; y += 58) {
    for (let x = 415; x < 495; x += 42) {
      ctx.fillStyle = '#3E464C';
      ctx.fillRect(x, y, 22, 42);
      // Wrought iron balcony
      ctx.fillStyle = '#222';
      ctx.fillRect(x - 3, y + 32, 28, 10);
    }
  }

  // Background foliage (Tree behind right street)
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = i % 3 === 0 ? '#5C8240' : (i % 2 === 0 ? '#3E5E26' : '#2C461B');
    ctx.beginPath();
    ctx.arc(365 + rand() * 55, 160 + rand() * 110, 8 + rand() * 14, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- 2. COBBLESTONE STREET ---
  const roadGrad = ctx.createLinearGradient(0, 320, 0, 512);
  roadGrad.addColorStop(0, '#968F87');
  roadGrad.addColorStop(0.3, '#827B75');
  roadGrad.addColorStop(1, '#58534E');
  ctx.fillStyle = roadGrad;
  ctx.fillRect(0, 320, 512, 192);

  // Perspective cobblestone curves
  for (let r = 0; r < 30; r++) {
    let t = r / 30;
    let y = 328 + Math.pow(t, 1.35) * 184;
    let h = 2.5 + t * 6.5;
    let wBase = 6 + t * 18;

    for (let x = -30; x < 540; x += wBase + 1.5) {
      let curveOffset = Math.sin((x / 512) * Math.PI) * (12 + t * 28);
      let stoneY = y + curveOffset;
      let stoneX = x + (r % 2) * (wBase / 2);

      let shade = 100 + Math.floor(rand() * 50) - t * 20;
      let warm = Math.floor(rand() * 14) - 5;
      ctx.fillStyle = `rgb(${shade + warm}, ${shade}, ${shade - warm})`;

      ctx.beginPath();
      ctx.roundRect(stoneX, stoneY, wBase, h, 1.5);
      ctx.fill();

      ctx.strokeStyle = `rgba(35, 30, 28, ${0.3 + t * 0.35})`;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Sunlit top edge highlight
      if (rand() > 0.4) {
        ctx.fillStyle = `rgba(255, 255, 255, 0.15)`;
        ctx.fillRect(stoneX + 1, stoneY + 0.5, wBase - 2, 1);
      }
    }
  }

  // Sidewalk / Curb apron under the restaurant terrace
  ctx.fillStyle = '#B8B0A4';
  ctx.beginPath();
  ctx.moveTo(45, 345);
  ctx.quadraticCurveTo(240, 375, 465, 348);
  ctx.quadraticCurveTo(240, 362, 45, 336);
  ctx.fill();
  ctx.strokeStyle = '#6E675F';
  ctx.lineWidth = 2;
  ctx.stroke();

  // --- 3. LE CONSULAT BUILDING ---
  // Left angled side wall (showing depth & wedge shape)
  ctx.fillStyle = '#DFDBD2';
  ctx.beginPath();
  ctx.moveTo(100, 92);
  ctx.lineTo(132, 68);
  ctx.lineTo(132, 345);
  ctx.lineTo(100, 340);
  ctx.fill();

  // Right slight depth wall
  ctx.fillStyle = '#D5D0C5';
  ctx.beginPath();
  ctx.moveTo(352, 68);
  ctx.lineTo(372, 82);
  ctx.lineTo(372, 345);
  ctx.lineTo(352, 345);
  ctx.fill();

  // Zinc / Slate Roof & Chimneys
  ctx.fillStyle = '#4A525D';
  ctx.beginPath();
  ctx.moveTo(128, 68);
  ctx.lineTo(155, 36);
  ctx.lineTo(330, 36);
  ctx.lineTo(356, 68);
  ctx.closePath();
  ctx.fill();

  // Roof ridge and Parisian chimney pots
  ctx.fillStyle = '#C87D55';
  [185, 200, 290, 305].forEach(cx => {
    ctx.fillRect(cx, 22, 8, 14);
    ctx.fillStyle = '#9E5834';
    ctx.fillRect(cx - 1, 20, 10, 3);
    ctx.fillStyle = '#C87D55';
  });

  // Main Front White Facade
  const facadeGrad = ctx.createLinearGradient(132, 68, 352, 345);
  facadeGrad.addColorStop(0, '#FDFBF7');
  facadeGrad.addColorStop(0.5, '#F7F4EE');
  facadeGrad.addColorStop(1, '#EAE5DC');
  ctx.fillStyle = facadeGrad;
  ctx.fillRect(132, 68, 220, 277);

  // Subtle horizontal architectural moldings / cornices
  ctx.fillStyle = '#DED8CE';
  ctx.fillRect(128, 65, 228, 6);
  ctx.fillRect(130, 150, 224, 4);
  ctx.fillRect(130, 178, 224, 4);
  ctx.fillRect(130, 248, 224, 5);
  ctx.strokeStyle = '#C2BBAE';
  ctx.lineWidth = 1;
  ctx.strokeRect(132, 68, 220, 277);

  // --- TOP FLOOR (2nd Floor): Windows, Shutters, Flower Boxes & French Flag ---
  function drawTopWindow(wx, wy) {
    // Open louvered shutters
    ctx.fillStyle = '#E5E0D8';
    ctx.strokeStyle = '#B5AFA6';
    ctx.lineWidth = 1;
    ctx.fillRect(wx - 15, wy, 14, 58);
    ctx.strokeRect(wx - 15, wy, 14, 58);
    ctx.fillRect(wx + 39, wy, 14, 58);
    ctx.strokeRect(wx + 39, wy, 14, 58);
    for (let ly = wy + 4; ly < wy + 54; ly += 4) {
      ctx.beginPath();
      ctx.moveTo(wx - 13, ly); ctx.lineTo(wx - 3, ly);
      ctx.moveTo(wx + 41, ly); ctx.lineTo(wx + 51, ly);
      ctx.stroke();
    }

    // Recessed window frame
    ctx.fillStyle = '#D0C9C0';
    ctx.fillRect(wx - 2, wy - 2, 42, 60);

    // Dark glass panes with reflection
    ctx.fillStyle = '#24303C';
    ctx.fillRect(wx, wy, 38, 56);
    ctx.fillStyle = 'rgba(170, 210, 245, 0.22)';
    ctx.beginPath();
    ctx.moveTo(wx, wy); ctx.lineTo(wx + 24, wy); ctx.lineTo(wx, wy + 40);
    ctx.fill();

    // White mullions
    ctx.strokeStyle = '#F7F5F0';
    ctx.lineWidth = 2;
    ctx.strokeRect(wx + 1, wy + 1, 36, 54);
    ctx.beginPath();
    ctx.moveTo(wx + 19, wy); ctx.lineTo(wx + 19, wy + 56);
    ctx.moveTo(wx, wy + 19); ctx.lineTo(wx + 38, wy + 19);
    ctx.moveTo(wx, wy + 38); ctx.lineTo(wx + 38, wy + 38);
    ctx.stroke();

    // Flower box & lush red geraniums
    ctx.fillStyle = '#4A382B';
    ctx.fillRect(wx - 5, wy + 50, 48, 9);

    // Green leaves
    for (let i = 0; i < 32; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#274E13' : '#38761D';
      ctx.beginPath();
      ctx.arc(wx - 5 + rand() * 48, wy + 45 + rand() * 12, 3.5 + rand() * 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    // Red blossoms
    for (let i = 0; i < 28; i++) {
      ctx.fillStyle = i % 3 === 0 ? '#FF2A2A' : (i % 2 === 0 ? '#D91414' : '#A60808');
      ctx.beginPath();
      ctx.arc(wx - 4 + rand() * 46, wy + 42 + rand() * 13, 2.5 + rand() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawTopWindow(162, 82);
  drawTopWindow(284, 82);

  // Small French Flag hanging from left window box
  ctx.save();
  ctx.strokeStyle = '#A09080';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(182, 134);
  ctx.lineTo(154, 152);
  ctx.stroke();

  // Flag fabric (Blue, White, Red)
  ctx.beginPath();
  ctx.moveTo(175, 138); ctx.lineTo(168, 143); ctx.lineTo(172, 162); ctx.lineTo(179, 158);
  ctx.fillStyle = '#002395'; ctx.fill();

  ctx.beginPath();
  ctx.moveTo(168, 143); ctx.lineTo(161, 147); ctx.lineTo(165, 165); ctx.lineTo(172, 162);
  ctx.fillStyle = '#FFFFFF'; ctx.fill();

  ctx.beginPath();
  ctx.moveTo(161, 147); ctx.lineTo(154, 152); ctx.lineTo(158, 169); ctx.lineTo(165, 165);
  ctx.fillStyle = '#ED2939'; ctx.fill();
  ctx.restore();

  // --- MAIN UPPER SIGN: "LE CONSULAT" ---
  // Signboard panel
  ctx.fillStyle = '#FCFBF7';
  ctx.fillRect(142, 153, 200, 24);
  ctx.strokeStyle = '#D5CFC4';
  ctx.lineWidth = 1;
  ctx.strokeRect(142, 153, 200, 24);

  // 3D Bold Red Letters
  ctx.font = '900 20px "Arial Black", Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  // 3D drop extrusion
  ctx.fillStyle = '#6E0A0A';
  ctx.fillText('LE CONSULAT', 243.5, 166.5);
  ctx.fillText('LE CONSULAT', 243, 166);
  // Main vibrant red face
  ctx.fillStyle = '#D91E26';
  ctx.fillText('LE CONSULAT', 242, 165);

  // --- FIRST FLOOR: Windows, Individual Red Awnings & Center Logo ---
  function drawFirstFloorWindow(wx, wy) {
    // Window glass & frame
    ctx.fillStyle = '#232C33';
    ctx.fillRect(wx, wy + 15, 42, 46);
    ctx.strokeStyle = '#F2EFE9';
    ctx.lineWidth = 2;
    ctx.strokeRect(wx + 1, wy + 15, 40, 45);
    ctx.beginPath();
    ctx.moveTo(wx + 21, wy + 15); ctx.lineTo(wx + 21, wy + 61);
    ctx.moveTo(wx, wy + 38); ctx.lineTo(wx + 42, wy + 38);
    ctx.stroke();

    // Wrought iron guard rail
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(wx - 2, wy + 46, 46, 15);
    for (let bx = wx + 2; bx < wx + 42; bx += 5) {
      ctx.beginPath();
      ctx.moveTo(bx, wy + 46); ctx.lineTo(bx, wy + 61);
      ctx.stroke();
    }

    // Individual Red Wedge Awning (canopy)
    const awnGrad = ctx.createLinearGradient(wx, wy, wx, wy + 22);
    awnGrad.addColorStop(0, '#B5121B');
    awnGrad.addColorStop(0.7, '#E01E26');
    awnGrad.addColorStop(1, '#9E0E16');
    ctx.fillStyle = awnGrad;
    ctx.beginPath();
    ctx.moveTo(wx - 2, wy);
    ctx.lineTo(wx + 44, wy);
    ctx.lineTo(wx + 48, wy + 20);
    ctx.lineTo(wx - 6, wy + 20);
    ctx.closePath();
    ctx.fill();

    // Scalloped valance
    ctx.fillStyle = '#8F0B12';
    ctx.fillRect(wx - 6, wy + 20, 54, 4);
    ctx.strokeStyle = '#F5E6C8';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(wx - 6, wy + 20); ctx.lineTo(wx + 48, wy + 20);
    ctx.stroke();
  }

  drawFirstFloorWindow(158, 185);
  drawFirstFloorWindow(284, 185);

  // Distinctive Red & White Square Logo between 1st-floor windows
  ctx.save();
  const lx = 224, ly = 192, lw = 36, lh = 36;
  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.fillRect(lx + 2, ly + 2, lw, lh);
  // White plaque
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(lx, ly, lw, lh);
  ctx.strokeStyle = '#C91A22';
  ctx.lineWidth = 2;
  ctx.strokeRect(lx + 2, ly + 2, lw - 4, lh - 4);
  // Inner red diamond / crest graphic
  ctx.fillStyle = '#C91A22';
  ctx.beginPath();
  ctx.moveTo(lx + lw / 2, ly + 5);
  ctx.lineTo(lx + lw - 5, ly + lh / 2);
  ctx.lineTo(lx + lw / 2, ly + lh - 5);
  ctx.lineTo(lx + 5, ly + lh / 2);
  ctx.closePath();
  ctx.fill();
  // Tiny white emblem inside
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 6px sans-serif';
  ctx.fillText('PARIS', lx + lw / 2, ly + lh / 2 - 2);
  ctx.fillText('1890', lx + lw / 2, ly + lh / 2 + 5);
  ctx.restore();

  // --- GROUND FLOOR FACADE (Under Awning Shadow) ---
  ctx.fillStyle = '#2B1D19';
  ctx.fillRect(132, 265, 220, 82);

  // Classic burgundy wood paneling & storefront windows
  ctx.fillStyle = '#5E1318';
  ctx.fillRect(135, 270, 214, 77);

  // Warm interior glow in restaurant windows
  const glowGrad = ctx.createRadialGradient(180, 305, 5, 180, 305, 45);
  glowGrad.addColorStop(0, '#FFE599');
  glowGrad.addColorStop(0.5, '#C27BA0');
  glowGrad.addColorStop(1, '#201A1E');
  ctx.fillStyle = glowGrad;
  ctx.fillRect(145, 280, 58, 42);
  ctx.fillRect(280, 280, 58, 42);

  // Center entrance doorway
  ctx.fillStyle = '#1C1412';
  ctx.fillRect(220, 280, 44, 65);
  ctx.fillStyle = '#F3C663'; // Interior chandelier / sconce glow
  ctx.beginPath();
  ctx.arc(242, 294, 4, 0, Math.PI * 2);
  ctx.fill();

  // Menu boards flanking the door
  ctx.fillStyle = '#F5F0E6';
  ctx.fillRect(206, 290, 11, 16);
  ctx.fillRect(267, 290, 11, 16);

  // --- LARGE STRIPED RETRACTABLE AWNING (Teal Green & Vibrant Red) ---
  const awningTopY = 250;
  const awningBotY = 282;
  const valanceBotY = 297;
  const topLeftX = 130, topRightX = 354;
  const botLeftX = 112, botRightX = 372;
  const numStripes = 17;

  for (let i = 0; i < numStripes; i++) {
    let t1 = i / numStripes;
    let t2 = (i + 1) / numStripes;

    let tx1 = topLeftX + t1 * (topRightX - topLeftX);
    let tx2 = topLeftX + t2 * (topRightX - topLeftX);
    let bx1 = botLeftX + t1 * (botRightX - botLeftX);
    let bx2 = botLeftX + t2 * (botRightX - botLeftX);

    // Alternating Teal Green & Red stripes
    const isRed = i % 2 === 0;
    ctx.fillStyle = isRed ? '#D11F26' : '#0E6B5E';
    ctx.beginPath();
    ctx.moveTo(tx1, awningTopY);
    ctx.lineTo(tx2, awningTopY);
    ctx.lineTo(bx2, awningBotY);
    ctx.lineTo(bx1, awningBotY);
    ctx.closePath();
    ctx.fill();

    // Thin cream pinstripe divider
    ctx.strokeStyle = 'rgba(255, 250, 240, 0.45)';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Hanging Valance stripe
    ctx.fillStyle = isRed ? '#AD141B' : '#094D43';
    ctx.beginPath();
    ctx.moveTo(bx1, awningBotY);
    ctx.lineTo(bx2, awningBotY);
    ctx.lineTo(bx2, valanceBotY);
    ctx.quadraticCurveTo((bx1 + bx2) / 2, valanceBotY + 3, bx1, valanceBotY);
    ctx.closePath();
    ctx.fill();
  }

  // Sunlit highlight & shadow gradient across awning slope
  const slopeOverlay = ctx.createLinearGradient(0, awningTopY, 0, awningBotY);
  slopeOverlay.addColorStop(0, 'rgba(0,0,0,0.25)');
  slopeOverlay.addColorStop(0.5, 'rgba(255,255,255,0.12)');
  slopeOverlay.addColorStop(1, 'rgba(0,0,0,0.2)');
  ctx.fillStyle = slopeOverlay;
  ctx.beginPath();
  ctx.moveTo(topLeftX, awningTopY);
  ctx.lineTo(topRightX, awningTopY);
  ctx.lineTo(botRightX, awningBotY);
  ctx.lineTo(botLeftX, awningBotY);
  ctx.fill();

  // Valance Text: "RESTAURANT" and "LE CONSULAT"
  ctx.fillStyle = '#FFFDF9';
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 2;
  ctx.font = 'bold 9.5px "Georgia", serif';
  ctx.textAlign = 'center';
  ctx.fillText('RESTAURANT          LE CONSULAT', 242, 290);
  ctx.shadowBlur = 0;

  // Left Side Red Awning (Wrapping around the left corner of the building)
  ctx.fillStyle = '#C41920';
  ctx.beginPath();
  ctx.moveTo(100, 255);
  ctx.lineTo(130, 250);
  ctx.lineTo(112, 282);
  ctx.lineTo(84, 285);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#961016';
  ctx.fillRect(84, 285, 28, 11);
  ctx.fillStyle = '#FFF';
  ctx.font = 'bold 7px serif';
  ctx.fillText('CAFE', 98, 291);

  // --- RIGHT SIDE LARGE RED PARASOL ---
  // Parasol pole
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(395, 265);
  ctx.lineTo(395, 345);
  ctx.stroke();

  // Parasol canopy
  const paraGrad = ctx.createLinearGradient(335, 240, 460, 280);
  paraGrad.addColorStop(0, '#E3242B');
  paraGrad.addColorStop(0.6, '#C4151C');
  paraGrad.addColorStop(1, '#8C0D12');
  ctx.fillStyle = paraGrad;
  ctx.beginPath();
  ctx.moveTo(398, 244);
  ctx.lineTo(465, 272);
  ctx.lineTo(335, 274);
  ctx.closePath();
  ctx.fill();

  // Parasol ribs & valance
  ctx.fillStyle = '#9E1116';
  ctx.fillRect(335, 273, 130, 7);
  ctx.fillStyle = '#FFF';
  ctx.font = 'bold 6.5px sans-serif';
  ctx.fillText('LE CONSULAT', 400, 277);

  // --- 4. BACKGROUND STREET PEDESTRIANS (Right Alleyway & Left Corner) ---
  function drawPedestrian(px, py, scale, shirtCol, pantsCol, hairCol) {
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(scale, scale);

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 32, 8, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Legs
    ctx.fillStyle = pantsCol;
    ctx.fillRect(-5, 14, 4, 17);
    ctx.fillRect(1, 14, 4, 17);

    // Torso
    ctx.fillStyle = shirtCol;
    ctx.beginPath();
    ctx.roundRect(-7, -2, 14, 18, 3);
    ctx.fill();

    // Head & Hair
    ctx.fillStyle = '#F1C27D';
    ctx.beginPath();
    ctx.arc(0, -7, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = hairCol;
    ctx.beginPath();
    ctx.arc(0, -8.5, 4.5, Math.PI, 0);
    ctx.fill();

    ctx.restore();
  }

  // Tourists strolling in background streets
  drawPedestrian(38, 322, 0.72, '#E67E22', '#2C3E50', '#3B2219');
  drawPedestrian(55, 325, 0.75, '#F5F5F5', '#34495E', '#D4AC0D');
  drawPedestrian(448, 318, 0.68, '#3498DB', '#2C3E50', '#111');
  drawPedestrian(465, 322, 0.72, '#E74C3C', '#ECF0F1', '#5D4037');
  drawPedestrian(482, 328, 0.78, '#2ECC71', '#222', '#222');

  // --- 5. OUTDOOR TERRACE: PATRONS, BISTRO TABLES & WICKER CHAIRS ---
  // Waiter standing near doorway
  ctx.save();
  ctx.translate(238, 324);
  ctx.fillStyle = '#111'; // Black trousers & vest
  ctx.fillRect(-5, 12, 4, 18);
  ctx.fillRect(1, 12, 4, 18);
  ctx.fillStyle = '#FFF'; // White shirt & long bistro apron
  ctx.fillRect(-6, -2, 12, 15);
  ctx.fillRect(-5, 10, 10, 12);
  ctx.fillStyle = '#1C1C1C'; // Vest
  ctx.fillRect(-5, -1, 10, 11);
  ctx.fillStyle = '#F1C27D';
  ctx.beginPath(); ctx.arc(0, -6, 4, 0, Math.PI * 2); ctx.fill();
  // Silver tray with drinks
  ctx.fillStyle = '#BDC3C7';
  ctx.beginPath(); ctx.ellipse(-9, 4, 7, 2.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#E74C3C';
  ctx.fillRect(-11, 0, 2, 4);
  ctx.restore();

  // Seated Patron Helper
  function drawSeatedPatron(x, y, shirtColor, hairColor, facingDir, hasHat = false) {
    ctx.save();
    ctx.translate(x, y);

    // Legs under chair/table
    ctx.fillStyle = '#2C3A47';
    ctx.fillRect(-5, 12, 5, 15);
    ctx.fillRect(1, 12, 5, 15);

    // Torso / Jacket / Casual top
    ctx.fillStyle = shirtColor;
    ctx.beginPath();
    ctx.roundRect(-9, -4, 18, 18, 5);
    ctx.fill();

    // Arms gesturing or resting on table
    ctx.strokeStyle = shirtColor;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(facingDir * 5, 0);
    ctx.lineTo(facingDir * 13, 7);
    ctx.stroke();

    // Head
    ctx.fillStyle = '#F3C69F';
    ctx.beginPath();
    ctx.arc(0, -11, 5.5, 0, Math.PI * 2);
    ctx.fill();

    // Hair or Hat
    if (hasHat) {
      ctx.fillStyle = '#F5E6C4';
      ctx.beginPath();
      ctx.ellipse(0, -14, 9, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-5, -18, 10, 4);
    } else {
      ctx.fillStyle = hairColor;
      ctx.beginPath();
      ctx.arc(0, -12.5, 5.7, Math.PI * 0.9, Math.PI * 2.1);
      ctx.fill();
    }

    ctx.restore();
  }

  // Parisian Wicker Bistro Chair Helper
  function drawBistroChair(x, y, facing = 'front') {
    ctx.save();
    ctx.translate(x, y);

    // Floor shadow
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 27, 10, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rattan / Bamboo legs
    ctx.strokeStyle = '#5C3A21';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-7, 11); ctx.lineTo(-9, 27);
    ctx.moveTo(7, 11);  ctx.lineTo(9, 27);
    ctx.moveTo(-5, 11); ctx.lineTo(-5, 25);
    ctx.moveTo(5, 11);  ctx.lineTo(5, 25);
    ctx.stroke();

    // Seat cushion
    ctx.fillStyle = '#B88B4A';
    ctx.beginPath();
    ctx.ellipse(0, 11, 9.5, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#6E1414';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Rounded wicker back
    if (facing !== 'front') {
      ctx.fillStyle = '#D4A76A';
      ctx.beginPath();
      ctx.ellipse(0, -1, 9, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      // Classic Parisian woven diamond pattern (Red & Cream chevron)
      ctx.strokeStyle = '#8B1E24';
      ctx.lineWidth = 1;
      for (let i = -5; i <= 5; i += 3.5) {
        ctx.beginPath();
        ctx.moveTo(i, -9); ctx.lineTo(i + 2, 7);
        ctx.moveTo(-7, i); ctx.lineTo(7, i);
        ctx.stroke();
      }

      // Bentwood outer rim
      ctx.strokeStyle = '#5C3A21';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, -1, 9, 10, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  // Round Bistro Table Helper
  function drawBistroTable(x, y) {
    ctx.save();
    ctx.translate(x, y);

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.beginPath();
    ctx.ellipse(0, 27, 13, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cast iron pedestal leg & claw base
    ctx.strokeStyle = '#1E1E1E';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(0, 4); ctx.lineTo(0, 25);
    ctx.moveTo(-8, 27); ctx.lineTo(0, 23); ctx.lineTo(8, 27);
    ctx.moveTo(0, 23); ctx.lineTo(0, 28);
    ctx.stroke();

    // Brass rim & White marble/linen tabletop
    ctx.fillStyle = '#BA9246';
    ctx.beginPath();
    ctx.ellipse(0, 3.5, 17.5, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F9F6F0';
    ctx.beginPath();
    ctx.ellipse(0, 2, 16.5, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tabletop items: Plates, Wine Glasses, Coffee Cups, Carafe
    // Plate 1
    ctx.fillStyle = '#FFF';
    ctx.beginPath(); ctx.ellipse(-6, 2, 4.5, 2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#D35400'; // Croissant / food
    ctx.beginPath(); ctx.arc(-6, 1.5, 2, 0, Math.PI * 2); ctx.fill();

    // Plate 2
    ctx.fillStyle = '#FFF';
    ctx.beginPath(); ctx.ellipse(6, 3, 4.5, 2, 0, 0, Math.PI * 2); ctx.fill();

    // Wine glasses
    ctx.strokeStyle = 'rgba(220, 240, 255, 0.85)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-2, 0); ctx.lineTo(-2, -4);
    ctx.moveTo(4, -1); ctx.lineTo(4, -5);
    ctx.stroke();
    ctx.fillStyle = '#900C3F'; // Red wine
    ctx.beginPath();
    ctx.arc(-2, -5, 1.8, 0, Math.PI, false);
    ctx.arc(4, -6, 1.8, 0, Math.PI, false);
    ctx.fill();

    // Espresso cup
    ctx.fillStyle = '#FFF';
    ctx.fillRect(0, 1, 3, 2.5);

    ctx.restore();
  }

  // --- POPULATE THE TERRACE CLUSTERS (Back Row -> Front Row) ---
  // Back Row Patrons (Under the canopy)
  drawSeatedPatron(132, 315, '#3B5998', '#2C1B18', 1);
  drawSeatedPatron(158, 314, '#E84393', '#D4AC0D', -1);
  drawBistroTable(145, 320);

  drawSeatedPatron(195, 316, '#FFFFFF', '#5D4037', 1, true);
  drawSeatedPatron(220, 315, '#2E86DE', '#111111', -1);
  drawBistroTable(208, 321);

  drawSeatedPatron(268, 315, '#D63031', '#3E2723', 1);
  drawSeatedPatron(296, 316, '#F7F1E3', '#8D6E63', -1);
  drawBistroTable(282, 321);

  drawSeatedPatron(335, 315, '#10AC84', '#222222', 1);
  drawSeatedPatron(362, 316, '#576574', '#E1B12C', -1);
  drawBistroTable(348, 321);

  // Foreground Terrace Row (Larger, detailed wicker chairs & tables)
  // Cluster 1 (Left)
  drawSeatedPatron(108, 328, '#F39C12', '#2C1608', 1);
  drawBistroChair(105, 332, 'side');
  drawSeatedPatron(142, 330, '#2980B9', '#F5CBA7', -1, true);
  drawBistroTable(125, 334);
  drawBistroChair(145, 335, 'back');

  // Cluster 2 (Center-Left)
  drawSeatedPatron(175, 330, '#8E44AD', '#1A1A1A', 1);
  drawBistroChair(172, 334, 'side');
  drawSeatedPatron(212, 331, '#ECF0F1', '#4A2311', -1);
  drawBistroTable(194, 336);
  drawBistroChair(214, 337, 'back');
  drawBistroChair(194, 340, 'back');

  // Cluster 3 (Center-Right)
  drawSeatedPatron(252, 330, '#27AE60', '#3E2723', 1);
  drawBistroChair(249, 335, 'side');
  drawSeatedPatron(290, 331, '#C0392B', '#D4AC0D', -1);
  drawBistroTable(271, 336);
  drawBistroChair(292, 337, 'back');

  // Cluster 4 (Right, under the red parasol)
  drawSeatedPatron(372, 328, '#F1C40F', '#4E342E', 1);
  drawBistroChair(368, 333, 'side');
  drawSeatedPatron(412, 329, '#34495E', '#212121', -1, true);
  drawBistroTable(392, 334);
  drawBistroChair(415, 335, 'back');
  drawBistroChair(392, 339, 'back');

  // --- 6. FOREGROUND STONE BOLLARDS ---
  // Curved line of short, light-colored stone bollards along the pavement edge
  const bollards = [
    { x: 64,  y: 356, s: 0.88 },
    { x: 118, y: 368, s: 0.94 },
    { x: 178, y: 377, s: 1.00 },
    { x: 244, y: 381, s: 1.04 },
    { x: 312, y: 378, s: 1.02 },
    { x: 378, y: 370, s: 0.96 },
    { x: 438, y: 358, s: 0.90 }
  ];

  bollards.forEach(b => {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.scale(b.s, b.s);

    // Cast ground shadow on cobblestones
    ctx.fillStyle = 'rgba(20, 18, 15, 0.42)';
    ctx.beginPath();
    ctx.ellipse(9, 18, 12, 4.5, 0.15, 0, Math.PI * 2);
    ctx.fill();

    // Base collar on pavement
    ctx.fillStyle = '#8C8479';
    ctx.beginPath();
    ctx.ellipse(0, 17, 8.5, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cylindrical stone body with sunlit left side & shaded right side
    const bolGrad = ctx.createLinearGradient(-7, 0, 7, 0);
    bolGrad.addColorStop(0, '#F5F0E6');
    bolGrad.addColorStop(0.35, '#EAE3D5');
    bolGrad.addColorStop(0.75, '#C4BCAE');
    bolGrad.addColorStop(1, '#9E9689');
    ctx.fillStyle = bolGrad;

    ctx.beginPath();
    ctx.moveTo(-6.5, -8);
    ctx.lineTo(-7.5, 16);
    ctx.quadraticCurveTo(0, 20, 7.5, 16);
    ctx.lineTo(6.5, -8);
    ctx.closePath();
    ctx.fill();

    // Domed stone cap
    ctx.fillStyle = '#F7F3EB';
    ctx.beginPath();
    ctx.arc(0, -8, 6.5, Math.PI, 0);
    ctx.quadraticCurveTo(0, -5.5, -6.5, -8);
    ctx.fill();

    // Carved ring detail near top
    ctx.strokeStyle = '#9E9689';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-6.6, -4);
    ctx.quadraticCurveTo(0, -2, 6.6, -4);
    ctx.stroke();

    ctx.restore();
  });

  // --- 7. ATMOSPHERIC SUNLIGHT & WARMTH OVERLAY ---
  const sunGlow = ctx.createRadialGradient(180, 60, 20, 256, 256, 420);
  sunGlow.addColorStop(0, 'rgba(255, 250, 220, 0.14)');
  sunGlow.addColorStop(0.6, 'rgba(255, 235, 190, 0.05)');
  sunGlow.addColorStop(1, 'rgba(30, 20, 10, 0.12)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, 512, 512);
}