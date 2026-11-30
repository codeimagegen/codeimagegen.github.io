async function render(stage) {
    const W = 512, H = 512;
    stage.innerHTML = '';
    stage.style.position = 'relative';
    stage.style.width = W + 'px';
    stage.style.height = H + 'px';
    stage.style.background = 'linear-gradient(180deg, #f0f4f8 0%, #e2e8f0 40%, #cbd5e1 100%)';
    stage.style.overflow = 'hidden';

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', W);
    svg.setAttribute('height', H);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    stage.appendChild(svg);

    // defs
    const defs = document.createElementNS(svgNS, 'defs');
    svg.appendChild(defs);

    // Brine gradient
    const brineGrad = document.createElementNS(svgNS, 'linearGradient');
    brineGrad.id = 'brineGrad';
    brineGrad.setAttribute('x1', '0'); brineGrad.setAttribute('y1', '0');
    brineGrad.setAttribute('x2', '1'); brineGrad.setAttribute('y2', '0');
    const brineStops = [
        [0, 'rgba(235,245,250,0.55)'],
        [0.15, 'rgba(240,250,255,0.65)'],
        [0.5, 'rgba(255,255,255,0.7)'],
        [0.85, 'rgba(235,245,250,0.65)'],
        [1, 'rgba(220,235,245,0.55)']
    ];
    brineStops.forEach(([off, color]) => {
        const s = document.createElementNS(svgNS, 'stop');
        s.setAttribute('offset', off);
        s.setAttribute('stop-color', color);
        brineGrad.appendChild(s);
    });
    defs.appendChild(brineGrad);

    // Glass gradient (left wall)
    const glassGrad = document.createElementNS(svgNS, 'linearGradient');
    glassGrad.id = 'glassGrad';
    glassGrad.setAttribute('x1', '0'); glassGrad.setAttribute('y1', '0');
    glassGrad.setAttribute('x2', '1'); glassGrad.setAttribute('y2', '0');
    const glassStops = [
        [0, 'rgba(200,220,235,0.4)'],
        [0.3, 'rgba(230,245,255,0.15)'],
        [0.5, 'rgba(255,255,255,0.05)'],
        [0.7, 'rgba(230,245,255,0.15)'],
        [1, 'rgba(200,220,235,0.4)']
    ];
    glassStops.forEach(([off, color]) => {
        const s = document.createElementNS(svgNS, 'stop');
        s.setAttribute('offset', off);
        s.setAttribute('stop-color', color);
        glassGrad.appendChild(s);
    });
    defs.appendChild(glassGrad);

    // Glass vertical highlight
    const vHighlight = document.createElementNS(svgNS, 'linearGradient');
    vHighlight.id = 'vHighlight';
    vHighlight.setAttribute('x1', '0'); vHighlight.setAttribute('y1', '0');
    vHighlight.setAttribute('x2', '0'); vHighlight.setAttribute('y2', '1');
    [[0, 'rgba(255,255,255,0.0)'], [0.3, 'rgba(255,255,255,0.3)'], [0.6, 'rgba(255,255,255,0.1)'], [1, 'rgba(255,255,255,0.0)']].forEach(([o, c]) => {
        const s = document.createElementNS(svgNS, 'stop');
        s.setAttribute('offset', o);
        s.setAttribute('stop-color', c);
        vHighlight.appendChild(s);
    });
    defs.appendChild(vHighlight);

    // Brine vertical shading
    const brineVert = document.createElementNS(svgNS, 'linearGradient');
    brineVert.id = 'brineVert';
    brineVert.setAttribute('x1', '0'); brineVert.setAttribute('y1', '0');
    brineVert.setAttribute('x2', '0'); brineVert.setAttribute('y2', '1');
    [[0, 'rgba(255,255,255,0.25)'], [0.15, 'rgba(240,248,255,0.1)'], [0.8, 'rgba(220,235,248,0.15)'], [1, 'rgba(210,225,240,0.3)']].forEach(([o, c]) => {
        const s = document.createElementNS(svgNS, 'stop');
        s.setAttribute('offset', o);
        s.setAttribute('stop-color', c);
        brineVert.appendChild(s);
    });
    defs.appendChild(brineVert);

    // Surface ellipse gradient
    const surfGrad = document.createElementNS(svgNS, 'radialGradient');
    surfGrad.id = 'surfGrad';
    surfGrad.setAttribute('cx', '0.45'); surfGrad.setAttribute('cy', '0.4');
    surfGrad.setAttribute('r', '0.55');
    [[0, 'rgba(255,255,255,0.85)'], [0.4, 'rgba(245,252,255,0.6)'], [1, 'rgba(225,240,250,0.4)']].forEach(([o, c]) => {
        const s = document.createElementNS(svgNS, 'stop');
        s.setAttribute('offset', o);
        s.setAttribute('stop-color', c);
        surfGrad.appendChild(s);
    });
    defs.appendChild(surfGrad);

    // Clip for beaker interior
    const clip = document.createElementNS(svgNS, 'clipPath');
    clip.id = 'beakerClip';
    // Beaker body: from y=120 to y=410, x: 165 to 347
    const clipRect = document.createElementNS(svgNS, 'rect');
    clipRect.setAttribute('x', '165');
    clipRect.setAttribute('y', '120');
    clipRect.setAttribute('width', '182');
    clipRect.setAttribute('height', '290');
    clip.appendChild(clipRect);
    // Neck: x 195-317, y 72-120
    const clipNeck = document.createElementNS(svgNS, 'rect');
    clipNeck.setAttribute('x', '195');
    clipNeck.setAttribute('y', '72');
    clipNeck.setAttribute('width', '122');
    clipNeck.setAttribute('height', '48');
    clip.appendChild(clipNeck);
    defs.appendChild(clip);

    // Brine clip (slightly smaller)
    const brineClip = document.createElementNS(svgNS, 'clipPath');
    brineClip.id = 'brineClip';
    const bRect = document.createElementNS(svgNS, 'rect');
    bRect.setAttribute('x', '167');
    bRect.setAttribute('y', '188');
    bRect.setAttribute('width', '178');
    bRect.setAttribute('height', '218');
    brineClip.appendChild(bRect);
    // Brine in neck
    const bNeck = document.createElementNS(svgNS, 'rect');
    bNeck.setAttribute('x', '197');
    bNeck.setAttribute('y', '148');
    bNeck.setAttribute('width', '118');
    bNeck.setAttribute('height', '40');
    brineClip.appendChild(bNeck);
    defs.appendChild(brineClip);

    // ===== BEAKER BODY =====
    const g = document.createElementNS(svgNS, 'g');
    svg.appendChild(g);

    // --- Beaker back (glass) ---
    // Left wall
    const leftWall = document.createElementNS(svgNS, 'path');
    leftWall.setAttribute('d', 'M165,120 L165,410 L175,410 L175,120 Z');
    leftWall.setAttribute('fill', 'url(#glassGrad)');
    g.appendChild(leftWall);

    // Right wall
    const rightWall = document.createElementNS(svgNS, 'path');
    rightWall.setAttribute('d', 'M337,120 L337,410 L347,410 L347,120 Z');
    rightWall.setAttribute('fill', 'url(#glassGrad)');
    g.appendChild(rightWall);

    // Bottom
    const bottom = document.createElementNS(svgNS, 'rect');
    bottom.setAttribute('x', '165');
    bottom.setAttribute('y', '405');
    bottom.setAttribute('width', '182');
    bottom.setAttribute('height', '8');
    bottom.setAttribute('rx', '3');
    bottom.setAttribute('fill', 'rgba(200,220,235,0.35)');
    g.appendChild(bottom);

    // --- Neck ---
    // Left neck wall
    const neckL = document.createElementNS(svgNS, 'rect');
    neckL.setAttribute('x', '195');
    neckL.setAttribute('y', '72');
    neckL.setAttribute('width', '8');
    neckL.setAttribute('height', '48');
    neckL.setAttribute('fill', 'rgba(200,220,235,0.3)');
    g.appendChild(neckL);

    // Right neck wall
    const neckR = document.createElementNS(svgNS, 'rect');
    neckR.setAttribute('x', '314');
    neckR.setAttribute('y', '72');
    neckR.setAttribute('width', '8');
    neckR.setAttribute('height', '48');
    neckR.setAttribute('fill', 'rgba(200,220,235,0.3)');
    g.appendChild(neckR);

    // Neck top rim (elliptical)
    const rimOuter = document.createElementNS(svgNS, 'ellipse');
    rimOuter.setAttribute('cx', '256');
    rimOuter.setAttribute('cy', '72');
    rimOuter.setAttribute('rx', '61');
    rimOuter.setAttribute('ry', '11');
    rimOuter.setAttribute('fill', 'none');
    rimOuter.setAttribute('stroke', 'rgba(200,220,235,0.5)');
    rimOuter.setAttribute('stroke-width', '2.5');
    g.appendChild(rimOuter);

    // Rim inner ellipse
    const rimInner = document.createElementNS(svgNS, 'ellipse');
    rimInner.setAttribute('cx', '256');
    rimInner.setAttribute('cy', '72');
    rimInner.setAttribute('rx', '56');
    rimInner.setAttribute('ry', '9');
    rimInner.setAttribute('fill', 'rgba(240,248,255,0.1)');
    rimInner.setAttribute('stroke', 'rgba(210,230,245,0.4)');
    rimInner.setAttribute('stroke-width', '1');
    g.appendChild(rimInner);

    // Neck fill (behind brine)
    const neckFill = document.createElementNS(svgNS, 'rect');
    neckFill.setAttribute('x', '203');
    neckFill.setAttribute('y', '73');
    neckFill.setAttribute('width', '106');
    neckFill.setAttribute('height', '47');
    neckFill.setAttribute('fill', 'rgba(235,245,255,0.08)');
    g.appendChild(neckFill);

    // --- Brine (saturated NaCl solution) ---
    const brineGroup = document.createElementNS(svgNS, 'g');
    g.appendChild(brineGroup);

    // Brine in neck
    const brineNeck = document.createElementNS(svgNS, 'rect');
    brineNeck.setAttribute('x', '197');
    brineNeck.setAttribute('y', '148');
    brineNeck.setAttribute('width', '118');
    brineNeck.setAttribute('height', '40');
    brineNeck.setAttribute('fill', 'url(#brineGrad)');
    brineGroup.appendChild(brineNeck);

    // Brine surface in neck
    const brineNeckSurf = document.createElementNS(svgNS, 'ellipse');
    brineNeckSurf.setAttribute('cx', '256');
    brineNeckSurf.setAttribute('cy', '148');
    brineNeckSurf.setAttribute('rx', '59');
    brineNeckSurf.setAttribute('ry', '8');
    brineNeckSurf.setAttribute('fill', 'url(#surfGrad)');
    brineGroup.appendChild(brineNeckSurf);

    // Brine body
    const brineBody = document.createElementNS(svgNS, 'rect');
    brineBody.setAttribute('x', '167');
    brineBody.setAttribute('y', '188');
    brineBody.setAttribute('width', '178');
    brineBody.setAttribute('height', '218');
    brineBody.setAttribute('fill', 'url(#brineGrad)');
    brineGroup.appendChild(brineBody);

    // Brine body vertical overlay
    const brineVertOverlay = document.createElementNS(svgNS, 'rect');
    brineVertOverlay.setAttribute('x', '167');
    brineVertOverlay.setAttribute('y', '188');
    brineVertOverlay.setAttribute('width', '178');
    brineVertOverlay.setAttribute('height', '218');
    brineVertOverlay.setAttribute('fill', 'url(#brineVert)');
    brineGroup.appendChild(brineVertOverlay);

    // Brine bottom
    const brineBottom = document.createElementNS(svgNS, 'rect');
    brineBottom.setAttribute('x', '167');
    brineBottom.setAttribute('y', '398');
    brineBottom.setAttribute('width', '178');
    brineBottom.setAttribute('height', '8');
    brineBottom.setAttribute('fill', 'rgba(215,230,245,0.35)');
    brineGroup.appendChild(brineBottom);

    // Surface at body level (slightly visible)
    const brineSurf = document.createElementNS(svgNS, 'ellipse');
    brineSurf.setAttribute('cx', '256');
    brineSurf.setAttribute('cy', '188');
    brineSurf.setAttribute('rx', '89');
    brineSurf.setAttribute('ry', '10');
    brineSurf.setAttribute('fill', 'url(#surfGrad)');
    brineSurf.setAttribute('opacity', '0.6');
    brineGroup.appendChild(brineSurf);

    // === Crystals in brine (tiny NaCl crystals) ===
    const crystals = document.createElementNS(svgNS, 'g');
    brineGroup.appendChild(crystals);

    const crystalPositions = [
        [200, 350, 3, 0.4], [215, 365, 2, 0.3], [230, 340, 2.5, 0.35],
        [248, 370, 3.5, 0.45], [265, 355, 2, 0.3], [280, 345, 3, 0.4],
        [295, 360, 2.5, 0.35], [310, 350, 2, 0.3], [320, 365, 3, 0.4],
        [210, 310, 2, 0.25], [250, 300, 2.5, 0.3], [290, 315, 2, 0.25],
        [310, 305, 1.8, 0.2], [230, 320, 2.2, 0.28], [270, 310, 2, 0.25],
        [300, 325, 2.5, 0.3], [195, 330, 1.8, 0.22], [325, 335, 2, 0.25],
        [240, 380, 3, 0.4], [260, 385, 2.5, 0.35], [285, 378, 3, 0.4],
        [305, 382, 2.2, 0.3], [220, 375, 2.8, 0.38],
        [215, 260, 1.5, 0.2], [245, 250, 1.8, 0.22], [275, 265, 1.5, 0.2],
        [300, 255, 2, 0.25], [320, 270, 1.5, 0.2], [195, 275, 1.8, 0.22],
        [235, 240, 1.5, 0.18], [265, 235, 1.8, 0.2], [290, 245, 1.5, 0.18],
    ];

    crystalPositions.forEach(([cx, cy, size, opacity]) => {
        const c = document.createElementNS(svgNS, 'rect');
        c.setAttribute('x', cx - size / 2);
        c.setAttribute('y', cy - size / 2);
        c.setAttribute('width', size);
        c.setAttribute('height', size);
        c.setAttribute('fill', `rgba(255,255,255,${opacity})`);
        c.setAttribute('transform', `rotate(${Math.random() * 90 - 45} ${cx} ${cy})`);
        crystals.appendChild(c);
    });

    // Salt layer at bottom (more concentrated area)
    const saltLayer = document.createElementNS(svgNS, 'g');
    brineGroup.appendChild(saltLayer);

    const saltPositions = [
        [175, 402, 5], [183, 404, 4], [192, 401, 5.5], [202, 403, 4.5],
        [212, 400, 5], [222, 404, 4], [232, 401, 5.5], [242, 403, 4.5],
        [252, 400, 5], [262, 404, 4], [272, 401, 5.5], [282, 403, 4.5],
        [292, 400, 5], [302, 404, 4], [312, 401, 5.5], [322, 403, 4.5],
        [332, 400, 5], [338, 402, 4], [170, 400, 4], [178, 405, 3.5],
        [188, 406, 4], [198, 405, 3.5], [208, 406, 4], [218, 405, 3.5],
        [228, 406, 4], [238, 405, 3.5], [248, 406, 4], [258, 405, 3.5],
        [268, 406, 4], [278, 405, 3.5], [288, 406, 4], [298, 405, 3.5],
        [308, 406, 4], [318, 405, 3.5], [328, 406, 4], [340, 403, 4],
    ];

    saltPositions.forEach(([cx, cy, size]) => {
        const s = document.createElementNS(svgNS, 'rect');
        s.setAttribute('x', cx - size / 2);
        s.setAttribute('y', cy - size / 2);
        s.setAttribute('width', size);
        s.setAttribute('height', size);
        s.setAttribute('fill', `rgba(255,255,255,${0.5 + Math.random() * 0.3})`);
        s.setAttribute('transform', `rotate(${Math.random() * 90 - 45} ${cx} ${cy})`);
        saltLayer.appendChild(s);
    });

    // Small crystals attached to glass walls
    const wallCrystals = [
        [170, 380, 2.5], [170, 360, 2], [170, 340, 2.5], [170, 320, 2],
        [170, 300, 2.5], [170, 280, 2], [170, 260, 2.5], [170, 240, 2],
        [340, 380, 2.5], [340, 360, 2], [340, 340, 2.5], [340, 320, 2],
        [340, 300, 2.5], [340, 280, 2], [340, 260, 2.5], [340, 240, 2],
        [200, 400, 2], [300, 400, 2], [220, 400, 2.5], [280, 400, 2.5],
        [240, 400, 2], [320, 400, 2], [180, 400, 2.5],
    ];
    wallCrystals.forEach(([cx, cy, size]) => {
        const w = document.createElementNS(svgNS, 'rect');
        w.setAttribute('x', cx - size / 2);
        w.setAttribute('y', cy - size / 2);
        w.setAttribute('width', size);
        w.setAttribute('height', size);
        w.setAttribute('fill', `rgba(255,255,255,${0.4 + Math.random() * 0.25})`);
        w.setAttribute('transform', `rotate(${Math.random() * 90 - 45} ${cx} ${cy})`);
        crystals.appendChild(w);
    });

    // === Glass Front (over brine) ===
    // Front glass panel (subtle)
    const frontGlass = document.createElementNS(svgNS, 'rect');
    frontGlass.setAttribute('x', '167');
    frontGlass.setAttribute('y', '120');
    frontGlass.setAttribute('width', '178');
    frontGlass.setAttribute('height', '285');
    frontGlass.setAttribute('fill', 'rgba(235,245,255,0.06)');
    g.appendChild(frontGlass);

    // Front neck glass
    const frontNeck = document.createElementNS(svgNS, 'rect');
    frontNeck.setAttribute('x', '197');
    frontNeck.setAttribute('y', '73');
    frontNeck.setAttribute('width', '118');
    frontNeck.setAttribute('height', '47');
    frontNeck.setAttribute('fill', 'rgba(235,245,255,0.05)');
    g.appendChild(frontNeck);

    // === Highlights & Reflections ===
    const hlGroup = document.createElementNS(svgNS, 'g');
    g.appendChild(hlGroup);

    // Main left vertical highlight
    const mainHL = document.createElementNS(svgNS, 'rect');
    mainHL.setAttribute('x', '178');
    mainHL.setAttribute('y', '125');
    mainHL.setAttribute('width', '8');
    mainHL.setAttribute('height', '275');
    mainHL.setAttribute('rx', '4');
    mainHL.setAttribute('fill', 'url(#vHighlight)');
    hlGroup.appendChild(mainHL);

    // Secondary left highlight
    const secHL = document.createElementNS(svgNS, 'rect');
    secHL.setAttribute('x', '190');
    secHL.setAttribute('y', '135');
    secHL.setAttribute('width', '3');
    secHL.setAttribute('height', '255');
    secHL.setAttribute('rx', '1.5');
    secHL.setAttribute('fill', 'rgba(255,255,255,0.12)');
    hlGroup.appendChild(secHL);

    // Right subtle highlight
    const rHL = document.createElementNS(svgNS, 'rect');
    rHL.setAttribute('x', '328');
    rHL.setAttribute('y', '130');
    rHL.setAttribute('width', '5');
    rHL.setAttribute('height', '265');
    rHL.setAttribute('rx', '2.5');
    rHL.setAttribute('fill', 'rgba(255,255,255,0.08)');
    hlGroup.appendChild(rHL);

    // Neck highlights
    const neckHL = document.createElementNS(svgNS, 'rect');
    neckHL.setAttribute('x', '202');
    neckHL.setAttribute('y', '75');
    neckHL.setAttribute('width', '4');
    neckHL.setAttribute('height', '42');
    neckHL.setAttribute('rx', '2');
    neckHL.setAttribute('fill', 'rgba(255,255,255,0.18)');
    hlGroup.appendChild(neckHL);

    const neckHL2 = document.createElementNS(svgNS, 'rect');
    neckHL2.setAttribute('x', '310');
    neckHL2.setAttribute('y', '78');
    neckHL2.setAttribute('width', '3');
    neckHL2.setAttribute('height', '38');
    neckHL2.setAttribute('rx', '1.5');
    neckHL2.setAttribute('fill', 'rgba(255,255,255,0.1)');
    hlGroup.appendChild(neckHL2);

    // Bottom edge highlight
    const botHL = document.createElementNS(svgNS, 'rect');
    botHL.setAttribute('x', '170');
    botHL.setAttribute('y', '404');
    botHL.setAttribute('width', '172');
    botHL.setAttribute('height', '2');
    botHL.setAttribute('fill', 'rgba(255,255,255,0.15)');
    hlGroup.appendChild(botHL);

    // === Beaker Outline (subtle glass edges) ===
    const outlineGroup = document.createElementNS(svgNS, 'g');
    g.appendChild(outlineGroup);

    // Left edge line
    const leftEdge = document.createElementNS(svgNS, 'line');
    leftEdge.setAttribute('x1', '165'); leftEdge.setAttribute('y1', '120');
    leftEdge.setAttribute('x2', '165'); leftEdge.setAttribute('y2', '410');
    leftEdge.setAttribute('stroke', 'rgba(180,200,220,0.5)');
    leftEdge.setAttribute('stroke-width', '2');
    outlineGroup.appendChild(leftEdge);

    // Right edge line
    const rightEdge = document.createElementNS(svgNS, 'line');
    rightEdge.setAttribute('x1', '347'); rightEdge.setAttribute('y1', '120');
    rightEdge.setAttribute('x2', '347'); rightEdge.setAttribute('y2', '410');
    rightEdge.setAttribute('stroke', 'rgba(180,200,220,0.5)');
    rightEdge.setAttribute('stroke-width', '2');
    outlineGroup.appendChild(rightEdge);

    // Bottom edge
    const botEdge = document.createElementNS(svgNS, 'line');
    botEdge.setAttribute('x1', '165'); botEdge.setAttribute('y1', '410');
    botEdge.setAttribute('x2', '347'); botEdge.setAttribute('y2', '410');
    botEdge.setAttribute('stroke', 'rgba(180,200,220,0.45)');
    botEdge.setAttribute('stroke-width', '2');
    outlineGroup.appendChild(botEdge);

    // Neck-to-body transition lines
    const neckToBodyL = document.createElementNS(svgNS, 'line');
    neckToBodyL.setAttribute('x1', '165'); neckToBodyL.setAttribute('y1', '120');
    neckToBodyL.setAttribute('x2', '195'); neckToBodyL.setAttribute('y2', '120');
    neckToBodyL.setAttribute('stroke', 'rgba(180,200,220,0.3)');
    neckToBodyL.setAttribute('stroke-width', '1.5');
    outlineGroup.appendChild(neckToBodyL);

    const neckToBodyR = document.createElementNS(svgNS, 'line');
    neckToBodyR.setAttribute('x1', '347'); neckToBodyR.setAttribute('y1', '120');
    neckToBodyR.setAttribute('x2', '317'); neckToBodyR.setAttribute('y2', '120');
    neckToBodyR.setAttribute('stroke', 'rgba(180,200,220,0.3)');
    neckToBodyR.setAttribute('stroke-width', '1.5');
    outlineGroup.appendChild(neckToBodyR);

    // Neck vertical edges
    const neckEdgeL = document.createElementNS(svgNS, 'line');
    neckEdgeL.setAttribute('x1', '195'); neckEdgeL.setAttribute('y1', '72');
    neckEdgeL.setAttribute('x2', '195'); neckEdgeL.setAttribute('y2', '120');
    neckEdgeL.setAttribute('stroke', 'rgba(180,200,220,0.4)');
    neckEdgeL.setAttribute('stroke-width', '1.5');
    outlineGroup.appendChild(neckEdgeL);

    const neckEdgeR = document.createElementNS(svgNS, 'line');
    neckEdgeR.setAttribute('x1', '317'); neckEdgeR.setAttribute('y1', '72');
    neckEdgeR.setAttribute('x2', '317'); neckEdgeR.setAttribute('y2', '120');
    neckEdgeR.setAttribute('stroke', 'rgba(180,200,220,0.4)');
    neckEdgeR.setAttribute('stroke-width', '1.5');
    outlineGroup.appendChild(neckEdgeR);

    // === Shadow on surface ===
    const shadow = document.createElementNS(svgNS, 'ellipse');
    shadow.setAttribute('cx', '256');
    shadow.setAttribute('cy', '418');
    shadow.setAttribute('rx', '95');
    shadow.setAttribute('ry', '10');
    shadow.setAttribute('fill', 'rgba(180,195,210,0.25)');
    svg.appendChild(shadow);

    // === Graduations on beaker (subtle) ===
    const gradGroup = document.createElementNS(svgNS, 'g');
    gradGroup.setAttribute('opacity', '0.25');
    g.appendChild(gradGroup);

    const gradLevels = [160, 200, 240, 280, 320, 360, 400];
    const gradLabels = ['50', '100', '150', '200', '250', '300', '350'];
    gradLevels.forEach((y, i) => {
        const line = document.createElementNS(svgNS, 'line');
        line.setAttribute('x1', '165');
        line.setAttribute('y1', y);
        line.setAttribute('x2', '185');
        line.setAttribute('y2', y);
        line.setAttribute('stroke', 'rgba(150,170,190,0.6)');
        line.setAttribute('stroke-width', '1');
        gradGroup.appendChild(line);

        if (i < gradLabels.length) {
            const text = document.createElementNS(svgNS, 'text');
            text.setAttribute('x', '188');
            text.setAttribute('y', y + 4);
            text.setAttribute('font-size', '9');
            text.setAttribute('font-family', 'Arial, sans-serif');
            text.setAttribute('fill', 'rgba(150,170,190,0.5)');
            text.textContent = gradLabels[i];
            gradGroup.appendChild(text);
        }
    });

    // Small spout on right side
    const spout = document.createElementNS(svgNS, 'path');
    spout.setAttribute('d', 'M347,72 Q352,68 355,72 Q352,76 347,76 Z');
    spout.setAttribute('fill', 'rgba(200,220,235,0.3)');
    spout.setAttribute('stroke', 'rgba(180,200,220,0.4)');
    spout.setAttribute('stroke-width', '0.8');
    g.appendChild(spout);

    // === Light refraction effect inside brine (subtle bright band) ===
    const refraction = document.createElementNS(svgNS, 'rect');
    refraction.setAttribute('x', '230');
    refraction.setAttribute('y', '195');
    refraction.setAttribute('width', '12');
    refraction.setAttribute('height', '205');
    refraction.setAttribute('rx', '6');
    refraction.setAttribute('fill', 'rgba(255,255,255,0.06)');
    brineGroup.appendChild(refraction);
}