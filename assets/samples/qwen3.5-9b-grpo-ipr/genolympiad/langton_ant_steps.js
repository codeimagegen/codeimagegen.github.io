async function render(stage) {
  const cellSize = 512 / 7;
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#f4f4f4";

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, 512, 512);

  // Background board
  ctx.fillStyle = "#f8f8f8";
  ctx.fillRect(0, 0, 512, 512);

  // Individual crisp square cells
  for (let row = 0; row < 7; row++) {
    for (let col = 0; col < 7; col++) {
      const x = col * cellSize;
      const y = row * cellSize;
      ctx.fillStyle = "#eeeeee";
      ctx.fillRect(x, y, cellSize, cellSize);

      ctx.strokeStyle = "#aeb1b3";
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, cellSize, cellSize);
    }
  }

  const cells = Array.from({ length: 7 }, () => Array(7).fill("#ffffff"));

  // Exactly 12 steps of Langton's Ant
  let r = 4, c = 4, direction = 0; // 0 = up, 1 = right, 2 = down, 3 = left
  for (let step = 0; step < 12; step++) {
    const color = cells[r][c] === "#ffffff";

    if (color) {
      // on white: turn right, flip to black
      direction = (direction + 1) % 4;
      cells[r][c] = "#171717";
    } else {
      // on black: turn left, flip to white
      direction = (direction + 3) % 4;
      cells[r][c] = "#ffffff";
    }

    // move forward one cell
    if (direction === 0) r--;
    if (direction === 1) c++;
    if (direction === 2) r++;
    if (direction === 3) c--;
  }

  // Paint the final 7×7 grid
  for (let row = 0; row < 7; row++) {
    for (let col = 0; col < 7; col++) {
      ctx.fillStyle = cells[row][col];
      ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
    }
  }
}