async function render(stage) {
  const N = 7, size = 512, cell = size / N;
  stage.style.width = size + 'px';
  stage.style.height = size + 'px';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.background = '#fff';

  const grid = Array.from({length: N}, () => Array(N).fill(0));
  let r = 3, c = 3, d = 0; // 0 up, 1 right, 2 down, 3 left
  const dr = [-1, 0, 1, 0], dc = [0, 1, 0, -1];
  for (let s = 0; s < 12; s++) {
    if (grid[r][c] === 0) { d = (d + 1) % 4; grid[r][c] = 1; }
    else { d = (d + 3) % 4; grid[r][c] = 0; }
    r += dr[d]; c += dc[d];
  }

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('width', size);
  svg.setAttribute('height', size);
  svg.setAttribute('shape-rendering', 'crispEdges');
  stage.appendChild(svg);

  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      const rect = document.createElementNS(svgNS, 'rect');
      rect.setAttribute('x', j * cell);
      rect.setAttribute('y', i * cell);
      rect.setAttribute('width', cell);
      rect.setAttribute('height', cell);
      rect.setAttribute('fill', grid[i][j] ? '#000' : '#fff');
      rect.setAttribute('stroke', '#999');
      rect.setAttribute('stroke-width', '1');
      svg.appendChild(rect);
    }
  }
}