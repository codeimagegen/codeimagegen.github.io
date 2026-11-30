async function render(stage) {
  const ctx = stage.getContext('2d');
  const width = stage.width;
  const height = stage.height;
  const centerX = width / 2;
  const centerY = height / 2;

  // Configuration
  const floorAngle = Math.PI / 35; // Slight angle to show perspective
  const perspectiveScale = (e) => e.x - (e.y - centerY);
  
  // Palette
  const colors = {
    floorBase: '#D2B48C',
    floorDark: '#B49370',
    floorLight: '#E3CBA1',
    skin: '#F5D0A9',
    skinDark: '#D4A87A',
    shirt: '#E8F4F8',
    pants: '#7F8C8D',
    bg: '#F5F5F0',
    bgLight: '#FFFFFF'
  };

  // Helper for rounded rect
  function drawRoundedRect(x, y, w, h, r, color) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.fillStyle = color;
    ctx.fill();
  }

  // Helper for gradients
  function createGradient(type) {
    const grd = ctx.createLinearGradient(0, 0, 0, height);
    if (type === 'floor') {
      grd.addColorStop(0, colors.floorBase);
      grd.addColorStop(0.5, colors.floorDark);
      grd.addColorStop(1, colors.floorLight);
    } else if (type === 'skin') {
      grd.addColorStop(0, colors.skin);
      grd.addColorStop(0.5, colors.skinDark);
      grd.addColorStop(1, colors.skin);
    } else if (type === 'shirt') {
      grd.addColorStop(0, colors.shirt);
      grd.addColorStop(1, '#BDE0EF');
    } else if (type === 'wall') {
      grd.addColorStop(0, colors.bg);
      grd.addColorStop(1, colors.bgLight);
    }
    return grd;
  }

  // Helper to draw a limb segment
  function drawLimb(x1, y1, x2, y2, width, type) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.strokeStyle = type === 'skin' ? colors.skin : colors.pants;
    ctx.stroke();
    
    // Add shading to limb
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = width * 0.5;
    ctx.strokeStyle = type === 'skin' ? '#F0C090' : '#687676';
    ctx.stroke();
  }

  // 1. Draw Floor (Perspective Grid)
  ctx.fillStyle = createGradient('floor');
  ctx.fillRect(0, height - 150, width, 150);
  
  // Floor Planks
  ctx.save();
  ctx.translate(0, height - 150);
  ctx.rotate(floorAngle);
  const plankHeight = 15;
  for (let y = 0; y < height; y += plankHeight) {
    ctx.fillStyle = colors.floorBase;
    ctx.fillRect(-width, y, width * 2, plankHeight);
    
    // Darker lines between planks
    ctx.strokeStyle = colors.floorDark;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-width, y + plankHeight/2);
    ctx.lineTo(width, y + plankHeight/2);
    ctx.stroke();
  }
  ctx.restore();

  // 2. Draw Legs (Extended with bent knees)
  // Left Leg (More acute angle/bent)
  const leftKneeX = centerX - 80;
  const leftKneeY = centerY + 200;
  const leftFootX = leftKneeX + 40;
  const leftFootY = centerY + 250;
  
  // Right Leg (Less acute angle/more extended)
  const rightKneeX = centerX + 60;
  const rightKneeY = centerY + 220;
  const rightFootX = rightKneeX + 80;
  const rightFootY = centerY + 280;

  // Thighs
  drawLimb(centerX, centerY + 100, leftKneeX, leftKneeY, 45, 'pants'); // Left
  drawLimb(centerX, centerY + 100, rightKneeX, rightKneeY, 45, 'pants'); // Right

  // Calves
  drawLimb(leftKneeX, leftKneeY, leftFootX, leftFootY, 35, 'pants'); // Left
  drawLimb(rightKneeX, rightKneeY, rightFootX, rightFootY, 35, 'pants'); // Right

  // Feet (Simplicity: Ellipses with socks)
  function drawSock(x, y) {
    ctx.beginPath();
    ctx.ellipse(x, y, 30, 12, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#333';
    ctx.fill();
    // Arch line
    ctx.beginPath();
    ctx.arc(x, y, 30, Math.PI, 0);
    ctx.lineWidth = 4;
    ctx.strokeStyle = colors.pants;
    ctx.stroke();
  }
  drawSock(leftFootX, leftFootY);
  drawSock(rightFootX, rightFootY);

  // 3. Draw Torso & Head
  // Torso (Shirt)
  const torsoWidth = 90;
  const torsoHeight = 110;
  drawRoundedRect(centerX - torsoWidth/2, centerY - 100, torsoWidth, torsoHeight, 15, createGradient('shirt'));
  
  // Head/Neck
  const neckY = centerY - 95;
  const headRadius = 30;
  drawLimb(centerX, neckY + 20, centerX, neckY - 20, 12, 'skin');
  
  drawRoundedRect(centerX - headRadius, neckY - headRadius - 20, headRadius*2, headRadius*2, 25, createGradient('skin'));

  // Face Details (Gaze Upward)
  ctx.fillStyle = 'rgba(100, 100, 100, 0.1)'; // Soft shadow
  ctx.beginPath();
  ctx.arc(centerX, neckY - 60, 25, 0, Math.PI * 2);
  ctx.fill();

  // Eyes (Looking Up)
  const eyeY = neckY - 65;
  const eyeX1 = centerX - 10;
  const eyeX2 = centerX + 10;
  
  // Left Eye (Looking slightly up-left)
  ctx.beginPath();
  ctx.ellipse(eyeX1, eyeY, 8, 5, -0.3, 0, Math.PI * 2);
  ctx.fillStyle = 'white';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(eyeX1 - 3, eyeY - 2, 3, 0, Math.PI * 2);
  ctx.fillStyle = '#000';
  ctx.fill();

  // Right Eye (Looking slightly up-right)
  ctx.beginPath();
  ctx.ellipse(eyeX2, eyeY, 8, 5, 0.3, 0, Math.PI * 2);
  ctx.fillStyle = 'white';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(eyeX2 + 3, eyeY - 2, 3, 0, Math.PI * 2);
  ctx.fillStyle = '#000';
  ctx.fill();

  // 4. Arms (Extended Behind, Hands on Floor)
  // Left Arm
  const leftElbowX = centerX - 60;
  const leftElbowY = centerY + 50;
  const leftHandX = centerX - 120;
  const leftHandY = centerY + 200;
  
  drawLimb(centerX - 15, neckY + 10, leftElbowX, leftElbowY, 18, 'skin'); // Upper Arm
  drawLimb(leftElbowX, leftElbowY, leftHandX, leftHandY, 14, 'skin'); // Forearm

  // Right Arm
  const rightElbowX = centerX + 60;
  const rightElbowY = centerY + 50;
  const rightHandX = centerX + 120;
  const rightHandY = centerY + 200;

  drawLimb(centerX + 15, neckY + 10, rightElbowX, rightElbowY, 18, 'skin'); // Upper Arm
  drawLimb(rightElbowX, rightElbowY, rightHandX, rightHandY, 14, 'skin'); // Forearm

  // Hands (Palms turned outward/up)
  function drawHand(x, y, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    
    // Palm
    ctx.fillStyle = colors.skin;
    ctx.beginPath();
    ctx.roundRect(-35, -15, 70, 30, 15);
    ctx.fill();
    
    // Fingers (simplified blocks pointing up/out)
    const fingerY = -12;
    ctx.fillStyle = colors.skin;
    for (let i = -1; i <= 4; i++) {
      const xOff = i * 10 - 15;
      ctx.beginPath();
      ctx.ellipse(xOff, fingerY, 6, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      // Nail bed
      ctx.beginPath();
      ctx.ellipse(xOff, fingerY - 15, 5, 3, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#FDEFE0';
      ctx.fill();
      ctx.fillStyle = colors.skin; // Reset
    }

    // Wrists connection
    ctx.beginPath();
    ctx.moveTo(-35, 20);
    ctx.lineTo(35, 20);
    ctx.lineWidth = 14;
    ctx.strokeStyle = colors.skin;
    ctx.stroke();

    ctx.restore();
  }

  drawHand(leftHandX, leftHandY, 0.2);
  drawHand(rightHandX, rightHandY, -0.2);

  // 5. Background
  ctx.fillStyle = createGradient('wall');
  ctx.fillRect(0, 0, width, height - 150);

  // Subtle ceiling lines to emphasize "Looking Up"
  ctx.strokeStyle = '#F0F0F0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(centerX, 0);
  ctx.lineTo(centerX, height - 150);
  ctx.stroke();

  // 6. Shadows
  // Shadow of body on floor
  ctx.beginPath();
  ctx.ellipse(centerX, height - 130, 80, 40, Math.PI/4, 0, Math.PI*2);
  ctx.fillStyle = 'rgba(0,0,0,0.1)';
  ctx.fill();

  // Shadow of hands on floor
  ctx.beginPath();
  ctx.ellipse(centerX - 100, height - 100, 60, 30, 0, 0, Math.PI*2);
  ctx.fillStyle = 'rgba(0,0,0,0.1)';
  ctx.fill();
  
  ctx.beginPath();
  ctx.ellipse(centerX + 100, height - 100, 60, 30, 0, 0, Math.PI*2);
  ctx.fillStyle = 'rgba(0,0,0,0.1)';
  ctx.fill();

}