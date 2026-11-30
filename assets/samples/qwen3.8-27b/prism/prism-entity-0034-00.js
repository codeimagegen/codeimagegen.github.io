async function render(stage) {
  const size = 512;
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.width = size + 'px';
  stage.style.height = size + 'px';

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ---- helpers ----
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function lerp(a, b, t) { return a + (b - a) * t; }
  function rgba(r, g, b, a) { return `rgba(${r|0},${g|0},${b|0},${a})`; }

  // ---- background dark stage ----
  const bg = ctx.createRadialGradient(size/2, size*0.78, 40, size/2, size*0.4, size);
  bg.addColorStop(0, '#1a1512');
  bg.addColorStop(0.5, '#0b0908');
  bg.addColorStop(1, '#020101');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // floor
  const floorY = size * 0.78;
  const fg = ctx.createLinearGradient(0, floorY, 0, size);
  fg.addColorStop(0, '#2a221b');
  fg.addColorStop(1, '#050403');
  ctx.fillStyle = fg;
  ctx.fillRect(0, floorY, size, size - floorY);

  // ---- ambient concert lights (glowing cones) ----
  function lightCone(x, baseColor, glow) {
    ctx.save();
    const g = ctx.createRadialGradient(x, 0, 4, x, size*0.7, size*0.95);
    g.addColorStop(0, rgba(baseColor[0], baseColor[1], baseColor[2], glow));
    g.addColorStop(0.5, rgba(baseColor[0], baseColor[1], baseColor[2], glow*0.35));
    g.addColorStop(1, rgba(baseColor[0], baseColor[1], baseColor[2], 0));
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x - size*0.32, size);
    ctx.lineTo(x + size*0.32, size);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  lightCone(size*0.28, [255,180,90], 0.35);
  lightCone(size*0.5, [255,230,170], 0.28);
  lightCone(size*0.72, [160,200,255], 0.28);
  lightCone(size*0.9, [255,120,150], 0.2);

  // ---- bokeh / floating dust particles ----
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 120; i++) {
    const x = rand(0, size), y = rand(0, size*0.75);
    const r = rand(1, 6);
    const a = rand(0.05, 0.4);
    const warm = Math.random() > 0.5;
    const c = warm ? [255,210,150] : [170,200,255];
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rgba(c[0],c[1],c[2],a));
    g.addColorStop(1, rgba(c[0],c[1],c[2],0));
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill();
  }
  ctx.restore();

  // ---- DRUMMER in background (right) ----
  ctx.save();
  ctx.translate(size*0.66, 0);
  ctx.scale(0.62, 0.62);
  const dx = 0, dy = 0;

  // drums
  function drum(cx, cy, rx, ry, top, side) {
    ctx.fillStyle = side; ctx.beginPath(); ctx.ellipse(cx, cy+ry*0.9, rx, ry, 0, 0, 7); ctx.fill();
    ctx.fillStyle = top; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry*0.5, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry*0.5, 0, 0, 7); ctx.stroke();
  }
  // kit
  ctx.fillStyle = '#231a14'; ctx.fillRect(dx-150, dy+180, 300, 40); // riser
  drum(dx-90, dy+190, 34, 46, '#cfc8bd', '#3a2a1c'); // floor tom
  drum(dx+95, dy+150, 30, 40, '#d8d2c8', '#3a2a1c');
  drum(dx+10, dy+120, 52, 30, '#e8e3d8', '#2a1d13'); // snare
  drum(dx-40, dy+70, 38, 52, '#bcb4a8', '#2f2116'); // toms
  drum(dx+30, dy+80, 30, 44, '#bcb4a8', '#2f2116');
  // bass drum face
  ctx.fillStyle = '#2a1d13'; ctx.beginPath(); ctx.ellipse(dx, dy+150, 78, 70, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#d8d2c8'; ctx.beginPath(); ctx.ellipse(dx, dy+150, 66, 58, 0, 0, 7); ctx.fill();
  // cymbals
  ctx.strokeStyle = 'rgba(180,170,140,0.9)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(dx-120, dy+30); ctx.lineTo(dx-120, dy+180); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(dx+130, dy+30); ctx.lineTo(dx+130, dy+160); ctx.stroke();
  ctx.fillStyle = '#9a8d6a';
  ctx.beginPath(); ctx.ellipse(dx-120, dy+28, 40, 10, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(dx+130, dy+26, 34, 9, 0, 0, 7); ctx.fill();
  // hi hat
  ctx.fillStyle = '#9a8d6a';
  ctx.beginPath(); ctx.ellipse(dx+55, dy+95, 24, 6, 0, 0, 7); ctx.fill();

  // drummer body (behind)
  const skin = '#d8a578';
  // torso
  ctx.fillStyle = '#2b2b33';
  ctx.beginPath(); ctx.ellipse(dx+5, dy+90, 34, 46, 0, 0, 7); ctx.fill();
  // head
  ctx.fillStyle = skin;
  ctx.beginPath(); ctx.arc(dx+5, dy+40, 18, 0, 7); ctx.fill();
  // hair
  ctx.fillStyle = '#3a2a1e';
  ctx.beginPath(); ctx.arc(dx+5, dy+36, 18, Math.PI, 0); ctx.fill();
  // arms holding sticks
  ctx.strokeStyle = skin; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(dx-22, dy+80); ctx.lineTo(dx-55, dy+40); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(dx+30, dy+80); ctx.lineTo(dx+60, dy+42); ctx.stroke();
  // sticks
  ctx.strokeStyle = '#c9a06a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(dx-55, dy+40); ctx.lineTo(dx-75, dy+20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(dx+60, dy+42); ctx.lineTo(dx+85, dy+26); ctx.stroke();
  ctx.restore();

  // ---- MUSICIAN (Chris Martin) with acoustic guitar ----
  const cx = size*0.4, cy = size*0.62;

  // warm key light on the subject
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const kl = ctx.createRadialGradient(cx, cy-30, 10, cx, cy, size*0.5);
  kl.addColorStop(0, 'rgba(255,220,160,0.32)');
  kl.addColorStop(1, 'rgba(255,220,160,0)');
  ctx.fillStyle = kl; ctx.fillRect(0,0,size,size);
  ctx.restore();

  ctx.save();
  ctx.translate(cx, cy);
  const S = 1.0;
  ctx.scale(S, S);

  // shadow on floor
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  const sh = ctx.createRadialGradient(0, 95, 5, 0, 95, 90);
  sh.addColorStop(0, 'rgba(0,0,0,0.5)'); sh.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sh; ctx.beginPath(); ctx.ellipse(0, 95, 90, 22, 0, 0, 7); ctx.fill();
  ctx.restore();

  // ----- BODY -----
  const skinT = '#e2ab7e', skinS = '#b07a52';
  // legs (dark jeans)
  ctx.fillStyle = '#2c2e38';
  ctx.beginPath();
  ctx.moveTo(-16, 40); ctx.lineTo(16, 40); ctx.lineTo(20, 92); ctx.lineTo(-20, 92); ctx.closePath(); ctx.fill();
  // feet
  ctx.fillStyle = '#1a1a1f';
  ctx.beginPath(); ctx.ellipse(-11, 95, 9, 5, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(11, 95, 9, 5, 0, 0, 7); ctx.fill();

  // torso (long-sleeve, dark shirt)
  const tg = ctx.createLinearGradient(0,-30,0,45);
  tg.addColorStop(0, '#4a4d58'); tg.addColorStop(1, '#24262f');
  ctx.fillStyle = tg;
  ctx.beginPath();
  ctx.moveTo(-20, -32);
  ctx.quadraticCurveTo(-26, 5, -18, 44);
  ctx.lineTo(18, 44);
  ctx.quadraticCurveTo(26, 5, 20, -32);
  ctx.quadraticCurveTo(0, -40, -20, -32);
  ctx.closePath(); ctx.fill();
  // shirt highlight
  ctx.fillStyle = 'rgba(255,255,255,0.07)';
  ctx.beginPath(); ctx.ellipse(-6, -8, 8, 26, 0, 0, 7); ctx.fill();

  // neck
  ctx.fillStyle = skinT;
  ctx.beginPath(); ctx.moveTo(-9, -34); ctx.lineTo(9, -34); ctx.lineTo(8, -50); ctx.lineTo(-8, -50); ctx.closePath(); ctx.fill();
  // neck shadow
  ctx.fillStyle = 'rgba(90,50,25,0.4)';
  ctx.beginPath(); ctx.ellipse(0, -42, 9, 3, 0, 0, 7); ctx.fill();

  // ----- HEAD -----
  // face
  const faceG = ctx.createRadialGradient(-4, -64, 4, 0, -60, 22);
  faceG.addColorStop(0, '#f0c19a'); faceG.addColorStop(0.7, skinT); faceG.addColorStop(1, skinS);
  ctx.fillStyle = faceG;
  ctx.beginPath(); ctx.arc(0, -62, 17, 0, 7); ctx.fill();
  // jaw / chin taper
  ctx.fillStyle = skinT;
  ctx.beginPath(); ctx.ellipse(0, -52, 12, 10, 0, 0, 7); ctx.fill();
  // ear
  ctx.fillStyle = skinS;
  ctx.beginPath(); ctx.ellipse(-16, -60, 4, 6, 0, 0, 7); ctx.fill();
  // hair (short, light brown, slightly tousled)
  ctx.fillStyle = '#6b4a2e';
  ctx.beginPath();
  ctx.arc(0, -64, 18, Math.PI*0.95, Math.PI*2.02);
  ctx.quadraticCurveTo(18, -70, 14, -58);
  ctx.lineTo(-14, -58);
  ctx.closePath(); ctx.fill();
  // hair texture strands
  ctx.strokeStyle = 'rgba(40,26,14,0.5)'; ctx.lineWidth = 1;
  for (let i=0;i<10;i++){
    const a = Math.PI*1.0 + i*0.16;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a)*10-0, -64+Math.sin(a)*10);
    ctx.lineTo(Math.cos(a)*17, -66+Math.sin(a)*16);
    ctx.stroke();
  }
  // hair highlight
  ctx.fillStyle = 'rgba(255,220,170,0.15)';
  ctx.beginPath(); ctx.ellipse(-5, -74, 8, 4, -0.3, 0, 7); ctx.fill();

  // facial features - passionate, looking up, mouth open
  ctx.save();
  // eyes (closed / squinting passionately)
  ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-8, -64); ctx.quadraticCurveTo(-4, -62, -1, -64); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(3, -64); ctx.quadraticCurveTo(6, -62, 9, -64); ctx.stroke();
  // brows
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-9, -68); ctx.lineTo(-2, -67); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(4, -67); ctx.lineTo(10, -68); ctx.stroke();
  // nose
  ctx.strokeStyle = 'rgba(120,70,40,0.6)'; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(0, -63); ctx.lineTo(1, -57); ctx.stroke();
  // open mouth (singing)
  ctx.fillStyle = '#7a2b25';
  ctx.beginPath();
  ctx.moveTo(-5, -51);
  ctx.quadraticCurveTo(0, -49, 5, -51);
  ctx.quadraticCurveTo(4, -44, 0, -44);
  ctx.quadraticCurveTo(-4, -44, -5, -51);
  ctx.closePath(); ctx.fill();
  // upper lip line
  ctx.strokeStyle = 'rgba(90,40,30,0.8)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-5, -51); ctx.quadraticCurveTo(0, -50, 5, -51); ctx.stroke();
  // teeth hint
  ctx.fillStyle = 'rgba(255,250,240,0.7)';
  ctx.beginPath(); ctx.moveTo(-3, -50.5); ctx.quadraticCurveTo(0, -49.8, 3, -50.5); ctx.lineTo(2.5,-49); ctx.lineTo(-2.5,-49); ctx.closePath(); ctx.fill();
  // beard shadow (stubble)
  ctx.fillStyle = 'rgba(70,45,28,0.35)';
  ctx.beginPath();
  ctx.moveTo(-12, -54); ctx.quadraticCurveTo(0, -40, 12, -54);
  ctx.quadraticCurveTo(8, -42, 0, -42); ctx.quadraticCurveTo(-8, -42, -12, -54);
  ctx.closePath(); ctx.fill();
  ctx.restore();

  // rim light on face (warm from left)
  ctx.strokeStyle = 'rgba(255,225,170,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -62, 17, Math.PI*1.1, Math.PI*1.7); ctx.stroke();

  // ----- GUITAR (acoustic) -----
  // body
  ctx.save();
  ctx.rotate(-0.12);
  const bx = 2, by = 18;
  // lower bout
  const wood = ctx.createRadialGradient(bx-6, by+6, 4, bx, by+8, 46);
  wood.addColorStop(0, '#b07a3e'); wood.addColorStop(0.7, '#8a5a28'); wood.addColorStop(1, '#5e3a18');
  ctx.fillStyle = wood;
  ctx.beginPath();
  ctx.ellipse(bx, by+8, 30, 34, 0, 0, 7); ctx.fill();
  // upper bout (smaller, overlapping)
  ctx.fillStyle = wood;
  ctx.beginPath();
  ctx.ellipse(bx-2, by-22, 21, 22, 0, 0, 7); ctx.fill();
  // waist cut
  ctx.fillStyle = '#7a4e24';
  ctx.beginPath();
  ctx.ellipse(bx, by-8, 20, 12, 0, 0, 7); ctx.fill();
  // neck/fretboard
  ctx.fillStyle = '#3a2414';
  ctx.beginPath();
  ctx.moveTo(bx-6, by-38); ctx.lineTo(bx+6, by-38);
  ctx.lineTo(bx+10, by-120); ctx.lineTo(bx-10, by-120);
  ctx.closePath(); ctx.fill();
  // frets
  ctx.strokeStyle = 'rgba(220,220,210,0.5)'; ctx.lineWidth = 1;
  for (let i=0;i<8;i++){ const fy = by-40 - i*11; ctx.beginPath(); ctx.moveTo(bx-8, fy); ctx.lineTo(bx+8, fy); ctx.stroke(); }
  // headstock
  ctx.fillStyle = '#2a1a0e';
  ctx.beginPath();
  ctx.moveTo(bx-9, by-120); ctx.lineTo(bx+9, by-120);
  ctx.lineTo(bx+12, by-142); ctx.lineTo(bx-12, by-142);
  ctx.closePath(); ctx.fill();
  // tuning pegs
  ctx.fillStyle = '#c9c9c9';
  for (let i=0;i<3;i++){ ctx.beginPath(); ctx.arc(bx-13, by-124-i*7, 2, 0, 7); ctx.fill();
                          ctx.beginPath(); ctx.arc(bx+13, by-124-i*7, 2, 0, 7); ctx.fill(); }
  // sound hole
  ctx.fillStyle = '#1a0f08';
  ctx.beginPath(); ctx.arc(bx, by-2, 9, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(230,200,150,0.4)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(bx, by-2, 10, 0, 7); ctx.stroke();
  // bridge
  ctx.fillStyle = '#2a1810';
  ctx.fillRect(bx-10, by+18, 20, 6);
  // strings
  ctx.strokeStyle = 'rgba(230,225,210,0.7)'; ctx.lineWidth = 0.7;
  for (let i=-2;i<=2;i++){
    ctx.beginPath();
    ctx.moveTo(bx+i*2, by-140);
    ctx.lineTo(bx+i*2.4, by+20);
    ctx.stroke();
  }
  // body shine
  ctx.fillStyle = 'rgba(255,230,180,0.12)';
  ctx.beginPath(); ctx.ellipse(bx-8, by-6, 8, 22, 0.3, 0, 7); ctx.fill();
  ctx.restore();

  // ----- ARMS over guitar -----
  // right arm (strumming) over the body
  ctx.strokeStyle = '#4a4d58'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(18, -20); ctx.quadraticCurveTo(34, 2, 22, 22); ctx.stroke();
  // right hand
  ctx.fillStyle = skinT;
  ctx.beginPath(); ctx.arc(20, 24, 7, 0, 7); ctx.fill();
  // strumming fingers
  ctx.strokeStyle = skinT; ctx.lineWidth = 3;
  for (let i=0;i<3;i++){ ctx.beginPath(); ctx.moveTo(20,24); ctx.lineTo(15+i*4, 34); ctx.stroke(); }

  // left arm (fretting) up the neck
  ctx.strokeStyle = '#4a4d58'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-18, -20); ctx.quadraticCurveTo(-30, -40, -8, -85); ctx.stroke();
  // left hand on neck
  ctx.fillStyle = skinT;
  ctx.beginPath(); ctx.ellipse(-8, -88, 8, 10, 0.3, 0, 7); ctx.fill();
  ctx.strokeStyle = skinS; ctx.lineWidth = 2;
  for (let i=0;i<4;i++){ ctx.beginPath(); ctx.moveTo(-8+i*2, -82); ctx.lineTo(-10+i*3, -96); ctx.stroke(); }

  // shirt sleeve highlights
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(16,-18); ctx.quadraticCurveTo(30,0,22,18); ctx.stroke();

  ctx.restore();

  // ---- microphone + stand in front (foreground) ----
  ctx.save();
  ctx.translate(size*0.47, 0);
  // stand
  ctx.strokeStyle = '#555'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, size); ctx.lineTo(0, size*0.55); ctx.stroke();
  ctx.strokeStyle = '#666'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, size*0.55); ctx.lineTo(-22, size*0.44); ctx.stroke();
  // mic body
  ctx.save();
  ctx.translate(-24, size*0.43);
  ctx.rotate(-0.4);
  ctx.fillStyle = '#2a2a2e'; ctx.fillRect(-7, 0, 14, 30);
  // mic head (grille)
  const hg = ctx.createRadialGradient(-2,-8,1,0,-6,12);
  hg.addColorStop(0, '#9a9aa0'); hg.addColorStop(1, '#3a3a40');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.arc(0, -8, 11, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 0.5;
  for (let i=0;i<8;i++){ ctx.beginPath(); ctx.moveTo(-10+ i, -8); ctx.lineTo(10-i, -8); ctx.stroke(); }
  ctx.restore();
  ctx.restore();

  // ---- subtle vignette ----
  ctx.save();
  const vg = ctx.createRadialGradient(size/2, size*0.45, size*0.2, size/2, size*0.5, size*0.72);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = vg; ctx.fillRect(0,0,size,size);
  ctx.restore();

  // ---- grain for live-photo feel ----
  ctx.save();
  ctx.globalAlpha = 0.04;
  for (let i=0;i<4000;i++){
    const x = Math.random()*size, y = Math.random()*size;
    ctx.fillStyle = Math.random()>0.5 ? '#fff' : '#000';
    ctx.fillRect(x, y, 1, 1);
  }
  ctx.restore();
}