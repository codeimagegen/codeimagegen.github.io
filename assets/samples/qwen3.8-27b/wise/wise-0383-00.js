async function render(stage) {
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';
  stage.style.background = 'linear-gradient(135deg, #fff0f5 0%, #ffe6f0 50%, #ffd6e7 100%)';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Helper: draw an ellipse
  function ellipse(x, y, rx, ry, fill, stroke, lw) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
  }

  // Helper: draw a line/curve
  function line(x1, y1, x2, y2, stroke, lw) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw || 2;
    ctx.stroke();
  }

  function curve(points, stroke, lw) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length - 1; i++) {
      const xc = (points[i][0] + points[i+1][0]) / 2;
      const yc = (points[i][1] + points[i+1][1]) / 2;
      ctx.quadraticCurveTo(points[i][0], points[i][1], xc, yc);
    }
    ctx.lineTo(points[points.length-1][0], points[points.length-1][1]);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw || 2;
    ctx.stroke();
  }

  function shadowEllipse(x, y, rx, ry) {
    ctx.save();
    ctx.filter = 'blur(6px)';
    ellipse(x, y, rx, ry, 'rgba(0,0,0,0.12)', null);
    ctx.restore();
  }

  const CX = 256;
  const CY = 260;

  // Trachea (windpipe)
  // Draw tracheal rings
  const tracheaTop = 30;
  const tracheaBottom = 110;
  const tracheaW = 28;
  ctx.save();
  // Trachea body
  ctx.beginPath();
  ctx.moveTo(CX - tracheaW/2, tracheaTop);
  ctx.lineTo(CX + tracheaW/2, tracheaTop);
  ctx.lineTo(CX + tracheaW/2, tracheaBottom);
  ctx.lineTo(CX - tracheaW/2, tracheaBottom);
  ctx.closePath();
  ctx.fillStyle = '#ffe8d0';
  ctx.fill();
  ctx.strokeStyle = '#e8b89a';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Tracheal rings
  for (let y = tracheaTop + 8; y < tracheaBottom; y += 10) {
    ctx.beginPath();
    ctx.moveTo(CX - tracheaW/2, y);
    ctx.lineTo(CX + tracheaW/2, y);
    ctx.strokeStyle = '#d4a080';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  ctx.restore();

  // Bronchi (main branches)
  // Left bronchus
  ctx.beginPath();
  ctx.moveTo(CX, tracheaBottom);
  ctx.quadraticCurveTo(CX - 60, tracheaBottom + 50, CX - 130, CY - 20);
  ctx.strokeStyle = '#f0c8a0';
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.strokeStyle = '#e0a878';
  ctx.lineWidth = 18;
  ctx.stroke();

  // Right bronchus
  ctx.beginPath();
  ctx.moveTo(CX, tracheaBottom);
  ctx.quadraticCurveTo(CX + 60, tracheaBottom + 50, CX + 130, CY - 20);
  ctx.strokeStyle = '#f0c8a0';
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.strokeStyle = '#e0a878';
  ctx.lineWidth = 18;
  ctx.stroke();

  // Lobe shadows
  // Right lung (viewer's left)
  shadowEllipse(CX - 145, CY + 30, 110, 140);
  // Left lung (viewer's right)
  shadowEllipse(CX + 145, CY + 30, 110, 140);

  // Right Lung (anatomical right = viewer's left) - has 3 lobes
  // Main shape
  ctx.beginPath();
  ctx.moveTo(CX - 50, CY - 100);
  ctx.bezierCurveTo(
    CX - 120, CY - 110,
    CX - 220, CY - 40,
    CX - 220, CY + 30
  );
  ctx.bezierCurveTo(
    CX - 220, CY + 130,
    CX - 140, CY + 190,
    CX - 80, CY + 170
  );
  ctx.bezierCurveTo(
    CX - 40, CY + 150,
    CX - 30, CY + 50,
    CX - 30, CY - 30
  );
  ctx.closePath();

  const rightLungGrad = ctx.createRadialGradient(CX - 150, CY, 20, CX - 150, CY, 200);
  rightLungGrad.addColorStop(0, '#ffcccc');
  rightLungGrad.addColorStop(0.5, '#f0a0a0');
  rightLungGrad.addColorStop(1, '#d88080');
  ctx.fillStyle = rightLungGrad;
  ctx.fill();
  ctx.strokeStyle = '#c07070';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Left Lung (anatomical left = viewer's right) - has 2 lobes, with cardiac notch
  ctx.beginPath();
  ctx.moveTo(CX + 50, CY - 100);
  ctx.bezierCurveTo(
    CX + 120, CY - 110,
    CX + 220, CY - 40,
    CX + 220, CY + 30
  );
  ctx.bezierCurveTo(
    CX + 220, CY + 130,
    CX + 140, CY + 190,
    CX + 80, CY + 170
  );
  // Cardiac notch
  ctx.bezierCurveTo(
    CX + 50, CY + 140,
    CX + 45, CY + 80,
    CX + 55, CY + 20
  );
  ctx.closePath();

  const leftLungGrad = ctx.createRadialGradient(CX + 150, CY, 20, CX + 150, CY, 200);
  leftLungGrad.addColorStop(0, '#ffcccc');
  leftLungGrad.addColorStop(0.5, '#f0a0a0');
  leftLungGrad.addColorStop(1, '#d88080');
  ctx.fillStyle = leftLungGrad;
  ctx.fill();
  ctx.strokeStyle = '#c07070';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Fissure lines on right lung
  // Oblique fissure (right lung)
  ctx.beginPath();
  ctx.moveTo(CX - 180, CY - 60);
  ctx.quadraticCurveTo(CX - 100, CY + 40, CX - 60, CY + 140);
  ctx.strokeStyle = '#b06060';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Horizontal fissure (right lung, upper)
  ctx.beginPath();
  ctx.moveTo(CX - 190, CY - 20);
  ctx.lineTo(CX - 70, CY - 20);
  ctx.strokeStyle = '#b06060';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Fissure line on left lung (oblique only)
  ctx.beginPath();
  ctx.moveTo(CX + 180, CY - 50);
  ctx.quadraticCurveTo(CX + 100, CY + 40, CX + 65, CY + 130);
  ctx.strokeStyle = '#b06060';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Blood vessels / airway branching inside lungs
  function drawBranch(x, y, angle, len, depth) {
    if (depth === 0 || len < 4) return;
    const x2 = x + Math.cos(angle) * len;
    const y2 = y + Math.sin(angle) * len;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = `rgba(200, 100, 100, ${0.3 + depth * 0.1})`;
    ctx.lineWidth = depth * 0.8;
    ctx.stroke();

    const spread = 0.5;
    drawBranch(x2, y2, angle - spread, len * 0.7, depth - 1);
    drawBranch(x2, y2, angle + spread, len * 0.7, depth - 1);
  }

  // Right lung branches (from bronchus endpoint)
  const rx = CX - 130;
  const ry = CY - 20;
  for (let i = 0; i < 6; i++) {
    const angle = -Math.PI/2 + (i - 2.5) * 0.3;
    drawBranch(rx, ry, angle, 20, 5);
  }

  // Left lung branches
  const lx = CX + 130;
  const ly = CY - 20;
  for (let i = 0; i < 6; i++) {
    const angle = -Math.PI/2 + (i - 2.5) * 0.3;
    drawBranch(lx, ly, angle, 20, 5);
  }

  // Alveoli illustration (inset circle, top right)
  const ax = 420;
  const ay = 70;
  const ar = 55;

  ctx.save();
  // Background circle
  ctx.beginPath();
  ctx.arc(ax, ay, ar, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.fill();
  ctx.strokeStyle = '#c07070';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Label line from lung to inset
  ctx.beginPath();
  ctx.moveTo(CX + 100, CY - 80);
  ctx.quadraticCurveTo(CX + 200, CY - 120, ax - ar + 10, ay);
  ctx.strokeStyle = '#a06060';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([4, 3]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Alveoli sacs - clusters of small circles
  // Sac 1
  function alveolus(cx, cy, r, count) {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const dx = cx + Math.cos(a) * r * 0.6;
      const dy = cy + Math.sin(a) * r * 0.6;
      ctx.beginPath();
      ctx.arc(dx, dy, r * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = '#ffe0e0';
      ctx.fill();
      ctx.strokeStyle = '#d09090';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    // Center bubble
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.35, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd0d0';
    ctx.fill();
    ctx.strokeStyle = '#d09090';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  alveolus(ax - 15, ay - 10, 12, 7);
  alveolus(ax + 12, ay - 8, 11, 7);
  alveolus(ax - 5, ay + 14, 12, 7);
  alveolus(ax + 18, ay + 16, 10, 6);
  alveolus(ax - 22, ay + 8, 9, 6);

  // Airway leading to alveoli
  ctx.beginPath();
  ctx.moveTo(ax - 45, ay + 40);
  ctx.quadraticCurveTo(ax - 30, ay + 30, ax - 15, ay - 10);
  ctx.strokeStyle = '#e0a080';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.restore();

  // Labels
  ctx.font = 'bold 16px Arial';
  ctx.fillStyle = '#5a2a2a';
  ctx.textAlign = 'center';

  // "Lungs" label
  ctx.fillText('LUNGS', CX, 30);

  // "Alveoli" label for inset
  ctx.font = '12px Arial';
  ctx.fillStyle = '#7a3a3a';
  ctx.fillText('Alveoli', ax, ay - ar - 8);

  // "Trachea" label
  ctx.font = '11px Arial';
  ctx.fillStyle = '#8a5a5a';
  ctx.textAlign = 'left';
  ctx.fillText('Trachea', CX + 22, 70);
  ctx.beginPath();
  ctx.moveTo(CX + 20, 67);
  ctx.lineTo(CX + 14, 67);
  ctx.strokeStyle = '#8a5a5a';
  ctx.lineWidth = 1;
  ctx.stroke();

  // "Bronchi" label
  ctx.fillText('Bronchi', CX + 40, 130);
  ctx.beginPath();
  ctx.moveTo(CX + 38, 127);
  ctx.quadraticCurveTo(CX + 30, 120, CX + 25, 115);
  ctx.strokeStyle = '#8a5a5a';
  ctx.lineWidth = 1;
  ctx.stroke();

  // "Right Lung" label
  ctx.textAlign = 'center';
  ctx.fillText('Right Lung', CX - 145, CY + 180);

  // "Left Lung" label
  ctx.fillText('Left Lung', CX + 145, CY + 180);

  // "Cardiac Notch" label
  ctx.font = '10px Arial';
  ctx.fillStyle = '#8a5a5a';
  ctx.textAlign = 'left';
  ctx.fillText('Cardiac Notch', CX + 60, CY + 90);
  ctx.beginPath();
  ctx.moveTo(CX + 58, CY + 87);
  ctx.lineTo(CX + 52, CY + 80);
  ctx.strokeStyle = '#8a5a5a';
  ctx.lineWidth = 1;
  ctx.stroke();

  // "Gas Exchange" label at bottom
  ctx.font = 'bold 14px Arial';
  ctx.fillStyle = '#5a2a2a';
  ctx.textAlign = 'center';
  ctx.fillText('Site of Gas Exchange: Alveoli', CX, CY + 200);

  // Subtitle
  ctx.font = 'italic 11px Arial';
  ctx.fillStyle = '#7a4a4a';
  ctx.fillText('O₂ enters blood, CO₂ leaves blood', CX, CY + 218);

  // Title at top
  ctx.font = 'bold 18px Arial';
  ctx.fillStyle = '#4a2020';
  ctx.textAlign = 'center';
  ctx.fillText('The Lungs — Human Gas Exchange', CX, 18);
}