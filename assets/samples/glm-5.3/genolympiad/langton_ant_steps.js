async function render(stage) {
  // --- Simulate Langton's Ant ---
  const N = 7;
  // grid[r][c] = false (white) / true (black); 0-indexed internally
  const grid = Array.from({ length: N }, () => Array(N).fill(false));
  // 1-indexed start (row 4, col 4) -> 0-indexed (3, 3), facing UP (north)
  let r = 3, c = 3;
  // directions: 0=up, 1=right, 2=down, 3=left
  let dir = 0;
  const dr = [-1, 0, 1, 0];
  const dc = [0, 1, 0, -1];

  for (let step = 0; step < 12; step++) {
    if (!grid[r][c]) {
      dir = (dir + 1) % 4;      // turn right on white
    } else {
      dir = (dir + 3) % 4;      // turn left on black
    }
    grid[r][c] = !grid[r][c];   // flip cell
    r += dr[dir];               // move forward
    c += dc[dir];
    // ant may leave the grid; only 12 steps, no re-entry needed
  }

  // --- Render the final 7x7 grid ---
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.margin = "0";
  stage.style.padding = "0";
  stage.style.background = "#9a9a9a"; // frame behind gridlines

  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  canvas.style.display = "block";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  const lineW = 2;                 // thin grey gridlines
  const cell = (size - lineW) / N; // gridlines shared between cells

  // background (gridlines colour)
  ctx.fillStyle = "#a0a0a0";
  ctx.fillRect(0, 0, size, size);

  // cells
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      ctx.fillStyle = grid[i][j] ? "#000000" : "#ffffff";
      ctx.fillRect(
        Math.round(lineW + j * cell),
        Math.round(lineW + i * cell),
        Math.ceil(cell) - lineW,
        Math.ceil(cell) - lineW
      );
    }
  }

  // crisp outer border effect: redraw cells inset leaves grey border visible
  ctx.strokeStyle = "#a0a0a0";
  ctx.lineWidth = lineW;
  ctx.strokeRect(lineW / 2, lineW / 2, size - lineW, size - lineW);
}