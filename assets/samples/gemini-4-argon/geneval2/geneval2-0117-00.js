async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Seeded PRNG for deterministic procedural generation
  let seed = 987654;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }
  function randRange(min, max) {
    return min + rand() * (max - min);
  }

  // --- 1. BACKGROUND: Twilight Savannah ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 390);
  skyGrad.addColorStop(0, '#0f0c24');
  skyGrad.addColorStop(0.35, '#2b1e4a');
  skyGrad.addColorStop(0.65, '#6e3552');
  skyGrad.addColorStop(0.85, '#ba5b50');
  skyGrad.addColorStop(1, '#e89961');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 390);

  // Stars in upper sky
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 120; i++) {
    ctx.globalAlpha = randRange(0.1, 0.8);
    const x = randRange(0, 512);
    const y = randRange(0, 220);
    const r = randRange(0.5, 1.5);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Distant Mountains
  ctx.fillStyle = '#3d223a';
  ctx.beginPath();
  ctx.moveTo(0, 390);
  ctx.lineTo(0, 340);
  ctx.lineTo(80, 310);
  ctx.lineTo(150, 345);
  ctx.lineTo(260, 290);
  ctx.lineTo(350, 330);
  ctx.lineTo(440, 300);
  ctx.lineTo(512, 335);
  ctx.lineTo(512, 390);
  ctx.fill();

  // Distant Acacia Tree Silhouette
  ctx.strokeStyle = '#241324';
  ctx.fillStyle = '#241324';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(430, 390);
  ctx.quadraticCurveTo(435, 350, 425, 320);
  ctx.lineTo(400, 300);
  ctx.moveTo(425, 320);
  ctx.lineTo(450, 305);
  ctx.moveTo(430, 340);
  ctx.lineTo(445, 320);
  ctx.stroke();

  // Tree canopies
  const canopies = [[395, 300, 25, 5], [425, 295, 30, 6], [450, 305, 20, 4], [445, 320, 15, 3]];
  canopies.forEach(([cx, cy, rx, ry]) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Ground Base
  const groundGrad = ctx.createLinearGradient(0, 385, 0, 512);
  groundGrad.addColorStop(0, '#362118');
  groundGrad.addColorStop(0.3, '#24160e');
  groundGrad.addColorStop(1, '#120a06');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, 385, 512, 127);

  // Back Grass Layer
  for (let i = 0; i < 600; i++) {
    const x = randRange(0, 512);
    const y = randRange(385, 420);
    const h = randRange(10, 35);
    const lean = randRange(-10, 10);
    ctx.strokeStyle = `rgba(${40 + rand() * 30}, ${25 + rand() * 20}, ${15 + rand() * 10}, 0.6)`;
    ctx.lineWidth = randRange(0.5, 1.5);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + lean * 0.5, y - h * 0.5, x + lean, y - h);
    ctx.stroke();
  }

  // --- 2. MAGICAL AMBIENCE & SHADOWS ---
  // Magical Glow on the ground under the dog
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const groundGlow = ctx.createRadialGradient(260, 425, 10, 260, 425, 120);
  groundGlow.addColorStop(0, 'rgba(130, 230, 255, 0.6)');
  groundGlow.addColorStop(0.4, 'rgba(80, 160, 255, 0.25)');
  groundGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = groundGlow;
  ctx.beginPath();
  ctx.ellipse(260, 425, 120, 35, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ambient aura in the air around the dog
  const airGlow = ctx.createRadialGradient(265, 340, 20, 265, 340, 160);
  airGlow.addColorStop(0, 'rgba(180, 240, 255, 0.5)');
  airGlow.addColorStop(0.5, 'rgba(100, 180, 255, 0.15)');
  airGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = airGlow;
  ctx.beginPath();
  ctx.arc(265, 340, 160, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Lion's Shadow (partially washed out by dog's glow)
  ctx.fillStyle = 'rgba(10, 5, 5, 0.45)';
  ctx.beginPath();
  ctx.ellipse(250, 445, 130, 18, -0.05, 0, Math.PI * 2);
  ctx.fill();

  // Dog's direct shadow
  ctx.fillStyle = 'rgba(15, 25, 35, 0.7)';
  ctx.beginPath();
  ctx.ellipse(260, 422, 65, 14, 0, 0, Math.PI * 2);
  ctx.fill();


  // --- 3. HELPER FUNCTIONS FOR FUR & ANATOMY ---
  function getStrokePoints(p0, p1, p2, steps = 30) {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const u = 1 - t;
      const x = u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0];
      const y = u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1];
      const r = u * p0[2] + t * p2[2];
      pts.push({ x, y, r, t });
    }
    return pts;
  }

  // Renders a 3D-shaded furry tube along a quadratic bezier
  function drawFurLimb(p0, p1, p2, options) {
    const {
      density = 12,
      furLen = 10,
      baseHue = 35,
      baseSat = 65,
      baseLight = 48,
      lightVec = [0, 1], // Direction of primary light (default from below/dog)
      rimColor = [170, 235, 255],
      rimIntensity = 0.6,
      chaos = 0.4
    } = options;

    const pts = getStrokePoints(p0, p1, p2, 35);
    
    // First pass: solid core to prevent gaps
    ctx.fillStyle = `hsl(${baseHue}, ${baseSat}%, ${baseLight - 15}%)`;
    pts.forEach(pt => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r * 0.85, 0, Math.PI * 2);
      ctx.fill();
    });

    // Second pass: layered fur strands
    for (let i = 0; i < pts.length - 1; i++) {
      const pt = pts[i];
      const next = pts[i + 1];
      const tangentAngle = Math.atan2(next.y - pt.y, next.x - pt.x);
      const count = Math.floor(pt.r * density * 0.15);

      for (let j = 0; j < count; j++) {
        // Position within cross-section
        const a = randRange(0, Math.PI * 2);
        const dist = Math.sqrt(rand()) * pt.r;
        const ox = Math.cos(a) * dist;
        const oy = Math.sin(a) * dist;
        const fx = pt.x + ox;
        const fy = pt.y + oy;

        // Normal vector for lighting calculation
        const nx = ox / (pt.r || 1);
        const ny = oy / (pt.r || 1);

        // Dot product with light vector
        const dot = nx * lightVec[0] + ny * lightVec[1];
        
        let h = baseHue + randRange(-4, 4);
        let s = baseSat + randRange(-10, 10);
        let l = baseLight + dot * 18 + randRange(-6, 6);

        // Rim light mixing (if facing the glowing dog)
        let rCol, gCol, bCol;
        if (dot > 0.35 && rimIntensity > 0) {
          const rimFactor = Math.pow((dot - 0.35) / 0.65, 1.5) * rimIntensity;
          // Convert HSL to approx RGB or just use CSS color mixing via HSL shift
          h = h * (1 - rimFactor) + 195 * rimFactor;
          s = s * (1 - rimFactor) + 90 * rimFactor;
          l = l * (1 - rimFactor) + 80 * rimFactor;
        }

        ctx.strokeStyle = `hsl(${h}, ${Math.min(100, Math.max(0, s))}%, ${Math.min(95, Math.max(10, l))}%)`;
        ctx.lineWidth = randRange(0.8, 1.8);

        // Fur direction follows the limb tangent + slight outward splay
        const splay = (oy / pt.r) * 0.3;
        const angle = tangentAngle + splay + randRange(-chaos, chaos);
        const len = furLen * randRange(0.7, 1.3);

        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.quadraticCurveTo(
          fx + Math.cos(angle) * len * 0.5,
          fy + Math.sin(angle) * len * 0.5 + 1, // slight gravity
          fx + Math.cos(angle) * len,
          fy + Math.sin(angle) * len + 2
        );
        ctx.stroke();
      }
    }
  }


  // --- 4. THE SPARKLING DOG (Golden Retriever Sitting Happily) ---
  const dogLight = [0.2, -0.8]; // Lit from its own magical aura and sky
  const dogOpts = {
    density: 16,
    furLen: 14,
    baseHue: 40,
    baseSat: 75,
    baseLight: 68,
    lightVec: dogLight,
    rimColor: [255, 255, 255],
    rimIntensity: 0.7,
    chaos: 0.5
  };

  // Tail (wagging happily in back)
  drawFurLimb([215, 395, 12], [175, 385, 14], [155, 355, 6], { ...dogOpts, furLen: 22, chaos: 0.8 });

  // Back Haunch / Leg
  drawFurLimb([235, 365, 28], [220, 395, 25], [235, 415, 14], dogOpts);
  // Back Paw
  drawFurLimb([235, 415, 12], [245, 418, 11], [255, 418, 9], { ...dogOpts, furLen: 6 });

  // Torso / Body
  drawFurLimb([230, 385, 32], [255, 355, 34], [280, 330, 30], { ...dogOpts, furLen: 18 });

  // Chest (fluffy white-gold)
  drawFurLimb([275, 325, 28], [292, 345, 26], [280, 375, 22], { 
    ...dogOpts, baseHue: 45, baseSat: 60, baseLight: 82, furLen: 22, chaos: 0.7 
  });

  // Back Front Leg
  drawFurLimb([285, 355, 13], [288, 388, 11], [292, 415, 9], { ...dogOpts, baseLight: 55, furLen: 10 });
  drawFurLimb([292, 415, 9], [298, 417, 9], [304, 417, 7], { ...dogOpts, baseLight: 55, furLen: 5 });

  // Foregound Front Leg
  drawFurLimb([270, 355, 15], [272, 390, 12], [275, 420, 10], { ...dogOpts, furLen: 11 });
  drawFurLimb([275, 420, 10], [282, 422, 10], [288, 422, 8], { ...dogOpts, furLen: 6 });

  // Neck & Head (Tilted up, looking at the lion in awe/joy)
  drawFurLimb([275, 325, 25], [282, 305, 23], [288, 290, 22], dogOpts);
  // Snout
  drawFurLimb([290, 288, 17], [305, 282, 13], [318, 278, 9], { ...dogOpts, furLen: 6, chaos: 0.2 });
  // Lower Jaw (Open, smiling/panting)
  drawFurLimb([292, 298, 10], [304, 298, 8], [314, 295, 5], { ...dogOpts, furLen: 6, chaos: 0.2 });

  // Tongue (Pink, lolling out)
  ctx.fillStyle = '#ff6b8b';
  ctx.beginPath();
  ctx.moveTo(300, 294);
  ctx.quadraticCurveTo(315, 292, 320, 302);
  ctx.quadraticCurveTo(318, 310, 310, 305);
  ctx.quadraticCurveTo(305, 298, 298, 296);
  ctx.fill();
  ctx.fillStyle = '#ff8da6';
  ctx.beginPath();
  ctx.arc(315, 301, 4, 0, Math.PI * 2);
  ctx.fill();

  // Mouth interior
  ctx.fillStyle = '#4a1525';
  ctx.beginPath();
  ctx.moveTo(295, 290);
  ctx.lineTo(312, 286);
  ctx.lineTo(308, 295);
  ctx.fill();

  // Nose
  ctx.fillStyle = '#1f1717';
  ctx.beginPath();
  ctx.arc(320, 276, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5c4b4b';
  ctx.beginPath();
  ctx.arc(319, 274, 1.5, 0, Math.PI * 2);
  ctx.fill();

  // Eye (looking up)
  ctx.fillStyle = '#1a110b';
  ctx.beginPath();
  ctx.arc(296, 279, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff'; // Bright magical catchlight
  ctx.beginPath();
  ctx.arc(295, 277, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(298, 280, 1, 0, Math.PI * 2);
  ctx.fill();

  // Floppy Ear
  drawFurLimb([278, 285, 11], [268, 302, 14], [265, 320, 8], { 
    ...dogOpts, baseHue: 34, baseSat: 72, baseLight: 52, furLen: 16, chaos: 0.4 
  });


  // --- 5. THE JUMPING LION ---
  // Dynamic arc right over the dog
  // Light vector points from the dog (265, 340) towards the lion part
  function getLionLight(x, y) {
    const dx = x - 265;
    const dy = y - 340;
    const len = Math.hypot(dx, dy) || 1;
    // Invert because normal dot lightVec > 0 when facing light
    return [-dx / len, -dy / len];
  }

  const lionBase = {
    density: 14,
    furLen: 8,
    baseHue: 34,
    baseSat: 68,
    baseLight: 46,
    rimColor: [160, 230, 255],
    rimIntensity: 0.75,
    chaos: 0.25
  };

  // Back Left Leg (Further away, darker)
  const blLight = getLionLight(100, 230);
  drawFurLimb([150, 195, 22], [110, 220, 16], [75, 245, 11], { ...lionBase, baseLight: 34, lightVec: blLight, rimIntensity: 0.4 });
  drawFurLimb([75, 245, 11], [50, 260, 10], [35, 270, 12], { ...lionBase, baseLight: 34, lightVec: blLight, furLen: 6 });

  // Tail (Sweeping curve on the left)
  const tailLight = getLionLight(80, 160);
  drawFurLimb([135, 175, 10], [85, 155, 8], [45, 105, 6], { ...lionBase, lightVec: tailLight, furLen: 7 });
  // Dark Tail Tuft
  drawFurLimb([48, 108, 7], [38, 92, 13], [30, 80, 4], { 
    ...lionBase, baseHue: 25, baseSat: 50, baseLight: 18, furLen: 16, chaos: 0.7, rimIntensity: 0.2 
  });

  // Back Right Leg (Foreground, muscular extension)
  const brLight = getLionLight(110, 210);
  drawFurLimb([155, 180, 28], [115, 200, 20], [80, 220, 13], { ...lionBase, lightVec: brLight });
  drawFurLimb([80, 220, 13], [48, 232, 11], [25, 242, 14], { ...lionBase, lightVec: brLight, furLen: 6 });
  // Paw pads hint
  ctx.fillStyle = '#241710';
  ctx.beginPath();
  ctx.ellipse(24, 245, 8, 5, 0.3, 0, Math.PI * 2);
  ctx.fill();

  // Front Left Leg (Further away, reaching forward/down)
  const flLight = getLionLight(400, 230);
  drawFurLimb([340, 175, 20], [385, 205, 15], [420, 230, 11], { ...lionBase, baseLight: 36, lightVec: flLight, rimIntensity: 0.5 });
  drawFurLimb([420, 230, 11], [445, 240, 11], [460, 248, 13], { ...lionBase, baseLight: 36, lightVec: flLight, furLen: 6 });

  // Main Torso (Sleek, powerful arch directly over the dog)
  // Split into two segments for accurate radial lighting from the dog below
  const torsoLight1 = getLionLight(200, 160);
  drawFurLimb([145, 178, 32], [195, 150, 36], [250, 145, 38], { ...lionBase, lightVec: torsoLight1, furLen: 10, rimIntensity: 0.85 });
  
  const torsoLight2 = getLionLight(300, 155);
  drawFurLimb([240, 145, 38], [295, 148, 42], [345, 165, 38], { ...lionBase, lightVec: torsoLight2, furLen: 11, rimIntensity: 0.9 });

  // Front Right Leg (Foreground, powerful shoulder & paw)
  const frLight = getLionLight(410, 200);
  drawFurLimb([335, 165, 26], [390, 185, 18], [435, 205, 13], { ...lionBase, lightVec: frLight, rimIntensity: 0.7 });
  drawFurLimb([435, 205, 13], [465, 212, 12], [482, 218, 15], { ...lionBase, lightVec: frLight, furLen: 6 });
  // Claws / Toes definition
  ctx.strokeStyle = '#291a0e';
  ctx.lineWidth = 2;
  for (let c = 0; c < 3; c++) {
    ctx.beginPath();
    ctx.arc(486 - c * 3, 216 + c * 4, 4, -0.5, 1.5);
    ctx.stroke();
  }

  // --- THE LION'S MANE ---
  // Volumetric layered hair system blowing backwards in the wind of the jump
  const maneCenter = [345, 158];
  
  // Under-mane dark base
  ctx.fillStyle = '#1f1108';
  ctx.beginPath();
  ctx.ellipse(340, 160, 58, 48, 0.2, 0, Math.PI * 2);
  ctx.fill();

  const totalManeStrands = 2200;
  for (let i = 0; i < totalManeStrands; i++) {
    const progress = i / totalManeStrands; // 0 (back/outer) to 1 (front/inner around face)
    
    // Distribute around the neck/head oval
    const angle = randRange(0, Math.PI * 2);
    const radiusSpread = (1 - progress * 0.6) * randRange(25, 62);
    
    const sx = maneCenter[0] + Math.cos(angle) * radiusSpread * 1.1 - (1 - progress) * 18;
    const sy = maneCenter[1] + Math.sin(angle) * radiusSpread * 0.95;

    // Hair flows backwards (towards left/up-left) and radiates outward
    let flowAngle = Math.atan2(sy - (maneCenter[1] + 5), sx - (maneCenter[0] + 15));
    // Bias towards wind direction (left: Math.PI)
    const windBias = 0.45;
    const dx = Math.cos(flowAngle) * (1 - windBias) + Math.cos(Math.PI * 0.95) * windBias;
    const dy = Math.sin(flowAngle) * (1 - windBias) + Math.sin(Math.PI * 0.95) * windBias;
    flowAngle = Math.atan2(dy, dx) + randRange(-0.35, 0.35);

    const len = randRange(18, 42) * (1.1 - progress * 0.4);

    // Color logic: Outer/back is dark mahogany, inner is rich gold, bottom is cyan-lit!
    let h = 22 + progress * 16 + randRange(-5, 5);
    let s = 60 + progress * 15;
    let l = 14 + progress * 38 + randRange(-6, 6);

    // Check if strand is on the underside facing the glowing dog
    if (sy > 175 && sx < 380 && sx > 270) {
      const glowProx = Math.min(1, (sy - 175) / 35);
      if (rand() < glowProx * 0.85) {
        h = 195 + randRange(-15, 15);
        s = 85;
        l = 65 + randRange(0, 25);
      }
    }

    ctx.strokeStyle = `hsl(${h}, ${s}%, ${l}%)`;
    ctx.lineWidth = randRange(1.0, 2.4);

    const cx = sx + Math.cos(flowAngle) * len * 0.5;
    const cy = sy + Math.sin(flowAngle) * len * 0.5 + 4; // slight gravity curve
    const ex = sx + Math.cos(flowAngle) * len;
    const ey = sy + Math.sin(flowAngle) * len + 8;

    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(cx, cy, ex, ey);
    ctx.stroke();
  }

  // --- LION'S HEAD & FACE ---
  const headLight = getLionLight(385, 155);
  const faceOpts = { ...lionBase, lightVec: headLight, furLen: 6, density: 18, chaos: 0.15 };

  // Ear (tucked slightly back in the mane)
  drawFurLimb([360, 125, 10], [355, 115, 11], [350, 112, 8], { ...faceOpts, baseLight: 38 });
  ctx.fillStyle = '#241409';
  ctx.beginPath();
  ctx.arc(356, 118, 5, 0, Math.PI * 2);
  ctx.fill();

  // Cranium / Cheek
  drawFurLimb([365, 145, 22], [380, 150, 21], [392, 155, 18], faceOpts);
  
  // Muzzle / Bridge of nose
  drawFurLimb([385, 142, 14], [402, 148, 13], [416, 154, 10], { ...faceOpts, baseLight: 52 });
  
  // Chin / Lower Jaw (Lit from below by the dog)
  drawFurLimb([382, 165, 11], [396, 168, 10], [410, 168, 8], { 
    ...faceOpts, baseHue: 40, baseSat: 40, baseLight: 72, rimIntensity: 0.9 
  });

  // Whisker Pad
  drawFurLimb([400, 158, 10], [408, 160, 10], [414, 160, 8], { ...faceOpts, baseLight: 60 });

  // Lion Nose
  ctx.fillStyle = '#261510';
  ctx.beginPath();
  ctx.moveTo(421, 152);
  ctx.lineTo(414, 150);
  ctx.lineTo(416, 159);
  ctx.closePath();
  ctx.fill();

  // Mouth line
  ctx.strokeStyle = '#1f1008';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(415, 159);
  ctx.lineTo(410, 163);
  ctx.lineTo(395, 162);
  ctx.stroke();

  // Lion Eye (Fierce, focused forward)
  ctx.fillStyle = '#1a0e06';
  ctx.beginPath();
  ctx.ellipse(392, 145, 4.5, 3, 0.25, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f5a623'; // Amber iris
  ctx.beginPath();
  ctx.arc(393, 145, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#000000'; // Pupil
  ctx.beginPath();
  ctx.arc(393.5, 145, 1.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff'; // Eye glint
  ctx.beginPath();
  ctx.arc(392.5, 144, 0.8, 0, Math.PI * 2);
  ctx.fill();

  // Whiskers (catching the magical light)
  ctx.strokeStyle = 'rgba(220, 245, 255, 0.65)';
  ctx.lineWidth = 0.8;
  for (let w = 0; w < 6; w++) {
    const wx = 406 + randRange(-3, 3);
    const wy = 160 + randRange(-2, 3);
    ctx.beginPath();
    ctx.moveTo(wx, wy);
    ctx.quadraticCurveTo(wx - 10, wy + 5, wx - 25, wy + 12 + w * 2);
    ctx.stroke();
  }


  // --- 6. FOREGROUND GRASS & SPARKLES ---
  // Foreground Grass Blades (overlapping paws for depth)
  for (let i = 0; i < 350; i++) {
    const x = randRange(0, 512);
    const y = randRange(415, 512);
    const h = randRange(18, 55);
    const lean = randRange(-18, 18);
    
    // Grass near the dog gets magical cyan/gold tint
    const distToDog = Math.hypot(x - 265, y - 420);
    if (distToDog < 110 && rand() < 0.4) {
      ctx.strokeStyle = `rgba(120, 210, 230, ${ (1 - distToDog/110) * 0.5 })`;
    } else {
      ctx.strokeStyle = `rgb(${20 + rand() * 25}, ${12 + rand() * 15}, ${8 + rand() * 8})`;
    }
    
    ctx.lineWidth = randRange(1, 2.5);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + lean * 0.5, y - h * 0.5, x + lean, y - h);
    ctx.stroke();
  }

  // Helper to draw 4-point and 8-point magical star sparkles
  function drawSparkle(x, y, size, color, rot = 0, eightPoint = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalCompositeOperation = 'lighter';

    // Soft outer glow
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, size);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.25, color);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, size, 0, Math.PI * 2);
    ctx.fill();

    // Crisp star spikes
    ctx.fillStyle = '#ffffff';
    for (let pass = 0; pass < (eightPoint ? 2 : 1); pass++) {
      if (pass === 1) {
        ctx.rotate(Math.PI / 4);
        ctx.scale(0.6, 0.6);
      }
      ctx.beginPath();
      const spike = size * 1.35;
      const waist = size * 0.12;
      ctx.moveTo(0, -spike);
      ctx.quadraticCurveTo(waist, -waist, spike, 0);
      ctx.quadraticCurveTo(waist, waist, 0, spike);
      ctx.quadraticCurveTo(-waist, waist, -spike, 0);
      ctx.quadraticCurveTo(-waist, -waist, 0, -spike);
      ctx.fill();
    }

    ctx.restore();
  }

  const sparklePalette = [
    'rgba(120, 235, 255, 0.9)', // Cyan
    'rgba(255, 225, 110, 0.9)', // Gold
    'rgba(255, 160, 230, 0.9)', // Pink-Magenta
    'rgba(180, 255, 200, 0.9)', // Mint
    'rgba(255, 255, 255, 0.95)' // Pure White
  ];

  // 1. Dense micro-glitter directly on the dog's fur
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 220; i++) {
    // Rejection sampling roughly matching dog's silhouette
    const gx = randRange(160, 320);
    const gy = randRange(270, 420);
    const inBody = Math.hypot(gx - 260, gy - 365) < 48;
    const inHead = Math.hypot(gx - 290, gy - 295) < 28;
    const inTail = Math.hypot(gx - 185, gy - 380) < 25;

    if (inBody || inHead || inTail) {
      const col = sparklePalette[Math.floor(rand() * sparklePalette.length)];
      ctx.fillStyle = col;
      const r = randRange(0.6, 2.0);
      ctx.beginPath();
      ctx.arc(gx, gy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // 2. Swirling magical vortex & rising sparkles around the dog and up toward the lion
  for (let i = 0; i < 110; i++) {
    const t = i / 110;
    // Spiral path rising from ground around the dog up to the lion's belly
    const angle = t * Math.PI * 5 + randRange(-0.5, 0.5);
    const radius = (1 - t * 0.4) * randRange(35, 130);
    const sx = 265 + Math.cos(angle) * radius;
    const sy = 415 - t * 230 + Math.sin(angle) * (radius * 0.35);

    const col = sparklePalette[Math.floor(rand() * sparklePalette.length)];
    const size = randRange(3, 11) * (1 - t * 0.3);
    
    if (rand() < 0.45) {
      drawSparkle(sx, sy, size, col, randRange(-0.4, 0.4), size > 8);
    } else {
      // Soft bokeh orb
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const orbGrad = ctx.createRadialGradient(sx, sy, 0, sx, sy, size * 0.8);
      orbGrad.addColorStop(0, '#ffffff');
      orbGrad.addColorStop(0.5, col);
      orbGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = orbGrad;
      ctx.beginPath();
      ctx.arc(sx, sy, size * 0.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // 3. Hero Sparkles (Large, prominent star bursts around the dog and in the gap between lion & dog)
  const heroSparkles = [
    [235, 315, 18, sparklePalette[0], 0.1, true],
    [325, 325, 16, sparklePalette[1], -0.2, true],
    [275, 240, 20, sparklePalette[4], 0.05, true], // Right between dog's gaze and lion's chest!
    [205, 350, 14, sparklePalette[2], 0.3, false],
    [305, 385, 15, sparklePalette[0], -0.1, true],
    [160, 345, 13, sparklePalette[1], 0.2, false], // Tip of wagging tail
    [250, 270, 12, sparklePalette[3], -0.3, false],
    [340, 265, 14, sparklePalette[0], 0.15, true],
    [220, 220, 13, sparklePalette[1], 0.0, false], // Trailing off lion's belly
    [140, 240, 11, sparklePalette[2], 0.4, false]  // Trailing off lion's hind legs
  ];

  heroSparkles.forEach(([x, y, s, c, r, ep]) => {
    drawSparkle(x, y, s, c, r, ep);
  });

  // Subtle vignette to frame the composition
  const vig = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(5, 2, 12, 0.45)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);
}