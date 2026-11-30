async function render(stage) {
  const size = 512;
  const dpr = window.devicePixelRatio || 2;

  const canvas = document.createElement('canvas');
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = `${size}px`;
  canvas.style.height = `${size}px`;
  stage.style.display = 'flex';
  stage.style.justifyContent = 'center';
  stage.style.alignItems = 'center';
  stage.style.backgroundColor = '#f8f9fa';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  // Background
  ctx.fillStyle = '#fafaf8';
  ctx.fillRect(0, 0, size, size);

  // Title
  ctx.save();
  ctx.fillStyle = '#1e293b';
  ctx.font = '600 15px "Georgia", "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.letterSpacing = '1.5px';
  ctx.fillText("MARINER'S ROSE  -  name-to-point", size / 2, 34);
  ctx.restore();

  const cx = 256;
  const cy = 272;
  const outerR = 195;
  const innerR = 158;

  // 32-point compass names in clockwise order starting from North
  const points = [
    'N', 'NbE', 'NNE', 'NEbN', 'NE', 'NEbE', 'ENE', 'EbN',
    'E', 'EbS', 'ESE', 'SEbE', 'SE', 'SEbS', 'SSE', 'SbE',
    'S', 'SbW', 'SSW', 'SWbS', 'SW', 'SWbW', 'WSW', 'WbS',
    'W', 'WbN', 'WNW', 'NWbW', 'NW', 'NWbN', 'NNW', 'NbW'
  ];

  // Draw delicate subtle background compass star (traditional nautical styling)
  for (let i = 0; i < 16; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 8;
    const isMajor = i % 4 === 0;
    const isMedium = i % 2 === 0;
    const rTip = isMajor ? innerR - 2 : isMedium ? innerR - 22 : innerR - 38;
    const wAngle = Math.PI / 16;

    // Right half
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angle) * rTip, cy + Math.sin(angle) * rTip);
    ctx.lineTo(cx + Math.cos(angle + wAngle) * (innerR * 0.22), cy + Math.sin(angle + wAngle) * (innerR * 0.22));
    ctx.closePath();
    ctx.fillStyle = isMajor ? '#e2e8f0' : '#f1f5f9';
    ctx.fill();

    // Left half
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angle) * rTip, cy + Math.sin(angle) * rTip);
    ctx.lineTo(cx + Math.cos(angle - wAngle) * (innerR * 0.22), cy + Math.sin(angle - wAngle) * (innerR * 0.22));
    ctx.closePath();
    ctx.fillStyle = isMajor ? '#cbd5e1' : '#e2e8f0';
    ctx.fill();
  }

  // Draw concentric guide rings
  const ringRadii = [outerR + 14, outerR, innerR + 12, innerR];
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1;
  ringRadii.forEach(r => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Degree tick marks around the perimeter (every 1° and 5°)
  for (let deg = 0; deg < 360; deg++) {
    const rad = (deg - 90) * (Math.PI / 180);
    const is10 = deg % 10 === 0;
    const is5 = deg % 5 === 0;
    const tLen = is10 ? 8 : is5 ? 5 : 2.5;

    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(rad) * (outerR + 14), cy + Math.sin(rad) * (outerR + 14));
    ctx.lineTo(cx + Math.cos(rad) * (outerR + 14 - tLen), cy + Math.sin(rad) * (outerR + 14 - tLen));
    ctx.strokeStyle = is10 ? '#475569' : '#94a3b8';
    ctx.lineWidth = is10 ? 1 : 0.6;
    ctx.stroke();
  }

  // Draw the 32 compass points ticks and labels
  for (let i = 0; i < 32; i++) {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 32;
    const isCardinal = i % 8 === 0;
    const isPrincipal = i % 4 === 0;
    const isSecondary = i % 2 === 0;

    // Tick lines extending from outer track into inner track
    const tickStart = innerR;
    const tickEnd = isCardinal ? innerR + 12 : isPrincipal ? innerR + 9 : isSecondary ? innerR + 6 : innerR + 4;

    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * tickStart, cy + Math.sin(angle) * tickStart);
    ctx.lineTo(cx + Math.cos(angle) * tickEnd, cy + Math.sin(angle) * tickEnd);
    ctx.strokeStyle = isCardinal ? '#0f172a' : isPrincipal ? '#334155' : '#64748b';
    ctx.lineWidth = isCardinal ? 2 : isPrincipal ? 1.5 : 1;
    ctx.stroke();

    // Print labels along the rim track
    const label = points[i];
    const labelR = outerR - 9;

    ctx.save();
    ctx.translate(cx + Math.cos(angle) * labelR, cy + Math.sin(angle) * labelR);

    // Rotate non-cardinal labels so they follow radial boxing
    if (isCardinal) {
      ctx.font = 'bold 15px "Georgia", serif';
      ctx.fillStyle = '#0f172a';
    } else if (isPrincipal) {
      ctx.font = '600 10px "Georgia", serif';
      ctx.fillStyle = '#334155';
    } else {
      ctx.font = '500 7.5px sans-serif';
      ctx.fillStyle = '#64748b';
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Radially oriented text for clean alignment around 360 degrees
    let textAngle = angle + Math.PI / 2;
    if (angle > 0 && angle < Math.PI) {
      textAngle += Math.PI;
    }
    ctx.rotate(textAngle);
    ctx.fillText(label, 0, 0);
    ctx.restore();
  }

  // Helper to draw a solid coloured wedge pointing outward from centre to ring
  function drawWedge(pointIndex, fillColor, strokeColor) {
    const angle = -Math.PI / 2 + (pointIndex * 2 * Math.PI) / 32;
    const tipR = innerR - 2;
    const baseR = 14;
    const halfWidth = 5.5; // half-width of base in pixels

    // Direction vectors
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const perpX = -sinA;
    const perpY = cosA;

    // Triangle vertices: Apex at outer ring, Base corners near centre hub
    const tipX = cx + cosA * tipR;
    const tipY = cy + sinA * tipR;

    const baseCenterX = cx + cosA * baseR;
    const baseCenterY = cy + sinA * baseR;

    const b1x = baseCenterX + perpX * halfWidth;
    const b1y = baseCenterY + perpY * halfWidth;

    const b2x = baseCenterX - perpX * halfWidth;
    const b2y = baseCenterY - perpY * halfWidth;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(b1x, b1y);
    ctx.lineTo(tipX, tipY);
    ctx.lineTo(b2x, b2y);
    ctx.closePath();

    ctx.fillStyle = fillColor;
    ctx.fill();

    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();
  }

  // 1) GREEN wedge at NbE (index 1: 11.25°)
  drawWedge(1, '#16a34a', '#14532d');

  // 2) RED wedge at SEbE (index 11: 123.75°)
  drawWedge(11, '#dc2626', '#7f1d1d');

  // 3) BLUE wedge at SWbW (index 21: 236.25°)
  drawWedge(21, '#2563eb', '#1e3a8a');

  // Center brass hub / pivot cap
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 14, 0, Math.PI * 2);
  ctx.fillStyle = '#f8fafc';
  ctx.fill();
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 7, 0, Math.PI * 2);
  ctx.fillStyle = '#cbd5e1';
  ctx.fill();
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
  ctx.fillStyle = '#0f172a';
  ctx.fill();
  ctx.restore();
}