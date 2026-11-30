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
  let dir = 0; // 0 = north, 1 = east, 2 = south, 3 = west

  for (let step = 0; step < 12; step++) {
    if (board[row][col] === 0) {
      dir = (dir + 1) % 4;
      board[row][col] = 1;
    } else {
      dir = (dir + 3) % 4;
      board[row][col] = 0;
    }

    const delta = [
      [-1, 0],
      [0, 1],
      [1, 0],
      [0, -1]
    ][dir];

    row += delta[0];
    col += delta[1];

    row = (row + N) % N;
    col = (col + N) % N;
  }

  const margin = 18;
  const size = 476;
  const cell = size / N;

  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      ctx.fillStyle = board[r][c] ? "#000000" : "#ffffff";
      ctx.fillRect(
        margin + c * cell,
        margin + r * cell,
        cell,
        cell
      );
    }
  }

  ctx.strokeStyle = "#888888";
  ctx.lineWidth = 1;

  for (let i = 0; i <= N; i++) {
    const v = margin + i * cell + (i % 2 ? 0.5 : 0);
    ctx.beginPath();
    ctx.moveTo(v, margin);
    ctx.lineTo(v, margin + size);
    ctx.stroke();

    const h = margin + i * cell + (i % 2 ? 0.5 : 0);
    ctx.beginPath();
    ctx.moveTo(margin, h);
    ctx.lineTo(margin + size, h);
    ctx.stroke();
  }
}