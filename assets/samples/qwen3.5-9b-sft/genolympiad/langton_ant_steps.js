async function render(stage) {
  const cellSize = 512 / 7;
  stage.replaceChildren();
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    gridTemplateRows: "repeat(7, 1fr)",
    background: "#ffffff"
  });

  const colors = [
    [0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
    [1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 6],
    [2, 0], [2, 1], [2, 2], [2, 3], [2, 4], [2, 5], [2, 6],
    [3, 0], [3, 1], [3, 2], [3, 3], [3, 4], [3, 5], [3, 6],
    [4, 0], [4, 1], [4, 2], [4, 3], [4, 4], [4, 5], [4, 6],
    [5, 0], [5, 1], [5, 2], [5, 3], [5, 4], [5, 5], [5, 6],
    [6, 0], [6, 1], [6, 2], [6, 3], [6, 4], [6, 5], [6, 6]
  ];

  const initial = Array.from({ length: 49 }, () => 0);
  const moves = [];
  let r = 3, c = 3, dir = 0; // 0=UP, 1=RIGHT, 2=DOWN, 3=LEFT
  for (let step = 0; step < 12; step++) {
    moves.push({ r, c, dir, color: initial[r * 7 + c] });
    if (initial[r * 7 + c] === 0) {
      dir = (dir + 1) % 4;
      initial[r * 7 + c] = 1;
    } else {
      dir = (dir + 3) % 4;
      initial[r * 7 + c] = 0;
    }
    r += (dir + 2) % 4 - 1;
    c += Math.floor((dir + 1) / 2) * 2 - 1;
  }

  colors.forEach(([row, col]) => {
    const x = row * cellSize;
    const y = col * cellSize;
    const color = initial[row * 7 + col] ? "#101010" : "#ffffff";
    const cell = document.createElement("div");
    cell.style.cssText = `
      width: ${cellSize}px;
      height: ${cellSize}px;
      background: ${color};
      box-sizing: border-box;
      border: 1px solid #979797;
      outline: none;
      position: relative;
    `;
    stage.appendChild(cell);
  });
}