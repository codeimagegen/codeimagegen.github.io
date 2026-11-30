async function render(stage) {
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';
  stage.style.background = '#000';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ---------- helpers ----------
  function radial(x, y, r, inner, outer) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, inner);
    g.addColorStop(1, outer);
    return g;
  }

  // ---------- background: dark concert haze ----------
  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, '#101a2e');
  bg.addColorStop(0.55, '#1b2540');
  bg.addColorStop(1, '#05070f');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // haze glow behind performer
  ctx.fillStyle = radial(210, 240, 260, 'rgba(120,160,255,0.28)', 'rgba(0,0,0,0)');
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = radial(400, 200, 220, 'rgba(255,170,90,0.18)', 'rgba(0,0,0,0)');
  ctx.fillRect(0, 0, 512, 512);

  // ---------- stage truss & lights ----------
  ctx.strokeStyle = '#2a2f3a';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(0, 34); ctx.lineTo(512, 34); ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const lx = 40 + i * 72;
    ctx.fillStyle = '#3a3f4a';
    ctx.fillRect(lx - 8, 30, 16, 14);
    // light beam
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const beam = ctx.createLinearGradient(lx, 44, lx + (i - 3) * 30, 460);
    const hue = (i * 47 + 200) % 360;
    beam.addColorStop(0, `hsla(${hue},80%,70%,0.30)`);
    beam.addColorStop(1, 'hsla(0,0%,0%,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(lx - 6, 44);
    ctx.lineTo(lx + 40, 480);
    ctx.lineTo(lx - 40, 480);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // fixture glow
    ctx.fillStyle = radial(lx, 44, 18, `hsla(${hue},90%,80%,0.9)`, 'rgba(0,0,0,0)');
    ctx.fillRect(lx - 20, 24, 40, 40);
  }

  // ---------- back wall / amps ----------
  ctx.fillStyle = '#141821';
  ctx.fillRect(0, 300, 512, 90);
  for (let i = 0; i < 6; i++) {
    const ax = 290 + (i % 3) * 70, ay = 250 + Math.floor(i / 3) * 60;
    ctx.fillStyle = '#1e232e';
    ctx.fillRect(ax, ay, 60, 52);
    ctx.strokeStyle = '#313a48';
    ctx.strokeRect(ax + 3, ay + 3, 54, 46);
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.beginPath(); ctx.arc(ax + 30, ay + 26, 14, 0, Math.PI * 2); ctx.fill();
  }

  // ---------- DRUMMER (background, right) ----------
  ctx.save();
  ctx.translate(398, 0);
  ctx.scale(0.8, 0.8);
  drawDrummer(ctx);
  ctx.restore();

  // ---------- floor ----------
  const floor = ctx.createLinearGradient(0, 380, 0, 512);
  floor.addColorStop(0, '#232a3a');
  floor.addColorStop(1, '#0c0f16');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 380, 512, 132);
  // reflections
  ctx.fillStyle = radial(190, 470, 160, 'rgba(140,180,255,0.10)', 'rgba(0,0,0,0)');
  ctx.fillRect(0, 380, 512, 132);

  // ---------- spotlights on performer ----------
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = radial(195, 250, 200, 'rgba(200,220,255,0.20)', 'rgba(0,0,0,0)');
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();

  // ---------- CHRIS (foreground, left-center) ----------
  drawSinger(ctx);

  // ---------- crowd silhouettes ----------
  const crowdColors = ['#04060c', '#070a12', '#0a0e18'];
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * 512;
    const y = 470 + Math.random() * 40;
    const r = 14 + Math.random() * 16;
    ctx.fillStyle = crowdColors[i % 3];
    ctx.beginPath();
    ctx.arc(x, y - r * 0.6, r * 0.45, 0, Math.PI * 2); // head
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - r * 0.7, y + 12);
    ctx.quadraticCurveTo(x, y - r * 1.2, x + r * 0.7, y + 12);
    ctx.fill();
    // raised arms occasionally
    if (Math.random() > 0.5) {
      ctx.strokeStyle = crowdColors[i % 3];
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(x - r * 0.4, y - 6);
      ctx.lineTo(x - r * 0.9, y - r * 2);
      ctx.moveTo(x + r * 0.4, y - 6);
      ctx.lineTo(x + r * 0.9, y - r * 2.2);
      ctx.stroke();
    }
  }

  // vignette
  ctx.fillStyle = radial(256, 256, 340, 'rgba(0,0,0,0)', 'rgba(0,0,0,0.55)');
  ctx.fillRect(0, 0, 512, 512);

  // film grain
  const grain = ctx.getImageData(0, 0, 512, 512);
  for (let i = 0; i < grain.data.length; i += 4) {
    const n = (Math.random() - 0.5) * 14;
    grain.data[i] += n; grain.data[i + 1] += n; grain.data[i + 2] += n;
  }
  ctx.putImageData(grain, 0, 0);
}

