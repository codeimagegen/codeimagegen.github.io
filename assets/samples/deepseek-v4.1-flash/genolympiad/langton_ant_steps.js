async function render(stage) {
  const N = 7;
  const SIZE = 512;

  const canvas = document.createElement('canvas');
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(SIZE * dpr);
  canvas.height = Math.round(SIZE * dpr);
  canvas.style.width = SIZE + 'px';
  canvas.style.height = SIZE + 'px';
  canvas.style.display = 'block';

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  // White base
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, SIZE, SIZE);

  // Final black cells after 12 Langton's-ant steps
  const black = new Set([
    '3,3', '3,4',
    '4,3', '4,4', '4,5',
    '5,2', '5,3', '5,4', '5,5'
  ]);

  const cell = SIZE / N;
  ctx.fillStyle = '#000000';
  for (let r = 1; r <= N; r++) {
    for (let c = 1; c <= N; c++) {
      if (black.has(r + ',' + c)) {
        const x = (c - 1) * cell;
        const y = (r - 1) * cell;
        // Slight overdraw to avoid hairline seams between filled cells
        ctx.fillRect(x, y, cell + 0.5, cell + 0.5);
      }
    }
  }

  // Thin grey gridlines
  ctx.strokeStyle = '#9a9a9a';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i <= N; i++) {
    const p = Math.round(i * cell) + 0.5;
    ctx.moveTo(p, 0);
    ctx.lineTo(p, SIZE);
    const q = Math.round(i * cell) + 0.5;
    ctx.moveTo(0, q);
    ctx.lineTo(SIZE, q);
  }
  ctx.stroke();

  stage.appendChild(canvas);
}