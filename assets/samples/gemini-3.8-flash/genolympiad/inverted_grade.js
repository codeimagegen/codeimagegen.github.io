async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  // Background / Desk tone
  ctx.fillStyle = '#e8e5dc';
  ctx.fillRect(0, 0, 512, 512);

  // Report Card Paper Shadow
  ctx.shadowColor = 'rgba(0, 0, 0, 0.18)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 6;

  // Paper sheet
  const px = 24, py = 20, pw = 464, ph = 472;
  ctx.fillStyle = '#fdfdfb';
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 4);
  ctx.fill();

  // Reset shadow for crisp borders
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;

  // Subtle paper grain texture
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = 128;
  grainCanvas.height = 128;
  const gctx = grainCanvas.getContext('2d');
  const imgData = gctx.createImageData(128, 128);
  for (let i = 0; i < imgData.data.length; i += 4) {
    const val = 245 + Math.random() * 10;
    imgData.data[i] = val;
    imgData.data[i + 1] = val;
    imgData.data[i + 2] = val - 4;
    imgData.data[i + 3] = 16;
  }
  gctx.putImageData(imgData, 0, 0);
  ctx.fillStyle = ctx.createPattern(grainCanvas, 'repeat');
  ctx.fillRect(px, py, pw, ph);

  // Outer border lines
  ctx.strokeStyle = '#2b3a4a';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(px + 8, py + 8, pw - 16, ph - 16);

  ctx.strokeStyle = '#9ca9b6';
  ctx.lineWidth = 0.75;
  ctx.strokeRect(px + 12, py + 12, pw - 24, ph - 24);

  // School Header
  ctx.fillStyle = '#1e2d3d';
  ctx.font = 'bold 17px "Times New Roman", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.letterSpacing = '1.5px';
  ctx.fillText('NORTHFIELD SECONDARY SCHOOL', 256, 54);

  ctx.font = 'italic 11px Georgia, serif';
  ctx.fillStyle = '#556677';
  ctx.fillText('Official Academic Progress Record', 256, 70);

  // Divider with small emblem
  ctx.strokeStyle = '#c0c9d2';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(60, 78);
  ctx.lineTo(236, 78);
  ctx.moveTo(276, 78);
  ctx.lineTo(452, 78);
  ctx.stroke();

  // Center crest diamond
  ctx.fillStyle = '#2b3a4a';
  ctx.beginPath();
  ctx.moveTo(256, 74);
  ctx.lineTo(260, 78);
  ctx.lineTo(256, 82);
  ctx.lineTo(252, 78);
  ctx.closePath();
  ctx.fill();

  // Info Block (Homeroom, Term, Date)
  const infoY = 100;
  ctx.fillStyle = '#223344';
  ctx.font = 'bold 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('HOMEROOM: 9C', 48, infoY);

  ctx.textAlign = 'center';
  ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#445566';
  ctx.fillText('TERM: Mid-Year Assessment', 256, infoY);

  ctx.textAlign = 'right';
  ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillText('DATE: Spring 2024', 464, infoY);

  // Table Configuration
  const tableX = 44;
  const tableY = 118;
  const tableW = 424;
  const headerH = 28;
  const rowH = 34;
  const colGradeX = 330;
  const colAwardX = 420;

  // Table Header Background
  ctx.fillStyle = '#2c3e50';
  ctx.beginPath();
  ctx.roundRect(tableX, tableY, tableW, headerH, [3, 3, 0, 0]);
  ctx.fill();

  // Header Typography
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('STUDENT NAME', tableX + 16, tableY + 18);

  ctx.textAlign = 'center';
  ctx.fillText('GRADE', colGradeX, tableY + 18);
  ctx.fillText('HONOR', colAwardX, tableY + 18);

  // Student Data (Alphabetical homeroom roster)
  const students = [
    { name: 'Ann', grade: 'A' },
    { name: 'Ola', grade: 'E' },
    { name: 'Ravi', grade: 'C' },
    { name: 'Tom', grade: 'B' },
    { name: 'Uma', grade: 'F', top: true },
    { name: 'Zoe', grade: 'D' }
  ];

  function drawGoldStar(cx, cy, spikes, outerR, innerR) {
    let rot = Math.PI / 2 * 3;
    let x = cx;
    let y = cy;
    const step = Math.PI / spikes;

    // Outer glow / shadow
    ctx.save();
    ctx.shadowColor = 'rgba(212, 160, 23, 0.45)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 1;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i++) {
      x = cx + Math.cos(rot) * outerR;
      y = cy + Math.sin(rot) * outerR;
      ctx.lineTo(x, y);
      rot += step;

      x = cx + Math.cos(rot) * innerR;
      y = cy + Math.sin(rot) * innerR;
      ctx.lineTo(x, y);
      rot += step;
    }
    ctx.lineTo(cx, cy - outerR);
    ctx.closePath();

    // Metallic gold gradient
    const grad = ctx.createLinearGradient(cx - outerR, cy - outerR, cx + outerR, cy + outerR);
    grad.addColorStop(0, '#ffe57f');
    grad.addColorStop(0.35, '#ffca28');
    grad.addColorStop(0.7, '#f59e0b');
    grad.addColorStop(1, '#b45309');
    ctx.fillStyle = grad;
    ctx.fill();

    // Star outline
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Star facet highlight
    ctx.restore();
    ctx.beginPath();
    ctx.arc(cx - 2, cy - 2, outerR * 0.25, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.fill();
  }

  // Draw Table Rows
  students.forEach((s, idx) => {
    const curY = tableY + headerH + (idx * rowH);

    // Row alternating background
    if (idx % 2 === 0) {
      ctx.fillStyle = '#ffffff';
    } else {
      ctx.fillStyle = '#f6f8fa';
    }

    if (s.top) {
      ctx.fillStyle = '#fbfbee';
    }

    ctx.fillRect(tableX, curY, tableW, rowH);

    // Bottom row separator
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(tableX, curY + rowH);
    ctx.lineTo(tableX + tableW, curY + rowH);
    ctx.stroke();

    // Student index & name
    ctx.textAlign = 'left';
    ctx.font = '500 10px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`${idx + 1}.`, tableX + 16, curY + 21);

    ctx.font = '600 13px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = '#1e293b';
    ctx.fillText(s.name, tableX + 38, curY + 21);

    // Grade pill
    const gradeCenterX = colGradeX;
    const gradeCenterY = curY + 17;

    // Small rounded container for grade
    ctx.fillStyle = '#f1f5f9';
    ctx.beginPath();
    ctx.roundRect(gradeCenterX - 15, gradeCenterY - 11, 30, 22, 4);
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 0.75;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.font = 'bold 13px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = '#0f172a';
    ctx.fillText(s.grade, gradeCenterX, gradeCenterY + 4.5);

    // Top Student Star
    if (s.top) {
      drawGoldStar(colAwardX, gradeCenterY, 5, 11, 5);
    }
  });

  // Table Outer Border
  ctx.strokeStyle = '#2c3e50';
  ctx.lineWidth = 1;
  ctx.strokeRect(tableX, tableY, tableW, headerH + (students.length * rowH));

  // Vertical column dividers
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  const tableBottom = tableY + headerH + (students.length * rowH);

  ctx.beginPath();
  ctx.moveTo(colGradeX - 45, tableY + headerH);
  ctx.lineTo(colGradeX - 45, tableBottom);
  ctx.moveTo(colGradeX + 45, tableY + headerH);
  ctx.lineTo(colGradeX + 45, tableBottom);
  ctx.stroke();

  // Bottom Section: Signatures & Official Stamp
  const sigY = 404;

  // Signature lines
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(56, sigY);
  ctx.lineTo(190, sigY);
  ctx.moveTo(322, sigY);
  ctx.lineTo(456, sigY);
  ctx.stroke();

  // Simulated handwriting signatures
  ctx.font = 'italic 16px "Brush Script MT", "Segoe Script", cursive';
  ctx.fillStyle = '#1e3a8a';
  ctx.textAlign = 'left';
  ctx.fillText('H. Vance', 88, sigY - 7);

  ctx.font = 'italic 15px "Brush Script MT", "Segoe Script", cursive';
  ctx.fillText('M. Sterling', 350, sigY - 7);

  ctx.textAlign = 'center';
  ctx.font = '10px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText('Homeroom Advisor', 123, sigY + 14);
  ctx.fillText('School Principal', 389, sigY + 14);

  // Official Seal in Center
  const sealX = 256;
  const sealY = 422;
  ctx.save();
  ctx.translate(sealX, sealY);
  ctx.rotate(-0.08);

  ctx.strokeStyle = 'rgba(180, 83, 9, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, 25, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(180, 83, 9, 0.3)';
  ctx.lineWidth = 0.8;
  ctx.setLineDash([2.5, 2]);
  ctx.beginPath();
  ctx.arc(0, 0, 21, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = 'rgba(180, 83, 9, 0.55)';
  ctx.font = 'bold 6.5px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText('ACADEMIC OFFICE', 0, -8);
  ctx.font = 'bold 8px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText('VERIFIED', 0, 3);
  ctx.font = '6px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText('2024', 0, 12);

  ctx.restore();

  // Document Footer ID
  ctx.fillStyle = '#94a3b8';
  ctx.font = '8.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('FORM RC-9C • NORTHFIELD ACADEMIC EVALUATION SYSTEM • PAGE 1 OF 1', 256, 474);
}