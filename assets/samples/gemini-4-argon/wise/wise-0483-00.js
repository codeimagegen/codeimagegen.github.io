async function render(stage) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    stage.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    // Deterministic PRNG for realistic, repeatable complexity
    let seed = 84729;
    function rand() {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
    }

    function randRange(min, max) {
        return min + rand() * (max - min);
    }

    // 1. Sky: Late autumn afternoon (moody slate blue to warm hazy gold)
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 240);
    skyGrad.addColorStop(0, '#3a4e63');
    skyGrad.addColorStop(0.35, '#6a7882');
    skyGrad.addColorStop(0.65, '#b89f82');
    skyGrad.addColorStop(0.85, '#dfae74');
    skyGrad.addColorStop(1, '#f7cf86');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, 512, 240);

    // 2. Soft Autumn Clouds
    ctx.save();
    for (let i = 0; i < 180; i++) {
        const x = rand() * 560 - 20;
        const y = rand() * 160;
        const r = randRange(15, 75);
        
        const cloudGrad = ctx.createRadialGradient(x, y, 0, x, y, r);
        const isWarm = y > 90 && Math.abs(x - 360) < 200;
        const col = isWarm ? '250, 210, 175' : '155, 165, 180';
        const alpha = randRange(0.02, 0.08);
        
        cloudGrad.addColorStop(0, `rgba(${col}, ${alpha})`);
        cloudGrad.addColorStop(1, `rgba(${col}, 0)`);
        
        ctx.fillStyle = cloudGrad;
        ctx.beginPath();
        ctx.ellipse(x, y, r * 2.5, r * 0.5, randRange(-0.08, 0.08), 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();

    // 3. Low Sun
    const sunX = 360;
    const sunY = 185;
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 2, sunX, sunY, 180);
    sunGlow.addColorStop(0, 'rgba(255, 250, 230, 0.9)');
    sunGlow.addColorStop(0.15, 'rgba(255, 220, 150, 0.5)');
    sunGlow.addColorStop(0.5, 'rgba(235, 165, 95, 0.15)');
    sunGlow.addColorStop(1, 'rgba(235, 165, 95, 0)');
    ctx.fillStyle = sunGlow;
    ctx.fillRect(0, 0, 512, 260);

    // 4. Distant Rolling Hills
    ctx.fillStyle = '#827169';
    ctx.beginPath();
    ctx.moveTo(0, 240);
    for (let x = 0; x <= 512; x += 8) {
        const y = 208 + Math.sin(x * 0.008) * 10 + Math.cos(x * 0.022) * 5;
        ctx.lineTo(x, y);
    }
    ctx.lineTo(512, 240);
    ctx.fill();

    // 5. Distant Autumn Treeline (bare branches & late rust/russet foliage)
    const treeColors = ['#4a3228', '#6e3f26', '#8c5327', '#54433a', '#9e6324', '#3b2d26'];
    for (let x = 0; x < 512; x += 1.5) {
        const hillY = 212 + Math.sin(x * 0.008) * 10 + Math.cos(x * 0.022) * 5;
        if (rand() > 0.25) continue;
        
        const treeH = randRange(6, 26) * (0.4 + 0.6 * Math.sin(x * 0.03 + 1));
        if (treeH < 5) continue;

        // Sunlit mist attenuation near the sun
        const distFromSun = Math.abs(x - sunX);
        const hazeFactor = Math.max(0, 1 - distFromSun / 200);

        // Foliage clusters
        const clusters = Math.floor(randRange(2, 5));
        for (let c = 0; c < clusters; c++) {
            ctx.fillStyle = treeColors[Math.floor(rand() * treeColors.length)];
            ctx.beginPath();
            ctx.arc(
                x + randRange(-4, 4),
                hillY - treeH * randRange(0.3, 0.9),
                randRange(2, 6),
                0, Math.PI * 2
            );
            ctx.fill();

            if (hazeFactor > 0.2) {
                ctx.fillStyle = `rgba(240, 190, 120, ${hazeFactor * 0.35})`;
                ctx.fill();
            }
        }

        // Bare trunks/branches
        ctx.strokeStyle = '#2d221e';
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(x, hillY);
        ctx.lineTo(x + randRange(-2, 2), hillY - treeH);
        ctx.stroke();
    }

    // Horizon mist
    const mistGrad = ctx.createLinearGradient(0, 195, 0, 235);
    mistGrad.addColorStop(0, 'rgba(245, 205, 145, 0)');
    mistGrad.addColorStop(0.5, 'rgba(245, 205, 145, 0.35)');
    mistGrad.addColorStop(1, 'rgba(190, 145, 95, 0)');
    ctx.fillStyle = mistGrad;
    ctx.fillRect(0, 195, 512, 40);

    // 6. Field Base Gradient (Dark soil and deep shadows of late autumn)
    const fieldGrad = ctx.createLinearGradient(0, 215, 0, 512);
    fieldGrad.addColorStop(0, '#c29353');
    fieldGrad.addColorStop(0.15, '#966b34');
    fieldGrad.addColorStop(0.45, '#593b18');
    fieldGrad.addColorStop(1, '#261707');
    ctx.fillStyle = fieldGrad;
    ctx.fillRect(0, 215, 512, 297);

    // 7. Distant Field Texture (Thousands of tiny strokes for depth & wind waves)
    for (let y = 215; y < 350; y += 1.2) {
        const p = (y - 215) / 135; // 0 to 1
        const count = Math.floor(140 * (1 - p * 0.4));
        for (let i = 0; i < count; i++) {
            const x = rand() * 512;
            const wave = Math.sin(x * 0.025 + y * 0.08);
            const h = 3 + p * 18;
            const lean = (wave + 0.5) * (2 + p * 6);

            const l = 38 + p * 12 + wave * 10 + randRange(-6, 6);
            const hue = 34 + randRange(-5, 6);
            ctx.strokeStyle = `hsl(${hue}, ${55 + wave * 10}%, ${l}%)`;
            ctx.lineWidth = 0.6 + p * 1.0;

            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + lean, y - h);
            ctx.stroke();
        }
    }

    // 8. Detailed Wheat Stalk Generator (Midground to Foreground)
    function drawWheatStalk(bx, by, scale, windAngle, colorVariant, isBacklit) {
        const h = (105 + randRange(-15, 20)) * scale;
        // Wind pushes mainly to the right, heavy ripe heads droop
        const bendX = Math.sin(windAngle) * h * 0.55;
        const headDroopX = bendX + (22 + randRange(-4, 8)) * scale;
        const headY = by - h * (0.82 + randRange(-0.05, 0.05));

        const cpX = bx + bendX * 0.35;
        const cpY = by - h * 0.55;

        // Late autumn palette: weathered bronze, dry straw, ochre, sunlit gold
        const hue = 33 + colorVariant * 9;
        const sat = 48 + colorVariant * 20;
        const light = 26 + colorVariant * 24 + (isBacklit ? 14 : 0);

        // Main Culm (Stem)
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(cpX, cpY, bx + headDroopX, headY);
        ctx.strokeStyle = `hsl(${hue}, ${sat}%, ${light}%)`;
        ctx.lineWidth = Math.max(0.5, 1.7 * scale);
        ctx.lineCap = 'round';
        ctx.stroke();

        // Stem Nodes (dark joints characteristic of mature wheat)
        if (scale > 0.35) {
            for (const nt of [0.35, 0.65]) {
                const invT = 1 - nt;
                const nx = invT * invT * bx + 2 * invT * nt * cpX + nt * nt * (bx + headDroopX);
                const ny = invT * invT * by + 2 * invT * nt * cpY + nt * nt * headY;
                ctx.fillStyle = `hsl(${hue - 5}, ${sat}%, ${Math.max(10, light - 18)}%)`;
                ctx.beginPath();
                ctx.arc(nx, ny, 1.2 * scale, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Dry, Crispy Flag Leaves
        const numLeaves = scale > 0.45 ? 2 : 1;
        for (let l = 0; l < numLeaves; l++) {
            const t = 0.3 + l * 0.3 + randRange(-0.05, 0.05);
            const invT = 1 - t;
            const lx = invT * invT * bx + 2 * invT * t * cpX + t * t * (bx + headDroopX);
            const ly = invT * invT * by + 2 * invT * t * cpY + t * t * headY;

            const leafDir = (rand() > 0.35 ? 1 : -1);
            const leafLen = randRange(18, 38) * scale;
            const curlY = randRange(6, 22) * scale;

            ctx.beginPath();
            ctx.moveTo(lx, ly);
            ctx.quadraticCurveTo(
                lx + leafLen * 0.5 * leafDir,
                ly - 5 * scale,
                lx + leafLen * leafDir,
                ly + curlY
            );
            ctx.strokeStyle = `hsl(${hue - 4}, ${sat - 12}%, ${light - 6}%)`;
            ctx.lineWidth = Math.max(0.4, 1.3 * scale);
            ctx.stroke();
        }

        // Wheat Ear (Spike)
        const tangentX = (bx + headDroopX) - cpX;
        const tangentY = headY - cpY;
        // Heavy autumn heads droop slightly more than the stem angle
        const headAngle = Math.atan2(tangentY, tangentX) + randRange(0.08, 0.28);

        ctx.save();
        ctx.translate(bx + headDroopX, headY);
        ctx.rotate(headAngle);

        const earLen = (26 + randRange(-4, 6)) * scale;
        const numSpikelets = Math.max(4, Math.floor(8 + scale * 5));
        const step = earLen / numSpikelets;

        // Awns (Bristles / Whiskers) - drawn first so grains sit on top
        // Backlighting makes the fine awns glow brightly
        ctx.strokeStyle = isBacklit
            ? `hsla(46, 95%, 82%, ${0.45 + scale * 0.25})`
            : `hsla(${hue + 5}, ${sat}%, ${light + 18}%, 0.45)`;
        ctx.lineWidth = Math.max(0.25, 0.45 * scale);
        ctx.beginPath();
        for (let s = 1; s < numSpikelets; s++) {
            const sx = s * step;
            const spread = (1 - s / numSpikelets * 0.5) * 2.5 * scale;
            const awnLen = (15 + randRange(-3, 5)) * scale;

            // Left awn
            ctx.moveTo(sx, -spread);
            ctx.lineTo(sx + awnLen, -spread - randRange(1, 5) * scale);
            // Right awn
            ctx.moveTo(sx, spread);
            ctx.lineTo(sx + awnLen, spread + randRange(1, 5) * scale);
        }
        ctx.stroke();

        // Individual Spikelets (Grains)
        for (let s = 0; s < numSpikelets; s++) {
            const prog = s / numSpikelets;
            const sx = s * step;
            const profile = Math.sin(prog * Math.PI * 0.85 + 0.15); // tapered shape
            const gw = 3.2 * scale * (0.65 + 0.35 * profile);
            const gh = 1.65 * scale * (0.65 + 0.35 * profile);
            const offset = 1.3 * scale * profile;

            for (const side of [-1, 1]) {
                const gy = side * offset;
                const gRot = side * 0.38;

                // Grain dark base/shadow (glume underside)
                ctx.fillStyle = `hsl(${hue - 8}, ${sat}%, ${Math.max(12, light - 16)}%)`;
                ctx.beginPath();
                ctx.ellipse(sx - 0.5 * scale, gy, gw, gh, gRot, 0, Math.PI * 2);
                ctx.fill();

                // Main grain body
                const grainLight = light + (side === -1 ? 8 : -2) + randRange(-4, 4);
                ctx.fillStyle = `hsl(${hue + 2}, ${sat + 6}%, ${grainLight}%)`;
                ctx.beginPath();
                ctx.ellipse(sx, gy, gw * 0.9, gh * 0.88, gRot, 0, Math.PI * 2);
                ctx.fill();

                // Sunlit rim highlight on top grains
                if (isBacklit && side === -1 && scale > 0.4) {
                    ctx.fillStyle = `hsla(48, 100%, 86%, 0.7)`;
                    ctx.beginPath();
                    ctx.ellipse(sx + 0.3 * scale, gy - 0.3 * scale, gw * 0.55, gh * 0.4, gRot, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        }

        ctx.restore();
    }

    // 9. Render Layered Wheat Stalks (Back to Front using painter's algorithm)
    const totalStalks = 2300;
    for (let i = 0; i < totalStalks; i++) {
        // Non-linear distribution for perspective
        const p = Math.pow(i / totalStalks, 1.65);
        const by = 242 + p * 335; // Extend below 512 so foreground stalks rise into frame
        const bx = randRange(-50, 562);

        const scale = 0.16 + p * 1.18;

        // Cohesive wind gusts across the field
        const windWave = Math.sin(bx * 0.012 + by * 0.025) * 0.22 + Math.cos(bx * 0.03) * 0.08;
        const windAngle = 0.28 + windWave + randRange(-0.1, 0.1);

        // Color variation: patches of older dark bronze vs golden straw
        const patch = Math.sin(bx * 0.018 - by * 0.02) * 0.25;
        let colorVar = randRange(0.1, 0.85) + patch;
        // Foreground stalks have higher contrast (some deep shadow, some bright)
        if (p > 0.7 && rand() < 0.3) colorVar *= 0.45;
        colorVar = Math.max(0.05, Math.min(1, colorVar));

        // Backlighting is strongest aligned with the low sun
        const sunProximity = Math.max(0, 1 - Math.abs(bx - sunX) / 220);
        const isBacklit = rand() < (0.25 + sunProximity * 0.55);

        drawWheatStalk(bx, by, scale, windAngle, colorVar, isBacklit);
    }

    // 10. Floating Autumn Chaff / Dust Motes Caught in Low Sunlight
    ctx.save();
    for (let i = 0; i < 95; i++) {
        const mx = randRange(80, 500);
        const my = randRange(160, 490);
        const mr = randRange(0.5, 1.8);
        const sunProx = Math.max(0, 1 - Math.hypot(mx - sunX, my - sunY) / 320);

        ctx.fillStyle = `rgba(255, 235, 180, ${randRange(0.15, 0.55) * (0.3 + sunProx * 0.7)})`;
        ctx.beginPath();
        ctx.ellipse(mx, my, mr * 1.8, mr * 0.7, randRange(-0.5, 0.5), 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();

    // 11. Atmospheric Sun Wash & Golden Hour Glaze
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const sunWash = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY + 40, 380);
    sunWash.addColorStop(0, 'rgba(255, 210, 135, 0.32)');
    sunWash.addColorStop(0.4, 'rgba(230, 145, 65, 0.14)');
    sunWash.addColorStop(1, 'rgba(180, 90, 30, 0)');
    ctx.fillStyle = sunWash;
    ctx.fillRect(0, 0, 512, 512);
    ctx.restore();

    // 12. Subtle Late-Autumn Vignette for Depth
    const vignette = ctx.createRadialGradient(256, 240, 180, 256, 256, 390);
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vignette.addColorStop(0.7, 'rgba(20, 12, 5, 0.08)');
    vignette.addColorStop(1, 'rgba(15, 8, 2, 0.42)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, 512, 512);
}