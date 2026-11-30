async function render(stage) {
  const NS = "http://www.w3.org/2000/svg";
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#eee9d8";
  let s = [];
  const ink = "#302e28", paper = "#f0ecdf";
  const add = x => s.push(x);
  const path = (d, fill = "none", w = .7, extra = "") =>
    add(`<path d="${d}" fill="${fill}" stroke="${ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`);
  const line = (a, b, w = .6, extra = "") => path(`M${a}L${b}`, "none", w, extra);
  const poly = (p, fill = paper, w = .8, extra = "") =>
    path("M" + p.map(a => a.join(",")).join("L") + "Z", fill, w, extra);
  const text = (x,y,t,size=7,extra="") =>
    add(`<text x="${x}" y="${y}" fill="${ink}" font-family="Arial,Helvetica,sans-serif" font-size="${size}" ${extra}>${t}</text>`);
  const P = ([x,y,z]) => [181 + .83*x + .75*y, 266 + .30*x - .37*y - .89*z];
  const L = (a,b,w=.6,extra="") => line(P(a),P(b),w,extra);
  const face = (a,fill=paper,w=.8) => poly(a.map(P),fill,w);
  const ring = (c,u,v,r,fill="none",w=.6) => {
    let pts=[];
    for(let i=0;i<48;i++){
      let t=i*Math.PI/24;
      pts.push(P(c.map((q,k)=>q+r*(u[k]*Math.cos(t)+v[k]*Math.sin(t)))));
    }
    poly(pts,fill,w);
  };
  const dot3 = (c,r=1.3) => ring(c,[1,0,0],[0,1,0],r,ink,.3);
  const box = (x0,x1,y0,y1,z0,z1) => {
    face([[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],"#d6d2c5");
    face([[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],"#c9c6ba");
    face([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],paper);
  };
  const bolt = (c,u=[1,0,0],v=[0,1,0],r=2) => {
    let a=[];
    for(let i=0;i<6;i++)a.push(P(c.map((q,k)=>q+r*(u[k]*Math.cos(i*Math.PI/3)+v[k]*Math.sin(i*Math.PI/3)))));
    poly(a,"#e5e1d4",.55);
    ring(c,u,v,r*.36,"none",.35);
  };
  const cylinder = (c,axis,u,v,r,len,fill=paper) => {
    const c2=c.map((q,k)=>q+axis[k]*len);
    let a=[];
    for(let i=0;i<48;i++){let t=i*Math.PI/24;a.push(P(c.map((q,k)=>q+r*(u[k]*Math.cos(t)+v[k]*Math.sin(t)))));}
    let b=[];
    for(let i=0;i<48;i++){let t=i*Math.PI/24;b.push(P(c2.map((q,k)=>q+r*(u[k]*Math.cos(t)+v[k]*Math.sin(t)))));}
    const all=a.concat(b);
    let hull=all.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
    const cross=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
    let lower=[],upper=[];
    for(const p of hull){while(lower.length>1&&cross(lower.at(-2),lower.at(-1),p)<=0)lower.pop();lower.push(p);}
    for(const p of hull.slice().reverse()){while(upper.length>1&&cross(upper.at(-2),upper.at(-1),p)<=0)upper.pop();upper.push(p);}
    poly(lower.slice(0,-1).concat(upper.slice(0,-1)),fill,.75);
    ring(c2,u,v,r,paper,.7);
    return c2;
  };
  add(`<defs>
    <pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse">
      <path d="M12 0H0V12" fill="none" stroke="#7f938a" stroke-opacity=".19" stroke-width=".35"/>
    </pattern>
    <pattern id="hatch" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
      <path d="M0 0V3" stroke="#4d4b42" stroke-width=".45"/>
    </pattern>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".83" numOctaves="3" seed="49"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".075"/></feComponentTransfer></filter>
    <radialGradient id="age"><stop offset=".6" stop-color="#fff9e7" stop-opacity="0"/><stop offset="1" stop-color="#a78d51" stop-opacity=".16"/></radialGradient>
  </defs>`);
  add(`<rect width="512" height="512" fill="${paper}"/><rect width="512" height="512" fill="url(#grid)"/><rect width="512" height="512" fill="url(#age)"/>`);
  add(`<rect x="15" y="15" width="482" height="482" fill="none" stroke="#6e6958" stroke-width=".6"/>
  <rect x="18" y="18" width="476" height="476" fill="none" stroke="#a19a83" stroke-width=".3"/>`);
  text(26,32,"SERVICE DEPARTMENT  /  PASSENGER CAR ENGINES",6.1,'letter-spacing="1.2"');
  text(486,32,"SECTION 8 • PLATE 01",6.1,'text-anchor="end"');
  text(26,53,"Ford Flathead V8 - 1949 Model - Assembly Guide",14.1,'font-weight="800" textLength="460" lengthAdjust="spacingAndGlyphs"');
  line([26,62],[486,62],1.5);
  line([26,65],[486,65],.4);
  text(26,78,"239 CU. IN.  •  90° V-TYPE  •  EXPLODED ASSEMBLY",7,'font-weight="bold" letter-spacing=".7"');
  text(486,78,"NOT TO SCALE",6,'text-anchor="end"');
  
  // Faint assembly centerlines behind the separate parts.
  for(const y of [-34,34]) for(const x of [-62,62])
    L([x,y,-79],[x,y,136],.45,'stroke-dasharray="4 3" opacity=".55"');
  L([-101,0,22],[145,0,22],.45,'stroke-dasharray="5 2 1 2" opacity=".6"');
  
  // Sump, dropped below the rotating assembly.
  face([[-86,-36,-82],[85,-36,-82],[85,36,-82],[-86,36,-82]],paper);
  face([[-86,-36,-82],[85,-36,-82],[72,-27,-102],[-66,-27,-102]],"#d7d3c6");
  face([[85,-36,-82],[85,36,-82],[72,24,-102],[72,-27,-102]],"#c5c2b5");
  face([[-78,-28,-83],[77,-28,-83],[77,28,-83],[-78,28,-83]],"#8e8d82");
  face([[-72,-23,-87],[70,-23,-87],[70,23,-87],[-72,23,-87]],"#dbd8ca");
  for(let x=-76;x<85;x+=20) for(let y of [-32,32]) dot3([x,y,-81],1.2);
  for(let x=-60;x<70;x+=12)L([x,-34,-85],[x+4,-28,-100],.4);
  bolt([62,-28,-98],[1,0,0],[0,0,1],3);
  L([-69,-36,-84],[75,-36,-84],.5);
  
  // Crankshaft, webs, main bearings and offset crank pins.
  cylinder([-87,0,-48],[1,0,0],[0,1,0],[0,0,1],5.5,183,"#b4b2a7");
  for(let i=0;i<5;i++){
    const x=-72+i*35;
    cylinder([x,0,-48],[1,0,0],[0,1,0],[0,0,1],9,10,"#c1bfb3");
    ring([x+10,0,-48],[0,1,0],[0,0,1],6,"none",.4);
  }
  for(let i=0;i<4;i++){
    let x=-56+i*35, off=i%2?12:-12;
    for(let d of [-8,8]){
      face([[x+d,-8,-53],[x+d,off-8,-35],[x+d,off+8,-34],[x+d,9,-51],[x+d,7,-62]],"#ccc9bd");
      face([[x+d,-8,-53],[x+d+4,-8,-53],[x+d+4,off-8,-35],[x+d,off-8,-35]],"#8f8e83");
    }
    cylinder([x-8,off,-38],[1,0,0],[0,1,0],[0,0,1],5.2,20,"#b4b2a7");
    for(let j=0;j<3;j++)L([x-7+j*2,off-4,-39],[x-7+j*2,off-4,-34],.35);
  }
  cylinder([98,0,-48],[1,0,0],[0,1,0],[0,0,1],14,5,"#c6c3b6");
  ring([103,0,-48],[0,1,0],[0,0,1],10,"none",.5);
  for(let i=0;i<6;i++){let t=i*Math.PI/3;ring([103,9*Math.cos(t),-48+9*Math.sin(t)],[0,1,0],[0,0,1],1.2,ink,.3);}
  
  // Cast-iron block and the deep crankcase.
  box(-86,86,-40,40,-12,25);
  face([[-86,-40,25],[86,-40,25],[86,-49,56],[-86,-49,56]],"#d0cdc0");
  face([[86,-40,-12],[86,40,-12],[86,49,56],[86,15,35],[86,-15,35],[86,-49,56]],"#cbc8bb");
  for(let x=-80;x<82;x+=5)L([x,-40,-10],[x,-40,21],.32);
  for(let x=-65;x<80;x+=35){
    face([[x-9,-40,0],[x+9,-40,0],[x+11,-42,18],[x-10,-42,18]],"#e4e0d3",.5);
    ring([x,-42,10],[1,0,0],[0,0,1],5.8,"#a4a296",.55);
    ring([x,-42,10],[1,0,0],[0,0,1],4.4,paper,.4);
  }
  for(let x=-78;x<=80;x+=21)bolt([x,-41,-8],[1,0,0],[0,0,1],1.8);
  L([-86,-40,-13],[86,-40,-13],1.1);
  
  // The open valley and two machined cylinder decks.
  face([[-86,-15,35],[86,-15,35],[86,15,35],[-86,15,35]],"#88897e");
  for(let x=-70;x<80;x+=18) {
    L([x,-12,36],[x,12,36],.5);
    ring([x,0,36],[1,0,0],[0,1,0],3.2,"#d8d5c8",.5);
  }
  for(const sign of [1,-1]){
    const u=[1,0,0], v=[0,.84,-sign*.54];
    const deckZ=y=>35+(Math.abs(y)-15)*.64;
    face([[-86,sign*15,35],[86,sign*15,35],[86,sign*49,57],[-86,sign*49,57]],"#e7e3d6");
    for(let x=-64;x<=65;x+=43){
      const c=[x,sign*33,46.5];
      ring(c,u,v,14,"#77796f",.8);
      ring(c,u,v,12.1,"#b5b4a8",.4);
      // Visible bore wall, shaded with closely spaced engraved strokes.
      for(let j=0;j<12;j++){
        let t=Math.PI+j*Math.PI/12;
        const q=c.map((a,k)=>a+11.5*(u[k]*Math.cos(t)+v[k]*Math.sin(t)));
        L(q,[q[0],q[1],q[2]-5],.3);
      }
      ring([x+15.5,sign*20,38.5],u,v,4.3,"#aaa99c",.55);
      ring([x+15.5,sign*20,38.5],u,v,2.7,paper,.4);
    }
    for(let x=-79;x<86;x+=21){
      for(let y of [18,46])ring([x,sign*y,deckZ(y)],u,v,1.4,ink,.35);
    }
  }
  
  // Timing cover at the front, with gears and flange hardware.
  face([[88,-32,-7],[88,32,-7],[88,35,23],[88,21,38],[88,-20,38],[88,-35,22]],"#dedacd");
  ring([89,0,15],[0,1,0],[0,0,1],17,"#b2b1a4",.7);
  ring([90,0,15],[0,1,0],[0,0,1],13,paper,.6);
  for(let i=0;i<28;i++){
    let t=i*Math.PI/14;
    L([90,14*Math.cos(t),15+14*Math.sin(t)],[90,17*Math.cos(t),15+17*Math.sin(t)],.55);
  }
  ring([90,0,15],[0,1,0],[0,0,1],5,"#a8a699",.6);
  for(let t of [.3,1.1,2,3,4,5])bolt([90,28*Math.cos(t),14+24*Math.sin(t)],[0,1,0],[0,0,1],2.2);
  cylinder([91,0,-4],[1,0,0],[0,1,0],[0,0,1],5,16,"#aaa89b");
  cylinder([110,0,-4],[1,0,0],[0,1,0],[0,0,1],22,4,"#b7b4a8");
  cylinder([117,0,-4],[1,0,0],[0,1,0],[0,0,1],22,3,"#ddd9cc");
  ring([120,0,-4],[0,1,0],[0,0,1],17,"none",.7);
  ring([120,0,-4],[0,1,0],[0,0,1],6,"#99988d",.6);
  bolt([121,0,-4],[0,1,0],[0,0,1],3.5);
  
  // Eight pistons and connecting rods, suspended above the bores.
  for(const sign of [1,-1]){
    for(let x of [-64,-21,22,65]){
      let c=[x,sign*51,87], ax=[0,sign*.54,.84],u=[1,0,0],v=[0,.84,-sign*.54];
      const bottom=[x,sign*40,61], top=[x,sign*49,80];
      face([[x-2.2,bottom[1],bottom[2]],[x+2.2,bottom[1],bottom[2]],[x+3.2,top[1],top[2]],[x-3.2,top[1],top[2]]],"#bbb9ad",.65);
      L([x,sign*41,63],[x,sign*48,78],.5);
      ring(bottom,[1,0,0],[0,0,1],4.8,paper,.6);
      ring(bottom,[1,0,0],[0,0,1],2.6,"none",.5);
      cylinder(c.map((q,k)=>q-ax[k]*12),ax,u,v,10.8,14,"#ddd9cc");
      for(let h of [-1,-3,-5])ring(c.map((q,k)=>q+ax[k]*h),u,v,10.9,"none",.6);
      ring(c.map((q,k)=>q+ax[k]*2),u,v,8.9,"none",.35);
      for(let j=-6;j<=6;j+=2)L([x+j,sign*43,77],[x+j,sign*45,81],.3);
    }
  }
  
  // Exploded head gaskets: thin perforated outlines.
  for(const sign of [1,-1]){
    const u=[1,0,0],v=[0,.84,-sign*.54];
    let corners=[[-85,sign*58,108],[85,sign*58,108],[85,sign*86,126],[-85,sign*86,126]];
    face(corners,"#e7e2d4",.55);
    for(let x of [-64,-21,22,65])ring([x,sign*72,117],u,v,13,paper,.5);
    for(let x=-78;x<84;x+=21)for(let y of [60,84])ring([x,sign*y,108+(y-58)*.64],u,v,1.1,ink,.3);
  }
  
  // Finned, cast cylinder heads, with water outlets and 24 head fasteners.
  for(const sign of [1,-1]){
    const u=[1,0,0],v=[0,.84,-sign*.54];
    const yy=sign*74, zz=139;
    const C=(x,t,h=0)=>[x,yy+t*.84,zz-t*sign*.54+h];
    face([C(-88,-20,-7),C(88,-20,-7),C(88,-20),C(-88,-20)],"#aaa89b");
    face([C(88,-20,-7),C(88,20,-7),C(88,20),C(88,-20)],"#bfbbae");
    face([C(-88,-20),C(88,-20),C(88,20),C(-88,20)],"#e5e1d4");
    for(let t=-15;t<=15;t+=5){
      L(C(-81,t,.3),C(81,t,.3),.6);
      L(C(-81,t+1,.3),C(81,t+1,.3),.27);
    }
    for(let x=-76;x<85;x+=22) for(let t of [-16,0,16]) bolt(C(x,t,1),u,v,2.2);
    for(let x of [-64,-21,22,65]){
      let c=C(x,7,2);
      ring(c,u,v,4.1,paper,.6);
      cylinder(c,[0,0,1],[1,0,0],[0,1,0],2.2,6,"#d9d5c8");
      for(let h=2;h<6;h++)ring([c[0],c[1],c[2]+h],[1,0,0],[0,1,0],2.3,"none",.35);
      L([c[0],c[1],c[2]+6],[c[0]+1,c[1],c[2]+9],.8);
    }
    let outlet=C(13,-8,2);
    cylinder(outlet,[0,0,1],[1,0,0],[0,1,0],6,10,"#c9c5b8");
    ring([outlet[0],outlet[1],outlet[2]+10],[1,0,0],[0,1,0],4,ink,.5);
  }

  // Intake manifold, carburetor and small vertical mounting studs.
  box(-72,73,-13,13,139,145);
  for(let x of [-53,-18,18,53]){
    face([[x-8,-13,145],[x+8,-13,145],[x+8,-21,153],[x-8,-21,153]],"#c2beb0",.6);
    ring([x,-21,153],[1,0,0],[0,0,1],4.7,"#77786e",.5);
    bolt([x,10,146],[1,0,0],[0,1,0],1.8);
  }
  box(-17,17,-11,11,145,155);
  cylinder([-7,0,155],[0,0,1],[1,0,0],[0,1,0],6,17,"#b5b2a5");
  cylinder([7,0,155],[0,0,1],[1,0,0],[0,1,0],6,17,"#cbc7b9");
  box(-18,18,-12,12,171,175);
  for(let x of [-7,7])ring([x,0,175],[1,0,0],[0,1,0],5,"#676b61",.6);
  L([-20,-8,155],[-27,-8,170],.9);
  L([-27,-8,170],[17,-8,170],.6);
  for(let x of [-62,62])L([x,0,147],[x,0,156],1);
  
  // Numbered leaders, kept separate from the component-list type.
  function callout(n, anchor, elbow, end) {
    const a=P(anchor);
    path(`M${a}L${elbow}L${end}`,"none",.55);
    add(`<circle cx="${a[0]}" cy="${a[1]}" r="1.25" fill="${ink}"/>`);
    add(`<circle cx="${end[0]}" cy="${end[1]}" r="6.3" fill="${paper}" stroke="${ink}" stroke-width=".65"/>`);
    text(end[0],end[1]+2.4,n,6.8,'text-anchor="middle" font-weight="bold"');
  }
  callout(1,[-50,-78,142],[64,143],[38,143]);
  callout(2,[-64,-51,90],[66,204],[38,204]);
  callout(3,[-30,0,-48],[102,325],[39,325]);
  callout(4,[-57,-40,12],[62,270],[38,270]);
  callout(5,[-48,0,147],[116,104],[95,104]);
  callout(6,[8,0,172],[219,95],[242,95]);
  callout(7,[-55,-71,117],[54,174],[38,174]);
  callout(8,[18,-32,-94],[240,379],[264,379]);
  callout(9,[89,26,22],[329,251],[348,251]);
  callout(10,[120,0,-4],[325,300],[348,300]);
  callout(11,[65,51,82],[322,195],[348,195]);
  callout(12,[25,74,144],[327,116],[348,116]);
  
  // Right-hand key.
  add(`<rect x="366" y="130" width="119" height="216" fill="${paper}" fill-opacity=".94" stroke="${ink}" stroke-width=".8"/>
  <rect x="366" y="130" width="119" height="24" fill="#d9d4c5" stroke="${ink}" stroke-width=".65"/>`);
  text(425.5,145.5,"Component List",10.4,'font-weight="bold" text-anchor="middle"');
  const names=["Cylinder Head","Piston Assembly","Crankshaft","Cylinder Block","Intake Manifold","Carburetor","Head Gasket","Oil Pan","Timing Cover","Crankshaft Pulley","Connecting Rod","Spark Plug"];
  names.forEach((n,i)=>{
    const y=168+i*14.6;
    text(373,y,`${i+1}.`,7.5,'font-weight="bold"');
    text(389,y,n,7.5);
    if(i<11)line([372,y+5],[479,y+5],.25,'opacity=".35"');
  });
  text(371,362,"ASSEMBLY NOTE",6.3,'font-weight="bold" letter-spacing=".7"');
  text(371,373,"Lubricate all bearings",6.4);
  text(371,382,"before installation.",6.4);
  text(371,393,"Tighten in sequence.",6.4);
  
  text(28,391,"FIG. 8–1",6.2,'font-weight="bold"');
  text(68,391,"ENGINE ASSEMBLY — PARTS SHOWN IN INSTALLATION ORDER",5.8,'letter-spacing=".3"');
  // Torque specification table.
  add(`<rect x="27" y="404" width="319" height="66" fill="${paper}" stroke="${ink}" stroke-width=".8"/>
  <rect x="27" y="404" width="319" height="17" fill="#d9d4c5" stroke="${ink}" stroke-width=".6"/>`);
  text(37,416,"TORQUE SPECIFICATIONS",8.3,'font-weight="bold" letter-spacing="1"');
  line([218,421],[218,470],.6);
  for(let y of [434,446,458])line([27,y],[346,y],.4);
  text(37,430,"PART",6.5,'font-weight="bold" letter-spacing=".6"');
  text(230,430,"TORQUE (FT-LBS)",6.5,'font-weight="bold" letter-spacing=".4"');
  [["Head Bolts","65-70 ft-lbs"],["Main Bearing Caps","80-90 ft-lbs"],["Connecting Rod Bolts","45-50 ft-lbs"]].forEach((row,i)=>{
    text(37,443+i*12,row[0],7.1);
    text(230,443+i*12,row[1],7.1);
  });
  text(366,423,"IMPORTANT",7,'font-weight="bold"');
  text(366,435,"Use a calibrated",6.4);
  text(366,445,"torque wrench.",6.4);
  text(366,459,"Recheck head bolts",6.4);
  text(366,469,"after warm-up.",6.4);
  line([27,479],[485,479],.6);
  text(27,489,"PRINTED IN U.S.A.",5.1,'letter-spacing=".6"');
  text(485,489,"Manual P/N 49-F-ENG-01, Copyright 1948, Dearborn Motor Company",5.1,'text-anchor="end"');
  add(`<rect width="512" height="512" filter="url(#grain)" opacity=".65" pointer-events="none"/>`);
  // Subtle, irregular flecks in the aged stock.
  let seed=1948;
  const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  for(let i=0;i<360;i++){
    let x=rnd()*512,y=rnd()*512,r=.12+rnd()*.38;
    add(`<circle cx="${x}" cy="${y}" r="${r}" fill="#7b6c49" opacity="${.04+rnd()*.1}"/>`);
  }
  const svg=document.createElementNS(NS,"svg");
  svg.setAttribute("viewBox","0 0 512 512");
  svg.setAttribute("width","512");
  svg.setAttribute("height","512");
  svg.style.cssText="display:block;width:100%;height:100%";
  svg.innerHTML=s.join("");
  stage.appendChild(svg);
}