async function render(stage){
  stage.innerHTML = '';
  const W = 512, H = 512;
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS,'svg');
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  stage.appendChild(svg);

  const marginLeft = 150;
  const marginRight = 120;
  const marginTop = 60;
  const marginBottom = 70;
  const plotW = W - marginLeft - marginRight;
  const plotH = H - marginTop - marginBottom;

  const studies = [
    {label:'Aldana 2019', est:3.47, se:0.62, w:25},
    {label:'Bellucci 2020', est:1.92, se:0.41, w:30},
    {label:'Csorba 2021', est:4.08, se:0.87, w:15},
    {label:'Duarte 2023', est:2.61, se:0.55, w:30},
  ];
  const r2 = v => Math.round(v*100)/100;
  studies.forEach(s=>{
    const lo = r2(s.est - 1.96*s.se);
    const hi = r2(s.est + 1.96*s.se);
    s.lo = lo; s.hi = hi; s.txt = `${s.est.toFixed(2)} [${lo.toFixed(2)}, ${hi.toFixed(2)}]`;
  });
  const pooled = r2(studies.reduce((a,s)=>a + s.est * s.w/100,0));
  const rowH = 48;
  const startY = marginTop + 20;

  const xScale = v => marginLeft + (v/6)*plotW;
  const yScale = i => startY + i*rowH;

  // axis
  const axisY = startY + 4*rowH + 40;
  const line = document.createElementNS(svgNS,'line');
  line.setAttribute('x1', marginLeft);
  line.setAttribute('y1', axisY);
  line.setAttribute('x2', marginLeft + plotW);
  line.setAttribute('y2', axisY);
  line.setAttribute('stroke','#000');
  line.setAttribute('stroke-width','1');
  svg.appendChild(line);
  for(let i=0;i<=6;i++){
    const x = xScale(i);
    const t = document.createElementNS(svgNS,'text');
    t.setAttribute('x', x);
    t.setAttribute('y', axisY+18);
    t.setAttribute('text-anchor','middle');
    t.setAttribute('font-family','Arial');
    t.setAttribute('font-size','11');
    t.textContent = i;
    svg.appendChild(t);
    const v = document.createElementNS(svgNS,'line');
    v.setAttribute('x1', x); v.setAttribute('y1', axisY-4);
    v.setAttribute('x2', x); v.setAttribute('y2', axisY+4);
    v.setAttribute('stroke','#000'); v.setAttribute('stroke-width','1');
    svg.appendChild(v);
  }
  const axisLabel = document.createElementNS(svgNS,'text');
  axisLabel.setAttribute('x', marginLeft + plotW/2);
  axisLabel.setAttribute('y', axisY+40);
  axisLabel.setAttribute('text-anchor','middle');
  axisLabel.setAttribute('font-family','Arial');
  axisLabel.setAttribute('font-size','12');
  axisLabel.textContent = 'Pain-score reduction';
  svg.appendChild(axisLabel);

  studies.forEach((s,i)=>{
    const y = yScale(i);
    // CI line
    const l = document.createElementNS(svgNS,'line');
    l.setAttribute('x1', xScale(s.lo));
    l.setAttribute('y1', y);
    l.setAttribute('x2', xScale(s.hi));
    l.setAttribute('y2', y);
    l.setAttribute('stroke','#000');
    l.setAttribute('stroke-width','1.5');
    svg.appendChild(l);
    // square
    const sq = document.createElementNS(svgNS,'rect');
    const cx = xScale(s.est);
    sq.setAttribute('x', cx-4);
    sq.setAttribute('y', y-4);
    sq.setAttribute('width','8');
    sq.setAttribute('height','8');
    sq.setAttribute('fill','#000');
    svg.appendChild(sq);
    // label
    const tl = document.createElementNS(svgNS,'text');
    tl.setAttribute('x', 20);
    tl.setAttribute('y', y+4);
    tl.setAttribute('font-family','Arial');
    tl.setAttribute('font-size','12');
    tl.textContent = s.label;
    svg.appendChild(tl);
    const tw = document.createElementNS(svgNS,'text');
    tw.setAttribute('x', 130);
    tw.setAttribute('y', y+4);
    tw.setAttribute('font-family','Arial');
    tw.setAttribute('font-size','12');
    tw.setAttribute('fill','#555');
    tw.textContent = `${s.w}%`;
    svg.appendChild(tw);
    // right text
    const tr = document.createElementNS(svgNS,'text');
    tr.setAttribute('x', marginLeft + plotW + 10);
    tr.setAttribute('y', y+4);
    tr.setAttribute('font-family','Arial');
    tr.setAttribute('font-size','12');
    tr.setAttribute('text-anchor','start');
    tr.textContent = s.txt;
    svg.appendChild(tr);
  });

  // pooled
  const py = yScale(4);
  const cxp = xScale(pooled);
  // diamond
  const poly = document.createElementNS(svgNS,'polygon');
  const dx = 30;
  const dy = 12;
  const points = `${cxp},${py-dy} ${cxp+dx},${py} ${cxp},${py+dy} ${cxp-dx},${py}`;
  poly.setAttribute('points', points);
  poly.setAttribute('fill','#000');
  svg.appendChild(poly);
  // label
  const pl = document.createElementNS(svgNS,'text');
  pl.setAttribute('x', 20);
  pl.setAttribute('y', py+4);
  pl.setAttribute('font-family','Arial');
  pl.setAttribute('font-size','12');
  pl.setAttribute('font-weight','bold');
  pl.textContent = 'Pooled';
  svg.appendChild(pl);
  const pr = document.createElementNS(svgNS,'text');
  pr.setAttribute('x', marginLeft + plotW + 10);
  pr.setAttribute('y', py+4);
  pr.setAttribute('font-family','Arial');
  pr.setAttribute('font-size','12');
  pr.setAttribute('font-weight','bold');
  pr.textContent = pooled.toFixed(2);
  svg.appendChild(pr);
}