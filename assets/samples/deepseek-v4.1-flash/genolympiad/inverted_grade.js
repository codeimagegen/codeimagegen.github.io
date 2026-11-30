async function render(stage){
  const W=512,H=512,S=2;
  const cv=document.createElement('canvas');
  cv.width=W*S; cv.height=H*S;
  cv.style.width=W+'px'; cv.style.height=H+'px';
  cv.style.display='block';
  stage.appendChild(cv);
  const g=cv.getContext('2d');
  g.scale(S,S);

  const serif='Georgia, "Times New Roman", serif';

  // ---------- helpers ----------
  function rr(ctx,x,y,w,h,r){
    ctx.beginPath();
    ctx.moveTo(x+r,y);
    ctx.arcTo(x+w,y,x+w,y+h,r);
    ctx.arcTo(x+w,y+h,x,y+h,r);
    ctx.arcTo(x,y+h,x,y,r);
    ctx.arcTo(x,y,x+w,y,r);
    ctx.closePath();
  }
  function star(ctx,cx,cy,outer){
    const inner=outer*0.44;
    ctx.save();
    ctx.beginPath();
    for(let i=0;i<10;i++){
      const a=-Math.PI/2+i*Math.PI/5;
      const r=(i%2)?inner:outer;
      const x=cx+Math.cos(a)*r, y=cy+Math.sin(a)*r;
      i?ctx.lineTo(x,y):ctx.moveTo(x,y);
    }
    ctx.closePath();
    ctx.shadowColor='rgba(60,40,0,0.35)';
    ctx.shadowBlur=3; ctx.shadowOffsetY=1;
    const grd=ctx.createLinearGradient(cx-outer,cy-outer,cx+outer,cy+outer);
    grd.addColorStop(0,'#fff0b0');
    grd.addColorStop(0.42,'#f7cb4a');
    grd.addColorStop(0.75,'#dfa61c');
    grd.addColorStop(1,'#b4790b');
    ctx.fillStyle=grd;
    ctx.fill();
    ctx.shadowColor='transparent';
    ctx.lineWidth=0.9;
    ctx.strokeStyle='rgba(140,95,8,0.85)';
    ctx.stroke();
    ctx.restore();
  }

  // ---------- backdrop ----------
  const bg=g.createLinearGradient(0,0,W,H);
  bg.addColorStop(0,'#cdc8ba');
  bg.addColorStop(0.5,'#bdb8aa');
  bg.addColorStop(1,'#a9a496');
  g.fillStyle=bg;
  g.fillRect(0,0,W,H);
  const vg=g.createRadialGradient(W/2,H*0.45,110,W/2,H*0.5,370);
  vg.addColorStop(0,'rgba(255,255,255,0.14)');
  vg.addColorStop(0.6,'rgba(0,0,0,0.03)');
  vg.addColorStop(1,'rgba(0,0,0,0.30)');
  g.fillStyle=vg;
  g.fillRect(0,0,W,H);

  // ---------- paper ----------
  const PX=22,PY=16,PW=W-2*PX,PH=H-2*PY;
  g.save();
  g.shadowColor='rgba(0,0,0,0.42)';
  g.shadowBlur=18;
  g.shadowOffsetY=7;
  rr(g,PX,PY,PW,PH,5);
  g.fillStyle='#fdfbf4';
  g.fill();
  g.restore();

  // paper gradient sheen
  const pg=g.createLinearGradient(PX,PY,PX+PW,PY+PH);
  pg.addColorStop(0,'rgba(255,255,255,0.85)');
  pg.addColorStop(0.55,'rgba(255,255,255,0.25)');
  pg.addColorStop(1,'rgba(214,206,186,0.30)');
  rr(g,PX,PY,PW,PH,5);
  g.fillStyle=pg;
  g.fill();

  // subtle grain
  g.save();
  rr(g,PX,PY,PW,PH,5); g.clip();
  for(let i=0;i<2600;i++){
    const x=PX+Math.random()*PW, y=PY+Math.random()*PH;
    g.fillStyle=Math.random()<0.5?'rgba(90,80,60,0.035)':'rgba(255,255,255,0.35)';
    g.fillRect(x,y,1,1);
  }
  g.restore();

  // paper edge
  rr(g,PX+0.5,PY+0.5,PW-1,PH-1,5);
  g.lineWidth=1;
  g.strokeStyle='rgba(120,108,86,0.45)';
  g.stroke();

  // ---------- header ----------
  g.textAlign='center';
  g.textBaseline='alphabetic';

  g.fillStyle='#1d232a';
  g.font='700 33px '+serif;
  try{ g.letterSpacing='3px'; }catch(e){}
  g.fillText('REPORT CARD', W/2, 78);
  try{ g.letterSpacing='0px'; }catch(e){}

  g.fillStyle='#5f6873';
  g.font='600 13px '+serif;
  try{ g.letterSpacing='4.5px'; }catch(e){}
  g.fillText('HOMEROOM 9C', W/2, 104);
  try{ g.letterSpacing='0px'; }catch(e){}

  // divider rules
  g.fillStyle='#2b3138';
  g.fillRect(48,124,416,2);
  g.fillStyle='rgba(120,110,90,0.55)';
  g.fillRect(48,129,416,1);

  // ---------- table ----------
  const rows=[
    {name:'Ravi', grade:'C'},
    {name:'Tom',  grade:'B'},
    {name:'Zoe',  grade:'D'},
    {name:'Ann',  grade:'A'},
    {name:'Ola',  grade:'E'},
    {name:'Uma',  grade:'F'}
  ];

  const TX=48, TR=464, TW=TR-TX;
  const HEAD_T=156, HEAD_B=196, BOT=468;
  const rowH=(BOT-HEAD_B)/rows.length;
  const DIVX=360;
  const GX=(DIVX+TR)/2;

  // header row fill
  g.fillStyle='#e9e2d1';
  g.fillRect(TX,HEAD_T,TW,HEAD_B-HEAD_T);

  // zebra rows
  for(let i=0;i<rows.length;i++){
    const y0=HEAD_B+i*rowH;
    if(i%2===1){
      g.fillStyle='rgba(150,138,110,0.055)';
      g.fillRect(TX,y0,TW,rowH);
    }
  }

  // horizontal rules
  g.fillStyle='rgba(122,112,90,0.55)';
  for(let i=0;i<=rows.length;i++){
    const y=HEAD_B+i*rowH;
    g.fillRect(TX,Math.round(y)-0.5,TW,1);
  }
  g.fillStyle='rgba(70,64,52,0.55)';
  g.fillRect(TX,HEAD_T+0.5,TW,1.2);
  g.fillRect(TX,HEAD_B-1,TW,1.2);
  g.fillRect(TX,BOT-1,TW,1.2);
  g.fillRect(TX,HEAD_T,1.2,BOT-HEAD_T);

  // vertical divider + right edge
  g.fillStyle='rgba(122,112,90,0.5)';
  g.fillRect(DIVX,HEAD_T,1,BOT-HEAD_T);
  g.fillStyle='rgba(70,64,52,0.55)';
  g.fillRect(TR-1.2,HEAD_T,1.2,BOT-HEAD_T);

  // column headers
  g.textAlign='left';
  g.fillStyle='#4a4234';
  g.font='700 11px '+serif;
  try{ g.letterSpacing='2.4px'; }catch(e){}
  g.fillText('STUDENT', 62, 181);
  g.textAlign='center';
  g.fillText('GRADE', GX, 181);
  try{ g.letterSpacing='0px'; }catch(e){}

  // rows content
  const TOP_GRADE='F';
  for(let i=0;i<rows.length;i++){
    const cy=HEAD_B+rowH*(i+0.5);
    const r=rows[i];

    g.textAlign='left';
    g.fillStyle='#22262b';
    g.font='400 18px '+serif;
    g.fillText(r.name, 92, cy+6);

    g.textAlign='center';
    g.fillStyle='#1a1e23';
    g.font='700 21px '+serif;
    g.fillText(r.grade, GX, cy+7);

    // gold star on the top-of-class row
    if(r.grade===TOP_GRADE){
      star(g, 68, cy, 10);
    }
  }

  // ---------- footer ----------
  g.textAlign='center';
  g.fillStyle='rgba(95,104,115,0.75)';
  g.font='400 10px '+serif;
  try{ g.letterSpacing='2px'; }catch(e){}
  g.fillText('SPRING TERM · OFFICIAL RECORD', W/2, 484);
  try{ g.letterSpacing='0px'; }catch(e){}

  g.textAlign='left';
  g.textBaseline='alphabetic';
}

// auto-run if a stage exists
window.addEventListener('DOMContentLoaded',()=>{
  const s=document.getElementById('stage');
  if(s) render(s);
});