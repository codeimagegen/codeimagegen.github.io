async function render(stage) {
  stage.innerHTML = '';
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const n = 7;
  const cell = size / n;

  // Langton's ant simulation
  const grid = Array.from({ length: n }, () => Array(n).fill(0)); // 0 white, 1 black
  let r = 3, c = 3; // centre
  let dir = 0; // 0 up, 1 right, 2 down, 3 left
  const dr = [-1, 0, 1, 0];
  const dc = [0, 1, 0, -1];

  for (let step = 0; step < 12; step++) {
    if (grid[r][c] === 0) {
      dir = (dir + 1) % 4; // turn right
      grid[r][c] = 1;
    } else {
      dir = (dir + 3) % 4; // turn left
      grid[r][c] = 0;
    }
    r += dr[dir];
    c += dc[dir];
  }

  // draw cells
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      ctx.fillStyle = grid[i][j] ? '#000' : '#fff';
      ctx.fillRect(j * cell, i * cell, cell, cell);
    }
  }

  // grid lines
  ctx.strokeStyle = '#888';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i <= n; i++) {
    const p = i * cell + 0.5;
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
  }
  ctx.stroke();
}