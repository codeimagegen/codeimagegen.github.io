async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#d9eff7;";
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");

  const el = (tag, attrs = {}, parent = svg) => {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    parent.appendChild(n);
    return n;
  };

  const defs = el("defs");
  const grad = (id, x1, y1, x2, y2, stops) => {
    const g = el("linearGradient", { id, x1, y1, x2, y2 });
    stops.forEach(s => el("stop", { offset: s[0], "stop-color": s[1], "stop-opacity": s[2] ?? 1 }, g));
  };
  grad("sky", "0", "0", "0", "1", [["0", "#79cbe8"], ["0.62", "#d9f1ed"], ["1", "#f8dfaf"]]);
  grad("grass", "0", "0", "0", "1", [["0", "#9bc65d"], ["1", "#3d7040"]]);
  grad("mane", "0", "0", "1", "1", [["0", "#6b321d"], ["0.45", "#b76429"], ["1", "#3e2018"]]);
  grad("lion", "0", "0", "1", "1", [["0", "#e9a74e"], ["0.5", "#c8752d"], ["1", "#8d461f"]]);
  grad("lionLight", "0", "0", "1", "1", [["0", "#f4c16c"], ["1", "#b96828"]]);
  grad("dog", "0", "0", "1", "1", [["0", "#f0d79b"], ["0.5", "#bd8249"], ["1", "#68402b"]]);
  grad("fur", "0", "0", "1", "1", [["0", "#fff2c4"], ["1", "#d9954f"]]);
  const shadow = el("filter", { id: "shadow", x: "-30%", y: "-30%", width: "160%", height: "180%" });
  el("feGaussianBlur", { in: "SourceAlpha", stdDeviation: "5" }, shadow);
  el("feOffset", { dx: "2", dy: "7", result: "o" }, shadow);
  el("feComponentTransfer", {}, shadow).appendChild(document.createElementNS(NS, "feFuncA"));
  const blur = el("filter", { id: "soft", x: "-30%", y: "-30%", width: "160%", height: "160%" });
  el("feGaussianBlur", { stdDeviation: "10" }, blur);
  const sparkle = el("filter", { id: "glow", x: "-100%", y: "-100%", width: "300%", height: "300%" });
  el("feGaussianBlur", { stdDeviation: "2", result: "b" }, sparkle);
  el("feMerge", {}, sparkle);
  const merge = sparkle.lastChild;
  el("feMergeNode", { in: "b" }, merge);
  el("feMergeNode", { in: "SourceGraphic" }, merge);

  el("rect", { width: 512, height: 512, fill: "url(#sky)" });
  el("circle", { cx: 82, cy: 88, r: 47, fill: "#fff7c5", opacity: ".52", filter: "url(#soft)" });
  el("path", { d: "M0 288 Q75 250 145 281 T285 272 T430 270 T512 254 L512 512 L0 512Z", fill: "url(#grass)" });
  el("path", { d: "M0 330 Q92 298 186 323 T360 310 T512 319 L512 512 L0 512Z", fill: "#5c9349", opacity: ".72" });
  el("ellipse", { cx: 276, cy: 371, rx: 142, ry: 22, fill: "#315d37", opacity: ".22", filter: "url(#blur)" });
  for (let i = 0; i < 120; i++) {
    const x = (i * 47) % 520, y = 306 + ((i * 31) % 135);
    el("path", { d: `M${x} ${y + 13} q${(i % 3) - 1} -10 ${(i % 5) - 2} -17`, stroke: i % 2 ? "#397543" : "#79aa50", "stroke-width": 1.5, fill: "none", opacity: ".7" });
  }

  // airborne lion tail
  el("path", { d: "M137 177 C91 145 76 105 99 77 C116 57 143 70 132 91 C125 105 110 104 105 115 C97 133 120 153 157 158", fill: "none", stroke: "#a85c27", "stroke-width": 12, "stroke-linecap": "round" });
  el("path", { d: "M102 78 C92 66 81 67 76 76 C89 76 94 82 98 92", fill: "none", stroke: "#44251a", "stroke-width": 8, "stroke-linecap": "round" });

  // lion rear legs
  el("path", { d: "M161 220 C145 246 126 269 101 276 C91 279 84 273 90 264 C108 243 119 222 127 193", fill: "url(#lion)", stroke: "#6d351e", "stroke-width": 3 });
  el("path", { d: "M202 218 C192 249 187 274 164 286 C155 291 146 285 151 276 C166 254 164 231 164 206", fill: "url(#lion)", stroke: "#6d351e", "stroke-width": 3 });
  el("path", { d: "M88 263 q15 -5 27 5 q-10 12 -25 7 q-8 -4 -2 -12", fill: "#4a2a1c" });
  el("path", { d: "M151 275 q14 -7 26 2 q-8 12 -23 10 q-8 -4 -3 -12", fill: "#4a2a1c" });

  // lion body
  el("path", { d: "M125 147 C146 119 203 111 253 128 C286 139 301 167 287 193 C271 222 229 237 181 226 C142 217 111 185 125 147Z", fill: "url(#lion)", stroke: "#69351e", "stroke-width": 4 });
  el("path", { d: "M158 145 C180 132 226 136 253 151 C267 159 270 177 261 188 C233 205 193 205 164 190 C149 179 143 160 158 145Z", fill: "url(#lionLight)", opacity: ".72" });

  // lion mane
  el("path", { d: "M264 119 C286 99 315 102 335 119 C354 135 354 164 343 184 C333 202 308 213 284 204 C260 195 247 173 251 148 C253 137 257 126 264 119Z", fill: "url(#mane)", stroke: "#4d2619", "stroke-width": 4 });
  // mane locks
  [[268,119,285,104],[279,116,292,96],[293,116,313,101],[307,122,333,111],[320,133,349,128],[326,150,354,150],[323,169,350,178],[311,185,333,199],[294,193,307,214],[276,186,275,210],[262,170,244,183],[257,148,239,151],[258,132,241,122]].forEach(a => el("path", { d: `M${a[0]} ${a[1]} Q${a[2]} ${a[3]} ${a[0]+(a[2]-a[0])*1.45} ${a[1]+(a[3]-a[1])*1.35}`, fill: "none", stroke: "#6a321d", "stroke-width": 5, "stroke-linecap": "round" }));

  // lion face and muzzle
  el("path", { d: "M287 127 C311 120 333 131 339 151 C344 169 334 185 316 189 C297 193 281 180 279 160 C278 147 278 135 287 127Z", fill: "url(#lionLight)", stroke: "#69351e", "stroke-width": 3 });
  el("ellipse", { cx: 322, cy: 168, rx: 16, ry: 11, fill: "#e4ae6b" });
  el("ellipse", { cx: 325, cy: 166, rx: 5, ry: 4, fill: "#321c17" });
  el("path", { d: "M326 171 Q321 177 314 174 M327 171 Q333 177 339 173", fill: "none", stroke: "#522719", "stroke-width": 2 });
  el("ellipse", { cx: 311, cy: 145, rx: 4, ry: 6, fill: "#1e1812" });
  el("circle", { cx: 312, cy: 143, r: 1.5, fill: "#fff" });
  el("path", { d: "M289 137 Q302 126 314 134", fill: "none", stroke: "#4d2518", "stroke-width": 5, "stroke-linecap": "round" });
  // whiskers
  [[316,169,286,162],[316,172,283,173],[317,175,290,185]].forEach(a => el("path", { d:`M${a[0]} ${a[1]} Q${(a[0]+a[2])/2} ${a[1]-2} ${a[2]} ${a[3]}`, stroke:"#f4e0b2","stroke-width":1.3,fill:"none" }));

  // forward paws over dog
  el("path", { d: "M270 203 C290 210 316 224 333 241 C340 248 337 257 327 257 C307 252 288 239 263 227", fill: "url(#lionLight)", stroke: "#6d351e", "stroke-width": 3 });
  el("path", { d: "M243 215 C259 224 274 243 286 256 C292 263 286 270 277 267 C257 258 241 243 225 230", fill: "url(#lion)", stroke: "#6d351e", "stroke-width": 3 });
  el("path", { d: "M326 244 q9 1 13 8 q-8 8 -17 1 M276 258 q10 0 15 7 q-9 8 -18 1", fill: "none", stroke: "#6d351e", "stroke-width": 3 });

  // dog shadow and body
  el("ellipse", { cx: 286, cy: 421, rx: 87, ry: 14, fill: "#27492d", opacity: ".3" });
  el("path", { d: "M225 347 C239 322 276 313 316 323 C348 331 366 357 356 382 C345 406 306 418 268 410 C234 403 213 376 225 347Z", fill: "url(#dog)", stroke: "#603d2c", "stroke-width": 4 });
  el("path", { d: "M251 340 Q273 326 299 332 Q316 343 305 362 Q287 382 257 373 Q239 363 251 340Z", fill: "url(#fur)" });
  // dog head
  el("path", { d: "M292 337 C300 310 325 292 354 298 C380 303 395 323 388 345 C382 366 361 379 337 373 C311 367 288 356 292 337Z", fill: "url(#dog)", stroke: "#603d2c", "stroke-width": 4 });
  // ears
  el("path", { d: "M313 311 Q290 283 303 270 Q326 276 339 301Z", fill: "#6d3f2b", stroke: "#4f3025", "stroke-width": 3 });
  el("path", { d: "M362 302 Q384 277 397 293 Q397 316 379 329Z", fill: "#6d3f2b", stroke: "#4f3025", "stroke-width": 3 });
  el("path", { d: "M312 295 Q304 282 307 279 Q321 286 330 300", fill: "#d99a68" });
  // dog muzzle
  el("ellipse", { cx: 365, cy: 344, rx: 22, ry: 15, fill: "#f2d49d" });
  el("ellipse", { cx: 379, cy: 340, rx: 7, ry: 5, fill: "#2b211d" });
  el("path", { d: "M376 346 Q367 355 357 351 M376 346 Q383 354 390 350", fill: "none", stroke: "#4b2b22", "stroke-width": 2 });
  el("ellipse", { cx: 351, cy: 323, rx: 5, ry: 7, fill: "#211b17" });
  el("circle", { cx: 352, cy: 321, r: 2, fill: "#fff" });
  // legs
  el("path", { d: "M244 380 Q235 410 242 431 Q248 440 258 432 Q264 415 267 390 M319 390 Q322 416 316 434 Q322 443 332 435 Q340 411 337 380", fill: "url(#dog)", stroke: "#603d2c", "stroke-width": 4, "stroke-linecap": "round" });
  el("path", { d: "M242 431 q9 -7 17 0 q-7 11 -18 4 M316 434 q10 -7 18 0 q-7 11 -19 4", fill: "#4b3025" });
  // collar
  el("path", { d: "M313 357 Q335 371 361 363", fill: "none", stroke: "#4c9eaa", "stroke-width": 6 });
  el("circle", { cx: 340, cy: 370, r: 6, fill: "#f5ca4d", stroke: "#9b6928", "stroke-width": 2 });

  // sparkling aura around dog
  const stars = [[197,320,8],[213,376,5],[204,405,4],[224,426,7],[276,306,6],[296,300,4],[322,425,6],[355,391,5],[389,372,7],[399,319,5],[371,282,4],[246,292,3],[344,414,3]];
  stars.forEach(([x,y,r], i) => {
    el("path", { d:`M${x} ${y-r} L${x+r*.35} ${y-r*.35} L${x+r} ${y} L${x+r*.35} ${y+r*.35} L${x} ${y+r} L${x-r*.35} ${y+r*.35} L${x-r} ${y} L${x-r*.35} ${y-r*.35}Z`, fill: i%2 ? "#fff7a8" : "#ffffff", filter:"url(#glow)", opacity: ".95" });
  });
  for (let i=0;i<20;i++) {
    const x=190+(i*37)%210, y=290+(i*53)%145;
    el("circle",{cx:x,cy:y,r:(i%3)+1,fill:"#fffbd0",opacity:".8",filter:"url(#glow)"});
  }

  stage.appendChild(svg);
}