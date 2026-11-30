async function render(stage) {
  // Create and setup canvas
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = 'block';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 512, 512);

  // Initialize 7x7 grid (0 = WHITE, 1 = BLACK)
  const N = 7;
  const grid = Array.from({ length: N }, () => Array(N).fill(0));

  // Simulation parameters
  // Centre cell: row 4, column 4 (1-indexed) -> (3, 3) (0-indexed)
  let r = 3;
  let c = 3;

  // Directions: 0 = North, 1 = East, 2 = South, 3 = West
  let dir = 0;
  const dr = [-1, 0, 1, 0];
  const dc = [0, 1, 0, -1];

  // Run Langton's Ant for exactly 12 steps
  for (let step = 0; step < 12; step++) {
    if (grid[r][c] === 0) {
      // Cell is WHITE: turn 90 deg RIGHT, flip to BLACK, move forward
      dir = (dir + 1) % 4;
      grid[r][c] = 1;
    } else {
      // Cell is BLACK: turn 90 deg LEFT, flip to WHITE, move forward
      dir = (dir + 3) % 4;
      grid[r][c] = 0;
    }
    r += dr[dir];
    c += dc[dir];
  }

  // Layout: 448x448 px grid perfectly centered in 512x512 (32px margins)
  const cellSize = 64;
  const originX = 32;
  const originY = 32;

  // Render solid black and white cells
  for (let row = 0; row < N; row++) {
    for (let col = 0; col < N; col++) {
      const x = originX + col * cellSize;
      const y = originY + row * cellSize;

      ctx.fillStyle = grid[row][col] === 1 ? '#000000' : '#ffffff';
      ctx.fillRect(x, y, cellSize, cellSize);
    }
  }

  // Draw crisp thin grey gridlines
  ctx.strokeStyle = '#8c8c8c';
  ctx.lineWidth = 1;
  ctx.beginPath();

  // Vertical lines
  for (let i = 0; i <= N; i++) {
    const x = originX + i * cellSize + 0.5;
    ctx.moveTo(x, originY);
    ctx.lineTo(x, originY + N * cellSize);
  }

  // Horizontal lines
  for (let i = 0; i <= N; i++) {
    const y = originY + i * cellSize + 0.5;
    ctx.moveTo(originX, y);
    ctx.lineTo(originX + N * cellSize, y);
  }

  ctx.stroke();
}