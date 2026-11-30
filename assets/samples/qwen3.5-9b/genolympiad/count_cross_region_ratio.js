<canvas id="stage"></canvas>

<script>
/**
 * Render function
 * stage: DOM element (canvas preferred for performance and control, 
 * but handled if it's a div).
 */
async function render(stage) {
  // 1. Setup Canvas
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const width = 512;
  const height = 512;
  canvas.width = width;
  canvas.height = height;

  // 2. Color Palette (Matte, Flat, Realistic Grey Scale + Red/Green)
  // Background Bench: Pale Grey
  const benchColor = '#E0E0E0'; 
  const wallColor = '#F9F9F9';
  
  // Object Colors
  const redDiscColor = '#D32F2F'; // A bit darker for better contrast on grey
  const greenMagnetColor = '#2E7D32'; // Matte Green
  
  // Lighting: Simulate a soft global light. 
  // Since objects are matte and evenly lit, we won't use complex shadows.
  // We will use slight gradients on the objects to simulate form without gloss.

  // 3. Parameters
  const discRadius = 38;
  const magnetRadius = 28;
  const gapMin = 8; // Minimum clearance between touching edges
  const gapMax = 20;
  
  // Define positions
  const benchX = 100;
  const benchY = 400;
  const benchWidth = 312; // 512 - 100 - 100
  const benchHeight = 80;
  
  const boardTopX = 50;
  const boardTopY = 120;
  const boardWidth = 412;
  const boardHeight = 280;

  // 4. Algorithm to place items randomly without touching (Circle Packing)
  function getValidPosition(radius, minX, maxX, minY, maxY, minGap, existingItems) {
    let attempts = 0;
    const maxAttempts = 500;
    
    while (attempts < maxAttempts) {
      // Random point
      let x = minX + Math.random() * (maxX - minX);
      let y = minY + Math.random() * (maxY - minY);
      
      let isValid = true;
      
      // Check boundaries (add a little buffer)
      if (x < radius || x > maxX - radius || y < radius || y > maxY - radius) {
        isValid = false;
      }

      // Check distance to existing items
      if (isValid) {
        for (let item of existingItems) {
          const dx = x - item.x;
          const dy = y - item.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const requiredDist = radius + item.radius + minGap;
          
          if (dist < requiredDist) {
            isValid = false;
            break;
          }
        }
      }

      if (isValid) {
        return { x, y };
      }
      attempts++;
    }
    return null;
  }

  function addItemsToContainer(items, container, itemRadius, itemColor) {
    // Container is {x, y, w, h, existing: []}
    let count = items.length;
    const minGap = gapMax; // Ensure gaps are decent
    const maxGap = 15;
    
    // Target: Add a random number of items between 3 and 8 for this container type
    const targetCount = 3 + Math.floor(Math.random() * 6); 

    for(let i=0; i<targetCount; i++) {
      const pos = getValidPosition(itemRadius, 0, container.w, 0, container.h, minGap, container.existing);
      if (pos) {
        const item = {
          x: pos.x + container.x,
          y: pos.y + container.y,
          radius: itemRadius,
          color: itemColor
        };
        items.push(item);
        container.existing.push(item);
      }
    }
  }

  // 5. Execution
  const redDiscs = [];
  const greenMagnets = [];

  // Initialize Container Objects
  const tray = { x: benchX, y: benchY, w: benchWidth, h: benchHeight, existing: [] };
  const board = { x: boardTopX, y: boardTopY, w: boardWidth, h: boardHeight, existing: [] };

  // 1. Fill Tray with Red Discs (Must be >= 12)
  // Since we want to ensure >= 12, we run the loop a few times to be safe, 
  // or just force enough attempts.
  let attemptsForTray = 0;
  while(redDiscs.length < 12 && attemptsForTray < 10000) {
      const pos = getValidPosition(discRadius, 0, benchWidth, 0, benchHeight, gapMin, tray.existing);
      if(pos) {
          redDiscs.push({ x: pos.x + benchX, y: pos.y + benchY, r: discRadius, c: redDiscColor });
          tray.existing.push(redDiscs[redDiscs.length-1]);
      } else {
          attemptsForTray++;
      }
  }

  // 2. Fill Board with Green Magnets (Must be 4x Red Discs)
  const targetMagnets = redDiscs.length * 4;
  let attemptsForBoard = 0;
  while(greenMagnets.length < targetMagnets && attemptsForBoard < 10000) {
      const pos = getValidPosition(magnetRadius, 0, boardWidth, 0, boardHeight, gapMin, board.existing);
      if(pos) {
          greenMagnets.push({ x: pos.x + boardTopX, y: pos.y + boardTopY, r: magnetRadius, c: greenMagnetColor });
          board.existing.push(greenMagnets[greenMagnets.length-1]);
      } else {
          attemptsForBoard++;
      }
  }

  // 6. Drawing Phase

  // A. Draw Wall
  ctx.fillStyle = wallColor;
  ctx.fillRect(0, 0, width, height);

  // B. Draw Board Area
  ctx.fillStyle = '#FFFFFF';
  // Add a subtle border/shadow to the board to make it pop
  ctx.strokeStyle = '#DDDDDD';
  ctx.lineWidth = 2;
  ctx.strokeRect(boardTopX, boardTopY, boardWidth, boardHeight);
  // Magnetic surface
  ctx.fillRect(boardTopX, boardTopY, boardWidth, boardHeight);

  // C. Draw Red Discs (Tray)
  ctx.fillStyle = redDiscColor;
  ctx.strokeStyle = 'rgba(0,0,0,0.05)'; // Very subtle outline to define edge
  ctx.lineWidth = 0.5;

  redDiscs.forEach(d => {
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Flat shading (slightly darker top, lighter bottom) to imply depth without gloss
    // Since it's flat on, this just adds volume.
    // Gradient from top-left to bottom-right
    let grad = ctx.createRadialGradient(d.x - d.r*0.3, d.y - d.r*0.3, d.r*0.1, d.x, d.y, d.r);
    grad.addColorStop(0, 'rgba(0,0,0,0.05)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fill();
  });

  // D. Draw Tray
  ctx.strokeStyle = '#9E9E9E';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.rect(benchX, benchY, benchWidth, benchHeight);
  ctx.stroke();
  // Tray rim highlight
  ctx.strokeStyle = '#BDBDBD';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(benchX, benchY + benchHeight);
  ctx.lineTo(benchX + benchWidth, benchY + benchHeight);
  ctx.stroke();

  // E. Draw Green Magnets (Board)
  ctx.fillStyle = greenMagnetColor;
  ctx.strokeStyle = 'rgba(0,0,0,0.05)';
  ctx.lineWidth = 0.5;

  greenMagnets.forEach(m => {
    ctx.beginPath();
    ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  // F. Draw Bench
  ctx.fillStyle = benchColor;
  ctx.fillRect(benchX, benchY, benchWidth, benchHeight);

  // Shadow under tray (soft)
  ctx.fillStyle = 'rgba(0,0,0,0.08)';
  ctx.beginPath();
  ctx.ellipse(benchX + benchWidth/2, benchY + benchHeight, benchWidth/2, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Shadow under board (softer)
  ctx.fillStyle = 'rgba(0,0,0,0.05)';
  ctx.beginPath();
  ctx.ellipse(boardTopX + boardWidth/2, boardTopY + boardHeight, boardWidth/2, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  // G. Final Output
  if (stage.tagName === 'CANVAS') {
      stage.clearRect(0,0, stage.width, stage.height);
      stage.drawImage(canvas, 0, 0);
  } else {
      // If stage is a DIV, we need to inject the canvas before it or replace it.
      // Based on prompt: "build whatever you need inside it".
      stage.innerHTML = '';
      stage.appendChild(canvas);
  }
}

// Run render on the element with id 'stage'
const targetStage = document.getElementById('stage');
if(targetStage) {
    render(targetStage);
}
</script>