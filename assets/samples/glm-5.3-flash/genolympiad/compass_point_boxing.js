async function render(stage){
  const S=512, cx=256, cy=268, R=190;
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('width',S);svg.setAttribute('height',S);
  svg.setAttribute('viewBox','0 0 512 512');
  stage.style.background='#ffffff';
  stage.appendChild(svg);

  const mk=(t,attrs)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);
    for(const k in attrs)e.setAttribute(k,attrs[k]);svg.appendChild(e);return e;};

  // title
  const title=mk('text',{x:256,y:44,'text-anchor':'middle','font-family':'Georgia,serif',
    'font-size':'22','fill':'#111','letter-spacing':'3'});
  title.textContent="MARINER'S ROSE  -  name-to-point";

  // outer circle
  mk('circle',{cx,cy,r:R,fill:'none',stroke:'#222','stroke-width':2});
  mk('circle',{cx,cy,r:R-8,fill:'none',stroke:'#999','stroke-width':1});

  // 32 ticks
  for(let i=0;i<32;i++){
    const a=(i*11.25-90)*Math.PI/180;
    const long=(i%8===0);
    const r1=long?R-26:R-16;
    mk('line',{x1:cx+Math.cos(a)*r1, y1:cy+Math.sin(a)*r1,
      x2:cx+Math.cos(a)*R, y2:cy+Math.sin(a)*R,
      stroke:long?'#111':'#555','stroke-width':long?2.5:1.5});
  }

  // cardinal labels
  const card=[['N',0],['E',8],['S',16],['W',24]];
  for(const [t,i] of card){
    const a=(i*11.25-90)*Math.PI/180;
    const r=R+26;
    const tx=mk('text',{x:cx+Math.cos(a)*r, y:cy+Math.sin(a)*r+8,
      'text-anchor':'middle','font-family':'Georgia,serif','font-size':'26',
      'font-weight':'bold',fill:'#111'});
    tx.textContent=t;
  }

  // wedges
  const wedges=[[1,'#1a6fdc'],[11,'#d42a2a'],[21,'#1fa855']]; // NbE blue, SEbE red, SWbW green
  for(const [i,col] of wedges){
    const a=(i*11.25-90)*Math.PI/180;
    const spread=4.2*Math.PI/180;
    const rTip=R-2, rBase=28;
    const p1=[cx+Math.cos(a-spread)*rBase, cy+Math.sin(a-spread)*rBase];
    const p2=[cx+Math.cos(a+spread)*rBase, cy+Math.sin(a+spread)*rBase];
    const p3=[cx+Math.cos(a)*rTip, cy+Math.sin(a)*rTip];
    mk('polygon',{points:`${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]}`,
      fill:col, stroke:col,'stroke-width':1,'stroke-linejoin':'round'});
  }
}