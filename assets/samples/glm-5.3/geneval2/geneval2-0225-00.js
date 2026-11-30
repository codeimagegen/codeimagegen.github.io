async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ---- background: warm kitchen-ish gradient ----
  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, '#f7e7c9');
  bg.addColorStop(1, '#e8c9a0');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // floor line
  ctx.fillStyle = '#d9a86c';
  ctx.fillRect(0, 400, 512, 112);
  ctx.strokeStyle = 'rgba(120,80,40,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 408 + i * 14);
    ctx.lineTo(512, 412 + i * 14);
    ctx.stroke();
  }

  // wall shadow blobs
  ctx.fillStyle = 'rgba(180,140,90,0.25)';
  ctx.beginPath(); ctx.arc(120, 160, 90, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(390, 130, 70, 0, 7); ctx.fill();

  // ---- helpers ----
  function ellipse(x, y, rx, ry, rot, fill) {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(rot || 0);
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill; ctx.fill();
    ctx.restore();
  }
  function circle(x, y, r, fill) { ellipse(x, y, r, r, 0, fill); }

  function dog(x, y, s, flip, bodyColor, earColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip * s, s);

    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath(); ctx.ellipse(0, 8, 70, 14, 0, 0, Math.PI * 2); ctx.fill();

    // tail
    ctx.strokeStyle = bodyColor; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-48, -30); ctx.quadraticCurveTo(-75, -50, -68, -78); ctx.stroke();

    // body
    ellipse(0, -32, 52, 38, 0, bodyColor);
    // legs
    [-30, -12, 14, 32].forEach(lx => {
      ctx.fillStyle = bodyColor;
      ctx.beginPath(); ctx.roundRect(lx - 6, -16, 13, 26, 6); ctx.fill();
    });
    // chest patch
    ellipse(10, -28, 22, 24, 0, 'rgba(255,255,255,0.5)');

    // head
    ellipse(28, -78, 34, 31, 0, bodyColor);
    // muzzle
    ellipse(52, -70, 20, 15, 0, 'rgba(255,255,255,0.7)');
    // nose
    circle(66, -73, 6, '#2b1d15');
    // mouth
    ctx.strokeStyle = '#2b1d15'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(58, -64, 8, 0.2, Math.PI - 0.2); ctx.stroke();
    // eye
    circle(36, -88, 5, '#2b1d15');
    circle(37.5, -89.5, 1.7, '#fff');
    // ear (floppy)
    ctx.fillStyle = earColor;
    ctx.beginPath();
    ctx.moveTo(16, -100);
    ctx.quadraticCurveTo(2, -96, 6, -58);
    ctx.quadraticCurveTo(22, -64, 28, -96);
    ctx.closePath(); ctx.fill();
    // eyebrow
    ctx.strokeStyle = earColor; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(28, -98); ctx.lineTo(44, -100); ctx.stroke();
    ctx.restore();
  }

  function pig(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath(); ctx.ellipse(0, 6, 66, 12, 0, 0, Math.PI * 2); ctx.fill();

    // body
    ellipse(0, -30, 54, 36, 0, '#f2a3b3');
    // legs
    [-34, -16, 14, 32].forEach(lx => {
      ctx.fillStyle = '#eda1b1';
      ctx.beginPath(); ctx.roundRect(lx - 6, -12, 12, 20, 5); ctx.fill();
      ctx.fillStyle = '#d9828f';
      ctx.beginPath(); ctx.roundRect(lx - 6, -2, 12, 10, 5); ctx.fill();
    });
    // curly tail
    ctx.strokeStyle = '#e8899b'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(-56, -34, 8, 0, Math.PI * 1.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(-64, -40, 5, 0, Math.PI * 1.6); ctx.stroke();

    // head
    ellipse(30, -72, 34, 30, 0, '#f2a3b3');
    // snout
    ellipse(56, -66, 17, 13, 0, '#e0798e');
    circle(50, -66, 3.5, '#b3546a');
    circle(62, -66, 3.5, '#b3546a');
    // eyes
    circle(26, -82, 5, '#3a1f28');
    circle(27.5, -83.5, 1.7, '#fff');
    circle(42, -84, 5, '#3a1f28');
    circle(43.5, -85.5, 1.7, '#fff');
    // ears
    [-1, 1].forEach(side => {
      ctx.save();
      ctx.translate(30 + side * 26, -94);
      ctx.rotate(side * 0.5);
      ctx.fillStyle = '#e0798e';
      ctx.beginPath();
      ctx.moveTo(-10, 6);
      ctx.quadraticCurveTo(0, -16, 12, 4);
      ctx.quadraticCurveTo(2, 10, -10, 6);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    });
    ctx.restore();
  }

  // ---- the giant cookie on a plate ----
  const cx = 256, cy = 392;
  // plate
  ellipse(cx, cy + 4, 150, 40, 0, '#ffffff');
  ellipse(cx, cy + 2, 150, 40, 0, 'rgba(0,0,0,0.05)');
  ellipse(cx, cy, 132, 34, 0, '#f4f4f4');
  // cookie
  ctx.save();
  ctx.translate(cx, cy - 6);
  ctx.beginPath();
  const R = 108;
  for (let a = 0; a < Math.PI * 2 + 0.01; a += 0.05) {
    const r = R + Math.sin(a * 7) * 6 + Math.cos(a * 13) * 3;
    const px = Math.cos(a) * r * 1.18, py = Math.sin(a) * r * 0.38;
    a === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = '#b57a3c'; ctx.fill();
  ctx.strokeStyle = '#8a5a28'; ctx.lineWidth = 3; ctx.stroke();
  ctx.clip();
  // texture speckles
  for (let i = 0; i < 220; i++) {
    ctx.fillStyle = `rgba(${150 + Math.random() * 60},${100 + Math.random() * 50},${50 + Math.random() * 40},0.25)`;
    ctx.beginPath();
    ctx.arc(-130 + Math.random() * 260, -42 + Math.random() * 84, Math.random() * 2.5, 0, 7);
    ctx.fill();
  }
  // chocolate chips
  [[-80, -8], [-38, -24], [0, 4], [40, -18], [82, -4], [-58, 14], [22, 22], [64, 16], [-14, -12]]
    .forEach(([hx, hy]) => {
      ellipse(hx, hy, 11, 8, Math.random() * 3, '#4a2c17');
      ellipse(hx - 3, hy - 2.5, 4, 2.5, 0, 'rgba(255,255,255,0.25)');
    });
  ctx.restore();

  // ---- the characters, positioned behind the cookie ----
  dog(140, 368, 0.95, 1, '#c8955f', '#8a5a2e');   // dog 1 (brown)
  dog(378, 372, 0.9, -1, '#e8e2d8', '#9c8f80');  // dog 2 (white/gray)
  pig(268, 362, 1.05);                            // pig in the middle
}