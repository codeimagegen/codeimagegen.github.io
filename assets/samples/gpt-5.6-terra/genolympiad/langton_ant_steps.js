async function render(stage) {
  stage.innerHTML = "";

  const size = 7;
  const board = Array.from({ length: size }, () => Array(size).fill(false));
  const directions = [
    [-1, 0],
    [0, 1],
    [1, 0],
    [0, -1]
  ];

  let row = 3;
  let col = 3;
  let direction = 0;

  for (let step = 0; step < 12; step++) {
    if (!board[row][col]) {
      direction = (direction + 1) % 4;
      board[row][col] = true;
    } else {
      direction = (direction + 3) % 4;
      board[row][col] = false;
    }

    row += directions[direction][0];
    col += directions[direction][1];
  }

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("viewBox", "0 0 448 448");
  svg.setAttribute("shape-rendering", "crispEdges");
  svg.style.display = "block";

  const cell = 64;

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("x", c * cell);
      rect.setAttribute("y", r * cell);
      rect.setAttribute("width", cell);
      rect.setAttribute("height", cell);
      rect.setAttribute("fill", board[r][c] ? "#000000" : "#ffffff");
      svg.appendChild(rect);
    }
  }

  for (let i = 0; i <= size; i++) {
    const vertical = document.createElementNS(svgNS, "line");
    vertical.setAttribute("x1", i * cell);
    vertical.setAttribute("y1", "0");
    vertical.setAttribute("x2", i * cell);
    vertical.setAttribute("y2", "448");
    vertical.setAttribute("stroke", "#a0a0a0");
    vertical.setAttribute("stroke-width", "1");
    svg.appendChild(vertical);

    const horizontal = document.createElementNS(svgNS, "line");
    horizontal.setAttribute("x1", "0");
    horizontal.setAttribute("y1", i * cell);
    horizontal.setAttribute("x2", "448");
    horizontal.setAttribute("y2", i * cell);
    horizontal.setAttribute("stroke", "#a0a0a0");
    horizontal.setAttribute("stroke-width", "1");
    svg.appendChild(horizontal);
  }

  stage.appendChild(svg);
}