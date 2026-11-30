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
  canvas.setAttribute("aria-hidden", "true");
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);

  const cell = 64;
  const origin = 32;
  const size = 448;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 512, 512);

  const grid = Array.from({ length: 7 }, () => Array(7).fill(0));
  let row = 3;
  let col = 3;
  let direction = 0; // 0=N, 1=E, 2=S, 3=W
  const deltas = [[-1, 0], [0, 1], [1, 0], [0, -1]];

  for (let step = 0; step < 12; step++) {
    if (grid[row][col] === 0) {
      direction = (direction + 1) % 4;
      grid[row][col] = 1;
    } else {
      direction = (direction + 3) % 4;
      grid[row][col] = 0;
    }
    row += deltas[direction][0];
    col += deltas[direction][1];
  }

  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      ctx.fillStyle = grid[r][c] ? "#000000" : "#ffffff";
      ctx.fillRect(origin + c * cell, origin + r * cell, cell, cell);
    }
  }

  ctx.strokeStyle = "#9b9b9b";
  ctx.lineWidth = 1;

  for (let i = 0; i <= 7; i++) {
    const p = origin + i * cell + (i === 0 || i === 7 ? 0.5 : 0);

    ctx.beginPath();
    ctx.moveTo(origin + (i % 2 ? 0.5 : 0), p);
    ctx.lineTo(origin + size + (i % 2 ? 0.5 : 0), p);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(p, origin);
    ctx.lineTo(p, origin + size);
    ctx.stroke();
  }
}