async function render(stage) {
    // 1. Setup Canvas
    stage.innerHTML = '';
    stage.style.position = 'relative';
    stage.style.background = '#000';
    
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    stage.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    // Deterministic PRNG for procedural generation
    let seed = 42;
    function rand() {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
    }

    // 2. Background & Ambient Lighting
    const bgGrad = ctx.createRadialGradient(256, 256, 50, 256, 256, 360);
    bgGrad.addColorStop(0, '#1e0b12');
    bgGrad.addColorStop(0.6, '#0d0407');
    bgGrad.addColorStop(1, '#040102');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 512, 512);

    // 3. Define Lung Geometries
    function pathRightLung(c) {
        c.beginPath();
        c.moveTo(215, 95); // Apex
        c.bezierCurveTo(235, 95, 238, 170, 238, 250); // Medial upper
        c.bezierCurveTo(238, 320, 240, 380, 230, 415); // Medial lower
        c.bezierCurveTo(180, 390, 120, 405, 80, 430);  // Diaphragmatic base
        c.bezierCurveTo(60, 435, 58, 410, 62, 380);   // Costodiaphragmatic recess
        c.bezierCurveTo(65, 260, 95, 95, 215, 95);    // Costal surface
        c.closePath();
    }

    function pathLeftLung(c) {
        c.beginPath();
        c.moveTo(297, 100); // Apex
        c.bezierCurveTo(277, 100, 274, 180, 274, 240); // Medial upper
        c.bezierCurveTo(274, 280, 330, 300, 335, 350); // Cardiac notch (indentation)
        c.bezierCurveTo(338, 380, 300, 395, 295, 410); // Lingula
        c.bezierCurveTo(340, 395, 390, 410, 432, 435); // Diaphragmatic base
        c.bezierCurveTo(448, 440, 450, 415, 446, 385); // Costodiaphragmatic recess
        c.bezierCurveTo(440, 260, 415, 100, 297, 100); // Costal surface
        c.closePath();
    }

    // 4. Generate Procedural Sponge/Parenchyma Texture
    const texCanvas = document.createElement('canvas');
    texCanvas.width = 512;
    texCanvas.height = 512;
    const tCtx = texCanvas.getContext('2d');

    // Fine cellular noise
    const imgData = tCtx.createImageData(512, 512);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
        const v = 128 + (rand() - 0.5) * 60;
        data[i] = v;     // R
        data[i+1] = v*0.7; // G
        data[i+2] = v*0.7; // B
        data[i+3] = 35;  // Alpha
    }
    tCtx.putImageData(imgData, 0, 0);

    // Organic mottling (lobules)
    for (let i = 0; i < 4000; i++) {
        const x = rand() * 512;
        const y = rand() * 512;
        const r = 2 + rand() * 10;
        tCtx.beginPath();
        tCtx.arc(x, y, r, 0, Math.PI * 2);
        tCtx.fillStyle = rand() > 0.45 ? 'rgba(130, 25, 35, 0.04)' : 'rgba(255, 160, 150, 0.04)';
        tCtx.fill();
    }

    // Secondary Lobule Septa (fine dark polygonal-ish lines on surface)
    tCtx.strokeStyle = 'rgba(60, 10, 20, 0.08)';
    tCtx.lineWidth = 0.7;
    for (let i = 0; i < 800; i++) {
        tCtx.beginPath();
        let x = rand() * 512;
        let y = rand() * 512;
        tCtx.moveTo(x, y);
        for (let j = 0; j < 4; j++) {
            x += (rand() - 0.5) * 25;
            y += (rand() - 0.5) * 25;
            tCtx.lineTo(x, y);
        }
        tCtx.stroke();
    }

    // 5. Render Posterior/Base Lung Tissue
    function renderLungBase(pathFn, centerX, centerY) {
        ctx.save();
        
        // Drop shadow
        ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
        ctx.shadowBlur = 35;
        ctx.shadowOffsetY = 15;
        pathFn(ctx);
        ctx.fillStyle = '#4a121b';
        ctx.fill();
        ctx.shadowColor = 'transparent';

        ctx.clip();

        // Main 3D Volume Gradient
        const grad = ctx.createRadialGradient(centerX, centerY, 20, centerX + 10, centerY + 20, 240);
        grad.addColorStop(0, '#e36f6f');   // Highlighted fleshy pink
        grad.addColorStop(0.45, '#b83942'); // Midtone rich red-pink
        grad.addColorStop(0.8, '#7a1924');  // Deep shadow red
        grad.addColorStop(1, '#3d070e');    // Edge darkness
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 512, 512);

        // Apply organic texture
        ctx.drawImage(texCanvas, 0, 0);

        // Inner glow / Subsurface scattering effect at edges
        ctx.strokeStyle = 'rgba(255, 120, 110, 0.15)';
        ctx.lineWidth = 12;
        pathFn(ctx);
        ctx.stroke();

        // Deep edge vignette inside the lung
        ctx.strokeStyle = 'rgba(30, 0, 5, 0.6)';
        ctx.lineWidth = 6;
        pathFn(ctx);
        ctx.stroke();

        ctx.restore();
    }

    renderLungBase(pathRightLung, 145, 240);
    renderLungBase(pathLeftLung, 365, 240);

    // 6. Render Trachea & Primary Bronchi (Cartilaginous Rings)
    function drawAirwaySegment(x1, y1, x2, y2, width) {
        const dist = Math.hypot(x2 - x1, y2 - y1);
        const angle = Math.atan2(y2 - y1, x2 - x1);
        
        ctx.save();
        // Base shadow underneath airway
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = 'rgba(15, 0, 5, 0.7)';
        ctx.lineWidth = width + 8;
        ctx.lineCap = 'round';
        ctx.filter = 'blur(6px)';
        ctx.stroke();
        ctx.filter = 'none';

        // Base muscular tube (annular ligaments)
        const tubeGrad = ctx.createLinearGradient(x1 - width/2, y1, x1 + width/2, y1);
        tubeGrad.addColorStop(0, '#5e2228');
        tubeGrad.addColorStop(0.4, '#a64d53');
        tubeGrad.addColorStop(0.8, '#6e282e');
        tubeGrad.addColorStop(1, '#3a1014');
        
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = tubeGrad;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Cartilage Rings
        const step = 8.5;
        const numRings = Math.floor(dist / step);
        for (let i = 0; i <= numRings; i++) {
            const t = i / numRings;
            const cx = x1 + (x2 - x1) * t;
            const cy = y1 + (y2 - y1) * t;

            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(angle - Math.PI / 2);

            // Ring shadow
            ctx.fillStyle = 'rgba(40, 5, 10, 0.5)';
            ctx.beginPath();
            ctx.roundRect(-width * 0.52, -3, width * 1.04, 6, 3);
            ctx.fill();

            // Ring cartilage body (3D lit)
            const ringGrad = ctx.createLinearGradient(-width/2, 0, width/2, 0);
            ringGrad.addColorStop(0, '#784c4e');
            ringGrad.addColorStop(0.2, '#dcbab6');
            ringGrad.addColorStop(0.45, '#f7e6e1'); // Specular on cartilage
            ringGrad.addColorStop(0.8, '#b58584');
            ringGrad.addColorStop(1, '#5e3437');

            ctx.fillStyle = ringGrad;
            ctx.beginPath();
            ctx.roundRect(-width * 0.5, -2.5, width, 4.5, 2.2);
            ctx.fill();

            ctx.restore();
        }
        ctx.restore();
    }

    // Larynx / Upper Trachea
    drawAirwaySegment(256, 25, 256, 175, 30);
    // Left & Right Main Bronchi (going into the hilum)
    drawAirwaySegment(256, 172, 195, 225, 20);
    drawAirwaySegment(256, 172, 315, 225, 20);

    // Thyroid cartilage hint at the very top
    ctx.save();
    const lGrad = ctx.createLinearGradient(230, 20, 282, 20);
    lGrad.addColorStop(0, '#6e383b');
    lGrad.addColorStop(0.4, '#e0b5b1');
    lGrad.addColorStop(0.8, '#9c5a5d');
    lGrad.addColorStop(1, '#4a1c20');
    ctx.fillStyle = lGrad;
    ctx.beginPath();
    ctx.moveTo(234, 15);
    ctx.quadraticCurveTo(256, 35, 278, 15);
    ctx.lineTo(274, 45);
    ctx.quadraticCurveTo(256, 55, 238, 45);
    ctx.closePath();
    ctx.fill();
    ctx.restore();


    // 7. Internal Bronchial Tree & Gas Exchange Glow (Sub-surface / Cutaway effect)
    const treeCanvas = document.createElement('canvas');
    treeCanvas.width = 512;
    treeCanvas.height = 512;
    const treeCtx = treeCanvas.getContext('2d');

    function growBronchi(c, x, y, angle, len, width, depth, isRightLung) {
        if (depth <= 0) return;

        // Curve slightly towards the outer edges/base
        const bend = (rand() - 0.5) * 0.25;
        const finalAngle = angle + bend;
        const nx = x + Math.cos(finalAngle) * len;
        const ny = y + Math.sin(finalAngle) * len;

        // Draw branch
        c.beginPath();
        c.moveTo(x, y);
        c.quadraticCurveTo(
            (x + nx) / 2 + (rand() - 0.5) * 6,
            (y + ny) / 2 + (rand() - 0.5) * 6,
            nx, ny
        );

        // Color shifts from cartilaginous white-pink to glowing oxygenated crimson/peach
        const alpha = Math.min(1, (depth / 7) * 0.8 + 0.15);
        if (depth > 6) {
            c.strokeStyle = `rgba(235, 195, 190, ${alpha})`;
        } else if (depth > 3) {
            c.strokeStyle = `rgba(255, 130, 125, ${alpha * 0.8})`;
        } else {
            // Bronchioles
            c.strokeStyle = `rgba(255, 180, 160, ${alpha * 0.6})`;
        }
        
        c.lineWidth = width;
        c.lineCap = 'round';
        c.stroke();

        // Companion Pulmonary Vessels (Arteries=Blueish, Veins=Bright Red)
        if (depth <= 7 && depth >= 2) {
            const offset = width * 0.9;
            const vx = x + Math.cos(finalAngle + Math.PI/2) * offset;
            const vy = y + Math.sin(finalAngle + Math.PI/2) * offset;
            const vnx = nx + Math.cos(finalAngle + Math.PI/2) * offset;
            const vny = ny + Math.sin(finalAngle + Math.PI/2) * offset;

            c.beginPath();
            c.moveTo(vx, vy);
            c.lineTo(vnx, vny);
            // Deoxygenated pulmonary artery branch
            c.strokeStyle = `rgba(110, 150, 230, ${alpha * 0.45})`;
            c.lineWidth = width * 0.55;
            c.stroke();

            // Oxygenated pulmonary vein branch (opposite side)
            c.beginPath();
            c.moveTo(x - (vx-x), y - (vy-y));
            c.lineTo(nx - (vnx-nx), ny - (vny-ny));
            c.strokeStyle = `rgba(255, 60, 70, ${alpha * 0.5})`;
            c.lineWidth = width * 0.55;
            c.stroke();
        }

        // Terminal Alveolar Sacs (The sites of gas exchange)
        if (depth <= 2) {
            c.save();
            c.globalCompositeOperation = 'screen';
            
            // Glowing O2/CO2 exchange aura
            const glowRadius = 6 + rand() * 8;
            const g = c.createRadialGradient(nx, ny, 0.5, nx, ny, glowRadius);
            if (rand() > 0.25) {
                // Oxygenated glow (warm bright peach/gold/red)
                g.addColorStop(0, 'rgba(255, 230, 200, 0.6)');
                g.addColorStop(0.3, 'rgba(255, 90, 80, 0.3)');
                g.addColorStop(1, 'rgba(255, 40, 40, 0)');
            } else {
                // Deoxygenated / CO2 diffusion hint (cool cyan/blue-violet)
                g.addColorStop(0, 'rgba(190, 230, 255, 0.5)');
                g.addColorStop(0.4, 'rgba(80, 140, 255, 0.2)');
                g.addColorStop(1, 'rgba(40, 80, 200, 0)');
            }
            c.fillStyle = g;
            c.beginPath();
            c.arc(nx, ny, glowRadius, 0, Math.PI * 2);
            c.fill();

            // Tiny physical acini/alveoli clusters (grape-like)
            c.fillStyle = 'rgba(255, 220, 210, 0.45)';
            for (let k = 0; k < 4; k++) {
                const ax = nx + (rand() - 0.5) * 5;
                const ay = ny + (rand() - 0.5) * 5;
                c.beginPath();
                c.arc(ax, ay, 0.8 + rand() * 0.8, 0, Math.PI * 2);
                c.fill();
            }
            c.restore();
        }

        // Branching logic
        const spread = 0.32 + rand() * 0.25;
        const lenScale = 0.76 + rand() * 0.12;
        const widthScale = 0.68;

        growBronchi(c, nx, ny, finalAngle - spread, len * lenScale, width * widthScale, depth - 1, isRightLung);
        growBronchi(c, nx, ny, finalAngle + spread, len * lenScale, width * widthScale, depth - 1, isRightLung);

        // Occasional 3rd branch to fill 3D volume
        if (depth > 4 && rand() > 0.55) {
            growBronchi(c, nx, ny, finalAngle + (rand() - 0.5) * 0.3, len * lenScale * 0.85, width * widthScale * 0.8, depth - 2, isRightLung);
        }
    }

    // Seed the bronchial trees into the lobes
    // Right Lung (3 lobes: Superior, Middle, Inferior)
    growBronchi(treeCtx, 205, 215, Math.PI * 1.25, 36, 9, 8, true); // Right Superior
    growBronchi(treeCtx, 200, 225, Math.PI * 0.88, 38, 8, 7, true); // Right Middle
    growBronchi(treeCtx, 200, 225, Math.PI * 0.68, 48, 10, 8, true); // Right Inferior

    // Left Lung (2 lobes: Superior, Inferior)
    growBronchi(treeCtx, 307, 215, -Math.PI * 0.22, 42, 9, 8, false); // Left Superior
    growBronchi(treeCtx, 312, 225, Math.PI * 0.28, 48, 10, 8, false); // Left Inferior


    // 8. Composite the Internal Tree into the Lungs with Depth Masking
    ctx.save();
    // Create combined clipping path for both lungs
    ctx.beginPath();
    // Right lung path
    ctx.moveTo(215, 95);
    ctx.bezierCurveTo(235, 95, 238, 170, 238, 250);
    ctx.bezierCurveTo(238, 320, 240, 380, 230, 415);
    ctx.bezierCurveTo(180, 390, 120, 405, 80, 430);
    ctx.bezierCurveTo(60, 435, 58, 410, 62, 380);
    ctx.bezierCurveTo(65, 260, 95, 95, 215, 95);
    // Left lung path
    ctx.moveTo(297, 100);
    ctx.bezierCurveTo(277, 100, 274, 180, 274, 240);
    ctx.bezierCurveTo(274, 280, 330, 300, 335, 350);
    ctx.bezierCurveTo(338, 380, 300, 395, 295, 410);
    ctx.bezierCurveTo(340, 395, 390, 410, 432, 435);
    ctx.bezierCurveTo(448, 440, 450, 415, 446, 385);
    ctx.bezierCurveTo(440, 260, 415, 100, 297, 100);
    ctx.clip();

    // Layer 1: Deep blurred glow (Subsurface scattering of the airways through parenchyma)
    ctx.save();
    ctx.filter = 'blur(5px)';
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = 0.65;
    ctx.drawImage(treeCanvas, 0, 0);
    ctx.restore();

    // Layer 2: Crisp internal structures (semi-transparent cutaway look)
    ctx.save();
    ctx.globalCompositeOperation = 'lighten';
    ctx.globalAlpha = 0.75;
    ctx.drawImage(treeCanvas, 0, 0);
    ctx.restore();

    // Layer 3: Re-apply a subtle fleshy glaze over the outer edges so the tree feels embedded *inside*
    const glazeRight = ctx.createRadialGradient(180, 240, 40, 150, 250, 180);
    glazeRight.addColorStop(0, 'rgba(180, 50, 60, 0.05)');
    glazeRight.addColorStop(0.7, 'rgba(140, 25, 35, 0.35)');
    glazeRight.addColorStop(1, 'rgba(50, 5, 10, 0.7)');
    ctx.fillStyle = glazeRight;
    ctx.fillRect(0, 0, 256, 512);

    const glazeLeft = ctx.createRadialGradient(330, 240, 40, 360, 250, 180);
    glazeLeft.addColorStop(0, 'rgba(180, 50, 60, 0.05)');
    glazeLeft.addColorStop(0.7, 'rgba(140, 25, 35, 0.35)');
    glazeLeft.addColorStop(1, 'rgba(50, 5, 10, 0.7)');
    ctx.fillStyle = glazeLeft;
    ctx.fillRect(256, 0, 256, 512);

    ctx.restore(); // End lung clipping


    // 9. Anatomical Fissures (Dividing the Lobes) & Hilum Overlap
    function drawFissure(points, clipPathFn) {
        ctx.save();
        clipPathFn(ctx);
        ctx.clip();

        // Deep fissure shadow
        ctx.beginPath();
        ctx.moveTo(points[0], points[1]);
        ctx.bezierCurveTo(points[2], points[3], points[4], points[5], points[6], points[7]);
        ctx.strokeStyle = 'rgba(25, 2, 6, 0.85)';
        ctx.lineWidth = 5;
        ctx.filter = 'blur(2px)';
        ctx.stroke();

        // Sharp crease line
        ctx.filter = 'none';
        ctx.strokeStyle = 'rgba(45, 5, 12, 0.9)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Inferior lip highlight (catch light on the lower lobe edge)
        ctx.beginPath();
        ctx.moveTo(points[0], points[1] + 2.5);
        ctx.bezierCurveTo(points[2], points[3] + 2.5, points[4], points[5] + 2.5, points[6], points[7] + 2.5);
        ctx.strokeStyle = 'rgba(255, 170, 165, 0.45)';
        ctx.lineWidth = 2;
        ctx.filter = 'blur(1px)';
        ctx.stroke();

        ctx.restore();
    }

    // Right Oblique Fissure
    drawFissure([238, 195, 180, 240, 130, 340, 95, 422], pathRightLung);
    // Right Horizontal Fissure
    drawFissure([172, 262, 135, 268, 100, 260, 66, 265], pathRightLung);
    // Left Oblique Fissure
    drawFissure([274, 190, 330, 245, 390, 340, 418, 430], pathLeftLung);


    // 10. Wet Visceral Pleura Specular Highlights (Giving realistic biological sheen)
    function drawPleuraHighlights(clipFn, specs) {
        ctx.save();
        clipFn(ctx);
        ctx.clip();
        ctx.globalCompositeOperation = 'screen';

        for (const s of specs) {
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(s[0], s[1]);
            ctx.bezierCurveTo(s[2], s[3], s[4], s[5], s[6], s[7]);
            ctx.strokeStyle = `rgba(255, 225, 220, ${s[8]})`;
            ctx.lineWidth = s[9];
            ctx.lineCap = 'round';
            ctx.filter = `blur(${s[10]}px)`;
            ctx.stroke();
            ctx.restore();
        }
        ctx.restore();
    }

    // Right Lung Highlights
    drawPleuraHighlights(pathRightLung, [
        // Broad soft sheen
        [185, 115, 125, 150, 95, 240, 85, 360, 0.22, 28, 12],
        // Sharp wet ridge highlights
        [190, 112, 140, 140, 115, 200, 105, 250, 0.45, 5, 2],
        [155, 280, 135, 320, 115, 360, 110, 395, 0.35, 6, 3],
        [210, 130, 215, 180, 215, 220, 205, 250, 0.20, 10, 5],
        // Tiny glistening droplets/points along the curve
        [130, 170, 128, 175, 126, 180, 125, 185, 0.70, 2, 0.5],
        [102, 280, 100, 288, 99, 295, 98, 300, 0.60, 2, 0.5]
    ]);

    // Left Lung Highlights
    drawPleuraHighlights(pathLeftLung, [
        // Broad soft sheen
        [325, 120, 385, 155, 415, 245, 425, 365, 0.22, 28, 12],
        // Sharp wet ridge highlights
        [320, 118, 370, 150, 395, 210, 405, 260, 0.45, 5, 2],
        [365, 280, 385, 330, 405, 370, 412, 405, 0.35, 6, 3],
        [300, 140, 295, 190, 305, 230, 320, 265, 0.20, 10, 5],
        [382, 180, 385, 186, 387, 192, 388, 196, 0.70, 2, 0.5]
    ]);


    // 11. Cardiac Notch & Mediastinal Glow (Hinting at the heart/circulatory connection)
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const heartGlow = ctx.createRadialGradient(275, 315, 5, 280, 320, 75);
    heartGlow.addColorStop(0, 'rgba(255, 70, 80, 0.28)');
    heartGlow.addColorStop(0.5, 'rgba(200, 30, 50, 0.1)');
    heartGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = heartGlow;
    ctx.beginPath();
    ctx.arc(275, 315, 75, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();


    // 12. Atmospheric Gas Exchange Particles (Subtle O2 / CO2 micro-diffusion)
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 90; i++) {
        // Cluster mostly around the lungs and trachea
        const angle = rand() * Math.PI * 2;
        const dist = 30 + rand() * 200;
        const px = 256 + Math.cos(angle) * dist * 1.1;
        const py = 260 + Math.sin(angle) * dist * 0.9;
        const r = 0.6 + rand() * 2.2;

        const isO2 = rand() > 0.35;
        const pGrad = ctx.createRadialGradient(px, py, 0, px, py, r * 3);
        if (isO2) {
            pGrad.addColorStop(0, 'rgba(255, 220, 190, 0.7)');
            pGrad.addColorStop(0.4, 'rgba(255, 100, 90, 0.25)');
            pGrad.addColorStop(1, 'rgba(255, 50, 50, 0)');
        } else {
            pGrad.addColorStop(0, 'rgba(180, 225, 255, 0.6)');
            pGrad.addColorStop(0.4, 'rgba(90, 150, 255, 0.2)');
            pGrad.addColorStop(1, 'rgba(40, 80, 255, 0)');
        }

        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(px, py, r * 3, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();

    // 13. Final Cinematic Vignette
    const vig = ctx.createRadialGradient(256, 256, 170, 256, 256, 360);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(0.7, 'rgba(0,0,0,0.25)');
    vig.addColorStop(1, 'rgba(0,0,0,0.85)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, 512, 512);
}