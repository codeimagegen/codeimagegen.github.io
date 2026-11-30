async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // --- Helper Functions ---
  // Simple deterministic PRNG for consistent fur texture
  let seed = 1042;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function hexToRgb(hex) {
    const num = parseInt(hex.replace('#', ''), 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  // Color Palette for Jellycat Bashful Blush Bunny
  const PALETTE = {
    furBase: '#EBB6B0',
    furLight: '#FADBD8',
    furHighlight: '#FFF0EE',
    furMidShadow: '#D69993',
    furDarkShadow: '#B87872',
    furDeep: '#9A5B56',
    noseBase: '#F29C9B',
    noseLight: '#FFC2C1',
    noseDark: '#C86D6C',
    eyeBase: '#110909',
    mouth: '#6E4744'
  };

  // --- 1. Background ---
  function drawBackground() {
    // Warm, cozy nursery/studio background
    const bgGrad = ctx.createRadialGradient(256, 200, 50, 256, 256, 360);
    bgGrad.addColorStop(0, '#FFFDFB');
    bgGrad.addColorStop(0.6, '#F7EFEA');
    bgGrad.addColorStop(1, '#E6D7CE');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle surface line/gradient
    const floorGrad = ctx.createLinearGradient(0, 380, 0, 512);
    floorGrad.addColorStop(0, 'rgba(220, 202, 192, 0)');
    floorGrad.addColorStop(0.3, 'rgba(215, 195, 185, 0.4)');
    floorGrad.addColorStop(1, 'rgba(195, 172, 160, 0.7)');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, 380, 512, 132);

    // Ambient Occlusion / Drop Shadow under the bunny
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(256, 442, 135, 28, 0, 0, Math.PI * 2);
    const shadowGrad = ctx.createRadialGradient(256, 442, 20, 256, 442, 135);
    shadowGrad.addColorStop(0, 'rgba(110, 75, 70, 0.45)');
    shadowGrad.addColorStop(0.5, 'rgba(130, 95, 90, 0.22)');
    shadowGrad.addColorStop(1, 'rgba(150, 120, 115, 0)');
    ctx.fillStyle = shadowGrad;
    ctx.fill();
    ctx.restore();
  }

  // --- Fur Rendering Engine ---
  // Draws thousands of delicate fur strands inside a clipped region with 3D lighting
  function renderFurRegion(pathFn, bounds, options = {}) {
    const {
      lightCenter = { x: bounds.x + bounds.w * 0.4, y: bounds.y + bounds.h * 0.3 },
      lightRadius = Math.max(bounds.w, bounds.h) * 0.85,
      flowFn = (x, y) => Math.PI * 0.5,
      density = 1.3,
      hairLen = 11,
      hairWidth = 1.4,
      baseColor = PALETTE.furBase,
      shadowColor = PALETTE.furMidShadow,
      deepColor = PALETTE.furDarkShadow,
      highlightColor = PALETTE.furLight
    } = options;

    ctx.save();
    
    // 1. Base shape with soft edge
    pathFn(ctx);
    const baseGrad = ctx.createRadialGradient(
      lightCenter.x, lightCenter.y, lightRadius * 0.05,
      lightCenter.x, lightCenter.y, lightRadius
    );
    baseGrad.addColorStop(0, highlightColor);
    baseGrad.addColorStop(0.45, baseColor);
    baseGrad.addColorStop(0.82, shadowColor);
    baseGrad.addColorStop(1, deepColor);

    ctx.fillStyle = baseGrad;
    ctx.shadowColor = shadowColor;
    ctx.shadowBlur = 6;
    ctx.fill();
    ctx.shadowBlur = 0;

    // 2. Clip and fill with internal multi-layered fur strands
    ctx.clip();

    const area = bounds.w * bounds.h;
    const count = Math.floor((area / 10) * density);

    const rgbHigh = hexToRgb(PALETTE.furHighlight);
    const rgbLight = hexToRgb(highlightColor);
    const rgbBase = hexToRgb(baseColor);
    const rgbShadow = hexToRgb(shadowColor);
    const rgbDeep = hexToRgb(deepColor);

    ctx.lineCap = 'round';

    for (let i = 0; i < count; i++) {
      const x = bounds.x + rand() * bounds.w;
      const y = bounds.y + rand() * bounds.h;

      // Calculate lighting factor (0 = bright, 1 = dark)
      const dx = x - lightCenter.x;
      const dy = y - lightCenter.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const tLight = Math.min(1, Math.max(0, dist / lightRadius));

      // Pick strand color based on lighting + random tuft variation
      const variation = (rand() - 0.5) * 0.35;
      const t = Math.min(1, Math.max(0, tLight + variation));

      let r, g, b;
      if (t < 0.25) {
        const lt = t / 0.25;
        r = lerp(rgbHigh[0], rgbLight[0], lt);
        g = lerp(rgbHigh[1], rgbLight[1], lt);
        b = lerp(rgbHigh[2], rgbLight[2], lt);
      } else if (t < 0.6) {
        const lt = (t - 0.25) / 0.35;
        r = lerp(rgbLight[0], rgbBase[0], lt);
        g = lerp(rgbLight[1], rgbBase[1], lt);
        b = lerp(rgbLight[2], rgbBase[2], lt);
      } else if (t < 0.85) {
        const lt = (t - 0.6) / 0.25;
        r = lerp(rgbBase[0], rgbShadow[0], lt);
        g = lerp(rgbBase[1], rgbShadow[1], lt);
        b = lerp(rgbBase[2], rgbShadow[2], lt);
      } else {
        const lt = (t - 0.85) / 0.15;
        r = lerp(rgbShadow[0], rgbDeep[0], lt);
        g = lerp(rgbShadow[1], rgbDeep[1], lt);
        b = lerp(rgbShadow[2], rgbDeep[2], lt);
      }

      const alpha = 0.25 + rand() * 0.45;
      ctx.strokeStyle = `rgba(${r | 0}, ${g | 0}, ${b | 0}, ${alpha.toFixed(2)})`;
      ctx.lineWidth = hairWidth * (0.6 + rand() * 0.8);

      const angle = flowFn(x, y) + (rand() - 0.5) * 0.65;
      const len = hairLen * (0.6 + rand() * 0.7);
      const curve = (rand() - 0.5) * 5;

      const mx = x + Math.cos(angle) * (len * 0.5) - Math.sin(angle) * curve;
      const my = y + Math.sin(angle) * (len * 0.5) + Math.cos(angle) * curve;
      const ex = x + Math.cos(angle) * len;
      const ey = y + Math.sin(angle) * len;

      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(mx, my, ex, ey);
      ctx.stroke();
    }

    ctx.restore();
  }

  // Draws fluffy perimeter hairs along a sampled path
  function renderEdgeFluff(points, options = {}) {
    const {
      lightCenter = { x: 220, y: 180 },
      lightRadius = 220,
      hairLen = 9,
      density = 5, // hairs per segment
      flowBias = Math.PI * 0.5
    } = options;

    const rgbLight = hexToRgb(PALETTE.furLight);
    const rgbBase = hexToRgb(PALETTE.furBase);
    const rgbShadow = hexToRgb(PALETTE.furMidShadow);
    const rgbDeep = hexToRgb(PALETTE.furDarkShadow);

    ctx.save();
    ctx.lineCap = 'round';

    for (let i = 0; i < points.length; i++) {
      const p1 = points[i];
      const p2 = points[(i + 1) % points.length];
      
      const segDx = p2.x - p1.x;
      const segDy = p2.y - p1.y;
      const segLen = Math.sqrt(segDx * segDx + segDy * segDy);
      if (segLen === 0) continue;

      // Outward normal (assuming clockwise path)
      const nx = segDy / segLen;
      const ny = -segDx / segLen;
      const normalAngle = Math.atan2(ny, nx);

      const steps = Math.max(2, Math.floor((segLen / 3) * density));

      for (let s = 0; s < steps; s++) {
        const tSeg = (s + rand()) / steps;
        const x = lerp(p1.x, p2.x, tSeg) + (rand() - 0.5) * 3;
        const y = lerp(p1.y, p2.y, tSeg) + (rand() - 0.5) * 3;

        const dx = x - lightCenter.x;
        const dy = y - lightCenter.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const tLight = Math.min(1, Math.max(0, (dist / lightRadius) + (rand() - 0.5) * 0.25));

        let r, g, b;
        if (tLight < 0.4) {
          const lt = tLight / 0.4;
          r = lerp(rgbLight[0], rgbBase[0], lt);
          g = lerp(rgbLight[1], rgbBase[1], lt);
          b = lerp(rgbLight[2], rgbBase[2], lt);
        } else if (tLight < 0.75) {
          const lt = (tLight - 0.4) / 0.35;
          r = lerp(rgbBase[0], rgbShadow[0], lt);
          g = lerp(rgbBase[1], rgbShadow[1], lt);
          b = lerp(rgbBase[2], rgbShadow[2], lt);
        } else {
          const lt = (tLight - 0.75) / 0.25;
          r = lerp(rgbShadow[0], rgbDeep[0], lt);
          g = lerp(rgbShadow[1], rgbDeep[1], lt);
          b = lerp(rgbShadow[2], rgbDeep[2], lt);
        }

        ctx.strokeStyle = `rgba(${r | 0}, ${g | 0}, ${b | 0}, ${(0.35 + rand() * 0.45).toFixed(2)})`;
        ctx.lineWidth = 1.0 + rand() * 1.1;

        // Blend outward normal with gravity/flow
        let diff = flowBias - normalAngle;
        while (diff < -Math.PI) diff += Math.PI * 2;
        while (diff > Math.PI) diff -= Math.PI * 2;
        const angle = normalAngle + diff * 0.35 + (rand() - 0.5) * 0.8;

        const len = hairLen * (0.5 + rand() * 0.8);
        const curve = (rand() - 0.5) * 4;

        const bx = x - Math.cos(angle) * 3;
        const by = y - Math.sin(angle) * 3;
        const mx = x + Math.cos(angle) * (len * 0.5) - Math.sin(angle) * curve;
        const my = y + Math.sin(angle) * (len * 0.5) + Math.cos(angle) * curve;
        const ex = x + Math.cos(angle) * len;
        const ey = y + Math.sin(angle) * len;

        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(mx, my, ex, ey);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // Helper to sample points along an ellipse for edge fluff
  function getEllipsePoints(cx, cy, rx, ry, rot = 0, num = 45) {
    const pts = [];
    const cosR = Math.cos(rot);
    const sinR = Math.sin(rot);
    for (let i = 0; i < num; i++) {
      const a = (i / num) * Math.PI * 2;
      const px = Math.cos(a) * rx;
      const py = Math.sin(a) * ry;
      pts.push({
        x: cx + px * cosR - py * sinR,
        y: cy + px * sinR + py * cosR
      });
    }
    return pts;
  }

  // --- 2. Back Feet / Hind Legs ---
  function drawBackFeet() {
    // Left Hind Foot
    const leftFootPath = (c) => {
      c.beginPath();
      c.ellipse(158, 415, 42, 27, -0.22, 0, Math.PI * 2);
    };
    renderFurRegion(leftFootPath, { x: 110, y: 382, w: 96, h: 66 }, {
      lightCenter: { x: 145, y: 402 },
      lightRadius: 68,
      flowFn: (x, y) => Math.atan2(y - 410, x - 175),
      density: 1.4,
      hairLen: 10
    });
    renderEdgeFluff(getEllipsePoints(158, 415, 41, 26, -0.22, 40), {
      lightCenter: { x: 145, y: 402 },
      lightRadius: 75,
      hairLen: 8,
      flowBias: 2.5
    });

    // Right Hind Foot
    const rightFootPath = (c) => {
      c.beginPath();
      c.ellipse(354, 415, 42, 27, 0.22, 0, Math.PI * 2);
    };
    renderFurRegion(rightFootPath, { x: 306, y: 382, w: 96, h: 66 }, {
      lightCenter: { x: 345, y: 402 },
      lightRadius: 68,
      flowFn: (x, y) => Math.atan2(y - 410, x - 337),
      density: 1.4,
      hairLen: 10
    });
    renderEdgeFluff(getEllipsePoints(354, 415, 41, 26, 0.22, 40), {
      lightCenter: { x: 345, y: 402 },
      lightRadius: 75,
      hairLen: 8,
      flowBias: 0.6
    });
  }

  // --- 3. Plump Pear-Shaped Body ---
  function drawBody() {
    const bodyPts = [
      { x: 205, y: 245 },
      { x: 307, y: 245 },
      { x: 342, y: 295 },
      { x: 358, y: 355 },
      { x: 352, y: 408 },
      { x: 315, y: 436 },
      { x: 256, y: 442 },
      { x: 197, y: 436 },
      { x: 160, y: 408 },
      { x: 154, y: 355 },
      { x: 170, y: 295 }
    ];

    const bodyPath = (c) => {
      c.beginPath();
      c.moveTo(205, 245);
      c.lineTo(307, 245);
      c.bezierCurveTo(348, 285, 368, 355, 352, 408);
      c.bezierCurveTo(338, 444, 174, 444, 160, 408);
      c.bezierCurveTo(144, 355, 164, 285, 205, 245);
      c.closePath();
    };

    renderFurRegion(bodyPath, { x: 148, y: 245, w: 216, h: 200 }, {
      lightCenter: { x: 242, y: 325 },
      lightRadius: 155,
      flowFn: (x, y) => {
        const dx = (x - 256) * 0.25;
        return Math.atan2(80, dx);
      },
      density: 1.5,
      hairLen: 12,
      highlightColor: PALETTE.furHighlight
    });

    renderEdgeFluff(bodyPts, {
      lightCenter: { x: 242, y: 325 },
      lightRadius: 165,
      hairLen: 9,
      density: 4,
      flowBias: Math.PI * 0.5
    });

    // Subtle neck & arm crease shadows on the body
    ctx.save();
    bodyPath(ctx);
    ctx.clip();

    // Under-chin shadow
    const chinShadow = ctx.createRadialGradient(256, 238, 20, 256, 255, 95);
    chinShadow.addColorStop(0, 'rgba(135, 80, 75, 0.55)');
    chinShadow.addColorStop(0.6, 'rgba(165, 105, 100, 0.25)');
    chinShadow.addColorStop(1, 'rgba(185, 125, 120, 0)');
    ctx.fillStyle = chinShadow;
    ctx.fillRect(150, 230, 212, 110);

    // Armpit / side shadows for front paws
    const leftArmShadow = ctx.createRadialGradient(195, 355, 10, 195, 355, 52);
    leftArmShadow.addColorStop(0, 'rgba(135, 80, 75, 0.45)');
    leftArmShadow.addColorStop(1, 'rgba(135, 80, 75, 0)');
    ctx.fillStyle = leftArmShadow;
    ctx.beginPath();
    ctx.arc(195, 355, 52, 0, Math.PI * 2);
    ctx.fill();

    const rightArmShadow = ctx.createRadialGradient(317, 355, 10, 317, 355, 52);
    rightArmShadow.addColorStop(0, 'rgba(135, 80, 75, 0.45)');
    rightArmShadow.addColorStop(1, 'rgba(135, 80, 75, 0)');
    ctx.fillStyle = rightArmShadow;
    ctx.beginPath();
    ctx.arc(317, 355, 52, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // --- 4. Long Floppy Ears ---
  // Jellycat Bashful bunnies have long, soft ears that frame the face and drape over the shoulders
  function drawEars() {
    // Left Ear
    const leftEarPts = [
      { x: 188, y: 122 },
      { x: 155, y: 128 },
      { x: 124, y: 168 },
      { x: 105, y: 235 },
      { x: 98, y: 305 },
      { x: 104, y: 362 },
      { x: 122, y: 392 },
      { x: 146, y: 390 },
      { x: 164, y: 358 },
      { x: 172, y: 295 },
      { x: 178, y: 220 },
      { x: 192, y: 155 }
    ];

    const leftEarPath = (c) => {
      c.beginPath();
      c.moveTo(188, 122);
      c.bezierCurveTo(142, 118, 108, 185, 98, 305);
      c.bezierCurveTo(94, 365, 115, 398, 138, 392);
      c.bezierCurveTo(164, 385, 172, 325, 175, 250);
      c.bezierCurveTo(177, 195, 185, 160, 195, 135);
      c.closePath();
    };

    // Shadow cast by Left Ear onto body/shoulder
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(150, 315, 32, 85, -0.1, 0, Math.PI * 2);
    const lEarShad = ctx.createRadialGradient(150, 315, 10, 150, 315, 75);
    lEarShad.addColorStop(0, 'rgba(120, 70, 65, 0.38)');
    lEarShad.addColorStop(1, 'rgba(120, 70, 65, 0)');
    ctx.fillStyle = lEarShad;
    ctx.fill();
    ctx.restore();

    renderFurRegion(leftEarPath, { x: 92, y: 118, w: 108, h: 280 }, {
      lightCenter: { x: 132, y: 235 },
      lightRadius: 155,
      flowFn: (x, y) => Math.PI * 0.53 + (140 - x) * 0.002,
      density: 1.5,
      hairLen: 12
    });

    // Subtle inner ear fold shading on Left Ear
    ctx.save();
    leftEarPath(ctx);
    ctx.clip();
    const lFoldGrad = ctx.createLinearGradient(130, 180, 175, 280);
    lFoldGrad.addColorStop(0, 'rgba(165, 105, 100, 0)');
    lFoldGrad.addColorStop(0.5, 'rgba(155, 95, 90, 0.28)');
    lFoldGrad.addColorStop(1, 'rgba(130, 75, 70, 0.45)');
    ctx.fillStyle = lFoldGrad;
    ctx.beginPath();
    ctx.moveTo(165, 150);
    ctx.quadraticCurveTo(140, 260, 145, 385);
    ctx.lineTo(185, 385);
    ctx.lineTo(185, 150);
    ctx.fill();
    ctx.restore();

    renderEdgeFluff(leftEarPts, {
      lightCenter: { x: 132, y: 235 },
      lightRadius: 165,
      hairLen: 9,
      density: 4.5,
      flowBias: Math.PI * 0.55
    });

    // Right Ear
    const rightEarPts = [
      { x: 324, y: 122 },
      { x: 357, y: 128 },
      { x: 388, y: 168 },
      { x: 407, y: 235 },
      { x: 414, y: 305 },
      { x: 408, y: 362 },
      { x: 390, y: 392 },
      { x: 366, y: 390 },
      { x: 348, y: 358 },
      { x: 340, y: 295 },
      { x: 334, y: 220 },
      { x: 320, y: 155 }
    ];

    const rightEarPath = (c) => {
      c.beginPath();
      c.moveTo(324, 122);
      c.bezierCurveTo(370, 118, 404, 185, 414, 305);
      c.bezierCurveTo(418, 365, 397, 398, 374, 392);
      c.bezierCurveTo(348, 385, 340, 325, 337, 250);
      c.bezierCurveTo(335, 195, 327, 160, 317, 135);
      c.closePath();
    };

    // Shadow cast by Right Ear onto body/shoulder
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(362, 315, 32, 85, 0.1, 0, Math.PI * 2);
    const rEarShad = ctx.createRadialGradient(362, 315, 10, 362, 315, 75);
    rEarShad.addColorStop(0, 'rgba(120, 70, 65, 0.38)');
    rEarShad.addColorStop(1, 'rgba(120, 70, 65, 0)');
    ctx.fillStyle = rEarShad;
    ctx.fill();
    ctx.restore();

    renderFurRegion(rightEarPath, { x: 312, y: 118, w: 108, h: 280 }, {
      lightCenter: { x: 368, y: 225 },
      lightRadius: 155,
      flowFn: (x, y) => Math.PI * 0.47 - (x - 372) * 0.002,
      density: 1.5,
      hairLen: 12
    });

    // Subtle inner ear fold shading on Right Ear
    ctx.save();
    rightEarPath(ctx);
    ctx.clip();
    const rFoldGrad = ctx.createLinearGradient(382, 180, 337, 280);
    rFoldGrad.addColorStop(0, 'rgba(165, 105, 100, 0)');
    rFoldGrad.addColorStop(0.5, 'rgba(155, 95, 90, 0.28)');
    rFoldGrad.addColorStop(1, 'rgba(130, 75, 70, 0.45)');
    ctx.fillStyle = rFoldGrad;
    ctx.beginPath();
    ctx.moveTo(347, 150);
    ctx.quadraticCurveTo(372, 260, 367, 385);
    ctx.lineTo(327, 385);
    ctx.lineTo(327, 150);
    ctx.fill();
    ctx.restore();

    renderEdgeFluff(rightEarPts, {
      lightCenter: { x: 368, y: 225 },
      lightRadius: 165,
      hairLen: 9,
      density: 4.5,
      flowBias: Math.PI * 0.45
    });
  }

  // --- 5. Front Paws / Arms ---
  //Resting sweetly in front of the tummy
  function drawFrontArms() {
    // Left Arm
    const leftArmPts = [
      { x: 175, y: 262 },
      { x: 164, y: 310 },
      { x: 168, y: 362 },
      { x: 185, y: 396 },
      { x: 212, y: 400 },
      { x: 225, y: 374 },
      { x: 222, y: 325 },
      { x: 212, y: 270 }
    ];

    const leftArmPath = (c) => {
      c.beginPath();
      c.moveTo(175, 262);
      c.bezierCurveTo(158, 305, 160, 385, 190, 398);
      c.bezierCurveTo(216, 408, 232, 378, 224, 330);
      c.bezierCurveTo(218, 295, 215, 275, 208, 262);
      c.closePath();
    };

    renderFurRegion(leftArmPath, { x: 158, y: 260, w: 72, h: 145 }, {
      lightCenter: { x: 192, y: 345 },
      lightRadius: 85,
      flowFn: (x, y) => Math.PI * 0.45,
      density: 1.5,
      hairLen: 10
    });

    renderEdgeFluff(leftArmPts, {
      lightCenter: { x: 192, y: 345 },
      lightRadius: 90,
      hairLen: 8,
      density: 4,
      flowBias: Math.PI * 0.48
    });

    // Right Arm
    const rightArmPts = [
      { x: 337, y: 262 },
      { x: 348, y: 310 },
      { x: 344, y: 362 },
      { x: 327, y: 396 },
      { x: 300, y: 400 },
      { x: 287, y: 374 },
      { x: 290, y: 325 },
      { x: 300, y: 270 }
    ];

    const rightArmPath = (c) => {
      c.beginPath();
      c.moveTo(337, 262);
      c.bezierCurveTo(354, 305, 352, 385, 322, 398);
      c.bezierCurveTo(296, 408, 280, 378, 288, 330);
      c.bezierCurveTo(294, 295, 297, 275, 304, 262);
      c.closePath();
    };

    renderFurRegion(rightArmPath, { x: 282, y: 260, w: 72, h: 145 }, {
      lightCenter: { x: 312, y: 345 },
      lightRadius: 85,
      flowFn: (x, y) => Math.PI * 0.55,
      density: 1.5,
      hairLen: 10
    });

    renderEdgeFluff(rightArmPts, {
      lightCenter: { x: 312, y: 345 },
      lightRadius: 90,
      hairLen: 8,
      density: 4,
      flowBias: Math.PI * 0.52
    });
  }

  // --- 6. Head & Cheeks ---
  // Characteristic Jellycat Bashful head: slightly pear-shaped with wide, low chubby cheeks and a rounded crown
  function drawHead() {
    const headPts = [
      { x: 256, y: 84 },
      { x: 298, y: 89 },
      { x: 328, y: 115 },
      { x: 346, y: 155 },
      { x: 358, y: 198 },
      { x: 348, y: 235 },
      { x: 316, y: 256 },
      { x: 256, y: 262 },
      { x: 196, y: 256 },
      { x: 164, y: 235 },
      { x: 154, y: 198 },
      { x: 166, y: 155 },
      { x: 184, y: 115 },
      { x: 214, y: 89 }
    ];

    const headPath = (c) => {
      c.beginPath();
      c.moveTo(256, 84);
      // Top right crown to cheek
      c.bezierCurveTo(308, 84, 336, 120, 352, 175);
      // Chubby right cheek to chin
      c.bezierCurveTo(366, 224, 336, 262, 256, 262);
      // Chin to chubby left cheek
      c.bezierCurveTo(176, 262, 146, 224, 160, 175);
      // Left cheek to crown
      c.bezierCurveTo(176, 120, 204, 84, 256, 84);
      c.closePath();
    };

    renderFurRegion(headPath, { x: 150, y: 80, w: 212, h: 186 }, {
      lightCenter: { x: 242, y: 155 },
      lightRadius: 138,
      flowFn: (x, y) => {
        // Fur radiates outward from the nose bridge (256, 192)
        const dx = x - 256;
        const dy = y - 188;
        if (Math.abs(dx) < 12 && Math.abs(dy) < 12) return -Math.PI * 0.5;
        return Math.atan2(dy, dx);
      },
      density: 1.75,
      hairLen: 11,
      highlightColor: PALETTE.furHighlight
    });

    // Sculptural 3D shading for snout, cheeks, and eye sockets
    ctx.save();
    headPath(ctx);
    ctx.clip();

    // Soft rosy blush on cheeks
    const leftBlush = ctx.createRadialGradient(192, 212, 5, 192, 212, 38);
    leftBlush.addColorStop(0, 'rgba(232, 140, 142, 0.35)');
    leftBlush.addColorStop(1, 'rgba(232, 140, 142, 0)');
    ctx.fillStyle = leftBlush;
    ctx.beginPath();
    ctx.arc(192, 212, 38, 0, Math.PI * 2);
    ctx.fill();

    const rightBlush = ctx.createRadialGradient(320, 212, 5, 320, 212, 38);
    rightBlush.addColorStop(0, 'rgba(232, 140, 142, 0.35)');
    rightBlush.addColorStop(1, 'rgba(232, 140, 142, 0)');
    ctx.fillStyle = rightBlush;
    ctx.beginPath();
    ctx.arc(320, 212, 38, 0, Math.PI * 2);
    ctx.fill();

    // Snout/Muzzle puffiness highlight (center area around nose)
    const muzzleGlow = ctx.createRadialGradient(256, 205, 8, 256, 210, 52);
    muzzleGlow.addColorStop(0, 'rgba(255, 244, 242, 0.55)');
    muzzleGlow.addColorStop(0.6, 'rgba(250, 225, 222, 0.25)');
    muzzleGlow.addColorStop(1, 'rgba(240, 190, 185, 0)');
    ctx.fillStyle = muzzleGlow;
    ctx.beginPath();
    ctx.ellipse(256, 210, 52, 40, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Add extra fine muzzle fur strands over the snout highlight so it stays textured
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(256, 212, 48, 36, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.lineCap = 'round';
    for (let i = 0; i < 240; i++) {
      const a = rand() * Math.PI * 2;
      const r = rand() * 46;
      const x = 256 + Math.cos(a) * r;
      const y = 212 + Math.sin(a) * r * 0.78;
      const flow = Math.atan2(y - 196, x - 256) + (rand() - 0.5) * 0.4;
      const len = 6 + rand() * 5;
      ctx.strokeStyle = rand() > 0.35 ? 'rgba(255, 238, 235, 0.45)' : 'rgba(225, 172, 166, 0.4)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(flow) * len, y + Math.sin(flow) * len);
      ctx.stroke();
    }
    ctx.restore();

    renderEdgeFluff(headPts, {
      lightCenter: { x: 242, y: 155 },
      lightRadius: 150,
      hairLen: 10,
      density: 5,
      flowBias: Math.PI * 0.5
    });
  }

  // --- 7. Gentle Facial Features (Eyes, Suedette Nose, Embroidered Mouth) ---
  function drawFace() {
    // 1. Eyes (Glossy black safety eyes nestled deep in the plush fur)
    const eyes = [
      { x: 212, y: 174 },
      { x: 300, y: 174 }
    ];

    eyes.forEach((eye) => {
      // Soft fur socket depression
      ctx.save();
      const socketGrad = ctx.createRadialGradient(eye.x, eye.y, 4, eye.x, eye.y, 17);
      socketGrad.addColorStop(0, 'rgba(120, 68, 64, 0.65)');
      socketGrad.addColorStop(0.6, 'rgba(155, 98, 94, 0.25)');
      socketGrad.addColorStop(1, 'rgba(180, 120, 115, 0)');
      ctx.fillStyle = socketGrad;
      ctx.beginPath();
      ctx.arc(eye.x, eye.y, 17, 0, Math.PI * 2);
      ctx.fill();

      // Glossy dark bead
      const eyeGrad = ctx.createRadialGradient(eye.x - 2.5, eye.y - 2.5, 1, eye.x, eye.y, 8.5);
      eyeGrad.addColorStop(0, '#3B2828');
      eyeGrad.addColorStop(0.35, '#170C0C');
      eyeGrad.addColorStop(0.85, '#080303');
      eyeGrad.addColorStop(1, '#241414');
      ctx.fillStyle = eyeGrad;
      ctx.beginPath();
      ctx.arc(eye.x, eye.y, 8.2, 0, Math.PI * 2);
      ctx.fill();

      // Main specular window reflection (top-left)
      ctx.fillStyle = 'rgba(255, 252, 250, 0.92)';
      ctx.beginPath();
      ctx.ellipse(eye.x - 2.6, eye.y - 2.8, 2.7, 2.0, -0.5, 0, Math.PI * 2);
      ctx.fill();

      // Tiny secondary catchlight (bottom-right)
      ctx.fillStyle = 'rgba(255, 240, 238, 0.45)';
      ctx.beginPath();
      ctx.arc(eye.x + 2.8, eye.y + 2.8, 1.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Delicate fur strands slightly overlapping the edges of the eye ("nestled" look)
      ctx.save();
      ctx.lineCap = 'round';
      for (let i = 0; i < 28; i++) {
        const angle = (i / 28) * Math.PI * 2 + (rand() - 0.5) * 0.2;
        // More overlap on top/sides
        const rStart = 11.5 + rand() * 3;
        const rEnd = 6.8 + rand() * 2.2;
        const sx = eye.x + Math.cos(angle) * rStart;
        const sy = eye.y + Math.sin(angle) * rStart;
        const ex = eye.x + Math.cos(angle) * rEnd;
        const ey = eye.y + Math.sin(angle) * rEnd;

        ctx.strokeStyle = rand() > 0.4 ? 'rgba(235, 182, 176, 0.7)' : 'rgba(195, 138, 132, 0.65)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.stroke();
      }
      ctx.restore();
    });

    // 2. Embroidered Mouth / Philtrum (stitched dark thread beneath nose)
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Subtle groove shadow for the philtrum
    ctx.strokeStyle = 'rgba(145, 85, 80, 0.45)';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(256, 207);
    ctx.lineTo(256, 224);
    ctx.stroke();

    // Thread stitches
    ctx.strokeStyle = PALETTE.mouth;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    // Vertical philtrum
    ctx.moveTo(256, 206);
    ctx.lineTo(256, 223);
    // Gentle upturned smile curves
    ctx.moveTo(256, 223);
    ctx.quadraticCurveTo(248, 228, 241, 223);
    ctx.moveTo(256, 223);
    ctx.quadraticCurveTo(264, 228, 271, 223);
    ctx.stroke();

    // Overlapping fur wisps across the stitched mouth for realism
    for (let i = 0; i < 16; i++) {
      const fy = 209 + rand() * 17;
      const fx = 242 + rand() * 28;
      ctx.strokeStyle = 'rgba(248, 218, 214, 0.55)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(fx - 3, fy - 1);
      ctx.lineTo(fx + 3, fy + 2);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Soft Pink Suedette Nose (rounded inverted triangle)
    const nosePath = (c) => {
      c.beginPath();
      c.moveTo(256, 189);
      c.bezierCurveTo(269, 189, 273, 193, 270, 199);
      c.bezierCurveTo(266, 205, 260, 209, 256, 209);
      c.bezierCurveTo(252, 209, 246, 205, 242, 199);
      c.bezierCurveTo(239, 193, 243, 189, 256, 189);
      c.closePath();
    };

    ctx.save();
    // Shadow underneath nose
    ctx.shadowColor = 'rgba(130, 68, 65, 0.55)';
    ctx.shadowBlur = 5;
    ctx.shadowOffsetY = 2;

    nosePath(ctx);
    const noseGrad = ctx.createRadialGradient(253, 194, 2, 256, 198, 17);
    noseGrad.addColorStop(0, PALETTE.noseLight);
    noseGrad.addColorStop(0.55, PALETTE.noseBase);
    noseGrad.addColorStop(1, PALETTE.noseDark);
    ctx.fillStyle = noseGrad;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // Fine suedette micro-texture on the nose
    ctx.clip();
    for (let i = 0; i < 180; i++) {
      const nx = 240 + rand() * 32;
      const ny = 188 + rand() * 22;
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255, 230, 230, 0.25)' : 'rgba(180, 95, 95, 0.2)';
      ctx.fillRect(nx, ny, 1.2, 1.2);
    }
    ctx.restore();

    // Tiny fur hairs overlapping the top bridge of the nose
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < 22; i++) {
      const x = 243 + rand() * 26;
      const y = 187 + rand() * 3;
      ctx.strokeStyle = rand() > 0.4 ? 'rgba(252, 224, 220, 0.7)' : 'rgba(225, 172, 166, 0.65)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(x, y - 3);
      ctx.lineTo(x + (x - 256) * 0.1, y + 2.5);
      ctx.stroke();
    }
    ctx.restore();
  }

  // --- 8. Final Cohesion & Atmospheric Polish ---
  function drawFinishingTouches() {
    // Subtle warm rim-light / vignette for studio photography feel
    const vignette = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
    vignette.addColorStop(0, 'rgba(255, 255, 255, 0)');
    vignette.addColorStop(1, 'rgba(130, 95, 90, 0.12)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, 512, 512);
  }

  // --- Execute Render Pipeline ---
  drawBackground();
  drawBackFeet();
  drawBody();
  drawEars();
  drawFrontArms();
  drawHead();
  drawFace();
  drawFinishingTouches();
}