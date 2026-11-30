async function render(stage) {
  const canvas = document.createElement('canvas');
  const W = 512, H = 512, dpr = Math.max(1, window.devicePixelRatio || 1);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const rand = (() => {
    let s = 918273;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // Brick wall
  ctx.fillStyle = '#8b5c3d';
  ctx.fillRect(0, 0, W, H);

  const lightWall = ctx.createLinearGradient(0, 0, W, H);
  lightWall.addColorStop(0, '#b17a4d');
  lightWall.addColorStop(.45, '#936041');
  lightWall.addColorStop(1, '#663f2e');
  ctx.fillStyle = lightWall;
  ctx.fillRect(0, 0, W, H);

  // Brick courses
  const courses = [20, 67, 113, 159, 205, 251, 297, 343, 389, 435, 481];
  courses.forEach((y, ci) => {
    ctx.fillStyle = 'rgba(48,27,19,.20)';
    ctx.fillRect(0, y, W, 3);
    ctx.fillStyle = 'rgba(245,177,101,.10)';
    ctx.fillRect(0, y + 3, W, 1);

    let x = (ci % 2 ? -29 : -11);
    while (x < W) {
      const bw = 42 + rand() * 18;
      const yy = y + (rand() - .5) * 3;
      const tones = [
        'rgba(224,147,85,.70)',
        'rgba(184,108,63,.84)',
        'rgba(104,60,40,.76)',
        'rgba(154,88,53,.72)',
        'rgba(245,168,94,.44)'
      ];
      ctx.fillStyle = tones[(rand() * tones.length) | 0];
      ctx.fillRect(x, yy, bw, 13 + rand() * 2);
      ctx.strokeStyle = 'rgba(61,33,24,.42)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x + .5, yy + .5, bw, 12);
      ctx.fillStyle = 'rgba(255,210,139,.12)';
      ctx.fillRect(x + 2, yy + 2, Math.max(7, bw - 7), 1);
      if (rand() > .72) {
        ctx.fillStyle = 'rgba(65,33,25,.35)';
        ctx.fillRect(x + bw - 4, yy + 4, 2, 3);
      }
      x += bw + 4;
    }
  });

  // Wall wear
  for (let i = 0; i < 260; i++) {
    const x = rand() * W, y = rand() * H;
    ctx.fillStyle = rand() > .5 ? 'rgba(255,205,130,.09)' : 'rgba(43,22,18,.08)';
    ctx.fillRect(x, y, 1 + rand() * 3, 1);
  }

  // Window shadow and arched opening
  ctx.save();
  ctx.shadowColor = 'rgba(33,19,14,.6)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 7;
  ctx.beginPath();
  ctx.moveTo(339, 337);
  ctx.lineTo(339, 174);
  ctx.bezierCurveTo(339, 111, 392, 89, 448, 112);
  ctx.bezierCurveTo(492, 131, 502, 178, 502, 238);
  ctx.lineTo(502, 337);
  ctx.closePath();
  ctx.fillStyle = '#513527';
  ctx.fill();
  ctx.restore();

  // Window frame outer
  ctx.beginPath();
  ctx.moveTo(345, 331);
  ctx.lineTo(345, 174);
  ctx.bezierCurveTo(345, 113, 399, 86, 452, 110);
  ctx.bezierCurveTo(493, 130, 500, 174, 500, 239);
  ctx.lineTo(500, 331);
  ctx.closePath();
  ctx.fillStyle = '#432a20';
  ctx.fill();

  // Window interior
  ctx.beginPath();
  ctx.moveTo(352, 327);
  ctx.lineTo(352, 175);
  ctx.bezierCurveTo(352, 120, 396, 99, 448, 121);
  ctx.bezierCurveTo(484, 138, 494, 182, 494, 242);
  ctx.lineTo(494, 327);
  ctx.closePath();
  const interior = ctx.createLinearGradient(360, 110, 495, 330);
  interior.addColorStop(0, '#293a35');
  interior.addColorStop(.46, '#526252');
  interior.addColorStop(1, '#202722');
  ctx.fillStyle = interior;
  ctx.fill();

  // Interior glow
  const warm = ctx.createRadialGradient(418, 220, 5, 418, 220, 110);
  warm.addColorStop(0, 'rgba(240,181,103,.32)');
  warm.addColorStop(1, 'rgba(240,181,103,0)');
  ctx.fillStyle = warm;
  ctx.fillRect(345, 115, 160, 220);

  // Interior curtain
  ctx.beginPath();
  ctx.moveTo(367, 156);
  ctx.bezierCurveTo(395, 175, 389, 252, 382, 325);
  ctx.lineTo(355, 325);
  ctx.closePath();
  ctx.fillStyle = 'rgba(53,38,32,.56)';
  ctx.fill();

  // Window mullions and lattice
  ctx.lineWidth = 7;
  ctx.strokeStyle = '#c09057';
  ctx.beginPath();
  ctx.moveTo(355, 181); ctx.lineTo(355, 330);
  ctx.moveTo(490, 174); ctx.lineTo(490, 330);
  ctx.moveTo(423, 162); ctx.lineTo(423, 330);
  ctx.moveTo(383, 219); ctx.lineTo(488, 219);
  ctx.moveTo(383, 270); ctx.lineTo(488, 270);
  ctx.moveTo(375, 164); ctx.quadraticCurveTo(420, 123, 464, 161);
  ctx.stroke();

  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#7d5939';
  for (let y = 190; y < 324; y += 24) {
    ctx.beginPath(); ctx.moveTo(360, y); ctx.lineTo(490, y); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,221,158,.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(362, 178); ctx.lineTo(362, 323);
  ctx.stroke();

  // Clock shadow on wall
  ctx.save();
  ctx.shadowColor = 'rgba(26,14,8,.7)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetX = 7;
  ctx.shadowOffsetY = 9;
  ctx.beginPath();
  ctx.arc(170, 249, 151, 0, Math.PI * 2);
  ctx.fillStyle = '#4c2d1c';
  ctx.fill();
  ctx.restore();

  // Clock brass outer ring
  const rim = ctx.createRadialGradient(122, 164, 35, 177, 249, 170);
  rim.addColorStop(0, '#f2ce70');
  rim.addColorStop(.43, '#a56a24');
  rim.addColorStop(.75, '#6d3c17');
  rim.addColorStop(1, '#d19538');
  ctx.beginPath();
  ctx.arc(170, 249, 154, 0, Math.PI * 2);
  ctx.fillStyle = rim;
  ctx.fill();

  ctx.strokeStyle = '#f1c96b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(170, 249, 142, 0, Math.PI * 2);
  ctx.stroke();

  // Green face
  const face = ctx.createRadialGradient(125, 181, 20, 175, 252, 137);
  face.addColorStop(0, '#88b47b');
  face.addColorStop(.5, '#4e8058');
  face.addColorStop(1, '#22513a');
  ctx.beginPath();
  ctx.arc(170, 249, 130, 0, Math.PI * 2);
  ctx.fillStyle = face;
  ctx.fill();

  // Face aged patina
  for (let i = 0; i < 320; i++) {
    const a = rand() * Math.PI * 2, rr = Math.sqrt(rand()) * 125;
    ctx.fillStyle = rand() > .5 ? 'rgba(212,231,159,.055)' : 'rgba(8,42,25,.07)';
    ctx.beginPath();
    ctx.arc(170 + Math.cos(a) * rr, 249 + Math.sin(a) * rr, rand() * 1.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Outer bevel
  ctx.beginPath();
  ctx.arc(170, 249, 139, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,231,151,.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Roman numerals
  const romans = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  for (let n = 0; n < 12; n++) {
    const a = n * Math.PI / 6 - Math.PI / 2;
    const r1 = 108, r2 = 119;
    ctx.save();
    ctx.translate(170 + Math.cos(a) * r1, 249 + Math.sin(a) * r1);
    ctx.rotate(a + Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 15px Georgia, "Times New Roman", serif';
    ctx.fillStyle = '#e9c76b';
    ctx.shadowColor = 'rgba(15,30,14,.75)';
    ctx.shadowBlur = 1;
    ctx.shadowOffsetY = 1;
    ctx.fillText(romans[n], 0, 0);
    ctx.fillStyle = 'rgba(255,238,159,.72)';
    ctx.fillRect(-7, -7, 14, 1.5);
    ctx.restore();
  }

  // Minute markers
  ctx.strokeStyle = 'rgba(235,203,112,.75)';
  ctx.lineWidth = 1.2;
  for (let n = 0; n < 60; n++) {
    const a = n * Math.PI / 30 - Math.PI / 2;
    const r = n % 5 === 0 ? 121 : 124;
    ctx.beginPath();
    ctx.moveTo(170 + Math.cos(a) * r, 249 + Math.sin(a) * r);
    ctx.lineTo(170 + Math.cos(a) * 126, 249 + Math.sin(a) * 126);
    ctx.stroke();
  }

  // Hands
  ctx.save();
  ctx.translate(170, 249);
  ctx.rotate(-0.75);
  ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(26,20,9,.8)';
  ctx.shadowBlur = 3;
  ctx.strokeStyle = '#e5bb5e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, 12); ctx.lineTo(-2, -74);
  ctx.stroke();
  ctx.rotate(Math.PI / 6);
  ctx.strokeStyle = '#f3d77d';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 10); ctx.lineTo(4, -58);
  ctx.stroke();
  ctx.restore();

  ctx.beginPath();
  ctx.arc(170, 249, 12, 0, Math.PI * 2);
  ctx.fillStyle = '#d79e35';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(170, 249, 6, 0, Math.PI * 2);
  ctx.fillStyle = '#5e3419';
  ctx.fill();

  // Glass shine
  ctx.save();
  ctx.beginPath();
  ctx.arc(170, 249, 127, 0, Math.PI * 2);
  ctx.clip();
  const shine = ctx.createLinearGradient(85, 125, 230, 360);
  shine.addColorStop(0, 'rgba(255,255,214,.22)');
  shine.addColorStop(.32, 'rgba(255,255,214,.05)');
  shine.addColorStop(.6, 'rgba(255,255,255,0)');
  ctx.fillStyle = shine;
  ctx.fillRect(40, 110, 270, 290);
  ctx.restore();

  // Small mounting bolts
  [[97,171], [244,171], [97,327], [244,327]].forEach(([x,y]) => {
    ctx.beginPath();
    ctx.arc(x, y, 4.4, 0, Math.PI * 2);
    ctx.fillStyle = '#6b3d19';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x - 1, y - 1, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = '#f3cc6a';
    ctx.fill();
  });

  // Subtle vignette
  const vignette = ctx.createRadialGradient(250, 245, 210, 256, 256, 400);
  vignette.addColorStop(.65, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(22,10,7,.30)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}