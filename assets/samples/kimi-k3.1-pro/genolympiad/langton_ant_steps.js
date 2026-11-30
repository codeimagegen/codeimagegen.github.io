async function render(stage) {
  const cells = Array.from({ length: 7 }, () => Array(7).fill(0));
  const directions = [[-1, 0], [0, 1], [1, 0], [0, -1]];
  let row = 3, col = 3, direction = 0;

  for (let step = 0; step < 12; step++) {
    if (cells[row][col] === 0) {
      direction = (direction + 1) % 4;
      cells[row][col] = 1;
    } else {
      direction = (direction + 3) % 4;
      cells[row][col] = 0;
    }
    row += directions[direction][0];
    col += directions[direction][1];
  }

  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("viewBox", "0 0 70 70");
  svg.setAttribute("shape-rendering", "crispEdges");
  svg.style.display = "block";

  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      const rect = document.createElementNS(ns, "rect");
      rect.setAttribute("x", c * 10);
      rect.setAttribute("y", r * 10);
      rect.setAttribute("width", "10");
      rect.setAttribute("height", "10");
      rect.setAttribute("fill", cells[r][c] ? "#000000" : "#ffffff");
      svg.appendChild(rect);
    }
  }

  let pathData = "";
  for (let i = 0; i <= 7; i++) {
    pathData += `M${i * 10} 0V70M0 ${i * 10}H70`;
  }
  const grid = document.createElementNS(ns, "path");
  grid.setAttribute("d", pathData);
  grid.setAttribute("fill", "none");
  grid.setAttribute("stroke", "#888888");
  grid.setAttribute("stroke-width", "0.18");
  svg.appendChild(grid);

  stage.replaceChildren(svg);
}