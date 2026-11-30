async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#111;";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.width = canvas.style.height = "512px";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);
  const W = 512, H = 512;

  const rr = (x, y, w, h, r) => {
    c.beginPath();
    c.moveTo(x+r,y);
    c.arcTo(x+w,y,x+w,y+h,r);
    c.arcTo(x+w,y+h,x,y+h,r);
    c.arcTo(x,y+h,x,y,r);
    c.arcTo(x,y,x+w,y,r);
    c.closePath();
  };
  const shadow = (x,y,rx,ry,a=.35) => {
    c.save();
    c.translate(x,y); c.scale(1,ry/rx);
    const g = c.createRadialGradient(0,0,0,0,0,rx);
    g.addColorStop(0,`rgba(0,0,0,${a})`);
    g.addColorStop(1,"rgba(0,0,0,0)");
    c.fillStyle=g; c.beginPath(); c.arc(0,0,rx,0,Math.PI*2); c.fill();
    c.restore();
  };
  const text = (s,x,y,size,fill,font="Georgia",align="center",weight="") => {
    c.font = `${weight} ${size}px ${font}`;
    c.textAlign=align; c.textBaseline="middle"; c.fillStyle=fill; c.fillText(s,x,y);
  };
  const line = (x1,y1,x2,y2,stroke,width=1) => {
    c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.strokeStyle=stroke; c.lineWidth=width; c.stroke();
  };

  const bg = c.createLinearGradient(0,0,0,H);
  bg.addColorStop(0,"#211b18"); bg.addColorStop(.45,"#171412"); bg.addColorStop(1,"#08090a");
  c.fillStyle=bg; c.fillRect(0,0,W,H);

  const glow = c.createRadialGradient(195,145,5,195,145,290);
  glow.addColorStop(0,"rgba(128,87,44,.18)"); glow.addColorStop(1,"rgba(0,0,0,0)");
  c.fillStyle=glow; c.fillRect(0,0,W,H);

  c.fillStyle="rgba(255,220,159,.025)";
  for(let i=0;i<900;i++){
    const x=Math.random()*W,y=Math.random()*H;
    c.fillRect(x,y,Math.random()*1.5,Math.random()*1.5);
  }

  shadow(255,458,220,25,.55);
  shadow(400,458,80,18,.42);

  // bottle body
  c.save();
  c.shadowColor="rgba(0,0,0,.7)"; c.shadowBlur=18; c.shadowOffsetY=10;
  rr(73,126,157,323,17); c.fillStyle="#3d2112"; c.fill(); c.restore();

  const bottle = c.createLinearGradient(74,0,230,0);
  bottle.addColorStop(0,"#1a0d09"); bottle.addColorStop(.12,"#5a2e15");
  bottle.addColorStop(.28,"#8c4b1e"); bottle.addColorStop(.46,"#5e2d13");
  bottle.addColorStop(.7,"#29120a"); bottle.addColorStop(.9,"#6a3518");
  bottle.addColorStop(1,"#180b08");
  rr(73,126,157,323,17); c.fillStyle=bottle; c.fill();

  c.save(); rr(73,126,157,323,17); c.clip();
  const liquid = c.createLinearGradient(0,305,0,449);
  liquid.addColorStop(0,"rgba(243,141,46,.5)");
  liquid.addColorStop(.15,"rgba(121,46,13,.25)");
  liquid.addColorStop(1,"rgba(20,7,3,.6)");
  c.fillStyle=liquid; c.fillRect(70,305,165,145);
  c.globalAlpha=.22;
  for(let i=0;i<14;i++){
    c.fillStyle="#e89039";
    c.fillRect(80+i*10,315+Math.sin(i)*3,1.3,120);
  }
  c.restore();

  // bottle shoulder
  c.beginPath();
  c.moveTo(73,142); c.bezierCurveTo(77,128,91,122,101,119);
  c.lineTo(204,119); c.bezierCurveTo(216,123,227,130,230,143);
  c.closePath(); c.fillStyle="rgba(124,61,24,.72)"; c.fill();

  // neck and lip
  c.fillStyle="#41200f"; rr(108,57,84,72,7); c.fill();
  const neck = c.createLinearGradient(108,0,192,0);
  neck.addColorStop(0,"#241009"); neck.addColorStop(.3,"#9a5222");
  neck.addColorStop(.52,"#d38437"); neck.addColorStop(.7,"#633015"); neck.addColorStop(1,"#241109");
  rr(111,57,78,72,5); c.fillStyle=neck; c.fill();
  c.fillStyle="#241009"; rr(106,46,88,20,4); c.fill();
  c.fillStyle="#6f3518"; rr(110,47,80,10,3); c.fill();
  c.fillStyle="rgba(238,164,82,.34)"; c.fillRect(114,49,58,2);
  c.fillStyle="#281008"; rr(116,39,68,13,3); c.fill();
  c.fillStyle="#8f4820"; rr(119,40,62,5,2); c.fill();

  // label
  c.save();
  c.shadowColor="rgba(0,0,0,.35)"; c.shadowBlur=7;
  rr(86,205,131,142,2); c.fillStyle="#e7dfc9"; c.fill();
  c.restore();
  c.strokeStyle="#9b7040"; c.lineWidth=1; c.stroke();
  c.strokeStyle="#c6aa76"; c.lineWidth=1; rr(91,210,121,132,1); c.stroke();
  c.fillStyle="#d6c7a5"; c.fillRect(96,216,111,3); c.fillRect(96,334,111,2);

  text("WHISTLEPIG",151.5,236,16,"#211b16","Georgia","center","bold");
  text("SMOKED BARREL-AGED",151.5,259,10,"#4d3324","Arial","center","bold");
  text("RYE",151.5,278,25,"#252019","Georgia","center","bold");
  line(111,292,192,292,"#87623e",1);
  text("WHISKY",151.5,304,8,"#654a32","Arial","center","bold");
  text("88 PROOF  •  512 mL",151.5,319,7,"#5e4634","Arial","center","bold");

  // bottle highlights
  c.save(); rr(73,126,157,323,17); c.clip();
  const hi=c.createLinearGradient(80,0,115,0);
  hi.addColorStop(0,"rgba(255,204,119,0)"); hi.addColorStop(.45,"rgba(255,196,104,.27)"); hi.addColorStop(1,"rgba(255,220,150,0)");
  c.fillStyle=hi; c.fillRect(78,135,48,300);
  c.restore();

  // rear glass
  function glass(x,y,s=1) {
    c.save(); c.translate(x,y); c.scale(s,s);
    c.shadowColor="rgba(0,0,0,.55)"; c.shadowBlur=15; c.shadowOffsetY=8;
    c.beginPath(); c.moveTo(0,-62); c.lineTo(0,71); c.quadraticCurveTo(0,83,13,87);
    c.lineTo(13,170); c.lineTo(23,170); c.lineTo(28,87); c.quadraticCurveTo(42,83,42,71); c.lineTo(42,-62); c.closePath();
    c.fillStyle="rgba(8,12,13,.5)"; c.fill(); c.restore();

    // amber whiskey
    c.save(); c.translate(x,y); c.scale(s,s);
    c.beginPath(); c.moveTo(5,-4); c.lineTo(5,65); c.quadraticCurveTo(5,76,21,79); c.quadraticCurveTo(37,76,37,65); c.lineTo(37,-4); c.closePath();
    const liq=c.createLinearGradient(0,0,0,80); liq.addColorStop(0,"rgba(176,82,22,.85)"); liq.addColorStop(1,"rgba(91,33,8,.92)");
    c.fillStyle=liq; c.fill(); c.restore();

    // glass body
    c.save(); c.translate(x,y); c.scale(s,s);
    const glassFill=c.createLinearGradient(0,0,42,0);
    glassFill.addColorStop(0,"rgba(255,255,255,.06)");
    glassFill.addColorStop(.18,"rgba(255,255,255,.38)");
    glassFill.addColorStop(.34,"rgba(255,255,255,.08)");
    glassFill.addColorStop(.75,"rgba(255,255,255,.22)");
    glassFill.addColorStop(1,"rgba(255,255,255,.04)");
    c.beginPath(); c.moveTo(0,-62); c.lineTo(0,71); c.quadraticCurveTo(0,83,13,87); c.lineTo(13,170); c.lineTo(23,170); c.lineTo(28,87); c.quadraticCurveTo(42,83,42,71); c.lineTo(42,-62); c.closePath();
    c.fillStyle=glassFill; c.fill(); c.strokeStyle="rgba(235,245,244,.66)"; c.lineWidth=1.2; c.stroke();
    c.beginPath(); c.ellipse(21,-62,21,5,0,0,Math.PI*2); c.strokeStyle="rgba(235,245,244,.72)"; c.stroke();
    c.beginPath(); c.ellipse(21,65,18,4,0,0,Math.PI*2); c.strokeStyle="rgba(245,214,174,.32)"; c.stroke();
    line(7,-52,7,66,"rgba(255,255,255,.48)",1.5);
    line(35,-50,35,67,"rgba(255,255,255,.22)",1);
    c.beginPath(); c.ellipse(18,171,19,3,0,0,Math.PI*2); c.strokeStyle="rgba(230,242,240,.56)"; c.stroke();
    c.restore();
  }

  glass(286,281,.88);
  glass(389,268,1.02);

  // foreground warm reflections
  c.fillStyle="rgba(217,129,50,.08)";
  c.fillRect(0,474,512,38);
  const vignette=c.createRadialGradient(256,245,180,256,245,360);
  vignette.addColorStop(0,"rgba(0,0,0,0)");
  vignette.addColorStop(1,"rgba(0,0,0,.48)");
  c.fillStyle=vignette; c.fillRect(0,0,W,H);
}