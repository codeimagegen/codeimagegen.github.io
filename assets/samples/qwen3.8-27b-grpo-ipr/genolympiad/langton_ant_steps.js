async function render(stage) {
  stage.replaceChildren();

  const canvas = document.createElement("canvas");
  const size = 512;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = size + "px";
  canvas.style.height = size + "px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const N = 7;
  const cell = size / N;

  const grid = Array.from({ length: N }, () => Array(N).fill(0));
  let row = 3;
  let col = 3;
  let dir = 0; // 0 = up, 1 = right, 2 = down, 3 = left
  const moves = [
    [-1, 0],
    [0, 1],
    [1, 0],
    [0, -1]
  ];

  for (let step = 0; step < 12; step++) {
    const color = grid[row][col];
    grid[row][col] = color === 0 ? 1 : 0;
    dir = color === 0 ? (dir + 1) % 4 : (dir + 3) % 4;
    row += moves[dir][0];
    col += moves[dir][1];
  }

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);

  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      ctx.fillStyle = grid[r][c] ? "#000000" : "#ffffff";
      ctx.fillRect(c * cell, r * cell, cell + 0.5, cell + 0.5);
    }
  }

  ctx.strokeStyle = "#999999";
  ctx.lineWidth = 1;

  for (let i = 0; i <= N; i++) {
    const p = i * cell;
    ctx.beginPath();
    ctx.moveTo(p + 0.5, 0.5);
    ctx.lineTo(p + 0.5, size - 0.5);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0.5, p + 0.5);
    ctx.lineTo(size - 0.5, p + 0.5);
    ctx.stroke();
  }

  ctx.strokeStyle = "#888888";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(0.75, 0.75, size - 1.5, size - 1.5);
}