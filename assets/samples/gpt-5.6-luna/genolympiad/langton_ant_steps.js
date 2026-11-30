async function render(stage) {
  stage.replaceChildren();

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const size = 512;
  const cells = Array.from({ length: 7 }, () => Array(7).fill(false));

  let row = 3;
  let col = 3;
  let direction = 0; // 0=N, 1=E, 2=S, 3=W
  const dr = [-1, 0, 1, 0];
  const dc = [0, 1, 0, -1];

  for (let step = 0; step < 12; step++) {
    if (cells[row][col]) {
      direction = (direction + 3) % 4;
    } else {
      direction = (direction + 1) % 4;
    }

    cells[row][col] = !cells[row][col];
    row += dr[direction];
    col += dc[direction];
  }

  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, size, size);

  const cellSize = size / 7;
  ctx.fillStyle = "#000";

  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      if (cells[r][c]) {
        ctx.fillRect(c * cellSize, r * cellSize, cellSize, cellSize);
      }
    }
  }

  ctx.strokeStyle = "#888";
  ctx.lineWidth = 1;
  ctx.beginPath();

  for (let i = 0; i <= 7; i++) {
    const p = i * cellSize + 0.5;
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
  }

  ctx.stroke();
}