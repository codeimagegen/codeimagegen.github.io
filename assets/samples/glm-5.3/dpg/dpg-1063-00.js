async function render(stage) {
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#f5f5f5;";
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("width", 512);
  svg.setAttribute("height", 512);
  svg.setAttribute("viewBox", "0 0 512 512");
  stage.appendChild(svg);

  const add = (tag, attrs, parent = svg) => {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    parent.appendChild(el);
    return el;
  };

  // ---- defs: gradients & filters ----
  const defs = add("defs", {});
  const mkGrad = (id, stops, x1=0, y1=0, x2=1, y2=0) => {
    const g = document.createElementNS(NS, "linearGradient");
    g.id = id; [g.x1,g.y1,g.x2,g.y2]=[x1,y1,x2,y2].map(String);
    stops.forEach(([o,c]) => {
      const s = document.createElementNS(NS, "stop");
      s.setAttribute("offset", o); s.setAttribute("stop-color", c);
      g.appendChild(s);
    });
    defs.appendChild(g);
  };
  mkGrad("wall", [["0%","#ffffff"],["60%","#f4f3f1"],["100%","#e6e4e0"]], 0,0,0,1);
  mkGrad("floor", [["0%","#c9c9c9"],["50%","#b8b8b8"],["100%","#a6a6a6"]], 0,0,0,1);
  mkGrad("tub", [["0%","#ffffff"],["45%","#fdfdfd"],["60%","#e0e0e0"],["100%","#c9c9c9"]], 0,0,0,1);
  mkGrad("tubIn", [["0%","#e8e8e8"],["50%","#ffffff"],["100%","#dcdcdc"]], 0,0,0,1);
  mkGrad("chrome", [["0%","#eef2f5"],["25%","#c7d2da"],["50%","#ffffff"],["75%","#9aa8b2"],["100%","#dfe7ec"]], 0,0,0,1);
  mkGrad("light", [["0%","rgba(255,255,250,0.55)"],["60%","rgba(255,255,250,0.18)"],["100%","rgba(255,255,250,0)"]]);
  mkGrad("sink", [["0%","#ffffff"],["40%","#fafafa"],["70%","#e2e2e2"],["100%","#c5c5c5"]], 0,0,0,1);
  mkGrad("shadow", [["0%","rgba(60,60,60,0.30)"],["100%","rgba(60,60,60,0)"]], 0,0,0,1);

  const blur = document.createElementNS(NS, "filter");
  blur.id = "soft"; blur.setAttribute("stdDeviation", 3);
  defs.appendChild(blur);
  const blur2 = document.createElementNS(NS, "filter");
  blur2.id = "soft6"; blur2.setAttribute("stdDeviation", 6);
  defs.appendChild(blur2);

  // ---- back wall ----
  add("rect", { x:0, y:0, width:512, height:400, fill:"url(#wall)" });

  // wainscot / panel line
  add("rect", { x:0, y:396, width:512, height:8, fill:"#dcdad6" });
  add("rect", { x:0, y:404, width:512, height:4, fill:"#f0efec" });

  // ---- floor ----
  const floor = add("rect", { x:0, y:404, width:512, height:108, fill:"url(#floor)" });
  // floor tile pattern (perspective-ish diamonds, subtle grey)
  const fp = document.createElementNS(NS, "pattern");
  fp.id = "tiles"; fp.setAttribute("width", 64); fp.setAttribute("height", 32);
  fp.setAttribute("patternUnits", "userSpaceOnUse");
  const pg = add("g", {}, fp);
  add("rect", { x:0, y:0, width:64, height:32, fill:"none" }, pg);
  add("path", { d:"M0 16 L32 0 L64 16 L32 32 Z", fill:"none", stroke:"#9c9c9c", "stroke-width":1.2 }, pg);
  add("path", { d:"M0 16 L32 0 L64 16 L32 32 Z", fill:"#bdbdbd", opacity:0.5 }, pg);
  add("line", { x1:32, y1:0, x2:32, y2:32, stroke:"#a8a8a8", "stroke-width":0.6 }, pg);
  defs.appendChild(fp);
  floor.setAttribute("fill", "url(#tiles)");
  add("rect", { x:0, y:404, width:512, height:108, fill:"url(#floor)", opacity:0.55 });

  // wall-floor junction shadow
  add("rect", { x:0, y:400, width:512, height:10, fill:"rgba(80,80,80,0.25)", filter:"url(#soft)" });

  // ---- window with natural light ----
  add("rect", { x:396, y:40, width:100, height:150, fill:"#dfe9f2" });
  add("rect", { x:402, y:46, width:88, height:138, fill:"url(#sky)", rx:2 });
  mkGrad("sky", [["0%","#dff0ff"],["45%","#f4fbff"],["70%","#ffffff"],["100%","#ffffff"]], 0,0,0,1);
  const win = add("rect", { x:402, y:46, width:88, height:138, fill:"#eaf6ff" });
  win.setAttribute("fill", "url(#sky)");
  // window frame
  add("rect", { x:396, y:40, width:100, height:150, fill:"none", stroke:"#ffffff", "stroke-width":8 });
  add("rect", { x:396, y:40, width:100, height:150, fill:"none", stroke:"#cfd6da", "stroke-width":1 });
  add("line", { x1:446, y1:42, x2:446, y2:188, stroke:"#ffffff", "stroke-width":6 });
  add("line", { x1:398, y1:114, x2:494, y2:114, stroke:"#ffffff", "stroke-width":6 });
  add("line", { x1:446, y1:42, x2:446, y2:188, stroke:"#d3dade", "stroke-width":1 });
  add("line", { x1:398, y1:114, x2:494, y2:114, stroke:"#d3dade", "stroke-width":1 });
  // light beam
  add("path", { d:"M400 42 L300 404 L60 404 L404 42 Z", fill:"url(#light)" });

  // ---- wall decor: minimalist framed art ----
  function frame(x, y, w, h) {
    add("rect", { x, y, width:w, height:h, fill:"#ffffff", stroke:"#e5e5e2", "stroke-width":2 });
    add("rect", { x:x+6, y:y+6, width:w-12, height:h-12, fill:"#f6f6f4" });
  }
  frame(60, 60, 90, 120);
  // abstract minimal art: single arc
  add("path", { d:"M84 150 Q105 96 126 150", fill:"none", stroke:"#b9c4c9", "stroke-width":3, "stroke-linecap":"round" });
  add("circle", { cx:105, cy:170, r:6, fill:"#d9dde0" });

  frame(170, 70, 80, 80);
  add("line", { x1:186, y1:130, x2:234, y2:90, stroke:"#c3ccd1", "stroke-width":3, "stroke-linecap":"round" });

  // ---- freestanding tub (left-center) ----
  const tubG = add("g", {});
  // floor shadow under tub
  add("ellipse", { cx:170, cy:452, rx:130, ry:18, fill:"rgba(70,70,70,0.28)", filter:"url(#soft6)" }, tubG);
  // tub outer body
  add("path", {
    d:"M70 300 C70 380, 110 430, 170 432 C230 430, 270 380, 270 300 L70 300 Z",
    fill:"url(#tub)", stroke:"#d8d8d8", "stroke-width":1.5
  }, tubG);
  add("path", { d:"M70 300 C70 380, 110 430, 170 432", fill:"none", stroke:"rgba(120,120,120,0.35)", "stroke-width":2 }, tubG);
  // rim
  add("rect", { x:62, y:292, width:216, height:14, rx:7, fill:"url(#tubIn)", stroke:"#d0d0d0", "stroke-width":1 }, tubG);
  // inner water/interior
  add("ellipse", { cx:170, cy:300, rx:100, ry:9, fill:"#e9ecec" }, tubG);
  add("ellipse", { cx:170, cy:300, rx:92, ry:7, fill:"#f4f7f8" }, tubG);
  // subtle highlight on tub flank
  add("path", { d:"M92 312 C92 368, 118 410, 152 424 C130 408, 108 370, 106 312 Z", fill:"rgba(255,255,255,0.7)" }, tubG);
  // chrome floor tap beside tub
  add("rect", { x:282, y:352, width:8, height:96, rx:3, fill:"url(#chrome)" }, tubG);
  add("rect", { x:262, y:344, width:34, height:10, rx:5, fill:"url(#chrome)" }, tubG);
  add("rect", { x:260, y:348, width:8, height:8, rx:2, fill:"#b8c4cb" }, tubG);
  add("path", { d:"M262 352 L266 360 L266 446 L262 446 Z", fill:"#cdd7dd" }, tubG);
  add("circle", { cx:286, cy:352, r:5, fill:"url(#chrome)" }, tubG);
  add("ellipse", { cx:286, cy:448, rx:16, ry:5, fill:"rgba(70,70,70,0.25)", filter:"url(#soft)" }, tubG);
  // water drop
  add("ellipse", { cx:266, cy:468, rx:2, ry:3, fill:"#cfe6ef" }, tubG);

  // ---- sink (right side, freestanding pedestal) ----
  const sinkG = add("g", {});
  add("ellipse", { cx:392, cy:452, rx:78, ry:14, fill:"rgba(70,70,70,0.25)", filter:"url(#soft6)" }, sinkG);
  // pedestal
  add("path", { d:"M362 340 L362 448 L422 448 L422 340 C422 348, 412 352, 392 352 C372 352, 362 348, 362 340 Z", fill:"url(#sink)" }, sinkG);
  add("path", { d:"M366 344 L366 444 L392 444 L392 348 Z", fill:"rgba(255,255,255,0.65)" }, sinkG);
  // basin bowl
  add("path", { d:"M312 330 C312 356, 348 372, 392 372 C436 372, 472 356, 472 330 Z", fill:"url(#sink)" }, sinkG);
  add("path", { d:"M312 330 C312 356, 348 372, 392 372 C436 372, 472 356, 472 330 L472 322 L312 322 Z", fill:"url(#sink)", stroke:"#d5d5d5", "stroke-width":1.5 }, sinkG);
  // rim highlight
  add("rect", { x:310, y:316, width:164, height:10, rx:5, fill:"url(#tubIn)", stroke:"#d0d0d0" }, sinkG);
  add("ellipse", { cx:392, cy:322, rx:78, ry:7, fill:"#e9ecee" }, sinkG);
  add("ellipse", { cx:392, cy:322, rx:70, ry:5.5, fill:"#f4f7f8" }, sinkG);
  // basin highlight
  add("path", { d:"M322 330 C326 346, 344 358, 360 362 C346 352, 334 342, 330 330 Z", fill:"rgba(255,255,255,0.7)" }, sinkG);

  // wall-mounted chrome tap above sink
  add("rect", { x:382, y:280, width:20, height:34, rx:6, fill:"url(#chrome)" }, sinkG);
  add("rect", { x:372, y:276, width:40, height:10, rx:5, fill:"url(#chrome)" }, sinkG);
  add("rect", { x:388, y:296, width:8, height:22, rx:4, fill:"#aebac2" }, sinkG);
  add("path", { d:"M392 318 C392 318, 390 320, 392 320", stroke:"#cfe6ef", "stroke-width":2, fill:"none" }, sinkG);

  // ---- towel rack + towel ----
  add("rect", { x:290, y:210, width:90, height:6, rx:3, fill:"url(#chrome)" });
  add("path", { d:"M300 216 L300 286 L352 286 L352 216 Z", fill:"#f2f0ec", stroke:"#e2e0db", "stroke-width":1 });
  add("path", { d:"M300 216 L300 222 L352 222 L352 216 Z", fill:"#e6e3de" });
  add("line", { x1:312, y1:228, x2:312, y2:282, stroke:"#e4e1dc", "stroke-width":2 });
  add("line", { x1:340, y1:228, x2:340, y2:282, stroke:"#e4e1dc", "stroke-width":2 });

  // ---- shelf with minimal items ----
  add("rect", { x:60, y:210, width:110, height:7, rx:2, fill:"url(#chrome)" });
  add("rect", { x:60, y:216, width:110, height:3, fill:"#b9c4cb" });
  add("rect", { x:76, y:178, width:18, height:32, rx:6, fill:"#dde5e8", stroke:"#cdd6d9" });
  add("rect", { x:104, y:186, width:14, height:24, rx:5, fill:"#e7eaec", stroke:"#d6dbdd" });
  add("ellipse", { cx:142, cy:206, rx:14, ry:5, fill:"#dfe4e6" });

  // ---- soft ambient light overlay ----
  add("rect", { x:0, y:0, width:512, height:512, fill:"url(#light)", opacity:0.5, style:"mix-blend-mode:screen" });

  // gentle vignette
  mkGrad("vig", [["0%","rgba(0,0,0,0)"],["78%","rgba(0,0,0,0)"],["100%","rgba(40,40,40,0.18)"]], 0.5,0,0.5,1);
  const rad = document.createElementNS(NS, "radialGradient");
  rad.id = "vig"; rad.cx = "0.5"; rad.cy = "0.45"; rad.r = "0.75";
  [["0%","rgba(0,0,0,0)"],["70%","rgba(0,0,0,0)"],["100%","rgba(50,50,50,0.22)"]].forEach(([o,c])=>{
    const s=document.createElementNS(NS,"stop"); s.setAttribute("offset",o); s.setAttribute("stop-color",c); rad.appendChild(s);
  });
  defs.appendChild(rad);
  add("rect", { x:0, y:0, width:512, height:512, fill:"url(#vig)" });

  return stage;
}