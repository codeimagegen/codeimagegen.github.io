async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#d7e0e0;";
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", ns);

  const E = (tag, attrs = {}, parent = svg) => {
    const n = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
    parent.appendChild(n);
    return n;
  };
  const text = (x, y, str, size, fill, attrs = {}, parent = svg) => {
    const t = E("text", {x, y, fill, "font-size": size, ...attrs}, parent);
    t.textContent = str;
    return t;
  };

  const defs = E("defs");
  const grad = (id, x1, y1, x2, y2, stops) => {
    const g = E("linearGradient", {id, x1, y1, x2, y2}, defs);
    stops.forEach(s => E("stop", {offset:s[0], "stop-color":s[1], "stop-opacity":s[2] ?? 1}, g));
  };
  grad("sky", "0", "0", "0", "1", [["0","#b8d9e5"],["1","#f1d9b4"]]);
  grad("wall", "0", "0", "1", "0", [["0","#d9d7d0"],[".45","#fffdf5"],["1","#c8c6c0"]]);
  grad("stone", "0", "0", "0", "1", [["0","#d8d3c7"],["1","#a9a69d"]]);
  grad("red", "0", "0", "1", "1", [["0","#a62125"],["1","#e33c35"]]);
  grad("green", "0", "0", "1", "1", [["0","#075f63"],["1","#138b83"]]);
  grad("road", "0", "0", "0", "1", [["0","#a89f91"],["1","#635f59"]]);
  E("filter", {id:"shadow", x:"-30%", y:"-30%", width:"160%", height:"170%"}, defs).appendChild(Object.assign(document.createElementNS(ns,"feDropShadow"), {setAttribute:(a,b)=>document.createElementNS(ns,"feDropShadow").setAttribute(a,b)}));

  E("rect", {width:512,height:512,fill:"url(#sky)"});
  E("path", {d:"M0 204 Q92 176 166 193 T306 181 T512 192 L512 320 L0 320Z",fill:"#d0c5b5",opacity:.72});
  E("path", {d:"M0 218 Q74 193 150 207 T300 195 T512 205 L512 294 L0 294Z",fill:"#968d84",opacity:.48});

  // distant Montmartre buildings
  E("path", {d:"M0 130 L0 320 L74 320 L74 166 L105 152 L136 170 L136 319 Z",fill:"#b8a79a"});
  E("path", {d:"M7 147 L67 137 L67 177 L7 185Z",fill:"#806f6b"});
  E("path", {d:"M430 141 L512 124 L512 317 L422 317 L422 167Z",fill:"#b5a79e"});
  E("path", {d:"M442 151 L503 140 L503 173 L442 183Z",fill:"#766867"});
  [17,40,455,481].forEach((x,i)=>{
    E("rect",{x,y:196+i%2*10,width:19,height:34,fill:"#55585b",stroke:"#ded4c4","stroke-width":3});
    E("path",{d:`M${x} 213h19`,stroke:"#ded4c4","stroke-width":2});
  });

  // main building shadow and facade
  E("path",{d:"M150 49 L343 49 L359 322 L142 322Z",fill:"#5c5b58",opacity:.35});
  E("path",{d:"M139 47 L342 47 L352 319 L145 319Z",fill:"url(#wall)",stroke:"#aaa8a0","stroke-width":2});
  E("path",{d:"M139 47 L159 61 L159 319 L145 319Z",fill:"#bcbab2",opacity:.72});
  E("path",{d:"M328 47 L342 47 L352 319 L337 319Z",fill:"#aaa9a4",opacity:.7});
  E("path",{d:"M146 61 Q244 42 340 61",fill:"none",stroke:"#c4c1b9","stroke-width":3});
  E("path",{d:"M147 105 Q245 91 340 105 M147 172 Q247 160 342 172 M147 239 Q248 227 346 240",fill:"none",stroke:"#d0cec7","stroke-width":2});

  // upper windows and flower boxes
  [[166,75,53,48],[269,75,53,48]].forEach(([x,y,w,h])=>{
    E("rect",{x,y,width:w,height:h,rx:2,fill:"#4b747d",stroke:"#f4f0e7","stroke-width":5});
    E("path",{d:`M${x+w/2} ${y+2}v${h-4} M${x+2} ${y+h/2}h${w-4}`,stroke:"#dfe5df","stroke-width":2});
    E("rect",{x:x-6,y:y+h-2,width:w+12,height:9,fill:"#9b4030",stroke:"#6b2c29","stroke-width":1});
    for(let i=0;i<8;i++){
      E("circle",{cx:x+5+i*7,cy:y+h-6+(i%2)*2,r:4.5,fill:i%3?"#c52c2e":"#e34d38"});
    }
    E("path",{d:`M${x+5} ${y+h-2}q7-11 13 0m8 0q8-13 15 0m10 0q7-12 14 0`,fill:"none",stroke:"#417c46","stroke-width":3});
  });
  // French flag
  E("path",{d:"M174 104 l35 6 l-2 40 l-35-6Z",fill:"#e9e6dc",stroke:"#665d58","stroke-width":1});
  E("path",{d:"M174 104l12 2l-2 37l-11-1Z",fill:"#243f80"});
  E("path",{d:"M197 110l12 1l-2 37l-11-1Z",fill:"#c82d32"});
  E("path",{d:"M177 102v-16",stroke:"#56534e","stroke-width":3});

  // restaurant sign
  E("rect",{x:151,y:128,width:183,height:34,rx:2,fill:"#eee9dd",stroke:"#c2c0b8","stroke-width":2});
  text(160,153,"LE CONSULAT",19,"#a52125",{"font-family":"Georgia,serif","font-weight":"bold","letter-spacing":"1.5"});
  // red dimensional outlines
  text(161,154,"LE CONSULAT",19,"#8b171d",{"font-family":"Georgia,serif","font-weight":"bold","letter-spacing":"1.5",opacity:.45});

  // first floor windows
  [[160,181,54,53],[264,181,54,53]].forEach(([x,y,w,h])=>{
    E("rect",{x,y,width:w,height:h,fill:"#426c75",stroke:"#f2eee3","stroke-width":5});
    E("path",{d:`M${x+w/2} ${y+3}v${h-6} M${x+3} ${y+h/2}h${w-6}`,stroke:"#d6ddd8","stroke-width":2});
    E("path",{d:`M${x-8} ${y-8} L${x+w+8} ${y-8} L${x+w-1} ${y+6} L${x+1} ${y+6}Z`,fill:"url(#red)",stroke:"#852124","stroke-width":2});
    E("path",{d:`M${x-2} ${y-5}h${w+4}`,stroke:"#f3d9c4","stroke-width":2});
  });
  // logo
  E("rect",{x:229,y:184,width:25,height:25,fill:"#eee7d9",stroke:"#8b2223","stroke-width":2});
  E("path",{d:"M235 188h13v17h-13zM235 192h13M235 198h13",stroke:"#bd2a29","stroke-width":2,fill:"none"});
  text(231,224,"CAFÉ",7,"#6e3530",{"text-anchor":"middle","font-family":"Georgia"});

  // awning shadow
  E("path",{d:"M128 242 L363 242 L385 301 L108 301Z",fill:"#4c4e4b",opacity:.3});
  // striped retractable awning
  E("path",{d:"M118 238 L361 238 L385 299 L103 299Z",fill:"#eee9dc",stroke:"#776d64","stroke-width":2});
  const stripeXs=[103,133,165,197,229,261,293,325,357,385];
  stripeXs.forEach((x,i)=>{
    E("path",{d:`M${x} 238 L${x+32} 238 L${x+48} 299 L${x+16} 299Z`,fill:i%2?"url(#red)":"url(#green)"});
  });
  E("path",{d:"M103 296 Q244 287 385 296 L385 311 Q244 302 103 311Z",fill:"#812a2b",stroke:"#5d3b35","stroke-width":2});
  E("path",{d:"M104 296 Q244 287 385 296",fill:"none",stroke:"#f4ded0","stroke-width":2});
  text(205,307,"RESTAURANT",11,"#f6e4d3",{"font-family":"Georgia","font-style":"italic","letter-spacing":"2"});
  text(275,307,"LE CONSULAT",10,"#f6e4d3",{"font-family":"Georgia","font-weight":"bold","letter-spacing":"1"});

  // pavement
  E("path",{d:"M0 296 Q130 275 236 300 Q360 319 512 278 L512 512 L0 512Z",fill:"url(#road)"});
  // cobblestones
  for(let y=315;y<510;y+=19){
    const shift=((y/19)%2)*12;
    for(let x=-20+shift;x<530;x+=31){
      E("path",{d:`M${x} ${y}q13-6 28 0q-2 9-14 10q-12-1-14-10Z`,fill:"none",stroke:"#817d74","stroke-width":1,opacity:.65});
    }
  }
  // building base
  E("path",{d:"M133 299 L374 299 L377 339 L127 339Z",fill:"#9d5140",stroke:"#633b37","stroke-width":2});
  E("path",{d:"M145 304h222",stroke:"#e4c6a9","stroke-width":3});

  // parasol
  E("path",{d:"M399 349 L399 465",stroke:"#57504a","stroke-width":4});
  E("path",{d:"M355 350 Q400 305 445 350 Q400 366 355 350Z",fill:"url(#red)",stroke:"#772529","stroke-width":2});
  E("path",{d:"M365 350 Q400 338 435 350",fill:"none",stroke:"#f2b1a0","stroke-width":2});
  E("circle",{cx:400,cy:348,r:4,fill:"#f0c2a2"});

  // tables and chairs
  const table = (x,y,s=1) => {
    E("ellipse",{cx:x,cy:y,rx:28*s,ry:7*s,fill:"#473e38",opacity:.3});
    E("path",{d:`M${x} ${y}v${40*s}`,stroke:"#4e4540","stroke-width":3*s});
    E("ellipse",{cx:x,cy:y,rx:25*s,ry:8*s,fill:"#5d3b2d",stroke:"#3d2c28","stroke-width":2*s});
    E("ellipse",{cx:x-6*s,cy:y-2*s,rx:14*s,ry:3*s,fill:"#c59a6c",opacity:.7});
    E("path",{d:`M${x-23*s} ${y+4*s}q-${17*s} 5-${22*s} 30 M${x+23*s} ${y+4*s}q${17*s} 5 ${22*s} 30`,fill:"none",stroke:"#635145","stroke-width":3*s});
    E("path",{d:`M${x-45*s} ${y+31*s}v25 M${x+45*s} ${y+31*s}v25`,stroke:"#5b4940","stroke-width":3*s});
  };
  table(190,345,.9); table(301,365,.75); table(422,380,.85);

  // patrons
  const person = (x,y,shirt,skin,scale=1) => {
    E("circle",{cx:x,cy:y-43*scale,r:10*scale,fill:skin});
    E("path",{d:`M${x-15*scale} ${y+4*scale}q0-25 15-25q15 0 15 25l-5 41h-20Z`,fill:shirt,stroke:"#443b38","stroke-width":1});
    E("path",{d:`M${x-9*scale} ${y+43*scale}l-10 35 M${x+7*scale} ${y+43*scale}l10 35`,stroke:"#3d3a38","stroke-width":5*scale});
  };
  person(181,337,"#d4a14e","#bf795d",.82);
  person(218,348,"#467681","#e0a17b",.76);
  person(291,358,"#535b86","#b8785f",.75);
  person(322,365,"#b34a40","#d39372",.78);
  person(410,376,"#477b67","#c18268",.85);
  person(439,382,"#d7bd69","#9f6553",.7);

  // foreground bollards
  [[22,454],[64,447],[109,436],[454,443],[491,432]].forEach(([x,y],i)=>{
    E("path",{d:`M${x-11} ${y+44} L${x-8} ${y+12} Q${x} ${y+2} ${x+9} ${y+12} L${x+12} ${y+44}Z`,fill:"url(#stone)",stroke:"#85817a","stroke-width":2});
    E("ellipse",{cx:x,cy:y+12,rx:10,ry:5,fill:"#e4dfd0",stroke:"#99948a","stroke-width":2});
  });

  // foreground warm highlight and subtle grain
  E("path",{d:"M0 510 Q180 460 330 486 Q430 504 512 477 L512 512H0Z",fill:"#3f3d3a",opacity:.22});
  E("rect",{width:512,height:512,fill:"none",stroke:"#ffffff","stroke-opacity":.12,"stroke-width":5});
}