function drawDrummer(ctx) {
  const dx = 398 * 1.25, dy = 250; // drummer base at approx x=398 after scale
  ctx.save();
  ctx.translate(dx - 60, dy - 40);

  // kit rug
  ctx.fillStyle = 'rgba(60,20,20,0.35)';
  ctx.beginPath(); ctx.ellipse(30, 150, 110, 22, 0, 0, Math.PI * 2); ctx.fill();

  // cymbals (stands)
  const cym = [[-70, 70], [95, 62], [105, 95]];
  cym.forEach(([cx, cy]) => {
    ctx.strokeStyle = '#555';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, 150); ctx.stroke();
    ctx.fillStyle = '#c9a94f';
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.15);
    ctx.beginPath(); ctx.ellipse(0, 0, 34, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath(); ctx.ellipse(-6, -1, 18, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // cymbal glint
    ctx.fillStyle = 'rgba(255,240,180,0.35)';
    ctx.beginPath(); ctx.arc(cx, cy - 3, 10, 0, Math.PI * 2); ctx.fill();
  });

  // kick drum (front)
  ctx.fillStyle = '#8e2430';
  ctx.beginPath(); ctx.ellipse(10, 118, 52, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f2e9dc';
  ctx.beginPath(); ctx.ellipse(10, 118, 44, 27, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8e2430';
  ctx.beginPath(); ctx.ellipse(10, 118, 16, 10, 0, 0, Math.PI * 2); ctx.fill();

  // toms
  [-42, 52].forEach(tx => {
    ctx.fillStyle = '#7a1f2a';
    ctx.beginPath(); ctx.ellipse(tx, 60, 26, 18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8ddcf';
    ctx.beginPath(); ctx.ellipse(tx, 57, 22, 13, 0, 0, Math.PI * 2); ctx.fill();
  });

  // snare
  ctx.fillStyle = '#9aa4b2';
  ctx.fillRect(-48, 92, 40, 20);
  ctx.fillStyle = '#e8ddcf';
  ctx.beginPath(); ctx.ellipse(-28, 92, 20, 7, 0, 0, Math.PI * 2); ctx.fill();

  // drummer body
  ctx.fillStyle = '#26304a';
  ctx.beginPath();
  ctx.moveTo(-20, 40);
  ctx.quadraticCurveTo(0, -30, 40, -10);
  ctx.quadraticCurveTo(60, 20, 45, 70);
  ctx.quadraticCurveTo(10, 80, -20, 40);
  ctx.fill();

  // head (behind kit, singing / focused)
  ctx.fillStyle = '#c99b78';
  ctx.beginPath(); ctx.arc(22, -28, 17, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3d2b1f';
  ctx.beginPath(); ctx.arc(22, -32, 17, Math.PI, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(8, -34, 8, 0, Math.PI * 2); ctx.arc(36, -34, 8, 0, Math.PI * 2); ctx.fill();

  // arms mid-strike
  ctx.strokeStyle = '#c99b78';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(-38, -22); ctx.stroke(); // left arm raised
  ctx.beginPath(); ctx.moveTo(42, 15); ctx.lineTo(92, 42); ctx.stroke();  // right arm at cymbal
  // sticks
  ctx.strokeStyle = '#d9b98a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-38, -22); ctx.lineTo(-58, -44); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(92, 42); ctx.lineTo(104, 58); ctx.stroke();
  // motion blur on stick
  ctx.strokeStyle = 'rgba(217,185,138,0.3)';
  ctx.beginPath(); ctx.moveTo(-30, -12); ctx.lineTo(-44, -28); ctx.stroke();

  ctx.restore();
}

function drawSinger(ctx) {
  const cx = 185, floorY = 470;
  ctx.save();

  // mic stand shadow
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(cx + 30, floorY + 6, 60, 12, 0, 0, Math.PI * 2); ctx.fill();

  // legs (skinny jeans, slight stance)
  ctx.strokeStyle = '#1b1e26';
  ctx.lineWidth = 17;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 6, 328); ctx.lineTo(cx - 22, 400); ctx.lineTo(cx - 26, floorY - 8);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx + 8, 328); ctx.lineTo(cx + 26, 398); ctx.lineTo(cx + 34, floorY - 8);
  ctx.stroke();
  // boots
  ctx.strokeStyle = '#0d0d10';
  ctx.lineWidth = 14;
  ctx.beginPath(); ctx.moveTo(cx - 26, floorY - 8); ctx.lineTo(cx - 28, floorY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + 34, floorY - 8); ctx.lineTo(cx + 36, floorY); ctx.stroke();

  // torso leaning slightly back, passionate
  ctx.fillStyle = '#2c3550';
  ctx.beginPath();
  ctx.moveTo(cx - 26, 330);
  ctx.quadraticCurveTo(cx - 34, 250, cx - 18, 208);
  ctx.quadraticCurveTo(cx + 4, 196, cx + 24, 212);
  ctx.quadraticCurveTo(cx + 38, 255, cx + 30, 332);
  ctx.quadraticCurveTo(cx + 2, 344, cx - 26, 330);
  ctx.fill();
  // shirt highlight
  ctx.fillStyle = 'rgba(160,190,255,0.18)';
  ctx.beginPath();
  ctx.moveTo(cx - 14, 215);
  ctx.quadraticCurveTo(cx + 2, 200, cx + 20, 218);
  ctx.lineTo(cx + 12, 300);
  ctx.lineTo(cx - 8, 300);
  ctx.fill();

  // head — Chris Martin look: pale, short light-brown hair, singing open mouth
  const hx = cx + 14, hy = 172;
  ctx.fillStyle = '#e3b89a';
  ctx.beginPath(); ctx.ellipse(hx, hy, 22, 26, -0.06, 0, Math.PI * 2); ctx.fill();
  // hair (short, messy)
  ctx.fillStyle = '#6b4c33';
  ctx.beginPath();
  ctx.moveTo(hx - 24, hy - 4);
  ctx.quadraticCurveTo(hx - 28, hy - 32, hx + 2, hy - 30);
  ctx.quadraticCurveTo(hx + 26, hy - 28, hx + 23, hy - 2);
  ctx.quadraticCurveTo(hx + 16, hy - 16, hx - 4, hy - 14);
  ctx.quadraticCurveTo(hx - 18, hy - 14, hx - 24, hy - 4);
  ctx.fill();
  ctx.beginPath(); ctx.arc(hx - 14, hy - 12, 7, 0, Math.PI * 2); ctx.fill(); // fringe tuft

  // eyes closed (passionate singing)
  ctx.strokeStyle = '#3a2a1e';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(hx - 12, hy - 2); ctx.quadraticCurveTo(hx - 7, hy + 1, hx - 2, hy - 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(hx + 6, hy - 2); ctx.quadraticCurveTo(hx + 11, hy + 1, hx + 16, hy - 2); ctx.stroke();
  // brows
  ctx.lineWidth = 2.8;
  ctx.beginPath(); ctx.moveTo(hx - 14, hy - 9); ctx.lineTo(hx - 3, hy - 11); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(hx + 5, hy - 11); ctx.lineTo(hx + 17, hy - 9); ctx.stroke();
  // nose
  ctx.strokeStyle = 'rgba(120,80,60,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(hx + 3, hy - 2); ctx.quadraticCurveTo(hx + 5, hy + 6, hx + 1, hy + 8); ctx.stroke();
  // open singing mouth
  ctx.fillStyle = '#5a2028';
  ctx.beginPath(); ctx.ellipse(hx + 4, hy + 15, 7, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.ellipse(hx + 4, hy + 10, 5, 2.5, 0, 0, Math.PI * 2); ctx.fill();

  // ----- ACOUSTIC GUITAR -----
  const gx = cx + 46, gy = 300;
  ctx.save();
  ctx.translate(gx, gy);
  ctx.rotate(-0.5);

  // body (figure-8)
  ctx.fillStyle = '#a9622b';
  ctx.beginPath();
  ctx.moveTo(0, -30);
  ctx.bezierCurveTo(34, -34, 38, 4, 16, 16);
  ctx.bezierCurveTo(8, 22, 8, 26, 14, 34);
  ctx.bezierCurveTo(28, 52, 8, 66, -6, 64);
  ctx.bezierCurveTo(-30, 62, -36, 40, -22, 22);
  ctx.bezierCurveTo(-14, 14, -14, -26, 0, -30);
  ctx.fill();
  // wood shading
  const wg = ctx.createLinearGradient(-30, 0, 30, 60);
  wg.addColorStop(0, 'rgba(255,200,130,0.35)');
  wg.addColorStop(0.5, 'rgba(0,0,0,0)');
  wg.addColorStop(1, 'rgba(60,20,0,0.4)');
  ctx.fillStyle = wg;
  ctx.fill();
  // soundhole + rosette
  ctx.fillStyle = '#241005';
  ctx.beginPath(); ctx.arc(0, 14, 9, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#e8c98a';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 14, 12, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(0, 14, 14.5, 0, Math.PI * 2); ctx.stroke();
  // bridge
  ctx.fillStyle = '#2e1608';
  ctx.fillRect(-14, 34, 28, 5);
  // strings
  ctx.strokeStyle = 'rgba(255,255,240,0.85)';
  ctx.lineWidth = 0.8;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(-8 + i * 4, -100);
    ctx.lineTo(-6 + i * 3.2, 34);
    ctx.stroke();
  }
  // neck
  ctx.fillStyle = '#5a3418';
  ctx.fillRect(-8, -170, 14, 145);
  ctx.fillStyle = '#1a0e06';
  ctx.fillRect(-8, -170, 4, 145);
  // frets
  ctx.strokeStyle = '#c9c9c9';
  ctx.lineWidth = 1;
  for (let f = 0; f < 12; f++) {
    const fy = -165 + f * 11.5;
    ctx.beginPath(); ctx.moveTo(-8, fy); ctx.lineTo(6, fy); ctx.stroke();
  }
  // headstock
  ctx.fillStyle = '#3a2110';
  ctx.beginPath();
  ctx.moveTo(-9, -170); ctx.lineTo(-11, -196); ctx.lineTo(7, -196); ctx.lineTo(5, -170);
  ctx.closePath(); ctx.fill();
  // tuners
  ctx.fillStyle = '#d8d8d8';
  [-186, -178].forEach(ty => { ctx.beginPath(); ctx.arc(-10, ty, 2, 0, Math.PI * 2); ctx.fill(); });
  ctx.restore();

  // strumming arm (right) across body
  ctx.strokeStyle = '#2c3550';
  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + 26, 220);
  ctx.quadraticCurveTo(cx + 62, 262, cx + 40, 306);
  ctx.stroke();
  ctx.strokeStyle = '#e3b89a';
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(cx + 34, 296);
  ctx.lineTo(cx + 26, 312);
  ctx.stroke();

  // fretting arm (left) up the neck
  ctx.strokeStyle = '#2c3550';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(cx - 20, 222);
  ctx.quadraticCurveTo(cx + 6, 208, cx + 30, 196);
  ctx.stroke();
  ctx.strokeStyle = '#e3b89a';
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(cx + 28, 198); ctx.lineTo(cx + 42, 192); ctx.stroke();

  // ----- mic stand (angled, near mouth) -----
  ctx.strokeStyle = '#565b63';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(hx + 6, floorY);
  ctx.lineTo(hx + 2, 250);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(hx + 2, 250); ctx.lineTo(hx + 8, 214); ctx.stroke();
  // mic
  ctx.fillStyle = '#23262b';
  ctx.beginPath();
  ctx.ellipse(hx + 10, 208, 6, 11, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#787f8a';
  ctx.beginPath();
  ctx.ellipse(hx + 10, 202, 5, 4, 0.4, 0, Math.PI * 2);
  ctx.fill();

  // mic cable
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(hx + 6, floorY);
  ctx.bezierCurveTo(hx - 40, floorY - 10, hx - 80, floorY + 10, hx - 130, floorY - 2);
  ctx.stroke();

  ctx.restore();

  // sweat sheen / rim light on performer
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = radial(200, 250, 150, 'rgba(190,215,255,0.12)', 'rgba(0,0,0,0)');
  ctx.fillRect(50, 120, 320, 360);
  ctx.restore();
}

// helper used by drummer drawing for scoped gradients
function radial(x, y, r, inner, outer) {
  const ctx = render._ctx;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  return g;
}