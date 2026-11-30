async function render(stage) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    stage.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    // --- PRNG for consistent, intricate procedural generation ---
    let seed = 847362;
    function rand() {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
    }
    function randRange(min, max) {
        return min + rand() * (max - min);
    }

    // --- 1. SKY & SUNLIGHT ---
    const skyGrad = ctx.createLinearGradient(0, 0, 150, 512);
    skyGrad.addColorStop(0, '#094074');
    skyGrad.addColorStop(0.35, '#1e81b0');
    skyGrad.addColorStop(0.7, '#76c4e5');
    skyGrad.addColorStop(1, '#e8f7fc');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, 512, 512);

    // Sun glow (upper right)
    const sunGrad = ctx.createRadialGradient(420, 60, 5, 420, 60, 280);
    sunGrad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
    sunGrad.addColorStop(0.2, 'rgba(255, 250, 220, 0.4)');
    sunGrad.addColorStop(0.6, 'rgba(130, 210, 255, 0.1)');
    sunGrad.addColorStop(1, 'rgba(130, 210, 255, 0)');
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle cirrus clouds
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    for (let i = 0; i < 40; i++) {
        let cx = randRange(0, 512);
        let cy = randRange(20, 280);
        let rx = randRange(30, 120);
        let ry = randRange(2, 8);
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, randRange(-0.1, 0.1), 0, Math.PI * 2);
        ctx.fill();
    }

    // --- 2. DISTANT METROPOLIS ---
    function drawDistantCity(yBase, minH, maxH, count, color, greenDensity) {
        for (let i = 0; i < count; i++) {
            let w = randRange(10, 35);
            let h = randRange(minH, maxH);
            let x = randRange(-20, 512);
            let y = yBase - h;

            ctx.fillStyle = color;
            ctx.fillRect(x, y, w, h);

            // Distant reflections
            ctx.fillStyle = 'rgba(220, 245, 255, 0.15)';
            ctx.fillRect(x + w * 0.7, y, w * 0.2, h);

            // Distant vertical greenery
            if (rand() < greenDensity) {
                ctx.fillStyle = 'rgba(70, 140, 100, 0.5)';
                for (let gy = y + 5; gy < yBase; gy += randRange(6, 15)) {
                    ctx.fillRect(x - 1, gy, w + 2, randRange(2, 5));
                }
            }
        }
    }

    drawDistantCity(430, 60, 180, 55, '#89c4e1', 0.2);
    drawDistantCity(440, 40, 140, 45, '#68accf', 0.5);

    // --- 3. FOLIAGE & VINE GENERATOR ---
    const greenPalette = [
        '#0c2e17', // Deep shadow green
        '#194d26', // Dark forest green
        '#2b7232', // Mid leaf green
        '#4b9e38', // Sunlit vibrant green
        '#85cf4e', // Bright new growth
        '#c2f065'  // Specular yellow-green highlight
    ];

    function drawFoliageCluster(cx, cy, width, height, drapeLength, density) {
        // 1. Hanging vines (drawn behind main bush)
        const vineCount = Math.floor(width * 0.6);
        for (let v = 0; v < vineCount; v++) {
            let vx = cx + randRange(-width * 0.48, width * 0.48);
            let vy = cy + randRange(-height * 0.2, height * 0.3);
            let vLen = randRange(5, drapeLength) * (1 - Math.abs(vx - cx) / (width * 0.6));
            
            for (let step = 0; step < vLen; step += 2.5) {
                let ratio = step / vLen;
                let cIdx = Math.min(5, Math.floor(randRange(1, 5) + (vx > cx ? 1 : 0)));
                ctx.fillStyle = greenPalette[cIdx];
                ctx.beginPath();
                ctx.arc(vx + Math.sin(step * 0.4 + v) * 1.5, vy + step, randRange(1, 2.5) * (1 - ratio * 0.4), 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // 2. Main volumetric bush
        const count = Math.floor(width * height * 0.35 * density);
        for (let i = 0; i < count; i++) {
            let angle = rand() * Math.PI * 2;
            let dist = Math.pow(rand(), 0.7); 
            let ox = Math.cos(angle) * (width * 0.5) * dist;
            let oy = Math.sin(angle) * (height * 0.5) * dist;
            let r = randRange(1.5, 4.5) * (1 - dist * 0.3);

            // Directional lighting (Sun is top-right)
            let lightVal = (ox / (width * 0.5)) * 0.45 - (oy / (height * 0.5)) * 0.45 + randRange(-0.25, 0.25);
            let cIdx = 2; // Base mid-green
            if (lightVal < -0.3) cIdx = 0;
            else if (lightVal < -0.05) cIdx = 1;
            else if (lightVal < 0.2) cIdx = 2;
            else if (lightVal < 0.45) cIdx = 3;
            else if (lightVal < 0.7) cIdx = 4;
            else cIdx = 5;

            ctx.fillStyle = greenPalette[cIdx];
            ctx.beginPath();
            ctx.arc(cx + ox, cy + oy, r, 0, Math.PI * 2);
            ctx.fill();
        }

        // 3. Occasional colorful flowers/new shoots
        if (rand() < 0.3) {
            ctx.fillStyle = rand() < 0.5 ? '#ffeb85' : '#ff9eb5';
            for (let f = 0; f < width * 0.15; f++) {
                ctx.fillRect(cx + randRange(-width * 0.4, width * 0.4), cy + randRange(-height * 0.4, height * 0.4), 1.5, 1.5);
            }
        }
    }

    // --- 4. SKYSCRAPER GENERATOR ---
    function drawTower(cfg) {
        const { x, y, w, h, split, tiers, greeneryScale } = cfg;
        const splitX = x + w * split;
        const leftW = splitX - x;
        const rightW = (x + w) - splitX;

        // A. Base Glass & Reflections
        ctx.save();
        ctx.beginPath();
        ctx.rect(x, y, w, h);
        ctx.clip();

        // Left face (Shaded, reflects deep sky)
        let leftGrad = ctx.createLinearGradient(x, y, x, y + h);
        leftGrad.addColorStop(0, '#0d3b66');
        leftGrad.addColorStop(0.5, '#1d6596');
        leftGrad.addColorStop(1, '#529ec4');
        ctx.fillStyle = leftGrad;
        ctx.fillRect(x, y, leftW, h);

        // Right face (Sunlit, reflects bright sky, sun, and neighboring towers)
        let rightGrad = ctx.createLinearGradient(splitX, y, splitX, y + h);
        rightGrad.addColorStop(0, '#2a7ab0');
        rightGrad.addColorStop(0.4, '#7cc6e8');
        rightGrad.addColorStop(0.8, '#d4f1fc');
        rightGrad.addColorStop(1, '#ffffff');
        ctx.fillStyle = rightGrad;
        ctx.fillRect(splitX, y, rightW, h);

        // Reflected cityscape shapes inside the glass
        for (let r = 0; r < 25; r++) {
            let rx = x + randRange(0, w);
            let ry = y + randRange(h * 0.2, h);
            let rw = randRange(10, 40);
            let rh = randRange(30, 150);
            ctx.fillStyle = rx < splitX ? 'rgba(10, 35, 60, 0.35)' : 'rgba(255, 255, 255, 0.3)';
            ctx.fillRect(rx, ry, rw, rh);
            
            // Green reflections inside glass
            if (rand() < 0.6) {
                ctx.fillStyle = 'rgba(60, 150, 70, 0.25)';
                ctx.fillRect(rx - 2, ry, rw + 4, randRange(5, 15));
            }
        }

        // Diagonal sun-glint streaks across glass
        ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
        for (let s = 0; s < 6; s++) {
            ctx.beginPath();
            let sy = y + randRange(-50, h);
            ctx.moveTo(x, sy);
            ctx.lineTo(x + w, sy - w * 0.6);
            ctx.lineTo(x + w, sy - w * 0.6 + randRange(15, 45));
            ctx.lineTo(x, sy + randRange(15, 45));
            ctx.fill();
        }

        // Architectural Grid (Mullions & Transoms)
        const floorH = Math.max(4, Math.floor(8 * greeneryScale));
        ctx.lineWidth = 0.6;
        for (let fy = y; fy < y + h; fy += floorH) {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
            ctx.beginPath();
            ctx.moveTo(x, fy);
            ctx.lineTo(x + w, fy);
            ctx.stroke();

            // Random lit/shaded individual window panes for realism
            for (let wx = x; wx < x + w; wx += floorH * 0.8) {
                if (rand() < 0.25) {
                    ctx.fillStyle = rand() < 0.5 ? 'rgba(255, 255, 255, 0.22)' : 'rgba(6, 28, 50, 0.25)';
                    ctx.fillRect(wx, fy, floorH * 0.8, floorH);
                }
            }
        }

        // Vertical Mullions
        ctx.strokeStyle = 'rgba(15, 45, 75, 0.3)';
        for (let wx = x; wx < x + w; wx += floorH * 0.8) {
            ctx.beginPath();
            ctx.moveTo(wx, y);
            ctx.lineTo(wx, y + h);
            ctx.stroke();
        }

        // Specular highlight on the central structural ridge
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(splitX, y);
        ctx.lineTo(splitX, y + h);
        ctx.stroke();

        ctx.restore(); // Remove building clip so balconies and trees can spill over!

        // B. Crown / Roof Gardens
        drawFoliageCluster(x + w * 0.5, y, w * 0.9, 14 * greeneryScale, 20 * greeneryScale, 0.9);

        // C. Intertwining Terraces & Vertical Forests (Top to Bottom)
        const stepY = Math.max(9, Math.floor(15 * greeneryScale));
        for (let by = y + stepY; by < y + h - 30; by += stepY) {
            // Create fractal-like alternating / staggered balcony patterns
            let mode = Math.floor((by / stepY + cfg.seedOffset) % 4);
            let bStart = x;
            let bEnd = x + w;

            if (mode === 0) {
                bStart = x - 4 * greeneryScale;
                bEnd = splitX + rightW * 0.4;
            } else if (mode === 1) {
                bStart = splitX - leftW * 0.3;
                bEnd = x + w + 4 * greeneryScale;
            } else if (mode === 2) {
                bStart = x - 3 * greeneryScale;
                bEnd = x + w + 3 * greeneryScale;
            } else {
                // Split corner balconies
                drawBalconyAndGreenery(x - 3 * greeneryScale, splitX - leftW * 0.2, by, splitX, greeneryScale);
                drawBalconyAndGreenery(splitX + rightW * 0.2, x + w + 3 * greeneryScale, by, splitX, greeneryScale);
                continue;
            }

            drawBalconyAndGreenery(bStart, bEnd, by, splitX, greeneryScale);
        }
    }

    function drawBalconyAndGreenery(bStart, bEnd, by, splitX, scale) {
        const bw = bEnd - bStart;
        const slabH = Math.max(2, 3.5 * scale);

        // Drop shadow under the balcony slab
        ctx.fillStyle = 'rgba(5, 20, 38, 0.55)';
        ctx.fillRect(Math.max(bStart, 0), by + slabH, bw, slabH * 2.2);

        // Sleek architectural terrace slab (Left shaded, Right sunlit)
        if (bStart < splitX) {
            ctx.fillStyle = '#759eb8';
            ctx.fillRect(bStart, by, Math.min(bw, splitX - bStart), slabH);
        }
        if (bEnd > splitX) {
            let sX = Math.max(bStart, splitX);
            ctx.fillStyle = '#eef8fc';
            ctx.fillRect(sX, by, bEnd - sX, slabH);
        }

        // Glass safety railing
        ctx.fillStyle = 'rgba(200, 245, 255, 0.35)';
        ctx.fillRect(bStart, by - 3 * scale, bw, 3 * scale);

        // Cascading canopies & bushes along the terrace
        const clusters = Math.max(2, Math.floor(bw / (14 * scale)));
        for (let c = 0; c < clusters; c++) {
            if (rand() < 0.12) continue; // Occasional gap to let mirrored glass gleam through
            let cx = bStart + (c + 0.5) * (bw / clusters) + randRange(-3, 3);
            let cy = by - randRange(1, 4) * scale;
            let cw = randRange(12, 24) * scale;
            let ch = randRange(8, 16) * scale;
            let drape = randRange(10, 32) * scale;

            drawFoliageCluster(cx, cy, cw, ch, drape, 0.85);
        }
    }

    // --- 5. BUILD THE VERTICAL FOREST SKYLINE (Back to Front) ---
    const towers = [
        // Mid-background towers
        { x: 15,  y: 150, w: 65,  h: 320, split: 0.45, greeneryScale: 0.65, seedOffset: 1 },
        { x: 165, y: 120, w: 75,  h: 350, split: 0.50, greeneryScale: 0.70, seedOffset: 3 },
        { x: 315, y: 160, w: 70,  h: 310, split: 0.40, greeneryScale: 0.65, seedOffset: 2 },
        { x: 445, y: 190, w: 65,  h: 280, split: 0.35, greeneryScale: 0.60, seedOffset: 0 },

        // Atmospheric mist layer will be injected here (index 4)

        // Foreground Hero Skyscrapers
        { x: -15, y: 210, w: 80,  h: 290, split: 0.60, greeneryScale: 0.85, seedOffset: 2 },
        { x: 365, y: 75,  w: 105, h: 420, split: 0.38, greeneryScale: 0.95, seedOffset: 4 },
        { x: 70,  y: 35,  w: 120, h: 460, split: 0.55, greeneryScale: 1.05, seedOffset: 0 },
        { x: 215, y: 95,  w: 115, h: 400, split: 0.45, greeneryScale: 1.00, seedOffset: 1 }
    ];

    for (let i = 0; i < towers.length; i++) {
        if (i === 4) {
            // Subtle atmospheric perspective haze between midground and foreground
            const haze = ctx.createLinearGradient(0, 150, 0, 480);
            haze.addColorStop(0, 'rgba(200, 238, 255, 0)');
            haze.addColorStop(0.6, 'rgba(200, 238, 255, 0.18)');
            haze.addColorStop(1, 'rgba(215, 245, 255, 0.45)');
            ctx.fillStyle = haze;
            ctx.fillRect(0, 150, 512, 330);
        }
        drawTower(towers[i]);

        // Add intense sun-glint flares on the hero towers' edges
        if (i >= 4) {
            let t = towers[i];
            let glintX = t.x + t.w * t.split;
            let glintY = t.y + randRange(20, 80);
            let flare = ctx.createRadialGradient(glintX, glintY, 1, glintX, glintY, 35);
            flare.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
            flare.addColorStop(0.3, 'rgba(255, 255, 230, 0.4)');
            flare.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.fillStyle = flare;
            ctx.fillRect(glintX - 35, glintY - 35, 70, 70);
        }
    }

    // --- 6. GROUND CANOPY & WINDING PATHWAYS ---
    // Base park ground
    const groundGrad = ctx.createLinearGradient(0, 435, 0, 512);
    groundGrad.addColorStop(0, '#194d26');
    groundGrad.addColorStop(1, '#0c2e17');
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, 435, 512, 77);

    // Background tree line
    for (let tx = -10; tx < 530; tx += randRange(18, 30)) {
        drawFoliageCluster(tx, randRange(430, 450), randRange(35, 55), randRange(25, 40), 5, 0.9);
    }

    // Winding elevated eco-walkways / pathways connecting the towers
    function drawPathway(startX, startY, cp1x, cp1y, cp2x, cp2y, endX, endY, widthTop, widthBot) {
        // Pathway shadow
        ctx.fillStyle = 'rgba(8, 24, 12, 0.7)';
        ctx.beginPath();
        ctx.moveTo(startX - widthTop, startY + 5);
        ctx.bezierCurveTo(cp1x - widthTop * 1.5, cp1y + 6, cp2x - widthBot * 0.8, cp2y + 6, endX - widthBot, endY + 6);
        ctx.lineTo(endX + widthBot, endY + 6);
        ctx.bezierCurveTo(cp2x + widthBot * 0.8, cp2y + 6, cp1x + widthTop * 1.5, cp1y + 6, startX + widthTop, startY + 5);
        ctx.fill();

        // Sunlit stone/timber pathway surface
        const pathGrad = ctx.createLinearGradient(0, startY, 0, endY);
        pathGrad.addColorStop(0, '#c8d6d0');
        pathGrad.addColorStop(0.5, '#e9ebd5');
        pathGrad.addColorStop(1, '#d4c39c');
        ctx.fillStyle = pathGrad;

        ctx.beginPath();
        ctx.moveTo(startX - widthTop, startY);
        ctx.bezierCurveTo(cp1x - widthTop * 1.5, cp1y, cp2x - widthBot * 0.8, cp2y, endX - widthBot, endY);
        ctx.lineTo(endX + widthBot, endY);
        ctx.bezierCurveTo(cp2x + widthBot * 0.8, cp2y, cp1x + widthTop * 1.5, cp1y, startX + widthTop, startY);
        ctx.fill();

        // Glowing pathway edge / balustrade
        ctx.strokeStyle = 'rgba(255, 255, 240, 0.8)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Tiny strolling figures for monumental scale
        for (let p = 0.2; p < 0.9; p += randRange(0.15, 0.3)) {
            let inv = 1 - p;
            let px = inv*inv*inv*startX + 3*inv*inv*p*cp1x + 3*inv*p*p*cp2x + p*p*p*endX + randRange(-4, 4);
            let py = inv*inv*inv*startY + 3*inv*inv*p*cp1y + 3*inv*p*p*cp2y + p*p*p*endY;
            
            // Shadow
            ctx.fillStyle = 'rgba(20, 40, 25, 0.5)';
            ctx.fillRect(px - 2, py, 3, 1);
            // Person
            ctx.fillStyle = rand() < 0.5 ? '#ffffff' : '#2b5876';
            ctx.fillRect(px, py - 3.5, 1.5, 3.5);
        }
    }

    // Main central winding pathway
    drawPathway(135, 448, 220, 465, 140, 490, 260, 515, 5, 24);
    // Secondary branch connecting right tower
    drawPathway(410, 452, 340, 470, 270, 480, 225, 498, 4, 12);

    // Foreground lush park canopies (overlapping the pathways for depth)
    const fgTrees = [
        { x: 25,  y: 485, w: 85, h: 55 },
        { x: 95,  y: 498, w: 75, h: 45 },
        { x: 165, y: 472, w: 50, h: 35 },
        { x: 325, y: 485, w: 80, h: 50 },
        { x: 405, y: 500, w: 95, h: 60 },
        { x: 485, y: 480, w: 85, h: 55 },
        { x: -5,  y: 510, w: 70, h: 40 },
        { x: 295, y: 512, w: 65, h: 38 }
    ];

    for (let t of fgTrees) {
        drawFoliageCluster(t.x, t.y, t.w, t.h, 8, 1.0);
    }

    // --- 7. ATMOSPHERIC FINISH: BIRDS & SUN RAYS ---
    // Flock of birds soaring near the upper canopies
    ctx.strokeStyle = 'rgba(25, 55, 75, 0.65)';
    ctx.lineWidth = 1.0;
    const birdCenter = { x: 290, y: 65 };
    for (let b = 0; b < 14; b++) {
        let bx = birdCenter.x + randRange(-55, 55);
        let by = birdCenter.y + randRange(-25, 35);
        let span = randRange(2.5, 5);
        ctx.beginPath();
        ctx.moveTo(bx - span, by - span * 0.4);
        ctx.quadraticCurveTo(bx - span * 0.4, by - span * 0.8, bx, by);
        ctx.quadraticCurveTo(bx + span * 0.4, by - span * 0.8, bx + span, by - span * 0.4);
        ctx.stroke();
    }

    // Diagonal crepuscular sunbeams (God rays) washing over the towers
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let r = 0; r < 5; r++) {
        let rayGrad = ctx.createLinearGradient(450, 0, 50 + r * 90, 512);
        rayGrad.addColorStop(0, 'rgba(255, 253, 230, 0.14)');
        rayGrad.addColorStop(0.5, 'rgba(180, 235, 255, 0.06)');
        rayGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(480, -20);
        ctx.lineTo(10 + r * 95, 512);
        ctx.lineTo(75 + r * 95, 512);
        ctx.closePath();
        ctx.fill();
    }
    ctx.restore();
}