async function render(stage) {
  const width = 512;
  const height = 512;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // Seeded PRNG for reproducible organic visuals
  let seed = 42891;
  function random() {
    seed = (seed * 16807 + 0) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  function randomRange(min, max) {
    return min + random() * (max - min);
  }

  // Simplex-like 1D/2D value noise for terrain & clouds
  function createNoise1D(size) {
    const table = new Float32Array(size);
    for (let i = 0; i < size; i++) table[i] = random();
    return function(x) {
      x = Math.abs(x) % size;
      const i0 = Math.floor(x);
      const i1 = (i0 + 1) % size;
      const f = x - i0;
      const s = f * f * (3 - 2 * f);
      return table[i0] * (1 - s) + table[i1] * s;
    };
  }

  const noiseX = createNoise1D(128);
  const cloudNoise = createNoise1D(256);

  // 1. Sky Rendering: Late Autumn low-sun atmosphere
  const sunX = 340;
  const sunY = 220;

  // Sky base gradient (cool late-autumn zenith down to dusty golden horizon)
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 280);
  skyGrad.addColorStop(0.0, '#42586e');
  skyGrad.addColorStop(0.3, '#62727e');
  skyGrad.addColorStop(0.6, '#b09e86');
  skyGrad.addColorStop(0.85, '#d6b382');
  skyGrad.addColorStop(1.0, '#f2d4a0');

  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, 300);

  // Wispy late autumn cirrus clouds
  for (let layer = 0; layer < 4; layer++) {
    ctx.save();
    const yBase = 40 + layer * 35;
    const opacity = 0.12 - layer * 0.02;
    ctx.fillStyle = `rgba(245, 235, 220, ${opacity})`;
    ctx.beginPath();
    ctx.moveTo(0, yBase);
    for (let x = 0; x <= width; x += 8) {
      const n = cloudNoise(x * 0.015 + layer * 12.3);
      const n2 = cloudNoise(x * 0.04 + layer * 5.1);
      const y = yBase + (n * 35 + n2 * 15) - 25;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Sun glow & low autumn disc
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 320);
  sunGlow.addColorStop(0.0, 'rgba(255, 250, 230, 0.9)');
  sunGlow.addColorStop(0.08, 'rgba(255, 225, 170, 0.6)');
  sunGlow.addColorStop(0.25, 'rgba(235, 180, 110, 0.25)');
  sunGlow.addColorStop(0.6, 'rgba(210, 150, 80, 0.08)');
  sunGlow.addColorStop(1.0, 'rgba(200, 140, 70, 0)');

  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, width, 320);

  // Distant hazy low sun disc
  ctx.save();
  ctx.beginPath();
  ctx.arc(sunX, sunY, 22, 0, Math.PI * 2);
  ctx.fillStyle = '#fffdf0';
  ctx.shadowColor = '#ffe39f';
  ctx.shadowBlur = 30;
  ctx.fill();
  ctx.restore();

  // 2. Far Distant Rolling Hills (cool blue-grey muted by autumn dust)
  ctx.beginPath();
  ctx.moveTo(0, 240);
  for (let x = 0; x <= width; x += 10) {
    const y = 230 + Math.sin(x * 0.007) * 8 + Math.cos(x * 0.015) * 4;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(width, 270);
  ctx.lineTo(0, 270);
  ctx.fillStyle = '#9b8f84';
  ctx.fill();

  // Distant tree line on ridge (bare and late-russet autumn trees)
  ctx.save();
  for (let x = 0; x < width; x += randomRange(4, 9)) {
    const hillY = 230 + Math.sin(x * 0.007) * 8 + Math.cos(x * 0.015) * 4;
    const treeH = randomRange(5, 16);
    const treeW = randomRange(3, 7);
    const treeColor = (random() > 0.4) 
      ? `rgba(92, 75, 66, ${randomRange(0.6, 0.85)})` 
      : `rgba(135, 90, 55, ${randomRange(0.5, 0.8)})`;
    ctx.fillStyle = treeColor;
    ctx.beginPath();
    ctx.ellipse(x, hillY - treeH * 0.5, treeW, treeH, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Horizon mist band
  const mistGrad = ctx.createLinearGradient(0, 220, 0, 260);
  mistGrad.addColorStop(0, 'rgba(235, 205, 165, 0.5)');
  mistGrad.addColorStop(1, 'rgba(235, 205, 165, 0.0)');
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, 220, width, 40);

  // 3. Ground & Wheat Mass Underlay (Layered depth from horizon to front)
  const groundGrad = ctx.createLinearGradient(0, 240, 0, height);
  groundGrad.addColorStop(0.0, '#c29757');
  groundGrad.addColorStop(0.2, '#aa7e3d');
  groundGrad.addColorStop(0.5, '#7c5427');
  groundGrad.addColorStop(1.0, '#422a12');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, 240, width, height - 240);

  // Rolling terrain shadows and undulations
  for (let band = 0; band < 7; band++) {
    const yStart = 245 + band * 38;
    ctx.beginPath();
    ctx.moveTo(0, yStart);
    for (let x = 0; x <= width; x += 15) {
      const wave = Math.sin(x * 0.012 + band * 1.5) * 7 + Math.cos(x * 0.028) * 3;
      ctx.lineTo(x, yStart + wave);
    }
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();

    // Alternate lit ridges and shadowed hollows
    const shade = (band % 2 === 0) ? 'rgba(120, 75, 30, 0.18)' : 'rgba(235, 185, 105, 0.12)';
    ctx.fillStyle = shade;
    ctx.fill();
  }

  // 4. Background & Midground Wheat Stippling / Carpet
  // Densely drawn small stalks creating the continuous sea of dry late-season grain
  function drawDistantWheatLayer(count, minY, maxY, stalkH, minAlpha, maxAlpha) {
    for (let i = 0; i < count; i++) {
      const x = randomRange(0, width);
      const y = randomRange(minY, maxY);
      const h = stalkH * (0.7 + (y - minY) / (maxY - minY) * 0.6) * randomRange(0.8, 1.2);
      const lean = (x - sunX) * 0.012 + randomRange(-1.5, 3.5); // subtle drift away from sun & autumn wind

      // Tone changes with depth and position relative to sun backlight
      const distToSun = Math.abs(x - sunX);
      const backlight = Math.max(0, 1 - distToSun / 300);
      const alpha = randomRange(minAlpha, maxAlpha);

      const r = Math.floor(190 + backlight * 55);
      const g = Math.floor(145 + backlight * 45);
      const b = Math.floor(80 + backlight * 40);

      ctx.strokeStyle = `rgba(${r},${g},${b},${alpha})`;
      ctx.lineWidth = randomRange(0.7, 1.4);

      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + lean * 0.4, y - h * 0.6, x + lean, y - h);
      ctx.stroke();

      // Mini seed head
      if (h > 12) {
        ctx.strokeStyle = `rgba(${r + 15},${g + 15},${b + 10},${alpha * 1.1})`;
        ctx.beginPath();
        ctx.moveTo(x + lean, y - h);
        ctx.lineTo(x + lean * 1.25, y - h - h * 0.35);
        ctx.stroke();
      }
    }
  }

  // Distant layer (dense, soft)
  drawDistantWheatLayer(3500, 240, 290, 12, 0.3, 0.6);
  // Midground layer (growing larger, more defined)
  drawDistantWheatLayer(2800, 280, 360, 25, 0.4, 0.75);

  // 5. Detailed Foreground & Near-Midground Wheat Stalks
  // Realistic late-autumn wheat: drooped heads, dry awns/beards, golden-straw texture
  class WheatStalk {
    constructor(x, y, scale) {
      this.x = x;
      this.y = y;
      this.scale = scale;
      this.height = randomRange(130, 210) * scale;
      this.lean = randomRange(12, 38) * (x > 200 ? 1 : (random() > 0.3 ? 1 : -0.5));
      this.curveBias = randomRange(0.2, 0.5);
      this.headLength = randomRange(32, 52) * scale;
      this.headCurve = randomRange(0.3, 0.7);
      this.awnCount = Math.floor(randomRange(14, 22));
      this.awnLength = randomRange(28, 48) * scale;
      this.headDroop = randomRange(0.35, 0.85); // late autumn ears are dry and heavy
    }

    render(ctx) {
      const topX = this.x + this.lean;
      const topY = this.y - this.height;
      const ctrlX = this.x + this.lean * this.curveBias;
      const ctrlY = this.y - this.height * 0.55;

      // Color palette: straw ochre, bleached wheat, warm honey highlights
      const isLit = this.x > (sunX - 100);
      const baseR = isLit ? 225 : 185;
      const baseG = isLit ? 175 : 135;
      const baseB = isLit ? 95 : 65;

      // Stalk shadow / back
      ctx.strokeStyle = `rgba(${baseR - 45}, ${baseG - 40}, ${baseB - 25}, 0.85)`;
      ctx.lineWidth = Math.max(1, 2.2 * this.scale);
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.quadraticCurveTo(ctrlX, ctrlY, topX, topY);
      ctx.stroke();

      // Stalk sunlit highlight
      ctx.strokeStyle = `rgba(${baseR + 25}, ${baseG + 25}, ${baseB + 20}, 0.95)`;
      ctx.lineWidth = Math.max(0.6, 1.2 * this.scale);
      ctx.beginPath();
      ctx.moveTo(this.x + 0.5, this.y);
      ctx.quadraticCurveTo(ctrlX + 0.5, ctrlY, topX, topY);
      ctx.stroke();

      // Dry autumn leaves peeling from stalk
      const leafCount = Math.floor(randomRange(1, 3));
      for (let l = 0; l < leafCount; l++) {
        const leafAttach = 0.3 + l * 0.22;
        const lx = this.x * (1 - leafAttach) + ctrlX * leafAttach;
        const ly = this.y * (1 - leafAttach) + ctrlY * leafAttach;
        const lDir = (l % 2 === 0 ? 1 : -1);
        const lLen = randomRange(25, 45) * this.scale;
        
        ctx.strokeStyle = `rgba(${baseR - 10}, ${baseG - 20}, ${baseB - 15}, 0.7)`;
        ctx.lineWidth = Math.max(0.7, 1.3 * this.scale);
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.quadraticCurveTo(
          lx + lDir * lLen * 0.6, ly - lLen * 0.2,
          lx + lDir * lLen, ly + lLen * 0.4
        );
        ctx.stroke();
      }

      // Wheat Head (Spike): drooped zig-zag spikelets
      const headAngle = Math.atan2(topY - ctrlY, topX - ctrlX) + this.headDroop;
      const spikeEndX = topX + Math.cos(headAngle) * this.headLength;
      const spikeEndY = topY + Math.sin(headAngle) * this.headLength;

      // Spikelets along rachis
      const numSpikelets = Math.floor(randomRange(11, 16));
      const spikeletStep = 1 / numSpikelets;

      for (let i = 0; i < numSpikelets; i++) {
        const t = i * spikeletStep;
        // Position along the curving wheat head
        const spkX = topX + (spikeEndX - topX) * t + Math.sin(t * Math.PI) * 4 * this.scale;
        const spkY = topY + (spikeEndY - topY) * t;

        // Alternate spikelet sides
        const side = (i % 2 === 0) ? 1 : -1;
        const spkW = (6.5 - Math.abs(t - 0.4) * 4) * this.scale;
        const spkL = 8 * this.scale;

        // Spikelet body
        ctx.save();
        ctx.translate(spkX, spkY);
        ctx.rotate(headAngle + side * 0.38);

        // Autumn grain color: golden wheat husk with burnt edges
        const spkGrad = ctx.createLinearGradient(-spkW, 0, spkW, spkL);
        spkGrad.addColorStop(0, `rgba(${baseR + 25}, ${baseG + 25}, ${baseB + 20}, 0.95)`);
        spkGrad.addColorStop(0.6, `rgba(${baseR}, ${baseG - 10}, ${baseB - 10}, 0.9)`);
        spkGrad.addColorStop(1, `rgba(${baseR - 40}, ${baseG - 45}, ${baseB - 30}, 0.85)`);

        ctx.fillStyle = spkGrad;
        ctx.beginPath();
        ctx.ellipse(0, spkL * 0.5, Math.max(1, spkW * 0.7), spkL * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();

        // Delicate Awns (bristles / beards characteristic of dry wheat)
        const awnAng = -0.15 * side + randomRange(-0.1, 0.1);
        const curAwnLen = this.awnLength * (0.8 + (1 - t) * 0.4);
        
        ctx.strokeStyle = `rgba(${baseR + 35}, ${baseG + 30}, ${baseB + 20}, 0.65)`;
        ctx.lineWidth = Math.max(0.4, 0.65 * this.scale);
        ctx.beginPath();
        ctx.moveTo(0, spkL * 0.8);
        ctx.quadraticCurveTo(
          Math.sin(awnAng) * curAwnLen * 0.5 + side * 4,
          spkL + curAwnLen * 0.4,
          Math.sin(awnAng) * curAwnLen,
          spkL + curAwnLen
        );
        ctx.stroke();

        ctx.restore();
      }
    }
  }

  // Generate foreground stalks in multi-depth passes (back to front)
  const foregroundStalks = [];

  // Intermediate near-midground layer
  for (let i = 0; i < 140; i++) {
    const x = randomRange(-20, width + 30);
    const y = randomRange(370, 460);
    const scale = 0.35 + (y - 370) / (460 - 370) * 0.3;
    foregroundStalks.push(new WheatStalk(x, y, scale));
  }

  // Pure foreground large stalks
  for (let i = 0; i < 90; i++) {
    const x = randomRange(-30, width + 40);
    const y = randomRange(450, height + 40);
    const scale = 0.65 + (y - 450) / 90 * 0.55;
    foregroundStalks.push(new WheatStalk(x, y, scale));
  }

  // Sort stalks by bottom Y coordinate so proper occlusion happens
  foregroundStalks.sort((a, b) => a.y - b.y);

  // Render foreground stalks
  for (const stalk of foregroundStalks) {
    stalk.render(ctx);
  }

  // 6. Atmospheric Lighting & Depth Enhancements

  // Soft low sunbeam wash across field
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const beamGrad = ctx.createRadialGradient(sunX, sunY, 40, sunX - 100, sunY + 220, 480);
  beamGrad.addColorStop(0.0, 'rgba(255, 230, 170, 0.38)');
  beamGrad.addColorStop(0.4, 'rgba(230, 180, 110, 0.18)');
  beamGrad.addColorStop(0.8, 'rgba(180, 110, 50, 0.05)');
  beamGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = beamGrad;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();

  // Floating autumn dust / chaff particles catching the low slant light
  ctx.save();
  for (let p = 0; p < 85; p++) {
    const px = randomRange(0, width);
    const py = randomRange(180, 500);
    const pSize = randomRange(0.8, 2.4);
    const pAlpha = randomRange(0.2, 0.75);
    const pGlow = ctx.createRadialGradient(px, py, 0, px, py, pSize * 2.5);
    pGlow.addColorStop(0, `rgba(255, 245, 210, ${pAlpha})`);
    pGlow.addColorStop(1, 'rgba(240, 190, 100, 0)');
    ctx.fillStyle = pGlow;
    ctx.beginPath();
    ctx.arc(px, py, pSize * 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Soft subtle autumn vignette (cooler at top, warmer russet at bottom edges)
  const vigGrad = ctx.createRadialGradient(width * 0.5, height * 0.52, 180, width * 0.5, height * 0.52, 360);
  vigGrad.addColorStop(0.0, 'rgba(0, 0, 0, 0)');
  vigGrad.addColorStop(0.7, 'rgba(40, 25, 10, 0.08)');
  vigGrad.addColorStop(1.0, 'rgba(25, 15, 5, 0.42)');
  ctx.fillStyle = vigGrad;
  ctx.fillRect(0, 0, width, height);

  // Cinematic tone balance for late-autumn chill & warmth
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  const toneGrad = ctx.createLinearGradient(0, 0, 0, height);
  toneGrad.addColorStop(0.0, 'rgba(100, 130, 170, 0.22)'); // Crisp autumn chill in upper atmosphere
  toneGrad.addColorStop(0.45, 'rgba(245, 195, 120, 0.15)'); // Warm glow at horizon
  toneGrad.addColorStop(1.0, 'rgba(160, 95, 30, 0.25)');   // Rich dry earthy tones in field
  ctx.fillStyle = toneGrad;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
}