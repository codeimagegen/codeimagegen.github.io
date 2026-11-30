async function render(stage) {
  // Clear the stage
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.background = "#808080";
  stage.style.boxSizing = "border-box";

  // Simulate Langton's ant on a 7x7 grid, 12 steps
  const N = 7;
  const grid = Array.from({ length: N }, () => Array(N).fill(false)); // false = WHITE, true = BLACK
  let r = 3, c = 3;                 // centre (row 4, col 4 in 1-based counting)
  // Directions in clockwise order: up, right, down, left
  const dirs = [[-1, 0], [0, 1], [1, 0], [0, -1]];
  let d = 0;                        // facing UP

  for (let step = 0; step < 12; step++) {
    if (!grid[r][c]) {
      d = (d + 1) % 4;              // turn right
    } else {
      d = (d + 3) % 4;              // turn left
    }
    grid[r][c] = !grid[r][c];       // flip colour
    const [dr, dc] = dirs[d];
    r += dr;
    c += dc;
    if (r < 0 || r >= N || c < 0 || c >= N) break; // safety (does not occur here)
  }

  // Render the 7x7 grid: 512px / 7 cells, thin grey gridlines
  const cellSize = 512 / N;
  const board = document.createElement("div");
  board.style.position = "absolute";
  board.style.left = "0px";
  board.style.top = "0px";
  board.style.width = "512px";
  board.style.height = "512px";
  board.style.background = "#808080";
  stage.appendChild(board);

  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      const cell = document.createElement("div");
      cell.style.position = "absolute";
      cell.style.left = (j * cellSize) + "px";
      cell.style.top = (i * cellSize) + "px";
      cell.style.width = (cellSize - 1) + "px";
      cell.style.height = (cellSize - 1) + "px";
      cell.style.background = grid[i][j] ? "#000000" : "#ffffff";
      board.appendChild(cell);
    }
  }
}