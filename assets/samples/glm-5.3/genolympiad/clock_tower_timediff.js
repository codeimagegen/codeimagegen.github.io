async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#fde9c8');
  sky.addColorStop(0.6, '#f7c98b');
  sky.addColorStop(1, '#e8a765');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // Sun
  ctx.fillStyle = '#fdf0d5';
  ctx.beginPath(); ctx.arc(256, 120, 70, 0, Math.PI * 2); ctx.fill();

  // Ground
  ctx.fillStyle = '#b07a4a';
  ctx.fillRect(0, 440, 512, 72);
  ctx.fillStyle = '#9c6a3e';
  ctx.fillRect(0, 440, 512, 8);

  function tower(cx, label, hourAngle, minAngle, tint) {
    // Body
    ctx.fillStyle = tint.body;
    ctx.fillRect(cx - 46, 150, 92, 290);
    ctx.fillStyle = tint.shade;
    ctx.fillRect(cx + 32, 150, 14, 290); // shading strip

    // Roof spire
    ctx.fillStyle = tint.roof;
    ctx.beginPath();
    ctx.moveTo(cx - 56, 150); ctx.lineTo(cx + 56, 150); ctx.lineTo(cx, 92);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = tint.roofDark; ctx.lineWidth = 3; ctx.stroke();

    // Finial
    ctx.fillStyle = tint.roofDark;
    ctx.fillRect(cx - 3, 60, 6, 34);
    ctx.beginPath(); ctx.arc(cx, 56, 7, 0, Math.PI * 2); ctx.fill();

    // Windows
    ctx.fillStyle = 'rgba(60,35,20,0.85)';
    for (let r = 0; r < 3; r++) {
      for (let c = -1; c <= 1; c++) {
        ctx.fillRect(cx + c * 28 - 7, 350 + r * 28, 14, 18);
      }
    }

    // Clock face
    const R = 58, cy = 235;
    ctx.fillStyle = '#fffdf5';
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = tint.roofDark; ctx.lineWidth = 6; ctx.stroke();
    ctx.strokeStyle = '#d8c49a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, R - 7, 0, Math.PI * 2); ctx.stroke();

    // Numerals 1-12
    ctx.fillStyle = '#3a2a1a';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let n = 1; n <= 12; n++) {
      const a = Math.PI / 2 - (n / 12) * Math.PI * 2;
      const x = cx + Math.cos(a) * (R - 17);
      const y = cy - Math.sin(a) * (R - 17);
      ctx.fillText(String(n), x, y + 1);
    }

    // Tick marks
    for (let n = 0; n < 60; n++) {
      const a = (n / 60) * Math.PI * 2;
      const long = n % 5 === 0;
      const r1 = R - 10, r2 = long ? R - 15 : R - 13;
      ctx.strokeStyle = '#3a2a1a';
      ctx.lineWidth = long ? 2.5 : 1;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
      ctx.stroke();
    }

    // Center pin
    ctx.fillStyle = tint.roofDark;
    ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();

    // Hands (angles in radians from 12 o'clock, clockwise)
    function hand(angle, len, w, color) {
      ctx.strokeStyle = color;
      ctx.lineWidth = w; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.sin(angle) * len, cy - Math.cos(angle) * len);
      ctx.stroke();
    }
    hand(hourAngle, R * 0.5, 7, '#3a2a1a');
    hand(minAngle, R * 0.78, 4, '#6b4a2a');

    // Label plaque
    ctx.fillStyle = '#3a2a1a';
    const w = 118, h = 40, py = 470;
    ctx.beginPath();
    ctx.roundRect(cx - w / 2, py, w, h, 8);
    ctx.fill();
    ctx.fillStyle = '#fffdf5';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(label, cx, py + h / 2 + 1);
  }

  // London: 3:00 -> hour at 3 (90° cw from 12), minute at 12
  // Tokyo: 3:00 + 9h = 12:00 -> both hands at 12
  const D = Math.PI / 180;
  tower(150, 'LONDON', 90 * D, 0, { body: '#e8ddd0', shade: '#cbbfae', roof: '#3f6f5e', roofDark: '#2c5245' });
  tower(362, 'TOKYO', 0, 0, { body: '#e0d6c4', shade: '#c4b89f', roof: '#a04430', roofDark: '#7c3122' });

  // Frame
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 502, 502);
}