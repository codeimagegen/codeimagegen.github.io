async function render(stage) {
  stage.innerHTML = '';
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // floor base
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#b8844a');
  g.addColorStop(0.6, '#a06a35');
  g.addColorStop(1, '#7c4f24');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // floorboards
  ctx.save();
  let y = 0;
  while (y < H) {
    const h = 50 + Math.random() * 20;
    const light = 0.75 + Math.random() * 0.35;
    const base = [150 * light, 95 * light, 45 * light];
    ctx.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`;
    ctx.fillRect(0, y, W, h);
    // board gaps
    ctx.strokeStyle = 'rgba(60,35,15,0.5)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, y); ctx.lineTo(W, y);
    ctx.stroke();
    // plank vertical seams (staggered)
    let x = Math.random() * 80;
    while (x < W) {
      ctx.beginPath();
      ctx.moveTo(x, y); ctx.lineTo(x, y + h);
      ctx.stroke();
      x += 90 + Math.random() * 40;
    }
    // wood grain
    for (let i = 0; i < 6; i++) {
      ctx.strokeStyle = `rgba(70,40,15,${0.08 + Math.random()*0.1})`;
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      const gy = y + Math.random() * h;
      ctx.moveTo(0, gy);
      for (let gx = 0; gx < W; gx += 20) {
        ctx.lineTo(gx, gy + Math.sin(gx * 0.05 + i) * 2);
      }
      ctx.stroke();
    }
    y += h;
  }
  ctx.restore();

  // soft overhead light pool
  const pool = ctx.createRadialGradient(W/2, H/2, 30, W/2, H/2, 280);
  pool.addColorStop(0, 'rgba(255,240,210,0.18)');
  pool.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = pool;
  ctx.fillRect(0, 0, W, H);

  // vignette
  const vin = ctx.createRadialGradient(W/2, H/2, 180, W/2, H/2, 380);
  vin.addColorStop(0, 'rgba(0,0,0,0)');
  vin.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = vin;
  ctx.fillRect(0, 0, W, H);

  // soft floor shadow under person
  ctx.save();
  ctx.translate(W/2, 330);
  ctx.scale(1, 0.5);
  const sh = ctx.createRadialGradient(0, 0, 20, 0, 0, 160);
  sh.addColorStop(0, 'rgba(30,18,8,0.4)');
  sh.addColorStop(1, 'rgba(30,18,8,0)');
  ctx.fillStyle = sh;
  ctx.beginPath(); ctx.arc(0, 0, 160, 0, Math.PI*2); ctx.fill();
  ctx.restore();

  // ---- helper ----
  function limb(x1,y1,x2,y2,w,color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
  }
  function limbCurve(pts, w, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i=1;i<pts.length;i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
  }
  function blob(x,y,r,color) {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
  }

  const skin = '#e3a981';
  const skinShade = '#c98a60';
  const shorts = '#2e3d52';
  const shirt = '#7b4d36';
  const hair = '#3a2a1f';

  // ---- legs (extended, slightly bent) ----
  // Left leg: folded at a more acute angle (thigh goes further forward, knee bends sharply)
  // Right leg: straighter
  const hipX = 250, hipY = 250;

  // right leg (straighter)
  limb(hipX+18, hipY+10, hipX+95, hipY+55, 26, shorts);   // right thigh (shorts)
  limb(hipX+95, hipY+55, hipX+175, hipY+70, 20, skin);     // right shin
  blob(hipX+175, hipY+72, 10, skinShade); // foot
  limb(hipX+175, hipY+72, hipX+198, hipY+76, 12, skinShade); // foot extension

  // left leg (more acute angle - knee bends down/forward sharply)
  limb(hipX-12, hipY+12, hipX+55, hipY+40, 26, shorts);    // left thigh
  limb(hipX+55, hipY+40, hipX+30, hipY+95, 20, skin);      // left shin angled inward/sharper
  blob(hipX+28, hipY+98, 10, skinShade);
  limb(hipX+28, hipY+98, hipX+12, hipY+105, 12, skinShade);

  // ---- torso (leaning back, propped on arms) ----
  const shX = 232, shY = 165; // shoulders area
  const hipC = [hipX, hipY-5];
  // torso as a rounded shape
  ctx.fillStyle = shirt;
  ctx.beginPath();
  ctx.moveTo(shX-26, shY);
  ctx.lineTo(shX+30, shY);
  ctx.lineTo(hipC[0]+24, hipC[1]);
  ctx.lineTo(hipC[0]-16, hipC[1]+6);
  ctx.closePath();
  ctx.fill();

  // shirt shading
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.beginPath();
  ctx.moveTo(shX-26, shY+5);
  ctx.lineTo(shX-8, shY+5);
  ctx.lineTo(hipC[0]-10, hipC[1]);
  ctx.lineTo(hipC[0]-16, hipC[1]+6);
  ctx.closePath();
  ctx.fill();

  // shorts waistband
  ctx.fillStyle = shorts;
  ctx.beginPath();
  ctx.ellipse(hipX, hipY+5, 28, 14, 0, 0, Math.PI*2);
  ctx.fill();

  // ---- arms extended behind, propping on floor ----
  // left arm (viewer left) - extended back, palm outward
  limbCurve([[shX-20, shY+5], [shX-70, shY+45], [shX-115, shY+95]], 18, skin);
  // hand flat on floor
  blob(shX-118, shY+98, 12, skin);
  // outstretched fingers
  for (let f=0; f<4; f++) {
    limb(shX-122, shY+98+f*3, shX-140, shY+96+f*5, 5, skin);
  }
  // right arm
  limbCurve([[shX+28, shY+5], [shX+60, shY+50], [shX+80, shY+95]], 18, skin);
  blob(shX+82, shY+98, 12, skin);
  for (let f=0; f<4; f++) {
    limb(shX+86, shY+98+f*3, shX+104, shY+96+f*5, 5, skin);
  }

  // small contact shadows under hands
  ctx.fillStyle = 'rgba(30,18,8,0.25)';
  ctx.beginPath(); ctx.ellipse(shX-118, shY+104, 18, 7, 0, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(shX+82, shY+104, 18, 7, 0, 0, Math.PI*2); ctx.fill();

  // ---- neck & head (gaze up toward ceiling) ----
  // neck
  limb(shX+2, shY-2, shX+2, shY-22, 14, skin);
  const hx = shX+2, hy = shY-42;
  // head tilted up
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(hx, hy, 20, 24, -0.25, 0, Math.PI*2);
  ctx.fill();

  // hair (back of head, since facing up/away from viewer slightly)
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.ellipse(hx, hy-4, 21, 24, -0.25, Math.PI*0.85, Math.PI*2.05);
  ctx.fill();

  // face features (looking upward)
  // eyes (slightly raised)
  ctx.fillStyle = '#3a2a1f';
  ctx.beginPath(); ctx.ellipse(hx-7, hy-2, 2, 3, 0, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(hx+5, hy-3, 2, 3, 0, 0, Math.PI*2); ctx.fill();
  // brows (concentration)
  ctx.strokeStyle = '#3a2a1f';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(hx-10, hy-9); ctx.lineTo(hx-3, hy-10); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(hx+2, hy-11); ctx.lineTo(hx+9, hy-10); ctx.stroke();
  // nose
  ctx.strokeStyle = skinShade;
  ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(hx-1, hy-1); ctx.lineTo(hx+1, hy+5); ctx.stroke();
  // mouth (focused)
  ctx.strokeStyle = '#a05a3a';
  ctx.beginPath(); ctx.moveTo(hx-3, hy+11); ctx.lineTo(hx+4, hy+11); ctx.stroke();

  // gentle highlight on face from overhead light
  ctx.fillStyle = 'rgba(255,240,210,0.18)';
  ctx.beginPath(); ctx.ellipse(hx, hy-12, 14, 8, 0, 0, Math.PI*2); ctx.fill();
}