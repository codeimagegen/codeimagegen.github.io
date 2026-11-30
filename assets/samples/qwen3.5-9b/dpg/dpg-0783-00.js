(async function render(stage) {
  const ctx = stage.getContext('2d');
  const size = 512;
  const cx = size / 2;
  const cy = size / 2;

  // 1. Background - Sky
  ctx.fillStyle = '#87CEEB'; // Light blue sky
  ctx.fillRect(0, 0, size, size);
  
  // Sun (top right)
  ctx.beginPath();
  ctx.arc(cx + 100, cy - 100, 80, 0, Math.PI * 2);
  ctx.fillStyle = '#FFD700';
  ctx.globalAlpha = 0.8;
  ctx.fill();
  ctx.globalAlpha = 1.0;

  // 2. The Building (Brick Wall)
  ctx.save();
  ctx.translate(cx - 60, cy + 20); // Shift to build the wall area
  
  // Define Brick Colors
  const brickColors = ['#8B4513', '#A0522D', '#CD853F', '#D2691E', '#DEB887'];
  const brickW = 24;
  const brickH = 12;
  const mortar = '#5C4033';

  // Draw Brick Wall
  for (let x = 0; x < 160; x += brickW + 2) {
    for (let y = 0; y < 200; y += brickH + 2) {
      if ((Math.floor(x / (brickW + 2)) + Math.floor(y / (brickH + 2))) % 2 === 0) {
        ctx.fillStyle = brickColors[Math.floor(Math.random() * brickColors.length)];
      }
      ctx.fillRect(x, y, brickW, brickH);
    }
  }
  
  // Building Shadow on the right
  ctx.restore();
  
  // Re-saved context for wall shadow overlay
  ctx.save();
  ctx.translate(cx - 60, cy + 20);
  ctx.beginPath();
  ctx.rect(0, 0, 160, 200);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
  ctx.fill();
  ctx.restore();

  // 3. The Clock Structure
  ctx.save();
  ctx.translate(cx + 40, cy + 40);
  
  // Clock Body (Dark Wood/Metal)
  ctx.fillStyle = '#2F2F2F';
  ctx.beginPath();
  ctx.arc(0, 0, 110, 0, Math.PI * 2);
  ctx.fill();
  
  // Inner Bezel (Gold/Bronze)
  ctx.strokeStyle = '#B8860B';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(0, 0, 105, 0, Math.PI * 2);
  ctx.stroke();

  // Clock Face (Green)
  ctx.fillStyle = '#2E8B57'; // SeaGreen
  ctx.beginPath();
  ctx.arc(0, 0, 95, 0, Math.PI * 2);
  ctx.fill();

  // Clock Face Bezel (Gold)
  ctx.strokeStyle = '#FFD700';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 90, 0, Math.PI * 2);
  ctx.stroke();

  // Roman Numeral Helper Function
  function drawNumeral(index, r) {
    const angle = (index * (Math.PI / 3)) - (Math.PI / 2);
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    
    // Subtle Gold Embellishment behind
    ctx.fillStyle = 'rgba(255, 215, 0, 0.3)';
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();

    // Text
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Elegant Font Style
    ctx.font = 'bold 18px "Times New Roman", serif';
    
    // The Numeral
    const roman = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"][index];
    ctx.fillStyle = '#FFFFFF'; // White text for contrast
    ctx.fillText(roman, 0, 0);
    
    // Gold Shadow/Glow for the text
    ctx.shadowColor = '#FFD700';
    ctx.shadowBlur = 4;
    ctx.fillStyle = '#FFF8DC'; // Cornsilk
    ctx.fillText(roman, 0, 0);
    
    ctx.shadowBlur = 0;
    ctx.restore();
  }

  // Draw Roman Numerals
  for (let i = 0; i < 12; i++) {
    drawNumeral(i, 75);
  }

  // Clock Hands
  // Hour Hand
  ctx.save();
  ctx.translate(0, 0);
  ctx.rotate((Date.now() / 120000) * (Math.PI / 6)); // Approx time
  ctx.fillStyle = '#222';
  ctx.strokeStyle = '#B8860B';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 15);
  ctx.lineTo(0, 55);
  ctx.stroke();
  ctx.restore();

  // Minute Hand
  ctx.save();
  ctx.translate(0, 0);
  // Simple static minute hand for visual appeal (could be dynamic)
  ctx.rotate((Date.now() / 1000) * (Math.PI / 30)); 
  ctx.fillStyle = '#111';
  ctx.strokeStyle = '#FFD700';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 15);
  ctx.lineTo(0, 80);
  ctx.stroke();
  ctx.restore();

  // Center Pin
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fillStyle = '#B8860B';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, 2, 0, Math.PI * 2);
  ctx.fillStyle = '#222';
  ctx.fill();

  ctx.restore();

  // 4. The Arched Window (Beside the clock)
  ctx.save();
  ctx.translate(cx + 160, cy); // Position next to clock
  
  // Wall section behind window
  for (let x = 0; x < 40; x += brickW + 2) {
    for (let y = 0; y < 200; y += brickH + 2) {
       ctx.fillStyle = brickColors[Math.floor(Math.random() * brickColors.length)];
       ctx.fillRect(x, y, brickW, brickH);
    }
  }
  // Wall shadow
  ctx.beginPath();
  ctx.rect(0, 0, 40, 200);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
  ctx.fill();

  // Window Arch
  ctx.fillStyle = '#F5DEB3'; // Window frame color (wainscot)
  
  // Arch Top
  ctx.beginPath();
  ctx.arc(20, 0, 20, Math.PI, 0);
  ctx.rect(0, 20, 40, 200);
  ctx.fill();

  // Lattice Design (Grid)
  ctx.strokeStyle = '#DAA520'; // Goldenrod
  ctx.lineWidth = 2;
  const latticeSpacing = 30;
  
  // Vertical bars
  ctx.beginPath();
  for(let i=0; i<=4; i++) {
    ctx.moveTo(20 - (i*15), 0); // Adjust for arch curve approx
    ctx.lineTo(20 - (i*15), 200);
  }
  
  // Horizontal bars (Arched at top)
  const rows = 6;
  const hSpacing = 200 / rows;
  for(let i=0; i<=rows; i++) {
    let y = i * hSpacing;
    if (y < 20) y = 20; // Flat start
    ctx.beginPath();
    ctx.moveTo(2, y);
    ctx.quadraticCurveTo(20, y, 38, y);
    ctx.stroke();
  }
  
  // Inner Pane details
  ctx.beginPath();
  ctx.moveTo(20, 20);
  ctx.quadraticCurveTo(20, 10, 20, 0);
  ctx.stroke();

  // Glimpse into Interior (Faint warm glow)
  ctx.globalAlpha = 0.6;
  const grad = ctx.createLinearGradient(20, -50, 20, 250);
  grad.addColorStop(0, '#FF4500'); // Deep Orange
  grad.addColorStop(1, '#8B4513'); // Brown
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(20, 0, 15, Math.PI, 0);
  ctx.fill();
  ctx.globalAlpha = 1.0;

  // Window Sill (Bricks)
  ctx.fillStyle = '#8B4513';
  ctx.fillRect(0, 200, 40, 10);

  ctx.restore();

})();