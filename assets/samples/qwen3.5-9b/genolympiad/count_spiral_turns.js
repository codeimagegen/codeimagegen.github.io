async function render(stage) {
  const container = stage;
  const width = 512;
  const height = 512;

  // 1. Create a canvas to draw the photorealistic background
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // 2. Generate the Spiral Geometry
  // Requirements: 3 turns, 7 objects per turn = 21 objects total.
  // We need to calculate the exact (x, y) coordinates for each pin.
  
  const turns = 3;
  const objectsPerTurn = 7;
  const totalObjects = turns * objectsPerTurn; // 21
  
  const centerX = width / 2;
  const centerY = height / 2;
  
  // Spiral parameters
  // We want the spiral to fill the board. Let's calculate the total length.
  // A simple Archimedean spiral r = a + b*theta.
  // Total angle = turns * 2 * Math.PI.
  const totalAngle = turns * 2 * Math.PI;
  
  const radiusStart = 35; // Start radius at center
  const radiusEnd = 230;  // End radius near edge
  
  const radiusIncrement = (radiusEnd - radiusStart) / totalAngle;
  const thetaIncrement = totalAngle / totalObjects;

  // Calculate pin positions
  const pins = [];
  for (let i = 0; i < totalObjects; i++) {
    const theta = i * thetaIncrement;
    const r = radiusStart + (theta * radiusIncrement);
    
    // Map to Cartesian
    // Note: Standard trig: x = r * cos(t), y = r * sin(t)
    // Adjust for canvas coordinate system (y is down)
    const x = centerX + r * Math.cos(theta);
    const y = centerY + r * Math.sin(theta);
    
    pins.push({ x, y });
  }

  // 3. Generate Photorealistic Wood Texture (Procedural Noise)
  function generateWoodTexture() {
    const imgData = ctx.createImageData(width, height);
    const data = imgData.data;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        // Base wood color
        const gray = 120 + (x % 64) * 1.5 + Math.random() * 30;
        
        // Add grain lines (horizontal bias but slight noise)
        const grain = (x + y * 0.5) % 4 === 0 ? 20 : 0;
        
        // Add wood knots (random dark spots)
        const knot = (Math.random() < 0.02) ? -50 : 0;
        
        // Add light/dark variations (lighting simulation)
        const light = (y < height / 2) ? 15 : 0;

        const val = Math.min(255, Math.max(0, gray + grain + knot + light));

        data[y * width * 4 + x * 4] = val;     // R
        data[y * width * 4 + x * 4 + 1] = val - 15; // G (slightly sepia/warm)
        data[y * width * 4 + x * 4 + 2] = val - 20; // B (slightly sepia/warm)
        data[y * width * 4 + x * 4 + 3] = 255;     // Alpha
      }
    }
    return imgData;
  }

  // 4. Draw the Background
  // Draw base color
  ctx.fillStyle = '#3e2723'; // Dark wood base
  ctx.fillRect(0, 0, width, height);

  // Draw procedural grain
  ctx.globalCompositeOperation = 'source-over';
  const woodImgData = generateWoodTexture();
  ctx.putImageData(woodImgData, 0, 0);

  // Draw Spiral Line (The Guide)
  // A thin, metallic or dark scratch line in the wood
  ctx.beginPath();
  ctx.strokeStyle = '#2a1b15';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';

  pins.forEach((pin, i) => {
    if (i === 0) ctx.moveTo(pin.x, pin.y);
    else ctx.lineTo(pin.x, pin.y);
  });
  ctx.stroke();

  // Draw Shadow Gradient for the board (realism)
  // Darken corners slightly to simulate lighting
  const gradient = ctx.createRadialGradient(centerX, centerY, 100, centerX, centerY, 300);
  gradient.addColorStop(0, 'rgba(0,0,0,0)');
  gradient.addColorStop(1, 'rgba(0,0,0,0.6)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // 5. Render Objects (The "Notices")
  // Since we need photorealism but no text, we will render a collection of
  // "pinned papers/tags" using canvas shapes and blending modes.
  
  // Create a canvas buffer for a "Paper Clip/Tag" asset
  const assetCanvas = document.createElement('canvas');
  assetCanvas.width = 30;
  assetCanvas.height = 30;
  const assetCtx = assetCanvas.getContext('2d');

  function drawPaperClipAndPaper(w, h) {
    const x = 15;
    const y = 15;
    
    // Paper Texture (Rough paper)
    assetCtx.save();
    assetCtx.fillStyle = '#f5f5dc'; // Beige paper
    assetCtx.fillRect(x - 2, y - 2, w + 4, h + 4);
    
    // Paper noise
    assetCtx.fillStyle = 'rgba(0,0,0,0.05)';
    for(let i=0; i<50; i++) {
        assetCtx.fillRect(Math.random()*w, Math.random()*h, 1, 1);
    }

    // Paper Highlight (Top left)
    assetCtx.fillStyle = 'rgba(255,255,255,0.4)';
    assetCtx.beginPath();
    assetCtx.ellipse(x + 10, y + 5, 5, 2, Math.PI / 4, 0, Math.PI * 2);
    assetCtx.fill();

    // Paper Hole
    assetCtx.fillStyle = '#4e342e';
    assetCtx.beginPath();
    assetCtx.arc(x + w/2, y + h/2, 2.5, 0, Math.PI * 2);
    assetCtx.fill();
    assetCtx.restore();

    // Paper Drop Shadow (in the paper canvas for clipping context)
    // Actually, let's do this in the main render loop to have per-object shadow
    
    // Paper Clip (Metal)
    assetCtx.fillStyle = '#90a4ae'; // Steel Blue
    assetCtx.beginPath();
    // Top loop
    assetCtx.ellipse(x, y + h/2 + 2, 3, 8, 0, 0, Math.PI * 2);
    // Bottom hook
    assetCtx.moveTo(x - 2, y + h/2 + 10);
    assetCtx.quadraticCurveTo(x, y + h/2 + 14, x + 6, y + h/2 + 10);
    assetCtx.quadraticCurveTo(x + 3, y + h/2 + 12, x + 2, y + h/2 + 10);
    assetCtx.fill();
  }

  // Render Loop
  pins.forEach((pin, index) => {
    // Calculate Shadow for this pin
    // Shadow is offset down and right based on light source (assumed top-left)
    const shadowOffset = 4;
    const shadowRadius = 8;
    
    // Create shadow layer
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = width;
    shadowCanvas.height = height;
    const shadowCtx = shadowCanvas.getContext('2d');
    
    shadowCtx.save();
    // Set composite operation to draw shadow on top of everything
    shadowCtx.globalCompositeOperation = 'source-over'; // But we need to draw it "behind" the pin logic
    
    // Actually, standard way:
    // 1. Draw everything flat.
    // 2. Draw shadow "under" the objects.
    // 3. Draw objects.
    // To do this in one pass without layers, we draw the object's shadow at (x+2, y+4) and the object at (x, y).
    
    // Let's just draw everything onto one canvas.
    
    // Draw Shadow
    shadowCtx.beginPath();
    shadowCtx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    shadowCtx.arc(pin.x + shadowOffset, pin.y + shadowOffset, shadowRadius, 0, Math.PI * 2);
    shadowCtx.fill();
    shadowCtx.restore();

    // Draw the Pin + Paper Asset
    // We create a small offscreen canvas for the pin to get it sharp
    const pinCanvas = document.createElement('canvas');
    pinCanvas.width = 60;
    pinCanvas.height = 60;
    const pCtx = pinCanvas.getContext('2d');

    // 1. Paper Shadow (behind the paper)
    pCtx.save();
    pCtx.globalCompositeOperation = 'source-over';
    pCtx.beginPath();
    pCtx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    // Ellipse for paper shadow
    pCtx.ellipse(15, 35, 8, 6, 0, 0, Math.PI * 2);
    pCtx.fill();
    pCtx.restore();

    // 2. The Paper
    drawPaperClipAndPaper(25, 25); // Slightly smaller to fit
    
    // 3. The Pin Head
    // Metallic Gradient
    const grad = pCtx.createLinearGradient(0, 0, 0, 40);
    grad.addColorStop(0, '#e0e0e0');
    grad.addColorStop(0.2, '#ffffff');
    grad.addColorStop(0.4, '#b0bec5');
    grad.addColorStop(0.5, '#e0e0e0');
    grad.addColorStop(0.6, '#b0bec5');
    grad.addColorStop(1, '#455a64');
    
    pCtx.fillStyle = grad;
    pCtx.beginPath();
    pCtx.arc(15, 20, 7, 0, Math.PI * 2);
    pCtx.fill();

    // Pin Head Highlight
    pCtx.fillStyle = 'rgba(255,255,255,0.8)';
    pCtx.beginPath();
    pCtx.arc(15, 17, 2, 0, Math.PI * 2);
    pCtx.fill();

    // 4. Pin Shank (Darker metal going into the board)
    pCtx.fillStyle = '#546e7a';
    pCtx.beginPath();
    pCtx.moveTo(15, 27);
    pCtx.lineTo(14, 35);
    pCtx.lineTo(16, 35);
    pCtx.fill();

    // 5. Pin Head Shadow (To make it pop off the surface)
    pCtx.save();
    pCtx.globalCompositeOperation = 'destination-out';
    pCtx.beginPath();
    pCtx.arc(15, 20, 8, 0, Math.PI * 2);
    pCtx.arc(15, 20, 12, 0, Math.PI * 2); // Outer glow shadow
    pCtx.fill();
    pCtx.restore();

    // 6. Pin Head Drop Shadow (On the paper/board)
    pCtx.save();
    pCtx.globalCompositeOperation = 'destination-out';
    pCtx.fillStyle = 'rgba(0,0,0,0.6)';
    pCtx.beginPath();
    pCtx.ellipse(18, 25, 5, 4, 0, 0, Math.PI * 2);
    pCtx.fill();
    pCtx.restore();

    // Finally, draw the composite pin image onto the main canvas at the correct position
    ctx.drawImage(pinCanvas, pin.x - 15, pin.y - 15);
  });

  // 6. Add a "Frosted Overlay" to make it look like a high-quality photo
  // This adds a slight film grain and softness
  const overlay = document.createElement('canvas');
  overlay.width = width;
  overlay.height = height;
  const oCtx = overlay.getContext('2d');
  
  // Grain
  const grain = oCtx.createImageData(width, height);
  const data = grain.data;
  for (let i = 0; i < data.length; i += 4) {
    data[i] = 255 + (Math.random() - 0.5) * 20; // R
    data[i+1] = 255 + (Math.random() - 0.5) * 20; // G
    data[i+2] = 255 + (Math.random() - 0.5) * 20; // B
    data[i+3] = 50; // Alpha
  }
  oCtx.putImageData(grain, 0, 0);

  ctx.globalCompositeOperation = 'screen'; // Blend overlay nicely
  ctx.globalAlpha = 0.5;
  ctx.drawImage(overlay, 0, 0);
  ctx.globalAlpha = 1.0;

  // 7. Vignette for dramatic lighting
  const vignette = ctx.createRadialGradient(centerX, centerY, 150, centerX, centerY, 280);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.6)');
  
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  // Optional: Add a subtle texture over the top to make it look "real" photo
  // (A very faint noise)
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  ctx.fillStyle = 'rgba(0,0,0,0.05)';
  ctx.fillRect(0,0,width,height);
  ctx.restore();

}