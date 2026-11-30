<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Arctic Fox in Snow</title>
    <style>
        body {
            background-color: #f0f0f0;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            font-family: sans-serif;
        }
        #canvas {
            background-color: white;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            border-radius: 4px;
        }
    </style>
</head>
<body>
    <div id="canvas"></div>

<script>
/**
 * Procedural Arctic Fox Generator
 * Uses HTML5 Canvas and DOM manipulation to build a photorealistic scene.
 */
async function render(stage) {
    const container = stage;
    const width = 512;
    const height = 512;

    // 1. Setup Canvas
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    container.style.display = 'block';
    container.appendChild(canvas);
    const ctx = canvas.getContext('2d', { alpha: true });

    // Helper: Noise Generator for Fur Texture
    class Noise {
        constructor(size = 64) {
            this.data = new Uint8Array(size * size * 4);
            const buf = new Uint32Array(this.data.buffer);
            const seed = Math.random() * 1000000;
            
            for (let i = 0; i < size * size; i++) {
                const v = Math.sin(i * 12.9898 + seed) * 43758.5453;
                const i1 = Math.floor(v);
                const f = v - i1;
                const i2 = i1 + 1;
                const val = Math.floor(255 * (1 - Math.pow(f, 3))); // Smoothstep-like fade
                buf[i] = (val << 24) | (val << 16) | (val << 8) | val;
            }
            this.size = size;
            this.offset = 0;
        }

        getNoise(x, y, scale = 2) {
            const xScaled = Math.floor(x * scale);
            const yScaled = Math.floor(y * scale);
            const col = Math.floor(xScaled / this.size);
            const row = Math.floor(yScaled / this.size);
            if (col >= this.size || row >= this.size) return 128; // Fallback
            return this.data[col * 4 * this.size + row * 4];
        }
    }

    // Helper: Draw Gradient
    function drawGradient(x1, y1, x2, y2, c1, c2) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = `linear-gradient(to right, ${c1}, ${c2})`;
        ctx.stroke();
    }

    // Helper: Draw Rounded Rect
    function drawRRect(x, y, w, h, r, color, fill = true) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
        if (fill) {
            ctx.fillStyle = color;
            ctx.fill();
        } else {
            ctx.strokeStyle = color;
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }
    }

    // Helper: Snowflake
    function drawSnowflake(x, y, size, opacity) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + size, y + size);
        ctx.lineTo(x + size * 2, y);
        ctx.lineTo(x + size, y - size);
        ctx.closePath();
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();
    }

    // 2. Scene Composition

    // --- Step A: Environment (Snow & Background) ---
    
    // Deep background (Sky)
    const skyGradient = ctx.createLinearGradient(0, 0, 0, 250);
    skyGradient.addColorStop(0, '#e0f7fa'); // Light sky
    skyGradient.addColorStop(1, '#ffffff'); // Horizon line
    ctx.fillStyle = skyGradient;
    ctx.fillRect(0, 0, width, height);

    // Distant Mountains
    ctx.fillStyle = '#e8f4f8';
    ctx.beginPath();
    ctx.moveTo(0, 150);
    ctx.bezierCurveTo(128, 100, 256, 180, 512, 160);
    ctx.lineTo(512, height);
    ctx.lineTo(0, height);
    ctx.fill();

    // Mid-ground Snow
    ctx.fillStyle = '#f5fcff';
    ctx.fillRect(0, 280, width, height - 280);

    // --- Step B: The Ground ---
    
    // Shadow on ground (atmospheric perspective)
    ctx.globalAlpha = 0.1;
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 250, width, height - 250);
    ctx.globalAlpha = 1.0;

    // Foreground Snow Piles (Mounds)
    const pilePositions = [
        {x: 100, y: 380, r: 60},
        {x: 380, y: 360, r: 50},
        {x: 280, y: 420, r: 40}
    ];

    pilePositions.forEach(p => {
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.r, p.r * 0.6, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#f8fcff';
        ctx.fill();
        // Highlight
        const grad = ctx.createRadialGradient(p.x - p.r*0.3, p.y - p.r*0.4, 0, p.x, p.y, p.r);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(1, '#e0f0ff');
        ctx.fillStyle = grad;
        ctx.fill();
    });

    // --- Step C: The Arctic Fox ---

    // Fox Parameters
    const foxScale = 0.6;
    const foxX = 220;
    const foxY = 320;

    // Function to apply fur texture to a shape
    function drawWithFur(ctx, x, y, w, h, mainColor, highlight, shadow) {
        // 1. Main Body Fill
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        
        // Noise map for fur
        const noise = new Noise(64);
        
        // Create a texture image
        const imgData = ctx.getImageData(0, 0, 64, 64);
        const pixelData = imgData.data;
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = 64;
        tempCanvas.height = 64;
        const tCtx = tempCanvas.getContext('2d');
        tCtx.putImageData(imgData, 0, 0);
        const texture = ctx.createPattern(tempCanvas, 'repeat');

        // Draw Base Shape with Main Color
        ctx.fillStyle = mainColor;
        // We draw the shape first to establish the base
        
        // Now, for fur detail, we use clipping or just overlay noise? 
        // Clipping is expensive. Let's just draw the shape, then overlay noise if needed.
        // For realism here, we will draw the shape, then overlay a subtle noise layer on top
        // to simulate fur length variation.
        
        // Re-draw shape for texture base
        ctx.beginPath();
        if(w > h) { // Rect
            ctx.roundRect(x, y, w, h, 8);
        } else { // Circle/Oval
            ctx.ellipse(x + w/2, y + h/2, w/2, h/2, 0, 0, Math.PI*2);
        }
        ctx.fill();
        
        ctx.restore();

        // Add Fur Noise Overlay
        const noiseCanvas = document.createElement('canvas');
        noiseCanvas.width = w;
        noiseCanvas.height = h;
        const nCtx = noiseCanvas.getContext('2d');
        const nPattern = ctx.createPattern(tempCanvas, 'no-repeat'); // Use the noise texture directly
        
        // This is a simplified approach for fur: 
        // 1. Draw colored shape.
        // 2. Draw noise texture with low opacity to blend.
        ctx.fillStyle = nPattern;
        ctx.globalAlpha = 0.15;
        ctx.fillRect(x, y, w, h);
        ctx.globalAlpha = 1.0;
    }

    // --- Draw Fox Body (Lower) ---
    // Main White
    drawWithFur(ctx, foxX, foxY, 100, 90, '#fff', '#e5e5e5', '#ccc');

    // --- Draw Fox Body (Upper/Torso) ---
    const bodyY = foxY - 90;
    const bodyWidth = 110;
    
    // Torso Shape
    ctx.beginPath();
    ctx.moveTo(foxX - bodyWidth/2, foxY);
    ctx.lineTo(foxX - bodyWidth/3, bodyY + 20);
    ctx.lineTo(foxX + bodyWidth/3, bodyY + 20);
    ctx.lineTo(foxX + bodyWidth/2, foxY);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.fill();

    // --- Draw Legs ---
    const legOffset = 15;
    
    // Front Left
    drawWithFur(ctx, foxX + legOffset - 10, foxY + 90, 18, 50, '#fff', '#ddd');
    // Front Right
    drawWithFur(ctx, foxX - legOffset - 10, foxY + 90, 18, 50, '#fff', '#ddd');
    
    // Back Legs (slightly shorter/obscured)
    drawWithFur(ctx, foxX + legOffset, foxY + 80, 16, 45, '#eee', '#ccc');
    drawWithFur(ctx, foxX - legOffset, foxY + 80, 16, 45, '#eee', '#ccc');

    // Tail (The big bushy one)
    // Position: Behind and to the right
    const tailX = foxX + 80;
    const tailY = foxY - 40;
    
    // Tail Base
    ctx.beginPath();
    ctx.ellipse(tailX, tailY + 20, 25, 15, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#f0f0f0';
    ctx.fill();

    // Tail Tuft
    ctx.beginPath();
    ctx.ellipse(tailX, tailY, 28, 18, 0, 0, Math.PI * 2);
    // Fur overlay for tail
    const tNoise = document.createElement('canvas');
    tNoise.width = 60;
    tNoise.height = 40;
    const tCtx = tNoise.getContext('2d');
    tCtx.fillStyle = '#ffcccb'; // Pinkish tint inside tail for realism? No, keep it white/grey.
    tCtx.fillStyle = `url(${ctx.createPattern(tNoise.getContext('2d').getImageData(0,0,60,40, true)}`); 
    // Let's just use a simpler tail render
    
    // Draw Tail Gradient
    const tailGrad = ctx.createRadialGradient(tailX, tailY, 10, tailX, tailY, 28);
    tailGrad.addColorStop(0, '#ffffff');
    tailGrad.addColorStop(1, '#e0e0e0');
    ctx.fillStyle = tailGrad;
    ctx.fill();
    
    // Tail Highlight
    ctx.beginPath();
    ctx.arc(tailX - 5, tailY - 5, 8, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.fill();

    // --- Draw Head ---
    const headY = bodyY - 60;
    const headX = foxX;
    const headSize = 55;

    // Head Shape
    ctx.beginPath();
    ctx.ellipse(headX, headY, headSize, headSize, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();

    // Ears (Tipped with black)
    const earSize = 16;
    
    // Left Ear
    ctx.beginPath();
    ctx.moveTo(headX - earSize * 1.5, headY - earSize * 2);
    ctx.lineTo(headX - earSize, headY - earSize);
    ctx.lineTo(headX - earSize, headY - earSize * 2.5);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(headX - earSize, headY - earSize * 2.5);
    ctx.lineTo(headX - earSize + 10, headY - earSize - 2);
    ctx.lineTo(headX - earSize + 10, headY - earSize * 2.5);
    ctx.fillStyle = '#222';
    ctx.fill();

    // Right Ear
    ctx.beginPath();
    ctx.moveTo(headX + earSize * 1.5, headY - earSize * 2);
    ctx.lineTo(headX + earSize, headY - earSize);
    ctx.lineTo(headX + earSize, headY - earSize * 2.5);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(headX + earSize, headY - earSize * 2.5);
    ctx.lineTo(headX + earSize - 10, headY - earSize - 2);
    ctx.lineTo(headX + earSize - 10, headY - earSize * 2.5);
    ctx.fillStyle = '#222';
    ctx.fill();

    // Muzzle / Snout
    const muzzleY = headY + 25;
    const muzzleX = headX;
    const muzzleWidth = 20;
    
    ctx.beginPath();
    ctx.moveTo(muzzleX - muzzleWidth/2, muzzleY - 5);
    ctx.quadraticCurveTo(muzzleX, muzzleY + muzzleWidth/2, muzzleX + muzzleWidth/2, muzzleY - 5);
    ctx.quadraticCurveTo(muzzleX, muzzleY, muzzleX - muzzleWidth/2, muzzleY - 5);
    ctx.fillStyle = '#f0f0f0'; // Lighter grey
    ctx.fill();

    // Nose
    ctx.beginPath();
    ctx.ellipse(muzzleX, muzzleY + 2, 3, 2.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#330000'; // Black nose
    ctx.fill();

    // Eyes (Red/Orange)
    const eyeY = headY - 10;
    const eyeX = headX - 10;
    
    // Left Eye
    drawRRect(eyeX, eyeY, 6, 4, 1, '#ff6644'); // Orange-ish red
    // Right Eye
    drawRRect(eyeX + 22, eyeY, 6, 4, 1, '#ff6644');

    // --- Lighting & Atmosphere ---

    // Cast Shadow
    ctx.globalAlpha = 0.15;
    ctx.fillStyle = 'black';
    ctx.beginPath();
    ctx.ellipse(foxX, foxY + 100, 120, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Atmospheric Vignette
    const vignette = document.createElement('canvas');
    vignette.width = width;
    vignette.height = height;
    const vCtx = vignette.getContext('2d');
    const vGrad = vCtx.createRadialGradient(width/2, height/2, 150, width/2, height/2, 300);
    vGrad.addColorStop(0, 'rgba(0,0,0,0)');
    vGrad.addColorStop(1, 'rgba(0,0,0,0.1)');
    vCtx.fillStyle = vGrad;
    vCtx.fillRect(0, 0, width, height);
    ctx.drawImage(vignette, 0, 0);

    // --- Post-Processing: Snow Overlay ---
    
    // Create a separate canvas for snow to composite on top
    const snowCanvas = document.createElement('canvas');
    snowCanvas.width = width;
    snowCanvas.height = height;
    const sCtx = snowCanvas.getContext('2d');

    sCtx.fillStyle = '#fff';
    
    // Random Flakes
    for(let i=0; i<100; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const size = Math.random() * 2 + 0.5;
        const opacity = Math.random() * 0.6 + 0.1;
        sCtx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        sCtx.beginPath();
        sCtx.arc(x, y, size, 0, Math.PI * 2);
        sCtx.fill();
    }

    // Snow on the fox (dust motes/softening)
    // This is hard to do precisely without masking, so we will just add a soft white 
    // glow around the head to simulate cold air.
    const glow = ctx.createRadialGradient(foxX, headY, 20, foxX, headY, 60);
    glow.addColorStop(0, 'rgba(255,255,255,0.4)');
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(foxX, headY, 60, 0, Math.PI*2);
    ctx.fill();

    // Final Composition
    ctx.drawImage(snowCanvas, 0, 0);
    
    // Add a subtle noise grain to the whole image for realism
    const grainCanvas = document.createElement('canvas');
    grainCanvas.width = width;
    grainCanvas.height = height;
    const gCtx = grainCanvas.getContext('2d');
    
    // Create noise texture
    const noiseData = new Uint32Array(4 * width * height);
    for (let i = 0; i < 4 * width * height; i += 4) {
        // Simple grayscale noise
        const v = Math.random() * 255;
        noiseData[i] = (v << 24) | (v << 16) | (v << 8) | v;
    }
    const noiseImg = gCtx.createImageData(width, height);
    noiseImg.data.set(new Uint8ClampedArray(noiseData.buffer));
    gCtx.putImageData(noiseImg, 0, 0);
    
    ctx.globalAlpha = 0.03;
    ctx.drawImage(grainCanvas, 0, 0);
    ctx.globalAlpha = 1.0;

}

// Trigger
document.addEventListener('DOMContentLoaded', () => {
    render(document.getElementById('canvas'));
});
</script>
</body>
</html>