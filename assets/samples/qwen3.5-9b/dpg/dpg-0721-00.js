<canvas id="stage" width="512" height="512"></canvas>

<script>
async function render(canvas) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    // Helper to draw a circle
    function drawCircle(x, y, r, fill, stroke, strokeW, opacity = 1) {
        ctx.globalAlpha = opacity;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();
        if (stroke) {
            ctx.strokeStyle = stroke;
            ctx.lineWidth = strokeW;
            ctx.stroke();
        }
    }

    // Helper to draw a petal (ellipse rotated)
    function drawPetal(x, y, r, angle, color) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 1.5, r, 0, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.restore();
    }

    // Generate noise for sky gradient
    function createSkyGradient() {
        const sky = ctx.createLinearGradient(0, 0, 0, H / 2);
        sky.addColorStop(0, '#87CEEB');
        sky.addColorStop(1, '#E0F7FA');
        return sky;
    }

    // Generate gradient for water
    function createWaterGradient() {
        const water = ctx.createLinearGradient(0, H / 2, 0, H);
        water.addColorStop(0, '#4FC3F7');
        water.addColorStop(1, '#01579B');
        return water;
    }

    // Reflection helper: mirror points across a line
    function getReflectionPoint(x, y, lineY) {
        return { x: x, y: (lineY * 2) - y };
    }

    // Draw the pond background
    function drawPondBackground() {
        // Sky
        ctx.fillStyle = createSkyGradient();
        ctx.fillRect(0, 0, W, H / 2);

        // Sun reflection on water (simple highlight)
        const sunX = W * 0.7;
        const sunY = H / 2 - 20;
        drawCircle(sunX, sunY, 15, 'rgba(255, 255, 200, 0.4)', null, 0);

        // Water Body
        ctx.fillStyle = createWaterGradient();
        ctx.fillRect(0, H / 2, W, H / 2);
    }

    // Draw gentle ripples
    function drawRipples(centerX, centerY) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        const spacing = 30;
        const maxRip = 100;
        
        for (let i = 0; i <= maxRip; i += spacing) {
            ctx.beginPath();
            ctx.ellipse(centerX, centerY, i, i * 0.2, 0, 0, Math.PI * 2);
            ctx.stroke();
        }
    }

    // Draw reflections of ripples
    function drawRippleReflections(centerX, centerY, lineY) {
        const reflection = getReflectionPoint(centerX, centerY, lineY);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.lineWidth = 1;
        const spacing = 30;
        const maxRip = 100;
        
        for (let i = 0; i <= maxRip; i += spacing) {
            ctx.beginPath();
            ctx.ellipse(reflection.x, reflection.y, i, i * 0.15, 0, 0, Math.PI * 2);
            ctx.stroke();
        }
    }

    // Draw a Water Lily
    function drawWaterLily(cx, cy) {
        const petalCount = 12;
        const petalRadius = 35;
        const baseRadius = 45;

        // 1. Draw Petals
        for (let i = 0; i < petalCount; i++) {
            const angle = (i / petalCount) * Math.PI * 2;
            const petalAngle = angle + Math.PI / 2; // Rotate so point is outward
            
            // Randomize petal size slightly for organic feel
            const r = petalRadius + (Math.random() * 5 - 2.5);
            
            // Color variation based on position
            const rVal = 255;
            const gVal = Math.min(240, 240 + (i % 3) * 20);
            const bVal = 230;
            ctx.fillStyle = `rgb(${rVal}, ${gVal}, ${bVal})`;
            
            drawPetal(cx, cy, r, petalAngle, ctx.fillStyle);
        }

        // 2. Draw Yellow Center
        const centerGrad = ctx.createRadialGradient(cx, cy, 5, cx, cy, 12);
        centerGrad.addColorStop(0, '#FFEB3B');
        centerGrad.addColorStop(1, '#FBC02D');
        
        ctx.fillStyle = centerGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();

        // 3. Draw subtle stem hint (underneath but visible)
        ctx.strokeStyle = '#81C784';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 15);
        ctx.lineTo(cx + (Math.random() * 4 - 2), cy + 5);
        ctx.stroke();

        // 4. Draw Ripples around the lily
        drawRipples(cx, cy);
        drawRippleReflections(cx, cy, H / 2);
    }

    // Main Render Loop
    function executeRender() {
        drawPondBackground();

        // Configuration for the three lilies
        const lilies = [
            { x: W * 0.2, y: H * 0.3 },
            { x: W * 0.7, y: H * 0.4 },
            { x: W * 0.5, y: H * 0.6 }
        ];

        // Draw each water lily
        lilies.forEach(lily => {
            drawWaterLily(lily.x, lily.y);
        });
        
        // Add a subtle global vignette
        const grad = ctx.createRadialGradient(W/2, H/2, 100, W/2, H/2, W);
        grad.addColorStop(0, 'rgba(0,0,0,0)');
        grad.addColorStop(1, 'rgba(0,0,0,0.3)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
    }

    executeRender();
}

// Run the render function
render(document.getElementById('stage'));
</script>