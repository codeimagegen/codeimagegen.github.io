async function render(stage){
  const NS='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(NS,'svg');
  svg.setAttribute('viewBox','0 0 512 512');
  svg.setAttribute('width','512');
  svg.setAttribute('height','512');
  svg.style.display='block';
  stage.appendChild(svg);

  const defs=document.createElementNS(NS,'defs');
  svg.appendChild(defs);
  defs.innerHTML=`
    <radialGradient id="sky" cx="50%" cy="28%" r="95%">
      <stop offset="0%" stop-color="#5d4488"/>
      <stop offset="55%" stop-color="#3a2c63"/>
      <stop offset="100%" stop-color="#221b42"/>
    </radialGradient>
    <radialGradient id="fur" cx="38%" cy="28%" r="85%">
      <stop offset="0%" stop-color="#bb96e8"/>
      <stop offset="60%" stop-color="#8a63bd"/>
      <stop offset="100%" stop-color="#5c3f8e"/>
    </radialGradient>
    <radialGradient id="furDark" cx="40%" cy="30%" r="85%">
      <stop offset="0%" stop-color="#9d7bd0"/>
      <stop offset="100%" stop-color="#533a82"/>
    </radialGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f8e398"/>
      <stop offset="45%" stop-color="#d9a83f"/>
      <stop offset="100%" stop-color="#8a5f14"/>
    </linearGradient>
    <radialGradient id="face" cx="42%" cy="38%" r="78%">
      <stop offset="0%" stop-color="#fffdf4"/>
      <stop offset="80%" stop-color="#f1e8d2"/>
      <stop offset="100%" stop-color="#d8c9a5"/>
    </radialGradient>
    <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d2ccdc"/>
      <stop offset="55%" stop-color="#9a93a8"/>
      <stop offset="100%" stop-color="#6d6779"/>
    </linearGradient>
    <radialGradient id="flameO" cx="50%" cy="72%" r="75%">
      <stop offset="0%" stop-color="#ffdf6b"/>
      <stop offset="55%" stop-color="#ff9c2e"/>
      <stop offset="100%" stop-color="#f2600f"/>
    </radialGradient>
    <radialGradient id="flameI" cx="50%" cy="65%" r="65%">
      <stop offset="0%" stop-color="#fffbe8"/>
      <stop offset="100%" stop-color="#ffc23e"/>
    </radialGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffcf7d" stop-opacity=".55"/>
      <stop offset="55%" stop-color="#ffb85a" stop-opacity=".2"/>
      <stop offset="100%" stop-color="#ffb85a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="noseG" cx="40%" cy="28%" r="82%">
      <stop offset="0%" stop-color="#5f4d74"/>
      <stop offset="100%" stop-color="#221833"/>
    </radialGradient>
    <radialGradient id="moonG" cx="40%" cy="35%" r="72%">
      <stop offset="0%" stop-color="#fff8e2"/>
      <stop offset="100%" stop-color="#e6d6aa"/>
    </radialGradient>
    <radialGradient id="vig" cx="50%" cy="46%" r="78%">
      <stop offset="60%" stop-color="#000" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000" stop-opacity=".4"/>
    </radialGradient>`;

  const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;};

  // background
  const bg=el('g',{},svg);
  el('rect',{x:0,y:0,width:512,height:512,fill:'url(#sky)'},bg);
  let seed=7; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(let i=0;i<55;i++){
    el('circle',{cx:(rnd()*512).toFixed(1),cy:(rnd()*310).toFixed(1),r:(rnd()*1.3+0.4).toFixed(2),fill:'#fff',opacity:(0.2+rnd()*0.6).toFixed(2)},bg);
  }
  el('circle',{cx:66,cy:62,r:44,fill:'#ffefc0',opacity:.14},bg);
  el('circle',{cx:66,cy:62,r:25,fill:'url(#moonG)'},bg);
  el('circle',{cx:58,cy:56,r:4.5,fill:'#d9c99c',opacity:.7},bg);
  el('circle',{cx:73,cy:70,r:3,fill:'#d9c99c',opacity:.6},bg);
  el('circle',{cx:66,cy:52,r:2.2,fill:'#d9c99c',opacity:.5},bg);

  // five clocks behind
  const clocks=el('g',{},svg);
  function clock(c){
    const g=el('g',{transform:`translate(${c.x} ${c.y}) rotate(${c.rot})`},clocks);
    el('circle',{cx:4,cy:6,r:c.r,fill:'#000',opacity:.22},g);
    el('circle',{r:c.r,fill:'url(#gold)',stroke:'#5e4310','stroke-width':2},g);
    el('circle',{r:c.r-6,fill:'url(#face)',stroke:'#b08d2e','stroke-width':1},g);
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6, big=i%3===0;
      const r1=c.r-9, r2=c.r-9-(big?10:5);
      el('line',{x1:(Math.sin(a)*r1).toFixed(2),y1:(-Math.cos(a)*r1).toFixed(2),
        x2:(Math.sin(a)*r2).toFixed(2),y2:(-Math.cos(a)*r2).toFixed(2),
        stroke:'#3a2c14','stroke-width':big?3:1.6,'stroke-linecap':'round'},g);
    }
    const hand=(ang,len,w,col)=>{
      const rad=ang*Math.PI/180;
      el('line',{x1:0,y1:0,x2:(Math.cos(rad)*len).toFixed(2),y2:(Math.sin(rad)*len).toFixed(2),
        stroke:col,'stroke-width':w,'stroke-linecap':'round'},g);
    };
    hand((c.hr%12)*30+c.mn*0.5-90, c.r*0.45, 5, '#2c2110');
    hand(c.mn*6-90, c.r*0.68, 3.4, '#2c2110');
    hand(c.sec*6-90, c.r*0.72, 1.4, '#c0392b');
    el('circle',{r:4.5,fill:'#2c2110'},g);
    el('circle',{r:1.8,fill:'#e8c25a'},g);
    el('ellipse',{cx:-c.r*0.34,cy:-c.r*0.42,rx:c.r*0.46,ry:c.r*0.24,fill:'#fff',opacity:.15,transform:`rotate(-28 ${-c.r*0.34} ${-c.r*0.42})`},g);
  }
  clock({x:70, y:180,r:45,rot:-8,hr:10,mn:8, sec:30});
  clock({x:162,y:150,r:49,rot:-3,hr:1, mn:42,sec:12});
  clock({x:256,y:138,r:53,rot:0, hr:6, mn:30,sec:48});
  clock({x:350,y:150,r:49,rot:3, hr:9, mn:4, sec:25});
  clock({x:442,y:180,r:45,rot:8, hr:4, mn:47,sec:6});

  // ambient glow from the candle
  el('circle',{cx:256,cy:185,r:135,fill:'url(#glow)'},svg);

  // purple koala
  const k=el('g',{},svg);
  el('ellipse',{cx:256,cy:500,rx:150,ry:20,fill:'#000',opacity:.35},k);
  el('ellipse',{cx:256,cy:494,rx:118,ry:86,fill:'url(#furDark)',stroke:'#4c3577','stroke-width':3},k);
  el('ellipse',{cx:256,cy:496,rx:60,ry:50,fill:'#c3a8e8',opacity:.55},k);
  el('ellipse',{cx:158,cy:462,rx:28,ry:50,fill:'url(#furDark)',stroke:'#4c3577','stroke-width':3,transform:'rotate(18 158 462)'},k);
  el('ellipse',{cx:354,cy:462,rx:28,ry:50,fill:'url(#furDark)',stroke:'#4c3577','stroke-width':3,transform:'rotate(-18 354 462)'},k);

  function ear(cx,cy){
    for(let i=0;i<9;i++){
      const a=i/9*Math.PI*2;
      el('circle',{cx:(cx+Math.cos(a)*54).toFixed(1),cy:(cy+Math.sin(a)*54).toFixed(1),r:14,fill:'url(#fur)'},k);
    }
    el('circle',{cx:cx,cy:cy,r:56,fill:'url(#fur)',stroke:'#4c3577','stroke-width':3},k);
    el('circle',{cx:cx,cy:cy,r:30,fill:'#b394dd',opacity:.95},k);
    el('circle',{cx:cx,cy:cy,r:30,fill:'none',stroke:'#8a68b8','stroke-width':2,opacity:.6},k);
  }
  ear(172,296); ear(340,296);

  el('circle',{cx:256,cy:382,r:100,fill:'url(#fur)',stroke:'#4c3577','stroke-width':3},k);
  el('ellipse',{cx:256,cy:296,rx:72,ry:20,fill:'#ffd28a',opacity:.28},k);
  el('ellipse',{cx:256,cy:398,rx:60,ry:54,fill:'#cdb6ea',opacity:.92},k);
  el('circle',{cx:222,cy:372,r:9,fill:'#241a30'},k);
  el('circle',{cx:290,cy:372,r:9,fill:'#241a30'},k);
  el('circle',{cx:219,cy:369,r:3,fill:'#fff',opacity:.9},k);
  el('circle',{cx:287,cy:369,r:3,fill:'#fff',opacity:.9},k);
  el('circle',{cx:204,cy:408,r:10,fill:'#e08bb0',opacity:.25},k);
  el('circle',{cx:308,cy:408,r:10,fill:'#e08bb0',opacity:.25},k);
  el('ellipse',{cx:256,cy:406,rx:24,ry:34,fill:'url(#noseG)'},k);
  el('ellipse',{cx:248,cy:394,rx:7,ry:11,fill:'#fff',opacity:.22},k);
  el('path',{d:'M256 436 q-2 12 -14 14 M256 436 q2 12 14 14',fill:'none',stroke:'#33244a','stroke-width':3,'stroke-linecap':'round'},k);

  // stone candle on top of the koala's head
  const c=el('g',{},svg);
  el('ellipse',{cx:256,cy:282,rx:42,ry:8,fill:'#3a2a55',opacity:.35},c);
  el('path',{d:'M224 282 L224 236 Q223 228 230 225 L238 219 Q248 213 256 214 Q264 213 274 219 L282 225 Q289 228 288 236 L288 282 Z',
    fill:'url(#stone)',stroke:'#57516a','stroke-width':2},c);
  el('path',{d:'M230 225 L238 219 Q248 213 256 214 Q264 213 274 219 L282 225',fill:'none',stroke:'#e8e3f2','stroke-width':2,opacity:.6,'stroke-linecap':'round'},c);
  const sp=[[236,268,3,2],[262,272,4,2.4],[276,252,3,2],[244,246,2.6,1.8],[268,236,2.6,1.8],[232,248,2.4,1.6],[258,258,2.2,1.5],[280,268,2.4,1.6]];
  sp.forEach(p=>el('ellipse',{cx:p[0],cy:p[1],rx:p[2],ry:p[3],fill:'#5f5a68',opacity:.5},c));
  sp.slice(0,4).forEach(p=>el('ellipse',{cx:p[0]+8,cy:p[1]-8,rx:p[2]*0.8,ry:p[3]*0.7,fill:'#dcd7e6',opacity:.45},c));
  el('path',{d:'M240 262 q6 6 2 14 M272 244 q-4 8 2 12',fill:'none',stroke:'#57516a','stroke-width':1.6,opacity:.6},c);
  el('line',{x1:256,y1:214,x2:256,y2:201,stroke:'#2a2118','stroke-width':3,'stroke-linecap':'round'},c);

  // flame
  el('circle',{cx:256,cy:182,r:70,fill:'url(#glow)'},svg);
  el('path',{d:'M256 202 C243 190 245 172 256 158 C267 172 269 190 256 202 Z',fill:'url(#flameO)'},svg);
  el('path',{d:'M256 198 C249 190 250 178 256 169 C262 178 263 190 256 198 Z',fill:'url(#flameI)'},svg);

  // vignette
  el('rect',{x:0,y:0,width:512,height:512,fill:'url(#vig)'},svg);
}