async function render(stage) {
  const N = 7;
  const SIZE = 512;
  const CELL = SIZE / N;

  // Directions: 0=UP, 1=RIGHT, 2=DOWN, 3=LEFT (clockwise)
  const dx = [0, 1, 0, -1];
  const dy = [-1, 0, 1, 0];

  // grid[r][c] : 0 = WHITE, 1 = BLACK
  const grid = Array.from({ length: N }, () => Array(N).fill(0));

  let r = 3; // row 4 (0-indexed row 3)
  let c = 3; // col 4 (0-indexed col 3)
  let dir = 0; // UP

  for (let step = 0; step < 12; step++) {
    if (grid[r][c] === 0) {
      // WHITE: turn RIGHT, flip to BLACK
      dir = (dir + 1) % 4;
      grid[r][c] = 1;
    } else {
      // BLACK: turn LEFT, flip to WHITE
      dir = (dir + 3) % 4;
      grid[r][c] = 0;
    }
    r += dy[dir];
    c += dx[dir];
    // stay within 0..N-1 (wrap not needed for 12 steps from center)
  }

  // Render
  const canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;
  canvas.style.width = SIZE + 'px';
  canvas.style.height = SIZE + 'px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  // Fill background white
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, SIZE, SIZE);

  // Draw cells
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      ctx.fillStyle = grid[i][j] === 1 ? '#000000' : '#ffffff';
      // Use pixel-aligned rects with 0.5 offset for crispness
      ctx.fillRect(Math.floor(j * CELL), Math.floor(i * CELL), Math.ceil(CELL), Math.ceil(CELL));
    }
  }

  // Draw gridlines
  ctx.strokeStyle = '#888888';
  ctx.lineWidth = 1;
  for (let i = 0; i <= N; i++) {
    const pos = Math.floor(i * CELL) + 0.5;
    // vertical
    ctx.beginPath();
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, SIZE);
    ctx.stroke();
    // horizontal
    ctx.beginPath();
    ctx.moveTo(0, pos);
    ctx.lineTo(SIZE, pos);
    ctx.stroke();
  }
}