async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "position:relative;width:512px;height:512px;overflow:hidden;background:#060810";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);

  let seed = 123902;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  function path(d, fill, stroke, w = 1) {
    const p = new Path2D(d);
    if (fill) { c.fillStyle = fill; c.fill(p); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = w; c.stroke(p); }
  }
  function ellipse(x, y, rx, ry, fill, angle = 0) {
    c.beginPath(); c.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    c.fillStyle = fill; c.fill();
  }
  function line(x1, y1, x2, y2, col, w = 1) {
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
    c.strokeStyle = col; c.lineWidth = w; c.stroke();
  }
  function linear(x1, y1, x2, y2, colors) {
    const g = c.createLinearGradient(x1, y1, x2, y2);
    colors.forEach(([p, col]) => g.addColorStop(p, col));
    return g;
  }
  function glow(x, y, r, col) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col); g.addColorStop(1, "transparent");
    c.fillStyle = g; c.fillRect(x-r, y-r, r*2, r*2);
  }

  c.fillStyle = linear(0, 0, 512, 512, [[0,"#080d24"],[.5,"#141322"],[1,"#03060d"]]);
  c.fillRect(0, 0, 512, 512);
  glow(65, 86, 230, "rgba(45,91,171,.38)");
  glow(470, 190, 240, "rgba(110,37,101,.23)");

  c.save();
  c.filter = "blur(13px)";
  path("M 77 -35 L 12 492 L 171 485 L 100 -35 Z", linear(70,0,90,480,[[0,"rgba(120,181,255,.28)"],[1,"rgba(37,75,139,0)"]]));
  path("M 419 -30 L 178 465 L 302 500 L 446 -30 Z", linear(430,0,235,450,[[0,"rgba(193,123,213,.27)"],[1,"rgba(93,53,124,0)"]]));
  path("M 230 -40 L 405 419 L 485 400 L 252 -40 Z", "rgba(60,102,167,.09)");
  c.restore();

  // Distant lighting rig and blurred lamps.
  line(0, 64, 512, 64, "#171a29", 8);
  for (const [x,y,col] of [[46,66,"#82b5f7"],[139,61,"#bd91b4"],[394,66,"#9289d9"],[478,69,"#df93be"]]) {
    glow(x,y,30,col === "#82b5f7" ? "rgba(85,150,245,.3)" : "rgba(164,93,179,.23)");
    ellipse(x,y,7,5,"#9ca8c0");
    ellipse(x,y,3,2,"#e5edff");
  }
  c.save();
  c.filter = "blur(2px)";
  for (let i=0;i<35;i++) {
    const x=rnd()*512, y=350+rnd()*135;
    ellipse(x,y,8+rnd()*13,10+rnd()*19,"rgba(3,5,13,.65)");
  }

  // The drummer, deliberately held in the soft, darker plane.
  path("M 371 254 Q 349 249 333 277 L 325 324 L 407 329 L 411 284 Q 401 258 383 254", "#151721");
  path("M 362 248 L 362 264 Q 375 272 385 260 L 382 245 Z", "#80605d");
  ellipse(373,232,18,24,linear(355,225,392,241,[[0,"#58454b"],[.48,"#c0927b"],[1,"#775559"]]),-.13);
  path("M 354 233 Q 349 209 371 207 Q 392 206 393 226 L 386 225 L 381 218 L 365 220 L 358 235 Z", "#17151b");
  path("M 355 269 Q 344 267 339 284 L 321 308 L 326 317 Q 350 304 361 287 Z", "#92716a");
  path("M 398 272 Q 410 275 412 292 L 426 310 L 420 318 Q 401 306 391 289 Z", "#8b6564");
  line(324,308,303,273,"#c5ac83",2);
  line(423,310,441,277,"#d9b48d",2);
  line(367,235,373,236,"#342a30",1.5);
  line(381,233,387,233,"#342a30",1.5);

  // Drum hardware and bronze cymbals.
  for (const [x,y,bottom] of [[310,277,455],[450,266,462],[411,324,464]]) {
    line(x,y,x,bottom,"#566077",2);
    line(x+2,y,x+2,bottom,"#151c2a",1);
    line(x,bottom-23,x-23,bottom,"#384657",1.5);
    line(x,bottom-23,x+24,bottom,"#384657",1.5);
  }
  ellipse(310,277,42,6,"#76674e",-.1);
  ellipse(307,275,42,3,"#b0a17b",-.1);
  ellipse(450,266,45,5,"#7a655e",.08);
  ellipse(450,264,44,2.5,"#b4a08b",.08);
  ellipse(451,262,7,3,"#958279");
  line(451,255,451,267,"#c8bdba",1);
  path("M 339 315 L 340 351 Q 362 361 383 350 L 384 314 Z", "#4f273a");
  ellipse(361,315,23,7,"#aca5ad");
  ellipse(361,315,20,5,"#555463");
  ellipse(362,351,23,5,"#202438");
  path("M 401 320 L 401 357 Q 424 364 446 354 L 448 317 Z", "#512735");
  ellipse(424,318,24,7,"#a49ca9");
  ellipse(424,318,21,5,"#454755");
  ellipse(389,403,53,55,"#1b1e2a");
  ellipse(389,403,48,50,"#7a7584");
  ellipse(389,403,44,46,"#121725");
  ellipse(390,402,40,43,"#181d2a");
  ellipse(410,424,9,10,"#050910");
  for (let i=0;i<8;i++) {
    const a=i*Math.PI/4;
    ellipse(389+48*Math.cos(a),403+50*Math.sin(a),2,3,"#aaa5ae",a);
  }
  c.restore();

  // Stage floor.
  path("M 0 459 Q 270 443 512 461 L 512 512 L 0 512 Z", linear(0,449,0,512,[[0,"rgba(7,11,20,.25)"],[1,"#05070d"]]));
  line(57,488,473,478,"rgba(93,93,119,.15)",1);

  // Singer's trousers and posture.
  path("M 202 352 Q 238 347 275 358 L 292 419 L 308 512 L 262 512 L 243 427 L 230 404 L 219 450 L 204 512 L 159 512 L 176 432 Z",
       linear(166,390,294,426,[[0,"#11131d"],[.4,"#262535"],[.7,"#13151f"],[1,"#080d15"]]));
  path("M 218 397 Q 209 444 184 507 M 242 409 Q 261 429 270 505",null,"rgba(113,104,133,.16)",3);
  path("M 186 433 L 204 415 L 192 463 M 267 446 L 286 469 L 276 482",null,"rgba(2,5,12,.5)",5);

  // Neck and dark fitted concert shirt.
  path("M 224 160 L 221 195 L 207 207 Q 238 232 261 203 L 253 190 L 254 164 Z",
    linear(218,180,259,187,[[0,"#684342"],[.45,"#cb967e"],[.8,"#b67b67"],[1,"#583d42"]]));
  path("M 218 191 Q 205 198 189 207 Q 174 224 173 247 L 193 265 L 190 310 L 183 363 Q 223 383 280 366 L 280 307 L 291 260 L 278 217 Q 266 204 253 199 Q 236 216 218 191 Z",
    linear(174,243,288,277,[[0,"#242431"],[.24,"#33303e"],[.54,"#1d1d29"],[.85,"#141925"],[1,"#343043"]]));
  path("M 217 193 Q 235 215 254 201",null,"#0d111c",5);
  path("M 218 195 Q 233 216 255 203",null,"#62525c",1);
  path("M 190 211 Q 180 228 179 244 M 199 253 Q 207 287 195 316 M 267 226 Q 261 259 272 279 M 194 347 Q 224 354 246 351",
    null,"rgba(127,110,139,.17)",2);
  path("M 209 224 Q 224 238 239 236 L 231 270 Q 218 265 209 224", "#302b38");
  // Tiny sweat highlights and worn fabric.
  for(let i=0;i<240;i++){
    const x=189+rnd()*88,y=215+rnd()*139;
    if(x<274) ellipse(x,y,.35,.45,`rgba(177,159,174,${rnd()*.07})`);
  }

  // Rear arm reaches along the guitar neck.
  path("M 276 238 Q 288 240 295 257 L 311 283 Q 334 277 358 263 L 369 276 Q 341 302 313 310 Q 302 313 294 301 L 270 268 Z",
    linear(282,249,317,303,[[0,"#9f6f66"],[.4,"#d59a80"],[.72,"#b77e6d"],[1,"#614450"]]));
  path("M 294 275 Q 304 300 313 301 L 354 278",null,"rgba(244,176,143,.4)",2);

  // Head: close-cut hair, angular cheek, closed eye, open singing mouth.
  path("M 214 119 Q 213 104 229 98 Q 249 91 261 105 Q 266 113 265 124 L 271 133 L 279 138 Q 279 142 270 145 L 273 151 Q 276 160 263 169 Q 254 178 243 176 L 226 163 L 219 143 Z",
    linear(213,129,276,142,[[0,"#6b4848"],[.25,"#ac7b68"],[.52,"#d7a185"],[.78,"#e4b091"],[1,"#ad7868"]]));
  path("M 245 116 Q 258 113 264 123 L 262 133 L 250 136 L 246 150 L 260 167 Q 248 174 239 164 L 234 143 Z",
    "rgba(169,107,86,.25)");
  path("M 218 125 Q 221 144 226 151 Q 231 165 243 174 L 236 173 L 224 163 L 218 145 Z", "#79504d");
  ellipse(219,137,6.5,10,"#bd8671",-.15);
  path("M 219 131 Q 213 137 220 143 L 222 138 L 218 136",null,"#734b46",1.3);
  path("M 215 130 Q 207 118 213 105 Q 220 91 237 93 Q 256 92 262 105 L 262 115 Q 253 112 250 106 Q 239 113 227 110 L 223 122 L 221 132 Z",
    linear(217,95,250,123,[[0,"#564b44"],[.35,"#392e2d"],[.7,"#544136"],[1,"#332d2d"]]));
  for(let i=0;i<320;i++){
    const x=213+rnd()*49, y=95+rnd()*29;
    if(((x-237)/25)**2+((y-109)/16)**2<1 && !(x>248&&y>112)){
      line(x,y,x-1+rnd()*3,y-2-rnd()*2,`rgba(${110+Math.floor(rnd()*60)},${85+Math.floor(rnd()*40)},${65+Math.floor(rnd()*35)},${.12+rnd()*.36})`,.55);
    }
  }
  path("M 245 125 Q 252 121 259 125",null,"#705044",2.3);
  path("M 247 130 Q 253 133 260 129",null,"#453534",1.2);
  line(250,132,257,132,"#d7a188",.65);
  path("M 264 126 L 264 136 L 271 138",null,"#f0bc9c",1.2);
  path("M 268 142 Q 272 140 274 141",null,"#71443e",1);
  path("M 263 147 Q 272 145 274 150 Q 271 158 264 158 Q 260 154 263 147 Z", "#45262c");
  path("M 264 148 L 273 148 L 271 151 L 264 151 Z","#e3cfb7");
  path("M 264 157 Q 267 156 270 155",null,"#c57d77",1.5);
  path("M 260 160 Q 265 163 269 159",null,"#e2a487",1);
  path("M 244 143 Q 243 153 253 160",null,"rgba(103,63,56,.27)",1.5);
  for(let i=0;i<110;i++){
    const x=231+rnd()*36,y=147+rnd()*25;
    if(y>157+(x-249)*-.3 && x<265) line(x,y,x+.5,y-1,"rgba(73,51,49,.24)",.6);
  }
  ellipse(253,119,2.7,.8,"rgba(255,214,178,.55)",-.3);
  ellipse(238,140,1,2,"rgba(255,205,174,.35)",-.3);

  // Guitar, rotated as a single physical object.
  c.save();
  c.translate(274,331); c.rotate(-.53);
  const body = "M 42 -18 C 25 -18 24 -35 13 -42 C -3 -55 -22 -48 -32 -37 C -40 -30 -45 -32 -56 -40 C -80 -57 -104 -36 -106 -10 C -111 20 -96 48 -70 49 C -51 50 -43 34 -32 35 C -21 36 -13 48 7 42 C 29 35 26 19 42 18 Z";
  c.save(); c.translate(-1,6);
  path(body,"#492318","#24181a",2);
  c.restore();
  path(body,linear(-88,-42,33,46,[[0,"#b87736"],[.25,"#d99c52"],[.55,"#c58a45"],[.8,"#a96b30"],[1,"#804525"]]),"#e0bd7d",2.4);
  c.save();
  c.clip(new Path2D(body));
  for(let i=0;i<160;i++){
    const y=-53+i*.7;
    c.beginPath(); c.moveTo(-112,y);
    c.bezierCurveTo(-55,y+Math.sin(i)*1.2,1,y-.7,45,y+.5);
    c.strokeStyle=`rgba(${i%3?87:249},${i%3?46:193},${i%3?22:117},${.04+rnd()*.10})`;
    c.lineWidth=.35; c.stroke();
  }
  glow(-57,-24,75,"rgba(255,197,113,.18)");
  c.restore();
  path(body,null,"#5d371e",.7);
  ellipse(5,0,20.2,20.2,"#5a321d");
  ellipse(5,0,18.9,18.9,"#cfad6a");
  ellipse(5,0,17.8,17.8,"#473126");
  ellipse(5,0,16.8,16.8,"#e1b971");
  ellipse(5,0,15.8,15.8,"#130f12");
  ellipse(3,2,12.5,13.5,"#211816");
  path("M 15 17 Q 24 6 26 -9 L 38 -6 Q 39 21 19 29 L -1 26 L 0 19 Z","#4d251b");
  path("M 34 -8 L 153 -7 L 153 7 L 34 8 Z",linear(0,-8,0,8,[[0,"#45342a"],[.3,"#241f1d"],[1,"#4a342a"]]),"#98774f",.8);
  for(let i=0;i<17;i++){
    const x=39+119*(1-Math.pow(.9,i));
    line(x,-7,x,7,"#b3a590",.7);
  }
  for(const x of [62,82,100,116,132]) ellipse(x,0,1,1,"#ded7b9");
  path("M 151 -8 L 161 -12 L 185 -10 Q 191 -7 188 9 L 161 12 L 151 7 Z",
    linear(157,-9,183,11,[[0,"#ab6e37"],[.5,"#694323"],[1,"#b28b51"]]),"#c59a60",1);
  for(const x of [162,172,182]){
    line(x,-10,x,-14,"#a2a3a2",1.6); ellipse(x,-15,3.5,2.4,"#bec0b8");
    line(x,10,x,14,"#a2a3a2",1.6); ellipse(x,15,3.5,2.4,"#bec0b8");
  }
  path("M -51 -13 L -39 -13 L -37 13 L -52 13 Z","#3b261d");
  line(-42,-10,-42,10,"#e7d2a7",2);
  for(let i=0;i<6;i++){
    const y=-5+i*2;
    line(-44,y,181,y*.8,"rgba(235,222,189,.73)",i<3?.45:.65);
    ellipse(-47,y,.8,.8,"#f2dfb7");
  }
  // Fine pick wear.
  for(let i=0;i<35;i++){
    const x=-12+rnd()*31,y=17+rnd()*10;
    line(x,y,x+2+rnd()*4,y-2,"rgba(243,197,126,.18)",.45);
  }
  c.restore();

  // Guitar strap.
  path("M 198 207 Q 187 251 194 290 L 203 310 L 211 306 Q 201 255 211 210 Z","#12141c");
  path("M 199 212 Q 191 253 200 288",null,"#63535b",1);
  path("M 201 223 L 198 235 L 204 236 L 207 224 Z","#999292");

  // Fretting fingers wrapping around the neck.
  path("M 352 272 Q 352 262 359 256 L 373 245 Q 377 243 379 248 L 372 257 L 381 252 Q 386 252 385 257 L 378 263 Q 382 263 381 268 L 369 279 Q 361 282 352 272 Z",
    linear(354,258,377,276,[[0,"#d4a084"],[.5,"#be876f"],[1,"#885c54"]]));
  path("M 362 262 L 372 252 M 365 268 L 377 257 M 368 273 L 377 265",null,"#805447",1.2);
  line(359,260,365,254,"#edb79a",1);

  // Front arm, wrist bands, and the moving strumming hand.
  path("M 178 241 Q 174 253 172 272 Q 168 289 178 301 L 224 328 L 236 312 L 197 284 Q 198 268 199 253 Z",
    linear(173,266,224,305,[[0,"#815a57"],[.25,"#c48d77"],[.55,"#d49e83"],[.8,"#b78270"],[1,"#86594f"]]));
  path("M 174 274 Q 170 287 181 296 L 219 318",null,"rgba(244,183,151,.45)",2);
  path("M 174 242 Q 185 250 200 252 L 202 244 L 179 235 Z","#292633");
  path("M 214 306 L 228 314 L 222 325 L 208 316 Z","#121c24");
  path("M 218 308 L 222 310 L 216 322 L 212 319 Z","#e14e87");
  path("M 223 311 L 227 314 L 221 325 L 217 323 Z","#72c2b6");
  path("M 227 313 L 232 316 L 225 328 L 221 325 Z","#e8a949");
  path("M 232 314 Q 241 314 247 322 L 258 336 Q 261 340 257 342 Q 254 343 250 338 L 243 331 L 250 345 Q 249 349 245 346 L 235 334 Q 240 346 235 346 L 224 331 Q 221 326 227 319 Z",
    linear(226,318,252,343,[[0,"#dba78b"],[.5,"#c38c73"],[1,"#926052"]]));
  path("M 236 324 L 250 338 M 232 328 L 244 343",null,"rgba(112,68,56,.55)",.8);
  path("M 243 321 L 251 325 L 247 330 Z","#ddd1ad");

  // Vocal microphone and boom: strong foreground detail.
  line(316,156,338,512,"#090d13",5);
  line(315,156,337,512,"#68666f",1.1);
  line(300,145,320,158,"#14151c",5);
  line(301,144,320,157,"#76737e",1);
  c.save(); c.translate(287,142); c.rotate(.07);
  path("M -9 -5 Q -14 -4 -14 0 Q -14 5 -9 6 L 6 6 L 10 3 L 31 3 L 31 -3 L 10 -3 L 6 -6 Z",
    linear(0,-6,0,6,[[0,"#96949a"],[.27,"#55545d"],[.65,"#23252d"],[1,"#080d16"]]),"#161a23",.6);
  for(let x=-10;x<7;x+=2) line(x,-4,x,4,"rgba(190,188,191,.4)",.5);
  for(let y=-3;y<=3;y+=2) line(-10,y,7,y,"rgba(12,15,22,.7)",.5);
  c.restore();
  path("M 316 146 Q 327 170 323 199 Q 317 236 331 277 L 350 507",null,"#0b0d14",1.5);
  ellipse(321,157,4,4,"#272b35");
  ellipse(320,156,1.2,1.2,"#a6a0a4");

  // Floor monitor and an out-of-focus audience edge.
  path("M 4 484 L 72 462 L 112 485 L 112 512 L 0 512 Z","#090b11","#252734",1);
  path("M 9 485 L 72 467 L 102 486 L 36 505 Z","#171a23");
  for(let i=0;i<45;i++){
    const x=12+rnd()*84,y=482+rnd()*22;
    line(x,y,x+2,y,"rgba(102,104,120,.14)",.6);
  }
  c.save(); c.filter="blur(4px)";
  ellipse(467,510,38,29,"#020309");
  ellipse(126,526,30,27,"#020309");
  c.restore();

  // Optical bloom, vignette and high-ISO grain.
  glow(93,118,128,"rgba(83,123,199,.07)");
  const vignette=c.createRadialGradient(256,255,140,256,255,360);
  vignette.addColorStop(0,"transparent");
  vignette.addColorStop(.7,"rgba(1,4,12,.09)");
  vignette.addColorStop(1,"rgba(0,2,8,.66)");
  c.fillStyle=vignette; c.fillRect(0,0,512,512);

  c.save(); c.setTransform(1,0,0,1,0,0);
  const image=c.getImageData(0,0,1024,1024), p=image.data;
  for(let i=0;i<p.length;i+=4){
    const n=(rnd()+rnd()+rnd()-1.5)*8;
    p[i]=Math.max(0,Math.min(255,p[i]+n));
    p[i+1]=Math.max(0,Math.min(255,p[i+1]+n*.9));
    p[i+2]=Math.max(0,Math.min(255,p[i+2]+n*1.1));
  }
  c.putImageData(image,0,0); c.restore();
}