async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 512, 512);

  // Data
  const studies = [
    { name: 'Aldana 2019', est: 3.47, se: 0.62, weight: 25 },
    { name: 'Bellucci 2020', est: 1.92, se: 0.41, weight: 30 },
    { name: 'Csorba 2021', est: 4.08, se: 0.87, weight: 15 },
    { name: 'Duarte 2023', est: 2.61, se: 0.55, weight: 30 }
  ];

  // Half-up rounding helper
  function roundHalfUp(num, decimals = 2) {
    const factor = Math.pow(10, decimals);
    return (Math.round((num + Number.EPSILON) * factor) / factor).toFixed(decimals);
  }

  // Precompute bounds
  const rows = studies.map(s => {
    const margin = 1.96 * s.se;
    const lower = roundHalfUp(s.est - margin, 2);
    const upper = roundHalfUp(s.est + margin, 2);
    return {
      ...s,
      lower: parseFloat(lower),
      upper: parseFloat(upper),
      text: `${s.est.toFixed(2)} [${lower}, ${upper}]`
    };
  });

  // Fixed effect pooled estimate
  const pooledEst = studies.reduce((acc, s) => acc + s.est * (s.weight / 100), 0);
  const pooledValStr = roundHalfUp(pooledEst, 2);
  const pooledVal = parseFloat(pooledValStr);

  // Layout coordinates
  const plotLeft = 205;
  const plotRight = 365;
  const plotWidth = plotRight - plotLeft;
  const minVal = 0;
  const maxVal = 6;

  function xVal(v) {
    return plotLeft + ((v - minVal) / (maxVal - minVal)) * plotWidth;
  }

  const headerY = 70;
  const rowStartY = 115;
  const rowSpacing = 48;
  const dividerY = rowStartY + 4 * rowSpacing - 12;
  const pooledY = dividerY + 36;
  const axisY = pooledY + 46;

  // Header
  ctx.fillStyle = '#111111';
  ctx.font = '600 12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Study', 24, headerY);

  ctx.textAlign = 'right';
  ctx.fillText('Weight', 185, headerY);

  ctx.textAlign = 'right';
  ctx.fillText('Estimate [95% CI]', 490, headerY);

  // Top header separator lines
  ctx.strokeStyle = '#222222';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(24, headerY - 18);
  ctx.lineTo(490, headerY - 18);
  ctx.moveTo(24, headerY + 8);
  ctx.lineTo(490, headerY + 8);
  ctx.stroke();

  // Vertical reference line at 0 (no effect)
  ctx.strokeStyle = '#888888';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(xVal(0), headerY + 12);
  ctx.lineTo(xVal(0), axisY);
  ctx.stroke();

  // Vertical dashed line through pooled estimate
  ctx.strokeStyle = '#aaaaaa';
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(xVal(pooledVal), headerY + 12);
  ctx.lineTo(xVal(pooledVal), axisY);
  ctx.stroke();
  ctx.setLineDash([]);

  // Render study rows
  rows.forEach((s, idx) => {
    const y = rowStartY + idx * rowSpacing;

    // Study Name
    ctx.font = '400 12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#111111';
    ctx.fillText(s.name, 24, y + 4);

    // Weight
    ctx.textAlign = 'right';
    ctx.fillStyle = '#333333';
    ctx.fillText(`${s.weight}%`, 185, y + 4);

    // CI Horizontal line
    const xLow = xVal(s.lower);
    const xHigh = xVal(s.upper);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(xLow, y);
    ctx.lineTo(xHigh, y);
    ctx.stroke();

    // Small CI tick ends
    const tickH = 3.5;
    ctx.beginPath();
    ctx.moveTo(xLow, y - tickH);
    ctx.lineTo(xLow, y + tickH);
    ctx.moveTo(xHigh, y - tickH);
    ctx.lineTo(xHigh, y + tickH);
    ctx.stroke();

    // Marker square scaled with weight
    const sqSize = 5 + (s.weight / 30) * 5;
    const xPoint = xVal(s.est);
    ctx.fillStyle = '#111111';
    ctx.fillRect(xPoint - sqSize / 2, y - sqSize / 2, sqSize, sqSize);

    // Right text column
    ctx.textAlign = 'right';
    ctx.font = '400 12px monospace';
    ctx.fillStyle = '#111111';
    ctx.fillText(s.text, 490, y + 4);
  });

  // Divider above pooled row
  ctx.strokeStyle = '#cccccc';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(24, dividerY);
  ctx.lineTo(490, dividerY);
  ctx.stroke();

  // Pooled row
  ctx.font = '600 12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#111111';
  ctx.fillText('Fixed effect model', 24, pooledY + 4);

  // Pooled diamond
  const dCenterX = xVal(pooledVal);
  const dRadiusX = 14;
  const dRadiusY = 6;

  ctx.fillStyle = '#111111';
  ctx.beginPath();
  ctx.moveTo(dCenterX - dRadiusX, pooledY);
  ctx.lineTo(dCenterX, pooledY - dRadiusY);
  ctx.lineTo(dCenterX + dRadiusX, pooledY);
  ctx.lineTo(dCenterX, pooledY + dRadiusY);
  ctx.closePath();
  ctx.fill();

  // Pooled text value (no CI)
  ctx.textAlign = 'right';
  ctx.font = '600 12px monospace';
  ctx.fillText(pooledValStr, 490, pooledY + 4);

  // Axis line (0 to 6)
  ctx.strokeStyle = '#222222';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(plotLeft, axisY);
  ctx.lineTo(plotRight, axisY);
  ctx.stroke();

  // Ticks and labels 0 to 6
  ctx.font = '400 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#111111';

  for (let val = minVal; val <= maxVal; val += 1) {
    const tx = xVal(val);
    ctx.beginPath();
    ctx.moveTo(tx, axisY);
    ctx.lineTo(tx, axisY + 5);
    ctx.stroke();
    ctx.fillText(val.toString(), tx, axisY + 18);
  }
}