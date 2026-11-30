async function render(stage) {
  // Setup Canvas Context
  const ctx = stage.getContext('2d');
  const width = 512;
  const height = 512;
  
  // Configuration
  const WALL_COLOR = '#ffffff';
  const FLOOR_COLOR = '#e8e8e8';
  const SHADOW_COLOR = 'rgba(0, 0, 0, 0.15)';
  
  // Helper to draw rounded rectangles
  const drawRoundedRect = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };

  // Helper to draw shadows
  const drawShadow = (obj) => {
    ctx.shadowColor = SHADOW_COLOR;
    ctx.shadowBlur = 20;
    ctx.shadowOffsetX = 10;
    ctx.shadowOffsetY = 10;
  };

  // Helper to remove shadows
  const resetShadow = () => {
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
  };

  // Helper to draw metallic chrome
  const drawChrome = (x, y, w, h) => {
    ctx.fillStyle = '#dcdcdc';
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    // Specular highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.fillRect(x, y, w, h / 2);
    ctx.fill();
    // Shadow inside
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(x + w * 0.7, y, w * 0.3, h * 0.3);
    ctx.restore(); // Reset shadow state if used before
  };

  // Helper to draw sink basin (glass/acrylic effect)
  const drawBasin = (x, y, w, h) => {
    // Rim
    ctx.fillStyle = '#f0f0f0';
    ctx.beginPath();
    ctx.moveTo(x, y + h * 0.2);
    ctx.lineTo(x + w, y + h * 0.2);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.closePath();
    ctx.fill();
    
    // Inner reflection
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.beginPath();
    ctx.ellipse(x + w * 0.2, y + h * 0.4, w * 0.4, h * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
  };

  // Helper to draw faucet
  const drawFaucet = (x, y, type) => {
    ctx.save();
    ctx.translate(x, y);
    drawShadow(ctx);
    
    // Base
    ctx.fillStyle = '#dcdcdc';
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fill();
    
    // Stem
    ctx.fillStyle = '#e0e0e0';
    ctx.fillRect(-4, -25, 8, 25);
    
    // Spout
    ctx.fillStyle = '#ffffff';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 10;
    ctx.fillRect(6, -10, 2, 15);
    
    // Handle
    if (type === 'left') {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-15, 5, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    
    resetShadow();
    ctx.restore();
  };

  // --- Drawing Phase ---

  // 1. Background (Walls & Floor)
  ctx.fillStyle = WALL_COLOR;
  ctx.fillRect(0, 0, width, height);
  
  // Add subtle floor line
  const floorStartY = height - 120;
  ctx.fillStyle = '#d6d6d6';
  ctx.fillRect(0, floorStartY, width, 120);
  
  // Floor Pattern (Subtle grey tiles)
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, floorStartY, width, 120);
  ctx.clip();
  ctx.strokeStyle = '#c0c0c0';
  ctx.lineWidth = 1;
  const tileSize = 10;
  for (let i = 0; i < width / tileSize + 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * tileSize, floorStartY);
    ctx.lineTo(i * tileSize, height);
    ctx.stroke();
  }
  for (let i = 0; i < 120 / tileSize + 2; i++) {
    ctx.beginPath();
    ctx.moveTo(0, floorStartY + i * tileSize);
    ctx.lineTo(width, floorStartY + i * tileSize);
    ctx.stroke();
  }
  ctx.restore();

  // 2. Wall Decor (Minimalist)
  // Large Art Frame
  const artX = 100;
  const artY = 50;
  const artW = 150;
  const artH = 200;
  
  // Mat
  ctx.fillStyle = '#f9f9f9';
  drawRoundedRect(artX, artY, artW, artH, 2);
  ctx.fill();
  // Frame
  ctx.fillStyle = '#f0f0f0'; // White frame
  ctx.strokeStyle = '#dddddd';
  ctx.lineWidth = 4;
  ctx.strokeRect(artX + 2, artY + 2, artW - 4, artH - 4);
  // Abstract Art (Subtle)
  ctx.fillStyle = '#f5f5f5';
  ctx.beginPath();
  ctx.ellipse(artX + artW/2, artY + artH/2, 40, 60, 0, 0, Math.PI * 2);
  ctx.fill();

  // Plants
  const plant1X = 350;
  const plant1Y = 200;
  drawShadow();
  // Pot
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(plant1X, plant1Y + 10, 60, 20);
  // Leaves
  ctx.fillStyle = '#889988';
  ctx.beginPath();
  ctx.ellipse(plant1X + 30, plant1Y + 10, 15, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(plant1X + 25, plant1Y, 12, 20, -0.2, 0, Math.PI * 2);
  ctx.fill();
  resetShadow();

  // 3. Bathroom Fixtures
  
  // --- Sink Area (Left Side) ---
  const sinkX = 40;
  const sinkY = floorStartY + 30;
  const sinkW = 200;
  const sinkH = 140;
  
  drawShadow();
  drawBasin(sinkX, sinkY, sinkW, sinkH);
  drawRoundedRect(sinkX, sinkY, sinkW, sinkH, 0); // Rim
  ctx.fillStyle = '#f0f0f0';
  ctx.fill();
  resetShadow();
  
  // Faucet above sink
  drawFaucet(sinkX + sinkW / 2 - 15, sinkY - 20, 'left');

  // --- Mirror ---
  const mirrorX = 50;
  const mirrorY = 40;
  const mirrorW = 180;
  const mirrorH = 120;
  drawRoundedRect(mirrorX, mirrorY, mirrorW, mirrorH, 5);
  ctx.fillStyle = '#f8f8f8';
  ctx.fill();
  // Frame
  ctx.strokeStyle = '#e5e5e5';
  ctx.lineWidth = 3;
  ctx.strokeRect(mirrorX + 5, mirrorY + 5, mirrorW - 10, mirrorH - 10);
  // Reflection hint (Darkened area)
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.1)';
  ctx.beginPath();
  ctx.ellipse(mirrorX + mirrorW/2, mirrorY + mirrorH/2, mirrorW/2, mirrorH/3, 0, 0, Math.PI*2);
  ctx.fill();
  ctx.restore();

  // --- Tub Area (Right Side) ---
  const tubX = 200;
  const tubY = floorStartY + 40;
  const tubW = 280;
  const tubH = 110;
  
  drawShadow();
  // Exterior
  ctx.fillStyle = '#f2f2f2';
  drawRoundedRect(tubX, tubY, tubW, tubH, 6);
  ctx.fill();
  
  // Interior Basin
  ctx.fillStyle = '#e0e0e0';
  const innerW = tubW - 12;
  const innerH = tubH - 12;
  const innerX = tubX + 6;
  const innerY = tubY + 6;
  drawRoundedRect(innerX, innerY, innerW, innerH, 3);
  ctx.fill();
  
  // Water Surface (Subtle)
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = 'rgba(200, 200, 255, 0.3)';
  ctx.beginPath();
  ctx.ellipse(innerX + innerW/2, innerY + innerH * 0.85, innerW/2 - 5, innerH/3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  
  // Chrome Rim of tub
  ctx.fillStyle = '#c0c0c0';
  ctx.fillRect(innerX - 3, innerY - 5, innerW + 6, 5);
  
  // Tub Faucet
  drawFaucet(tubX + tubW / 2 - 10, tubY - 25, 'center'); // center variant logic handled by relative pos

  // Tub Controls
  const tapX = tubX + 40;
  const tapY = tubY + 10;
  drawFaucet(tapX, tapY - 10, 'left'); // Handle
  drawFaucet(tapX + 10, tapY - 10, 'right'); // Valve

  // 4. Lighting & Atmosphere
  // Light shaft (Soft gradient from top left)
  const grad = ctx.createLinearGradient(0, 0, width, 0);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Floor reflections (High gloss look)
  ctx.save();
  // Sink reflection
  ctx.fillStyle = 'rgba(200, 200, 200, 0.15)';
  ctx.beginPath();
  ctx.ellipse(sinkX + sinkW/2, floorStartY + 30, sinkW/2, 25, 0, 0, Math.PI*2);
  ctx.fill();
  
  // Tub reflection
  ctx.fillStyle = 'rgba(180, 180, 180, 0.15)';
  ctx.beginPath();
  ctx.ellipse(tubX + tubW/2, floorStartY + 20, tubW/3, 20, 0, 0, Math.PI*2);
  ctx.fill();
  ctx.restore();

  // Final cleanup
  resetShadow();
}

// Execute if the element exists
document.addEventListener("DOMContentLoaded", () => {
  const stage = document.getElementById('stage');
  if (stage) {
    render(stage);
  }
});