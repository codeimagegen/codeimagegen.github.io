async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  // -- Helper Functions --

  // Gradient generation helper
  const makeGradient = (stops) => {
    const grad = ctx.createLinearGradient(0, 0, 512, 0);
    stops.forEach((stop, i) => {
      const j = i / (stops.length - 1);
      grad.addColorStop(j, stop);
    });
    return grad;
  };

  // Noise function for texture
  const createNoise = (scale = 1) => {
    let id = 'id-' + Math.random();
    const div = document.createElement('canvas');
    div.width = 1; div.height = 1;
    const n = document.createElement('div');
    n.id = id;
    n.style.display = 'none';
    n.style.width = 512 * scale + 'px';
    n.style.height = 512 * scale + 'px';
    n.innerHTML = '<p>&nbsp;</p>';
    document.body.appendChild(n);
    const p = n.querySelector('p');
    const r = p.getBoundingClientRect();
    const w = r.width;
    const h = r.height;
    ctx.drawImage(div, 0, 0, 1, 1, 0, 0, w, h);
    document.body.removeChild(n);
    return ctx.getImageData(0, 0, w, h);
  };

  // Procedural Pumpkin Generation
  const createPumpkin = (x, y, scale, rot, colorOverride = null) => {
    const ctx = canvas.getContext('2d');
    
    // Colors
    const colors = {
      base: '#d84315',      // Pumpkin skin
      dark: '#bf360c',      // Shadows
      stem: '#4e342e',      // Stem
      highlight: '#ffcdd2', // Flesh highlight
      lines: '#3e2723',     // Grooves
      leaf: '#2e7d32'       // Leaves
    };
    
    const c = colorOverride || colors.base;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.rotate(rot);

    // 1. Draw Body (Ellipse with shading)
    const w = 40; const h = 30;
    
    // Base shape with shadow
    const g1 = ctx.createRadialGradient(-w/4, -h/4, 5, 0, 0, w);
    g1.addColorStop(0, c);
    g1.addColorStop(0.3, colors.dark);
    g1.addColorStop(1, c);
    ctx.fillStyle = g1;
    ctx.beginPath();
    ctx.ellipse(0, 0, w/2, h/2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rim highlight
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(w/2, 0, w/2, h/2, 0, 0, Math.PI * 2);
    ctx.stroke();

    // 2. Grooves (Vertical lines)
    ctx.strokeStyle = colors.lines;
    ctx.lineWidth = 1.5;
    ctx.lineCap = 'round';
    const numLines = 5;
    const lineSpace = w / (numLines + 1);
    
    for(let i=1; i<=numLines; i++) {
      ctx.beginPath();
      // Tapering lines
      const topY = -h/2;
      const botY = h/2;
      // Add a curve to the lines
      ctx.moveTo(-lineSpace * (i + 0.5), topY);
      ctx.quadraticCurveTo(0, (topY + botY)/2, lineSpace * (i + 0.5), botY);
      ctx.stroke();
    }
    
    // Horizontal ribbing
    for(let i=0; i<3; i++) {
        ctx.beginPath();
        ctx.moveTo(-w/2, -h/2 + (i+1)*h/4);
        ctx.lineTo(w/2, -h/2 + (i+1)*h/4);
        ctx.lineWidth = 3;
        ctx.strokeStyle = 'rgba(62, 39, 35, 0.2)';
        ctx.stroke();
        ctx.lineWidth = 1.5;
    }

    // 3. Stem
    ctx.translate(5, -h/2 - 5);
    ctx.rotate(-Math.PI / 8);
    ctx.fillStyle = colors.stem;
    ctx.beginPath();
    ctx.ellipse(0, 0, 6, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 4. Leaves (Procedural jagged shapes)
    for(let l=0; l<3; l++) {
        const lx = (Math.random() - 0.5) * 20;
        const ly = (Math.random() - 0.5) * 20;
        ctx.translate(lx, ly);
        
        ctx.strokeStyle = colors.leaf;
        ctx.lineWidth = 3;
        ctx.fillStyle = 'rgba(46, 125, 50, 0.8)';
        
        ctx.beginPath();
        const points = [
            {x:0, y:15},
            {x:10, y:5},
            {x:5, y:-2},
            {x:-8, y:-2},
            {x:-5, y:8}
        ];
        
        ctx.moveTo(0,0);
        points.forEach(p => {
            ctx.quadraticCurveTo(p.x/2, p.y/2, p.x, p.y);
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        
        ctx.restore(); // Reset leaf context
    }

    ctx.restore();
  };

  // -- Render Scene --

  // 1. Sky
  const skyGrad = makeGradient(['#1a1a2e', '#16213e', '#4a1c40']);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 512);

  // 2. Sun
  const sunGrad = ctx.createRadialGradient(350, 50, 20, 350, 50, 100);
  sunGrad.addColorStop(0, '#ffd700');
  sunGrad.addColorStop(1, 'rgba(255, 200, 0, 0.4)');
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(350, 50, 100, 0, Math.PI * 2);
  ctx.fill();

  // 3. Silhouette Trees (Back layer)
  // Simple jagged tree shapes
  const drawTree = (x, y, scale) => {
      ctx.beginPath();
      ctx.moveTo(x, y);
      for(let i=1; i<6; i++) {
          const width = 20 * scale + (i * 10 * scale);
          const height = 30 * scale + (i * 5 * scale);
          const offset = (Math.random() - 0.5) * 5 * scale;
          ctx.lineTo(x + width/2 + offset, y - height);
      }
      ctx.lineTo(x, y);
      ctx.fillStyle = '#0f0f0f';
      ctx.fill();
      
      // Tree trunk
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(x - 2*scale, y - 10*scale, 4*scale, 10*scale);
  };

  drawTree(50, 400, 2.0);
  drawTree(120, 420, 1.5);
  drawTree(200, 450, 2.5);
  drawTree(350, 400, 1.8);
  drawTree(450, 410, 1.2);

  // 4. Ground (Grass)
  const grassGrad = makeGradient(['#2e7d32', '#66bb6a']);
  ctx.fillStyle = grassGrad;
  ctx.fillRect(0, 420, 512, 92);

  // Add noise to ground for texture
  const noiseData = createNoise(0.5);
  const img = new Image();
  img.src = canvas.toDataURL();
  img.onload = () => {
    ctx.drawImage(img, 0, 420, 512, 92, 0, 420, 512, 92);
    
    // Render Pumpkins
    renderPumpkins();
    
    // Add subtle grain to entire image
    addGrain();
  };
}

async function renderPumpkins() {
  const ctx = canvas.getContext('2d');
  const pumpkins = [
    {x: 150, y: 380, s: 1.5},
    {x: 300, y: 360, s: 2.2},
    {x: 400, y: 390, s: 1.2},
    {x: 80, y: 360, s: 1.0}
  ];

  pumpkins.forEach(p => {
      createPumpkin(p.x, p.y, p.s, 0, null);
  });
  
  // Add one pumpkin in the very front, slightly larger
  createPumpkin(260, 410, 1.4, 0.1, '#c23616');
}

function addGrain() {
  const w = 512;
  const h = 512;
  const imgData = ctx.getImageData(0, 0, w, h);
  const buffer = imgData.data;
  
  for (let i = 0; i < buffer.length; i += 4) {
      // Simple random noise
      const val = 30 + Math.random() * 50;
      const factor = 0.1;
      buffer[i]     = Math.min(255, Math.max(0, buffer[i]     + (Math.random() < 0.5 ? -val : val) * factor));
      buffer[i+1]   = Math.min(255, Math.max(0, buffer[i+1]   + (Math.random() < 0.5 ? -val : val) * factor));
      buffer[i+2]   = Math.min(255, Math.max(0, buffer[i+2]   + (Math.random() < 0.5 ? -val : val) * factor));
  }
  
  ctx.putImageData(imgData, 0, 0);
}

// Initial Draw
render(canvas.parentElement);