async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#8ec5e8');
  sky.addColorStop(0.6, '#cfe3ef');
  sky.addColorStop(1, '#e8d9b8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // Sun
  const sun = ctx.createRadialGradient(420, 90, 5, 420, 90, 70);
  sun.addColorStop(0, 'rgba(255,250,220,1)');
  sun.addColorStop(1, 'rgba(255,250,220,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(340, 10, 170, 170);

  // Distant hills
  ctx.fillStyle = '#c9b98a';
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.quadraticCurveTo(120, 280, 260, 330);
  ctx.quadraticCurveTo(380, 300, 512, 340);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.fill();

  // Ground
  const ground = ctx.createLinearGradient(0, 340, 0, 512);
  ground.addColorStop(0, '#c8a860');
  ground.addColorStop(1, '#a8864a');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 350, 512, 162);

  // Ground speckles
  for (let i = 0; i < 300; i++) {
    const x = Math.random() * 512;
    const y = 355 + Math.random() * 155;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(120,90,40,0.25)' : 'rgba(255,235,190,0.25)';
    ctx.fillRect(x, y, 2, 1.5);
  }

  // Grass tufts
  ctx.strokeStyle = '#8a9440';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 60; i++) {
    const x = Math.random() * 512;
    const y = 360 + Math.random() * 145;
    const h = 6 + Math.random() * 10;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (Math.random()*6-3), y - h/2, x + (Math.random()*8-4), y - h);
    ctx.stroke();
  }

  // ---- Stone Mushroom ----
  const mx = 330, my = 400;

  // Shadow
  ctx.fillStyle = 'rgba(60,45,20,0.3)';
  ctx.beginPath();
  ctx.ellipse(mx, my + 2, 70, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Stem (tapered column)
  const stemGrad = ctx.createLinearGradient(mx - 28, 0, mx + 28, 0);
  stemGrad.addColorStop(0, '#6f6a62');
  stemGrad.addColorStop(0.4, '#a49e94');
  stemGrad.addColorStop(0.7, '#8d877d');
  stemGrad.addColorStop(1, '#5c574f');
  ctx.fillStyle = stemGrad;
  ctx.beginPath();
  ctx.moveTo(mx - 18, my);
  ctx.bezierCurveTo(mx - 24, my - 60, mx - 26, my - 95, mx - 20, my - 120);
  ctx.lineTo(mx + 20, my - 120);
  ctx.bezierCurveTo(mx + 26, my - 95, mx + 24, my - 60, mx + 18, my);
  ctx.closePath();
  ctx.fill();

  // Stem stone texture (horizontal strata)
  ctx.strokeStyle = 'rgba(70,65,58,0.4)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 14; i++) {
    const y = my - 8 - i * 8 - Math.random() * 3;
    ctx.beginPath();
    ctx.moveTo(mx - 20 + Math.random()*4, y);
    ctx.lineTo(mx + 20 - Math.random()*4, y);
    ctx.stroke();
  }
  // Cracks
  ctx.strokeStyle = 'rgba(50,46,40,0.55)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(mx - 8, my - 20);
  ctx.lineTo(mx - 5, my - 45);
  ctx.lineTo(mx - 9, my - 60);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(mx + 10, my - 70);
  ctx.lineTo(mx + 7, my - 92);
  ctx.stroke();

  // Cap
  const capGrad = ctx.createLinearGradient(mx, my - 190, mx, my - 115);
  capGrad.addColorStop(0, '#b5afa4');
  capGrad.addColorStop(0.5, '#948e83');
  capGrad.addColorStop(1, '#5e5952');
  ctx.fillStyle = capGrad;
  ctx.beginPath();
  ctx.moveTo(mx - 78, my - 118);
  ctx.bezierCurveTo(mx - 70, my - 175, mx - 40, my - 195, mx, my - 196);
  ctx.bezierCurveTo(mx + 42, my - 195, mx + 72, my - 172, mx + 78, my - 118);
  ctx.bezierCurveTo(mx + 50, my - 124, mx - 50, my - 124, mx - 78, my - 118);
  ctx.closePath();
  ctx.fill();

  // Cap gills (underside lines)
  ctx.strokeStyle = 'rgba(60,55,48,0.5)';
  ctx.lineWidth = 1;
  for (let i = -7; i <= 7; i++) {
    ctx.beginPath();
    ctx.moveTo(mx + i * 10, my - 121);
    ctx.lineTo(mx + i * 12, my - 116);
    ctx.stroke();
  }

  // Cap speckles of lichen / mineral patches
  const spots = [
    [mx - 40, my - 165, 9], [mx - 15, my - 180, 6], [mx + 25, my - 172, 8],
    [mx + 50, my - 148, 7], [mx - 55, my - 140, 6], [mx + 8, my - 155, 5],
    [mx - 25, my - 145, 7], [mx + 40, my - 185, 5]
  ];
  spots.forEach(([sx, sy, r]) => {
    const g = ctx.createRadialGradient(sx - r*0.3, sy - r*0.3, 1, sx, sy, r);
    g.addColorStop(0, 'rgba(120,130,100,0.8)');
    g.addColorStop(1, 'rgba(90,95,75,0.2)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(sx, sy, r, r * 0.7, Math.random(), 0, Math.PI * 2);
    ctx.fill();
  });

  // Cap highlight
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.ellipse(mx - 25, my - 175, 30, 14, -0.4, 0, Math.PI * 2);
  ctx.fill();

  // A few pebbles at base
  [[mx-60,my+4,10],[mx+55,my+6,13],[mx+85,my+10,8]].forEach(([px,py,r])=>{
    ctx.fillStyle = '#8d887e';
    ctx.beginPath();
    ctx.ellipse(px, py, r, r*0.6, 0, 0, Math.PI*2);
    ctx.fill();
  });

  // ---- Giraffe ----
  const drawGiraffe = (ox, oy, s) => {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(s, s);

    const coat = '#e8b84a';
    const shade = '#c99432';
    const line = '#6b4a1e';

    // Shadow
    ctx.fillStyle = 'rgba(60,45,20,0.3)';
    ctx.beginPath();
    ctx.ellipse(10, 108, 95, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // Legs
    const leg = (x1, x2, hoof) => {
      ctx.fillStyle = coat;
      ctx.beginPath();
      ctx.moveTo(x1, 30);
      ctx.lineTo(x1 + 6, 30);
      ctx.lineTo(x2 + 5, 105);
      ctx.lineTo(x2 - 1, 105);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#5a4018';
      ctx.beginPath();
      ctx.moveTo(x2 - 2, 100);
      ctx.lineTo(x2 + 6, 100);
      ctx.lineTo(x2 + 5, 107);
      ctx.lineTo(x2 - 1, 107);
      ctx.closePath();
      ctx.fill();
    };
    leg(-70, -76); leg(-58, -50); leg(8, 2); leg(20, 14);

    // Body
    ctx.fillStyle = coat;
    ctx.beginPath();
    ctx.ellipse(-30, 45, 48, 26, -0.08, 0, Math.PI * 2);
    ctx.fill();
    // Belly shade
    ctx.fillStyle = 'rgba(255,240,200,0.5)';
    ctx.beginPath();
    ctx.ellipse(-30, 58, 38, 12, -0.05, 0, Math.PI * 2);
    ctx.fill();

    // Tail
    ctx.strokeStyle = coat;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-75, 40);
    ctx.quadraticCurveTo(-92, 50, -88, 70);
    ctx.stroke();
    ctx.fillStyle = '#5a4018';
    ctx.beginPath();
    ctx.ellipse(-88, 72, 4, 7, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Neck
    ctx.fillStyle = coat;
    ctx.beginPath();
    ctx.moveTo(2, 55);
    ctx.quadraticCurveTo(20, 5, 30, -55);
    ctx.lineTo(48, -52);
    ctx.quadraticCurveTo(38, 5, 28, 58);
    ctx.closePath();
    ctx.fill();

    // Mane
    ctx.strokeStyle = '#8a5a1e';
    ctx.lineWidth = 3;
    for (let i = 0; i < 10; i++) {
      const t = i / 9;
      const nx = 30 + t * 15;
      const ny = -55 + t * 105;
      ctx.beginPath();
      ctx.moveTo(nx, ny);
      ctx.lineTo(nx - 5, ny - 2);
      ctx.stroke();
    }

    // Head
    ctx.fillStyle = coat;
    ctx.beginPath();
    ctx.ellipse(45, -66, 20, 13, -0.5, 0, Math.PI * 2);
    ctx.fill();
    // Muzzle
    ctx.fillStyle = '#dcae55';
    ctx.beginPath();
    ctx.ellipse(60, -72, 12, 8, -0.45, 0, Math.PI * 2);
    ctx.fill();
    // Nostril
    ctx.fillStyle = '#7a5a2a';
    ctx.beginPath();
    ctx.ellipse(65, -74, 2.5, 1.8, -0.4, 0, Math.PI * 2);
    ctx.fill();
    // Eye
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(45, -70, 4.5, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2a1a08';
    ctx.beginPath();
    ctx.ellipse(46.5, -70, 2.2, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath();
    ctx.arc(47.3, -71, 0.7, 0, Math.PI * 2);
    ctx.fill();
    // Ears + ossicones
    ctx.fillStyle = coat;
    ctx.beginPath();
    ctx.ellipse(30, -76, 7, 4, -1, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a6a2a';
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(38, -78); ctx.lineTo(37, -90); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(46, -79); ctx.lineTo(47, -92); ctx.stroke();
    ctx.fillStyle = '#6b4a1e';
    ctx.beginPath(); ctx.arc(37, -91, 3, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(47, -93, 3, 0, Math.PI*2); ctx.fill();

    // Spots
    const pattern = [
      [-65,38],[-48,30],[-30,25],[-12,32],[5,40],[-60,55],[-42,52],[-20,50],[-2,50],
      [-68,68],[-48,70],[-28,68],[-8,66],[10,58],
      [-70,45],[-52,42],[-35,42],[-15,44],
      [10,-8],[16,-25],[22,-42],[27,-12],[32,-30],[37,-48],[20,5],[28,5],[35,10],[45,-30],[52,-40],[57,-55]
    ];
    pattern.forEach(([px, py]) => {
      const r = 5 + Math.random() * 4;
      ctx.fillStyle = shade;
      ctx.beginPath();
      const verts = 7;
      for (let i = 0; i <= verts; i++) {
        const a = (i / verts) * Math.PI * 2;
        const rr = r * (0.75 + Math.random() * 0.4);
        const vx = px + Math.cos(a) * rr;
        const vy = py + Math.sin(a) * rr * 0.9;
        i === 0 ? ctx.moveTo(vx, vy) : ctx.lineTo(vx, vy);
      }
      ctx.closePath();
      ctx.fill();
    });

    ctx.restore();
  };

  drawGiraffe(175, 370, 1.0);
}