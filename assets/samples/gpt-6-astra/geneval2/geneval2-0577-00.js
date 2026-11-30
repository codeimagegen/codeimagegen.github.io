async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.style.cssText += ";background:#28232c;overflow:hidden;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  let seed = 74319;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const ellipse = (x, y, rx, ry, fill) => {
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  };
  const radial = (x, y, r, stops) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    stops.forEach(s => g.addColorStop(...s));
    return g;
  };

  let bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, "#25242c");
  bg.addColorStop(.58, "#655864");
  bg.addColorStop(1, "#29232f");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = radial(255, 184, 300, [[0, "#a58c7160"], [1, "#241b3000"]]);
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 20000; i++) {
    ctx.fillStyle = rnd() > .5 ? "#ffffff04" : "#00000005";
    ctx.fillRect(rnd() * 512, rnd() * 512, 1, 1);
  }
  // A ledge behind the animal.
  ctx.fillStyle = "#302a30"; ctx.fillRect(0, 245, 512, 14);
  ctx.fillStyle = "#a0937b44"; ctx.fillRect(0, 245, 512, 2);

  function clock(x, y, r, hour, minute, color) {
    ctx.save();
    ctx.shadowColor = "#08060bd0"; ctx.shadowBlur = 17; ctx.shadowOffsetY = 8;
    ellipse(x, y, r, r, "#17151b");
    ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    let metal = ctx.createLinearGradient(x-r, y-r, x+r, y+r);
    metal.addColorStop(0, "#e1c798"); metal.addColorStop(.22, color);
    metal.addColorStop(.48, "#42362d"); metal.addColorStop(.72, "#c0a57a");
    metal.addColorStop(1, "#332c2b");
    ellipse(x, y, r-1, r-1, metal);
    ellipse(x, y, r-5, r-5, "#302c28");
    ellipse(x, y, r-7, r-7, radial(x-r*.25, y-r*.3, r*1.5, [
      [0, "#eee4cc"], [.65, "#cbbf9f"], [1, "#988976"]
    ]));
    ctx.save();
    ellipse(x,y,r-8,r-8); ctx.clip();
    for(let i=0;i<650;i++){
      const a=rnd()*Math.PI*2, rr=Math.sqrt(rnd())*(r-8);
      ctx.fillStyle=`rgba(93,68,36,${rnd()*.12})`;
      ctx.fillRect(x+Math.cos(a)*rr,y+Math.sin(a)*rr,rnd()*1.5+.2,rnd()*1.5+.2);
    }
    ctx.restore();
    for (let i=0;i<60;i++) {
      const a=i*Math.PI/30-Math.PI/2, outer=r-11, inner=outer-(i%5===0?6:2.8);
      ctx.strokeStyle="#544c3d"; ctx.lineWidth=i%5===0?1.5:.6;
      ctx.beginPath(); ctx.moveTo(x+Math.cos(a)*inner,y+Math.sin(a)*inner);
      ctx.lineTo(x+Math.cos(a)*outer,y+Math.sin(a)*outer); ctx.stroke();
    }
    ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.font=`${Math.round(r*.225)}px Georgia`;
    ctx.fillStyle="#39332d";
    for(let n=1;n<=12;n++){
      const a=n*Math.PI/6-Math.PI/2;
      ctx.fillText(n,x+Math.cos(a)*r*.66,y+Math.sin(a)*r*.66+.5);
    }
    ctx.font=`${r*.085}px Georgia`; ctx.fillStyle="#71654f";
    ctx.fillText("QUARTZ",x,y+r*.32);
    function hand(angle,len,w) {
      ctx.save(); ctx.translate(x,y); ctx.rotate(angle);
      ctx.shadowColor="#40352160";ctx.shadowBlur=2;ctx.shadowOffsetX=1;ctx.shadowOffsetY=2;
      ctx.fillStyle="#252526";
      ctx.beginPath();ctx.moveTo(-w*.5,7);ctx.lineTo(-w*.5,-len*.65);
      ctx.lineTo(0,-len);ctx.lineTo(w*.5,-len*.65);ctx.lineTo(w*.5,7);
      ctx.closePath();ctx.fill();ctx.restore();
    }
    hand((hour+minute/60)*Math.PI/6,r*.43,3);
    hand(minute*Math.PI/30,r*.65,2);
    ellipse(x,y,3,3,"#9d7844");ellipse(x,y,1.2,1.2,"#292625");
    ctx.strokeStyle="#f6e9c64a";ctx.lineWidth=1;
    ctx.beginPath();ctx.arc(x,y,r-3,3.5,5.6);ctx.stroke();
    // Faint glass reflection.
    ctx.save();ellipse(x,y,r-8,r-8);ctx.clip();
    let glass=ctx.createLinearGradient(x-r,y-r,x+r,y+r);
    glass.addColorStop(0,"#ffffff24");glass.addColorStop(.4,"#ffffff02");
    glass.addColorStop(.41,"#ffffff12");glass.addColorStop(.62,"#ffffff00");
    ctx.fillStyle=glass;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore();
    ctx.restore();
  }
  clock(66, 184, 57, 8, 8, "#8f7859");
  clock(148, 112, 59, 10, 11, "#a7946f");
  clock(256, 78, 61, 11, 54, "#9b8058");
  clock(364, 112, 59, 2, 23, "#a7946f");
  clock(446, 184, 57, 4, 43, "#8f7859");

  ellipse(258, 507, 171, 23, "#100b1d88");

  function fur(x,y,rx,ry,base,count,light,inner=false) {
    ctx.save();
    ctx.shadowColor="#180d28a0";ctx.shadowBlur=12;ctx.shadowOffsetY=7;
    ellipse(x,y,rx,ry,base);
    ctx.shadowBlur=0;ctx.shadowOffsetY=0;
    ellipse(x,y,rx,ry,radial(x-rx*.32,y-ry*.42,Math.max(rx,ry)*1.65,[
      [0,light],[.45,base],[1,"#251737"]
    ]));
    for(let i=0;i<count;i++){
      let a=rnd()*Math.PI*2, rr=Math.sqrt(rnd());
      let px=x+Math.cos(a)*rx*rr,py=y+Math.sin(a)*ry*rr;
      let angle=Math.atan2((py-y)/ry,(px-x)/rx);
      angle=angle*.6+Math.PI*.5*.4+(rnd()-.5)*.9;
      const len=(inner?2:3)+rnd()*(inner?5:9);
      let brightness=rnd();
      ctx.strokeStyle=brightness<.18?"#34223d80":brightness<.55?"#9167aa85":brightness<.85?"#b38aca85":"#dec7e180";
      ctx.lineWidth=.35+rnd()*.65;
      ctx.beginPath();ctx.moveTo(px,py);
      ctx.quadraticCurveTo(px+Math.cos(angle)*len*.4-1,py+Math.sin(angle)*len*.4,
        px+Math.cos(angle)*len,py+Math.sin(angle)*len);
      ctx.stroke();
    }
    ctx.restore();
  }

  fur(257,484,104,116,"#65447f",6500,"#a27cba");
  fur(180,475,42,84,"#71518c",2200,"#b18bc5");
  fur(335,475,42,84,"#63437e",2200,"#a47fbc");
  fur(143,325,58,65,"#79578e",4200,"#c4a1d0");
  fur(369,325,58,65,"#75518b",4200,"#c2a0d0");
  fur(144,326,37,45,"#4e365b",1700,"#9e81a5",true);
  fur(369,326,37,45,"#50365c",1700,"#a68aaf",true);
  // Pale, long inner-ear hairs.
  for(let side of [143,369]) {
    for(let i=0;i<450;i++){
      let a=rnd()*Math.PI*2,rr=.65+rnd()*.35;
      let x=side+Math.cos(a)*41*rr,y=325+Math.sin(a)*49*rr;
      ctx.strokeStyle=`rgba(215,192,222,${.15+rnd()*.4})`;
      ctx.lineWidth=.5+rnd()*.7;
      ctx.beginPath();ctx.moveTo(x,y);
      ctx.quadraticCurveTo(x-Math.cos(a)*7,y-Math.sin(a)*6,x-Math.cos(a)*(9+rnd()*13),y-Math.sin(a)*(8+rnd()*12));ctx.stroke();
    }
  }
  fur(256,361,104,91,"#86619d",9500,"#c3a0d0");
  fur(211,397,47,37,"#9679a4",1700,"#d0b8d3",true);
  fur(302,397,47,37,"#9679a4",1700,"#d0b8d3",true);

  function eye(x,y) {
    ellipse(x,y,16,13,radial(x,y,17,[[0,"#37243f"],[1,"#75528200"]]));
    ctx.save();ctx.shadowColor="#211527";ctx.shadowBlur=4;
    ellipse(x,y,10,9,"#171319");ctx.restore();
    ellipse(x-.7,y+.5,6.6,7,radial(x-2,y-3,12,[[0,"#a38968"],[.3,"#513d32"],[.75,"#120f16"]]));
    ellipse(x,y,3.9,6,"#08090d");
    ellipse(x-3,y-3.4,2.6,1.8,"#e6dfd6");
    ellipse(x+3,y+3,1,.7,"#a28f98");
    ctx.strokeStyle="#b091bf";ctx.lineWidth=1.7;
    ctx.beginPath();ctx.ellipse(x,y+1,11,9,0,.1,Math.PI-.1);ctx.stroke();
  }
  eye(211,357);eye(301,357);
  // The koala's broad, leathery nose.
  ctx.save();
  ctx.shadowColor="#39233f90";ctx.shadowBlur=8;ctx.shadowOffsetY=5;
  let nose=ctx.createLinearGradient(235,352,275,405);
  nose.addColorStop(0,"#5a4c60");nose.addColorStop(.35,"#3c3445");nose.addColorStop(1,"#171620");
  ctx.beginPath();ctx.moveTo(236,357);
  ctx.bezierCurveTo(239,341,273,341,279,359);
  ctx.bezierCurveTo(284,372,284,390,276,398);
  ctx.bezierCurveTo(268,407,247,407,237,399);
  ctx.bezierCurveTo(229,392,230,372,236,357);
  ctx.closePath();ctx.fillStyle=nose;ctx.fill();ctx.clip();
  for(let i=0;i<900;i++){
    ctx.fillStyle=rnd()>.5?"#b9a7c116":"#06060e25";
    ellipse(230+rnd()*54,345+rnd()*61,.3+rnd()*.6,.3+rnd()*.5,ctx.fillStyle);
  }
  ctx.fillStyle=radial(247,360,25,[[0,"#cabbd832"],[1,"#ffffff00"]]);ctx.fillRect(228,342,60,64);
  ctx.restore();
  ellipse(240,394,5.5,2.5,"#15121b");ellipse(274,394,5.5,2.5,"#15121b");
  ctx.strokeStyle="#49354f";ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(256,405);ctx.lineTo(256,414);
  ctx.quadraticCurveTo(245,421,236,414);ctx.moveTo(256,414);
  ctx.quadraticCurveTo(266,421,276,414);ctx.stroke();

  // A carved stone candle, resting on the crown.
  ctx.save();ctx.shadowColor="#27182c99";ctx.shadowBlur=10;ctx.shadowOffsetY=5;
  ellipse(256,283,45,10,"#514457");ctx.restore();
  const stone=ctx.createLinearGradient(220,0,291,0);
  stone.addColorStop(0,"#69666a");stone.addColorStop(.2,"#aaa59e");
  stone.addColorStop(.43,"#c6c0b5");stone.addColorStop(.7,"#9b9891");stone.addColorStop(1,"#57575a");
  ctx.beginPath();ctx.moveTo(222,199);
  ctx.bezierCurveTo(221,222,223,260,221,277);
  ctx.bezierCurveTo(228,290,283,291,291,277);
  ctx.lineTo(290,199);ctx.closePath();ctx.fillStyle=stone;ctx.fill();
  ctx.save();ctx.clip();
  for(let i=0;i<3500;i++){
    const x=219+rnd()*76,y=196+rnd()*91;
    ctx.fillStyle=rnd()>.53?`rgba(35,34,39,${rnd()*.2})`:`rgba(248,237,214,${rnd()*.25})`;
    ellipse(x,y,.2+rnd()*1.3,.2+rnd()*.8,ctx.fillStyle);
  }
  for(let i=0;i<13;i++){
    let y=207+i*6+rnd()*5;
    ctx.strokeStyle="#48474a35";ctx.lineWidth=.4+rnd()*.5;
    ctx.beginPath();ctx.moveTo(219,y);
    for(let x=219;x<295;x+=5)ctx.lineTo(x,y+Math.sin(x*.13+i)*2+rnd()*2);
    ctx.stroke();
  }
  ctx.restore();
  ellipse(256,199,34,9,"#c8c1b2");
  ellipse(256,199,27,6.4,"#777469");
  ellipse(256,198,23,5,"#d4c3a2");
  ellipse(256,198,11,3,"#a98b5b");
  // Small wax trails across the stone rim.
  ctx.strokeStyle="#d7cbb4";ctx.lineCap="round";ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(232,201);ctx.bezierCurveTo(231,210,236,212,233,222);ctx.stroke();
  ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(280,203);ctx.lineTo(280,214);ctx.stroke();
  ctx.strokeStyle="#30221e";ctx.lineWidth=2.3;
  ctx.beginPath();ctx.moveTo(256,197);ctx.quadraticCurveTo(254,190,258,185);ctx.stroke();

  ctx.globalCompositeOperation="screen";
  ctx.fillStyle=radial(257,175,64,[[0,"#ffb94b55"],[.35,"#f5982622"],[1,"#ff902000"]]);
  ctx.fillRect(190,108,134,134);
  ctx.globalCompositeOperation="source-over";
  ctx.save();ctx.shadowColor="#ffb23b";ctx.shadowBlur=15;
  let flame=ctx.createLinearGradient(0,151,0,191);
  flame.addColorStop(0,"#fff0af");flame.addColorStop(.4,"#ffd377");flame.addColorStop(.8,"#ffa334");flame.addColorStop(1,"#b36b6c");
  ctx.fillStyle=flame;
  ctx.beginPath();ctx.moveTo(258,149);
  ctx.bezierCurveTo(260,163,269,170,264,183);
  ctx.bezierCurveTo(261,194,250,191,249,182);
  ctx.bezierCurveTo(246,172,256,164,258,149);ctx.fill();
  ctx.shadowBlur=5;ctx.fillStyle="#fff6d8";
  ctx.beginPath();ctx.moveTo(256,166);ctx.bezierCurveTo(262,177,262,184,257,187);
  ctx.bezierCurveTo(250,186,252,176,256,166);ctx.fill();ctx.restore();

  // Subtle photographic vignette.
  ctx.fillStyle=radial(256,269,350,[[0,"#100c1900"],[.65,"#100c1900"],[1,"#100c1980"]]);
  ctx.fillRect(0,0,512,512);
}