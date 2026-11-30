<div id="stage"></div>

<script>
async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  // --- Texture Generators ---

  function createNoise(w, h, scale) {
    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;
    const step = w * 4;

    // Simple deterministic noise based on seed (using time)
    const seed = Date.now() | 0; 
    
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        // Pseudo-random value
        const v = (Math.sin(x * 12.9898 + y * 78.233 + seed) * 43758.5453) | 0;
        const r = v & 255;
        const g = (v >> 8) & 255;
        const b = (v >> 16) & 255;

        data[i] = r * 0.2 + 0.7; // Low contrast grayscale for metal base
        data[i + 1] = g * 0.2 + 0.7;
        data[i + 2] = b * 0.2 + 0.7;
        data[i + 3] = 255;
      }
    }
    return imgData;
  }

  function createCopperTexture(width, height, noiseData, intensity) {
    const imgData = ctx.createImageData(width, height);
    const data = imgData.data;
    const base = noiseData.data;

    // Copper colors
    const c1 = {r: 162, g: 66, b: 26}; // Dark Red Copper
    const c2 = {r: 205, g: 85, b: 46}; // Orange Copper
    const c3 = {r: 242, g: 139, b: 75}; // Yellow Copper

    // Reconstruct noise map
    const noiseMap = new Uint8Array(width * height);
    for(let i=0; i<noiseData.data.length; i+=4) {
        noiseMap[i/4] = noiseData.data[i];
    }

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        const v = noiseMap[y * width + x] / 255; // 0 to 1

        // Mix colors based on noise value
        // 0 -> Dark, 0.3 -> Orange, 1 -> Yellow
        let r, g, b;

        if (v < 0.3) {
          // Gradient to Orange
          r = c1.r + (c2.r - c1.r) * (v / 0.3);
          g = c1.g + (c2.g - c1.g) * (v / 0.3);
          b = c1.b + (c2.b - c1.b) * (v / 0.3);
        } else if (v < 0.9) {
          // Gradient to Yellow
          r = c2.r + (c3.r - c2.r) * ((v - 0.3) / 0.6);
          g = c2.g + (c3.g - c2.g) * ((v - 0.3) / 0.6);
          b = c2.b + (c3.b - c2.b) * ((v - 0.3) / 0.6);
        } else {
          r = c3.r; g = c3.g; b = c3.b;
        }

        // Add some high frequency grain
        const grain = ((Math.random() - 0.5) * intensity * 20);
        
        // Simulate oxidation/aging
        if (Math.random() > 0.85) {
            // Occasional green patina spots
            const patina = {r: 65, g: 124, b: 83};
            const mix = 0.15 + Math.random() * 0.1; // slight green tint
            r = r * (1-mix) + patina.r * mix;
            g = g * (1-mix) + patina.g * mix;
            b = b * (1-mix) + patina.b * mix;
        }

        data[i] = Math.min(255, Math.max(0, r));
        data[i + 1] = Math.min(255, Math.max(0, g));
        data[i + 2] = Math.min(255, Math.max(0, b));
        data[i + 3] = 255;
      }
    }
    return imgData;
  }

  // --- Procedural Statue Generation ---

  // Background Sky (Sunset/Horizon)
  const bgGradient = ctx.createLinearGradient(0, 0, 0, 512);
  bgGradient.addColorStop(0, "#0f172a"); // Dark Blue
  bgGradient.addColorStop(0.6, "#0f2a4a"); // Medium Blue
  bgGradient.addColorStop(0.9, "#3f3120"); // Horizon glow
  bgGradient.addColorStop(1, "#1a1200");
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, w, h);

  // Sun
  ctx.beginPath();
  ctx.arc(w * 0.75, h * 0.65, 60, 0, Math.PI * 2);
  const sunGrad = ctx.createRadialGradient(w * 0.75, h * 0.65, 10, w * 0.75, h * 0.65, 120);
  sunGrad.addColorStop(0, "rgba(255, 220, 150, 1)");
  sunGrad.addColorStop(0.8, "rgba(255, 200, 100, 0)");
  ctx.fillStyle = sunGrad;
  ctx.fill();

  // Ground
  const groundGrad = ctx.createLinearGradient(0, h * 0.7, 0, h);
  groundGrad.addColorStop(0, "#3e2723");
  groundGrad.addColorStop(1, "#1a100e");
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, h * 0.7, w, h * 0.3);

  // --- The Statue Base (Plinth) ---
  const baseTop = h * 0.75;
  const baseWidth = w * 0.6;
  const baseHeight = h * 0.1;
  
  const baseX = (w - baseWidth) / 2;
  const baseY = baseTop;

  // Create metallic noise for base
  const baseNoise = createNoise(baseWidth, baseHeight);
  const baseTexture = createCopperTexture(baseWidth, baseHeight, baseNoise, 30);

  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(baseTexture, baseX, baseY, baseWidth, baseHeight);
  ctx.restore();

  // Add base shadows/depth
  ctx.fillStyle = "rgba(0,0,0,0.6)";
  ctx.beginPath();
  ctx.moveTo(baseX - 10, baseTop + baseHeight);
  ctx.lineTo(baseX, baseTop + baseHeight);
  ctx.lineTo(baseX + baseWidth + 10, baseTop + baseHeight);
  ctx.lineTo(baseX + baseWidth, baseTop + baseHeight - 5);
  ctx.lineTo(baseX + baseWidth + 10, baseTop + baseHeight - 5);
  ctx.fill();


  // --- The Statue (Liberty) ---
  // We draw the statue using simple path geometry, but apply the copper texture as a mask/overlays
  // to make it look like it's made of metal.

  const statueX = w / 2;
  const statueY = baseY - 20; // Top of statue roughly
  const statueScale = 1;

  ctx.save();
  ctx.translate(statueX, baseY - 20);
  
  // 1. Silhouette Construction
  // Head
  ctx.beginPath();
  ctx.arc(0, -160, 28, 0, Math.PI * 2);
  ctx.fill();

  // Neck
  ctx.fillRect(-4, -145, 8, 10);

  // Shoulders/Chest
  ctx.fillStyle = "rgba(0,0,0,0.3)"; // Shadow overlay
  ctx.beginPath();
  ctx.ellipse(0, -120, 35, 15, 0, 0, Math.PI*2);
  ctx.fill();

  // Torso (Draped Robes - simplified polygon)
  ctx.beginPath();
  ctx.moveTo(-30, -100);
  ctx.bezierCurveTo(-40, -40, -20, -10, 0, -50);
  ctx.bezierCurveTo(20, -10, 40, -40, 30, -100);
  ctx.fill();

  // Left Arm (Raised with Torch) - Complex Curve
  ctx.beginPath();
  ctx.moveTo(20, -60);
  ctx.quadraticCurveTo(40, -90, 45, -130); // Elbow up
  ctx.quadraticCurveTo(40, -150, 20, -160); // Hand holding torch
  ctx.lineWidth = 8;
  ctx.strokeStyle = "rgba(0,0,0,0.1)";
  ctx.stroke();

  // The Torch itself
  // Handle
  ctx.beginPath();
  ctx.moveTo(20, -160);
  ctx.quadraticCurveTo(22, -180, 25, -200);
  ctx.lineWidth = 10;
  ctx.strokeStyle = "#5d4037"; // Dark iron
  ctx.stroke();

  // Fire
  ctx.beginPath();
  ctx.moveTo(24, -200);
  // Flame shape
  ctx.bezierCurveTo(28, -220, 45, -230, 50, -220);
  ctx.bezierCurveTo(55, -220, 60, -210, 55, -195);
  ctx.quadraticCurveTo(45, -190, 25, -190);
  const fireGrad = ctx.createRadialGradient(40, -205, 5, 40, -205, 40);
  fireGrad.addColorStop(0, "rgba(255, 230, 150, 1)");
  fireGrad.addColorStop(0.4, "rgba(255, 160, 50, 1)");
  fireGrad.addColorStop(1, "rgba(200, 0, 50, 0)");
  ctx.fillStyle = fireGrad;
  ctx.fill();

  // The Headband (Crown)
  ctx.beginPath();
  ctx.arc(0, -160, 28, 0, Math.PI * 2);
  const bandGrad = ctx.createLinearGradient(-30, -160, 30, -160);
  bandGrad.addColorStop(0, "#5d4037");
  bandGrad.addColorStop(0.5, "#b7950b");
  bandGrad.addColorStop(1, "#5d4037");
  ctx.fillStyle = bandGrad;
  ctx.fill();

  // The Tablette de la Loi (The Tablet)
  // Held in left hand (our right)
  ctx.rotate(-0.1);
  ctx.translate(20, -80);
  ctx.beginPath();
  ctx.rect(-40, -100, 80, 100);
  
  const tabletGrad = ctx.createLinearGradient(0, -100, 0, 0);
  tabletGrad.addColorStop(0, "#d7ccc8");
  tabletGrad.addColorStop(0.1, "#fff"); // Highlight
  tabletGrad.addColorStop(1, "#8d6e63"); // Shadow
  ctx.fillStyle = tabletGrad;
  ctx.fill();
  
  // Text on tablet (Abstract lines)
  ctx.fillStyle = "#3e2723";
  ctx.font = "10px sans-serif";
  ctx.fillText("JULY IV MDCLXXVI", -38, -50);

  // 2. Apply Copper Texture to the Statue
  // We draw the texture over the silhouette to give it the "copper clad" look
  // Since the texture is generated, we need to crop it or draw it large
  // We use the same noise seed logic or just a slightly different one to ensure coverage
  const statueNoise = createNoise(400, 400);
  const statueTexture = createCopperTexture(400, 400, statueNoise, 20);

  // Save context to draw the texture as a "layer" that is masked by the statue
  ctx.save();
  // Create a temporary canvas or use clipPath?
  // To make it look like a material, we draw the texture, then draw the statue on top in a dark silhouette color?
  // OR we draw the statue in a base color, then draw the texture with blend mode.
  
  // Strategy:
  // 1. Draw the statue in a neutral base color (Dark Bronze)
  ctx.beginPath();
  // Re-draw shape for color fill
  ctx.arc(0, -160, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-4, -145, 8, 10);
  ctx.beginPath();
  ctx.moveTo(-30, -100);
  ctx.bezierCurveTo(-40, -40, -20, -10, 0, -50);
  ctx.bezierCurveTo(20, -10, 40, -40, 30, -100);
  ctx.fill();
  // Handle
  ctx.beginPath();
  ctx.moveTo(20, -160);
  ctx.quadraticCurveTo(22, -180, 25, -200);
  ctx.lineWidth = 10;
  ctx.strokeStyle = "#3e2723";
  ctx.stroke();

  // 2. Apply Copper Texture with Blend Mode 'overlay' or 'multiply' + 'screen'
  ctx.globalCompositeOperation = 'overlay';
  // Center the texture on the statue
  ctx.drawImage(statueTexture, -200, -220, 400, 400);
  
  // Add specific highlights to the crown to catch the sun
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
  ctx.beginPath();
  ctx.arc(0, -160, 20, 0, Math.PI * 2);
  ctx.fill();

  // Add a highlight on the torch
  ctx.beginPath();
  ctx.arc(30, -180, 15, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // --- Final Polish ---

  // Soft shadow on the base
  const shadowGrad = ctx.createRadialGradient(statueX, baseY + baseHeight, 10, statueX, baseY + baseHeight, 200);
  shadowGrad.addColorStop(0, "rgba(0,0,0,0)");
  shadowGrad.addColorStop(1, "rgba(0,0,0,0.4)");
  ctx.fillStyle = shadowGrad;
  ctx.fillRect(0, baseTop, w, h);

  // Vignette
  const vinGrad = ctx.createRadialGradient(w/2, h/2, 200, w/2, h/2, 400);
  vinGrad.addColorStop(0, "rgba(0,0,0,0)");
  vinGrad.addColorStop(1, "rgba(0,0,0,0.6)");
  ctx.fillStyle = vinGrad;
  ctx.fillRect(0, 0, w, h);

  // Add a subtle grain overlay to the whole image to unify the look
  const grainImg = ctx.createImageData(w, h);
  const gData = grainImg.data;
  for (let i = 0; i < gData.length; i += 4) {
    const val = Math.floor(Math.random() * 30);
    gData[i] = val;
    gData[i+1] = val;
    gData[i+2] = val;
    gData[i+3] = 255;
  }
  ctx.putImageData(grainImg, 0, 0);

  // Append canvas
  stage.appendChild(canvas);
}

render(document.getElementById('stage'));
</script>