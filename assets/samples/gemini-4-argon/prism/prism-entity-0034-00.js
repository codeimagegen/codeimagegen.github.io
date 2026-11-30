async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Helper for gradients
  function radGrad(x, y, r1, r2, colors) {
    const g = ctx.createRadialGradient(x, y, r1, x, y, r2);
    colors.forEach(([stop, col]) => g.addColorStop(stop, col));
    return g;
  }

  function linGrad(x1, y1, x2, y2, colors) {
    const g = ctx.createLinearGradient(x1, y1, x2, y2);
    colors.forEach(([stop, col]) => g.addColorStop(stop, col));
    return g;
  }

  // 1. Dark Stadium Background
  ctx.fillStyle = linGrad(0, 0, 0, 512, [
    [0, '#05021a'],
    [0.5, '#0d0630'],
    [1, '#02000a']
  ]);
  ctx.fillRect(0, 0, 512, 512);

  // 2. Distant Crowd & Xylobands (Glowing Wristbands)
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const bandColors = ['#ff0055', '#00ffcc', '#ffff00', '#ff00ff', '#0088ff', '#ffffff'];
  for (let i = 0; i < 600; i++) {
    const x = Math.random() * 512;
    const y = 180 + Math.pow(Math.random(), 1.5) * 300;
    const r = Math.random() * 2.5 + 0.5;
    const col = bandColors[Math.floor(Math.random() * bandColors.length)];
    
    ctx.fillStyle = col;
    ctx.globalAlpha = Math.random() * 0.6 + 0.1;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    // Occasional Bokeh
    if (Math.random() < 0.08) {
      ctx.globalAlpha = Math.random() * 0.2;
      ctx.beginPath();
      ctx.arc(x, y, r * 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // 3. Stage Lasers & Volumetric Lights (Behind Drummer)
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  
  // Big ambient washes
  ctx.fillStyle = radGrad(150, 250, 10, 300, [[0, 'rgba(0, 180, 255, 0.4)'], [1, 'rgba(0,0,0,0)']]);
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = radGrad(400, 150, 10, 350, [[0, 'rgba(255, 0, 128, 0.4)'], [1, 'rgba(0,0,0,0)']]);
  ctx.fillRect(0, 0, 512, 512);

  // Laser Beams
  const lasers = [
    { x1: 256, y1: -20, x2: -100, y2: 400, col: 'rgba(0, 255, 200, 0.25)', w: 40 },
    { x1: 256, y1: -20, x2: 100, y2: 512, col: 'rgba(0, 150, 255, 0.2)', w: 80 },
    { x1: 256, y1: -20, x2: 350, y2: 512, col: 'rgba(255, 0, 150, 0.2)', w: 90 },
    { x1: 256, y1: -20, x2: 600, y2: 400, col: 'rgba(255, 220, 0, 0.2)', w: 50 },
    { x1: 80, y1: 0, x2: 200, y2: 512, col: 'rgba(255, 255, 255, 0.15)', w: 30 },
  ];

  lasers.forEach(l => {
    ctx.beginPath();
    ctx.moveTo(l.x1 - 5, l.y1);
    ctx.lineTo(l.x2 - l.w, l.y2);
    ctx.lineTo(l.x2 + l.w, l.y2);
    ctx.lineTo(l.x1 + 5, l.y1);
    ctx.closePath();
    ctx.fillStyle = linGrad(l.x1, l.y1, l.x2, l.y2, [[0, l.col], [1, 'rgba(0,0,0,0)']]);
    ctx.fill();
  });
  ctx.restore();

  // 4. Background: Drummer (Will Champion) & Drum Kit
  ctx.save();
  // Riser
  ctx.fillStyle = '#080612';
  ctx.fillRect(20, 410, 220, 102);
  ctx.strokeStyle = '#00ffff';
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 410, 220, 2);

  // Drummer Silhouette (Action pose)
  ctx.fillStyle = '#120a2a';
  ctx.beginPath();
  ctx.arc(130, 285, 14, 0, Math.PI * 2); // Head
  ctx.fill();
  
  // Torso & Arms
  ctx.beginPath();
  ctx.moveTo(110, 350);
  ctx.lineTo(115, 302); // Left shoulder
  ctx.lineTo(85, 275);  // Left arm up
  ctx.lineTo(90, 270);
  ctx.lineTo(122, 298);
  ctx.lineTo(145, 302); // Right shoulder
  ctx.lineTo(175, 290); // Right arm out
  ctx.lineTo(175, 298);
  ctx.lineTo(148, 312);
  ctx.lineTo(145, 350);
  ctx.fill();

  // Rim light on drummer
  ctx.strokeStyle = 'rgba(0, 255, 255, 0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(130, 285, 14, -Math.PI*0.8, Math.PI*0.2);
  ctx.stroke();

  // Drumsticks
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(87, 272); ctx.lineTo(65, 245);
  ctx.moveTo(175, 294); ctx.lineTo(205, 280);
  ctx.stroke();

  // Drum Kit
  // Bass Drum
  ctx.fillStyle = '#060311';
  ctx.strokeStyle = '#ff00aa';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(135, 375, 38, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  
  // Bass drum colorful decal (Coldplay style)
  ctx.save();
  ctx.clip();
  ctx.fillStyle = radGrad(135, 375, 2, 35, [[0, '#ffff00'], [0.4, '#ff0055'], [0.8, '#00ccff'], [1, '#060311']]);
  ctx.globalAlpha = 0.6;
  ctx.fillRect(90, 330, 90, 90);
  ctx.restore();

  // Toms & Snare
  ctx.fillStyle = '#181030';
  ctx.strokeStyle = '#00ffff';
  ctx.lineWidth = 1.5;
  // Rack Tom 1
  ctx.fillRect(100, 325, 26, 18);
  ctx.strokeRect(100, 325, 26, 18);
  // Rack Tom 2
  ctx.fillRect(132, 325, 28, 20);
  ctx.strokeRect(132, 325, 28, 20);
  // Floor Tom
  ctx.fillRect(168, 350, 35, 45);
  ctx.strokeRect(168, 350, 35, 45);
  // Snare
  ctx.fillRect(75, 345, 30, 14);
  ctx.strokeRect(75, 345, 30, 14);

  // Cymbals & Stands
  ctx.strokeStyle = '#88aaff';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  // Left CrashStand
  ctx.moveTo(65, 265); ctx.lineTo(80, 410);
  // Right Ride Stand
  ctx.moveTo(205, 285); ctx.lineTo(190, 410);
  // Hi-hat
  ctx.moveTo(55, 315); ctx.lineTo(55, 410);
  ctx.stroke();

  // Cymbal discs (glowing gold/cyan)
  ctx.fillStyle = '#ffdd88';
  ctx.beginPath();
  ctx.ellipse(65, 265, 24, 4, 0.2, 0, Math.PI * 2);
  ctx.ellipse(205, 285, 28, 5, -0.15, 0, Math.PI * 2);
  ctx.ellipse(55, 315, 18, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Stage Haze over Drummer
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = radGrad(130, 350, 10, 180, [[0, 'rgba(100, 0, 255, 0.25)'], [1, 'rgba(0,0,0,0)']]);
  ctx.fillRect(0, 150, 300, 362);
  ctx.restore();


  // 5. Foreground: Chris Martin
  ctx.save();

  // --- Torso & Jacket ---
  // T-shirt base
  ctx.fillStyle = '#1a1c24';
  ctx.beginPath();
  ctx.moveTo(230, 512);
  ctx.lineTo(240, 250);
  ctx.lineTo(390, 240);
  ctx.lineTo(410, 512);
  ctx.closePath();
  ctx.fill();

  // Jacket Left Side
  ctx.fillStyle = linGrad(220, 250, 300, 400, [[0, '#2a3546'], [1, '#10141d']]);
  ctx.beginPath();
  ctx.moveTo(220, 512);
  ctx.lineTo(225, 240); // Shoulder
  ctx.lineTo(280, 225); // Neck
  ctx.lineTo(295, 350); // Lapel inner
  ctx.lineTo(275, 512);
  ctx.closePath();
  ctx.fill();

  // Jacket Right Side
  ctx.fillStyle = linGrad(350, 230, 420, 400, [[0, '#252f3d'], [1, '#0c0f17']]);
  ctx.beginPath();
  ctx.moveTo(340, 512);
  ctx.lineTo(335, 340);
  ctx.lineTo(345, 220); // Neck
  ctx.lineTo(415, 245); // Right Shoulder
  ctx.lineTo(420, 512);
  ctx.closePath();
  ctx.fill();

  // Colorful patches/stripes on jacket (Music of the Spheres / Mylo Xyloto vibe)
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#ff0066';
  ctx.beginPath(); ctx.moveTo(235, 270); ctx.lineTo(265, 275); ctx.stroke();
  ctx.strokeStyle = '#00ffcc';
  ctx.beginPath(); ctx.moveTo(233, 280); ctx.lineTo(263, 285); ctx.stroke();
  ctx.strokeStyle = '#ffcc00';
  ctx.beginPath(); ctx.moveTo(231, 290); ctx.lineTo(261, 295); ctx.stroke();

  // --- Guitar Strap (Behind Neck, Over Shoulder) ---
  ctx.fillStyle = '#111';
  ctx.strokeStyle = '#444';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(245, 235);
  ctx.lineTo(265, 230);
  ctx.lineTo(245, 360);
  ctx.lineTo(225, 360);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  // --- Neck & Head (Tilted back in passion) ---
  ctx.save();
  ctx.translate(310, 210);
  ctx.rotate(0.28); // Tilt back and right

  // Neck
  ctx.fillStyle = linGrad(-25, -20, 20, 40, [[0, '#ffdfb0'], [0.4, '#d99b78'], [1, '#6e3b2b']]);
  ctx.beginPath();
  ctx.moveTo(-22, -10);
  ctx.lineTo(22, -10);
  ctx.lineTo(28, 45);
  ctx.lineTo(-28, 40);
  ctx.closePath();
  ctx.fill();

  // Neck tendons / shading (straining singing)
  ctx.strokeStyle = 'rgba(120, 50, 40, 0.5)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-10, 5); ctx.lineTo(-15, 35);
  ctx.moveTo(8, 10); ctx.lineTo(10, 38);
  ctx.stroke();

  // Head Base
  ctx.fillStyle = linGrad(-45, -70, 30, 0, [
    [0, '#fff3db'], // Strong stage light on forehead/nose
    [0.25, '#f2b896'],
    [0.65, '#ba7156'],
    [1, '#5e2b38']  // Deep shadow/magenta bounce on back
  ]);
  ctx.beginPath();
  ctx.moveTo(-25, 5); // Chin
  ctx.quadraticCurveTo(-42, 5, -45, -15); // Jaw to mouth
  ctx.lineTo(-42, -35); // Mouth to nose base
  ctx.lineTo(-52, -42); // Nose tip
  ctx.lineTo(-40, -58); // Nose bridge
  ctx.quadraticCurveTo(-42, -78, -20, -85); // Forehead
  ctx.quadraticCurveTo(15, -90, 30, -60); // Crown
  ctx.quadraticCurveTo(38, -25, 20, 5); // Back of head
  ctx.closePath();
  ctx.fill();

  // Flush/Sweat sheen on cheek
  ctx.fillStyle = radGrad(-25, -40, 2, 25, [[0, 'rgba(255, 220, 200, 0.6)'], [0.5, 'rgba(255, 80, 100, 0.2)'], [1, 'rgba(0,0,0,0)']]);
  ctx.beginPath(); ctx.arc(-25, -40, 25, 0, Math.PI*2); ctx.fill();

  // Open Singing Mouth
  ctx.fillStyle = '#2b0912';
  ctx.beginPath();
  ctx.ellipse(-36, -22, 10, 13, 0.15, 0, Math.PI * 2);
  ctx.fill();
  // Upper teeth
  ctx.fillStyle = '#fff5ea';
  ctx.beginPath();
  ctx.moveTo(-44, -28);
  ctx.lineTo(-29, -26);
  ctx.lineTo(-30, -22);
  ctx.lineTo(-44, -24);
  ctx.closePath();
  ctx.fill();
  // Tongue
  ctx.fillStyle = '#a83246';
  ctx.beginPath();
  ctx.arc(-34, -14, 6, 0, Math.PI, true);
  ctx.fill();

  // Closed Eye (Passionate squint)
  ctx.strokeStyle = '#522618';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-38, -53);
  ctx.quadraticCurveTo(-28, -48, -20, -53);
  ctx.stroke();
  // Crow's feet / expression lines
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-20, -53); ctx.lineTo(-13, -56);
  ctx.moveTo(-20, -52); ctx.lineTo(-14, -50);
  // Nasolabial fold (deep when singing)
  ctx.moveTo(-40, -40); ctx.quadraticCurveTo(-25, -30, -24, -15);
  ctx.stroke();

  // Eyebrow (Furrowed upwards)
  ctx.strokeStyle = '#6b492b';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-40, -61);
  ctx.quadraticCurveTo(-28, -62, -18, -57);
  ctx.stroke();

  // Stubble / Beard
  ctx.fillStyle = 'rgba(80, 55, 40, 0.35)';
  ctx.beginPath();
  ctx.moveTo(-43, -38);
  ctx.lineTo(-30, -32);
  ctx.lineTo(-20, -10);
  ctx.lineTo(5, -15);
  ctx.lineTo(15, 5);
  ctx.lineTo(-28, 8);
  ctx.quadraticCurveTo(-45, 5, -45, -15);
  ctx.closePath();
  ctx.fill();
  // Stubble texture
  ctx.fillStyle = 'rgba(50, 30, 20, 0.4)';
  for(let i=0; i<120; i++) {
    const sx = -44 + Math.random()*55;
    const sy = -35 + Math.random()*42;
    if (sx < -26 && sy > -32 && sy < -10) continue; // skip mouth inside
    ctx.fillRect(sx, sy, 1, 1.5);
  }

  // Ear & In-Ear Monitor (IEM)
  ctx.fillStyle = '#c98266';
  ctx.beginPath();
  ctx.ellipse(4, -35, 7, 13, 0.2, 0, Math.PI * 2);
  ctx.fill();
  // IEM piece (Custom molded blue/glowing)
  ctx.fillStyle = '#00d0ff';
  ctx.beginPath();
  ctx.ellipse(3, -35, 4, 6, 0.2, 0, Math.PI * 2);
  ctx.fill();
  // IEM wire
  ctx.strokeStyle = '#ccc';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(4, -40);
  ctx.quadraticCurveTo(12, -48, 12, -30);
  ctx.lineTo(18, 25);
  ctx.stroke();

  // Hair (Textured, slightly messy blonde/brown with bright backlight)
  ctx.fillStyle = '#4a321a';
  ctx.beginPath();
  ctx.moveTo(-25, -82);
  ctx.quadraticCurveTo(-5, -98, 25, -80);
  ctx.quadraticCurveTo(45, -55, 32, -15);
  ctx.quadraticCurveTo(25, -5, 18, -5);
  ctx.quadraticCurveTo(15, -35, 8, -45);
  ctx.quadraticCurveTo(-5, -50, -10, -68);
  ctx.closePath();
  ctx.fill();

  // Hair Spikes & Highlights (Golden rim light)
  ctx.strokeStyle = '#ffeba8';
  ctx.lineWidth = 2;
  for (let i = 0; i < 25; i++) {
    const t = i / 25;
    const hx = -30 + t * 50;
    const hy = -80 - Math.sin(t * Math.PI) * 12;
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.quadraticCurveTo(hx + 5, hy - 12, hx + 15, hy - 8 + Math.random()*10);
    ctx.stroke();
  }

  ctx.restore(); // End Head

  // --- Left Arm (Reaching to guitar neck) ---
  ctx.fillStyle = '#151922'; // Jacket sleeve
  ctx.beginPath();
  ctx.moveTo(225, 245);
  ctx.lineTo(140, 310);
  ctx.lineTo(105, 240); // Forearm up to neck
  ctx.lineTo(135, 230);
  ctx.lineTo(165, 275);
  ctx.lineTo(240, 270);
  ctx.closePath();
  ctx.fill();
  // Cyan rim light on left arm
  ctx.strokeStyle = '#00e5ff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(225, 245); ctx.lineTo(140, 310); ctx.lineTo(105, 240);
  ctx.stroke();


  // 6. The Acoustic Guitar (Custom Painted Coldplay Style)
  ctx.save();
  ctx.translate(290, 395);
  ctx.rotate(-0.42); // Angled up!

  // Guitar Body Drop Shadow / 3D Depth
  ctx.fillStyle = '#140904';
  ctx.beginPath();
  ctx.moveTo(-75, -82);
  ctx.bezierCurveTo(-15, -90, -10, -40, 20, -45);
  ctx.bezierCurveTo(50, -50, 70, -85, 115, -75);
  ctx.bezierCurveTo(165, -65, 165, 65, 115, 75);
  ctx.bezierCurveTo(70, 85, 50, 50, 20, 45);
  ctx.bezierCurveTo(-10, 40, -15, 90, -75, 82);
  ctx.bezierCurveTo(-115, 75, -115, -75, -75, -82);
  ctx.translate(-8, 12);
  ctx.fill();
  ctx.translate(8, -12);

  // Guitar Body Soundboard
  ctx.beginPath();
  ctx.moveTo(-75, -82); // Upper bout top
  ctx.bezierCurveTo(-25, -88, -15, -45, 15, -48); // Waist top
  ctx.bezierCurveTo(45, -50, 65, -95, 115, -85); // Lower bout top
  ctx.bezierCurveTo(170, -75, 170, 75, 115, 85); // Bottom edge
  ctx.bezierCurveTo(65, 95, 45, 50, 15, 48); // Waist bottom
  ctx.bezierCurveTo(-15, 45, -25, 88, -75, 82); // Upper bout bottom
  ctx.bezierCurveTo(-115, 75, -115, -75, -75, -82); // Neck edge
  ctx.closePath();

  // Base Wood/Dark Paint
  ctx.fillStyle = linGrad(-100, -80, 150, 80, [
    [0, '#2b1d28'],
    [0.4, '#1a121b'],
    [1, '#0a070c']
  ]);
  ctx.fill();

  // Clip to guitar body for custom art & reflections
  ctx.save();
  ctx.clip();

  // Stage Light Sheen on Guitar
  ctx.fillStyle = radGrad(-30, -40, 5, 120, [[0, 'rgba(255, 220, 180, 0.35)'], [1, 'rgba(0,0,0,0)']]);
  ctx.fillRect(-120, -100, 300, 200);

  // Colorful Graffiti / Splatter Art on Guitar
  const artColors = ['#00ffcc', '#ff0066', '#ffcc00', '#aaff00', '#ff00ff', '#ffffff'];
  // Painted circles/planets
  ctx.fillStyle = '#ff0055';
  ctx.beginPath(); ctx.arc(90, 45, 22, 0, Math.PI*2); ctx.fill();
  ctx.strokeStyle = '#ffcc00'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(90, 45, 34, 8, 0.5, 0, Math.PI*2); ctx.stroke();

  ctx.fillStyle = '#00d0ff';
  ctx.beginPath(); ctx.arc(50, -55, 14, 0, Math.PI*2); ctx.fill();

  // Paint splatters & strokes
  for (let i = 0; i < 85; i++) {
    ctx.fillStyle = artColors[i % artColors.length];
    ctx.globalAlpha = 0.7;
    const gx = -90 + Math.random() * 240;
    const gy = -85 + Math.random() * 170;
    const gr = Math.random() * 6 + 1;
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore(); // End Guitar Clip

  // Guitar Cream Binding (Edge outline)
  ctx.strokeStyle = '#ffeedd';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Pickguard
  ctx.fillStyle = 'rgba(20, 8, 12, 0.85)';
  ctx.beginPath();
  ctx.moveTo(-25, 15);
  ctx.quadraticCurveTo(15, 15, 25, 45);
  ctx.quadraticCurveTo(5, 65, -20, 50);
  ctx.quadraticCurveTo(-5, 35, -25, 15);
  ctx.fill();

  // Soundhole & Rosette
  ctx.beginPath();
  ctx.arc(-28, 0, 34, 0, Math.PI * 2);
  ctx.strokeStyle = '#00ffcc';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-28, 0, 30, 0, Math.PI * 2);
  ctx.fillStyle = '#040205';
  ctx.fill();
  ctx.strokeStyle = '#ff0066';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Bridge
  ctx.fillStyle = '#110b09';
  ctx.fillRect(55, -28, 16, 56);
  // Saddle (White bone)
  ctx.fillStyle = '#fff8ee';
  ctx.fillRect(60, -22, 3, 44);

  // Guitar Neck & Fretboard
  ctx.fillStyle = '#1c1311';
  ctx.beginPath();
  ctx.moveTo(-65, -14);
  ctx.lineTo(-270, -10);
  ctx.lineTo(-270, 10);
  ctx.lineTo(-65, 14);
  ctx.closePath();
  ctx.fill();
  // Neck bottom shadow/wood
  ctx.fillStyle = '#4a2818';
  ctx.beginPath();
  ctx.moveTo(-85, 14);
  ctx.lineTo(-270, 10);
  ctx.lineTo(-270, 16);
  ctx.lineTo(-85, 22);
  ctx.closePath();
  ctx.fill();

  // Frets
  ctx.strokeStyle = '#b8c4d0';
  ctx.lineWidth = 1.2;
  let fretX = -70;
  let spacing = 8;
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    ctx.moveTo(fretX, -13);
    ctx.lineTo(fretX, 13);
    ctx.stroke();
    fretX -= spacing;
    spacing *= 1.035;
  }

  // Headstock
  ctx.fillStyle = '#120a08';
  ctx.beginPath();
  ctx.moveTo(-270, -10);
  ctx.lineTo(-325, -16);
  ctx.lineTo(-330, 16);
  ctx.lineTo(-270, 12);
  ctx.closePath();
  ctx.fill();
  // Tuning Pegs
  ctx.fillStyle = '#ffd700';
  for (let i = 0; i < 3; i++) {
    const px = -282 - i * 15;
    ctx.fillRect(px, -22, 4, 6);
    ctx.fillRect(px, 16, 4, 6);
  }

  // Guitar Strings (Glowing in stage light)
  ctx.strokeStyle = 'rgba(255, 250, 230, 0.75)';
  ctx.lineWidth = 0.8;
  for (let i = 0; i < 6; i++) {
    const sy1 = -16 + i * 6.4;
    const sy2 = -8 + i * 3.2;
    ctx.beginPath();
    ctx.moveTo(62, sy1);
    ctx.lineTo(-270, sy2);
    ctx.stroke();
  }

  // Left Hand Fingers (Fretting a chord on the neck)
  ctx.fillStyle = '#e09e7d';
  const handX = -195;
  // Thumb peeking over top
  ctx.beginPath();
  ctx.ellipse(handX + 8, -15, 6, 9, -0.3, 0, Math.PI * 2);
  ctx.fill();
  // 4 Fingers curling from bottom
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#e8a888' : '#d18e6d';
    ctx.beginPath();
    ctx.roundRect(handX - i * 9, -6 + (i%2)*4, 8, 24, 4);
    ctx.fill();
  }
  // Colored wristbands on Left Wrist (Iconic Chris Martin look)
  ctx.save();
  ctx.translate(handX - 10, 26);
  ctx.rotate(0.4);
  ctx.fillStyle = '#ff0055'; ctx.fillRect(-15, 0, 32, 7);
  ctx.fillStyle = '#00ccff'; ctx.fillRect(-15, 7, 32, 7);
  ctx.fillStyle = '#ffcc00'; ctx.fillRect(-15, 14, 32, 5);
  ctx.restore();

  ctx.restore(); // End Guitar Transform


  // --- Right Arm & Strumming Hand (In front of guitar) ---
  // Right Sleeve & Forearm
  ctx.fillStyle = '#12161f'; // Sleeve
  ctx.beginPath();
  ctx.moveTo(405, 245); // Shoulder
  ctx.lineTo(445, 360); // Elbow
  ctx.lineTo(395, 385);
  ctx.lineTo(370, 290);
  ctx.closePath();
  ctx.fill();

  // Bare Forearm
  ctx.fillStyle = linGrad(440, 350, 310, 390, [[0, '#784234'], [0.6, '#d48d6f'], [1, '#f7c19e']]);
  ctx.beginPath();
  ctx.moveTo(435, 350);
  ctx.lineTo(335, 395); // Wrist
  ctx.lineTo(325, 370);
  ctx.lineTo(400, 330);
  ctx.closePath();
  ctx.fill();

  // Sweatband on Right Wrist
  ctx.fillStyle = '#1c2b4b';
  ctx.beginPath();
  ctx.moveTo(350, 390); ctx.lineTo(332, 397); ctx.lineTo(322, 370); ctx.lineTo(340, 363);
  ctx.fill();
  // Red/White stripe on sweatband
  ctx.strokeStyle = '#ff2244'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(342, 393); ctx.lineTo(332, 366); ctx.stroke();

  // Right Hand (Strumming with motion & "= " Love symbol on back of hand)
  ctx.fillStyle = '#f2b491';
  ctx.beginPath();
  ctx.moveTo(332, 396);
  ctx.lineTo(295, 412); // Fingers
  ctx.lineTo(282, 395);
  ctx.lineTo(295, 372); // Thumb area
  ctx.lineTo(325, 370);
  ctx.closePath();
  ctx.fill();

  // Strumming motion blur streaks
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 230, 200, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(340, 380, 55, 2.4, 3.3);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(340, 380, 48, 2.5, 3.2);
  ctx.stroke();
  ctx.restore();

  ctx.restore(); // End Chris Martin


  // 7. Microphone & Stand (Left Foreground, angled to his mouth)
  ctx.save();
  // Stand pole
  ctx.strokeStyle = '#181c24';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(155, 512);
  ctx.lineTo(215, 225);
  ctx.stroke();
  // Specular highlight on chrome stand
  ctx.strokeStyle = '#ffeedd';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(157, 512);
  ctx.lineTo(217, 225);
  ctx.stroke();

  // Boom arm joint
  ctx.fillStyle = '#0a0c10';
  ctx.beginPath();
  ctx.arc(215, 225, 8, 0, Math.PI * 2);
  ctx.fill();

  // Mic Clip & Body (Angled towards mouth at ~270, 195)
  ctx.translate(215, 225);
  ctx.rotate(-0.48);
  
  // Coloured tape on mic (Coldplay detail)
  ctx.fillStyle = '#111';
  ctx.fillRect(0, -5, 42, 10);
  ctx.fillStyle = '#ff0066';
  ctx.fillRect(12, -5, 6, 10);
  ctx.fillStyle = '#00ffcc';
  ctx.fillRect(20, -5, 6, 10);

  // Mic Grille (Silver mesh with strong highlight)
  ctx.fillStyle = radGrad(48, -3, 1, 12, [[0, '#ffffff'], [0.4, '#a0aab8'], [1, '#252a34']]);
  ctx.beginPath();
  ctx.arc(48, 0, 9.5, 0, Math.PI * 2);
  ctx.fill();
  // Grille ring
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(45, -9); ctx.lineTo(45, 9); ctx.stroke();

  // Mic Cable wrapping down
  ctx.restore();
  ctx.strokeStyle = '#0d0f14';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(215, 225);
  ctx.bezierCurveTo(185, 250, 220, 310, 185, 360);
  ctx.bezierCurveTo(160, 400, 190, 450, 165, 512);
  ctx.stroke();


  // 8. Dramatic Stage Lighting, Lens Flare & Confetti
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Main Key Spotlight (Top Left Warm Gold/White)
  const keySpot = radGrad(210, 120, 5, 320, [
    [0, 'rgba(255, 250, 230, 0.95)'],
    [0.15, 'rgba(255, 210, 140, 0.55)'],
    [0.45, 'rgba(255, 120, 60, 0.18)'],
    [1, 'rgba(0, 0, 0, 0)']
  ]);
  ctx.fillStyle = keySpot;
  ctx.fillRect(0, 0, 512, 512);

  // Anamorphic Horizontal Lens Flare across Spotlight
  ctx.fillStyle = linGrad(0, 120, 512, 120, [
    [0, 'rgba(0, 200, 255, 0)'],
    [0.2, 'rgba(150, 230, 255, 0.35)'],
    [0.41, 'rgba(255, 255, 255, 0.85)'],
    [0.6, 'rgba(150, 230, 255, 0.35)'],
    [1, 'rgba(0, 200, 255, 0)']
  ]);
  ctx.beginPath();
  ctx.ellipse(210, 120, 240, 3.5, -0.05, 0, Math.PI * 2);
  ctx.fill();

  // Secondary Diagonal Flare Ray hitting Chris's face
  ctx.save();
  ctx.translate(210, 120);
  ctx.rotate(0.55);
  ctx.fillStyle = radGrad(0, 0, 0, 180, [[0, 'rgba(255, 240, 200, 0.5)'], [1, 'rgba(0,0,0,0)']]);
  ctx.beginPath();
  ctx.ellipse(60, 0, 140, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Confetti & Floating Stage Dust Motes
  const confettiColors = ['#ff0066', '#00ffcc', '#ffee00', '#ffffff', '#ff66ff', '#00aaff'];
  for (let i = 0; i < 160; i++) {
    const cx = Math.random() * 512;
    const cy = Math.random() * 512;
    const isConfetti = Math.random() < 0.45;
    
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.random() * Math.PI);
    
    if (isConfetti) {
      // Fluttering paper confetti (butterflies/rectangles)
      ctx.fillStyle = confettiColors[Math.floor(Math.random() * confettiColors.length)];
      ctx.globalAlpha = Math.random() * 0.75 + 0.15;
      const w = Math.random() * 5 + 2;
      const h = Math.random() * 3 + 1;
      ctx.fillRect(-w/2, -h/2, w, h);
    } else {
      // Illuminated sweat/dust droplets near the spotlight
      const distToLight = Math.hypot(cx - 240, cy - 160);
      if (distToLight < 220) {
        ctx.fillStyle = '#fff5dd';
        ctx.globalAlpha = (1 - distToLight / 220) * 0.7;
        ctx.beginPath();
        ctx.arc(0, 0, Math.random() * 1.5 + 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  ctx.restore();

  // 9. Final Cinematic Vignette & Color Grade
  ctx.save();
  const vig = radGrad(256, 256, 180, 370, [
    [0, 'rgba(0,0,0,0)'],
    [0.7, 'rgba(5, 0, 15, 0.25)'],
    [1, 'rgba(2, 0, 8, 0.75)']
  ]);
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();
}