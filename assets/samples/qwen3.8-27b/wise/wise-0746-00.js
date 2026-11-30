async function render(stage) {
    stage.innerHTML = '';
    stage.style.position = 'relative';
    stage.style.width = '512px';
    stage.style.height = '512px';
    stage.style.overflow = 'hidden';
    stage.style.background = '#fff';

    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    stage.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    const rand = (min, max) => Math.random() * (max - min) + min;
    const r2d = (x) => x * x;

    const colors = {
        skyTop: '#DCE8F2', skyBot: '#F0F6FA',
        snowHi: '#FFFFFF', snowShade: '#E6EEF5', snowDeep: '#D0DFEB',
        furWhite: '#FDFEFE', furShade: '#EDF2F7', furShadow: '#D5E0EA',
        furWarm: '#F4F6F8', furGrey: '#E2E8ED',
        furDark: '#2A3138', nose: '#111111', noseHi: '#555',
        eye: '#2A221A', eyeHi: '#FFCC66',
        blush: 'rgba(230, 200, 210, 0.25)'
    };

    function drawBackground() {
        const sky = ctx.createLinearGradient(0, 0, 0, 300);
        sky.addColorStop(0, colors.skyTop);
        sky.addColorStop(1, colors.skyBot);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, 512, 300);

        // Sun glow
        const sun = ctx.createRadialGradient(420, 60, 0, 420, 60, 150);
        sun.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
        sun.addColorStop(0.4, 'rgba(255, 255, 255, 0.2)');
        sun.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = sun;
        ctx.fillRect(0, 0, 512, 300);

        // Distant snow mountains
        ctx.fillStyle = 'rgba(240, 245, 250, 0.7)';
        ctx.beginPath();
        ctx.moveTo(0, 300);
        ctx.lineTo(0, 220);
        ctx.lineTo(80, 180);
        ctx.lineTo(150, 240);
        ctx.lineTo(250, 190);
        ctx.lineTo(350, 260);
        ctx.lineTo(450, 200);
        ctx.lineTo(512, 230);
        ctx.lineTo(512, 300);
        ctx.fill();

        // Snow ground base
        const ground = ctx.createLinearGradient(0, 280, 0, 512);
        ground.addColorStop(0, colors.snowShade);
        ground.addColorStop(0.5, colors.snowHi);
        ground.addColorStop(1, colors.snowShade);
        ctx.fillStyle = ground;
        ctx.fillRect(0, 280, 512, 232);

        // Drifts
        for (let i = 0; i < 8; i++) {
            const x = rand(0, 512);
            const y = rand(300, 500);
            const w = rand(60, 180);
            const h = rand(10, 30);
            ctx.fillStyle = `rgba(255, 255, 255, ${rand(0.1, 0.4)})`;
            ctx.beginPath();
            ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        // Subtle shading in snow
        for (let i = 0; i < 15; i++) {
            const x = rand(0, 512);
            const y = rand(320, 512);
            const w = rand(30, 100);
            const h = rand(5, 15);
            ctx.fillStyle = `rgba(180, 200, 220, ${rand(0.05, 0.15)})`;
            ctx.beginPath();
            ctx.ellipse(x, y, w, h, rand(-0.2, 0.2), 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function drawFox() {
        ctx.save();
        ctx.translate(256, 340);

        // Shadow on snow
        const shadow = ctx.createRadialGradient(0, 100, 0, 0, 100, 120);
        shadow.addColorStop(0, 'rgba(120, 140, 160, 0.2)');
        shadow.addColorStop(0.5, 'rgba(120, 140, 160, 0.08)');
        shadow.addColorStop(1, 'rgba(120, 140, 160, 0)');
        ctx.fillStyle = shadow;
        ctx.beginPath();
        ctx.ellipse(0, 100, 120, 30, 0, 0, Math.PI * 2);
        ctx.fill();

        const furW = colors.furWhite;
        const furS = colors.furShade;
        const furD = colors.furDark;
        const furG = colors.furGrey;

        // Fluffy tail (behind)
        ctx.save();
        ctx.fillStyle = furW;
        const tailPts = [];
        const tc = { x: 60, y: 50 };
        for (let i = 0; i < 18; i++) {
            const angle = -0.3 + (i / 17) * 1.8;
            const r = 55 + Math.sin(i * 1.2) * 12 + rand(0, 8);
            tailPts.push({
                x: tc.x + Math.cos(angle) * r,
                y: tc.y + Math.sin(angle) * r * 0.8 - 20
            });
        }
        ctx.beginPath();
        ctx.moveTo(tc.x - 10, tc.y + 10);
        for (let i = 0; i < tailPts.length; i++) {
            const p = tailPts[i];
            const next = tailPts[(i + 1) % tailPts.length];
            if (i === 0) ctx.moveTo(p.x, p.y);
            else {
                const cx = (tailPts[i - 1].x + p.x) / 2;
                const cy = (tailPts[i - 1].y + p.y) / 2;
                ctx.quadraticCurveTo(tailPts[i - 1].x, tailPts[i - 1].y, cx, cy);
            }
        }
        ctx.quadraticCurveTo(tailPts[0].x, tailPts[0].y, tc.x + 10, tc.y + 10);
        ctx.closePath();
        ctx.fill();

        // Tail shading
        ctx.fillStyle = furG;
        ctx.globalAlpha = 0.3;
        ctx.beginPath();
        ctx.ellipse(tc.x + 10, tc.y + 5, 40, 25, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.restore();

        // Body - fluffy
        ctx.fillStyle = furW;
        ctx.beginPath();
        const bodyPts = [];
        for (let i = 0; i < 24; i++) {
            const angle = (i / 23) * Math.PI * 2;
            const rx = 70 + Math.sin(angle * 3) * 8 + rand(0, 6);
            const ry = 50 + Math.cos(angle * 2) * 6 + rand(0, 5);
            bodyPts.push({
                x: Math.cos(angle) * rx,
                y: Math.sin(angle) * ry - 10
            });
        }
        ctx.moveTo(bodyPts[0].x, bodyPts[0].y);
        for (let i = 1; i < bodyPts.length; i++) {
            const cx = (bodyPts[i - 1].x + bodyPts[i].x) / 2;
            const cy = (bodyPts[i - 1].y + bodyPts[i].y) / 2;
            ctx.quadraticCurveTo(bodyPts[i - 1].x, bodyPts[i - 1].y, cx, cy);
        }
        ctx.quadraticCurveTo(bodyPts[0].x, bodyPts[0].y, bodyPts[0].x, bodyPts[0].y);
        ctx.closePath();
        ctx.fill();

        // Body shading
        const bodyShade = ctx.createRadialGradient(-20, -20, 0, 0, 0, 80);
        bodyShade.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
        bodyShade.addColorStop(0.5, 'rgba(230, 237, 245, 0.4)');
        bodyShade.addColorStop(1, 'rgba(200, 215, 230, 0.3)');
        ctx.fillStyle = bodyShade;
        ctx.beginPath();
        for (let i = 0; i < 24; i++) {
            const angle = (i / 23) * Math.PI * 2;
            const rx = 70 + Math.sin(angle * 3) * 8;
            const ry = 50 + Math.cos(angle * 2) * 6;
            const x = Math.cos(angle) * rx;
            const y = Math.sin(angle) * ry - 10;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();

        // Chest fluff
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        const chestPts = [];
        for (let i = 0; i < 12; i++) {
            const angle = -1.2 + (i / 11) * 2.4;
            const r = 35 + Math.sin(i * 0.8) * 8;
            chestPts.push({
                x: -10 + Math.cos(angle) * r,
                y: 10 + Math.sin(angle) * r * 0.7
            });
        }
        ctx.moveTo(chestPts[0].x, chestPts[0].y);
        for (let i = 1; i < chestPts.length; i++) {
            const cx = (chestPts[i - 1].x + chestPts[i].x) / 2;
            const cy = (chestPts[i - 1].y + chestPts[i].y) / 2;
            ctx.quadraticCurveTo(chestPts[i - 1].x, chestPts[i - 1].y, cx, cy);
        }
        ctx.closePath();
        ctx.fill();

        // Legs (front paws visible)
        ctx.fillStyle = furW;
        // Left front leg
        ctx.beginPath();
        ctx.ellipse(-30, 55, 14, 25, 0, 0, Math.PI * 2);
        ctx.fill();
        // Right front leg
        ctx.beginPath();
        ctx.ellipse(30, 55, 14, 25, 0, 0, Math.PI * 2);
        ctx.fill();
        // Paws
        ctx.fillStyle = furG;
        ctx.beginPath();
        ctx.ellipse(-30, 75, 12, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(30, 75, 12, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        // Head
        ctx.save();
        ctx.translate(0, -60);

        // Ears
        ctx.fillStyle = furW;
        // Left ear
        ctx.beginPath();
        ctx.moveTo(-25, -15);
        ctx.lineTo(-40, -55);
        ctx.lineTo(-10, -30);
        ctx.closePath();
        ctx.fill();
        // Left ear inner
        ctx.fillStyle = furG;
        ctx.beginPath();
        ctx.moveTo(-23, -20);
        ctx.lineTo(-35, -45);
        ctx.lineTo(-12, -28);
        ctx.closePath();
        ctx.fill();

        // Right ear
        ctx.fillStyle = furW;
        ctx.beginPath();
        ctx.moveTo(25, -15);
        ctx.lineTo(40, -55);
        ctx.lineTo(10, -30);
        ctx.closePath();
        ctx.fill();
        // Right ear inner
        ctx.fillStyle = furG;
        ctx.beginPath();
        ctx.moveTo(23, -20);
        ctx.lineTo(35, -45);
        ctx.lineTo(12, -28);
        ctx.closePath();
        ctx.fill();

        // Head shape - fluffy
        ctx.fillStyle = furW;
        ctx.beginPath();
        const headPts = [];
        for (let i = 0; i < 20; i++) {
            const angle = (i / 19) * Math.PI * 2;
            const rx = 42 + Math.sin(angle * 2) * 4 + rand(0, 3);
            const ry = 38 + Math.cos(angle * 3) * 3 + rand(0, 3);
            headPts.push({
                x: Math.cos(angle) * rx,
                y: Math.sin(angle) * ry - 5
            });
        }
        ctx.moveTo(headPts[0].x, headPts[0].y);
        for (let i = 1; i < headPts.length; i++) {
            const cx = (headPts[i - 1].x + headPts[i].x) / 2;
            const cy = (headPts[i - 1].y + headPts[i].y) / 2;
            ctx.quadraticCurveTo(headPts[i - 1].x, headPts[i - 1].y, cx, cy);
        }
        ctx.closePath();
        ctx.fill();

        // Head shading
        const headShade = ctx.createRadialGradient(-10, -15, 0, 0, 0, 45);
        headShade.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
        headShade.addColorStop(0.4, 'rgba(245, 248, 252, 0.5)');
        headShade.addColorStop(1, 'rgba(220, 230, 240, 0.3)');
        ctx.fillStyle = headShade;
        ctx.beginPath();
        ctx.arc(0, -5, 42, 0, Math.PI * 2);
        ctx.fill();

        // Blush
        ctx.fillStyle = colors.blush;
        ctx.beginPath();
        ctx.ellipse(-22, 12, 12, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(22, 12, 12, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        // Muzzle
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.ellipse(0, 15, 18, 14, 0, 0, Math.PI * 2);
        ctx.fill();

        // Eyes
        // Left eye
        ctx.fillStyle = colors.eye;
        ctx.beginPath();
        ctx.ellipse(-15, -5, 7, 8, -0.1, 0, Math.PI * 2);
        ctx.fill();
        // Left eye highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.beginPath();
        ctx.arc(-13, -7, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 200, 100, 0.4)';
        ctx.beginPath();
        ctx.arc(-16, -3, 2, 0, Math.PI * 2);
        ctx.fill();

        // Right eye
        ctx.fillStyle = colors.eye;
        ctx.beginPath();
        ctx.ellipse(15, -5, 7, 8, 0.1, 0, Math.PI * 2);
        ctx.fill();
        // Right eye highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.beginPath();
        ctx.arc(17, -7, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 200, 100, 0.4)';
        ctx.beginPath();
        ctx.arc(14, -3, 2, 0, Math.PI * 2);
        ctx.fill();

        // Nose
        ctx.fillStyle = colors.nose;
        ctx.beginPath();
        ctx.ellipse(0, 10, 5, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        // Nose highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.beginPath();
        ctx.ellipse(-1, 8, 2, 1.5, -0.3, 0, Math.PI * 2);
        ctx.fill();

        // Mouth
        ctx.strokeStyle = 'rgba(60, 60, 60, 0.4)';
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, 14);
        ctx.quadraticCurveTo(-6, 20, -10, 18);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, 14);
        ctx.quadraticCurveTo(6, 20, 10, 18);
        ctx.stroke();

        // Whiskers
        ctx.strokeStyle = 'rgba(100, 100, 110, 0.25)';
        ctx.lineWidth = 0.8;
        for (let side = -1; side <= 1; side += 2) {
            for (let i = 0; i < 3; i++) {
                const y = 10 + i * 4;
                ctx.beginPath();
                ctx.moveTo(side * 12, y);
                ctx.quadraticCurveTo(side * 30, y - 2 + i * 1, side * 45, y - 5 + i * 3);
                ctx.stroke();
            }
        }

        ctx.restore();
        ctx.restore();
    }

    function drawSnowFlakes() {
        for (let i = 0; i < 60; i++) {
            const x = rand(0, 512);
            const y = rand(0, 512);
            const size = rand(1, 4);
            const alpha = rand(0.3, 0.8);
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function drawForegroundSnow() {
        // Foreground drifts
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.beginPath();
        ctx.moveTo(0, 480);
        ctx.quadraticCurveTo(80, 450, 160, 470);
        ctx.quadraticCurveTo(256, 490, 350, 460);
        ctx.quadraticCurveTo(450, 440, 512, 465);
        ctx.lineTo(512, 512);
        ctx.lineTo(0, 512);
        ctx.closePath();
        ctx.fill();

        // Snow texture dots
        for (let i = 0; i < 100; i++) {
            const x = rand(0, 512);
            const y = rand(350, 512);
            const size = rand(0.5, 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${rand(0.3, 0.8)})`;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        }

        // Sparkle effects on snow
        for (let i = 0; i < 20; i++) {
            const x = rand(20, 492);
            const y = rand(380, 500);
            const size = rand(1, 3);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
            ctx.beginPath();
            // Draw a small cross/plus for sparkle
            ctx.moveTo(x - size, y);
            ctx.lineTo(x + size, y);
            ctx.moveTo(x, y - size);
            ctx.lineTo(x, y + size);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
            ctx.lineWidth = 1;
            ctx.stroke();
        }
    }

    function drawVignette() {
        const vig = ctx.createRadialGradient(256, 256, 100, 256, 256, 350);
        vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
        vig.addColorStop(1, 'rgba(180, 200, 220, 0.15)');
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, 512, 512);
    }

    function drawBreath() {
        // Subtle cold breath mist
        ctx.save();
        ctx.globalAlpha = 0.15;
        for (let i = 0; i < 5; i++) {
            const x = 256 + rand(-5, 15) + i * 5;
            const y = 270 + rand(-10, 5);
            const size = rand(8, 18);
            const mist = ctx.createRadialGradient(x, y, 0, x, y, size);
            mist.addColorStop(0, 'rgba(255, 255, 255, 0.5)');
            mist.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.fillStyle = mist;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    // Render everything
    drawBackground();
    drawFox();
    drawBreath();
    drawForegroundSnow();
    drawSnowFlakes();
    drawVignette();

    // Subtle fur texture overlay
    ctx.save();
    ctx.globalAlpha = 0.03;
    for (let i = 0; i < 2000; i++) {
        const x = rand(100, 412);
        const y = rand(150, 450);
        const size = rand(0.5, 1.5);
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255, 255, 255, 1)' : 'rgba(200, 210, 220, 1)';
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();
}