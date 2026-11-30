async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;background:#fff;overflow:hidden;position:relative;";

  const studies = [
    { name: "Aldana 2019", estimate: 3.47, se: 0.62, weight: 25 },
    { name: "Bellucci 2020", estimate: 1.92, se: 0.41, weight: 30 },
    { name: "Csorba 2021", estimate: 4.08, se: 0.87, weight: 15 },
    { name: "Duarte 2023", estimate: 2.61, se: 0.55, weight: 30 }
  ];

  const round2 = n => {
    const v = Math.round((n + Number.EPSILON) * 100) / 100;
    return Object.is(v, -0) ? "0.00" : v.toFixed(2);
  };

  let total = 0;
  studies.forEach(s => total += s.estimate * s.weight);
  const pooled = round2(total / 100);

  const X0 = 142, X6 = 318;
  const x = v => X0 + (v / 6) * (X6 - X0);

  const rows = studies.map((s, i) => {
    const y = 102 + i * 58;
    const lower = round2(s.estimate - 1.96 * s.se);
    const upper = round2(s.estimate + 1.96 * s.se);
    const ciL = Number(lower), ciU = Number(upper);
    return `
      <text x="12" y="${y - 2}" font-family="Arial,Helvetica,sans-serif" font-size="11" fill="#222">${s.name}</text>
      <text x="12" y="${y + 13}" font-family="Arial,Helvetica,sans-serif" font-size="9.5" fill="#666">${s.weight}%</text>

      <line x1="${x(ciL)}" y1="${y + 3}" x2="${x(ciU)}" y2="${y + 3}" stroke="#222" stroke-width="1.4"/>
      <line x1="${x(ciL)}" y1="${y - 1}" x2="${x(ciL)}" y2="${y + 7}" stroke="#222" stroke-width="1"/>
      <line x1="${x(ciU)}" y1="${y - 1}" x2="${x(ciU)}" y2="${y + 7}" stroke="#222" stroke-width="1"/>
      <rect x="${x(s.estimate) - 5}" y="${y - 2}" width="10" height="10" fill="#222"/>

      <text x="330" y="${y + 7}" font-family="Arial,Helvetica,sans-serif" font-size="10" fill="#222">${round2(s.estimate)} [${lower}, ${upper}]</text>
    `;
  }).join("");

  const py = 354;
  const half = 28;
  const diamond = `${x(pooled)},${py - half} ${x(pooled) + 105},${py} ${x(pooled)},${py + half} ${x(pooled) - 105},${py}`;

  const ticks = [0, 1, 2, 3, 4, 5, 6].map(v => `
    <line x1="${x(v)}" y1="82" x2="${x(v)}" y2="382" stroke="${v === 0 ? "#bbb" : "#eee"}" stroke-width="1"/>
    <line x1="${x(v)}" y1="382" x2="${x(v)}" y2="387" stroke="#333" stroke-width="1"/>
    <text x="${x(v)}" y="402" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10" fill="#333">${v}</text>
  `).join("");

  stage.innerHTML = `
    <svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
      <rect width="512" height="512" fill="#fff"/>

      <text x="12" y="34" font-family="Arial,Helvetica,sans-serif" font-size="15" font-weight="bold" fill="#111">Post-operative painkiller: pain-score reduction</text>
      <text x="12" y="54" font-family="Arial,Helvetica,sans-serif" font-size="10.5" fill="#555">Randomised trials, fixed-effect meta-analysis</text>

      <text x="12" y="76" font-family="Arial,Helvetica,sans-serif" font-size="9.5" font-weight="bold" fill="#444">Study</text>
      <text x="${X0}" y="76" font-family="Arial,Helvetica,sans-serif" font-size="9.5" font-weight="bold" fill="#444">Pain-score reduction (points), 95% CI</text>
      <text x="330" y="76" font-family="Arial,Helvetica,sans-serif" font-size="9.5" font-weight="bold" fill="#444">Estimate [95% CI]</text>

      <line x1="${X0}" y1="82" x2="${X0}" y2="382" stroke="#777" stroke-width="1"/>
      ${ticks}
      ${rows}

      <line x1="12" y1="332" x2="496" y2="332" stroke="#ddd" stroke-width="1"/>
      <text x="12" y="${py - 2}" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="bold" fill="#222">Pooled estimate</text>
      <text x="12" y="${py + 13}" font-family="Arial,Helvetica,sans-serif" font-size="9.5" fill="#666">Fixed effect</text>

      <polygon points="${diamond}" fill="#222"/>
      <text x="330" y="${py + 7}" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="bold" fill="#222">${pooled}</text>

      <line x1="12" y1="414" x2="496" y2="414" stroke="#eee" stroke-width="1"/>
      <text x="12" y="435" font-family="Arial,Helvetica,sans-serif" font-size="9" fill="#777">Scale shows pain-score reduction in points. Larger values indicate greater reduction.</text>
    </svg>
  `;
}