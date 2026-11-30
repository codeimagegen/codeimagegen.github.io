async function render(stage) {
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('width', '512');
  svg.setAttribute('height', '512');
  svg.setAttribute('viewBox', '0 0 512 512');

  // Background
  const bg = document.createElementNS(svgNS, 'rect');
  bg.setAttribute('width', '512');
  bg.setAttribute('height', '512');
  bg.setAttribute('fill', '#e8e6e1');
  svg.appendChild(bg);

  // Floor / surface
  const floor = document.createElementNS(svgNS, 'rect');
  floor.setAttribute('x', '0');
  floor.setAttribute('y', '400');
  floor.setAttribute('width', '512');
  floor.setAttribute('height', '112');
  const floorGrad = document.createElementNS(svgNS, 'linearGradient');
  floorGrad.setAttribute('id', 'floorGrad');
  floorGrad.setAttribute('x1', '0');
  floorGrad.setAttribute('y1', '0');
  floorGrad.setAttribute('x2', '0');
  floorGrad.setAttribute('y2', '1');
  const fs1 = document.createElementNS(svgNS, 'stop');
  fs1.setAttribute('offset', '0%');
  fs1.setAttribute('stop-color', '#cfc9c0');
  const fs2 = document.createElementNS(svgNS, 'stop');
  fs2.setAttribute('offset', '100%');
  fs2.setAttribute('stop-color', '#b8b1a5');
  floorGrad.appendChild(fs1);
  floorGrad.appendChild(fs2);
  floor.setAttribute('fill', 'url(#floorGrad)');
  svg.appendChild(floor);

  // defs for body gradients
  const defs = document.createElementNS(svgNS, 'defs');

  const bodyGrad = document.createElementNS(svgNS, 'radialGradient');
  bodyGrad.setAttribute('id', 'bodyGrad');
  bodyGrad.setAttribute('cx', '38%');
  bodyGrad.setAttribute('cy', '35%');
  bodyGrad.setAttribute('r', '75%');
  const bs1 = document.createElementNS(svgNS, 'stop');
  bs1.setAttribute('offset', '0%');
  bs1.setAttribute('stop-color', '#3a3a3a');
  const bs2 = document.createElementNS(svgNS, 'stop');
  bs2.setAttribute('offset', '60%');
  bs2.setAttribute('stop-color', '#111111');
  const bs3 = document.createElementNS(svgNS, 'stop');
  bs3.setAttribute('offset', '100%');
  bs3.setAttribute('stop-color', '#000000');
  bodyGrad.appendChild(bs1);
  bodyGrad.appendChild(bs2);
  bodyGrad.appendChild(bs3);
  defs.appendChild(bodyGrad);

  svg.insertBefore(defs, svg.firstChild);

  // ===================== BE@RBRICK FIGURINE =====================
  const g = document.createElementNS(svgNS, 'g');
  g.setAttribute('transform', 'translate(150,160)');

  // shadow under bear
  const shadow = document.createElementNS(svgNS, 'ellipse');
  shadow.setAttribute('cx', '0');
  shadow.setAttribute('cy', '240');
  shadow.setAttribute('rx', '110');
  shadow.setAttribute('ry', '22');
  shadow.setAttribute('fill', 'rgba(0,0,0,0.25)');
  g.appendChild(shadow);

  // legs (rectangular blocks)
  function block(x, y, w, h, r) {
    const b = document.createElementNS(svgNS, 'rect');
    b.setAttribute('x', x);
    b.setAttribute('y', y);
    b.setAttribute('width', w);
    b.setAttribute('height', h);
    b.setAttribute('rx', r);
    b.setAttribute('fill', 'url(#bodyGrad)');
    b.setAttribute('stroke', '#000');
    b.setAttribute('stroke-width', '1');
    return b;
  }
  // left leg
  g.appendChild(block(-60, 170, 50, 70, 8));
  // right leg
  g.appendChild(block(10, 170, 50, 70, 8));
  // torso
  g.appendChild(block(-70, 90, 140, 100, 12));
  // arms
  g.appendChild(block(-105, 100, 35, 70, 10));
  g.appendChild(block(70, 100, 35, 70, 10));
  // head (large square)
  const head = document.createElementNS(svgNS, 'rect');
  head.setAttribute('x', '-70');
  head.setAttribute('y', '-80');
  head.setAttribute('width', '140');
  head.setAttribute('height', '150');
  head.setAttribute('rx', '22');
  head.setAttribute('fill', 'url(#bodyGrad)');
  head.setAttribute('stroke', '#000');
  head.setAttribute('stroke-width', '1');
  g.appendChild(head);

  // ears (small squares)
  const earL = document.createElementNS(svgNS, 'rect');
  earL.setAttribute('x', '-75');
  earL.setAttribute('y', '-100');
  earL.setAttribute('width', '38');
  earL.setAttribute('height', '38');
  earL.setAttribute('rx', '8');
  earL.setAttribute('fill', 'url(#bodyGrad)');
  earL.setAttribute('stroke', '#000');
  g.appendChild(earL);
  const earR = document.createElementNS(svgNS, 'rect');
  earR.setAttribute('x', '37');
  earR.setAttribute('y', '-100');
  earR.setAttribute('width', '38');
  earR.setAttribute('height', '38');
  earR.setAttribute('rx', '8');
  earR.setAttribute('fill', 'url(#bodyGrad)');
  earR.setAttribute('stroke', '#000');
  g.appendChild(earR);

  // eyes (subtle, dark on dark)
  function eye(x, y) {
    const e = document.createElementNS(svgNS, 'ellipse');
    e.setAttribute('cx', x);
    e.setAttribute('cy', y);
    e.setAttribute('rx', '7');
    e.setAttribute('ry', '10');
    e.setAttribute('fill', '#050505');
    e.setAttribute('stroke', '#222');
    e.setAttribute('stroke-width', '0.6');
    return e;
  }
  g.appendChild(eye(-26, -35));
  g.appendChild(eye(26, -35));

  // nose / mouth area - slightly lighter patch
  const muzzle = document.createElementNS(svgNS, 'ellipse');
  muzzle.setAttribute('cx', '0');
  muzzle.setAttribute('cy', '5');
  muzzle.setAttribute('rx', '30');
  muzzle.setAttribute('ry', '26');
  muzzle.setAttribute('fill', '#1a1a1a');
  g.appendChild(muzzle);
  const nose = document.createElementNS(svgNS, 'ellipse');
  nose.setAttribute('cx', '0');
  nose.setAttribute('cy', '-3');
  nose.setAttribute('rx', '9');
  nose.setAttribute('ry', '7');
  nose.setAttribute('fill', '#000');
  g.appendChild(nose);
  const mouth = document.createElementNS(svgNS, 'path');
  mouth.setAttribute('d', 'M -6 6 Q 0 12 6 6');
  mouth.setAttribute('stroke', '#000');
  mouth.setAttribute('stroke-width', '1.5');
  mouth.setAttribute('fill', 'none');
  g.appendChild(mouth);

  // joint lines (subtle) to suggest the segmented block look
  function joint(x1, y1, x2, y2) {
    const l = document.createElementNS(svgNS, 'line');
    l.setAttribute('x1', x1);
    l.setAttribute('y1', y1);
    l.setAttribute('x2', x2);
    l.setAttribute('y2', y2);
    l.setAttribute('stroke', '#000');
    l.setAttribute('stroke-width', '0.8');
    l.setAttribute('opacity', '0.5');
    return l;
  }
  g.appendChild(joint(-70, 90, 70, 90));       // head-torso
  g.appendChild(joint(-60, 190, -10, 190));   // leg line
  g.appendChild(joint(10, 190, 60, 190));     // leg line
  g.appendChild(joint(-70, 190, 70, 190));    // torso-leg

  // glossy highlight on head
  const hl = document.createElementNS(svgNS, 'ellipse');
  hl.setAttribute('cx', '-30');
  hl.setAttribute('cy', '-50');
  hl.setAttribute('rx', '22');
  hl.setAttribute('ry', '16');
  hl.setAttribute('fill', 'rgba(255,255,255,0.08)');
  g.appendChild(hl);

  svg.appendChild(g);

  // ===================== PACKAGING BOX =====================
  const boxG = document.createElementNS(svgNS, 'g');
  boxG.setAttribute('transform', 'translate(320,120)');

  // box shadow
  const bsh = document.createElementNS(svgNS, 'ellipse');
  bsh.setAttribute('cx', '85');
  bsh.setAttribute('cy', '340');
  bsh.setAttribute('rx', '100');
  bsh.setAttribute('ry', '18');
  bsh.setAttribute('fill', 'rgba(0,0,0,0.2)');
  boxG.appendChild(bsh);

  // box face (slightly 3D - front)
  const boxFront = document.createElementNS(svgNS, 'rect');
  boxFront.setAttribute('x', '0');
  boxFront.setAttribute('y', '0');
  boxFront.setAttribute('width', '170');
  boxFront.setAttribute('height', '340');
  boxFront.setAttribute('rx', '4');
  boxFront.setAttribute('fill', '#f5f3ee');
  boxFront.setAttribute('stroke', '#cfcac0');
  boxFront.setAttribute('stroke-width', '1.5');
  boxG.appendChild(boxFront);

  // box top side for 3D
  const boxTop = document.createElementNS(svgNS, 'polygon');
  boxTop.setAttribute('points', '0,0 30,-25 200,-25 170,0');
  boxTop.setAttribute('fill', '#e3ded3');
  boxTop.setAttribute('stroke', '#cfcac0');
  boxTop.setAttribute('stroke-width', '1.5');
  boxG.appendChild(boxTop);
  // box side
  const boxSide = document.createElementNS(svgNS, 'polygon');
  boxSide.setAttribute('points', '170,0 200,-25 200,315 170,340');
  boxSide.setAttribute('fill', '#d8d2c5');
  boxSide.setAttribute('stroke', '#cfcac0');
  boxSide.setAttribute('stroke-width', '1.5');
  boxG.appendChild(boxSide);

  // box outline of the bear
  const bearOutline = document.createElementNS(svgNS, 'g');
  bearOutline.setAttribute('transform', 'translate(15,40)');
  bearOutline.setAttribute('stroke', '#2a2a2a');
  bearOutline.setAttribute('stroke-width', '2');
  bearOutline.setAttribute('fill', 'none');

  const bh = document.createElementNS(svgNS, 'rect');
  bh.setAttribute('x', '10'); bh.setAttribute('y', '10');
  bh.setAttribute('width', '90'); bh.setAttribute('height', '90');
  bh.setAttribute('rx', '14');
  bearOutline.appendChild(bh);
  const beL = document.createElementNS(svgNS, 'rect');
  beL.setAttribute('x', '6'); beL.setAttribute('y', '-6');
  beL.setAttribute('width', '22'); beL.setAttribute('height', '22');
  beL.setAttribute('rx', '5');
  bearOutline.appendChild(beL);
  const beR = document.createElementNS(svgNS, 'rect');
  beR.setAttribute('x', '72'); beR.setAttribute('y', '-6');
  beR.setAttribute('width', '22'); beR.setAttribute('height', '22');
  beR.setAttribute('rx', '5');
  bearOutline.appendChild(beR);
  const bt = document.createElementNS(svgNS, 'rect');
  bt.setAttribute('x', '0'); bt.setAttribute('y', '100');
  bt.setAttribute('width', '110'); bt.setAttribute('height', '60');
  bt.setAttribute('rx', '8');
  bearOutline.appendChild(bt);
  const bal = document.createElementNS(svgNS, 'rect');
  bal.setAttribute('x', '-22'); bal.setAttribute('y', '105');
  bal.setAttribute('width', '22'); bal.setAttribute('height', '45');
  bal.setAttribute('rx', '6');
  bearOutline.appendChild(bal);
  const bar = document.createElementNS(svgNS, 'rect');
  bar.setAttribute('x', '110'); bar.setAttribute('y', '105');
  bar.setAttribute('width', '22'); bar.setAttribute('height', '45');
  bar.setAttribute('rx', '6');
  bearOutline.appendChild(bar);
  const bl1 = document.createElementNS(svgNS, 'rect');
  bl1.setAttribute('x', '8'); bl1.setAttribute('y', '160');
  bl1.setAttribute('width', '35'); bl1.setAttribute('height', '40');
  bl1.setAttribute('rx', '5');
  bearOutline.appendChild(bl1);
  const bl2 = document.createElementNS(svgNS, 'rect');
  bl2.setAttribute('x', '65'); bl2.setAttribute('y', '160');
  bl2.setAttribute('width', '35'); bl2.setAttribute('height', '40');
  bl2.setAttribute('rx', '5');
  bearOutline.appendChild(bl2);

  // eyes on outline
  const oeL = document.createElementNS(svgNS, 'circle');
  oeL.setAttribute('cx', '35'); oeL.setAttribute('cy', '45'); oeL.setAttribute('r', '5');
  bearOutline.appendChild(oeL);
  const oeR = document.createElementNS(svgNS, 'circle');
  oeR.setAttribute('cx', '75'); oeR.setAttribute('cy', '45'); oeR.setAttribute('r', '5');
  bearOutline.appendChild(oeR);

  boxG.appendChild(bearOutline);

  // box texts
  function text(x, y, size, str, weight, anchor) {
    const t = document.createElementNS(svgNS, 'text');
    t.setAttribute('x', x);
    t.setAttribute('y', y);
    t.setAttribute('font-size', size);
    t.setAttribute('font-family', 'Arial, Helvetica, sans-serif');
    t.setAttribute('fill', '#2a2a2a');
    t.setAttribute('font-weight', weight);
    t.setAttribute('text-anchor', anchor || 'middle');
    t.textContent = str;
    return t;
  }
  boxG.appendChild(text(85, 245, 14, 'BE@RBRICK™', 'bold', 'middle'));
  boxG.appendChild(text(85, 268, 11, '15th Anniversary', 'normal', 'middle'));

  // credits
  const c1 = text(85, 300, 7, 'Puckele Odes Buicking • Mealibs', 'normal', 'middle');
  c1.setAttribute('fill', '#555');
  boxG.appendChild(c1);
  const c2 = text(85, 315, 7, 'Cimenes de Baimares • Choff Morissy', 'normal', 'middle');
  c2.setAttribute('fill', '#555');
  boxG.appendChild(c2);

  svg.appendChild(boxG);

  stage.appendChild(svg);
}