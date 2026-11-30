async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';
  stage.style.background = '#120826';

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const canvas = document.createElement('canvas');
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  let seed = 987654321;
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function star(cx, cy, spikes, outer, inner) {
    let rot = -Math.PI / 2;
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(rot) * outer, cy + Math.sin(rot) * outer);
    for (let i = 0; i < spikes; i++) {
      rot += step;
      ctx.lineTo(cx + Math.cos(rot) * inner, cy + Math.sin(rot) * inner);
      rot += step;
      ctx.lineTo(cx + Math.cos(rot) * outer, cy + Math.sin(rot) * outer);
    }
    ctx.closePath();
  }

  function drawNote(x, y, s, rot, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(s, s);
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.ellipse(0, 0, 6.5, 5, -0.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(4.8, -30, 2.4, 30);
    ctx.beginPath();
    ctx.moveTo(7.2, -30);
    ctx.quadraticCurveTo(18, -26, 15.5, -14);
    ctx.quadraticCurveTo(12, -22, 7.2, -23);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawGuitar(x, y, angle, s, c) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(s, s);

    // neck
    ctx.fillStyle = c.neck;
    rr(-7, -150, 14, 180, 3); ctx.fill();
    // fretboard
    ctx.fillStyle = c.fret;
    rr(-6, -148, 12, 110, 2); ctx.fill();
    // frets
    ctx.strokeStyle = 'rgba(230,220,255,0.4)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 10; i++) {
      const fy = -142 + i * 11;
      ctx.beginPath(); ctx.moveTo(-6, fy); ctx.lineTo(6, fy); ctx.stroke();
    }
    // headstock
    ctx.fillStyle = c.head;
    ctx.beginPath();
    ctx.moveTo(-8, -148);
    ctx.lineTo(8, -148);
    ctx.lineTo(13, -172);
    ctx.quadraticCurveTo(13, -184, 0, -186);
    ctx.quadraticCurveTo(-13, -184, -13, -172);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = c.edge; ctx.lineWidth = 2; ctx.stroke();
    // tuning pegs
    ctx.fillStyle = '#e8e2f0';
    [[-14, -156], [14, -156], [-14, -166], [14, -166], [-13, -176], [13, -176]].forEach(p => {
      ctx.beginPath(); ctx.arc(p[0], p[1], 2.6, 0, Math.PI * 2); ctx.fill();
    });

    // body
    const body = new Path2D();
    body.moveTo(0, -44);
    body.bezierCurveTo(20, -46, 35, -32, 35, -12);
    body.bezierCurveTo(35, 0, 25, 8, 25, 15);
    body.bezierCurveTo(25, 24, 49, 28, 49, 54);
    body.bezierCurveTo(49, 82, 27, 94, 0, 94);
    body.bezierCurveTo(-27, 94, -49, 82, -49, 54);
    body.bezierCurveTo(-49, 28, -25, 24, -25, 15);
    body.bezierCurveTo(-25, 8, -35, 0, -35, -12);
    body.bezierCurveTo(-35, -32, -20, -46, 0, -44);
    body.closePath();
    const g = ctx.createRadialGradient(-12, 20, 8, 0, 40, 95);
    g.addColorStop(0, c.light);
    g.addColorStop(1, c.dark);
    ctx.fillStyle = g;
    ctx.fill(body);
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = c.edge;
    ctx.stroke(body);
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = c.trim;
    ctx.stroke(body);

    // sound hole + rosette
    ctx.beginPath(); ctx.arc(0, 6, 16, 0, Math.PI * 2);
    ctx.strokeStyle = c.trim; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 6, 12.5, 0, Math.PI * 2);
    ctx.fillStyle = c.hole; ctx.fill();

    // bridge
    ctx.fillStyle = c.bridge;
    rr(-17, 42, 34, 10, 4); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.arc(i * 6, 47, 1.4, 0, Math.PI * 2); ctx.fill();
    }

    // strings
    ctx.strokeStyle = c.string;
    ctx.lineWidth = 0.8;
    for (let i = 0; i < 4; i++) {
      const sx = -4.5 + i * 3;
      ctx.beginPath(); ctx.moveTo(sx, -182); ctx.lineTo(sx, 44); ctx.stroke();
    }

    // highlight
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.beginPath(); ctx.ellipse(-20, 30, 9, 26, 0.35, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }

  function drawLion(x, groundY, s, opts) {
    const wave = !!(opts && opts.wave);
    ctx.save();
    ctx.translate(x, groundY);
    ctx.scale(s, s);

    const fur = '#a673e8';
    const furLight = '#c39bf2';
    const furDark = '#7e50c8';
    const maneC = '#5b33a3';
    const maneDark = '#45247e';
    const muzzle = '#e3d0fa';
    const dark = '#2c1450';
    const line = 'rgba(40,15,80,0.35)';

    // tail
    ctx.strokeStyle = furDark;
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(42, -70);
    ctx.bezierCurveTo(80, -80, 92, -110, 78, -140);
    ctx.stroke();
    ctx.fillStyle = maneC;
    ctx.beginPath(); ctx.arc(78, -144, 11, 0, Math.PI * 2); ctx.fill();

    // hind paw
    ctx.fillStyle = furDark;
    ctx.beginPath(); ctx.ellipse(34, -10, 22, 11, 0, 0, Math.PI * 2); ctx.fill();

    // haunch
    ctx.fillStyle = fur;
    ctx.beginPath(); ctx.ellipse(8, -58, 54, 44, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = line; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(60,25,110,0.18)';
    ctx.beginPath(); ctx.ellipse(8, -46, 46, 28, 0, 0, Math.PI * 2); ctx.fill();

    // chest
    ctx.fillStyle = fur;
    ctx.beginPath(); ctx.ellipse(-14, -92, 36, 42, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = line; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    ctx.beginPath(); ctx.ellipse(-22, -98, 15, 27, 0, 0, Math.PI * 2); ctx.fill();

    // front leg 1
    ctx.fillStyle = fur;
    rr(-34, -100, 16, 100, 8); ctx.fill();
    ctx.strokeStyle = line; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-26, -4, 13, 7, 0, 0, Math.PI * 2); ctx.fill();

    // front leg 2 (waving for the second lion)
    if (wave) {
      ctx.save();
      ctx.translate(-4, -100);
      ctx.rotate(-0.9);
      ctx.fillStyle = fur;
      rr(-8, -78, 16, 78, 8); ctx.fill();
      ctx.strokeStyle = line; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = fur;
      ctx.beginPath(); ctx.arc(0, -80, 10, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else {
      ctx.fillStyle = fur;
      rr(-10, -100, 16, 100, 8); ctx.fill();
      ctx.strokeStyle = line; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(-2, -4, 13, 7, 0, 0, Math.PI * 2); ctx.fill();
    }

    // head
    ctx.save();
    ctx.translate(-6, -172);
    ctx.fillStyle = maneDark;
    star(0, 0, 14, 66, 50); ctx.fill();
    ctx.fillStyle = maneC;
    star(0, 0, 14, 57, 42); ctx.fill();
    // ears
    ctx.fillStyle = furDark;
    ctx.beginPath(); ctx.arc(-26, -30, 11, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(26, -30, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d9b8f2';
    ctx.beginPath(); ctx.arc(-26, -30, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(26, -30, 5.5, 0, Math.PI * 2); ctx.fill();
    // face
    ctx.fillStyle = furLight;
    ctx.beginPath(); ctx.arc(0, 0, 35, 0, Math.PI * 2); ctx.fill();
    // forehead stripes
    ctx.strokeStyle = 'rgba(69,36,126,0.7)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    [-8, 0, 8].forEach(sx => {
      ctx.beginPath(); ctx.moveTo(sx, -33); ctx.lineTo(sx, -25); ctx.stroke();
    });
    // muzzle
    ctx.fillStyle = muzzle;
    ctx.beginPath(); ctx.ellipse(0, 13, 19, 14, 0, 0, Math.PI * 2); ctx.fill();
    // eyes
    [-13, 13].forEach(ex => {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(ex, -7, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = dark;
      ctx.beginPath(); ctx.arc(ex, -6, 3.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(ex - 1, -7.5, 1.3, 0, Math.PI * 2); ctx.fill();
    });
    // nose
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-8, 5); ctx.lineTo(8, 5); ctx.lineTo(0, 14);
    ctx.closePath(); ctx.fill();
    // mouth
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, 14); ctx.quadraticCurveTo(0, 20, -7, 20);
    ctx.moveTo(0, 14); ctx.quadraticCurveTo(0, 20, 7, 20);
    ctx.stroke();
    // whisker dots
    ctx.fillStyle = 'rgba(44,20,80,0.5)';
    [[-12, 10], [-14, 15], [-11, 19], [12, 10], [14, 15], [11, 19]].forEach(p => {
      ctx.beginPath(); ctx.arc(p[0], p[1], 1.1, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();

    ctx.restore();
  }

  // ---------- background: night sky ----------
  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#150826');
  sky.addColorStop(0.5, '#341a5e');
  sky.addColorStop(0.78, '#5c2a86');
  sky.addColorStop(1, '#7c3aa0');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // stars
  for (let i = 0; i < 110; i++) {
    const x = rand() * 512;
    const y = rand() * 365;
    const r = 0.4 + rand() * 1.3;
    const a = 0.25 + rand() * 0.65;
    ctx.fillStyle = rand() < 0.8 ? 'rgba(255,255,255,' + a + ')' : 'rgba(217,194,255,' + a + ')';
    if (i % 12 === 0) { ctx.shadowColor = '#fff'; ctx.shadowBlur = 6; }
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0;
  }

  // moon
  const moonGlow = ctx.createRadialGradient(430, 72, 20, 430, 72, 75);
  moonGlow.addColorStop(0, 'rgba(243,233,255,0.35)');
  moonGlow.addColorStop(1, 'rgba(243,233,255,0)');
  ctx.fillStyle = moonGlow;
  ctx.beginPath(); ctx.arc(430, 72, 75, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f6edff';
  ctx.beginPath(); ctx.arc(430, 72, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(190,170,220,0.45)';
  [[422, 64, 5], [438, 80, 4], [428, 84, 3]].forEach(c => {
    ctx.beginPath(); ctx.arc(c[0], c[1], c[2], 0, Math.PI * 2); ctx.fill();
  });

  // horizon glow
  const hg = ctx.createRadialGradient(256, 395, 20, 256, 395, 240);
  hg.addColorStop(0, 'rgba(255,170,220,0.20)');
  hg.addColorStop(1, 'rgba(255,170,220,0)');
  ctx.fillStyle = hg;
  ctx.fillRect(0, 180, 512, 220);

  // ---------- stage floor ----------
  const fl = ctx.createLinearGradient(0, 395, 0, 512);
  fl.addColorStop(0, '#3d1f63');
  fl.addColorStop(1, '#190b30');
  ctx.fillStyle = fl;
  ctx.fillRect(0, 395, 512, 117);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 1.5;
  [415, 438, 464, 492].forEach(y => {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
  });
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  [-60, 40, 140, 240, 256, 272, 372, 472, 572].forEach(x => {
    ctx.beginPath();
    ctx.moveTo(256 + (x - 256) * 0.55, 395);
    ctx.lineTo(x, 512);
    ctx.stroke();
  });
  ctx.strokeStyle = 'rgba(200,150,255,0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 395); ctx.lineTo(512, 395); ctx.stroke();

  // spotlights
  ctx.fillStyle = 'rgba(216,180,254,0.08)';
  ctx.beginPath(); ctx.moveTo(90, -20); ctx.lineTo(20, 512); ctx.lineTo(200, 512); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(422, -20); ctx.lineTo(312, 512); ctx.lineTo(492, 512); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(230,200,255,0.05)';
  ctx.beginPath(); ctx.moveTo(256, -20); ctx.lineTo(170, 512); ctx.lineTo(342, 512); ctx.closePath(); ctx.fill();

  // rug
  ctx.fillStyle = '#52278a';
  ctx.beginPath(); ctx.ellipse(256, 448, 205, 36, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a5cd0'; ctx.lineWidth = 5; ctx.stroke();
  ctx.strokeStyle = 'rgba(220,190,255,0.35)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(256, 448, 175, 26, 0, 0, Math.PI * 2); ctx.stroke();

  // shadows
  ctx.fillStyle = 'rgba(10,4,20,0.45)';
  ctx.beginPath(); ctx.ellipse(185, 440, 92, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(327, 440, 92, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(10,4,20,0.4)';
  ctx.beginPath(); ctx.ellipse(64, 444, 42, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(448, 444, 42, 8, 0, 0, Math.PI * 2); ctx.fill();

  // ---------- two guitars leaning behind the lions ----------
  const purpleGuitar = {
    light: '#c07ff5', dark: '#5a2b9e', edge: '#38176b', trim: '#e8c56a',
    neck: '#4a2a20', fret: '#241018', head: '#38176b', hole: '#0e0618',
    bridge: '#1d0f08', string: 'rgba(240,230,255,0.9)'
  };
  const amberGuitar = {
    light: '#ffcf7a', dark: '#a03c10', edge: '#5c1f06', trim: '#fff0c8',
    neck: '#5c3418', fret: '#221008', head: '#5c1f06', hole: '#140a04',
    bridge: '#241005', string: 'rgba(255,244,220,0.9)'
  };
  drawGuitar(88, 362, 0.30, 0.85, purpleGuitar);
  drawGuitar(424, 362, -0.30, 0.85, amberGuitar);

  // ---------- two purple lions ----------
  drawLion(185, 436, 1.0, { wave: false });
  drawLion(327, 436, 1.0, { wave: true });

  // ---------- floating music notes ----------
  const noteCol = 'rgba(255,214,140,0.9)';
  drawNote(60, 130, 1.0, -0.15, noteCol);
  drawNote(95, 98, 0.75, 0.10, noteCol);
  drawNote(452, 150, 0.85, 0.12, noteCol);
  drawNote(418, 112, 0.65, -0.10, noteCol);

  // vignette
  const vg = ctx.createRadialGradient(256, 250, 180, 256, 256, 380);
  vg.addColorStop(0, 'rgba(8,3,18,0)');
  vg.addColorStop(1, 'rgba(8,3,18,0.6)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, 512, 512);
}