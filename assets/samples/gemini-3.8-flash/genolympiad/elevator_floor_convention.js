async function render(stage) {
  stage.style.margin = '0';
  stage.style.padding = '0';
  stage.style.overflow = 'hidden';
  stage.style.backgroundColor = '#1a1a1c';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Background wall (elevator cab interior: dark wood laminate with soft lighting)
  const bgGrad = ctx.createLinearGradient(0, 0, 512, 512);
  bgGrad.addColorStop(0, '#24211e');
  bgGrad.addColorStop(0.5, '#151311');
  bgGrad.addColorStop(1, '#0c0b0a');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle vertical panel grain on background wall
  ctx.fillStyle = 'rgba(255, 255, 255, 0.015)';
  for (let x = 0; x < 512; x += 4) {
    if ((x / 4) % 2 === 0) ctx.fillRect(x, 0, 2, 512);
  }

  // Panel Dimensions (Vertical brushed stainless steel fixture)
  const px = 46;
  const py = 16;
  const pw = 420;
  const ph = 480;
  const pr = 12;

  // Drop shadow behind main panel
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetX = 6;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, pr);
  ctx.fill();
  ctx.restore();

  // Draw panel base plate - Brushed Stainless Steel
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, pr);
  ctx.clip();

  // Metallic gradient base
  const metalGrad = ctx.createLinearGradient(px, py, px + pw, py + ph);
  metalGrad.addColorStop(0.0, '#e2e6ea');
  metalGrad.addColorStop(0.18, '#c3c8cf');
  metalGrad.addColorStop(0.35, '#eff2f5');
  metalGrad.addColorStop(0.52, '#bcc2c9');
  metalGrad.addColorStop(0.7, '#dce0e5');
  metalGrad.addColorStop(0.88, '#abb1b8');
  metalGrad.addColorStop(1.0, '#cfd4db');
  ctx.fillStyle = metalGrad;
  ctx.fillRect(px, py, pw, ph);

  // Fine brushed steel texture lines (horizontal grain)
  ctx.lineWidth = 1;
  for (let y = py; y < py + ph; y += 1.5) {
    const alpha = 0.04 + Math.sin(y * 12.3) * 0.025;
    ctx.strokeStyle = y % 3 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha * 1.2})`;
    ctx.beginPath();
    ctx.moveTo(px, y);
    ctx.lineTo(px + pw, y);
    ctx.stroke();
  }

  // Soft specular sheen running down panel
  const sheen = ctx.createLinearGradient(px, py, px + pw, py);
  sheen.addColorStop(0, 'rgba(255,255,255,0.1)');
  sheen.addColorStop(0.3, 'rgba(255,255,255,0.3)');
  sheen.addColorStop(0.5, 'rgba(0,0,0,0.15)');
  sheen.addColorStop(0.7, 'rgba(255,255,255,0.25)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.25)');
  ctx.fillStyle = sheen;
  ctx.fillRect(px, py, pw, ph);
  ctx.restore();

  // Panel Bevel Edge Border
  ctx.save();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(px + 1, py + 1, pw - 2, ph - 2, pr);
  ctx.stroke();

  ctx.lineWidth = 2;
  ctx.strokeStyle = '#7c838b';
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, pr);
  ctx.stroke();
  ctx.restore();

  // Four Torx/Allen Security Corner Screws
  const screwCoords = [
    [px + 16, py + 16],
    [px + pw - 16, py + 16],
    [px + 16, py + ph - 16],
    [px + pw - 16, py + ph - 16]
  ];

  screwCoords.forEach(([sx, sy]) => {
    ctx.save();
    // Screw hole shadow
    ctx.beginPath();
    ctx.arc(sx, sy, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = '#6d737a';
    ctx.fill();

    // Screw head
    const screwGrad = ctx.createRadialGradient(sx - 1, sy - 1, 1, sx, sy, 5);
    screwGrad.addColorStop(0, '#f0f3f6');
    screwGrad.addColorStop(0.7, '#a4abb3');
    screwGrad.addColorStop(1, '#565c63');
    ctx.fillStyle = screwGrad;
    ctx.beginPath();
    ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Allen socket (hex center)
    ctx.fillStyle = '#2b2f33';
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3;
      const hx = sx + Math.cos(angle) * 2.2;
      const hy = sy + Math.sin(angle) * 2.2;
      if (i === 0) ctx.moveTo(hx, hy);
      else ctx.lineTo(hx, hy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });

  // Top Title Plaque / Header: "UNITED STATES"
  const headerY = py + 34;
  ctx.save();
  // Engraved plaque background
  const plaqueW = 280;
  const plaqueH = 34;
  const plaqueX = px + (pw - plaqueW) / 2;
  const plaqueY = headerY - 14;

  ctx.fillStyle = '#1c2024';
  ctx.beginPath();
  ctx.roundRect(plaqueX, plaqueY, plaqueW, plaqueH, 4);
  ctx.fill();

  // Plaque bevel
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = '#42484f';
  ctx.stroke();

  // Subtitle / Country Name
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 15px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
  ctx.letterSpacing = '3px';

  // Gold metallic text for Country caption
  const gold = ctx.createLinearGradient(plaqueX, plaqueY, plaqueX, plaqueY + plaqueH);
  gold.addColorStop(0, '#ffe89e');
  gold.addColorStop(0.5, '#cca142');
  gold.addColorStop(1, '#8f681a');
  ctx.fillStyle = gold;
  ctx.shadowColor = 'rgba(0,0,0,0.8)';
  ctx.shadowBlur = 3;
  ctx.shadowOffsetY = 1;
  ctx.fillText('UNITED STATES', px + pw / 2, plaqueY + 13);

  // Sub-label below country
  ctx.shadowBlur = 0;
  ctx.font = '600 8.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.letterSpacing = '1.5px';
  ctx.fillStyle = '#9da5af';
  ctx.fillText('STANDARD PASSENGER ELEVATOR', px + pw / 2, plaqueY + 25);
  ctx.restore();

  // 15 ABOVE-GROUND FLOORS IN THE UNITED STATES:
  // US building convention systematically omits the 13th floor due to triskaidekaphobia.
  // Exactly 15 served floors numbered: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16.
  // Arranged with LOWEST at bottom and HIGHER floors above it:
  // 5 rows x 3 columns grid:
  // Row 5 (Top):    14  15  16
  // Row 4:          10  11  12
  // Row 3:           7   8   9
  // Row 2:           4   5   6
  // Row 1 (Bottom):  1   2   3

  const floorGrid = [
    [14, 15, 16], // Row index 0 (visual top)
    [10, 11, 12],
    [7, 8, 9],
    [4, 5, 6],
    [1, 2, 3]     // Row index 4 (visual bottom)
  ];

  // Grade 2 Braille representations for numbers (with number sign ⠼ where applicable or digit dot patterns)
  // Standard ADA floor Braille uses dots on standard 6-dot cell:
  // dots: 1:(top-l), 2:(mid-l), 3:(bot-l), 4:(top-r), 5:(mid-r), 6:(bot-r)
  const digitBraille = {
    '1': [1],
    '2': [1, 2],
    '3': [1, 4],
    '4': [1, 4, 5],
    '5': [1, 5],
    '6': [1, 2, 4],
    '7': [1, 2, 4, 5],
    '8': [1, 2, 5],
    '9': [2, 4],
    '0': [2, 4, 5]
  };

  const startY = py + 92;
  const rowSpacing = 68;
  const colCenters = [px + 72, px + 190, px + 308];
  const btnRadius = 23;

  // Let's illuminate floor 7 (car currently serving / selected)
  const activeFloor = 7;

  for (let r = 0; r < 5; r++) {
    const curY = startY + r * rowSpacing;
    for (let c = 0; c < 3; c++) {
      const floorNum = floorGrid[r][c];
      const curX = colCenters[c];
      const isActive = floorNum === activeFloor;

      drawElevatorButton(ctx, curX, curY, btnRadius, floorNum, isActive);
      drawAdaPlate(ctx, curX + btnRadius + 14, curY, String(floorNum), digitBraille);
    }
  }

  // Bottom Notice: Capacity & ADA Compliance statement
  const bottomY = py + ph - 24;
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#59616a';
  ctx.font = '600 8.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.letterSpacing = '1px';
  ctx.fillText('15 STOPS  •  FLOOR 13 OMITTED PER US TRADITION', px + pw / 2, bottomY - 10);
  ctx.fillText('ADA ACCESSIBLE  •  CAPACITY 3000 LBS', px + pw / 2, bottomY);
  ctx.restore();
}

// Function to draw realistic US micro-motion halo button
function drawElevatorButton(ctx, x, y, r, floorNum, isActive) {
  ctx.save();

  // Outer bezel depression / cutout shadow
  ctx.beginPath();
  ctx.arc(x, y, r + 5, 0, Math.PI * 2);
  ctx.fillStyle = '#212528';
  ctx.fill();

  // Outer polished chrome ring
  const ringGrad = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
  ringGrad.addColorStop(0, '#f2f5f8');
  ringGrad.addColorStop(0.3, '#8e96a0');
  ringGrad.addColorStop(0.7, '#ffffff');
  ringGrad.addColorStop(1, '#50565e');
  ctx.beginPath();
  ctx.arc(x, y, r + 4, 0, Math.PI * 2);
  ctx.fillStyle = ringGrad;
  ctx.fill();

  // Halo illumination ring (diffuser gap)
  ctx.beginPath();
  ctx.arc(x, y, r + 1.2, 0, Math.PI * 2);
  if (isActive) {
    ctx.fillStyle = '#ffeed4';
    ctx.shadowColor = '#ff9900';
    ctx.shadowBlur = 14;
  } else {
    ctx.fillStyle = '#2b3138';
    ctx.shadowBlur = 0;
  }
  ctx.fill();
  ctx.restore();

  // Button cap (brushed convex circular stainless steel face)
  ctx.save();
  const capGrad = ctx.createRadialGradient(x - 5, y - 6, 2, x, y, r);
  if (isActive) {
    capGrad.addColorStop(0, '#fffbf0');
    capGrad.addColorStop(0.4, '#ffd994');
    capGrad.addColorStop(0.85, '#e59220');
    capGrad.addColorStop(1, '#945100');
  } else {
    capGrad.addColorStop(0, '#f9fbfd');
    capGrad.addColorStop(0.35, '#d3d8de');
    capGrad.addColorStop(0.75, '#9fa6af');
    capGrad.addColorStop(1, '#6c737c');
  }

  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = capGrad;
  ctx.fill();

  // Button edge stroke
  ctx.lineWidth = 1;
  ctx.strokeStyle = isActive ? '#ffaa2b' : 'rgba(255,255,255,0.7)';
  ctx.stroke();

  // Radial brushed hairline effect on button
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 18; i++) {
    const angle = (i * Math.PI) / 9;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * r, y + Math.sin(angle) * r);
    ctx.stroke();
  }
  ctx.restore();

  // Floor Number Legend
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 18px "Trebuchet MS", "Lucida Grande", "Segoe UI", sans-serif';

  if (isActive) {
    // Illuminated glowing numeral
    ctx.shadowColor = '#ff2a00';
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#3a1200';
    ctx.fillText(String(floorNum), x, y + 1);

    ctx.shadowBlur = 0;
    ctx.fillStyle = '#200800';
    ctx.fillText(String(floorNum), x, y);
  } else {
    // Crisp debossed black numeral (Otis/Dover style)
    ctx.shadowColor = 'rgba(255, 255, 255, 0.6)';
    ctx.shadowOffsetY = 1;
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#1c2024';
    ctx.fillText(String(floorNum), x, y);
  }
  ctx.restore();
}

// Draw ADA Tactile Plate with raised Braille beside button (US Accessibility Requirement)
function drawAdaPlate(ctx, x, y, floorStr, brailleMap) {
  ctx.save();
  const plateW = 34;
  const plateH = 34;
  const px = x - 4;
  const py = y - plateH / 2;

  // Dark matte tactile plate
  ctx.fillStyle = '#1c2126';
  ctx.beginPath();
  ctx.roundRect(px, py, plateW, plateH, 3);
  ctx.fill();

  // Subtle border
  ctx.strokeStyle = '#3d444d';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Tactile raised number on plate
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.font = 'bold 12px Arial, sans-serif';
  ctx.fillStyle = '#f0f3f6';
  ctx.shadowColor = 'rgba(0,0,0,0.8)';
  ctx.shadowOffsetY = 1;
  ctx.fillText(floorStr, px + plateW / 2, py + 3);

  // Braille dots below numeral
  const dotsY = py + 20;
  const charSpacing = 11;
  const startDotX = px + plateW / 2 - ((floorStr.length - 1) * charSpacing) / 2;

  for (let idx = 0; idx < floorStr.length; idx++) {
    const digit = floorStr[idx];
    const activeDots = brailleMap[digit] || [1];
    const cx = startDotX + idx * charSpacing;

    // 2-column, 3-row braille cell
    // dot spacing: dx = 3.5, dy = 3.2
    const cellPositions = {
      1: [-1.8, -3.2],
      2: [-1.8, 0],
      3: [-1.8, 3.2],
      4: [1.8, -3.2],
      5: [1.8, 0],
      6: [1.8, 3.2]
    };

    activeDots.forEach(d => {
      const [ox, oy] = cellPositions[d];
      const dotX = cx + ox;
      const dotY = dotsY + oy;

      // Embossed shiny metal braille dot
      ctx.beginPath();
      ctx.arc(dotX, dotY, 1.25, 0, Math.PI * 2);
      ctx.fillStyle = '#dbe1e8';
      ctx.shadowColor = '#000000';
      ctx.shadowBlur = 1;
      ctx.fill();
    });
  }

  ctx.restore();
}