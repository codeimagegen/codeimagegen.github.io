async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    overflow: "hidden",
    background: "#ffffff"
  });

  const canvas = document.createElement("canvas");
  const scale = 2;
  canvas.width = 512 * scale;
  canvas.height = 512 * scale;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 512, 512);

  const N = 7;
  const board = Array.from({ length: N }, () => Array(N).fill(0));

  let row = 3;
  let col = 3;
  let dir = 0;

  const directions = [
    [-1, 0],
    [0, 1],
    [1, 0],
    [0, -1]
  ];

  for (let step = 0; step < 12; step++) {
    if (board[row][col] === 0) {
      dir = (dir + 1) % 4;
      board[row][col] = 1;
    } else {
      dir = (dir + 3) % 4;
      board[row][col] = 0;
    }

    row += directions[dir][0];
    col += directions[dir][1];
  }

  const cell = 64;
  const top = 32;
  const left = 32;

  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      ctx.fillStyle = board[r][c] ? "#000000" : "#ffffff";
      ctx.fillRect(left + c * cell, top + r * cell, cell, cell);
    }
  }

  ctx.strokeStyle = "#929292";
  ctx.lineWidth = 1;
  ctx.beginPath();

  for (let i = 0; i <= N; i++) {
    const x = left + i * cell + 0.5;
    ctx.moveTo(x, top);
    ctx.lineTo(x, top + N * cell);

    const y = top + i * cell + 0.5;
    ctx.moveTo(left, y);
    ctx.lineTo(left + N * cell, y);
  }

  ctx.stroke();
}