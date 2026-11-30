async function render(stage) {
  stage.innerHTML = '';
  stage.style.width = '512px';
  stage.style.height = '512px';
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  c.style.width = '512px'; c.style.height = '512px';
  stage.appendChild(c);
  const ctx = c.getContext('2d');

  function draw(t) {
    const jump = Math.abs(Math.sin(t / 1000)); // lion bobbing
    const lionY = 200 - jump * 110;
    const legSwing = Math.sin(t / 250);

    // sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, 512);
    sky.addColorStop(0, '#aee3f7');
    sky.addColorStop(1, '#e8f7e4');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 512, 512);

    // sun
    ctx.fillStyle = '#fff3b0';
    ctx.beginPath(); ctx.arc(440, 70, 34, 0, 7); ctx.fill();

    // ground
    const gr = ctx.createLinearGradient(0, 400, 0, 512);
    gr.addColorStop(0, '#7ec850');
    gr.addColorStop(1, '#4e9a2e');
    ctx.fillStyle = gr;
    ctx.fillRect(0, 400, 512, 112);

    // hills
    ctx.fillStyle = '#6bbf47';
    ctx.beginPath(); ctx.ellipse(110, 410, 140, 50, 0, Math.PI, 0); ctx.fill();
    ctx.beginPath(); ctx.ellipse(400, 415, 170, 60, 0, Math.PI, 0); ctx.fill();

    // ---- dog ----
    ctx.save();
    ctx.translate(256, 405);
    // body
    ctx.fillStyle = '#c98a4b';
    ctx.beginPath();
    ctx.ellipse(0, 0, 48, 26, 0, 0, 7); ctx.fill();
    // head
    ctx.beginPath(); ctx.ellipse(-46, -14, 22, 19, -0.3, 0, 7); ctx.fill();
    // muzzle
    ctx.fillStyle = '#e8b88a';
    ctx.beginPath(); ctx.ellipse(-62, -10, 10, 7, -0.3, 0, 7); ctx.fill();
    // nose
    ctx.fillStyle = '#3a2a1a';
    ctx.beginPath(); ctx.arc(-69, -12, 3, 0, 7); ctx.fill();
    // ear
    ctx.fillStyle = '#a5672f';
    ctx.beginPath(); ctx.ellipse(-40, -30, 8, 14, 0.5, 0, 7); ctx.fill();
    // tail
    ctx.strokeStyle = '#c98a4b'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(44, -6);
    ctx.quadraticCurveTo(64, -20 + Math.sin(t / 300) * 6, 66, -38 + Math.sin(t / 300) * 6);
    ctx.stroke();
    // legs
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#c98a4b';
    ctx.beginPath(); ctx.moveTo(-28, 18); ctx.lineTo(-30, 40); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(26, 18); ctx.lineTo(28, 40); ctx.stroke();
    // eye
    ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(-50, -16, 2.5, 0, 7); ctx.fill();
    ctx.restore();

    // ---- lion (jumping) ----
    ctx.save();
    ctx.translate(200, lionY);
    ctx.rotate(-0.25 + jump * 0.15);
    // tail
    ctx.strokeStyle = '#d99a3c'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(48, -10);
    ctx.quadraticCurveTo(75, -30, 78, -55);
    ctx.stroke();
    ctx.fillStyle = '#8a4b1e';
    ctx.beginPath(); ctx.arc(78, -58, 6, 0, 7); ctx.fill();
    // body
    ctx.fillStyle = '#e0a53f';
    ctx.beginPath(); ctx.ellipse(0, 0, 55, 30, 0, 0, 7); ctx.fill();
    // legs (tucked/extended while jumping)
    ctx.lineWidth = 9; ctx.strokeStyle = '#e0a53f';
    ctx.beginPath(); ctx.moveTo(30, 12); ctx.lineTo(52, 26 + legSwing * 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-30, 14); ctx.lineTo(-50, 4 - legSwing * 8); ctx.stroke();
    // mane
    ctx.fillStyle = '#a35d1e';
    ctx.beginPath(); ctx.arc(-58, -8, 30, 0, 7); ctx.fill();
    // head
    ctx.fillStyle = '#e8b050';
    ctx.beginPath(); ctx.arc(-62, -8, 21, 0, 7); ctx.fill();
    // muzzle
    ctx.fillStyle = '#f5d9a0';
    ctx.beginPath(); ctx.ellipse(-74, -2, 10, 7, -0.3, 0, 7); ctx.fill();
    ctx.fillStyle = '#5a3a1a';
    ctx.beginPath(); ctx.arc(-81, -5, 3, 0, 7); ctx.fill();
    // eyes
    ctx.fillStyle = '#222';
    ctx.beginPath(); ctx.arc(-66, -13, 2.5, 0, 7); ctx.fill();
    // ear
    ctx.fillStyle = '#a35d1e';
    ctx.beginPath(); ctx.arc(-52, -26, 6, 0, 7); ctx.fill();
    ctx.restore();

    // ---- sparkles around the dog ----
    const sparkle = (x, y, s, ph) => {
      const a = 0.5 + 0.5 * Math.sin(t / 200 + ph);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(t / 400 + ph);
      ctx.fillStyle = `rgba(255, 255, 180, ${a})`;
      ctx.strokeStyle = `rgba(255, 250, 120, ${a})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        ctx.moveTo(0, -s);
        ctx.lineTo(0, s);
        ctx.moveTo(-s, 0);
        ctx.lineTo(s, 0);
      }
      ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, s * 0.35, 0, 7); ctx.fill();
      ctx.restore();
    };
    sparkle(210, 380, 10, 0);
    sparkle(300, 370, 8, 1.5);
    sparkle(256, 350, 12, 3);
    sparkle(230, 420, 7, 4.2);
    sparkle(310, 420, 9, 5.5);
    sparkle(190, 430, 6, 2.2);

    raf = requestAnimationFrame(draw);
  }

  let raf = requestAnimationFrame(draw);
}