async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = `
    width:512px;height:512px;position:relative;overflow:hidden;
    background:#f7f7f5;
  `;

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", NS);

  const defs = document.createElementNS(NS, "defs");
  defs.innerHTML = `
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="1" stop-color="#f5f5f3"/>
    </linearGradient>
    <linearGradient id="bench" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d4d5d3"/>
      <stop offset="1" stop-color="#c6c8c6"/>
    </linearGradient>
    <linearGradient id="tray" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9da19f"/>
      <stop offset="1" stop-color="#7f8583"/>
    </linearGradient>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
      <feGaussianBlur stdDeviation="4"/>
    </filter>
    <filter id="softShadow" x="-30%" y="-30%" width="160%" height="180%">
      <feGaussianBlur stdDeviation="1.8"/>
    </filter>
  `;
  svg.appendChild(defs);

  function el(tag, attrs = {}) {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    svg.appendChild(n);
    return n;
  }

  el("rect", {x:0, y:0, width:512, height:512, fill:"url(#wall)"});
  el("rect", {x:0, y:286, width:512, height:226, fill:"url(#bench)"});
  el("rect", {x:0, y:284, width:512, height:3, fill:"#b9bcba"});

  el("rect", {
    x:25, y:29, width:462, height:235, rx:2,
    fill:"#aeb1af", opacity:"0.35", filter:"url(#shadow)"
  });
  el("rect", {
    x:24, y:22, width:464, height:237, rx:2,
    fill:"#fcfcfb", stroke:"#d0d2d0", "stroke-width":"1.5"
  });
  el("rect", {
    x:29, y:27, width:454, height:227, rx:1,
    fill:"none", stroke:"#e7e8e6", "stroke-width":"1"
  });

  el("rect", {
    x:28, y:327, width:456, height:147, rx:5,
    fill:"#767b79", opacity:"0.42", filter:"url(#shadow)"
  });
  el("rect", {
    x:25, y:317, width:462, height:153, rx:5,
    fill:"url(#tray)", stroke:"#707573", "stroke-width":"1.5"
  });
  el("rect", {
    x:34, y:327, width:444, height:132, rx:3,
    fill:"#aeb2b0", stroke:"#737876", "stroke-width":"2"
  });
  el("rect", {
    x:38, y:331, width:436, height:124, rx:2,
    fill:"#b9bcba", stroke:"#c9ccca", "stroke-width":"1"
  });

  let seed = 918273645;
  function rnd() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function points(count, x0, y0, x1, y1, minDist) {
    const out = [];
    let tries = 0;
    while (out.length < count && tries++ < 200000) {
      const p = {x:x0 + rnd() * (x1-x0), y:y0 + rnd() * (y1-y0)};
      if (out.every(q => Math.hypot(p.x-q.x, p.y-q.y) >= minDist)) out.push(p);
    }
    return out;
  }

  const reds = points(12, 57, 347, 455, 440, 30);
  for (const p of reds) {
    el("ellipse", {
      cx:p.x+1.2, cy:p.y+2.2, rx:12.5, ry:10.8,
      fill:"#666b69", opacity:"0.28", filter:"url(#softShadow)"
    });
    el("circle", {cx:p.x, cy:p.y, r:12, fill:"#d72927"});
  }

  const greens = points(48, 43, 43, 469, 238, 20);
  for (const p of greens) {
    el("circle", {
      cx:p.x+0.8, cy:p.y+1.5, r:7.8,
      fill:"#8c918f", opacity:"0.26", filter:"url(#softShadow)"
    });
    el("circle", {cx:p.x, cy:p.y, r:7, fill:"#35a968"});
  }

  stage.appendChild(svg);
}