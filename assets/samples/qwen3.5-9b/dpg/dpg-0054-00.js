async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  // Helper for noise texture to simulate feathers and scales
  function createNoiseTexture(w, h, type = 'feather') {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const cx = c.getContext('2d');
    
    if (type === 'feather') {
      // Smooth noise for feathers
      cx.fillStyle = '#FFFFFF';
      cx.fillRect(0, 0, w, h);
      for (let i = 0; i < 5000; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const r = Math.random() * 2;
        const g = Math.random() * 15;
        cx.beginPath();
        cx.arc(x, y, r, 0, Math.PI * 2);
        cx.fillStyle = `rgba(0, ${g}, ${g}, 0.3)`;
        cx.fill();
      }
    } else {
      // Rougher noise for dinosaur scales
      cx.fillStyle = '#2E5C48'; // Darker green base
      cx.fillRect(0, 0, w, h);
      for (let i = 0; i < 8000; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const r = Math.random() * 3 + 1;
        cx.beginPath();
        cx.arc(x, y, r, 0, Math.PI * 2);
        cx.fillStyle = `rgba(0, ${Math.random() * 40 + 20}, ${Math.random() * 40 + 20}, 0.6)`;
        cx.fill();
      }
    }
    return c;
  }

  const featherTex = createNoiseTexture(512, 512, 'feather');
  const scaleTex = createNoiseTexture(512, 512, 'scale');
  const shadowPattern = createNoiseTexture(512, 512);

  // Draw Shadow Dapples
  ctx.globalCompositeOperation = 'source-atop';
  ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
  ctx.fillRect(0, 0, 512, 512);
  
  for (let i = 0; i < 300; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = Math.random() * 30 + 5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';

  // Draw Background Trees (Silhouettes first)
  function drawTree(x, y, w, h, leafY) {
    // Trunk
    ctx.fillStyle = '#3E2723';
    ctx.fillRect(x + w/3, y, w/3, h - leafY);
    // Leaves
    ctx.fillStyle = '#224433';
    ctx.beginPath();
    ctx.arc(x + w/2, leafY, w * 1.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, leafY - 10, w * 0.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + w, leafY + 10, w * 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  drawTree(100, 100, 80, 250, 220);
  drawTree(400, 80, 90, 260, 200);
  drawTree(320, 150, 60, 200, 190);

  // Draw Dinosaur (Brachiosaurus style)
  const dx = 260;
  const dy = 300;
  
  // Legs
  ctx.fillStyle = '#356048';
  // Left Hind Leg
  ctx.beginPath();
  ctx.ellipse(dx + 120, dy + 50, 30, 60, 0, 0, Math.PI * 2);
  ctx.fill();
  // Right Hind Leg
  ctx.beginPath();
  ctx.ellipse(dx + 180, dy + 50, 30, 60, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Neck
  ctx.save();
  ctx.translate(dx + 200, dy + 80);
  ctx.rotate(-0.4);
  ctx.fillStyle = '#2E5C48';
  ctx.fillRect(-20, -150, 40, 150);
  
  // Head
  ctx.beginPath();
  ctx.moveTo(-10, -180);
  ctx.lineTo(10, -180);
  ctx.lineTo(25, -195);
  ctx.lineTo(40, -175);
  ctx.lineTo(30, -160);
  ctx.lineTo(0, -155);
  ctx.closePath();
  ctx.fill();
  
  // Snout Texture
  ctx.fillStyle = '#234236';
  ctx.beginPath();
  ctx.moveTo(-5, -182);
  ctx.lineTo(5, -182);
  ctx.quadraticCurveTo(10, -185, 10, -180);
  ctx.lineTo(10, -160);
  ctx.lineTo(-5, -158);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Body/Back
  ctx.fillStyle = '#2E5C48';
  ctx.beginPath();
  ctx.ellipse(dx + 220, dy + 60, 60, 100, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Texture on Dinosaur using the scale texture
  ctx.drawImage(scaleTex, dx, dy, 120, 180, 0, 0, 120, 180);

  // Draw Foreground Bird (Emu/Rostrum style)
  const bx = 180;
  const by = 320;

  // Legs
  ctx.strokeStyle = '#E8D5B5';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(bx + 20, by + 40);
  ctx.lineTo(bx + 20, by + 110);
  ctx.moveTo(bx + 60, by + 40);
  ctx.lineTo(bx + 60, by + 110);
  ctx.stroke();

  // Tail
  ctx.save();
  ctx.translate(bx + 60, by + 90);
  ctx.rotate(Math.PI / 2);
  ctx.fillStyle = '#F5F5F5';
  for(let i=0; i<15; i++) {
    ctx.fillRect(-15 - i*5, -i * 8, 4, 4);
  }
  ctx.restore();

  // Neck
  ctx.save();
  ctx.translate(bx + 60, by + 100);
  ctx.rotate(0.3);
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#E0E0E0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(20, -120, 15, -200); // Neck curve
  ctx.stroke();
  // Neck Body
  ctx.fillRect(-10, -150, 30, 150);
  // Neck Detail (Feathers)
  for(let i=0; i<8; i++) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillRect(-15 + i*4, -100 - i*15, 10, 10);
  }
  ctx.restore();

  // Head
  ctx.save();
  ctx.translate(bx + 90, by + 260);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, 0, 40, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#D3D3D3';
  ctx.stroke();
  
  // Beak
  ctx.fillStyle = '#F0F0F0';
  ctx.beginPath();
  ctx.moveTo(-20, -10);
  ctx.quadraticCurveTo(0, -10, 25, -25);
  ctx.quadraticCurveTo(5, -5, -15, -5);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#CCC';
  ctx.stroke();

  // Eye
  ctx.fillStyle = '#333';
  ctx.beginPath();
  ctx.arc(5, -5, 3, 0, Math.PI * 2);
  ctx.fill();

  // Feather Texture (Bump effect using noise)
  ctx.globalAlpha = 0.05;
  ctx.drawImage(featherTex, bx, by, 150, 200, 0, 0, 150, 200);
  ctx.globalAlpha = 1.0;

  // Highlights
  ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.beginPath();
  ctx.ellipse(bx + 70, by + 40, 15, 5, 0.5, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.beginPath();
  ctx.ellipse(dx + 240, dy + 50, 20, 10, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Final Shadow under bird
  ctx.globalCompositeOperation = 'source-atop';
  ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
  ctx.beginPath();
  ctx.ellipse(bx + 60, by + 110, 40, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
}