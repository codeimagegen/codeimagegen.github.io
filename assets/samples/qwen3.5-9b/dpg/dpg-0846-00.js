async function render(stage) {
    const width = 512;
    const height = 512;
    stage.style.background = '#0f0f0f';
    stage.style.display = 'block';

    // Setup Canvas
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    // Anti-aliasing setup
    ctx.imageSmoothingEnabled = false;
    ctx.lineWidth = 0.5;

    // Palette
    const colors = {
        velvetBase: '#1a0505',
        velvetShade: '#0f0000',
        velvetHighlight: '#350b0b',
        shadow: '#000000',
        silverBase: '#a9b3c0',
        silverBaseDark: '#6e7887',
        silverBaseLight: '#d8e0ec',
        silverAccent: '#e6eaf1',
        rim: '#8c929f',
        highlight: '#ffffff',
        engravings: '#8b949e',
        engravingsLight: '#aeb8c7'
    };

    // --- 1. Velvet Cloth Drawing ---
    function drawVelvet() {
        const grad = ctx.createLinearGradient(0, 0, width, height);
        grad.addColorStop(0, colors.velvetBase);
        grad.addColorStop(0.5, colors.velvetShade);
        grad.addColorStop(1, colors.velvetHighlight);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        // Add noise/dithering for texture
        const noiseCanvas = document.createElement('canvas');
        noiseCanvas.width = width * 10;
        noiseCanvas.height = height * 10;
        const nCtx = noiseCanvas.getContext('2d');
        
        for (let y = 0; y < height * 10; y++) {
            for (let x = 0; x < width * 10; x++) {
                nCtx.fillStyle = Math.random() > 0.98 ? '#200808' : '#1a0505';
                nCtx.fillRect(x, y, 1, 1);
            }
        }
        
        ctx.drawImage(noiseCanvas, 0, 0, width, height);

        // Draw subtle fold lines (lighting)
        ctx.globalCompositeOperation = 'source-over';
        const lightGrad = ctx.createLinearGradient(0, 0, width, height);
        lightGrad.addColorStop(0.2, 'rgba(60, 60, 60, 0.15)');
        lightGrad.addColorStop(0.8, 'rgba(50, 30, 20, 0.1)');
        ctx.fillStyle = lightGrad;
        ctx.fillRect(0, 0, width, height);
        
        // Soft vignette
        const vignette = ctx.createRadialGradient(width/2, height/2, height/4, width/2, height/2, height/1.2);
        vignette.addColorStop(0, 'rgba(0,0,0,0)');
        vignette.addColorStop(1, 'rgba(0,0,0,0.6)');
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 0, width, height);
    }

    // --- 2. Spoon Functions ---

    function drawHandle(x, y, rotation) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);

        // 1. Shadow under handle
        ctx.fillStyle = colors.shadow;
        ctx.beginPath();
        ctx.ellipse(4, -18, 6, 3, 0, 0, Math.PI * 2);
        ctx.fill();

        // 2. Handle Body
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 7;
        ctx.strokeStyle = colors.rim;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-4, -15, -6, -30); // Tapering curve
        ctx.stroke();
        
        // Inner shadow
        ctx.strokeStyle = colors.silverBaseDark;
        ctx.lineWidth = 6;
        ctx.stroke();

        // 3. Ornate Pattern (Floral/Filigree) - Procedural Generation
        ctx.lineWidth = 2;
        ctx.strokeStyle = colors.silverAccent;
        ctx.shadowColor = 'rgba(0,0,0,0.5)';
        ctx.shadowBlur = 2;

        const len = 30;
        
        // Central Stem
        ctx.beginPath();
        ctx.moveTo(-6, -30);
        ctx.lineTo(-7, -55);
        ctx.stroke();

        // Filigree Branches
        for(let i = -50; i < 50; i+=15) {
            // Random flourishes
            ctx.beginPath();
            ctx.moveTo(-7, -55 + i);
            
            // S-curve
            ctx.bezierCurveTo(-10 + i, -65, -12 + i, -75, -8 + i, -80);
            ctx.stroke();

            // Leaf motif (simplified curve)
            ctx.beginPath();
            ctx.moveTo(-8 + i, -80);
            ctx.quadraticCurveTo(-15 + i, -90, -5 + i, -85);
            ctx.strokeStyle = colors.ornament ? colors.silverAccent : colors.silverBaseLight;
            ctx.stroke();
        }

        // 4. Bowl Rim Detail
        ctx.beginPath();
        ctx.arc(0, 1, 3.5, 0, Math.PI * 2);
        ctx.strokeStyle = colors.rim;
        ctx.lineWidth = 3;
        ctx.stroke();
        // Rim Highlight
        ctx.strokeStyle = colors.silverBaseLight;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(-0.5, 1, 2.5, 0, Math.PI * 2);
        ctx.stroke();

        // 5. Spoon Bowl
        ctx.restore();
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation + 0.2); // Slight tilt relative to handle

        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Bowl Shadow
        ctx.fillStyle = colors.shadow;
        ctx.beginPath();
        ctx.ellipse(4, 0, 6, 4, 0, 0, Math.PI * 2);
        ctx.fill();

        // Main Bowl Shape
        ctx.lineWidth = 5;
        ctx.strokeStyle = colors.rim;
        ctx.beginPath();
        ctx.arc(0, 0, 4, 0, Math.PI, false);
        ctx.stroke();

        // Inner Silver
        ctx.strokeStyle = colors.silverBase;
        ctx.lineWidth = 4;
        ctx.stroke();

        // Reflection on Bowl
        ctx.strokeStyle = colors.silverBaseLight;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(-1, 0, 2.5, 0, Math.PI, false);
        ctx.stroke();

        // Engravings on Bowl (The Rogers Ambassador Pattern simulation)
        ctx.save();
        ctx.scale(1, 1);
        ctx.translate(0, 0);
        
        // Draw intricate pattern lines
        ctx.strokeStyle = colors.ornament ? colors.silverAccent : colors.ornamentLight;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        // Floral scroll
        ctx.moveTo(-2, 2);
        ctx.quadraticCurveTo(-4, 4, -5, 3);
        ctx.moveTo(-3, -2);
        ctx.quadraticCurveTo(-2, 3, -4, 4);
        
        // Horizontal lines (The "Ambassador" band)
        for(let h = -3; h <= 3; h+=2) {
            ctx.beginPath();
            ctx.moveTo(-3.5, h);
            ctx.lineTo(-1, h);
            ctx.stroke();
            // Little dots
            ctx.beginPath();
            ctx.arc(-2, h, 0.2, 0, Math.PI*2);
            ctx.fill();
        }
        ctx.restore();
        
        ctx.restore();
    }

    // --- 3. The Main Rendering Loop ---
    
    drawVelvet();

    const spoonCount = 6;
    const startX = width / 2;
    const startY = height / 2;
    const spacing = 16;
    
    // Define the ornate pattern flag for the function
    drawHandle.ornament = true;
    drawHandle.ornamentLight = colors.silverAccent;

    // Draw spoons
    for (let i = 0; i < spoonCount; i++) {
        const angle = (Math.PI / 3) * (i + 1); // 60 degree increments
        const offset = (i - 2.5) * spacing; // Offset for symmetry
        
        const tx = startX + offset * Math.cos(angle - Math.PI/2); // Invert angle for standard drawing
        const ty = startY + offset * Math.sin(angle - Math.PI/2) - 20; // Adjust Y
        
        // Rotate spoon to face center of arc
        // The spoons are arranged in a semi-circle.
        // We need to rotate the drawing so the bowl faces inwards.
        // If the arc points down/center, the spoons should lean slightly in.
        
        // Let's just place them radially for a fan shape
        const polarDist = 40;
        const px = startX + Math.cos(angle) * polarDist;
        const py = startY - Math.sin(angle) * polarDist;
        
        // Rotation: Point to center
        const r = angle + Math.PI / 2; 
        
        drawHandle(px, py, r - 0.1); // Slight tilt
    }

    // Add a subtle reflection on the velvet
    const reflectionGrad = ctx.createLinearGradient(0, height, 0, height - 50);
    reflectionGrad.addColorStop(0, 'rgba(120, 130, 140, 0)');
    reflectionGrad.addColorStop(1, 'rgba(200, 210, 220, 0.15)');
    ctx.fillStyle = reflectionGrad;
    ctx.fillRect(0, height - 60, width, 60);

    // Final vignette
    const vignette = ctx.createRadialGradient(width/2, height/2, height/3, width/2, height/2, width/1.1);
    vignette.addColorStop(0, 'rgba(0,0,0,0)');
    vignette.addColorStop(1, 'rgba(0,0,0,0.8)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);

    stage.appendChild(canvas);
}

render(stage);