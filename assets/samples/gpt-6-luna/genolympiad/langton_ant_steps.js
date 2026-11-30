async function render(stage) {
  const size = 7;
  const board = Array.from({ length: size }, () => Array(size).fill(false));
  const directions = [[-1, 0], [0, 1], [1, 0], [0, -1]];
  let row = 3;
  let col = 3;
  let direction = 0;

  for (let step = 0; step < 12; step++) {
    if (board[row][col]) {
      direction = (direction + 3) % 4;
      board[row][col] = false;
    } else {
      direction = (direction + 1) % 4;
      board[row][col] = true;
    }
    row += directions[direction][0];
    col += directions[direction][1];
  }

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("shape-rendering", "crispEdges");

  const cell = 512 / size;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("x", String(c * cell));
      rect.setAttribute("y", String(r * cell));
      rect.setAttribute("width", String(cell));
      rect.setAttribute("height", String(cell));
      rect.setAttribute("fill", board[r][c] ? "#000" : "#fff");
      rect.setAttribute("stroke", "#888");
      rect.setAttribute("stroke-width", "1");
      svg.appendChild(rect);
    }
  }

  stage.replaceChildren(svg);
}