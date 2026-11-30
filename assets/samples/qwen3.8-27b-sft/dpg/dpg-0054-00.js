async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#d9e0d4;";
  
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  c.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(c);
  const x = c.getContext("2d");
  x.scale(2, 2);

  const W = 512, H = 512;
  const rnd = (() => {
    let s = 83721;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function path(points, fill, stroke, lw = 1) {
    x.beginPath();
    points.forEach((p, i) => {
      if (p.length === 2) i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]);
      else x.bezierCurveTo(...p);
    });
    if (fill) x.fillStyle = fill, x.fill();
    if (stroke) x.strokeStyle = stroke, x.lineWidth = lw, x.stroke();
  }
  function ellipse(cx, cy, rx, ry, fill, rot = 0) {
    x.save(); x.translate(cx, cy); x.rotate(rot);
    x.beginPath(); x.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    x.fillStyle = fill; x.fill(); x.restore();
  }
  function glow(cx, cy, r, col) {
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, col); g.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = g; x.fillRect(cx-r, cy-r, r*2, r*2);
  }

  // soft wooded backdrop
  let bg = x.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#91ad87"); bg.addColorStop(.45, "#647d61"); bg.addColorStop(1, "#405541");
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) {
    const px = rnd()*W, py = rnd()*320;
    const r = 18 + rnd()*52;
    glow(px, py, r, `rgba(${80+rnd()*45|0},${110+rnd()*55|0},${72+rnd()*30|0},${.08+rnd()*.11})`);
  }

  // distant trunks
  for (let i=0; i<18; i++) {
    const px = i*34 + rnd()*25 - 12;
    const top = -25 + rnd()*75, base = 320+rnd()*80;
    x.save();
    x.globalAlpha=.45+rnd()*.25;
    x.fillStyle = i%2 ? "#334832" : "#4b5540";
    x.beginPath();
    x.moveTo(px-7, base); x.lineTo(px-3, top); x.lineTo(px+8, top);
    x.lineTo(px+15, base); x.closePath(); x.fill();
    x.restore();
  }

  // canopy leaf clusters
  for (let i=0;i<180;i++) {
    const px=rnd()*W, py=rnd()*220;
    ellipse(px, py, 5+rnd()*16, 4+rnd()*11,
      `rgba(${45+rnd()*35|0},${82+rnd()*45|0},${48+rnd()*28|0},${.32+rnd()*.4})`, rnd()*6.28);
  }

  // dinosaur shadow
  ellipse(306, 392, 139, 25, "rgba(23,35,22,.35)");

  // dinosaur tail behind bird
  path([[337,282],[378,296],[421,328],[461,322],[493,337],[455,352],[406,350],[361,330],[323,310]], "#29492e");
  path([[342,289],[381,303],[431,333],[474,329],[448,343],[398,340],[357,319]], "#41673e");

  // dinosaur legs behind
  path([[274,323],[312,326],[308,402],[297,441],[278,440],[284,393]], "#24452e");
  path([[342,320],[375,317],[385,401],[372,440],[350,437],[359,390]], "#294c31");
  path([[273,432],[302,433],[312,444],[304,451],[268,449],[262,443]], "#1e3928");
  path([[349,432],[380,431],[391,442],[384,450],[345,448],[339,442]], "#1e3928");

  // dinosaur body
  const dg = x.createLinearGradient(250,180,388,410);
  dg.addColorStop(0,"#5d8248"); dg.addColorStop(.32,"#365f36"); dg.addColorStop(1,"#193c28");
  path([[244,292],[247,250],[273,212],[326,202],[367,225],[392,276],[387,330],[365,365],[312,378],[266,360],[241,329]], dg, "#183923", 1.5);

  // long neck
  const ng=x.createLinearGradient(277,70,348,275);
  ng.addColorStop(0,"#668c50"); ng.addColorStop(.45,"#3d6a39"); ng.addColorStop(1,"#244a2e");
  path([[279,229],[273,192],[278,151],[293,119],[300,83],[326,71],[347,85],[342,119],[327,151],[330,190],[349,227],[337,257],[302,252]], ng, "#173723", 1.3);

  // head and muzzle
  path([[296,82],[305,57],[329,47],[359,54],[379,70],[373,89],[349,96],[331,92],[318,108],[301,103]], "#4d773e", "#183822", 1.4);
  path([[352,57],[382,66],[401,76],[400,87],[376,93],[355,87]], "#668b49", "#1c3b27", 1);
  ellipse(363,68,2.5,2.2,"#101a10");
  ellipse(390,80,2,1.4,"#182519");
  path([[304,70],[319,63],[331,67],[327,73],[311,76]], "#89a45a");
  path([[318,102],[335,99],[342,106],[326,112]], "#223d26");

  // arms
  path([[276,249],[256,270],[247,307],[256,310],[272,282],[294,262]], "#315a32");
  path([[365,248],[385,271],[394,302],[386,306],[371,279],[351,262]], "#315a32");
  path([[249,305],[239,314],[239,319],[252,316],[259,308]], "#1e3c27");
  path([[386,302],[397,311],[398,317],[386,314],[379,307]], "#1e3c27");

  // dinosaur scales texture
  x.save();
  x.globalAlpha=.28;
  for(let i=0;i<260;i++){
    const px=255+rnd()*135, py=90+rnd()*276;
    if (px < 282 && py < 255 || px > 365 && py > 220) continue;
    x.strokeStyle = rnd()>.5 ? "#b0bd75" : "#102f20";
    x.lineWidth=.45+rnd()*.8;
    x.beginPath(); x.arc(px,py,1+rnd()*3.5,0,Math.PI*1.4); x.stroke();
  }
  x.restore();

  // ground
  const ground=x.createLinearGradient(0,360,0,512);
  ground.addColorStop(0,"rgba(99,120,75,.1)"); ground.addColorStop(1,"#34472d");
  x.fillStyle=ground; x.fillRect(0,354,W,158);
  for(let i=0;i<180;i++){
    const px=rnd()*W, py=366+rnd()*146;
    x.strokeStyle=`rgba(190,190,115,${.08+rnd()*.17})`;
    x.lineWidth=.4+rnd();
    x.beginPath(); x.moveTo(px,py); x.lineTo(px-4+rnd()*8,py-4-rnd()*13); x.stroke();
  }

  // dappled light
  for(let i=0;i<32;i++) ellipse(rnd()*W,370+rnd()*130,10+rnd()*34,3+rnd()*10,"rgba(241,239,191,.08)",rnd()*3.14);

  // bird cast shadow
  ellipse(192,472,102,16,"rgba(18,25,15,.34)",-.06);

  // elegant long neck behind body
  const feather = x.createLinearGradient(137,140,211,420);
  feather.addColorStop(0,"#fff"); feather.addColorStop(.38,"#f4f6ee"); feather.addColorStop(1,"#d8ded3");
  path([[151,354],[154,309],[164,268],[177,233],[180,189],[174,151],[184,119],[198,114],[211,132],[207,163],[198,189],[198,231],[190,272],[196,319],[211,355]], feather, "#c7cfc6", .8);

  // neck feather striations
  x.save();
  x.strokeStyle="rgba(172,184,175,.45)";
  x.lineWidth=.7;
  for(let i=0;i<42;i++){
    let yy=133+i*6.2, px=184 + Math.sin(i*.46)*9;
    x.beginPath(); x.moveTo(px,yy); x.quadraticCurveTo(px+8,yy+3,px+15,yy+9); x.stroke();
  }
  x.restore();

  // bird body
  const body=x.createRadialGradient(173,355,16,179,365,116);
  body.addColorStop(0,"#ffffff"); body.addColorStop(.55,"#f5f7f2"); body.addColorStop(1,"#c8d1cb");
  path([[177,277],[141,282],[112,316],[103,369],[118,419],[153,446],[206,452],[251,427],[267,386],[251,337],[217,301]], body, "#c4cec8", 1);

  // tail feathers
  path([[128,397],[83,430],[51,458],[111,449],[159,426],[185,411],[154,414]], "#e6ebe6", "#bec8c2", .8);
  path([[147,408],[112,462],[145,448],[176,426]], "#f9faf6", "#bfc8c2", .8);
  path([[170,419],[154,471],[184,446],[201,421]], "#e1e8e2", "#b9c4bd", .8);

  // layered wing
  path([[196,303],[226,318],[249,356],[246,399],[222,429],[186,422],[177,382],[186,342]], "#e7ede8", "#bdc9c2", 1);
  for(let i=0;i<19;i++){
    const sy=319+i*4.6;
    path([[190+Math.sin(i)*4,sy],[211+i*.8,sy+8],[237+i*.2,sy+29],[208+i*.5,sy+42],[188+i*.1,sy+19]], 
      i%3===0 ? "#d2dcd6" : "#f7f8f4", "rgba(151,166,157,.42)", .55);
  }

  // breast feather detail
  x.save();
  x.strokeStyle="rgba(159,171,166,.34)";
  x.lineWidth=.65;
  for(let i=0;i<48;i++){
    const px=125+rnd()*79, py=327+rnd()*92;
    x.beginPath(); x.moveTo(px,py); x.quadraticCurveTo(px+5,py+4,px+12,py+3+rnd()*5); x.stroke();
  }
  x.restore();

  // head
  const hg=x.createRadialGradient(174,110,3,186,124,43);
  hg.addColorStop(0,"#ffffff"); hg.addColorStop(1,"#dce4de");
  ellipse(185,125,31,27,hg,-.25);
  path([[166,111],[176,91],[197,90],[213,103],[211,117],[193,124],[174,122]], "#fbfcf8");
  // beak
  path([[205,119],[231,124],[245,132],[229,138],[207,134]], "#d6aaa0", "#81695d", .7);
  path([[228,132],[245,132],[229,138]], "#b98273");
  // eye
  ellipse(197,112,4.1,4.1,"#20251d");
  ellipse(198.2,110.8,1.15,1.15,"#fff");
  path([[190,103],[198,101],[203,105]], null, "#7b796d", 1.2);
  // facial feather marks
  x.strokeStyle="rgba(159,168,162,.45)"; x.lineWidth=.65;
  for(let i=0;i<8;i++){
    x.beginPath(); x.moveTo(165+i*2.5,120+rnd()*18); x.lineTo(178+i*1.8,123+rnd()*18); x.stroke();
  }

  // feet
  x.strokeStyle="#a78272"; x.lineWidth=2;
  x.beginPath(); x.moveTo(154,444); x.lineTo(151,470); x.lineTo(138,476); x.moveTo(151,470); x.lineTo(163,477); x.stroke();
  x.beginPath(); x.moveTo(211,444); x.lineTo(213,470); x.lineTo(202,477); x.moveTo(213,470); x.lineTo(226,475); x.stroke();

  // foreground light haze
  const haze=x.createLinearGradient(0,0,W,H);
  haze.addColorStop(0,"rgba(255,255,245,.15)");
  haze.addColorStop(.55,"rgba(255,255,255,0)");
  haze.addColorStop(1,"rgba(25,45,25,.12)");
  x.fillStyle=haze; x.fillRect(0,0,W,H);
}