async function render(stage) {
  const N = 7;
  const STEPS = 12;
  const grid = Array.from({ length: N }, () => Array(N).fill(0));

  let r = 3, c = 3;
  const dirs = [[-1, 0], [0, 1], [1, 0], [0, -1]];
  let d = 0;

  for (let i = 0; i < STEPS; i++) {
    if (grid[r][c] === 0) {
      d = (d + 1) % 4;
      grid[r][c] = 1;
    } else {
      d = (d + 3) % 4;
      grid[r][c] = 0;
    }
    r += dirs[d][0];
    c += dirs[d][1];
  }

  stage.innerHTML = '';
  stage.style.margin = '0';
  stage.style.boxSizing = 'border-box';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.display = 'grid';
  stage.style.gridTemplateColumns = 'repeat(7, 72px)';
  stage.style.gridTemplateRows = 'repeat(7, 72px)';
  stage.style.gap = '1px';
  stage.style.padding = '1px';
  stage.style.background = '#808080';

  for (let rr = 0; rr < N; rr++) {
    for (let cc = 0; cc < N; cc++) {
      const cell = document.createElement('div');
      cell.style.width = '72px';
      cell.style.height = '72px';
      cell.style.background = grid[rr][cc] === 1 ? '#000000' : '#ffffff';
      stage.appendChild(cell);
    }
  }
}