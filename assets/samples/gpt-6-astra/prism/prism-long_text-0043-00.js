async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.style.cssText += ";overflow:hidden;background:#c9d6d8";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);
  let seed = 197631;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const range = (a,b) => a + rnd()*(b-a);
  function poly(p, fill, stroke, lw=1) {
    c.beginPath(); p.forEach((v,i)=>i?c.lineTo(...v):c.moveTo(...v)); c.closePath();
    if(fill){c.fillStyle=fill;c.fill();}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}
  }
  function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h);}
  function line(x,y,X,Y,col,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke();}
  function ellipse(x,y,rx,ry,col){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill();}
  function grad(x,y,X,Y,stops){let g=c.createLinearGradient(x,y,X,Y);stops.forEach(s=>g.addColorStop(...s));return g;}
  function text(t,x,y,size,color,font="Georgia",weight="normal"){
    c.font=`${weight} ${size}px ${font}`;c.fillStyle=color;c.fillText(t,x,y);
  }
  function speckle(p,n,colors) {
    c.save();c.beginPath();p.forEach((a,i)=>i?c.lineTo(...a):c.moveTo(...a));c.closePath();c.clip();
    let xs=p.map(a=>a[0]),ys=p.map(a=>a[1]);
    let minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
    for(let i=0;i<n;i++)rect(range(minX,maxX),range(minY,maxY),range(.2,1.6),range(.2,1),colors[(rnd()*colors.length)|0]);
    c.restore();
  }
  rect(0,0,512,512,grad(0,0,0,360,[[0,"#acccd9"],[1,"#eceddf"]]));
  // Distant limestone blocks, rising along the little street.
  poly([[371,0],[512,0],[512,346],[392,343]],"#bfbeb1");
  poly([[404,30],[512,12],[512,339],[400,342]],grad(401,0,512,0,[[0,"#d5d1be"],[.6,"#ece3cc"],[1,"#d4cbb8"]]));
  for(let y=49;y<320;y+=53){
    line(403,y,512,y-10,"#b9ae99",2);
    for(let x=421;x<513;x+=35){
      rect(x,y+10,19,31,"#b5ac98");rect(x+3,y+12,13,26,"#535e5e");
      line(x+9,y+13,x+9,y+37,"#b1b3a8",1.2);
      rect(x-2,y+39,23,3,"#e8dfc8");
      if(y<200){line(x-1,y+31,x+21,y+31,"#3b4545",1);for(let xx=x;xx<x+22;xx+=4)line(xx,y+28,xx,y+39,"#424b47",.7);}
    }
  }
  poly([[473,0],[512,0],[512,326],[484,330]],"#d0c7b5");
  for(let y=29;y<290;y+=54){
    rect(490,y,15,31,"#414c4a");rect(487,y+31,23,3,"#f3e8d2");
    line(497,y,497,y+31,"#b3b5a6");
  }
  rect(407,275,77,64,"#454c43");
  text("GALERIE",418,286,8,"#d6c3a5");
  // Left-hand building and shaded lane.
  poly([[0,0],[106,0],[112,312],[0,367]],grad(0,0,114,0,[[0,"#b2a68d"],[.75,"#d6cbb1"],[1,"#b3aa94"]]));
  for(let y=22;y<291;y+=55){
    line(0,y,108,y+3,"#8d8777",1.4);
    for(let x=11;x<95;x+=40){
      rect(x,y+11,22,32,"#827e6c");rect(x+4,y+13,15,28,"#3b4743");
      rect(x-2,y+42,27,3,"#ded4be");
      line(x+11,y+14,x+11,y+40,"#9b9b87");
      for(let j=0;j<4;j++)line(x+1,y+21+j*5,x+5,y+21+j*5,"#5e6859",1);
    }
  }
  poly([[0,278],[77,279],[101,318],[0,349]],"#393c33");
  rect(0,292,68,11,"#77715c");
  text("MONTMARTRE",4,300,7,"#e1d7bb");
  poly([[75,0],[119,0],[107,328],[77,341]],"#c4bca7");
  for(let y=35;y<275;y+=57){rect(86,y,17,34,"#53564b");line(93,y,93,y+32,"#c4c0a8");}
  line(77,0,79,320,"#69695e",2);
  // Main wedge-shaped restaurant.
  const facade=[[111,-9],[337,5],[345,329],[99,351]];
  poly([[337,5],[395,43],[410,331],[345,329]],grad(335,0,415,0,[[0,"#d9d9ca"],[1,"#9faaa2"]]));
  poly(facade,grad(110,10,346,340,[[0,"#f5f3e8"],[.46,"#e7e8dd"],[1,"#cecec0"]]));
  speckle(facade,13000,["#ffffff15","#77796a10","#9b998914","#ffffff22"]);
  // Hairline seams and weathering.
  for(let y=12;y<240;y+=14)line(111,y,339,y+9,"#9e9d8c12",.6);
  line(115,0,103,259,"#b1b3a5",1);
  line(332,0,341,258,"#ffffff",2);
  poly([[106,3],[339,17],[341,24],[105,11]],"#c0c4b9");
  line(108,4,338,18,"#fdfcf3",3);
  poly([[105,110],[341,120],[342,128],[105,119]],"#b4b8ac");
  poly([[105,108],[340,117],[342,122],[104,114]],"#f9f6e9");
  poly([[102,217],[343,223],[345,230],[102,225]],"#a6aaa0");
  line(103,217,341,223,"#fcf8e9",3);
  // Windows with inset plaster reveals and reflective glass.
  function windowFront(x,y,w,h) {
    poly([[x-5,y-4],[x+w+5,y-2],[x+w+5,y+h+5],[x-5,y+h+4]],"#faf7ea");
    rect(x-2,y-1,w+4,h+3,"#89928b");
    rect(x,y,w,h,grad(x,y,x+w,y+h,[[0,"#263d40"],[.5,"#5b716e"],[1,"#243c39"]]));
    rect(x+3,y+2,w/2-5,h-4,grad(x,y,x+w,y+h,[[0,"#96aaa7"],[.55,"#3b5756"],[1,"#253d3b"]]));
    poly([[x+4,y+5],[x+w*.43,y+5],[x+w*.43,y+h-5],[x+8,y+h-5]],"#c9cdc040");
    poly([[x+w*.63,y+3],[x+w-4,y+3],[x+w-4,y+h-3],[x+w*.79,y+h-3]],"#aab4a24a");
    rect(x+w/2-1,y,2,h,"#d2d6c8");
    rect(x,y+h*.5,w,2,"#bdc5b9");
    line(x+1,y,x+1,y+h,"#e6e4d5",2);
    rect(x-5,y+h+2,w+10,4,"#f6f1df");
    line(x-5,y+h+6,x+w+6,y+h+6,"#a4a99b",1);
  }
  windowFront(148,32,44,65);
  windowFront(256,37,43,65);
  function flowers(x,y,w){
    rect(x,y,w,8,"#534b36");rect(x+2,y+6,w-4,3,"#6f7160");
    for(let i=0;i<55;i++){let xx=range(x-4,x+w+4),yy=range(y-11,y+4);ellipse(xx,yy,range(1,3.5),range(1,2.5),["#425d32","#354c2c","#647440"][i%3]);}
    for(let i=0;i<35;i++){let xx=range(x-3,x+w+3),yy=range(y-12,y);ellipse(xx,yy,range(.9,2.4),range(.9,2),["#b11b24","#d72a2d","#8d1721","#e64a39"][i%4]);}
    line(x-3,y+5,x+w+3,y+5,"#252d27",1.2);
  }
  flowers(143,94,54);flowers(251,100,54);
  line(154,99,137,126,"#74766c",1.2);
  poly([[149,105],[142,110],[136,121],[143,117]],"#294b80");
  poly([[152,106],[149,114],[143,124],[143,117],[146,109]],"#f5f2df");
  poly([[152,106],[158,110],[153,119],[143,124],[149,114]],"#ca3737");
  // Raised red name lettering.
  c.save();c.translate(119,142);c.rotate(.035);
  text("LE CONSULAT",1,1,23,"#824138","Arial","bold");
  text("LE CONSULAT",0,-1,23,"#b52824","Arial","bold");
  c.restore();
  windowFront(144,160,47,54); windowFront(257,165,45,53);
  function smallAwning(x,y,w){
    poly([[x+4,y],[x+w-5,y+1],[x+w+3,y+13],[x-4,y+12]],grad(x,y,x,y+14,[[0,"#922c27"],[.4,"#d24132"],[1,"#a62322"]]),"#81332c",.5);
    poly([[x-4,y+12],[x+w+3,y+13],[x+w+2,y+19],[x-4,y+17]],"#a92224");
    line(x-3,y+12,x+w+3,y+13,"#e66145",.8);
  }
  smallAwning(141,157,54);smallAwning(253,162,53);
  rect(210,172,26,27,"#b5312e");rect(213,175,20,21,"#f3ebd7");
  text("C",217,190,17,"#ae302c","Georgia","bold");text("PARIS",215,195,4,"#a3342c","Arial");
  // Side-wall windows and hardware.
  for(let y of [66,157]){
    poly([[355,y],[378,y+10],[379,y+61],[357,y+55]],"#e5e2d3");
    poly([[358,y+3],[375,y+11],[376,y+56],[359,y+51]],"#465d59");
    line(367,y+7,369,y+53,"#acb7aa",1.5);
    line(358,y+27,376,y+34,"#acb7aa",1.3);
    poly([[352,y+58],[381,y+65],[381,y+69],[352,y+62]],"#c0c4b4");
  }
  line(389,44,401,288,"#777f73",3);
  line(390,45,403,287,"#b9c0ad",1);
  // Ground floor, deep interior and red woodwork.
  poly([[104,251],[343,256],[348,347],[100,366]],"#631f1c");
  poly([[344,254],[400,271],[410,335],[347,348]],"#4c5144");
  for(let x=111;x<335;x+=45){
    poly([[x,268],[x+35,269],[x+35,345],[x,349]],grad(x,270,x+35,340,[[0,"#172e2c"],[.6,"#354d43"],[1,"#142b26"]]));
    line(x+35,269,x+35,346,"#bb3c2e",3);
    rect(x+3,280,28,1,"#b9b596");
    for(let k=0;k<5;k++)rect(x+range(4,28),range(289,327),range(1,3),range(3,10),"#bba17655");
  }
  line(105,352,347,333,"#a93528",6);
  text("LE CONSULAT",151,278,13,"#d9ba73","Georgia");
  rect(209,292,26,35,"#c5bb9c");rect(212,295,20,29,"#333c32");
  for(let j=0;j<7;j++)line(215,299+j*3,229,299+j*3,"#b8b198",.6);
  // Broad retractable striped canopy, with strong perspective.
  const backL=[109,229],backR=[342,236],frontL=[74,287],frontR=[363,296];
  poly([[109,229],[342,236],[363,296],[74,287]],"#4c6e5b");
  const stripeColors=["#236455","#bb3430"];
  for(let i=0;i<12;i++){
    let a=i/12,b=(i+1)/12;
    let p=[[109+233*a,229+7*a],[109+233*b,229+7*b],[74+289*b,287+9*b],[74+289*a,287+9*a]];
    poly(p,stripeColors[i%2]);
    line(p[0][0],p[0][1],p[3][0],p[3][1],"#ead9a72c",.8);
  }
  poly([[109,229],[342,236],[363,296],[74,287]],grad(0,230,0,296,[[0,"#0d251832"],[.6,"#ffffff04"],[1,"#091b2435"]]));
  poly([[74,287],[363,296],[362,311],[74,302]],"#265d4e");
  for(let i=0;i<12;i++)poly([[74+i*289/12,287+i*.75],[74+(i+1)*289/12,287+(i+1)*.75],[74+(i+1)*289/12,302+(i+1)*.75],[74+i*289/12,302+i*.75]],i%2?"#a7302a":"#245c4c");
  line(74,287,363,296,"#e3b890",1);
  c.save();c.translate(84,299);c.rotate(.031);
  text("RESTAURANT",0,0,10,"#f2dfb0","Georgia");
  text("LE CONSULAT",140,0,12,"#f7e7bd","Georgia","bold");
  c.restore();
  line(82,303,80,369,"#414c3e",2);
  line(354,310,358,365,"#4a4e3f",2);
  // Street and irregular cobblestones.
  poly([[0,364],[75,339],[100,354],[345,338],[415,323],[512,338],[512,512],[0,512]],grad(0,330,0,512,[[0,"#a4a293"],[.45,"#aead9f"],[1,"#c0bbaa"]]));
  const street=[[0,382],[102,370],[240,378],[364,356],[512,354],[512,512],[0,512]];
  c.save();c.beginPath();street.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();
  let y=355,row=0;
  while(y<520){
    let h=4+(y-350)*.067, w=9+(y-350)*.12;
    for(let x=-35+(row%2)*w*.5;x<530;x+=w+1.7){
      let xx=x+range(-1,1), yy=y+range(-1,1), shade=Math.floor(range(137,187));
      poly([[xx+2,yy],[xx+w-2,yy-.5],[xx+w,yy+h-2],[xx+1,yy+h]],`rgb(${shade+9},${shade+7},${shade-3})`,"#77796c",.5);
      line(xx+3,yy+1,xx+w-3,yy+.5,"#e5ddc060",.7);
      if(rnd()<.4)line(xx+3,yy+h-2,xx+w-2,yy+h-2,"#767b6b66",.6);
    }
    y+=h+1.7;row++;
  }
  c.restore();
  // Pale sidewalk and curving stone curb.
  poly([[0,354],[75,339],[99,348],[340,333],[413,320],[455,343],[387,365],[302,386],[177,395],[65,389],[0,399]],"#aaa99a");
  c.beginPath();c.moveTo(0,400);c.bezierCurveTo(139,374,195,420,382,368);c.bezierCurveTo(429,355,468,343,512,348);
  c.strokeStyle="#d0cbbc";c.lineWidth=7;c.stroke();c.strokeStyle="#797d70";c.lineWidth=1;c.stroke();
  speckle([[0,353],[400,329],[463,345],[300,387],[0,396]],3000,["#f4e9d01a","#454b3b15"]);
  // Parasols on the right.
  line(426,300,427,371,"#c5b494",2);
  poly([[378,307],[390,291],[420,273],[431,273],[468,291],[488,310]],"#b32d29");
  poly([[378,307],[421,277],[409,307]],"#d34435");
  poly([[409,307],[425,274],[447,308]],"#bd2e29");
  poly([[447,308],[425,274],[488,310]],"#932925");
  poly([[378,307],[488,310],[486,317],[379,314]],"#982823");
  line(425,274,425,269,"#6f6250",1.5);
  ellipse(425,270,2,2,"#8e2e25");
  // Distant pedestrians.
  function person(x,y,s,shirt,pants,pose=0,skin="#c18d6a"){
    c.save();c.translate(x,y);c.scale(s,s);
    ellipse(0,1,8,2,"#3e473733");
    line(-2,-20,-3,0,pants,4);line(3,-20,6,0,pants,4);
    line(-4,0,-7,1,"#353c34",3);line(6,0,9,1,"#353c34",3);
    poly([[-6,-44],[5,-44],[8,-24],[4,-18],[-6,-20],[-8,-30]],shirt);
    line(-6,-40,-10,-27,shirt,5);line(-10,-27,-8,-20,skin,3);
    line(5,-40,10,-30,shirt,5);line(10,-30,pose?17:-1,pose?-28:-23,skin,3);
    rect(-2,-49,5,6,skin);ellipse(0,-54,5.7,7.3,skin);
    poly([[-6,-54],[-5,-60],[0,-63],[5,-59],[5,-54],[2,-57],[-4,-57]],"#4d4133");
    c.restore();
  }
  person(477,345,.62,"#dfd7bd","#494f4b");
  person(498,349,.67,"#71959a","#4b5147");
  person(459,339,.48,"#f4e4cd","#52564c");
  person(41,360,.74,"#c2c7b5","#4c5350");
  person(26,366,.82,"#3f5a63","#a7a28f");
  person(59,354,.65,"#ba7362","#424b48");
  // Bistro furniture.
  function chair(x,y,s=1,angle=0){
    c.save();c.translate(x,y);c.scale(s,s);c.rotate(angle);
    line(-8,-14,-10,7,"#5a4d35",1.8);line(8,-14,10,7,"#5a4d35",1.8);
    line(-7,-4,7,6,"#756449",1);line(7,-4,-7,6,"#756449",1);
    c.beginPath();c.moveTo(-8,-7);c.lineTo(-9,-26);c.quadraticCurveTo(0,-35,9,-26);c.lineTo(8,-7);
    c.strokeStyle="#bf9c64";c.lineWidth=3;c.stroke();
    poly([[-7,-25],[7,-25],[6,-13],[-6,-13]],"#a18d62");
    for(let i=-6;i<7;i+=3){line(i,-25,i+1,-13,"#ded0a0",.8);line(-7,-24+(i+6),7,-24+(i+6),"#514f39",.65);}
    ellipse(0,-7,9,3,"#bda475");line(-7,-8,7,-8,"#e2cea1",1);
    c.restore();
  }
  function seated(x,y,s,shirt,hair,dir=1){
    c.save();c.translate(x,y);c.scale(s,s);
    line(-3,-9,7,-1,"#43483f",5);line(7,-1,10,12,"#42483e",4);
    line(10,12,15,12,"#2d352e",3);
    poly([[-8,-31],[4,-34],[9,-26],[7,-10],[-5,-7],[-9,-15]],shirt);
    line(3,-28,11*dir,-18,shirt,5);line(11*dir,-18,19*dir,-20,"#c39778",3);
    rect(-3,-38,5,6,"#ba8969");ellipse(0,-43,6.2,7.8,"#cda17e");
    poly([[-6,-42],[-7,-48],[-3,-52],[4,-51],[7,-47],[5,-42],[2,-47],[-4,-46]],hair);
    c.restore();
  }
  function table(x,y,s=1){
    line(x,y,x,y+25*s,"#444c40",2*s);
    line(x,y+23*s,x-12*s,y+28*s,"#3d4337",1.6*s);
    line(x,y+23*s,x+12*s,y+27*s,"#3d4337",1.6*s);
    ellipse(x,y,19*s,5*s,"#645d4b");ellipse(x,y-1.5*s,19*s,4.2*s,"#d3ccb1");
    ellipse(x-7*s,y-2*s,5*s,1.7*s,"#f2e8cc");
    rect(x+6*s,y-9*s,3*s,7*s,"#c2c5ab");
    rect(x+6.5*s,y-7*s,2*s,4*s,"#bd8f4c");
    line(x+8*s,y-9*s,x+9*s,y-11*s,"#e5e2c5",.7);
    ellipse(x+1*s,y-4*s,3*s,1.4*s,"#f1e8d1");
    rect(x-1*s,y-7*s,4*s,3*s,"#e2dcc2");
  }
  // Many small, overlapping social groups beneath the awning.
  chair(111,353,.72);seated(110,342,.72,"#c4d2ce","#7b6d52");
  chair(147,352,.72);seated(147,342,.72,"#496a7a","#4f4031",-1);
  table(128,340,.78);
  chair(180,355,.76);seated(179,344,.78,"#e0d4bc","#96866b");
  chair(215,354,.74);seated(213,344,.74,"#9a3b33","#3d332a",-1);
  table(197,343,.81);
  chair(251,354,.72);seated(249,342,.74,"#a5aba0","#675448");
  chair(285,352,.74);seated(284,340,.75,"#d7d0bc","#504234",-1);
  table(267,341,.79);
  chair(317,354,.74);seated(315,343,.79,"#435c60","#afa28a");
  table(337,345,.8);
  chair(357,358,.8);seated(355,347,.81,"#c48c78","#4b3a2a",-1);
  chair(396,357,.74);seated(396,344,.77,"#e8dfca","#9c8b6a");
  chair(450,357,.78);seated(450,344,.8,"#3d5864","#594333",-1);
  table(425,345,.88);
  // Prominent foreground diners and empty wicker chairs.
  chair(104,381,.97,-.08);
  seated(105,368,.99,"#d7d5bd","#635247");
  chair(159,378,.95,.1);
  seated(158,366,.95,"#354e5d","#b49b72",-1);
  table(132,364,1.02);
  chair(202,384,.94,-.1);seated(203,371,.96,"#bcb9aa","#736251");
  chair(250,380,.92,.1);seated(249,366,.99,"#5e6e70","#493a2d",-1);
  table(226,365,1.03);
  chair(286,377,.94,-.14);chair(326,370,.85,.15);
  table(307,358,.88);
  chair(377,380,.98,-.15);seated(376,366,.99,"#e3d9c6","#9b8b6e");
  chair(429,373,.95,.16);seated(428,360,.99,"#666d80","#514333",-1);
  table(404,359,1.03);
  // A waiter and passing tourists lend scale.
  person(82,378,.94,"#eee9d9","#343c36",1);
  line(90,351,104,351,"#c9c8b0",1.5);
  person(463,385,1.08,"#c4c5b6","#646858",0,"#bc8a69");
  poly([[454,342],[463,347],[466,362],[458,363]],"#594e3c");
  line(455,339,465,351,"#554b39",1.5);
  person(487,382,1.02,"#716e79","#343e3d",1,"#d2a184");
  // Restaurant pavement menus.
  poly([[348,337],[364,335],[369,369],[352,373]],"#544936");
  poly([[350,340],[361,338],[365,365],[354,368]],"#243d34");
  for(let j=0;j<6;j++)line(353,344+j*3,362,342+j*3,"#d6d3ad",.65);
  line(349,337,345,371,"#6f5f42",1.5);
  // Bollards, sunlit tops and long soft street shadows.
  function bollard(x,y,s){
    poly([[x-4*s,y],[x+7*s,y],[x+40*s,y+13*s],[x+21*s,y+15*s]],"#5e665a26");
    poly([[x-6*s,y],[x-5*s,y-25*s],[x-3*s,y-29*s],[x+4*s,y-29*s],[x+6*s,y-25*s],[x+7*s,y]],grad(x-6*s,0,x+7*s,0,[[0,"#b8b5a0"],[.35,"#e5deca"],[1,"#989e8e"]]));
    ellipse(x+.4*s,y-27*s,5*s,2.8*s,"#e9e2cd");
    ellipse(x+.5*s,y,6.8*s,2.6*s,"#9c9e8c");
    line(x-3*s,y-23*s,x-3*s,y-3*s,"#f2e6cb88",.8);
  }
  bollard(34,437,1.2);bollard(147,449,1.25);bollard(284,434,1.13);bollard(395,408,.99);bollard(487,387,.8);
  // Subtle street imperfections.
  for(let i=0;i<130;i++){
    let x=range(0,512),y=range(396,512);
    ellipse(x,y,range(.2,1.5),range(.2,.6),rnd()<.5?"#efdfbb55":"#4f594b44");
  }
  // Lens-like tonal falloff and fine photographic grain.
  let vignette=c.createRadialGradient(243,220,120,256,256,365);
  vignette.addColorStop(0,"#fff5d500");vignette.addColorStop(.65,"#5c553a00");vignette.addColorStop(1,"#2c3a3727");
  rect(0,0,512,512,vignette);
  c.setTransform(1,0,0,1,0,0);
  const im=c.getImageData(0,0,1024,1024), d=im.data;
  for(let i=0;i<d.length;i+=4){
    let n=(rnd()-.5)*7;
    d[i]=Math.max(0,Math.min(255,d[i]+n+1));
    d[i+1]=Math.max(0,Math.min(255,d[i+1]+n));
    d[i+2]=Math.max(0,Math.min(255,d[i+2]+n-1));
  }
  c.putImageData(im,0,0);
}