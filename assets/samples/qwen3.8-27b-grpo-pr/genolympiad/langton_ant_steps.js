async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.padding = "0";
  stage.style.overflow = "hidden";

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 512, 512);

  const n = 7;
  const cell = 512 / n;
  const board = Array.from({ length: n }, () => Array(n).fill(0));

  // Ant starts at centre, row 4, column 4 in 1-based indexing.
  let r = 3, c = 3;
  let dir = 0; // 0 = north, 1 = east, 2 = south, 3 = west

  for (let step = 0; step < 12; step++) {
    if (board[r][c] === 0) {
      board[r][c] = 1;
      dir = (dir + 1) % 4;
    } else {
      board[r][c] = 0;
      dir = (dir + 3) % 4;
    }

    r += [ -1, 0, 1, 0 ][dir];
    c += [ 0, 1, 0, -1 ][dir];
  }

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 512, 512);

  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      if (board[row][col]) {
        ctx.fillStyle = "#000000";
        ctx.fillRect(col * cell, row * cell, cell, cell);
      }
    }
  }

  ctx.strokeStyle = "#9a9a9a";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i <= n; i++) {
    const p = Math.round(i * cell) + 0.5;
    ctx.moveTo(p, 0);
    ctx.lineTo(p, 512);
    ctx.moveTo(0, p);
    ctx.lineTo(512, p);
  }
  ctx.stroke();
}