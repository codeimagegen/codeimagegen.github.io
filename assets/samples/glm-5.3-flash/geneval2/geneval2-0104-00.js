<style>
  #scene{width:512px;height:512px;position:relative;background:linear-gradient(180deg,#0b0d1a 0%,#141827 45%,#1c1220 100%);border-radius:12px;overflow:hidden}
</style>
<div id="scene"></div>
<script>
async function render(stage){
  const NS="http://www.w3.org/2000/svg";
  const svg=document.createElementNS(NS,"svg");
  svg.setAttribute("width",512);svg.setAttribute("height",512);
  svg.setAttribute("viewBox","0 0 512 512");
  stage.appendChild(svg);

  const defs=document.createElementNS(NS,"defs");
  defs.innerHTML=`
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffb85c" stop-opacity="0.55"/>
      <stop offset="45%" stop-color="#ff9a3c" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#ff9a3c" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#eaf4ff" stop-opacity="0.45"/>
      <stop offset="30%" stop-color="#cfe6ff" stop-opacity="0.22"/>
      <stop offset="70%" stop-color="#9fc4e8" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#dcedff" stop-opacity="0.40"/>
    </linearGradient>
    <linearGradient id="glassEdge" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.75"/>
      <stop offset="25%" stop-color="#ffffff" stop-opacity="0.15"/>
      <stop offset="75%" stop-color="#ffffff" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.7"/>
    </linearGradient>
    <linearGradient id="bell" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#dff0ff" stop-opacity="0.5"/>
      <stop offset="50%" stop-color="#a9c9e8" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#e8f4ff" stop-opacity="0.55"/>
    </linearGradient>
    <linearGradient id="wax" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e8c88f"/>
      <stop offset="40%" stop-color="#f7e3b8"/>
      <stop offset="70%" stop-color="#fff4d8"/>
      <stop offset="100%" stop-color="#d9b478"/>
    </linearGradient>
    <linearGradient id="flame" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#ff6a00"/>
      <stop offset="45%" stop-color="#ffb347"/>
      <stop offset="80%" stop-color="#ffe9a8"/>
      <stop offset="100%" stop-color="#fffbe8"/>
    </linearGradient>
    <radialGradient id="hotPool" cx="50%" cy="30%" r="80%">
      <stop offset="0%" stop-color="#ffe9a8"/>
      <stop offset="100%" stop-color="#e8c88f"/>
    </radialGradient>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="3"/>
    </filter>
    <filter id="softer" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="8"/>
    </filter>`;
  svg.appendChild(defs);

  const el=(t,a)=>{const n=document.createElementNS(NS,t);for(const k in a)n.setAttribute(k,a[k]);return n;};

  // ---- TRUMPET (behind) ----
  const T=el("g",{transform:"translate(256,232) rotate(-18)"});
  // bell glow
  T.appendChild(el("ellipse",{cx:110,cy:0,rx:120,ry:110,fill:"url(#glow)"}));
  // main tube
  T.appendChild(el("path",{d:"M-170,-9 L-40,-16 L-40,16 L-170,9 Z",fill:"url(#glass)",stroke:"url(#glassEdge)","stroke-width":2}));
  // taper to bell
  T.appendChild(el("path",{d:"M-40,-16 C30,-40 70,-70 100,-92 L100,92 C70,70 30,40 -40,16 Z",fill:"url(#bell)",stroke:"url(#glassEdge)","stroke-width":2}));
  // flared bell rim
  T.appendChild(el("path",{d:"M100,-92 C130,-108 150,-120 158,-124 C170,-118 176,-70 176,0 C176,70 170,118 158,124 C150,120 130,108 100,92 Z",fill:"url(#bell)",stroke:"url(#glassEdge)","stroke-width":2.5}));
  // bell rim ellipse
  T.appendChild(el("ellipse",{cx:158,cy:0,rx:8,ry:124,fill:"none",stroke:"#ffffff","stroke-opacity":0.6,"stroke-width":2}));
  // inner highlight along tube
  T.appendChild(el("path",{d:"M-165,-5 L-45,-12",stroke:"#ffffff","stroke-opacity":0.7,"stroke-width":2.5,fill:"none","stroke-linecap":"round"}));
  T.appendChild(el("path",{d:"M-30,-18 C40,-42 78,-70 105,-90",stroke:"#ffffff","stroke-opacity":0.45,"stroke-width":3,fill:"none","stroke-linecap":"round"}));
  // lead pipe mouthpiece
  T.appendChild(el("path",{d:"M-198,-6 C-186,-8 -180,-8 -170,-9 L-170,9 C-180,8 -186,8 -198,6 Z",fill:"url(#glass)",stroke:"url(#glassEdge)","stroke-width":2}));
  T.appendChild(el("ellipse",{cx:-198,cy:0,rx:6,ry:7,fill:"none",stroke:"#ffffff","stroke-opacity":0.7,"stroke-width":2}));
  // valve casings
  for(let i=0;i<3;i++){
    const x=-120+i*34;
    T.appendChild(el("rect",{x:x-8,y:-26,width:16,height:52,rx:6,fill:"url(#glass)",stroke:"url(#glassEdge)","stroke-width":1.5}));
    T.appendChild(el("line",{x1:x,y1:-30,x2:x,y2:-38,stroke:"#ffffff","stroke-opacity":0.6,"stroke-width":3,"stroke-linecap":"round"}));
    T.appendChild(el("line",{x1:x,y1:26,x2:x,y2:36,stroke:"#cfe6ff","stroke-opacity":0.5,"stroke-width":3,"stroke-linecap":"round"}));
  }
  // glass caustic sparkle
  T.appendChild(el("path",{d:"M120,-60 C135,-70 145,-78 150,-82",stroke:"#ffffff","stroke-opacity":0.85,"stroke-width":3,fill:"none","stroke-linecap":"round"}));
  T.appendChild(el("ellipse",{cx:120,cy:40,rx:26,ry:8,fill:"#ffffff","fill-opacity":0.18,filter:"url(#soft)"}));
  svg.appendChild(T);

  // ---- CANDLE (front) ----
  const C=el("g",{transform:"translate(256,368)"});
  // ambient flame glow behind candle
  C.appendChild(el("ellipse",{cx:0,cy:-70,rx:150,ry:180,fill:"url(#glow)"}));
  // melted top pool
  C.appendChild(el("ellipse",{cx:0,cy:-118,rx:26,ry:8,fill:"url(#hotPool)"}));
  // wax drips
  C.appendChild(el("path",{d:"M-24,-120 C-27,-100 -26,-88 -22,-80 C-18,-86 -19,-102 -18,-118 Z",fill:"#f7e3b8"}));
  C.appendChild(el("path",{d:"M22,-120 C26,-104 27,-92 24,-84 C20,-90 20,-104 19,-118 Z",fill:"#e8c88f"}));
  // candle body
  C.appendChild(el("rect",{x:-26,y:-120,width:52,height:210,rx:8,fill:"url(#wax)"}));
  // body shading
  C.appendChild(el("rect",{x:-26,y:-120,width:12,height:210,rx:6,fill:"#c9a367","fill-opacity":0.45}));
  C.appendChild(el("rect",{x:8,y:-120,width:12,height:210,rx:6,fill:"#fff6de","fill-opacity":0.5}));
  // wax highlight
  C.appendChild(el("rect",{x:-6,y:-116,width:4,height:200,rx:2,fill:"#ffffff","fill-opacity":0.55}));
  // wick
  C.appendChild(el("path",{d:"M0,-120 C-2,-128 -1,-134 1,-138",stroke:"#2a2018","stroke-width":3,fill:"none","stroke-linecap":"round"}));
  // flame
  const F=el("g",{transform:"translate(0,-136)"});
  F.appendChild(el("path",{d:"M0,4 C-10,-8 -12,-22 -8,-34 C-5,-44 -3,-52 0,-62 C3,-52 5,-44 8,-34 C12,-22 10,-8 0,4 Z",fill:"url(#flame)",filter:"url(#soft)"}));
  F.appendChild(el("path",{d:"M0,0 C-6,-8 -7,-18 -4,-28 C-2,-36 -1,-42 0,-48 C1,-42 2,-36 4,-28 C7,-18 6,-8 0,0 Z",fill:"#fff6d8","fill-opacity":0.9}));
  F.appendChild(el("ellipse",{cx:0,cy:-8,rx:3,ry:6,fill:"#4a90ff","fill-opacity":0.35}));
  F.appendChild(el("ellipse",{cx:0,cy:-20,rx:20,ry:34,fill:"url(#glow)"}));
  C.appendChild(F);
  // candle pool highlight from flame
  C.appendChild(el("ellipse",{cx:0,cy:-116,rx:30,ry:10,fill:"#ffdfa0","fill-opacity":0.7,filter:"url(#soft)"}));
  svg.appendChild(C);

  // ---- table & shadow ----
  svg.appendChild(el("ellipse",{cx:256,cy:478,rx:120,ry:16,fill:"#000000","fill-opacity":0.5,filter:"url(#soft)"}));
  svg.appendChild(el("ellipse",{cx:300,cy:474,rx:190,ry:20,fill:"#000000","fill-opacity":0.25,filter:"url(#softer)"}));
  // warm light on floor
  svg.appendChild(el("ellipse",{cx:256,cy:470,rx:170,ry:26,fill:"#ffb85c","fill-opacity":0.12,filter:"url(#softer)"}));

  // subtle animation: flame flicker
  let t=0;
  (function loop(){
    t+=0.09;
    const s=1+Math.sin(t*2.1)*0.05+Math.sin(t*5.3)*0.03;
    const dx=Math.sin(t*1.7)*1.5;
    F.setAttribute("transform",`translate(${dx},-136) scale(${s})`);
    F.setAttribute("opacity",0.9+Math.sin(t*4.1)*0.06);
    requestAnimationFrame(loop);
  })();
}
</script>