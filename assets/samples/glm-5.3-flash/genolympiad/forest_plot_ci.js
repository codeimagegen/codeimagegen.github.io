async function render(stage){
  const W=512,H=512;
  stage.innerHTML='';
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('width',W);svg.setAttribute('height',H);
  svg.setAttribute('viewBox','0 0 512 512');
  svg.style.background='#fff';
  stage.appendChild(svg);
  const NS='http://www.w3.org/2000/svg';
  const el=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);svg.appendChild(e);return e;};
  const txt=(x,y,s,size=13,anchor='start',weight='normal')=>{const t=el('text',{x,y,'font-size':size,'text-anchor':anchor,'font-family':'Helvetica,Arial,sans-serif',fill:'#222','font-weight':weight});t.textContent=s;return t;};

  const studies=[
    {name:'Aldana 2019',est:3.47,se:0.62,w:25},
    {name:'Bellucci 2020',est:1.92,se:0.41,w:30},
    {name:'Csorba 2021',est:4.08,se:0.87,w:15},
    {name:'Duarte 2023',est:2.61,se:0.55,w:30}
  ];
  const r2=v=>{const s=Math.sign(v);v=Math.abs(v)*100;const f=Math.floor(v),d=v-f;let r=(d>0.5||(d===0.5&&f%2===0&&d!==0)||d===0.5&&f%2===1)?f+1:f;return s*(r/100);};
  const fmt=v=>v.toFixed(2);
  studies.forEach(s=>{s.lo=r2(s.est-1.96*s.se);s.hi=r2(s.est+1.96*s.se);});
  const pooled=r2(studies.reduce((a,s)=>a+s.est*s.w,0)/studies.reduce((a,s)=>a+s.w,0));

  const x0=150,x1=360,plotL=100,plotR=390;
  const X=v=>plotL+(v/6)*(plotR-plotL);
  const top=70,rowH=64,firstY=top+30;
  const poolY=firstY+4*rowH+20;

  // axis
  el('line',{x1:plotL,y1:poolY+55,x2:plotR,y2:poolY+55,stroke:'#333','stroke-width':1});
  for(let v=0;v<=6;v++){
    el('line',{x1:X(v),y1:poolY+55,x2:X(v),y2:poolY+62,stroke:'#333','stroke-width':1});
    txt(X(v),poolY+76,String(v),12,'middle');
  }
  txt((plotL+plotR)/2,poolY+95,'Pain-score reduction (points)',12,'middle');

  // header
  txt(30,firstY-25,'Study',13,'start','bold');
  txt(410,firstY-25,'Estimate [lower, upper]',13,'start','bold');

  studies.forEach((s,i)=>{
    const y=firstY+i*rowH;
    el('line',{x1:X(s.lo),y1:y,x2:X(s.hi),y2:y,stroke:'#333','stroke-width':2});
    el('line',{x1:X(s.lo),y1:y-4,x2:X(s.lo),y2:y+4,stroke:'#333','stroke-width':1.5});
    el('line',{x1:X(s.hi),y1:y-4,x2:X(s.hi),y2:y+4,stroke:'#333','stroke-width':1.5});
    const sq=Math.sqrt(s.w/30)*16;
    el('rect',{x:X(s.est)-sq/2,y:y-sq/2,width:sq,height:sq,fill:'#1f4e79',stroke:'#0d2b45','stroke-width':1});
    txt(30,y+5,s.name,13);
    txt(370,y+5,s.w+'%',12,'end');
    txt(410,y+5,fmt(s.est)+' ['+fmt(s.lo)+', '+fmt(s.hi)+']',13);
  });

  // pooled diamond
  el('line',{x1:plotL,y1:poolY,x2:plotR,y2:poolY,stroke:'#999','stroke-width':1,'stroke-dasharray':'4,3'});
  const dw=12,dh=16;
  el('polygon',{points:`${X(pooled)-dw},${poolY} ${X(pooled)},${poolY-dh} ${X(pooled)+dw},${poolY} ${X(pooled)},${poolY+dh}`,fill:'#1f4e79',stroke:'#0d2b45','stroke-width':1});
  txt(30,poolY+5,'Pooled (fixed)',13,'start','bold');
  txt(370,poolY+5,'100%',12,'end');
  txt(410,poolY+5,fmt(pooled),13,'start','bold');
}