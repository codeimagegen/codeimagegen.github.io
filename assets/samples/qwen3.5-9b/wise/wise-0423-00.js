async function render(stage) {
    // Helper to create elements for better DOM performance and structure
    const $ = (selector) => stage.querySelector(selector);
    const $s = (selector) => stage.querySelectorAll(selector);

    // 1. Setup Canvas
    const cvs = document.createElement('canvas');
    cvs.width = 512;
    cvs.height = 512;
    stage.appendChild(cvs);
    const ctx = cvs.getContext('2d', { willReadFrequently: true });

    // 2. Constants & Configuration
    const W = 512;
    const H = 512;
    
    // Palette
    const colors = {
        sky: '#E0F7FA',
        sun: '#FFD54F',
        tree: '#2E7D32',
        trunk: '#5D4037',
        flower1: '#E91E63',
        flower2: '#9C27B0',
        flower3: '#00BCD4',
        butterfly1: '#FF4081',
        butterfly2: '#26A69A',
        butterfly3: '#FFC107'
    };

    // 3. Scene State
    let time = 0;
    const clouds = [];
    const leaves = [];
    const butterflies = [];
    const flowers = [];
    
    // Initialize Static Elements
    function initScene() {
        // Sky
        ctx.fillStyle = colors.sky;
        ctx.fillRect(0, 0, W, H);

        // Sun
        ctx.beginPath();
        ctx.arc(W - 80, 80, 40, 0, Math.PI * 2);
        ctx.fillStyle = colors.sun;
        ctx.fill();
        
        // Clouds (Simple circles)
        for(let i=0; i<4; i++) {
            clouds.push({
                x: Math.random() * W,
                y: Math.random() * H / 3,
                r: 30 + Math.random() * 20,
                speed: 0.2 + Math.random() * 0.3
            });
        }

        // Tree (Procedural)
        drawTree();

        // Flowers (Placed randomly but aesthetically)
        flowers.push({ x: W/2 - 60, y: H - 50 });
        flowers.push({ x: W/2 + 50, y: H - 80 });
        flowers.push({ x: W/2 - 90, y: H - 40 });
        flowers.push({ x: W/2 + 100, y: H - 100 });
        flowers.forEach(drawFlower);

        // Butterflies
        for(let i=0; i<12; i++) {
            butterflies.push({
                x: Math.random() * W,
                y: Math.random() * H,
                tx: Math.random() * W,
                ty: Math.random() * H,
                ttime: Math.random() * Math.PI * 2,
                speed: 2 + Math.random() * 3,
                color: [colors.butterfly1, colors.butterfly2, colors.butterfly3][Math.floor(Math.random()*3)]
            });
        }

        // Grass Blades
        for(let i=0; i<40; i++) {
            leaves.push({
                x: Math.random() * W,
                y: H - 20 + Math.random() * 20,
                len: 5 + Math.random() * 10,
                ang: -Math.PI/4 + (Math.random() - 0.5) * 0.2,
                sw: 2 + Math.random() * 3
            });
        }
    }

    // Procedural Tree Drawing
    function drawTree() {
        // Trunk
        ctx.fillStyle = colors.trunk;
        ctx.beginPath();
        ctx.moveTo(W/2 - 30, H - 20);
        ctx.lineTo(W/2 - 20, H);
        ctx.lineTo(W/2 + 20, H);
        ctx.lineTo(W/2 + 30, H - 20);
        ctx.fill();
        
        // Main branches
        ctx.save();
        ctx.translate(W/2, H - 80);
        ctx.strokeStyle = '#388E3C';
        ctx.lineWidth = 15;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        // Curve left
        ctx.bezierCurveTo(-100, -100, -120, -200, -50, -150);
        // Curve right
        ctx.bezierCurveTo(100, -100, 120, -200, 50, -150);
        ctx.stroke();
        ctx.restore();

        // Foliage
        drawCircle(W/2 - 40, H - 140, 70, colors.tree);
        drawCircle(W/2 + 40, H - 140, 65, colors.tree);
        drawCircle(W/2, H - 100, 90, colors.tree);
        
        // Inner leaves (lighter)
        drawCircle(W/2 - 40, H - 135, 40, '#43A047');
        drawCircle(W/2 + 40, H - 135, 38, '#43A047');
        drawCircle(W/2, H - 90, 50, '#43A047');
    }

    function drawCircle(x, y, r, c) {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.ellipse(x, y, r * 0.6, r, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(x, y, r, r, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawFlower(f) {
        ctx.save();
        ctx.translate(f.x, f.y);
        
        // Stem
        ctx.strokeStyle = '#4CAF50';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(5, 15, -5, 20);
        ctx.stroke();

        // Leaves
        ctx.fillStyle = '#81C784';
        ctx.beginPath();
        ctx.ellipse(5, 10, 6, 2, -0.5, 0, Math.PI*2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(-5, 12, 6, 2, 0.5, 0, Math.PI*2);
        ctx.fill();

        // Petals (Petal logic)
        const petalCount = 5;
        const colors = [colors.flower1, colors.flower2, colors.flower3];
        const c = colors[Math.floor(Math.random()*3)];

        for(let i=0; i<petalCount; i++) {
            ctx.rotate((Math.PI * 2) / petalCount);
            ctx.fillStyle = c;
            ctx.beginPath();
            ctx.ellipse(0, 0, 8, 12, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        // Center
        ctx.fillStyle = '#FFF9C4';
        ctx.beginPath();
        ctx.arc(0, 0, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    // 4. Animation Loop
    function animate() {
        ctx.clearRect(0, 0, W, H);

        // Update Clouds
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        clouds.forEach(c => {
            c.x += c.speed;
            if(c.x > W + 50) c.x = -50;
            
            ctx.beginPath();
            ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
            ctx.arc(c.x + 20, c.y - 10, c.r * 0.8, 0, Math.PI * 2);
            ctx.arc(c.x - 20, c.y - 10, c.r * 0.8, 0, Math.PI * 2);
            ctx.fill();
        });

        // Update Butterflies
        butterflies.forEach(b => {
            // Lerp towards target
            const dx = b.tx - b.x;
            const dy = b.ty - b.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            
            if(dist > 5) {
                b.x += dx * 0.05;
                b.y += dy * 0.05;
            }

            // Bobbing motion
            b.ttime += 0.1;
            const scale = 1 + Math.sin(b.ttime) * 0.2;
            const yOff = Math.cos(b.ttime * 2) * 10;

            // Draw Butterfly
            ctx.save();
            ctx.translate(b.x, b.y + yOff);
            ctx.scale(scale, scale);
            
            // Wings (Squashed ellipse)
            const wingW = 15 * scale;
            const wingH = 25 * scale;
            ctx.fillStyle = b.color;
            
            // Flutter animation (rotate slightly)
            ctx.save();
            ctx.rotate((Math.sin(b.ttime * 3) + 1) * 0.1);
            
            // Draw wing shape
            ctx.beginPath();
            ctx.ellipse(-3, 0, wingW, wingH, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(3, 0, wingW, wingH, 0, 0, Math.PI * 2);
            ctx.fill();
            
            // Body line
            ctx.strokeStyle = '#3E2723';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(-3, 0);
            ctx.lineTo(3, 0);
            ctx.stroke();
            
            ctx.restore();
            ctx.restore();

            // Change target occasionally
            if(Math.random() < 0.02) {
                b.tx = Math.random() * W;
                b.ty = Math.random() * H;
            }
        });

        // Draw Grass
        ctx.fillStyle = '#8BC34A';
        leaves.forEach(l => {
            ctx.save();
            ctx.translate(l.x, l.y);
            ctx.rotate(l.ang);
            ctx.fillRect(0, 0, l.len, l.sw);
            ctx.restore();
        });

        // Draw Flowers again (on top of grass)
        flowers.forEach(drawFlower);

        // Draw Tree again (on top of everything)
        drawTree();

        // Update time for potential future animations (e.g., wind)
        time += 0.05;
        
        requestAnimationFrame(animate);
    }

    // Start
    initScene();
    animate();
}

// Trigger
document.addEventListener('DOMContentLoaded', () => {
    render(document.getElementById('stage'));
});