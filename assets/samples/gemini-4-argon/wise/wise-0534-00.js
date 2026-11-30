async function render(stage) {
    const width = 512;
    const height = 512;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    canvas.style.display = 'block';
    stage.appendChild(canvas);

    const ctx = canvas.getContext('2d');

    // Deterministic Pseudo-Random Number Generator
    let seed = 937485;
    function rand() {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
    }

    function randRange(min, max) {
        return min + rand() * (max - min);
    }

    function hsl(h, s, l, a = 1) {
        return `hsla(${h}, ${s}%, ${l}%, ${a})`;
    }

    // --- 1. SKY & SUN ---
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 260);
    skyGrad.addColorStop(0, '#5a3b5c');   // Twilight purple
    skyGrad.addColorStop(0.35, '#a8474b'); // Crimson sunset
    skyGrad.addColorStop(0.7, '#e87a3c');  // Bright orange
    skyGrad.addColorStop(1, '#ffcf6b');    // Golden horizon
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, 260);

    // Sun Glow
    const sunX = 150;
    const sunY = 170;
    const sunGrad = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 180);
    sunGrad.addColorStop(0, 'rgba(255, 250, 220, 1)');
    sunGrad.addColorStop(0.2, 'rgba(255, 210, 110, 0.8)');
    sunGrad.addColorStop(0.5, 'rgba(255, 140, 50, 0.3)');
    sunGrad.addColorStop(1, 'rgba(255, 100, 50, 0)');
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, width, 260);

    // Wispy Clouds
    for (let i = 0; i < 40; i++) {
        const cx = randRange(0, width);
        const cy = randRange(20, 150);
        const cw = randRange(60, 200);
        const ch = randRange(5, 20);
        
        const cloudGrad = ctx.createRadialGradient(cx, cy, 1, cx, cy, cw / 2);
        const alpha = randRange(0.05, 0.15);
        cloudGrad.addColorStop(0, `rgba(255, 190, 150, ${alpha})`);
        cloudGrad.addColorStop(1, 'rgba(255, 150, 120, 0)');
        
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, ch / (cw / 2));
        ctx.fillStyle = cloudGrad;
        ctx.beginPath();
        ctx.arc(0, 0, cw / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    // --- 2. DISTANT HILLS & TREELINE ---
    // Far ridge
    ctx.fillStyle = '#733f4d';
    ctx.beginPath();
    ctx.moveTo(0, 200);
    for (let x = 0; x <= width; x += 20) {
        ctx.lineTo(x, 185 + Math.sin(x * 0.01) * 12 + Math.cos(x * 0.03) * 5);
    }
    ctx.lineTo(width, 260);
    ctx.lineTo(0, 260);
    ctx.fill();

    // Background Autumn Forest (Out of focus look)
    for (let i = 0; i < 400; i++) {
        const tx = randRange(-20, width + 20);
        const ty = randRange(160, 210);
        const radius = randRange(10, 35);
        // Distance haze makes lower trees darker, higher ones more washed out
        const hue = randRange(5, 45);
        const sat = randRange(50, 85);
        const light = randRange(20, 55);
        
        const treeGrad = ctx.createRadialGradient(tx - radius*0.2, ty - radius*0.2, 2, tx, ty, radius);
        treeGrad.addColorStop(0, hsl(hue + 10, sat, light + 15, 0.9));
        treeGrad.addColorStop(0.6, hsl(hue, sat, light, 0.9));
        treeGrad.addColorStop(1, hsl(hue - 10, sat, light - 15, 0));
        
        ctx.fillStyle = treeGrad;
        ctx.beginPath();
        ctx.arc(tx, ty, radius, 0, Math.PI * 2);
        ctx.fill();
    }

    // Tree Trunks in mid-background
    ctx.strokeStyle = '#3a201c';
    for (let i = 0; i < 40; i++) {
        const tx = randRange(0, width);
        const ty = randRange(190, 215);
        ctx.lineWidth = randRange(1, 3);
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(tx + randRange(-3, 3), ty - randRange(15, 40));
        ctx.stroke();
    }

    // Mist layer at the base of the trees
    const mistGrad = ctx.createLinearGradient(0, 170, 0, 230);
    mistGrad.addColorStop(0, 'rgba(255, 200, 140, 0)');
    mistGrad.addColorStop(0.5, 'rgba(255, 200, 140, 0.35)');
    mistGrad.addColorStop(1, 'rgba(255, 200, 140, 0)');
    ctx.fillStyle = mistGrad;
    ctx.fillRect(0, 170, width, 60);

    // --- 3. THE BARN & SILO (Midground) ---
    function drawBarn(bx, by, scale) {
        ctx.save();
        ctx.translate(bx, by);
        ctx.scale(scale, scale);

        // Silo
        const siloGrad = ctx.createLinearGradient(-75, 0, -45, 0);
        siloGrad.addColorStop(0, '#a38c81');
        siloGrad.addColorStop(0.3, '#cfbbae');
        siloGrad.addColorStop(1, '#59423c');
        ctx.fillStyle = siloGrad;
        ctx.fillRect(-75, -80, 30, 80);
        
        // Silo dome
        ctx.beginPath();
        ctx.arc(-60, -80, 15, Math.PI, 0);
        ctx.fill();

        // Main Barn Body (Shadowed side)
        ctx.fillStyle = '#4a1714';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(60, 0);
        ctx.lineTo(60, -45);
        ctx.lineTo(0, -45);
        ctx.fill();

        // Main Barn Front (Gambrel shape, lit from left)
        const barnFrontGrad = ctx.createLinearGradient(-50, -60, 10, 0);
        barnFrontGrad.addColorStop(0, '#9e2a22');
        barnFrontGrad.addColorStop(1, '#631813');
        ctx.fillStyle = barnFrontGrad;
        ctx.beginPath();
        ctx.moveTo(-50, 0);
        ctx.lineTo(10, 0);
        ctx.lineTo(10, -45);
        ctx.lineTo(0, -75);
        ctx.lineTo(-20, -90);
        ctx.lineTo(-40, -75);
        ctx.lineTo(-50, -45);
        ctx.closePath();
        ctx.fill();

        // Roof (Right side sloping back)
        ctx.fillStyle = '#2e2423';
        ctx.beginPath();
        ctx.moveTo(-20, -90);
        ctx.lineTo(40, -85);
        ctx.lineTo(60, -68);
        ctx.lineTo(65, -42);
        ctx.lineTo(10, -45);
        ctx.lineTo(0, -75);
        ctx.closePath();
        ctx.fill();

        // Roof Trim (Sunlit edge)
        ctx.strokeStyle = '#ffbd87';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-52, -44);
        ctx.lineTo(-40, -75);
        ctx.lineTo(-20, -90);
        ctx.lineTo(0, -75);
        ctx.lineTo(12, -44);
        ctx.stroke();

        // Barn Doors & Windows (White trim)
        ctx.strokeStyle = '#d4c5b9';
        ctx.lineWidth = 2;
        ctx.strokeRect(-35, -35, 30, 35);
        ctx.beginPath();
        ctx.moveTo(-35, -35);
        ctx.lineTo(-5, 0);
        ctx.moveTo(-5, -35);
        ctx.lineTo(-35, 0);
        ctx.moveTo(-20, -35);
        ctx.lineTo(-20, 0);
        ctx.stroke();

        // Hayloft opening
        ctx.fillStyle = '#1f0d0c';
        ctx.fillRect(-27, -68, 14, 18);
        ctx.strokeRect(-27, -68, 14, 18);

        ctx.restore();
    }
    drawBarn(390, 210, 0.75);


    // --- 4. GROUND & PATCH BASE ---
    const groundGrad = ctx.createLinearGradient(0, 200, 0, height);
    groundGrad.addColorStop(0, '#784d27');   // Distant warm field
    groundGrad.addColorStop(0.2, '#543518'); // Midground dirt
    groundGrad.addColorStop(0.6, '#38220f'); // Foreground rich soil
    groundGrad.addColorStop(1, '#1f1207');   // Deep foreground shadow
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, 200, width, height - 200);

    // Soil and Grass Texture (Rows/Mounds)
    for (let y = 202; y < height; y += 2) {
        const progress = (y - 200) / (height - 200);
        const count = Math.floor(30 * (1 - progress * 0.5));
        for (let i = 0; i < count; i++) {
            const x = randRange(-20, width + 20);
            const w = randRange(10, 50) * (progress + 0.2);
            const h = randRange(2, 8) * (progress + 0.2);
            
            const isLight = rand() > 0.6;
            ctx.fillStyle = isLight 
                ? `rgba(160, 105, 45, ${randRange(0.05, 0.15)})` 
                : `rgba(25, 12, 5, ${randRange(0.1, 0.25)})`;
            
            ctx.beginPath();
            ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Wooden Fence in Midground
    function drawFence() {
        const startY = 225;
        const posts = 14;
        let prevX = -20;
        let prevY = startY;

        for (let i = 0; i <= posts; i++) {
            const px = i * (width / posts) + randRange(-5, 5);
            const py = startY + Math.sin(i * 0.5) * 8 + (i * 0.8);
            const postH = 22;

            // Rails
            if (i > 0) {
                ctx.strokeStyle = '#3d2b22';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(prevX, prevY - postH * 0.75);
                ctx.lineTo(px, py - postH * 0.75);
                ctx.moveTo(prevX, prevY - postH * 0.35);
                ctx.lineTo(px, py - postH * 0.35);
                ctx.stroke();

                // Top highlight on rails
                ctx.strokeStyle = '#8c6244';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(prevX, prevY - postH * 0.75 - 1.5);
                ctx.lineTo(px, py - postH * 0.75 - 1.5);
                ctx.stroke();
            }

            // Post shadow
            ctx.fillStyle = 'rgba(20, 10, 5, 0.4)';
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(px + 25, py + 5);
            ctx.lineTo(px + 22, py + 7);
            ctx.lineTo(px - 2, py);
            ctx.fill();

            // Post
            ctx.fillStyle = '#33221a';
            const tilt = randRange(-2, 2);
            ctx.beginPath();
            ctx.moveTo(px - 2, py);
            ctx.lineTo(px + 2, py);
            ctx.lineTo(px + 2 + tilt, py - postH);
            ctx.lineTo(px - 2 + tilt, py - postH);
            ctx.fill();

            // Sunlit left edge of post
            ctx.fillStyle = '#9e6b43';
            ctx.beginPath();
            ctx.moveTo(px - 2, py);
            ctx.lineTo(px - 0.5, py);
            ctx.lineTo(px - 0.5 + tilt, py - postH);
            ctx.lineTo(px - 2 + tilt, py - postH);
            ctx.fill();

            prevX = px + tilt;
            prevY = py;
        }
    }
    drawFence();


    // --- 5. COMPONENT DRAWING FUNCTIONS ---

    function drawLeaf(x, y, scale, angle, hue, sat, light) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.scale(scale, scale);

        ctx.fillStyle = hsl(hue, sat, light);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-5, -3, -8, -8, -3, -10);
        ctx.lineTo(-5, -14);
        ctx.lineTo(-1, -12);
        ctx.lineTo(0, -17);
        ctx.lineTo(1, -12);
        ctx.lineTo(5, -14);
        ctx.lineTo(3, -10);
        ctx.bezierCurveTo(8, -8, 5, -3, 0, 0);
        ctx.fill();

        // Leaf vein/highlight
        ctx.strokeStyle = hsl(hue + 10, sat, light + 20, 0.5);
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -14);
        ctx.stroke();

        ctx.restore();
    }

    function drawVineLeaf(x, y, scale) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(randRange(-0.5, 0.5));
        ctx.scale(scale, scale);

        const hue = randRange(70, 115); // Olive to deep green
        const sat = randRange(30, 55);
        const light = randRange(18, 32);

        // Shadow
        ctx.fillStyle = 'rgba(10, 5, 0, 0.5)';
        ctx.beginPath();
        ctx.arc(2, 4, 12, 0, Math.PI * 2);
        ctx.fill();

        // Lobed Pumpkin Leaf
        const grad = ctx.createRadialGradient(-3, -3, 2, 0, 0, 15);
        grad.addColorStop(0, hsl(hue - 10, sat + 10, light + 12));
        grad.addColorStop(1, hsl(hue, sat, light - 5));
        ctx.fillStyle = grad;

        ctx.beginPath();
        ctx.moveTo(0, 5);
        ctx.bezierCurveTo(-10, 10, -18, 0, -12, -8);
        ctx.bezierCurveTo(-15, -15, -5, -18, 0, -22);
        ctx.bezierCurveTo(5, -18, 15, -15, 12, -8);
        ctx.bezierCurveTo(18, 0, 10, 10, 0, 5);
        ctx.fill();

        // Veins
        ctx.strokeStyle = hsl(hue - 15, sat, light + 20, 0.4);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, 3);
        ctx.lineTo(0, -18);
        ctx.moveTo(0, -3);
        ctx.lineTo(-9, -8);
        ctx.moveTo(0, -3);
        ctx.lineTo(9, -8);
        ctx.stroke();

        ctx.restore();
    }

    function drawGrassClump(x, y, scale) {
        const blades = Math.floor(randRange(5, 12));
        for (let i = 0; i < blades; i++) {
            const h = randRange(15, 35) * scale;
            const lean = randRange(-20, 20) * scale;
            const hue = randRange(32, 55);
            const light = randRange(25, 55);

            ctx.strokeStyle = hsl(hue, 50, light, 0.85);
            ctx.lineWidth = randRange(1, 2.2) * scale;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(x + randRange(-5, 5) * scale, y);
            ctx.quadraticCurveTo(x + lean * 0.3, y - h * 0.6, x + lean, y - h);
            ctx.stroke();
        }
    }

    function drawCornStalks(x, y, scale) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);

        const stalks = 12;
        for (let i = 0; i < stalks; i++) {
            const sx = randRange(-15, 15);
            const topX = sx + randRange(-25, 25);
            const h = randRange(90, 130);
            const hue = randRange(35, 48);
            const light = randRange(30, 55);

            // Stalk
            ctx.strokeStyle = hsl(hue, 55, light);
            ctx.lineWidth = randRange(2, 4);
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.quadraticCurveTo(sx * 0.5, -h * 0.5, topX, -h);
            ctx.stroke();

            // Drooping dry leaves
            for (let l = 0.3; l < 0.9; l += 0.2) {
                const lx = sx * (1 - l) + topX * l;
                const ly = -h * l;
                const dir = rand() > 0.5 ? 1 : -1;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(lx, ly);
                ctx.quadraticCurveTo(lx + 15 * dir, ly - 5, lx + 25 * dir, ly + 15);
                ctx.stroke();
            }
        }
        // Twine binding
        ctx.strokeStyle = '#3d2713';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-12, -55);
        ctx.lineTo(12, -55);
        ctx.stroke();

        ctx.restore();
    }

    function drawPumpkin(p) {
        ctx.save();
        ctx.translate(p.x, p.y);
        
        const rx = p.w / 2;
        const ry = p.h / 2;

        // 1. Cast Shadow on Ground (Longer to the right, away from sun)
        const shadowGrad = ctx.createRadialGradient(rx * 0.3, ry * 0.85, rx * 0.1, rx * 0.4, ry * 0.85, rx * 1.4);
        shadowGrad.addColorStop(0, 'rgba(10, 4, 0, 0.85)');
        shadowGrad.addColorStop(0.5, 'rgba(20, 8, 2, 0.5)');
        shadowGrad.addColorStop(1, 'rgba(20, 8, 2, 0)');
        
        ctx.fillStyle = shadowGrad;
        ctx.beginPath();
        ctx.ellipse(rx * 0.4, ry * 0.85, rx * 1.4, ry * 0.4, 0.05, 0, Math.PI * 2);
        ctx.fill();

        ctx.rotate(p.tilt);

        // 2. Back Stem Base / Rear Ribs (Slightly visible at the top dip)
        for (let i = -2; i <= 2; i++) {
            const norm = i * 0.35;
            ctx.fillStyle = hsl(p.hue - 8, p.sat - 10, p.light - 18);
            ctx.beginPath();
            ctx.ellipse(norm * rx * 0.6, -ry * 0.78, rx * 0.25, ry * 0.2, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        // 3. Draw Ribs from Outside -> Center (Painter's Algorithm)
        const numPairs = p.ribs; 
        const indices = [];
        for (let i = numPairs; i >= 1; i--) {
            indices.push(i);  // Right side (shadowed) first
            indices.push(-i); // Left side (sunlit)
        }
        indices.push(0); // Center rib last (closest to viewer)

        indices.forEach(idx => {
            const norm = idx / numPairs; // -1 to 1
            const absNorm = Math.abs(norm);

            // Geometry of this rib
            const cx = norm * rx * 0.78;
            // Outer ribs are slightly shorter and higher up at the base (3D curvature)
            const ribRx = rx * (0.38 - absNorm * 0.12);
            const ribRy = ry * (1.0 - absNorm * 0.07);
            const cy = -absNorm * ry * 0.05;
            const ribRot = -norm * 0.16; // Ribs curve inward toward stem and base

            // --- Dark Crease Shadow (Ambient Occlusion between ribs) ---
            ctx.save();
            ctx.fillStyle = hsl(p.hue - 15, p.sat, Math.max(5, p.light - 32), 0.7);
            ctx.beginPath();
            ctx.ellipse(cx + (norm > 0 ? -2 : 2), cy, ribRx * 1.04, ribRy * 1.01, ribRot, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            // --- Main Rib Body ---
            ctx.save();
            ctx.beginPath();
            ctx.ellipse(cx, cy, ribRx, ribRy, ribRot, 0, Math.PI * 2);
            ctx.clip(); // Clip lighting and textures to this specific rib

            // Lighting calculation (Sun is top-left: norm < 0 is brighter)
            const sunFactor = -norm; // +1 on left, -1 on right
            const localHue = p.hue + sunFactor * 6;
            const localLight = p.light + sunFactor * 12;

            const gradX = cx - ribRx * 0.35 + sunFactor * ribRx * 0.2;
            const gradY = cy - ribRy * 0.4;
            const ribGrad = ctx.createRadialGradient(gradX, gradY, ribRx * 0.05, cx, cy + ribRy * 0.2, ribRy * 1.3);

            ribGrad.addColorStop(0, hsl(localHue + 8, p.sat, Math.min(92, localLight + 24))); // Specular
            ribGrad.addColorStop(0.25, hsl(localHue + 2, p.sat, localLight + 8));             // Lit body
            ribGrad.addColorStop(0.7, hsl(localHue - 4, p.sat, localLight - 8));              // Core shadow
            ribGrad.addColorStop(0.92, hsl(localHue - 10, p.sat - 10, Math.max(8, localLight - 24))); // Dark bottom
            ribGrad.addColorStop(1, hsl(28, 55, Math.max(12, localLight - 14)));              // Soil bounce light

            ctx.fillStyle = ribGrad;
            ctx.fillRect(cx - ribRx * 1.5, cy - ribRy * 1.5, ribRx * 3, ribRy * 3);

            // Subtle organic mottling / warts / discoloration on larger pumpkins
            if (p.w > 40) {
                for (let m = 0; m < 6; m++) {
                    const mx = cx + randRange(-ribRx * 0.6, ribRx * 0.6);
                    const my = cy + randRange(-ribRy * 0.6, ribRy * 0.6);
                    const mr = randRange(1, ribRx * 0.25);
                    ctx.fillStyle = rand() > 0.5 
                        ? `rgba(255, 220, 150, 0.06)` 
                        : `rgba(80, 25, 0, 0.06)`;
                    ctx.beginPath();
                    ctx.arc(mx, my, mr, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            ctx.restore(); // Remove rib clip

            // Crease highlight edge (catches sunlight on the right side of the crease)
            if (idx > -numPairs) {
                ctx.strokeStyle = hsl(p.hue + 12, p.sat, Math.min(90, localLight + 20), 0.25);
                ctx.lineWidth = Math.max(0.5, rx * 0.02);
                ctx.beginPath();
                ctx.ellipse(cx, cy, ribRx * 0.96, ribRy * 0.96, ribRot, Math.PI * 0.7, Math.PI * 1.3);
                ctx.stroke();
            }
        });

        // 4. Golden Rim Light on the far Left Edge
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 235, 160, 0.55)';
        ctx.lineWidth = Math.max(1, rx * 0.04);
        ctx.beginPath();
        ctx.ellipse(-rx * 0.78, -ry * 0.05, rx * 0.26, ry * 0.93, 0.16, Math.PI * 0.65, Math.PI * 1.4);
        ctx.stroke();
        ctx.restore();

        // 5. Stem Pit Shadow
        const stemBaseY = -ry * 0.78;
        const pitGrad = ctx.createRadialGradient(0, stemBaseY, 1, 0, stemBaseY, rx * 0.35);
        pitGrad.addColorStop(0, 'rgba(25, 10, 0, 0.75)');
        pitGrad.addColorStop(1, 'rgba(25, 10, 0, 0)');
        ctx.fillStyle = pitGrad;
        ctx.beginPath();
        ctx.ellipse(0, stemBaseY, rx * 0.35, ry * 0.15, 0, 0, Math.PI * 2);
        ctx.fill();

        // 6. The Stem (Woody, ridged, curved)
        const stemW = rx * 0.22;
        const stemH = ry * randRange(0.45, 0.75);
        const bendX = p.stemCurve * rx * 0.5;
        const tipX = bendX;
        const tipY = stemBaseY - stemH;

        const stemGrad = ctx.createLinearGradient(-stemW, stemBaseY, stemW, stemBaseY);
        stemGrad.addColorStop(0, '#786b48');   // Sunlit left edge
        stemGrad.addColorStop(0.4, '#4f462d'); // Mid woody tone
        stemGrad.addColorStop(1, '#262013');   // Shadowed right edge

        ctx.fillStyle = stemGrad;
        ctx.beginPath();
        ctx.moveTo(-stemW, stemBaseY + ry * 0.04);
        ctx.quadraticCurveTo(-stemW * 0.4, stemBaseY - stemH * 0.6, tipX - stemW * 0.35, tipY);
        ctx.lineTo(tipX + stemW * 0.35, tipY + ry * 0.05);
        ctx.quadraticCurveTo(stemW * 0.5, stemBaseY - stemH * 0.5, stemW, stemBaseY + ry * 0.04);
        ctx.quadraticCurveTo(0, stemBaseY + ry * 0.12, -stemW, stemBaseY + ry * 0.04);
        ctx.fill();

        // Stem Fibrous Ridges
        ctx.strokeStyle = 'rgba(20, 15, 5, 0.5)';
        ctx.lineWidth = Math.max(0.5, rx * 0.015);
        for (let s = -0.6; s <= 0.6; s += 0.4) {
            ctx.beginPath();
            ctx.moveTo(stemW * s, stemBaseY + ry * 0.06);
            ctx.quadraticCurveTo(stemW * s * 0.3, stemBaseY - stemH * 0.5, tipX + stemW * s * 0.3, tipY + ry * 0.02);
            ctx.stroke();
        }

        // Cut Stem Tip
        ctx.fillStyle = '#9c8c67';
        ctx.strokeStyle = '#332b1a';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.ellipse(tipX, tipY + ry * 0.025, stemW * 0.36, stemW * 0.18, p.stemCurve * 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Curly Vine Tendril attached to larger pumpkins
        if (p.w > 45 && rand() > 0.3) {
            ctx.strokeStyle = '#4a5426';
            ctx.lineWidth = Math.max(1, rx * 0.025);
            ctx.beginPath();
            ctx.moveTo(stemW * 0.5, stemBaseY);
            let vx = stemW * 0.5;
            let vy = stemBaseY;
            const dir = rand() > 0.5 ? 1 : -1;
            for (let t = 0; t < 25; t++) {
                const angle = t * 0.5;
                vx += (dir * 1.2 + Math.cos(angle) * 2) * (rx / 40);
                vy += (0.8 + Math.sin(angle) * 2) * (rx / 40);
                ctx.lineTo(vx, vy);
            }
            ctx.stroke();
        }

        ctx.restore();
    }


    // --- 6. BUILD & SORT SCENE ENTITIES (Painter's Algorithm by Y) ---
    const entities = [];

    // Corn shocks near fence
    entities.push({ type: 'corn', x: 75, y: 235, scale: 0.55 });
    entities.push({ type: 'corn', x: 280, y: 230, scale: 0.48 });
    entities.push({ type: 'corn', x: 470, y: 245, scale: 0.65 });

    // Generate Pumpkins across depth
    const totalPumpkins = 135;
    for (let i = 0; i < totalPumpkins; i++) {
        // Non-linear distribution so more are in the mid-ground, fewer huge ones up front
        const depth = Math.pow(rand(), 1.5); 
        const y = 218 + depth * (height - 235);
        
        // Leave a slightly clearer winding dirt path in the middle-left
        let x = randRange(-10, width + 10);
        const pathCenter = 160 + Math.sin(depth * 4) * 50;
        const pathWidth = 35 * (0.3 + depth);
        if (Math.abs(x - pathCenter) < pathWidth && rand() > 0.2) {
            x += (x > pathCenter ? pathWidth : -pathWidth);
        }

        const scale = Math.pow((y - 205) / (height - 205), 1.85);
        const baseW = randRange(75, 125) * scale + 5;
        const aspect = randRange(0.58, 0.92); // Flat Cinderella types to tall types
        const baseH = baseW * aspect;

        // Color Variety: Classic Orange, Deep Red-Orange, Pale Yellow/Cream, Heirloom Green-Grey
        let hue = randRange(16, 30);
        let sat = randRange(82, 98);
        let light = randRange(44, 56);

        const typeRoll = rand();
        if (typeRoll < 0.08) {
            // Ghost / White-ish Cream Pumpkin
            hue = randRange(36, 46);
            sat = randRange(25, 45);
            light = randRange(72, 84);
        } else if (typeRoll < 0.16) {
            // Jarrahdale / Blue-Green Heirloom Pumpkin
            hue = randRange(130, 165);
            sat = randRange(15, 28);
            light = randRange(38, 48);
        } else if (typeRoll < 0.28) {
            // Cinderella / Deep Red-Orange
            hue = randRange(8, 15);
            sat = randRange(85, 95);
            light = randRange(38, 46);
        }

        entities.push({
            type: 'pumpkin',
            x: x,
            y: y,
            w: baseW,
            h: baseH,
            hue: hue,
            sat: sat,
            light: light,
            tilt: randRange(-0.1, 0.1),
            stemCurve: randRange(-1.2, 1.2),
            ribs: Math.floor(randRange(3, 5.5))
        });

        // Add companion vine leaves around medium/large pumpkins
        if (scale > 0.2) {
            const numLeaves = Math.floor(randRange(1, 4));
            for (let l = 0; l < numLeaves; l++) {
                entities.push({
                    type: 'vineLeaf',
                    x: x + randRange(-baseW * 0.7, baseW * 0.7),
                    y: y + randRange(-baseH * 0.2, baseH * 0.45),
                    scale: scale * randRange(0.7, 1.2)
                });
            }
        }
    }

    // Add Hero Foreground Pumpkins for strong composition
    entities.push({
        type: 'pumpkin', x: 375, y: 445, w: 125, h: 92,
        hue: 22, sat: 94, light: 50, tilt: -0.04, stemCurve: 0.7, ribs: 5
    });
    entities.push({
        type: 'pumpkin', x: 110, y: 465, w: 138, h: 105,
        hue: 18, sat: 92, light: 47, tilt: 0.06, stemCurve: -0.8, ribs: 4
    });
    entities.push({
        type: 'pumpkin', x: 245, y: 480, w: 88, h: 62, // Cream pumpkin up front
        hue: 40, sat: 38, light: 78, tilt: -0.08, stemCurve: 0.5, ribs: 5
    });

    // Scatter Grass Clumps and Fallen Autumn Leaves
    for (let i = 0; i < 220; i++) {
        const depth = Math.pow(rand(), 1.3);
        const y = 215 + depth * (height - 215);
        const x = randRange(0, width);
        const scale = Math.pow((y - 200) / (height - 200), 1.6);

        if (rand() > 0.45) {
            entities.push({ type: 'grass', x, y, scale: scale * 1.2 + 0.1 });
        } else {
            entities.push({
                type: 'fallenLeaf',
                x, y,
                scale: scale * 1.1 + 0.15,
                angle: randRange(0, Math.PI * 2),
                hue: randRange(0, 45),
                sat: randRange(70, 95),
                light: randRange(35, 60)
            });
        }
    }

    // Sort all ground entities strictly back-to-front
    entities.sort((a, b) => a.y - b.y);

    // Draw Ground Vines first (underneath pumpkins/leaves)
    ctx.lineCap = 'round';
    for (let i = 0; i < 35; i++) {
        const vy = randRange(260, height);
        const vx = randRange(0, width);
        const scale = (vy - 200) / (height - 200);
        
        ctx.strokeStyle = hsl(randRange(50, 85), 35, randRange(18, 28));
        ctx.lineWidth = Math.max(1, 5 * scale);
        ctx.beginPath();
        ctx.moveTo(vx, vy);
        let curX = vx;
        let curY = vy;
        for (let s = 0; s < 5; s++) {
            const nextX = curX + randRange(-50, 50) * scale;
            const nextY = curY + randRange(-15, 20) * scale;
            ctx.quadraticCurveTo(
                (curX + nextX) / 2 + randRange(-15, 15) * scale,
                (curY + nextY) / 2 + randRange(-15, 15) * scale,
                nextX, nextY
            );
            curX = nextX;
            curY = nextY;
        }
        ctx.stroke();
    }

    // Execute Sorted Render Queue
    entities.forEach(ent => {
        if (ent.type === 'pumpkin') drawPumpkin(ent);
        else if (ent.type === 'vineLeaf') drawVineLeaf(ent.x, ent.y, ent.scale);
        else if (ent.type === 'grass') drawGrassClump(ent.x, ent.y, ent.scale);
        else if (ent.type === 'corn') drawCornStalks(ent.x, ent.y, ent.scale);
        else if (ent.type === 'fallenLeaf') {
            ctx.save();
            ctx.scale(1, 0.5); // Flatten perspective on ground
            drawLeaf(ent.x, ent.y * 2, ent.scale, ent.angle, ent.hue, ent.sat, ent.light);
            ctx.restore();
        }
    });


    // --- 7. FOREGROUND TREE OVERHANG & FALLING LEAVES ---
    // Dark silhouette branch in top-right corner framing the shot
    ctx.strokeStyle = '#1c0f0a';
    ctx.lineCap = 'round';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(width + 20, -10);
    ctx.quadraticCurveTo(420, 25, 330, 15);
    ctx.stroke();

    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(430, 18);
    ctx.quadraticCurveTo(380, 55, 310, 65);
    ctx.moveTo(370, 18);
    ctx.quadraticCurveTo(320, 5, 270, 25);
    ctx.stroke();

    // Glowing autumn leaves on the overhanging branch
    for (let i = 0; i < 110; i++) {
        const lx = randRange(250, width + 10);
        const ly = randRange(-10, 95) * ((lx - 220) / 300);
        const scale = randRange(0.9, 1.8);
        const angle = randRange(0.5, 2.5);
        const hue = randRange(5, 42);
        // Some leaves are backlit by the sun (bright), others in shadow (dark)
        const isBacklit = rand() > 0.6;
        const light = isBacklit ? randRange(55, 75) : randRange(20, 40);
        drawLeaf(lx, ly, scale, angle, hue, 90, light);
    }

    // Wind-blown leaves drifting through the air
    for (let i = 0; i < 12; i++) {
        const lx = randRange(50, width - 30);
        const ly = randRange(80, 420);
        const scale = randRange(0.5, 1.4);
        drawLeaf(lx, ly, scale, randRange(0, Math.PI * 2), randRange(8, 40), 90, randRange(45, 65));
    }


    // --- 8. ATMOSPHERIC LIGHTING & POST-PROCESSING ---
    // God-rays / Crepuscular rays from the low sun
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 10; i++) {
        const angle = 0.15 + i * 0.09;
        const rayGrad = ctx.createLinearGradient(sunX, sunY, sunX + Math.cos(angle) * 450, sunY + Math.sin(angle) * 450);
        rayGrad.addColorStop(0, 'rgba(255, 210, 130, 0.12)');
        rayGrad.addColorStop(0.6, 'rgba(255, 160, 70, 0.04)');
        rayGrad.addColorStop(1, 'rgba(255, 120, 40, 0)');

        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(sunX, sunY);
        ctx.arc(sunX, sunY, 500, angle - 0.03, angle + 0.03);
        ctx.closePath();
        ctx.fill();
    }

    // Floating Golden Dust Motes / Pollen in the sunlight
    for (let i = 0; i < 85; i++) {
        const mx = randRange(0, width);
        const my = randRange(150, height);
        const mr = randRange(0.6, 2.2);
        const alpha = randRange(0.15, 0.65);
        
        ctx.fillStyle = `rgba(255, 230, 150, ${alpha})`;
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.fill();
    }

    // Overall Golden Hour Warm Lens Flare Wash
    const flareGrad = ctx.createRadialGradient(sunX, sunY, 20, sunX, sunY, 420);
    flareGrad.addColorStop(0, 'rgba(255, 220, 150, 0.22)');
    flareGrad.addColorStop(0.5, 'rgba(255, 140, 50, 0.08)');
    flareGrad.addColorStop(1, 'rgba(255, 100, 0, 0)');
    ctx.fillStyle = flareGrad;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();

    // Subtle Cinematic Vignette
    const vigGrad = ctx.createRadialGradient(width / 2, height / 2, width * 0.35, width / 2, height / 2, width * 0.75);
    vigGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vigGrad.addColorStop(1, 'rgba(18, 6, 2, 0.45)');
    ctx.fillStyle = vigGrad;
    ctx.fillRect(0, 0, width, height);
}