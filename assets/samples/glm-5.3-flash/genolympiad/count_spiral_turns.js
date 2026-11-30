async function render(stage){
  const S=512, c=document.createElement('canvas');
  c.width=S; c.height=S;
  stage.appendChild(c);
  const x=c.getContext('2d');

  // corkboard background
  const bg=x.createLinearGradient(0,0,S,S);
  bg.addColorStop(0,'#a8834f'); bg.addColorStop(.5,'#9b7844'); bg.addColorStop(1,'#8d6c3c');
  x.fillStyle=bg; x.fillRect(0,0,S,S);
  // cork speckles
  let seed=7;
  const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
  for(let i=0;i<9000;i++){
    const px=rnd()*S, py=rnd()*S, r=rnd()*1.4+.3;
    x.fillStyle=rnd()>.5?'rgba(70,50,25,0.25)':'rgba(220,190,140,0.22)';
    x.beginPath(); x.arc(px,py,r,0,7); x.fill();
  }
  // wood frame
  x.strokeStyle='#6b4e26'; x.lineWidth=14;
  x.strokeRect(7,7,S-14,S-14);
  x.strokeStyle='rgba(255,235,190,.25)'; x.lineWidth=4;
  x.strokeRect(10,10,S-20,S-20);

  const cx=S/2, cy=S/2;

  // spiral guide line: exactly 3 turns, 21 pins -> param t in [0,3), 21 pins at t=k/7*? 
  // pins evenly spaced per turn: 7 per turn, angle step = 2π/7 per pin
  const turns=3, perTurn=7, total=turns*perTurn; // 21
  const a0=-Math.PI/2;
  const rStart=42, rEnd=212;
  // draw spiral path
  function pt(i){
    const k=i/perTurn; // full turns as fraction
    const ang=a0+2*Math.PI*k;
    const r=rStart+(rEnd-rStart)*(i/(total-1));
    return [cx+r*Math.cos(ang), cy+r*Math.sin(ang), r];
  }
  // guide rope line
  x.beginPath();
  for(let s=0;s<=600;s++){
    const f=s/600*(total-1);
    const ang=a0+2*Math.PI*f/perTurn;
    const r=rStart+(rEnd-rStart)*(f/(total-1));
    const px=cx+r*Math.cos(ang), py=cy+r*Math.sin(ang);
    s? x.lineTo(px,py): x.moveTo(px,py);
  }
  x.strokeStyle='rgba(40,26,12,.85)'; x.lineWidth=5; x.lineCap='round'; x.stroke();
  x.strokeStyle='rgba(120,90,50,.5)'; x.lineWidth=2; x.stroke();

  // blue pins along spiral
  for(let i=0;i<total;i++){
    const [px,py]=pt(i);
    const R=13;
    // drop shadow
    x.fillStyle='rgba(0,0,0,.35)';
    x.beginPath(); x.ellipse(px+3,py+4,R+2,R*0.9,0,0,7); x.fill();
    // pin head: blue dome
    const g=x.createRadialGradient(px-4,py-5,1,px,py,R);
    g.addColorStop(0,'#8ec5ff');
    g.addColorStop(.35,'#2f7bd9');
    g.addColorStop(.8,'#12408c');
    g.addColorStop(1,'#0a2456');
    x.fillStyle=g;
    x.beginPath(); x.arc(px,py,R,0,7); x.fill();
    // rim
    x.strokeStyle='rgba(255,255,255,.35)'; x.lineWidth=1;
    x.beginPath(); x.arc(px,py,R-0.5,0,7); x.stroke();
    // specular highlight
    x.fillStyle='rgba(255,255,255,.75)';
    x.beginPath(); x.ellipse(px-4,py-5,3.2,2.1,-0.6,0,7); x.fill();
    x.fillStyle='rgba(255,255,255,.3)';
    x.beginPath(); x.ellipse(px+4,py+4,4,2.4,0.8,0,7); x.fill();
    // tiny needle glint below
    x.strokeStyle='rgba(230,230,230,.6)'; x.lineWidth=1.5;
    x.beginPath(); x.moveTo(px+2,py+R); x.lineTo(px+4,py+R+6); x.stroke();
  }

  // vignette for photographic feel
  const v=x.createRadialGradient(cx,cy,S*0.35,cx,cy,S*0.75);
  v.addColorStop(0,'rgba(0,0,0,0)');
  v.addColorStop(1,'rgba(0,0,0,0.28)');
  x.fillStyle=v; x.fillRect(0,0,S,S);

  await new Promise(r=>setTimeout(r,50));
}
render(document.getElementById('stage'));