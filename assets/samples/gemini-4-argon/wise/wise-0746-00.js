async function render(stage) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    stage.appendChild(canvas);

    const ctx = canvas.getContext('2d');

    // Simple seeded PRNG for consistent procedural generation
    let seed = 421983;
    function rand() {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
    }

    function randRange(min, max) {
        return min + rand() * (max - min);
    }

    // --- 1. BACKGROUND (Wintry sky and distant twilight hills) ---
    const bgGrad = ctx.createLinearGradient(0, 0, 0, 512);
    bgGrad.addColorStop(0.0, '#6a839e');
    bgGrad.addColorStop(0.35, '#a2b7cd');
    bgGrad.addColorStop(0.55, '#cad8e6');
    bgGrad.addColorStop(0.7, '#d9e4ef');
    bgGrad.addColorStop(1.0, '#eef4f8');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 512, 512);

    // Distant blurred pines / mountains
    ctx.save();
    ctx.filter = 'blur(8px)';
    ctx.fillStyle = '#8fa4bc';
    ctx.beginPath();
    ctx.moveTo(0, 260);
    for (let x = 0; x <= 512; x += 20) {
        ctx.lineTo(x, 230 + Math.sin(x * 0.02) * 15 + randRange(-10, 10));
    }
    ctx.lineTo(512, 350);
    ctx.lineTo(0, 350);
    ctx.fill();

    // Soft ambient sunlight glow from top right
    const sunGlow = ctx.createRadialGradient(420, 80, 10, 420, 80, 300);
    sunGlow.addColorStop(0, 'rgba(255, 250, 240, 0.5)');
    sunGlow.addColorStop(0.5, 'rgba(240, 245, 255, 0.2)');
    sunGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sunGlow;
    ctx.fillRect(0, 0, 512, 512);
    ctx.restore();

    // --- 2. SNOW DRIFTS (Midground) ---
    function drawSnowDrift(yStart, yEnd, cp1x, cp1y, cp2x, cp2y, colorTop, colorBot, blurAmt) {
        ctx.save();
        if (blurAmt) ctx.filter = `blur(${blurAmt}px)`;
        const grad = ctx.createLinearGradient(0, Math.min(yStart, cp1y), 0, 512);
        grad.addColorStop(0, colorTop);
        grad.addColorStop(1, colorBot);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(-20, yStart);
        ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, 532, yEnd);
        ctx.lineTo(532, 532);
        ctx.lineTo(-20, 532);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    drawSnowDrift(270, 290, 180, 240, 350, 310, '#e3ecf5', '#bfd0e2', 4);
    drawSnowDrift(330, 270, 150, 340, 380, 260, '#f2f6fa', '#c8d7e6', 2);
    drawSnowDrift(370, 400, 200, 360, 320, 380, '#f7fafe', '#d2e0ed', 1);

    // --- 3. FUR RENDERING ENGINE ---
    // Renders thousands of individual curved hair strands within a region
    function drawFurLayer(options) {
        const {
            cx, cy, rx, ry, rotation = 0,
            count,
            lengthMin, lengthMax,
            widthMin, widthMax,
            colorFunc,
            angleFunc,
            curveMin = -0.2, curveMax = 0.2,
            distPower = 0.5 // 0.5 = uniform, <0.5 = edge heavy, >0.5 = center heavy
        } = options;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rotation);

        for (let i = 0; i < count; i++) {
            const t = rand() * Math.PI * 2;
            const r = Math.pow(rand(), distPower);
            
            const x = Math.cos(t) * r * rx;
            const y = Math.sin(t) * r * ry;

            // Normalized position for shading (-1 to 1)
            const nx = x / rx;
            const ny = y / ry;

            const angle = angleFunc(nx, ny, t, r);
            const len = randRange(lengthMin, lengthMax) * (0.7 + 0.5 * r); // slightly longer at edges
            const curve = randRange(curveMin, curveMax);

            const ex = x + Math.cos(angle) * len;
            const ey = y + Math.sin(angle) * len;
            const cpx = x + Math.cos(angle + curve) * len * 0.5;
            const cpy = y + Math.sin(angle + curve) * len * 0.5;

            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.quadraticCurveTo(cpx, cpy, ex, ey);
            
            ctx.strokeStyle = colorFunc(nx, ny, r);
            ctx.lineWidth = randRange(widthMin, widthMax);
            ctx.lineCap = 'round';
            ctx.stroke();
        }
        ctx.restore();
    }

    // --- Color Palettes for Arctic Fox Fur ---
    // Light source is top-right. Shadows on bottom-left.
    function getFoxFurColor(nx, ny, r, baseHueOffset = 0, shadowIntensity = 1.0) {
        // Calculate lighting based on normal vector (nx, ny)
        // Light direction approx (0.6, -0.8)
        const lightDot = (nx * 0.5 - ny * 0.8); 
        
        // Ambient occlusion in the deep coat (low r) vs tips (high r)
        const depthShade = (r * 0.3) + (lightDot * 0.4 * shadowIntensity);
        
        const v = rand();
        let red, green, blue, alpha;

        if (depthShade < -0.15) {
            // Deep cool shadow
            red = 175 + v * 20;
            green = 190 + v * 20;
            blue = 210 + v * 20;
            alpha = randRange(0.4, 0.8);
        } else if (depthShade < 0.1) {
            // Midtone cool grey/white
            red = 215 + v * 20;
            green = 225 + v * 20;
            blue = 238 + v * 15;
            alpha = randRange(0.5, 0.85);
        } else if (depthShade < 0.35) {
            // Warm sunlit snow-white
            red = 240 + v * 15 + baseHueOffset;
            green = 242 + v * 13 + baseHueOffset * 0.8;
            blue = 245 + v * 10;
            alpha = randRange(0.6, 0.9);
        } else {
            // Pure specular highlight tips
            red = 252 + v * 3;
            green = 252 + v * 3;
            blue = 250 + v * 5;
            alpha = randRange(0.7, 0.95);
        }

        return `rgba(${Math.min(255, Math.floor(red))}, ${Math.min(255, Math.floor(green))}, ${Math.min(255, Math.floor(blue))}, ${alpha})`;
    }

    // --- 4. GROUND SHADOW UNDER FOX ---
    ctx.save();
    ctx.filter = 'blur(12px)';
    const shadowGrad = ctx.createRadialGradient(260, 415, 20, 260, 415, 160);
    shadowGrad.addColorStop(0, 'rgba(120, 145, 175, 0.7)');
    shadowGrad.addColorStop(0.6, 'rgba(150, 175, 200, 0.35)');
    shadowGrad.addColorStop(1, 'rgba(180, 200, 220, 0)');
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(260, 415, 160, 40, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // --- 5. BUILD THE FOX ---

    // 5A. Back / Body Base
    ctx.save();
    ctx.fillStyle = '#c8d6e5';
    ctx.beginPath();
    ctx.ellipse(295, 325, 95, 78, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    drawFurLayer({
        cx: 295, cy: 325, rx: 95, ry: 78, rotation: -0.15,
        count: 6500,
        lengthMin: 18, lengthMax: 38,
        widthMin: 0.8, widthMax: 2.2,
        distPower: 0.45,
        angleFunc: (nx, ny) => {
            // Flow from shoulder towards rump and down
            const baseAngle = Math.atan2(ny + 0.3, nx + 0.6);
            return baseAngle * 0.5 + (Math.PI * 0.25) + randRange(-0.2, 0.2);
        },
        colorFunc: (nx, ny, r) => getFoxFurColor(nx, ny, r, 3, 1.1)
    });

    // 5B. Front Legs & Chest (tucked in / sitting)
    ctx.save();
    ctx.fillStyle = '#bccce0';
    ctx.beginPath();
    ctx.ellipse(225, 355, 55, 65, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    drawFurLayer({
        cx: 225, cy: 350, rx: 58, ry: 68, rotation: 0.05,
        count: 5500,
        lengthMin: 16, lengthMax: 35,
        widthMin: 0.7, widthMax: 2.0,
        distPower: 0.5,
        angleFunc: (nx, ny) => {
            // Chest fur flows downwards and slightly outward
            return Math.PI * 0.5 + nx * 0.4 + randRange(-0.25, 0.25);
        },
        colorFunc: (nx, ny, r) => getFoxFurColor(nx - 0.2, ny + 0.1, r, 0, 1.2)
    });

    // 5C. Neck & Ruff (Thick winter coat around head)
    drawFurLayer({
        cx: 225, cy: 275, rx: 68, ry: 55, rotation: -0.1,
        count: 6000,
        lengthMin: 20, lengthMax: 42,
        widthMin: 0.6, widthMax: 1.8,
        distPower: 0.4,
        angleFunc: (nx, ny, t) => {
            // Radiate outward from neck center, drooping down at edges
            const rad = Math.atan2(ny, nx);
            return rad + Math.sin(rad) * 0.3 + randRange(-0.2, 0.2);
        },
        colorFunc: (nx, ny, r) => getFoxFurColor(nx, ny, r, 5, 1.0)
    });

    // 5D. Ears (Drawn before final head layers so head fur overlaps ear bases)
    function drawEar(ex, ey, rot, isLeft) {
        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(rot);

        // Outer ear back/rim (rounded triangle)
        ctx.fillStyle = '#dce6f0';
        ctx.beginPath();
        ctx.moveTo(-26, 15);
        ctx.quadraticCurveTo(-22, -38, 0, -42);
        ctx.quadraticCurveTo(22, -38, 26, 15);
        ctx.closePath();
        ctx.fill();

        // Inner ear dark shadow
        const innerGrad = ctx.createLinearGradient(0, -30, 0, 15);
        innerGrad.addColorStop(0, '#7c8491');
        innerGrad.addColorStop(0.5, '#9aa4b2');
        innerGrad.addColorStop(1, '#c5d1de');
        ctx.fillStyle = innerGrad;
        ctx.beginPath();
        ctx.moveTo(-16, 10);
        ctx.quadraticCurveTo(-14, -26, 0, -30);
        ctx.quadraticCurveTo(14, -26, 16, 10);
        ctx.closePath();
        ctx.fill();

        // Rim fur
        for (let i = 0; i < 700; i++) {
            const p = rand(); // position along arch
            const archAngle = (p - 0.5) * Math.PI * 0.95;
            const radX = 22 + randRange(-4, 4);
            const radY = 38 + randRange(-4, 4);
            const x = Math.sin(archAngle) * radX;
            const y = -Math.cos(archAngle) * radY + 5;

            const len = randRange(5, 13);
            const ang = archAngle - Math.PI * 0.5 + randRange(-0.3, 0.3);
            
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
            ctx.strokeStyle = getFoxFurColor(isLeft ? -0.3 : 0.6, -0.5, 0.8, 5);
            ctx.lineWidth = randRange(0.6, 1.4);
            ctx.stroke();
        }

        // Thick white inner ear furnishings (tufts growing across the opening)
        for (let i = 0; i < 550; i++) {
            const side = rand() > 0.5 ? 1 : -1;
            const y = randRange(-22, 12);
            const widthAtY = (1 - (y + 30) / 45) * 16;
            const x = side * randRange(widthAtY * 0.4, widthAtY * 1.1);
            
            const len = randRange(8, 20);
            const ang = (side === 1 ? Math.PI * 1.15 : -0.15) + randRange(-0.3, 0.3);

            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.quadraticCurveTo(x + Math.cos(ang)*len*0.5, y - 3, x + Math.cos(ang)*len, y + Math.sin(ang)*len);
            ctx.strokeStyle = `rgba(248, 250, 255, ${randRange(0.5, 0.9)})`;
            ctx.lineWidth = randRange(0.5, 1.3);
            ctx.stroke();
        }

        ctx.restore();
    }

    // Left Ear (viewer's left)
    drawEar(160, 172, -0.38, true);
    // Right Ear (viewer's right)
    drawEar(232, 165, 0.28, false);

    // 5E. Head & Cheeks
    ctx.save();
    ctx.fillStyle = '#d8e2ed';
    ctx.beginPath();
    ctx.ellipse(195, 215, 54, 48, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Main head coat
    drawFurLayer({
        cx: 195, cy: 215, rx: 56, ry: 50, rotation: -0.05,
        count: 7500,
        lengthMin: 10, lengthMax: 26,
        widthMin: 0.5, widthMax: 1.4,
        distPower: 0.45,
        angleFunc: (nx, ny) => {
            // Radiate from nose bridge (approx nx = -0.15, ny = 0.15)
            const dx = nx - (-0.15);
            const dy = ny - (0.15);
            let ang = Math.atan2(dy, dx);
            // Sweep cheeks outward and down
            if (ny > 0) ang += nx * 0.35;
            return ang + randRange(-0.18, 0.18);
        },
        colorFunc: (nx, ny, r) => getFoxFurColor(nx, ny, r, 4, 0.95)
    });

    // Cheek fluff extensions (gives that distinct diamond/round winter fox face shape)
    drawFurLayer({
        cx: 195, cy: 228, rx: 62, ry: 32, rotation: -0.04,
        count: 3000,
        lengthMin: 14, lengthMax: 28,
        widthMin: 0.5, widthMax: 1.3,
        distPower: 0.3, // Concentrated on edges
        angleFunc: (nx, ny) => {
            return (nx < 0 ? Math.PI * 0.85 : Math.PI * 0.15) + randRange(-0.25, 0.25);
        },
        colorFunc: (nx, ny, r) => getFoxFurColor(nx, ny + 0.2, r, 2, 1.0)
    });

    // 5F. Muzzle & Snout
    // Subtle shadow under muzzle
    ctx.save();
    ctx.filter = 'blur(4px)';
    ctx.fillStyle = 'rgba(140, 160, 185, 0.5)';
    ctx.beginPath();
    ctx.ellipse(185, 254, 24, 12, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Short dense fur on the snout bridge and muzzle
    drawFurLayer({
        cx: 186, cy: 234, rx: 25, ry: 20, rotation: -0.05,
        count: 3200,
        lengthMin: 4, lengthMax: 11,
        widthMin: 0.4, widthMax: 1.0,
        distPower: 0.55,
        angleFunc: (nx, ny) => {
            const dx = nx - (-0.1);
            const dy = ny - (0.25);
            return Math.atan2(dy, dx) + randRange(-0.15, 0.15);
        },
        colorFunc: (nx, ny, r) => {
            // Muzzle is very bright white with subtle grey around mouth
            if (ny > 0.5 && Math.abs(nx) < 0.6) {
                return `rgba(190, 200, 212, ${randRange(0.5, 0.8)})`;
            }
            return getFoxFurColor(nx + 0.2, ny - 0.2, r + 0.2, 6, 0.7);
        }
    });

    // 5G. Facial Features (Eyes, Nose, Mouth, Whiskers)
    function drawFoxEye(ex, ey, scaleX, rot) {
        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(rot);
        ctx.scale(scaleX, 1);

        // Dark tear-duct / eyeliner shadow
        ctx.fillStyle = '#22252a';
        ctx.beginPath();
        ctx.moveTo(-12, 2);
        ctx.quadraticCurveTo(-3, -9, 10, -1);
        ctx.quadraticCurveTo(2, 8, -9, 3);
        ctx.quadraticCurveTo(-11, 3, -12, 2);
        ctx.fill();

        // Golden Amber Iris
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(-9, 1);
        ctx.quadraticCurveTo(-2, -7, 8, -1);
        ctx.quadraticCurveTo(1, 6, -9, 1);
        ctx.clip();

        const irisGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, 8);
        irisGrad.addColorStop(0, '#8a4813');
        irisGrad.addColorStop(0.5, '#d4892a');
        irisGrad.addColorStop(0.85, '#e8ae48');
        irisGrad.addColorStop(1, '#3a220d');
        ctx.fillStyle = irisGrad;
        ctx.fillRect(-10, -10, 20, 20);

        // Vertical-ish pupil
        ctx.fillStyle = '#0d0f12';
        ctx.beginPath();
        ctx.ellipse(-0.5, -0.5, 2.2, 4.8, 0, 0, Math.PI * 2);
        ctx.fill();

        // Top eyelash shadow inside eye
        ctx.fillStyle = 'rgba(15, 20, 30, 0.45)';
        ctx.fillRect(-10, -8, 20, 5);
        ctx.restore();

        // Crisp specular catchlights (sky reflection)
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.beginPath();
        ctx.ellipse(2, -2.5, 2.2, 1.4, -0.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(235, 245, 255, 0.7)';
        ctx.beginPath();
        ctx.arc(-3, 1.5, 0.9, 0, Math.PI * 2);
        ctx.fill();

        // Subtle fur overlapping the eye rim
        for (let i = 0; i < 45; i++) {
            const x = randRange(-11, 10);
            const isTop = rand() > 0.3;
            const y = isTop ? -5 + Math.abs(x)*0.2 : 4 - Math.abs(x)*0.15;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + randRange(-2, 2), y + (isTop ? -3 : 3));
            ctx.strokeStyle = isTop ? 'rgba(245, 248, 252, 0.8)' : 'rgba(200, 210, 222, 0.7)';
            ctx.lineWidth = 0.7;
            ctx.stroke();
        }

        ctx.restore();
    }

    // Left eye (slightly foreshortened)
    drawFoxEye(164, 216, 0.88, 0.12);
    // Right eye
    drawFoxEye(206, 213, 1.0, -0.14);

    // Black button nose
    ctx.save();
    ctx.translate(182, 241);
    ctx.rotate(-0.04);

    // Nose base
    const noseGrad = ctx.createRadialGradient(2, -3, 1, 0, 0, 12);
    noseGrad.addColorStop(0, '#4f5661');
    noseGrad.addColorStop(0.4, '#252930');
    noseGrad.addColorStop(1, '#111317');
    ctx.fillStyle = noseGrad;
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.bezierCurveTo(-6, 8, -11, 1, -10, -3);
    ctx.bezierCurveTo(-9, -7, 9, -7, 10, -3);
    ctx.bezierCurveTo(11, 1, 6, 8, 0, 8);
    ctx.fill();

    // Nostrils
    ctx.fillStyle = '#050608';
    ctx.beginPath();
    ctx.ellipse(-5, 0, 2.8, 1.5, 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(5, 0, 2.8, 1.5, -0.45, 0, Math.PI * 2);
    ctx.fill();

    // Wet nose texture/highlight
    ctx.fillStyle = 'rgba(230, 240, 255, 0.55)';
    ctx.beginPath();
    ctx.ellipse(1, -3.5, 4.5, 1.6, -0.05, 0, Math.PI * 2);
    ctx.fill();

    // Dark philtrum / mouth line
    ctx.strokeStyle = 'rgba(55, 62, 75, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.lineTo(0, 12);
    ctx.moveTo(-9, 14);
    ctx.quadraticCurveTo(0, 11, 10, 14);
    ctx.stroke();

    // Tiny white hairs overlapping top of nose bridge
    for (let i = -9; i <= 9; i += 1.2) {
        ctx.beginPath();
        ctx.moveTo(i, -6 + Math.abs(i)*0.15);
        ctx.lineTo(i + randRange(-1, 1), -3 + Math.abs(i)*0.15);
        ctx.strokeStyle = 'rgba(245, 250, 255, 0.85)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
    }
    ctx.restore();

    // Delicate Whiskers
    ctx.save();
    for (let side of [-1, 1]) {
        for (let i = 0; i < 9; i++) {
            const sx = 182 + side * randRange(8, 16);
            const sy = 242 + randRange(-2, 7);
            const len = randRange(35, 62);
            const ang = (side === -1 ? Math.PI * 0.92 : Math.PI * 0.08) + (i - 4) * 0.04 * side;

            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.quadraticCurveTo(
                sx + Math.cos(ang) * len * 0.5,
                sy + Math.sin(ang) * len * 0.3,
                sx + Math.cos(ang) * len,
                sy + Math.sin(ang) * len + 8
            );
            ctx.strokeStyle = `rgba(255, 255, 255, ${randRange(0.25, 0.65)})`;
            ctx.lineWidth = randRange(0.4, 0.9);
            ctx.stroke();
        }
    }
    ctx.restore();


    // 5H. THE MAGNIFICENT WINTER TAIL (Curled around the front)
    // We build the tail along a curved spine from the right hip sweeping left across the paws
    const tailSpine = [
        { x: 375, y: 350, rx: 40, ry: 36 },
        { x: 355, y: 382, rx: 46, ry: 42 },
        { x: 315, y: 402, rx: 52, ry: 44 },
        { x: 265, y: 410, rx: 52, ry: 43 },
        { x: 215, y: 406, rx: 46, ry: 38 },
        { x: 175, y: 396, rx: 35, ry: 30 }
    ];

    // Shadow cast by the tail onto the fox's body/paws
    ctx.save();
    ctx.filter = 'blur(6px)';
    ctx.fillStyle = 'rgba(135, 155, 180, 0.55)';
    ctx.beginPath();
    ctx.ellipse(270, 385, 115, 25, 0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Base undercoat for tail
    ctx.save();
    ctx.fillStyle = '#cddbe9';
    for (const seg of tailSpine) {
        ctx.beginPath();
        ctx.ellipse(seg.x, seg.y, seg.rx * 0.85, seg.ry * 0.85, 0, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();

    // Render ultra-fluffy long guard hairs along the tail segments
    tailSpine.forEach((seg, idx) => {
        const nextSeg = tailSpine[Math.min(idx + 1, tailSpine.length - 1)];
        const prevSeg = tailSpine[Math.max(idx - 1, 0)];
        const spineAngle = Math.atan2(nextSeg.y - prevSeg.y, nextSeg.x - prevSeg.x);

        const isTip = idx >= tailSpine.length - 2;

        drawFurLayer({
            cx: seg.x, cy: seg.y, rx: seg.rx, ry: seg.ry, rotation: 0,
            count: 2600,
            lengthMin: 24, lengthMax: 48,
            widthMin: 0.6, widthMax: 1.8,
            curveMin: -0.35, curveMax: 0.35,
            distPower: 0.42,
            angleFunc: (nx, ny) => {
                // Fur sprays outward from spine, sweeping toward the tail tip
                const outAngle = Math.atan2(ny, nx);
                // Blend outward radial direction with the spine flow direction
                const diff = Math.atan2(Math.sin(outAngle - spineAngle), Math.cos(outAngle - spineAngle));
                return spineAngle + diff * 0.65 + randRange(-0.3, 0.3);
            },
            colorFunc: (nx, ny, r) => {
                // Pure bright white on the tail tip, slightly shaded underside
                const tipBoost = isTip ? 12 : 2;
                return getFoxFurColor(nx * 0.5, ny, r, tipBoost, 1.15);
            }
        });
    });

    // Extra fine wispy guard hairs on the top rim of back and tail (rim lighting effect)
    for (let i = 0; i < 600; i++) {
        const t = rand();
        let x, y, ang;
        if (t < 0.5) {
            // Back rim
            const a = randRange(-Math.PI * 0.45, Math.PI * 0.15);
            x = 295 + Math.cos(a) * 95;
            y = 325 + Math.sin(a) * 78;
            ang = a + randRange(0.1, 0.5);
        } else {
            // Top of tail curve
            const bx = randRange(165, 360);
            x = bx;
            y = 372 + Math.sin((bx - 160) * 0.015) * 15 + randRange(-8, 8);
            ang = Math.PI + randRange(-0.4, 0.4);
        }
        const len = randRange(18, 35);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + Math.cos(ang)*len*0.5, y - 5, x + Math.cos(ang)*len, y + Math.sin(ang)*len);
        ctx.strokeStyle = `rgba(255, 255, 255, ${randRange(0.5, 0.9)})`;
        ctx.lineWidth = randRange(0.4, 1.0);
        ctx.stroke();
    }


    // --- 6. FOREGROUND SNOW BANK & SPARKLES ---
    // Overlapping snow mound at the bottom so the fox is nestled into the drift
    ctx.save();
    const fgSnowGrad = ctx.createLinearGradient(0, 410, 0, 512);
    fgSnowGrad.addColorStop(0, '#f4f8fc');
    fgSnowGrad.addColorStop(0.3, '#e5eef7');
    fgSnowGrad.addColorStop(1, '#c8d8e8');
    ctx.fillStyle = fgSnowGrad;
    ctx.beginPath();
    ctx.moveTo(-20, 430);
    ctx.bezierCurveTo(120, 395, 220, 445, 360, 415);
    ctx.bezierCurveTo(440, 400, 490, 420, 532, 410);
    ctx.lineTo(532, 532);
    ctx.lineTo(-20, 532);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Soft snow texture along the foreground crest (blending tail into snow)
    for (let i = 0; i < 1800; i++) {
        const x = randRange(0, 512);
        const yBase = 420 + Math.sin(x * 0.018) * 14;
        const y = yBase + randRange(-15, 90);
        const w = randRange(4, 18);
        const h = randRange(2, 6);
        
        const isLit = rand() > 0.45;
        ctx.fillStyle = isLit 
            ? `rgba(255, 255, 255, ${randRange(0.2, 0.6)})` 
            : `rgba(195, 212, 230, ${randRange(0.15, 0.4)})`;
        ctx.beginPath();
        ctx.ellipse(x, y, w, h, randRange(-0.1, 0.1), 0, Math.PI * 2);
        ctx.fill();
    }

    // Crystalline snow sparkles in the foreground sunlight
    for (let i = 0; i < 180; i++) {
        const x = randRange(10, 502);
        const y = randRange(360, 505);
        const sz = randRange(0.6, 2.0);
        ctx.fillStyle = `rgba(255, 255, 255, ${randRange(0.6, 1.0)})`;
        ctx.beginPath();
        ctx.arc(x, y, sz, 0, Math.PI * 2);
        ctx.fill();
    }


    // --- 7. ATMOSPHERIC FALLING SNOW & BOKEH ---
    // Mid-plane crisp snowflakes (some clinging to fox fur)
    for (let i = 0; i < 220; i++) {
        const x = randRange(0, 512);
        const y = randRange(0, 512);
        const r = randRange(0.8, 2.6);
        const alpha = randRange(0.35, 0.85);

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    }

    // Tiny frost/snow specks resting on the fox's head and nose bridge
    for (let i = 0; i < 35; i++) {
        const x = randRange(155, 235);
        const y = randRange(175, 238);
        const r = randRange(0.6, 1.5);
        ctx.fillStyle = `rgba(255, 255, 255, ${randRange(0.7, 0.95)})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    }

    // Foreground out-of-focus bokeh snowflakes
    ctx.save();
    for (let i = 0; i < 38; i++) {
        const x = randRange(0, 512);
        const y = randRange(0, 512);
        const r = randRange(4, 16);
        const alpha = randRange(0.08, 0.28);

        const bokehGrad = ctx.createRadialGradient(x, y, 0, x, y, r);
        bokehGrad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
        bokehGrad.addColorStop(0.7, `rgba(245, 250, 255, ${alpha * 0.7})`);
        bokehGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = bokehGrad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();

    // --- 8. SUBTLE VIGNETTE & COLOR GRADING ---
    const vignette = ctx.createRadialGradient(256, 256, 180, 256, 256, 380);
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vignette.addColorStop(1, 'rgba(25, 45, 70, 0.22)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, 512, 512);
}