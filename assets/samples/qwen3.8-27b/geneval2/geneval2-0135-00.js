async function render(stage) {
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.width = '512px';
  stage.style.height = '512px';

  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', '512');
  svg.setAttribute('height', '512');
  svg.setAttribute('viewBox', '0 0 512 512');
  svg.style.position = 'absolute';
  svg.style.top = '0';
  svg.style.left = '0';

  const defs = document.createElementNS(ns, 'defs');
  svg.appendChild(defs);

  // background gradient
  const bg = document.createElementNS(ns, 'linearGradient');
  bg.id = 'bg';
  bg.setAttribute('x1', '0'); bg.setAttribute('y1', '0');
  bg.setAttribute('x2', '0'); bg.setAttribute('y2', '1');
  const s1 = document.createElementNS(ns, 'stop');
  s1.setAttribute('offset', '0%'); s1.setAttribute('stop-color', '#cfe8f5');
  const s2 = document.createElementNS(ns, 'stop');
  s2.setAttribute('offset', '100%'); s2.setAttribute('stop-color', '#8ec5d6');
  bg.appendChild(s1); bg.appendChild(s2);
  defs.appendChild(bg);

  // lion body gradient
  const bodyG = document.createElementNS(ns, 'radialGradient');
  bodyG.id = 'lionBody';
  bodyG.setAttribute('cx', '50%'); bodyG.setAttribute('cy', '40%');
  bodyG.setAttribute('r', '70%');
  const b1 = document.createElementNS(ns, 'stop'); b1.setAttribute('offset','0%'); b1.setAttribute('stop-color','#d9a35b');
  const b2 = document.createElementNS(ns, 'stop'); b2.setAttribute('offset','100%'); b2.setAttribute('stop-color','#a06b2e');
  bodyG.appendChild(b1); bodyG.appendChild(b2);
  defs.appendChild(bodyG);

  // mane gradient
  const maneG = document.createElementNS(ns, 'radialGradient');
  maneG.id = 'mane';
  maneG.setAttribute('cx','50%'); maneG.setAttribute('cy','45%');
  maneG.setAttribute('r','60%');
  const m1 = document.createElementNS(ns, 'stop'); m1.setAttribute('offset','0%'); m1.setAttribute('stop-color','#9e5a24');
  const m2 = document.createElementNS(ns, 'stop'); m2.setAttribute('offset','100%'); m2.setAttribute('stop-color','#5c2e10');
  maneG.appendChild(m1); maneG.appendChild(m2);
  defs.appendChild(maneG);

  const bgRect = document.createElementNS(ns, 'rect');
  bgRect.setAttribute('x','0'); bgRect.setAttribute('y','0');
  bgRect.setAttribute('width','512'); bgRect.setAttribute('height','512');
  bgRect.setAttribute('fill','url(#bg)');
  svg.appendChild(bgRect);

  // floor
  const floor = document.createElementNS(ns, 'rect');
  floor.setAttribute('x','0'); floor.setAttribute('y','330');
  floor.setAttribute('width','512'); floor.setAttribute('height','182');
  floor.setAttribute('fill','#6a4a2f');
  svg.appendChild(floor);
  // floor shading
  const floorShade = document.createElementNS(ns, 'rect');
  floorShade.setAttribute('x','0'); floorShade.setAttribute('y','330');
  floorShade.setAttribute('width','512'); floorShade.setAttribute('height','182');
  floorShade.setAttribute('fill','rgba(0,0,0,0.18)');
  svg.appendChild(floorShade);
  // floor boards
  for (let i = 0; i < 8; i++) {
    const line = document.createElementNS(ns, 'line');
    line.setAttribute('x1','0'); line.setAttribute('x2','512');
    const y = 330 + i * 24;
    line.setAttribute('y1', y); line.setAttribute('y2', y);
    line.setAttribute('stroke','rgba(0,0,0,0.25)'); line.setAttribute('stroke-width','2');
    svg.appendChild(line);
  }

  function makeStripedChair(cx, cy, w, h, colorA, colorB) {
    const g = document.createElementNS(ns, 'g');
    // shadow
    const sh = document.createElementNS(ns, 'ellipse');
    sh.setAttribute('cx', cx); sh.setAttribute('cy', cy + h * 0.48);
    sh.setAttribute('rx', w * 0.62); sh.setAttribute('ry', h * 0.1);
    sh.setAttribute('fill','rgba(0,0,0,0.28)');
    g.appendChild(sh);

    // back legs
    const backLeg = document.createElementNS(ns, 'rect');
    backLeg.setAttribute('x', cx - w * 0.35);
    backLeg.setAttribute('y', cy - h * 0.35);
    backLeg.setAttribute('width', w * 0.08);
    backLeg.setAttribute('height', h * 0.83);
    backLeg.setAttribute('fill', '#3a2a1a');
    g.appendChild(backLeg);
    const backLeg2 = document.createElementNS(ns, 'rect');
    backLeg2.setAttribute('x', cx + w * 0.27);
    backLeg2.setAttribute('y', cy - h * 0.35);
    backLeg2.setAttribute('width', w * 0.08);
    backLeg2.setAttribute('height', h * 0.83);
    backLeg2.setAttribute('fill', '#3a2a1a');
    g.appendChild(backLeg2);

    // backrest
    const back = document.createElementNS(ns, 'rect');
    back.setAttribute('x', cx - w * 0.42);
    back.setAttribute('y', cy - h * 0.55);
    back.setAttribute('width', w * 0.84);
    back.setAttribute('height', h * 0.55);
    back.setAttribute('rx', w * 0.06);
    back.setAttribute('fill', colorA);
    g.appendChild(back);
    // backrest stripes
    const stripesB = 6;
    for (let i = 0; i < stripesB; i++) {
      if (i % 2 === 1) {
        const st = document.createElementNS(ns, 'rect');
        const sw = (w * 0.84) / stripesB;
        st.setAttribute('x', cx - w * 0.42 + i * sw);
        st.setAttribute('y', cy - h * 0.55);
        st.setAttribute('width', sw);
        st.setAttribute('height', h * 0.55);
        st.setAttribute('fill', colorB);
        g.appendChild(st);
      }
    }
    // backrest top cap
    const cap = document.createElementNS(ns, 'rect');
    cap.setAttribute('x', cx - w * 0.45);
    cap.setAttribute('y', cy - h * 0.58);
    cap.setAttribute('width', w * 0.9);
    cap.setAttribute('height', h * 0.05);
    cap.setAttribute('rx', w * 0.03);
    cap.setAttribute('fill', '#5a3e22');
    g.appendChild(cap);

    // seat
    const seat = document.createElementNS(ns, 'rect');
    seat.setAttribute('x', cx - w * 0.45);
    seat.setAttribute('y', cy - h * 0.02);
    seat.setAttribute('width', w * 0.9);
    seat.setAttribute('height', h * 0.16);
    seat.setAttribute('rx', w * 0.03);
    seat.setAttribute('fill', colorA);
    g.appendChild(seat);
    // seat stripes (horizontal bands)
    const seatStripes = 8;
    for (let i = 0; i < seatStripes; i++) {
      if (i % 2 === 0) {
        const st = document.createElementNS(ns, 'rect');
        const sw = (w * 0.9) / seatStripes;
        st.setAttribute('x', cx - w * 0.45 + i * sw);
        st.setAttribute('y', cy - h * 0.02);
        st.setAttribute('width', sw);
        st.setAttribute('height', h * 0.16);
        st.setAttribute('fill', colorB);
        g.appendChild(st);
      }
    }

    // front legs
    const fleg1 = document.createElementNS(ns, 'rect');
    fleg1.setAttribute('x', cx - w * 0.43);
    fleg1.setAttribute('y', cy + h * 0.14);
    fleg1.setAttribute('width', w * 0.1);
    fleg1.setAttribute('height', h * 0.34);
    fleg1.setAttribute('fill', '#4a3320');
    g.appendChild(fleg1);
    const fleg2 = document.createElementNS(ns, 'rect');
    fleg2.setAttribute('x', cx + w * 0.33);
    fleg2.setAttribute('y', cy + h * 0.14);
    fleg2.setAttribute('width', w * 0.1);
    fleg2.setAttribute('height', h * 0.34);
    fleg2.setAttribute('fill', '#4a3320');
    g.appendChild(fleg2);

    // front armrests
    const arm1 = document.createElementNS(ns, 'rect');
    arm1.setAttribute('x', cx - w * 0.5);
    arm1.setAttribute('y', cy - h * 0.05);
    arm1.setAttribute('width', w * 0.1);
    arm1.setAttribute('height', h * 0.2);
    arm1.setAttribute('rx', w * 0.03);
    arm1.setAttribute('fill', '#5a3e22');
    g.appendChild(arm1);
    const arm2 = document.createElementNS(ns, 'rect');
    arm2.setAttribute('x', cx + w * 0.4);
    arm2.setAttribute('y', cy - h * 0.05);
    arm2.setAttribute('width', w * 0.1);
    arm2.setAttribute('height', h * 0.2);
    arm2.setAttribute('rx', w * 0.03);
    arm2.setAttribute('fill', '#5a3e22');
    g.appendChild(arm2);

    return g;
  }

  // three chairs
  svg.appendChild(makeStripedChair(95, 260, 110, 170, '#e0553b', '#f2c24a'));
  svg.appendChild(makeStripedChair(415, 255, 110, 170, '#3a7ea8', '#f0e6c8'));
  svg.appendChild(makeStripedChair(505, 270, 90, 150, '#5a8f4a', '#e8d8a0'));

  // Lion
  const lion = document.createElementNS(ns, 'g');

  // tail
  const tail = document.createElementNS(ns, 'path');
  tail.setAttribute('d', 'M 290 320 C 320 300, 340 330, 330 360 C 325 375, 310 370, 315 355 C 320 340, 305 320, 285 328 Z');
  tail.setAttribute('fill', '#b5773a');
  lion.appendChild(tail);
  const tuft = document.createElementNS(ns, 'ellipse');
  tuft.setAttribute('cx','330'); tuft.setAttribute('cy','358');
  tuft.setAttribute('rx','10'); tuft.setAttribute('ry','12');
  tuft.setAttribute('fill','#5c2e10');
  lion.appendChild(tuft);

  // back legs
  const bl1 = document.createElementNS(ns, 'ellipse');
  bl1.setAttribute('cx','270'); bl1.setAttribute('cy','355');
  bl1.setAttribute('rx','20'); bl1.setAttribute('ry','30');
  bl1.setAttribute('fill','#9c6530');
  lion.appendChild(bl1);
  const bl2 = document.createElementNS(ns, 'ellipse');
  bl2.setAttribute('cx','160'); bl2.setAttribute('cy','360');
  bl2.setAttribute('rx','20'); bl2.setAttribute('ry','30');
  bl2.setAttribute('fill','#9c6530');
  lion.appendChild(bl2);

  // body
  const body = document.createElementNS(ns, 'ellipse');
  body.setAttribute('cx','225'); body.setAttribute('cy','300');
  body.setAttribute('rx','75'); body.setAttribute('ry','55');
  body.setAttribute('fill','url(#lionBody)');
  lion.appendChild(body);

  // front legs
  const fl1 = document.createElementNS(ns, 'rect');
  fl1.setAttribute('x','195'); fl1.setAttribute('y','330');
  fl1.setAttribute('width','20'); fl1.setAttribute('height','45');
  fl1.setAttribute('rx','8'); fl1.setAttribute('fill','#b5773a');
  lion.appendChild(fl1);
  const fl2 = document.createElementNS(ns, 'rect');
  fl2.setAttribute('x','240'); fl2.setAttribute('y','335');
  fl2.setAttribute('width','20'); fl2.setAttribute('height','40');
  fl2.setAttribute('rx','8'); fl2.setAttribute('fill','#b5773a');
  lion.appendChild(fl2);
  // paws
  const paw1 = document.createElementNS(ns, 'ellipse');
  paw1.setAttribute('cx','205'); paw1.setAttribute('cy','375');
  paw1.setAttribute('rx','14'); paw1.setAttribute('ry','8');
  paw1.setAttribute('fill','#c89450');
  lion.appendChild(paw1);
  const paw2 = document.createElementNS(ns, 'ellipse');
  paw2.setAttribute('cx','250'); paw2.setAttribute('cy','375');
  paw2.setAttribute('rx','14'); paw2.setAttribute('ry','8');
  paw2.setAttribute('fill','#c89450');
  lion.appendChild(paw2);

  // chest
  const chest = document.createElementNS(ns, 'ellipse');
  chest.setAttribute('cx','180'); chest.setAttribute('cy','310');
  chest.setAttribute('rx','30'); chest.setAttribute('ry','35');
  chest.setAttribute('fill','#d9a35b');
  lion.appendChild(chest);

  // head
  const head = document.createElementNS(ns, 'ellipse');
  head.setAttribute('cx','155'); head.setAttribute('cy','235');
  head.setAttribute('rx','45'); head.setAttribute('ry','42');
  head.setAttribute('fill','url(#lionBody)');
  lion.appendChild(head);

  // muzzle
  const muzzle = document.createElementNS(ns, 'ellipse');
  muzzle.setAttribute('cx','148'); muzzle.setAttribute('cy','252');
  muzzle.setAttribute('rx','25'); muzzle.setAttribute('ry','18');
  muzzle.setAttribute('fill','#e0b878');
  lion.appendChild(muzzle);

  // nose
  const nose = document.createElementNS(ns, 'path');
  nose.setAttribute('d','M 140 248 Q 148 242, 156 248 Q 148 258, 140 248 Z');
  nose.setAttribute('fill','#3a2418');
  lion.appendChild(nose);

  // mouth
  const mouth = document.createElementNS(ns, 'path');
  mouth.setAttribute('d','M 138 256 Q 148 264, 158 256');
  mouth.setAttribute('stroke','#3a2418'); mouth.setAttribute('stroke-width','2');
  mouth.setAttribute('fill','none');
  lion.appendChild(mouth);

  // eyes
  const eye1 = document.createElementNS(ns, 'ellipse');
  eye1.setAttribute('cx','138'); eye1.setAttribute('cy','228');
  eye1.setAttribute('rx','8'); eye1.setAttribute('ry','10');
  eye1.setAttribute('fill','#2a1808');
  lion.appendChild(eye1);
  const eye2 = document.createElementNS(ns, 'ellipse');
  eye2.setAttribute('cx','172'); eye2.setAttribute('cy','228');
  eye2.setAttribute('rx','8'); eye2.setAttribute('ry','10');
  eye2.setAttribute('fill','#2a1808');
  lion.appendChild(eye2);
  const eyeW1 = document.createElementNS(ns, 'ellipse');
  eyeW1.setAttribute('cx','140'); eyeW1.setAttribute('cy','226');
  eyeW1.setAttribute('rx','3'); eyeW1.setAttribute('ry','4');
  eyeW1.setAttribute('fill','#fff');
  lion.appendChild(eyeW1);
  const eyeW2 = document.createElementNS(ns, 'ellipse');
  eyeW2.setAttribute('cx','174'); eyeW2.setAttribute('cy','226');
  eyeW2.setAttribute('rx','3'); eyeW2.setAttribute('ry','4');
  eyeW2.setAttribute('fill','#fff');
  lion.appendChild(eyeW2);

  // ears
  const ear1 = document.createElementNS(ns, 'ellipse');
  ear1.setAttribute('cx','125'); ear1.setAttribute('cy','200');
  ear1.setAttribute('rx','14'); ear1.setAttribute('ry','18');
  ear1.setAttribute('fill','#9c6530');
  lion.appendChild(ear1);
  const ear2 = document.createElementNS(ns, 'ellipse');
  ear2.setAttribute('cx','185'); ear2.setAttribute('cy','200');
  ear2.setAttribute('rx','14'); ear2.setAttribute('ry','18');
  ear2.setAttribute('fill','#9c6530');
  lion.appendChild(ear2);
  const earI1 = document.createElementNS(ns, 'ellipse');
  earI1.setAttribute('cx','125'); earI1.setAttribute('cy','203');
  earI1.setAttribute('rx','8'); earI1.setAttribute('ry','11');
  earI1.setAttribute('fill','#6b3d1a');
  lion.appendChild(earI1);
  const earI2 = document.createElementNS(ns, 'ellipse');
  earI2.setAttribute('cx','185'); earI2.setAttribute('cy','203');
  earI2.setAttribute('rx','8'); earI2.setAttribute('ry','11');
  earI2.setAttribute('fill','#6b3d1a');
  lion.appendChild(earI2);

  // Mane - series of overlapping circles around head
  const maneSpots = [
    [115,195,22],[145,180,24],[175,185,22],[200,210,20],
    [205,240,18],[195,268,20],[170,282,22],[140,285,22],
    [115,275,20],[105,255,20],[100,228,22],[108,208,20]
  ];
  maneSpots.forEach((s, i) => {
    const m = document.createElementNS(ns, 'ellipse');
    m.setAttribute('cx', s[0]);
    m.setAttribute('cy', s[1]);
    m.setAttribute('rx', s[2]);
    m.setAttribute('ry', s[2] * 1.15);
    m.setAttribute('fill', i % 2 === 0 ? '#7a4020' : '#9e5a24');
    m.setAttribute('opacity', '0.9');
    lion.appendChild(m);
  });

  stage.appendChild(svg);
}