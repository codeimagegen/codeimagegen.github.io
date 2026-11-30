async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const W = 512, H = 512;

  // Sky gradient
  let sky = ctx.createLinearGradient(0, 0, 0, 340);
  sky.addColorStop(0, '#8ecbf0');
  sky.addColorStop(1, '#d9f0fb');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 340);

  // Sun glow
  const sun = ctx.createRadialGradient(430, 70, 5, 430, 70, 90);
  sun.addColorStop(0, 'rgba(255,250,210,0.95)');
  sun.addColorStop(1, 'rgba(255,250,210,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(320, 0, 192, 192);
  ctx.fillStyle = '#fff3b0';
  ctx.beginPath();
  ctx.arc(430, 70, 26, 0, Math.PI * 2);
  ctx.fill();

  // Clouds
  function cloud(x, y, s) {
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.beginPath();
    ctx.arc(x, y, 18 * s, 0, Math.PI * 2);
    ctx.arc(x + 22 * s, y - 8 * s, 15 * s, 0, Math.PI * 2);
    ctx.arc(x + 44 * s, y, 17 * s, 0, Math.PI * 2);
    ctx.arc(x + 22 * s, y + 9 * s, 16 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  cloud(80, 60, 1.1);
  cloud(250, 100, 0.8);
  cloud(160, 150, 0.6);

  // Ground / lawn
  let lawn = ctx.createLinearGradient(0, 320, 0, 512);
  lawn.addColorStop(0, '#7cb342');
  lawn.addColorStop(1, '#4c8c2b');
  ctx.fillStyle = lawn;
  ctx.fillRect(0, 320, W, 192);

  // Path
  ctx.fillStyle = '#c9b79c';
  ctx.beginPath();
  ctx.moveTo(226, 340);
  ctx.lineTo(286, 340);
  ctx.lineTo(330, 512);
  ctx.lineTo(180, 512);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(160,140,110,0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const t = i / 6;
    const y = 355 + t * 155;
    const half = 33 + t * 78;
    ctx.beginPath();
    ctx.moveTo(256 - half, y);
    ctx.lineTo(256 + half, y);
    ctx.stroke();
  }

  // ===== House =====
  const hx = 90, hy = 180, hw = 330, hh = 150; // body top-left, size

  // House body (cozy yellow)
  let wall = ctx.createLinearGradient(hx, hy, hx, hy + hh);
  wall.addColorStop(0, '#ffd94d');
  wall.addColorStop(1, '#f2b705');
  ctx.fillStyle = wall;
  ctx.fillRect(hx, hy, hw, hh);

  // Siding lines
  ctx.strokeStyle = 'rgba(200,150,0,0.35)';
  ctx.lineWidth = 1.5;
  for (let y = hy + 18; y < hy + hh; y += 18) {
    ctx.beginPath();
    ctx.moveTo(hx, y);
    ctx.lineTo(hx + hw, y);
    ctx.stroke();
  }

  // Roof
  ctx.fillStyle = '#a8432a';
  ctx.beginPath();
  ctx.moveTo(hx - 30, hy);
  ctx.lineTo(hx + hw / 2, hy - 95);
  ctx.lineTo(hx + hw + 30, hy);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8f3620';
  ctx.beginPath();
  ctx.moveTo(hx - 30, hy);
  ctx.lineTo(hx + hw / 2, hy - 95);
  ctx.lineTo(hx + hw / 2 + 10, hy - 88);
  ctx.lineTo(hx - 18, hy - 6);
  ctx.lineTo(hx - 30, hy);
  ctx.closePath();
  ctx.fill();
  // Roof trim
  ctx.fillStyle = '#7a2d1a';
  ctx.fillRect(hx - 34, hy - 6, hw + 68, 8);

  // Chimney
  ctx.fillStyle = '#b0563a';
  ctx.fillRect(hx + hw - 70, hy - 78, 26, 55);
  ctx.fillStyle = '#8f4530';
  ctx.fillRect(hx + hw - 74, hy - 84, 34, 10);

  // Door
  ctx.fillStyle = '#6d4c2f';
  ctx.fillRect(226, 250, 60, 80);
  ctx.fillStyle = '#5a3e26';
  ctx.fillRect(232, 256, 48, 74);
  ctx.fillStyle = '#e8c66b';
  ctx.beginPath();
  ctx.arc(272, 292, 3.5, 0, Math.PI * 2);
  ctx.fill();
  // Windows on door
  ctx.fillStyle = 'rgba(230,240,255,0.85)';
  ctx.fillRect(238, 262, 14, 20);
  ctx.fillRect(258, 262, 14, 20);

  // Porch step
  ctx.fillStyle = '#b9a888';
  ctx.fillRect(218, 330, 76, 12);
  ctx.fillStyle = '#a8967a';
  ctx.fillRect(212, 340, 88, 8);

  // Windows with shutters
  function windowPane(x, y, w, h) {
    ctx.fillStyle = '#5a3e26';
    ctx.fillRect(x - 8, y - 8, w + 16, h + 16);
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, '#cfe9ff');
    g.addColorStop(1, '#e9f6ff');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#7d5b3c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h);
    ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2);
    ctx.stroke();
    // shutters
    ctx.fillStyle = '#4e7a3a';
    ctx.fillRect(x - 22, y - 8, 14, h + 16);
    ctx.fillRect(x + w + 8, y - 8, 14, h + 16);
    // flower box
    ctx.fillStyle = '#8a5a30';
    ctx.fillRect(x - 10, y + h + 8, w + 20, 12);
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = ['#e74c8f', '#ff8b3d', '#e74c8f', '#f7d94c'][i];
      ctx.beginPath();
      ctx.arc(x - 2 + i * (w + 4) / 3, y + h + 6, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#3e7a2c';
      ctx.fillRect(x - 4 + i * (w + 4) / 3, y + h + 8, 4, 8);
    }
    // curtain hint
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.fillRect(x, y, 8, h);
  }
  windowPane(130, 220, 56, 46);
  windowPane(330, 220, 56, 46);

  // Attic window
  ctx.fillStyle = '#e8f4ff';
  ctx.beginPath();
  ctx.arc(255, 175, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7d5b3c';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(238, 175); ctx.lineTo(272, 175);
  ctx.moveTo(255, 158); ctx.lineTo(255, 192);
  ctx.stroke();

  // Bushes
  function bush(x, y, s) {
    ctx.fillStyle = '#3f7d2c';
    ctx.beginPath();
    ctx.arc(x, y, 16 * s, 0, Math.PI * 2);
    ctx.arc(x + 16 * s, y + 4 * s, 13 * s, 0, Math.PI * 2);
    ctx.arc(x - 15 * s, y + 5 * s, 12 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#54963a';
    ctx.beginPath();
    ctx.arc(x - 4 * s, y - 6 * s, 9 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  bush(100, 340, 1.1);
  bush(415, 340, 1.1);
  bush(170, 345, 0.8);

  // Trees behind house edges
  function tree(x, y) {
    ctx.fillStyle = '#7a5636';
    ctx.fillRect(x - 7, y - 40, 14, 60);
    ctx.fillStyle = '#3e8432';
    ctx.beginPath();
    ctx.arc(x, y - 60, 32, 0, Math.PI * 2);
    ctx.arc(x - 24, y - 42, 22, 0, Math.PI * 2);
    ctx.arc(x + 24, y - 42, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#529b3f';
    ctx.beginPath();
    ctx.arc(x - 8, y - 68, 20, 0, Math.PI * 2);
    ctx.fill();
  }
  tree(52, 350);
  tree(465, 345);

  // Flowers in lawn
  const flowerSpots = [[30, 460], [60, 420], [470, 460], [440, 415], [20, 395], [495, 500], [10, 500]];
  for (const [fx, fy] of flowerSpots) {
    ctx.fillStyle = ['#ff6f91', '#ffd93d', '#ff8c42'][Math.floor(Math.random() * 3)];
    ctx.beginPath();
    ctx.arc(fx, fy, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fffbe6';
    ctx.beginPath();
    ctx.arc(fx, fy, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // ===== Woman =====
  const px = 256, baseY = 470;
  ctx.save();

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath();
  ctx.ellipse(px, baseY + 4, 52, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs (dark pants)
  ctx.fillStyle = '#37455c';
  ctx.fillRect(px - 16, baseY - 78, 13, 78);
  ctx.fillRect(px + 3, baseY - 78, 13, 78);
  // Shoes
  ctx.fillStyle = '#4a3020';
  ctx.fillRect(px - 21, baseY - 8, 20, 8);
  ctx.fillRect(px + 2, baseY - 8, 20, 8);

  // Torso / dress
  ctx.fillStyle = '#d94f6c';
  ctx.beginPath();
  ctx.moveTo(px - 20, baseY - 80);
  ctx.lineTo(px + 20, baseY - 80);
  ctx.lineTo(px + 26, baseY - 128);
  ctx.lineTo(px - 26, baseY - 128);
  ctx.closePath();
  ctx.fill();
  // Dress shading
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.beginPath();
  ctx.moveTo(px + 6, baseY - 80);
  ctx.lineTo(px + 20, baseY - 80);
  ctx.lineTo(px + 26, baseY - 128);
  ctx.lineTo(px + 6, baseY - 128);
  ctx.closePath();
  ctx.fill();

  // Neck
  ctx.fillStyle = '#e8b48c';
  ctx.fillRect(px - 5, baseY - 136, 10, 12);

  // Head
  ctx.fillStyle = '#f0c19a';
  ctx.beginPath();
  ctx.ellipse(px, baseY - 152, 17, 19, 0, 0, Math.PI * 2);
  ctx.fill();
  // Ears
  ctx.beginPath();
  ctx.arc(px - 16, baseY - 152, 4, 0, Math.PI * 2);
  ctx.arc(px + 16, baseY - 152, 4, 0, Math.PI * 2);
  ctx.fill();
  // Hair (back)
  ctx.fillStyle = '#5a3a1e';
  ctx.beginPath();
  ctx.ellipse(px, baseY - 158, 19, 17, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(px - 19, baseY - 160, 38, 10);
  // Hair front (side-swept)
  ctx.beginPath();
  ctx.moveTo(px - 19, baseY - 158);
  ctx.quadraticCurveTo(px - 8, baseY - 172, px + 10, baseY - 168);
  ctx.quadraticCurveTo(px + 20, baseY - 166, px + 19, baseY - 158);
  ctx.quadraticCurveTo(px + 4, baseY - 150, px - 19, baseY - 152);
  ctx.fill();

  // Face — big smile (cheerful!)
  ctx.fillStyle = '#333';
  ctx.beginPath(); // eyes (happy arcs)
  ctx.arc(px - 7, baseY - 154, 3, 0, Math.PI * 2);
  ctx.arc(px + 7, baseY - 154, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(px - 11, baseY - 160);
  ctx.lineTo(px - 4, baseY - 162);
  ctx.moveTo(px + 11, baseY - 160);
  ctx.lineTo(px + 4, baseY - 162);
  ctx.stroke();
  // Smile with teeth
  ctx.fillStyle = '#8c3b2e';
  ctx.beginPath();
  ctx.arc(px, baseY - 148, 8, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(px, baseY - 148, 7, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.closePath();
  ctx.fill();
  // Blush
  ctx.fillStyle = 'rgba(255,120,120,0.35)';
  ctx.beginPath();
  ctx.arc(px - 12, baseY - 146, 3.5, 0, Math.PI * 2);
  ctx.arc(px + 12, baseY - 146, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Arms — holding signs up
  ctx.strokeStyle = '#f0c19a';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(px - 22, baseY - 122);
  ctx.lineTo(px - 58, baseY - 150);
  ctx.moveTo(px + 22, baseY - 122);
  ctx.lineTo(px + 58, baseY - 150);
  ctx.stroke();

  // ===== Signs =====
  function sign(cx, cy, text, tilt) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);
    // stick
    ctx.fillStyle = '#b08a5a';
    ctx.fillRect(-4, 0, 8, 66);
    // board
    ctx.fillStyle = '#6b4a2a';
    ctx.fillRect(-52, -34, 104, 38);
    const g = ctx.createLinearGradient(-48, -30, 48, -6);
    g.addColorStop(0, '#fffdf5');
    g.addColorStop(1, '#f1e9d2');
    ctx.fillStyle = g;
    ctx.fillRect(-48, -30, 96, 30);
    ctx.fillStyle = '#c0392b';
    ctx.font = 'bold 26px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 0, -14);
    ctx.restore();
  }
  sign(px - 62, baseY - 186, 'BUY', -0.12);
  sign(px + 62, baseY - 186, 'RENT', 0.12);

  ctx.restore();

  // Grass tufts
  ctx.strokeStyle = '#3e7a24';
  ctx.lineWidth = 2;
  function tuft(x, y) {
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x - 5, y - 11);
    ctx.moveTo(x + 2, y); ctx.lineTo(x + 2, y - 13);
    ctx.moveTo(x + 5, y); ctx.lineTo(x + 9, y - 10);
    ctx.stroke();
  }
  for (const [gx, gy] of [[140, 400], [380, 390], [70, 440], [450, 445], [300, 490], [180, 480]]) tuft(gx, gy);

  // Mailbox
  ctx.fillStyle = '#7a5636';
  ctx.fillRect(30, 350, 6, 34);
  ctx.fillStyle = '#3f6fae';
  ctx.beginPath();
  ctx.moveTo(24, 350);
  ctx.lineTo(42, 350);
  ctx.quadraticCurveTo(42, 336, 33, 336);
  ctx.quadraticCurveTo(24, 336, 24, 350);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.fillRect(30, 340, 6, 5);
}