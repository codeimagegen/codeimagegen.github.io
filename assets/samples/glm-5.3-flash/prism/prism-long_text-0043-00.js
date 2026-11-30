<script>
async function render(stage){
  let seed=987654;
  const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
  const pick=a=>a[Math.floor(rnd()*a.length)];

  /* ---------- fragment helpers ---------- */
  const cloud=(cx,cy,sc,op)=>`<g fill="#ffffff" opacity="${op}"><ellipse cx="${cx}" cy="${cy}" rx="${26*sc}" ry="${10*sc}"/><ellipse cx="${cx-20*sc}" cy="${cy+4*sc}" rx="${15*sc}" ry="${7*sc}"/><ellipse cx="${cx+21*sc}" cy="${cy+3*sc}" rx="${17*sc}" ry="${8*sc}"/><ellipse cx="${cx+2*sc}" cy="${cy-8*sc}" rx="${15*sc}" ry="${8*sc}"/></g>`;

  const bwin=(x,y,w,h)=>`<rect x="${x-2}" y="${y-3}" width="${w+4}" height="3.5" fill="#b3a693"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#6a7076" stroke="#54524e" stroke-width="1.2"/><line x1="${x+w/2}" y1="${y}" x2="${x+w/2}" y2="${y+h}" stroke="#54524e"/><line x1="${x}" y1="${y+h*0.48}" x2="${x+w}" y2="${y+h*0.48}" stroke="#54524e"/><rect x="${x+2}" y="${y+2}" width="${w*0.28}" height="${h-4}" fill="#ffffff" opacity=".12"/>`;

  const mwin=(x,y,w,h)=>`<rect x="${x-3}" y="${y-3}" width="${w+6}" height="${h+6}" fill="#e6dfd0"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#glassG)" stroke="#59595c" stroke-width="2.4"/><line x1="${x+w/2}" y1="${y}" x2="${x+w/2}" y2="${y+h}" stroke="#59595c" stroke-width="1.4"/><line x1="${x}" y1="${y+h*0.55}" x2="${x+w}" y2="${