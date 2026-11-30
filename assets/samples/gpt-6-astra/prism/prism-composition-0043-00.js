async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText += ";position:relative;overflow:hidden;background:#a9bbc0";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);

  let seed = 48271;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const range = (a, b) => a + rnd() * (b - a);
  const poly = (pts, fill, stroke, width = 1) => {
    c.beginPath();
    pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p));
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
  };
  const line = (x1, y1, x2, y2, color, w = 1) => {
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
    c.strokeStyle = color; c.lineWidth = w; c.stroke();
  };
  const grad = (x1, y1, x2, y2, stops) => {
    const g = c.createLinearGradient(x1, y1, x2, y2);
    stops.forEach(s => g.addColorStop(...s)); return g;
  };

  c.fillStyle = grad(0, 0, 0, 285, [[0, "#668da7"], [.5, "#b6cbd1"], [1, "#e8e5d5"]]);
  c.fillRect(0, 0, 512, 512);

  // Soft, irregular cloud banks.
  function cloud(x, y, w, h) {
    for (let i = 0; i < 55; i++) {
      const xx = x + range(-w / 2, w / 2), yy = y + range(-h / 3, h / 3);
      const r = range(10, 30);
      const g = c.createRadialGradient(xx, yy, 0, xx, yy, r);
      g.addColorStop(0, "rgba(255,252,239,.14)");
      g.addColorStop(.48, "rgba(251,248,236,.10)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      c.save(); c.translate(xx, yy); c.scale(1.5, .65); c.translate(-xx, -yy);
      c.fillStyle = g; c.fillRect(xx - r, yy - r, r * 2, r * 2); c.restore();
    }
  }
  cloud(70, 43, 190, 35);
  cloud(335, 64, 185, 40);
  cloud(488, 24, 100, 32);
  cloud(188, 111, 140, 18);
  cloud(437, 115, 165, 17);

  // Distant alpine ridges, with pale exposed faces.
  poly([[0,184],[0,145],[35,151],[66,130],[90,139],[128,110],[158,137],[195,104],[222,127],[246,111],[270,139],[305,119],[332,141],[369,110],[389,126],[419,104],[450,136],[482,122],[512,140],[512,208]],
    "#9aaeb6");
  poly([[75,160],[128,110],[146,139],[135,132],[126,142],[119,135],[105,153]], "#cbd0cc");
  poly([[148,161],[195,104],[210,132],[199,125],[193,136],[188,128],[176,147]], "#ced3cf");
  poly([[369,147],[419,104],[449,137],[425,123],[416,128],[410,122],[398,141]], "#c7cfcc");
  poly([[0,213],[0,175],[39,164],[64,176],[101,152],[137,167],[173,146],[200,164],[225,158],[260,181],[287,160],[327,153],[357,168],[399,149],[442,169],[477,153],[512,163],[512,237]], "#788f94");
  poly([[0,248],[0,182],[38,187],[76,201],[118,190],[154,207],[203,216],[244,225],[287,223],[330,206],[366,196],[407,184],[455,181],[512,174],[512,259]], "#52776e");

  // Lake down in the valley.
  c.fillStyle = grad(0, 220, 0, 350, [[0,"#a5b9b6"], [.35,"#8aa9aa"], [.8,"#597f80"], [1,"#648789"]]);
  c.fillRect(0, 223, 512, 141);
  for (let i = 0; i < 850; i++) {
    const y = range(225, 363), x = range(0, 512);
    const width = range(2, 26) * (y - 210) / 110;
    line(x, y, x + width, y, rnd() > .5 ? "rgba(217,230,217,.17)" : "rgba(36,77,77,.12)", range(.25, .8));
  }
  poly([[0,219],[92,218],[163,231],[209,237],[259,240],[275,244],[211,247],[170,243],[111,236],[47,236],[0,240]], "#416557");
  poly([[512,208],[447,211],[407,224],[370,235],[329,245],[302,250],[312,254],[363,248],[408,239],[458,236],[512,239]], "#456b5e");
  line(204, 245, 275, 249, "rgba(210,214,183,.4)", .7);

  function pine(x, y, h, color, detail = true) {
    const w = h * range(.19, .29);
    line(x, y, x + h * .015, y - h, color, Math.max(.5, h * .025));
    c.fillStyle = color;
    for (let j = 0; j < 8; j++) {
      const t = j / 8;
      const yy = y - h + h * t * .87;
      const ww = w * (.12 + t * .9);
      c.beginPath();
      c.moveTo(x, yy - h * .08);
      c.lineTo(x - ww * range(.7, 1.05), yy + h * .22);
      c.lineTo(x - ww * .25, yy + h * .18);
      c.lineTo(x + ww * range(.8, 1.1), yy + h * .23);
      c.closePath(); c.fill();
      if (detail && h > 30) {
        line(x - ww * .75, yy + h * .18, x, yy + h * .055, "rgba(149,162,112,.14)", .8);
      }
    }
  }
  for (let i = 0; i < 430; i++) {
    const x = range(0, 512);
    const edge = Math.abs(x - 250) / 260;
    const y = 220 + edge * 10 + range(-5, 10);
    const h = range(4, 12) + edge * 10;
    if (x < 175 || x > 326)
      pine(x, y, h, ["#416456","#4c6c5e","#527365","#385f53"][i % 4], false);
  }

  // The forested slopes frame the open water.
  poly([[0,202],[43,226],[69,249],[105,269],[129,288],[175,307],[195,335],[0,370]], "#304f40");
  poly([[512,183],[482,214],[462,243],[430,267],[402,285],[390,314],[346,349],[512,368]], "#355542");
  for (let i = 0; i < 280; i++) {
    const side = i % 2, x = side ? range(386, 530) : range(-20, 162);
    const boundary = side ? 333 - (x - 386) * .56 : 243 + x * .55;
    const y = range(boundary - 5, 357);
    const h = range(16, 54) * (.65 + (y - 220) / 160);
    pine(x, y, h, ["#243e32", "#35533e", "#405e45", "#2d4938", "#4b6548"][Math.floor(rnd() * 5)]);
  }
  for (let i = 0; i < 25; i++) {
    pine(range(-15, 55), range(325, 387), range(65, 130), ["#213d31", "#294637", "#3c543b"][i % 3]);
    pine(range(476, 535), range(314, 381), range(70, 140), ["#284333", "#354f39", "#213d31"][i % 3]);
  }

  // Cedar deck, receding into the scene.
  const deck = [[0,350],[246,302],[512,337],[512,512],[0,512]];
  poly(deck, grad(0,330,0,512,[[0,"#9d8b6c"],[.55,"#ad9170"],[1,"#806449"]]));
  c.save();
  poly(deck); c.clip();
  for (let i = -15; i < 20; i++) {
    const bx = 250 + i * 58;
    const tx = 248 + i * 14;
    poly([[tx,306],[tx+13,306],[bx+55,512],[bx,512]],
      `rgba(${i % 3 === 0 ? "226,206,162" : "54,34,21"},${range(.025,.12)})`);
    line(tx,306,bx,512,"rgba(42,29,19,.68)",1.3);
    line(tx+1.3,306,bx+2,512,"rgba(225,199,151,.42)",.8);
    for(let j=0;j<10;j++){
      const t=range(.03,.98);
      line(tx+t*12,308,bx+t*54,512,`rgba(55,33,19,${range(.02,.09)})`,range(.3,.8));
    }
  }
  for(let i=0;i<2800;i++){
    const x=range(0,512),y=range(323,512);
    line(x,y,x+range(2,16),y+range(1,4),"rgba(47,29,14,.055)",.5);
  }
  line(0,435,512,435,"rgba(42,26,14,.25)",.7);
  c.restore();

  // A low timber-and-cable balustrade at the deck's outside edges.
  function post(x,y,h) {
    poly([[x-5,y],[x+5,y+1],[x+5,y-h],[x-5,y-h-1]], "#66533e");
    poly([[x+5,y+1],[x+9,y-2],[x+9,y-h-3],[x+5,y-h]], "#413e31");
    poly([[x-6,y-h-1],[x+5,y-h+1],[x+10,y-h-3],[x-1,y-h-5]], "#b29b75");
  }
  post(17,374,81); post(80,353,73);
  for(let j=0;j<3;j++) line(17,314+j*16,80,299+j*15,"rgba(65,66,57,.75)",.8);
  poly([[0,292],[83,276],[85,283],[0,301]],"#b19c78");
  line(0,292,83,276,"#dac59f",1.5);
  post(484,366,83); post(444,347,72);
  for(let j=0;j<3;j++) line(444,291+j*16,512,316+j*16,"rgba(57,62,54,.8)",.8);
  poly([[441,271],[512,295],[512,303],[441,279]],"#998463");
  line(442,271,512,295,"#c5b38b",1.5);

  // Broad contact shadow under the spa.
  c.save();
  c.filter = "blur(9px)";
  c.fillStyle = "rgba(25,24,17,.55)";
  c.beginPath(); c.ellipse(263,457,194,35,-.04,0,Math.PI*2); c.fill();
  c.restore();

  // Insulated, vertically grained cabinet.
  const front = [[134,397],[415,381],[415,473],[136,487]];
  const left = [[76,345],[137,398],[136,487],[77,430]];
  const right = [[415,382],[453,337],[450,425],[415,473]];
  poly(left, grad(75,0,141,0,[[0,"#514a3d"],[.5,"#68604e"],[1,"#38372e"]]));
  poly(front, grad(0,392,0,488,[[0,"#615b4b"],[.2,"#77705d"],[.75,"#5b5648"],[1,"#424338"]]));
  poly(right, "#3f453a");

  function cabinetTexture(shape, x0, x1, slope, top) {
    c.save(); poly(shape); c.clip();
    for(let x=x0;x<x1;x+=10.5){
      line(x,top,x,500,"rgba(16,23,19,.52)",1.2);
      line(x+1.4,top,x+1.4,500,"rgba(179,165,129,.24)",.8);
      for(let j=0;j<7;j++){
        const xx=x+range(2,10);
        c.beginPath(); c.moveTo(xx,top);
        c.bezierCurveTo(xx+range(-1,1),top+34,xx+range(-1,1),458,xx,500);
        c.strokeStyle=`rgba(17,25,19,${range(.04,.17)})`; c.lineWidth=.45; c.stroke();
      }
    }
    for(let i=0;i<600;i++){
      const x=range(x0,x1),y=range(top,493);
      line(x,y,x+range(-.5,.5),y+range(2,13),"rgba(196,178,135,.07)",.5);
    }
    c.restore();
  }
  cabinetTexture(front,136,416,0,383);
  cabinetTexture(left,76,137,0,345);
  cabinetTexture(right,415,455,0,337);
  line(136,481,415,467,"#30382f",5);
  line(78,425,136,481,"#30352b",5);
  line(415,467,450,421,"#252f28",5);
  line(141,409,141,477,"rgba(182,172,141,.23)",1);
  line(408,393,408,468,"rgba(13,24,20,.35)",2);

  // The sculpted acrylic rim.
  function outer() {
    c.beginPath();
    c.moveTo(102,301);
    c.bezierCurveTo(161,295,293,282,343,285);
    c.bezierCurveTo(362,285,431,318,448,331);
    c.bezierCurveTo(460,340,453,353,443,365);
    c.lineTo(421,391);
    c.bezierCurveTo(416,399,403,402,389,403);
    c.lineTo(151,418);
    c.bezierCurveTo(138,419,128,415,119,407);
    c.lineTo(78,366);
    c.bezierCurveTo(65,354,68,340,78,325);
    c.bezierCurveTo(85,312,88,304,102,301);
    c.closePath();
  }
  c.save(); c.translate(0,6); outer(); c.fillStyle="#303934"; c.fill(); c.restore();
  outer();
  c.fillStyle=grad(0,285,0,420,[[0,"#d4d5ca"],[.3,"#e7e4d8"],[.65,"#a2ada5"],[1,"#d9d9ce"]]); c.fill();
  c.strokeStyle="#e4e4d7"; c.lineWidth=1.5; c.stroke();

  function inner() {
    c.beginPath(); c.moveTo(114,315);
    c.bezierCurveTo(173,310,289,298,338,300);
    c.bezierCurveTo(351,300,405,323,426,338);
    c.bezierCurveTo(436,345,431,354,422,365);
    c.lineTo(406,382);
    c.bezierCurveTo(401,388,390,389,377,390);
    c.lineTo(159,404);
    c.bezierCurveTo(148,405,141,401,133,394);
    c.lineTo(98,359);
    c.bezierCurveTo(90,351,94,341,100,331);
    c.bezierCurveTo(105,322,106,317,114,315); c.closePath();
  }
  inner(); c.fillStyle="#657f78"; c.fill();
  c.save(); inner(); c.clip();
  c.fillStyle=grad(0,305,0,405,[[0,"#4f7772"],[.25,"#73a6a0"],[.65,"#488d88"],[1,"#91bbb1"]]); c.fillRect(80,296,360,115);

  // Submerged bench contours and footwell.
  c.beginPath();
  c.moveTo(113,330); c.lineTo(335,312); c.lineTo(410,344);
  c.lineTo(389,374); c.lineTo(161,390); c.lineTo(112,351); c.closePath();
  c.strokeStyle="rgba(208,223,199,.40)"; c.lineWidth=15; c.lineJoin="round"; c.stroke();
  c.beginPath();
  c.ellipse(263,354,103,27,-.045,0,Math.PI*2);
  c.fillStyle="rgba(24,91,90,.35)"; c.fill();
  for (const [x,y,rx,ry,a] of [[136,344,29,15,.5],[179,324,32,10,-.06],[302,317,31,8,-.05],[391,344,23,13,.4],[355,378,30,10,-.09],[186,388,31,10,-.08]]) {
    c.beginPath(); c.ellipse(x,y,rx,ry,a,0,Math.PI*2);
    c.fillStyle="rgba(179,207,189,.26)"; c.fill();
    c.strokeStyle="rgba(216,230,208,.24)"; c.lineWidth=2; c.stroke();
  }
  for(let i=0;i<450;i++){
    const x=range(91,435), y=range(309,405);
    const len=range(2,17);
    c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+len*.5,y-range(.2,1.8),x+len,y);
    c.strokeStyle=i%3===0?"rgba(224,241,218,.24)":"rgba(37,109,105,.15)";
    c.lineWidth=range(.3,.8); c.stroke();
  }
  // Reflected sky and tree shapes, broken into quiet ripples.
  for(let i=0;i<65;i++){
    const y=range(318,369),x=range(150,364);
    line(x,y,x+range(6,35),y-.3,"rgba(220,235,219,.14)",range(.5,1.4));
  }
  c.restore();
  inner(); c.strokeStyle="rgba(43,69,62,.75)"; c.lineWidth=2; c.stroke();
  c.save(); c.translate(0,1.5); inner(); c.strokeStyle="rgba(241,240,222,.52)"; c.lineWidth=1; c.stroke(); c.restore();

  // Padded headrests and stainless jet fittings.
  function cushion(x,y,w,h,rot) {
    c.save(); c.translate(x,y); c.rotate(rot);
    c.shadowColor="rgba(0,0,0,.35)"; c.shadowBlur=3; c.shadowOffsetY=2;
    c.beginPath(); c.roundRect(-w/2,-h/2,w,h,4);
    c.fillStyle=grad(0,-h/2,0,h/2,[[0,"#626e69"],[.5,"#3e4e49"],[1,"#2f403b"]]); c.fill();
    c.shadowBlur=0; c.shadowOffsetY=0;
    line(-w/2+5,-h/2+1,w/2-5,-h/2+1,"rgba(215,222,207,.3)",.8);
    c.restore();
  }
  cushion(160,312,37,11,-.075);
  cushion(311,300,35,10,-.025);
  cushion(425,348,28,12,-.91);
  cushion(117,378,29,12,.72);
  for(const [x,y] of [[111,339],[128,357],[202,319],[251,316],[364,326],[401,350],[372,382],[315,386],[211,393]]){
    c.beginPath(); c.ellipse(x,y,3.1,1.9,-.08,0,Math.PI*2);
    c.fillStyle="#b7c7ba";c.fill();
    c.beginPath(); c.ellipse(x,y,1.6,1,-.08,0,Math.PI*2);c.fillStyle="#42665e";c.fill();
  }

  // Inset control panel on the near rim.
  c.save(); c.translate(274,405); c.rotate(-.059);
  c.beginPath(); c.roundRect(-23,-5.5,46,11,4); c.fillStyle="#727e74";c.fill();
  c.beginPath();c.roundRect(-21,-4.5,42,9,3);c.fillStyle="#263d39";c.fill();
  c.fillStyle="#79b6b2";c.fillRect(-11,-3,16,6);
  c.font="4px monospace";c.fillStyle="#daf3db";c.fillText("104°",-9,1.5);
  for(let i=0;i<3;i++){c.beginPath();c.arc(10+i*4,0,1.2,0,Math.PI*2);c.fillStyle="#b8c2b0";c.fill();}
  c.restore();

  // Discreet manufacturer's badge on the cabinet.
  c.save(); c.translate(275,445); c.rotate(-.048);
  c.beginPath(); c.roundRect(-32,-11,64,23,3);
  c.fillStyle="#343f37"; c.fill(); c.strokeStyle="#a6a38b"; c.lineWidth=.65;c.stroke();
  c.fillStyle="#e4e1c9";
  // Mountain / polar silhouette mark.
  poly([[-23,-3],[-19,-7],[-15,-4],[-11,-7],[-6,-1],[-23,-1]],"#d5d9c6");
  c.font="bold 8px Georgia,serif";c.fillText("ARCTIC",-3,-.5);
  c.font="5px sans-serif";c.letterSpacing="1.5px";c.fillText("SPAS",-1,7);
  c.restore();

  // Small cedar access step in front.
  c.save(); c.shadowColor="rgba(24,25,17,.4)";c.shadowBlur=6;c.shadowOffsetY=3;
  poly([[185,488],[313,481],[340,496],[205,505]],"#8d7859");
  c.restore();
  poly([[205,505],[340,496],[340,506],[205,515]],"#5a4c39");
  poly([[185,488],[205,505],[205,515],[185,498]],"#68563e");
  line(192,493,322,486,"#514b37",1);
  line(198,499,331,491,"#594d37",1);
  line(205,504,339,495,"#c1aa80",1);

  // Fine photographic grain and gentle lens falloff.
  const grain = document.createElement("canvas");
  grain.width = grain.height = 512;
  const gc = grain.getContext("2d"), im = gc.createImageData(512,512);
  for(let i=0;i<im.data.length;i+=4){
    const n=Math.floor(range(80,175));
    im.data[i]=im.data[i+1]=im.data[i+2]=n;im.data[i+3]=17;
  }
  gc.putImageData(im,0,0);
  c.drawImage(grain,0,0);
  const vignette=c.createRadialGradient(265,232,160,256,256,365);
  vignette.addColorStop(0,"rgba(26,35,28,0)");
  vignette.addColorStop(1,"rgba(19,30,25,.24)");
  c.fillStyle=vignette;c.fillRect(0,0,512,512);
}