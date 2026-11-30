async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // Pseudo-random generator for consistent procedural details
  let seed = 42;
  function rand() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }
  function randRange(min, max) {
    return min + rand() * (max - min);
  }

  // --- 1. BACKGROUND & ARCHITECTURE ---
  function drawBackground() {
    // Wall gradient (classic stately salon, warm greige-olive)
    const wallGrad = ctx.createLinearGradient(0, 0, 1024, 600);
    wallGrad.addColorStop(0, '#464843');
    wallGrad.addColorStop(0.3, '#585951');
    wallGrad.addColorStop(0.7, '#4c4c44');
    wallGrad.addColorStop(1, '#343530');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 0, 1024, 620);

    // Neoclassical Wall Moldings
    ctx.lineWidth = 3;
    const drawMolding = (x, y, w, h) => {
      ctx.strokeStyle = 'rgba(255, 255, 240, 0.08)';
      ctx.strokeRect(x, y, w, h);
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
      ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.strokeRect(x + 8, y + 8, w - 16, h - 16);
    };

    drawMolding(40, 60, 200, 480);
    drawMolding(290, 60, 444, 480);
    drawMolding(784, 60, 200, 480);

    // Tall French Arched Window Light Effect on Left
    const windowLight = ctx.createLinearGradient(0, 0, 500, 700);
    windowLight.addColorStop(0, 'rgba(255, 245, 220, 0.22)');
    windowLight.addColorStop(0.4, 'rgba(255, 240, 210, 0.08)');
    windowLight.addColorStop(1, 'rgba(255, 230, 190, 0)');
    ctx.fillStyle = windowLight;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(400, 0);
    ctx.lineTo(600, 1024);
    ctx.lineTo(0, 1024);
    ctx.closePath();
    ctx.fill();

    // Baseboard / Dado rail
    ctx.fillStyle = '#2c2b26';
    ctx.fillRect(0, 595, 1024, 30);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.fillRect(0, 595, 1024, 3);
    ctx.fillStyle = '#1e1d1a';
    ctx.fillRect(0, 622, 1024, 6);

    // Parquet Wooden Floor
    const floorGrad = ctx.createLinearGradient(0, 625, 0, 1024);
    floorGrad.addColorStop(0, '#533c2a');
    floorGrad.addColorStop(0.3, '#432f20');
    floorGrad.addColorStop(1, '#271a11');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, 625, 1024, 400);

    // Parquet herringbone / plank lines with soft perspective
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 625, 1024, 400);
    ctx.clip();
    for (let x = -400; x < 1500; x += 75) {
      ctx.strokeStyle = 'rgba(20, 12, 6, 0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, 625);
      ctx.lineTo(x + (x - 512) * 0.9, 1024);
      ctx.stroke();

      // subtle wood specular sheen
      ctx.strokeStyle = 'rgba(255, 220, 170, 0.04)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 2, 625);
      ctx.lineTo(x + 2 + (x - 512) * 0.9, 1024);
      ctx.stroke();
    }
    // Horizontal plank seams
    const seams = [650, 685, 730, 785, 855, 940];
    for (let y of seams) {
      ctx.strokeStyle = 'rgba(10, 6, 3, 0.4)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 235, 200, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, y + 1);
      ctx.lineTo(1024, y + 1);
      ctx.stroke();
    }
    ctx.restore();
  }

  // --- 2. THREE STRIPED CHAIRS ---
  // Realistic French Classic Armchairs (Fauteuils) with Bold Striped Silk/Linen Upholstery
  // Stripes: Classic Navy Blue & Warm Ivory Cream
  function drawStripedChair(cx, cy, scale, angle, stripeColor1, stripeColor2) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    // Drop shadow
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 185, 160, 45, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(10, 8, 5, 0.55)';
    ctx.filter = 'blur(16px)';
    ctx.fill();
    ctx.restore();

    // Helper: Striped clipped region
    function fillStripes(pathFn, stripeWidth, stripeAngle = 0) {
      ctx.save();
      pathFn();
      ctx.clip();
      ctx.fillStyle = stripeColor2;
      ctx.fillRect(-300, -300, 600, 600);

      ctx.rotate(stripeAngle);
      ctx.fillStyle = stripeColor1;
      for (let sx = -300; sx < 300; sx += stripeWidth * 2) {
        ctx.fillRect(sx, -300, stripeWidth, 600);
      }
      ctx.rotate(-stripeAngle);

      // Fabric shading & ambient occlusion
      const fShadow = ctx.createRadialGradient(0, 0, 20, 0, 0, 160);
      fShadow.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
      fShadow.addColorStop(0.7, 'rgba(0, 0, 0, 0.15)');
      fShadow.addColorStop(1, 'rgba(0, 0, 0, 0.55)');
      ctx.fillStyle = fShadow;
      ctx.fillRect(-300, -300, 600, 600);

      // Fabric weave texture
      ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
      for (let i = -150; i < 150; i += 4) {
        ctx.fillRect(-200, i, 400, 1);
      }
      ctx.restore();
    }

    // Wood frame color
    const woodGrad = ctx.createLinearGradient(-100, -200, 100, 200);
    woodGrad.addColorStop(0, '#4a2f1b');
    woodGrad.addColorStop(0.5, '#784e2d');
    woodGrad.addColorStop(1, '#2c190d');

    const goldTrim = ctx.createLinearGradient(-100, -200, 100, 200);
    goldTrim.addColorStop(0, '#c99b42');
    goldTrim.addColorStop(0.5, '#f4d88e');
    goldTrim.addColorStop(1, '#8b6520');

    // 1. Back Legs
    ctx.fillStyle = '#24140b';
    ctx.fillRect(-85, 90, 16, 95);
    ctx.fillRect(69, 90, 16, 95);

    // 2. Backrest (Oval/Medallion shape)
    // Outer wooden carved rim
    ctx.beginPath();
    ctx.ellipse(0, -70, 106, 126, 0, 0, Math.PI * 2);
    ctx.fillStyle = woodGrad;
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = goldTrim;
    ctx.stroke();

    // Carved crest ornament on top
    ctx.beginPath();
    ctx.arc(0, -196, 16, 0, Math.PI * 2);
    ctx.fillStyle = goldTrim;
    ctx.fill();

    // Inner backrest cushion with vertical stripes
    fillStripes(() => {
      ctx.beginPath();
      ctx.ellipse(0, -70, 88, 108, 0, 0, Math.PI * 2);
    }, 18, 0);

    // Piping around backrest
    ctx.beginPath();
    ctx.ellipse(0, -70, 88, 108, 0, 0, Math.PI * 2);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#c5a059';
    ctx.stroke();

    // 3. Seat Base Cushion
    // Seat contour
    const seatPath = () => {
      ctx.beginPath();
      ctx.moveTo(-105, 35);
      ctx.bezierCurveTo(-115, 80, -95, 110, -70, 115);
      ctx.bezierCurveTo(-30, 120, 30, 120, 70, 115);
      ctx.bezierCurveTo(95, 110, 115, 80, 105, 35);
      ctx.bezierCurveTo(80, 20, -80, 20, -105, 35);
      ctx.closePath();
    };

    // Seat Wood Apron
    ctx.beginPath();
    ctx.moveTo(-105, 75);
    ctx.quadraticCurveTo(0, 135, 105, 75);
    ctx.lineTo(95, 105);
    ctx.quadraticCurveTo(0, 150, -95, 105);
    ctx.closePath();
    ctx.fillStyle = woodGrad;
    ctx.fill();
    ctx.strokeStyle = goldTrim;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Seat cushion stripes
    fillStripes(seatPath, 19, 0.05);

    // Cushion thickness & welt line
    ctx.save();
    seatPath();
    ctx.lineWidth = 5;
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.85)';
    ctx.stroke();
    ctx.restore();

    // 4. Armrests & Padded Manchettes
    const drawArm = (dir) => {
      ctx.save();
      ctx.scale(dir, 1);
      // Wooden support post
      ctx.beginPath();
      ctx.moveTo(85, 30);
      ctx.bezierCurveTo(115, -10, 110, -60, 85, -65);
      ctx.lineWidth = 14;
      ctx.strokeStyle = woodGrad;
      ctx.stroke();
      ctx.lineWidth = 3;
      ctx.strokeStyle = goldTrim;
      ctx.stroke();

      // Padded Arm Rest with stripes
      ctx.save();
      ctx.translate(95, -45);
      ctx.rotate(0.3);
      fillStripes(() => {
        ctx.beginPath();
        ctx.roundRect(-10, -28, 22, 56, 8);
      }, 7, 0);
      ctx.strokeStyle = goldTrim;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    };
    drawArm(-1);
    drawArm(1);

    // 5. Front Fluted Legs with Acanthus & Brass Ferrules
    const drawLeg = (lx, ly) => {
      ctx.save();
      ctx.translate(lx, ly);

      // Rosette block
      ctx.fillStyle = goldTrim;
      ctx.fillRect(-11, 0, 22, 18);

      // Turned tapered leg
      ctx.beginPath();
      ctx.moveTo(-10, 18);
      ctx.lineTo(-6, 100);
      ctx.lineTo(6, 100);
      ctx.lineTo(10, 18);
      ctx.closePath();

      const legGrad = ctx.createLinearGradient(-10, 0, 10, 0);
      legGrad.addColorStop(0, '#361e0f');
      legGrad.addColorStop(0.5, '#784e2d');
      legGrad.addColorStop(1, '#2c190d');
      ctx.fillStyle = legGrad;
      ctx.fill();

      // Vertical fluting lines
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.lineWidth = 1.5;
      [-4, 0, 4].forEach(fx => {
        ctx.beginPath();
        ctx.moveTo(fx, 24);
        ctx.lineTo(fx * 0.7, 92);
        ctx.stroke();
      });

      // Brass ferrule & caster at bottom
      ctx.fillStyle = '#caa34a';
      ctx.fillRect(-6, 95, 12, 10);
      ctx.beginPath();
      ctx.arc(0, 108, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#1c1510';
      ctx.fill();

      ctx.restore();
    };

    drawLeg(-86, 90);
    drawLeg(86, 90);

    ctx.restore();
  }

  // Draw the 3 chairs
  // Palette: Classic French Navy Blue (#1c2842) and Antique Warm Alabaster (#ede7d8)
  const navy = '#17223b';
  const ivory = '#f2ece1';

  // Left Chair (angled slightly rightward)
  drawStripedChair(220, 500, 1.12, 0.08, navy, ivory);

  // Right Chair (angled slightly leftward)
  drawStripedChair(804, 500, 1.12, -0.08, navy, ivory);

  // Middle Throne Chair (centered, regal backdrop to the lion)
  drawStripedChair(512, 455, 1.25, 0, navy, ivory);


  // --- 3. THE MAJESTIC LION ---
  // The lion lies proudly in the center foreground, regal, massive, gazing directly at the viewer.
  function drawLion() {
    // 1. Lion Cast Shadow on floor
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(512, 850, 360, 95, -0.02, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(12, 7, 3, 0.75)';
    ctx.filter = 'blur(26px)';
    ctx.fill();

    // Occlusion right beneath paws & chest
    ctx.beginPath();
    ctx.ellipse(390, 890, 90, 30, 0.1, 0, Math.PI * 2);
    ctx.ellipse(635, 890, 90, 30, -0.1, 0, Math.PI * 2);
    ctx.ellipse(520, 870, 220, 50, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
    ctx.filter = 'blur(10px)';
    ctx.fill();
    ctx.restore();

    // 2. Massive Hindquarters & Body (lying in relaxed sphinx pose)
    // Left hip/flank
    const bodyGrad = ctx.createRadialGradient(500, 750, 50, 500, 750, 350);
    bodyGrad.addColorStop(0, '#cfa05d');
    bodyGrad.addColorStop(0.5, '#ab7c3f');
    bodyGrad.addColorStop(0.85, '#6a4722');
    bodyGrad.addColorStop(1, '#3b2512');

    // Hind body base
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(270, 800);
    ctx.bezierCurveTo(230, 750, 260, 680, 370, 680);
    ctx.bezierCurveTo(450, 675, 570, 675, 650, 680);
    ctx.bezierCurveTo(760, 680, 790, 750, 750, 800);
    ctx.bezierCurveTo(730, 840, 690, 860, 650, 860);
    ctx.lineTo(370, 860);
    ctx.closePath();
    ctx.fillStyle = bodyGrad;
    ctx.fill();
    ctx.restore();

    // Tail curling gracefully around the left side
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(280, 780);
    ctx.bezierCurveTo(190, 800, 160, 870, 210, 915);
    ctx.bezierCurveTo(240, 940, 280, 920, 270, 890);
    ctx.lineWidth = 24;
    ctx.strokeStyle = '#8a5c2d';
    ctx.lineCap = 'round';
    ctx.stroke();

    // Tail dark tuft
    ctx.beginPath();
    ctx.arc(270, 890, 22, 0, Math.PI * 2);
    ctx.fillStyle = '#1c1209';
    ctx.fill();
    for (let i = 0; i < 40; i++) {
      ctx.strokeStyle = i % 2 === 0 ? '#110a05' : '#422812';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(270, 890);
      const a = randRange(0, Math.PI * 2);
      const r = randRange(15, 34);
      ctx.lineTo(270 + Math.cos(a) * r, 890 + Math.sin(a) * r);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Forelegs & Huge Paws
    function drawPaw(x, y, isRight) {
      ctx.save();
      const sign = isRight ? 1 : -1;

      // Foreleg column
      const legGrad = ctx.createLinearGradient(x - 40 * sign, y - 160, x + 40 * sign, y);
      legGrad.addColorStop(0, '#8c5e2d');
      legGrad.addColorStop(0.5, '#ba8a4e');
      legGrad.addColorStop(1, '#dbad70');

      ctx.beginPath();
      ctx.moveTo(x - 45 * sign, y - 130);
      ctx.bezierCurveTo(x - 55 * sign, y - 60, x - 50 * sign, y - 10, x - 55 * sign, y);
      ctx.bezierCurveTo(x - 20 * sign, y + 16, x + 35 * sign, y + 16, x + 55 * sign, y);
      ctx.bezierCurveTo(x + 45 * sign, y - 50, x + 40 * sign, y - 90, x + 35 * sign, y - 130);
      ctx.closePath();
      ctx.fillStyle = legGrad;
      ctx.fill();

      // Fur shading on edges
      ctx.strokeStyle = 'rgba(50, 30, 12, 0.4)';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Paws / Toes (4 large distinct knuckles/pads)
      const toeXs = [-36 * sign, -12 * sign, 14 * sign, 38 * sign];
      toeXs.forEach((tx, idx) => {
        ctx.beginPath();
        ctx.ellipse(x + tx, y + 4, 15, 12, 0, 0, Math.PI * 2);
        const toeGrad = ctx.createRadialGradient(x + tx - 2, y + 2, 2, x + tx, y + 4, 15);
        toeGrad.addColorStop(0, '#eed09d');
        toeGrad.addColorStop(0.6, '#c69557');
        toeGrad.addColorStop(1, '#66411d');
        ctx.fillStyle = toeGrad;
        ctx.fill();

        // Seam between toes
        ctx.strokeStyle = 'rgba(25, 12, 4, 0.6)';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Subtle claw sheath slit
        ctx.beginPath();
        ctx.moveTo(x + tx, y + 2);
        ctx.lineTo(x + tx + 2 * sign, y + 12);
        ctx.strokeStyle = '#2b1708';
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      // Fine hair strands on paws
      ctx.strokeStyle = 'rgba(240, 215, 175, 0.35)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 40; i++) {
        const px = x + randRange(-45, 45);
        const py = y + randRange(-30, 10);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + randRange(-3, 3), py + randRange(4, 10));
        ctx.stroke();
      }

      ctx.restore();
    }

    // Left Paw & Right Paw resting on floor
    drawPaw(375, 870, false);
    drawPaw(649, 870, true);

    // 4. Grand Lion Mane (Background Layer)
    // The mane is dense, massive, majestic, deep amber, brown, and dark charcoal at perimeter
    function drawManeBack() {
      ctx.save();
      const maneCenter = { x: 512, y: 620 };

      // Base silhouette
      const maneGrad = ctx.createRadialGradient(maneCenter.x, maneCenter.y - 20, 80, maneCenter.x, maneCenter.y, 290);
      maneGrad.addColorStop(0, '#b8813f');
      maneGrad.addColorStop(0.45, '#855122');
      maneGrad.addColorStop(0.8, '#3d200d');
      maneGrad.addColorStop(1, '#150a04');

      ctx.beginPath();
      ctx.ellipse(maneCenter.x, maneCenter.y, 260, 240, 0, 0, Math.PI * 2);
      ctx.fillStyle = maneGrad;
      ctx.fill();

      // Thousands of curved fur tufts around perimeter
      const tufts = 450;
      for (let i = 0; i < tufts; i++) {
        const angle = randRange(0, Math.PI * 2);
        const radius = randRange(150, 265);
        const x = maneCenter.x + Math.cos(angle) * (radius * 0.95);
        const y = maneCenter.y + Math.sin(angle) * (radius * 0.88);

        // Strand length & curl
        const len = randRange(35, 75);
        const curl = randRange(-15, 15);
        const nx = x + Math.cos(angle) * len + curl;
        const ny = y + Math.sin(angle) * len + randRange(10, 30); // grav drop

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + curl, y + len * 0.5, nx, ny);

        const tone = rand();
        if (tone < 0.35) {
          ctx.strokeStyle = 'rgba(26, 13, 6, 0.75)';
        } else if (tone < 0.7) {
          ctx.strokeStyle = 'rgba(110, 68, 29, 0.65)';
        } else if (tone < 0.9) {
          ctx.strokeStyle = 'rgba(189, 131, 62, 0.55)';
        } else {
          ctx.strokeStyle = 'rgba(235, 185, 115, 0.4)'; // golden light
        }

        ctx.lineWidth = randRange(1.5, 3.5);
        ctx.stroke();
      }
      ctx.restore();
    }
    drawManeBack();

    // 5. Lion Head Structure & Facial Anatomy
    const headX = 512;
    const headY = 560;

    // Ears (nestled partially in mane)
    const drawEar = (isRight) => {
      ctx.save();
      const sign = isRight ? 1 : -1;
      const ex = headX + 115 * sign;
      const ey = headY - 110;

      ctx.beginPath();
      ctx.ellipse(ex, ey, 32, 28, sign * 0.4, 0, Math.PI * 2);
      ctx.fillStyle = '#221308';
      ctx.fill();

      // Inner lighter tuft
      ctx.beginPath();
      ctx.ellipse(ex - 4 * sign, ey + 2, 20, 16, sign * 0.4, 0, Math.PI * 2);
      ctx.fillStyle = '#eed2a4';
      ctx.fill();

      // Ear hair strands
      ctx.strokeStyle = '#fff2dc';
      ctx.lineWidth = 1.8;
      for (let j = 0; j < 25; j++) {
        ctx.beginPath();
        ctx.moveTo(ex - 8 * sign, ey);
        ctx.lineTo(ex + randRange(-10, 20) * sign, ey + randRange(-18, 18));
        ctx.stroke();
      }
      ctx.restore();
    };
    drawEar(false);
    drawEar(true);

    // Head Base Shape
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(headX, headY - 10, 125, 120, 0, 0, Math.PI * 2);
    const headGrad = ctx.createRadialGradient(headX, headY - 30, 20, headX, headY, 130);
    headGrad.addColorStop(0, '#dfae6e');
    headGrad.addColorStop(0.5, '#be8848');
    headGrad.addColorStop(0.85, '#845324');
    headGrad.addColorStop(1, '#4a2b10');
    ctx.fillStyle = headGrad;
    ctx.fill();
    ctx.restore();

    // Brow ridges & Forehead Musculature
    ctx.save();
    // Brow shadow
    ctx.fillStyle = 'rgba(50, 28, 10, 0.45)';
    ctx.beginPath();
    ctx.ellipse(headX - 44, headY - 45, 36, 18, -0.2, 0, Math.PI * 2);
    ctx.ellipse(headX + 44, headY - 45, 36, 18, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Golden forehead highlight
    ctx.fillStyle = 'rgba(255, 220, 165, 0.25)';
    ctx.beginPath();
    ctx.ellipse(headX, headY - 75, 45, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 6. Eyes - Piercing Amber/Gold with Intense Realism
    function drawEye(ex, ey, isRight) {
      ctx.save();
      const sign = isRight ? 1 : -1;

      // Dark surrounding eye-socket marking (black "eyeliner")
      ctx.beginPath();
      ctx.moveTo(ex - 30 * sign, ey + 4);
      ctx.bezierCurveTo(ex - 15 * sign, ey - 20, ex + 20 * sign, ey - 18, ex + 32 * sign, ey - 2);
      ctx.bezierCurveTo(ex + 25 * sign, ey + 18, ex - 10 * sign, ey + 16, ex - 30 * sign, ey + 4);
      ctx.closePath();
      ctx.fillStyle = '#0f0904';
      ctx.fill();

      // Lower white eye crescent (distinctive lion feature)
      ctx.beginPath();
      ctx.arc(ex, ey + 12, 14, 0.2, Math.PI - 0.2);
      ctx.strokeStyle = '#fbf7ee';
      ctx.lineWidth = 3.5;
      ctx.stroke();

      // Tear duct line running down towards nose
      ctx.beginPath();
      ctx.moveTo(ex - 18 * sign, ey + 4);
      ctx.quadraticCurveTo(ex - 22 * sign, ey + 24, ex - 18 * sign, ey + 38);
      ctx.strokeStyle = '#120a05';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Almond Eyeball Sclera
      ctx.beginPath();
      ctx.moveTo(ex - 24 * sign, ey);
      ctx.quadraticCurveTo(ex, ey - 14, ex + 24 * sign, ey);
      ctx.quadraticCurveTo(ex, ey + 14, ex - 24 * sign, ey);
      ctx.closePath();
      ctx.fillStyle = '#eddab8';
      ctx.fill();

      // Iris (Golden Topaz / Amber)
      ctx.beginPath();
      ctx.arc(ex, ey, 13, 0, Math.PI * 2);
      const irisGrad = ctx.createRadialGradient(ex, ey, 2, ex, ey, 14);
      irisGrad.addColorStop(0, '#fde68a');
      irisGrad.addColorStop(0.5, '#d98b27');
      irisGrad.addColorStop(0.85, '#8c480b');
      irisGrad.addColorStop(1, '#2c1404');
      ctx.fillStyle = irisGrad;
      ctx.fill();

      // Radial iris striations
      ctx.strokeStyle = 'rgba(255, 240, 180, 0.4)';
      ctx.lineWidth = 1;
      for (let a = 0; a < Math.PI * 2; a += 0.3) {
        ctx.beginPath();
        ctx.moveTo(ex + Math.cos(a) * 3, ey + Math.sin(a) * 3);
        ctx.lineTo(ex + Math.cos(a) * 12, ey + Math.sin(a) * 12);
        ctx.stroke();
      }

      // Pupil (Large round/subtle vertical oval)
      ctx.beginPath();
      ctx.ellipse(ex, ey, 6.5, 7.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#060402';
      ctx.fill();

      // Window Specular Reflection (high realism, reflects room window light)
      ctx.beginPath();
      ctx.ellipse(ex - 4, ey - 4, 3.5, 2.5, -0.4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.fill();

      // Secondary soft fill light reflection
      ctx.beginPath();
      ctx.arc(ex + 4, ey + 4, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 230, 180, 0.6)';
      ctx.fill();

      ctx.restore();
    }
    drawEye(headX - 52, headY - 32, false);
    drawEye(headX + 52, headY - 32, true);

    // 7. Lion Bridge of Nose & Snout
    ctx.save();
    const snoutGrad = ctx.createLinearGradient(headX - 35, headY - 20, headX + 35, headY + 50);
    snoutGrad.addColorStop(0, '#9e6732');
    snoutGrad.addColorStop(0.5, '#c89556');
    snoutGrad.addColorStop(1, '#a6723c');

    ctx.beginPath();
    ctx.moveTo(headX - 32, headY - 25);
    ctx.lineTo(headX - 25, headY + 30);
    ctx.lineTo(headX + 25, headY + 30);
    ctx.lineTo(headX + 32, headY - 25);
    ctx.closePath();
    ctx.fillStyle = snoutGrad;
    ctx.fill();

    // Dark side contour lines of nasal bone
    ctx.strokeStyle = 'rgba(50, 25, 8, 0.4)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();

    // 8. Nose Leather (Large, textured, dark leathery charcoal/pink)
    ctx.save();
    const noseY = headY + 35;
    ctx.beginPath();
    ctx.moveTo(headX - 30, noseY - 6);
    ctx.bezierCurveTo(headX - 15, noseY - 12, headX + 15, noseY - 12, headX + 30, noseY - 6);
    ctx.bezierCurveTo(headX + 28, noseY + 16, headX + 12, noseY + 26, headX, noseY + 28);
    ctx.bezierCurveTo(headX - 12, noseY + 26, headX - 28, noseY + 16, headX - 30, noseY - 6);
    ctx.closePath();

    const noseGrad = ctx.createRadialGradient(headX, noseY + 8, 3, headX, noseY + 8, 30);
    noseGrad.addColorStop(0, '#593e3e');
    noseGrad.addColorStop(0.5, '#2e1c1c');
    noseGrad.addColorStop(1, '#110b0b');
    ctx.fillStyle = noseGrad;
    ctx.fill();

    // Nostril cavities
    ctx.fillStyle = '#060404';
    ctx.beginPath();
    ctx.ellipse(headX - 14, noseY + 12, 6, 4.5, -0.3, 0, Math.PI * 2);
    ctx.ellipse(headX + 14, noseY + 12, 6, 4.5, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Philtrum vertical groove
    ctx.strokeStyle = '#0a0606';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(headX, noseY + 14);
    ctx.lineTo(headX, noseY + 29);
    ctx.stroke();

    // Nose leather specular sheen
    ctx.fillStyle = 'rgba(255, 230, 220, 0.2)';
    ctx.beginPath();
    ctx.ellipse(headX, noseY - 3, 16, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 9. Whisker Pads (Muzzle) & Chin
    ctx.save();
    const muzzleY = noseY + 24;

    // White/Cream rounded whisker pads
    const padGrad = ctx.createRadialGradient(headX - 38, muzzleY + 8, 5, headX - 38, muzzleY + 8, 48);
    padGrad.addColorStop(0, '#fcf7ec');
    padGrad.addColorStop(0.7, '#e4d3b6');
    padGrad.addColorStop(1, '#a68254');

    ctx.beginPath();
    ctx.ellipse(headX - 36, muzzleY + 8, 38, 24, 0.15, 0, Math.PI * 2);
    ctx.fillStyle = padGrad;
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(headX + 36, muzzleY + 8, 38, 24, -0.15, 0, Math.PI * 2);
    ctx.fillStyle = padGrad;
    ctx.fill();

    // Black Whisker Follicle Dots (4 parallel curved rows)
    const drawFollicles = (sign) => {
      const rows = [
        { dx: [16, 26, 36, 46], dy: -4 },
        { dx: [14, 25, 37, 49, 58], dy: 4 },
        { dx: [16, 27, 40, 52], dy: 12 },
        { dx: [20, 32, 45], dy: 20 }
      ];
      ctx.fillStyle = '#1a0f07';
      rows.forEach(r => {
        r.dx.forEach(xOffset => {
          ctx.beginPath();
          ctx.arc(headX + xOffset * sign, muzzleY + r.dy, 1.8, 0, Math.PI * 2);
          ctx.fill();
        });
      });
    };
    drawFollicles(-1);
    drawFollicles(1);

    // Mouth slit
    ctx.strokeStyle = '#140a04';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(headX - 60, muzzleY + 26);
    ctx.quadraticCurveTo(headX, muzzleY + 34, headX + 60, muzzleY + 26);
    ctx.stroke();

    // Chin & White Beard
    ctx.beginPath();
    ctx.ellipse(headX, muzzleY + 40, 32, 18, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#f5efe0';
    ctx.fill();

    // Beard hair strands
    ctx.strokeStyle = 'rgba(255, 250, 235, 0.7)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 40; i++) {
      ctx.beginPath();
      const bx = headX + randRange(-28, 28);
      ctx.moveTo(bx, muzzleY + 40);
      ctx.lineTo(bx + randRange(-4, 4), muzzleY + randRange(55, 75));
      ctx.stroke();
    }
    ctx.restore();

    // 10. Foreground Mane (Dense, cascading around neck, chest & shoulders)
    function drawManeForeground() {
      ctx.save();
      // Flowing strands framing the face and covering chest down to floor
      const numStrands = 550;
      for (let i = 0; i < numStrands; i++) {
        // Start near face perimeter
        const angle = randRange(-Math.PI * 0.9, Math.PI * 0.9);
        const radius = randRange(85, 150);
        const sx = headX + Math.cos(angle) * radius;
        const sy = headY + Math.sin(angle) * (radius * 0.9) + 20;

        // Gravity pulls mane downward into sweeping curls
        const length = randRange(60, 160);
        const sway = randRange(-30, 30);
        const ex = sx + sway + (sx - headX) * 0.4;
        const ey = sy + length;

        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.bezierCurveTo(
          sx + sway * 0.5, sy + length * 0.4,
          ex - sway * 0.2, ey - length * 0.2,
          ex, ey
        );

        // Rich color variations
        const rVal = rand();
        if (rVal < 0.25) {
          ctx.strokeStyle = 'rgba(20, 10, 4, 0.85)'; // darkest under-strands
          ctx.lineWidth = randRange(2.5, 4.5);
        } else if (rVal < 0.6) {
          ctx.strokeStyle = 'rgba(120, 75, 32, 0.75)'; // rich amber
          ctx.lineWidth = randRange(2, 3.5);
        } else if (rVal < 0.85) {
          ctx.strokeStyle = 'rgba(195, 140, 72, 0.65)'; // warm tawny gold
          ctx.lineWidth = randRange(1.5, 3);
        } else {
          ctx.strokeStyle = 'rgba(255, 215, 150, 0.55)'; // gleaming highlights from window
          ctx.lineWidth = randRange(1, 2);
        }
        ctx.stroke();
      }
      ctx.restore();
    }
    drawManeForeground();

    // 11. Delicate Long Whisker Filaments (White & Silver)
    function drawWhiskers() {
      ctx.save();
      const whiskerSpecs = [
        // Left side whiskers
        { x: headX - 35, y: headY + 58, len: 140, angle: Math.PI + 0.2 },
        { x: headX - 42, y: headY + 62, len: 170, angle: Math.PI + 0.05 },
        { x: headX - 45, y: headY + 68, len: 180, angle: Math.PI - 0.1 },
        { x: headX - 38, y: headY + 74, len: 160, angle: Math.PI - 0.25 },
        { x: headX - 32, y: headY + 78, len: 130, angle: Math.PI - 0.38 },
        // Right side whiskers
        { x: headX + 35, y: headY + 58, len: 140, angle: -0.2 },
        { x: headX + 42, y: headY + 62, len: 170, angle: -0.05 },
        { x: headX + 45, y: headY + 68, len: 180, angle: 0.1 },
        { x: headX + 38, y: headY + 74, len: 160, angle: 0.25 },
        { x: headX + 32, y: headY + 78, len: 130, angle: 0.38 }
      ];

      whiskerSpecs.forEach(w => {
        // Double each with slight variation for density
        for (let k = 0; k < 2; k++) {
          const ca = w.angle + randRange(-0.08, 0.08);
          const clen = w.len * randRange(0.85, 1.1);
          const endX = w.x + Math.cos(ca) * clen;
          const endY = w.y + Math.sin(ca) * clen + randRange(15, 35); // natural drooping curve

          ctx.beginPath();
          ctx.moveTo(w.x, w.y);
          ctx.quadraticCurveTo(w.x + Math.cos(ca) * (clen * 0.5), w.y + Math.sin(ca) * (clen * 0.4), endX, endY);
          ctx.strokeStyle = k === 0 ? 'rgba(255, 255, 255, 0.9)' : 'rgba(235, 225, 200, 0.5)';
          ctx.lineWidth = k === 0 ? 1.6 : 1.0;
          ctx.stroke();
        }
      });
      ctx.restore();
    }
    drawWhiskers();
  }

  // --- 4. LIGHTING ATMOSPHERE, VIGNETTE & POLISH ---
  function drawAtmosphere() {
    // Warm Sunbeam dust & volumetric glow from left window across the chairs and lion
    ctx.save();
    const beam = ctx.createLinearGradient(0, 0, 800, 800);
    beam.addColorStop(0, 'rgba(255, 240, 200, 0.12)');
    beam.addColorStop(0.5, 'rgba(255, 220, 160, 0.05)');
    beam.addColorStop(1, 'rgba(255, 200, 120, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(350, 0);
    ctx.lineTo(850, 1024);
    ctx.lineTo(200, 1024);
    ctx.closePath();
    ctx.fill();

    // Floating micro dust particles in lightbeam
    for (let i = 0; i < 90; i++) {
      const px = randRange(50, 800);
      const py = randRange(50, 950);
      const pr = randRange(1, 2.5);
      const pAlpha = randRange(0.1, 0.45);
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 245, 225, ${pAlpha})`;
      ctx.fill();
    }

    // Cinematic vignette
    const vignette = ctx.createRadialGradient(512, 512, 380, 512, 512, 720);
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vignette.addColorStop(0.7, 'rgba(0, 0, 0, 0.25)');
    vignette.addColorStop(1, 'rgba(0, 0, 0, 0.65)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, 1024, 1024);

    ctx.restore();
  }

  // Render everything in order
  drawBackground();
  drawLion();
  drawAtmosphere();
}