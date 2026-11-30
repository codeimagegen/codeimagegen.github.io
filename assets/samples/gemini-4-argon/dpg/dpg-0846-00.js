async function render(stage) {
  stage.innerHTML = '';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // --- 1. RENDER DARK VELVET BACKGROUND ---
  function renderVelvetBackground() {
    // Deep, rich midnight-crimson/charcoal velvet base
    const baseGrad = ctx.createRadialGradient(256, 240, 40, 256, 256, 380);
    baseGrad.addColorStop(0, '#1e1622');
    baseGrad.addColorStop(0.55, '#110c15');
    baseGrad.addColorStop(1, '#060408');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, 512, 512);

    // Drape / fabric folds using layered soft linear gradients
    const folds = [
      { x0: 0, y0: 0, x1: 512, y1: 420, stops: [[0, 'rgba(0,0,0,0.4)'], [0.25, 'rgba(58,42,68,0.18)'], [0.42, 'rgba(0,0,0,0.55)'], [0.65, 'rgba(48,35,58,0.14)'], [0.85, 'rgba(0,0,0,0.45)'], [1, 'rgba(35,24,42,0.1)']] },
      { x0: 512, y0: 40, x1: 0, y1: 490, stops: [[0, 'rgba(0,0,0,0.5)'], [0.35, 'rgba(65,45,75,0.15)'], [0.55, 'rgba(5,3,8,0.5)'], [0.8, 'rgba(55,40,65,0.15)'], [1, 'rgba(0,0,0,0.4)']] },
      { x0: 120, y0: 0, x1: 380, y1: 512, stops: [[0, 'rgba(45,30,52,0.12)'], [0.5, 'rgba(0,0,0,0.35)'], [0.75, 'rgba(65,48,78,0.12)'], [1, 'rgba(0,0,0,0.5)']] }
    ];

    ctx.save();
    for (const f of folds) {
      const g = ctx.createLinearGradient(f.x0, f.y0, f.x1, f.y1);
      for (const [pos, col] of f.stops) g.addColorStop(pos, col);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 512);
    }

    // Curved plush velvet creases around the spoons
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.beginPath();
      const yBase = 70 + i * 78;
      ctx.moveTo(-20, yBase);
      ctx.bezierCurveTo(160, yBase + (i % 2 === 0 ? 45 : -35), 350, yBase + (i % 2 === 0 ? -40 : 40), 532, yBase + 15);
      ctx.lineWidth = 42;
      ctx.strokeStyle = 'rgba(48, 34, 58, 0.08)';
      ctx.filter = 'blur(12px)';
      ctx.stroke();

      ctx.lineWidth = 24;
      ctx.strokeStyle = 'rgba(3, 1, 5, 0.35)';
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    // Micro-pile velvet sheen & organic fabric grain (pixel level)
    const imgData = ctx.getImageData(0, 0, 512, 512);
    const data = imgData.data;
    let seed = 1337;
    function rand() {
      seed = (seed * 1664525 + 1013904223) | 0;
      return ((seed >>> 0) / 4294967296);
    }

    for (let y = 0; y < 512; y++) {
      for (let x = 0; x < 512; x++) {
        const idx = (y * 512 + x) * 4;
        // Directional velvet nap (anisotropic noise)
        const n1 = (rand() - 0.5) * 11;
        const n2 = Math.sin(x * 0.04 + y * 0.03) * Math.cos(x * 0.02 - y * 0.05) * 4;
        const spark = rand() > 0.992 ? rand() * 14 : 0; // subtle velvet fiber catchlights
        const delta = n1 + n2 + spark;

        data[idx]     = Math.max(0, Math.min(255, data[idx]     + delta * 0.95));
        data[idx + 1] = Math.max(0, Math.min(255, data[idx + 1] + delta * 0.75));
        data[idx + 2] = Math.max(0, Math.min(255, data[idx + 2] + delta * 1.15));
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }

  // --- 2. CREATE HIGH-RES OFF-SCREEN MASTER SPOON (1847 ROGERS "AMBASSADOR") ---
  function createMasterSpoon() {
    // Render at 2x resolution for crisp engravings and anti-aliased bevels
    const w = 160;
    const h = 880;
    const sc = document.createElement('canvas');
    sc.width = w;
    sc.height = h;
    const sctx = sc.getContext('2d');

    const cx = w / 2;

    // Helper: Define the outer silhouette of the Ambassador pattern spoon
    function traceSpoonOutline(c, inset = 0) {
      c.beginPath();
      // Top tip of bowl (y = 28)
      c.moveTo(cx, 28 + inset * 1.2);

      // Right side of oval tablespoon bowl (widest at y = 148, width = 56)
      c.bezierCurveTo(
        cx + 31 - inset * 0.8, 28 + inset,
        cx + 56 - inset, 78,
        cx + 55 - inset, 148
      );
      // Bowl tapering into the shoulders/neck (y = 278)
      c.bezierCurveTo(
        cx + 54 - inset, 218,
        cx + 24 - inset * 0.8, 255,
        cx + 9.5 - inset * 0.65, 282
      );
      // Narrow waist of the stem (y = 350, width = 7.2)
      c.bezierCurveTo(
        cx + 6.8 - inset * 0.55, 315,
        cx + 7.2 - inset * 0.55, 395,
        cx + 9.5 - inset * 0.6, 460
      );
      // Gradual graceful flare up the neoclassical Ambassador handle shaft
      c.bezierCurveTo(
        cx + 13.5 - inset * 0.7, 560,
        cx + 22.5 - inset * 0.8, 690,
        cx + 27.5 - inset * 0.85, 765
      );
      // Ornate Ambassador scroll ears near the crown (y = 798)
      c.bezierCurveTo(
        cx + 30.5 - inset * 0.9, 785,
        cx + 31.0 - inset * 0.9, 804,
        cx + 25.5 - inset * 0.85, 816
      );
      // Indent above scroll into architectural urn/tiara finial
      c.bezierCurveTo(
        cx + 21.5 - inset * 0.8, 824,
        cx + 18.5 - inset * 0.75, 834,
        cx + 12.0 - inset * 0.7, 840
      );
      // Crown tip (y = 850)
      c.bezierCurveTo(
        cx + 6.5 - inset * 0.5, 845,
        cx + 3.5 - inset * 0.4, 850 - inset,
        cx, 850 - inset
      );

      // --- SYMMETRICAL LEFT SIDE ---
      c.bezierCurveTo(
        cx - 3.5 + inset * 0.4, 850 - inset,
        cx - 6.5 + inset * 0.5, 845,
        cx - 12.0 + inset * 0.7, 840
      );
      c.bezierCurveTo(
        cx - 18.5 + inset * 0.75, 834,
        cx - 21.5 + inset * 0.8, 824,
        cx - 25.5 + inset * 0.85, 816
      );
      c.bezierCurveTo(
        cx - 31.0 + inset * 0.9, 804,
        cx - 30.5 + inset * 0.9, 785,
        cx - 27.5 + inset * 0.85, 765
      );
      c.bezierCurveTo(
        cx - 22.5 + inset * 0.8, 690,
        cx - 13.5 + inset * 0.7, 560,
        cx - 9.5 + inset * 0.6, 460
      );
      c.bezierCurveTo(
        cx - 7.2 + inset * 0.55, 395,
        cx - 6.8 + inset * 0.55, 315,
        cx - 9.5 + inset * 0.65, 282
      );
      c.bezierCurveTo(
        cx - 24 + inset * 0.8, 255,
        cx - 54 + inset, 218,
        cx - 55 + inset, 148
      );
      c.bezierCurveTo(
        cx - 56 + inset, 78,
        cx - 31 + inset * 0.8, 28 + inset,
        cx, 28 + inset * 1.2
      );
      c.closePath();
    }

    // 2A. Base dark-silver edge rim (gives physical thickness & bevel)
    sctx.save();
    traceSpoonOutline(sctx, 0);
    const edgeGrad = sctx.createLinearGradient(0, 0, w, h);
    edgeGrad.addColorStop(0, '#5a606a');
    edgeGrad.addColorStop(0.25, '#d8dde6');
    edgeGrad.addColorStop(0.5, '#3b3f47');
    edgeGrad.addColorStop(0.75, '#eef2f7');
    edgeGrad.addColorStop(1, '#4c5059');
    sctx.fillStyle = edgeGrad;
    sctx.fill();
    sctx.restore();

    // 2B. Main Sterling Silver Body Lustre
    sctx.save();
    traceSpoonOutline(sctx, 1.8);
    sctx.clip();

    // Longitudinal metallic reflection gradient
    const bodyGrad = sctx.createLinearGradient(cx - 58, 0, cx + 58, 0);
    bodyGrad.addColorStop(0.00, '#545863');
    bodyGrad.addColorStop(0.14, '#9da4b0');
    bodyGrad.addColorStop(0.28, '#e3e8f0');
    bodyGrad.addColorStop(0.43, '#ffffff');
    bodyGrad.addColorStop(0.54, '#bfc6d2');
    bodyGrad.addColorStop(0.68, '#787e8a');
    bodyGrad.addColorStop(0.84, '#d7dde6');
    bodyGrad.addColorStop(0.94, '#f7f9fc');
    bodyGrad.addColorStop(1.00, '#494d57');
    sctx.fillStyle = bodyGrad;
    sctx.fillRect(0, 0, w, h);

    // Vertical tonal modulation along the length of the spoon
    const vertGrad = sctx.createLinearGradient(0, 28, 0, 850);
    vertGrad.addColorStop(0.00, 'rgba(255,255,255,0.25)');
    vertGrad.addColorStop(0.18, 'rgba(25,28,36,0.18)');
    vertGrad.addColorStop(0.32, 'rgba(255,255,255,0.35)'); // Neck bridge highlight
    vertGrad.addColorStop(0.45, 'rgba(20,24,32,0.22)');   // Stem shadow
    vertGrad.addColorStop(0.68, 'rgba(245,248,255,0.22)'); // Handle belly sheen
    vertGrad.addColorStop(0.88, 'rgba(30,33,42,0.25)');   // Deep oxidation in crown relief
    vertGrad.addColorStop(1.00, 'rgba(255,255,255,0.3)');
    sctx.fillStyle = vertGrad;
    sctx.fillRect(0, 0, w, h);

    // --- 2C. CONCAVE BOWL SHADING & SPECULAR REFLECTIONS ---
    sctx.save();
    sctx.beginPath();
    sctx.moveTo(cx, 33);
    sctx.bezierCurveTo(cx + 28, 33, cx + 51, 80, cx + 50, 148);
    sctx.bezierCurveTo(cx + 49, 212, cx + 21, 248, cx, 266);
    sctx.bezierCurveTo(cx - 21, 248, cx - 49, 212, cx - 50, 148);
    sctx.bezierCurveTo(cx - 51, 80, cx - 28, 33, cx, 33);
    sctx.closePath();
    sctx.clip();

    // Bowl interior concave radial light/shadow (inverted reflection vs handle)
    const bowlGrad = sctx.createRadialGradient(cx - 16, 138, 6, cx + 6, 145, 78);
    bowlGrad.addColorStop(0.00, '#ffffff');
    bowlGrad.addColorStop(0.18, '#eef2f8');
    bowlGrad.addColorStop(0.42, '#9ea5b3');
    bowlGrad.addColorStop(0.68, '#393d47'); // Deep dark metallic reflection of room/velvet
    bowlGrad.addColorStop(0.85, '#7e8694');
    bowlGrad.addColorStop(0.95, '#d5dce6');
    bowlGrad.addColorStop(1.00, '#ffffff');
    sctx.fillStyle = bowlGrad;
    sctx.fillRect(cx - 60, 25, 120, 250);

    // Secondary elongated curved reflection band inside the bowl
    sctx.beginPath();
    sctx.moveTo(cx + 12, 48);
    sctx.bezierCurveTo(cx + 42, 85, cx + 44, 185, cx + 10, 245);
    sctx.bezierCurveTo(cx + 28, 185, cx + 28, 90, cx + 12, 48);
    sctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    sctx.filter = 'blur(2px)';
    sctx.fill();

    // Deep velvet reflection crescent on the right inner curve of the bowl
    sctx.beginPath();
    sctx.moveTo(cx - 6, 52);
    sctx.bezierCurveTo(cx + 22, 90, cx + 24, 185, cx - 4, 238);
    sctx.bezierCurveTo(cx + 10, 185, cx + 8, 95, cx - 6, 52);
    sctx.fillStyle = 'rgba(22, 16, 28, 0.58)';
    sctx.filter = 'blur(2.5px)';
    sctx.fill();

    // Bright crisp rim catchlight around inner bowl lip
    sctx.filter = 'none';
    sctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    sctx.lineWidth = 1.5;
    sctx.stroke();
    sctx.restore();

    // --- 2D. 1847 ROGERS "AMBASSADOR" HANDLE ARCHITECTURE & ENGRAVINGS ---
    // The Ambassador pattern (1919) features:
    // 1. Recessed, delicate beaded/lined border panel running up the handle
    // 2. Smooth central reserve panel tapering down the shaft
    // 3. Intricate neoclassical acanthus scrolls, floral swags, pendant bellflowers (husks),
    //    and a pierced-look tiara/urn crown at the top.

    // Inner recessed panel border (the classic Ambassador framed shaft)
    function traceHandlePanel(c, offsetX = 0, offsetY = 0) {
      c.beginPath();
      c.moveTo(cx + offsetX, 295 + offsetY);
      c.bezierCurveTo(
        cx + 3.8 + offsetX, 340 + offsetY,
        cx + 4.8 + offsetX, 430 + offsetY,
        cx + 8.5 + offsetX, 535 + offsetY
      );
      c.bezierCurveTo(
        cx + 12.5 + offsetX, 635 + offsetY,
        cx + 17.5 + offsetX, 710 + offsetY,
        cx + 19.5 + offsetX, 755 + offsetY
      );
      c.lineTo(cx - 19.5 + offsetX, 755 + offsetY);
      c.bezierCurveTo(
        cx - 17.5 + offsetX, 710 + offsetY,
        cx - 12.5 + offsetX, 635 + offsetY,
        cx - 8.5 + offsetX, 535 + offsetY
      );
      c.bezierCurveTo(
        cx - 4.8 + offsetX, 430 + offsetY,
        cx - 3.8 + offsetX, 340 + offsetY,
        cx + offsetX, 295 + offsetY
      );
      c.closePath();
    }

    // Antique silver oxidation around the border grooves
    sctx.save();
    traceHandlePanel(sctx, 0, 0);
    sctx.strokeStyle = 'rgba(28, 30, 38, 0.75)';
    sctx.lineWidth = 3.2;
    sctx.stroke();

    // Bright specular bevel next to the groove
    traceHandlePanel(sctx, -1.0, -0.5);
    sctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    sctx.lineWidth = 1.3;
    sctx.stroke();

    // Subtle brushed satin finish on the central reserve panel
    traceHandlePanel(sctx, 0, 0);
    const panelGrad = sctx.createLinearGradient(cx - 20, 0, cx + 20, 0);
    panelGrad.addColorStop(0.0, 'rgba(70, 75, 86, 0.35)');
    panelGrad.addColorStop(0.35, 'rgba(255, 255, 255, 0.55)');
    panelGrad.addColorStop(0.65, 'rgba(180, 188, 200, 0.25)');
    panelGrad.addColorStop(1.0, 'rgba(60, 65, 75, 0.4)');
    sctx.fillStyle = panelGrad;
    sctx.fill();
    sctx.restore();

    // Helper for drawing 3D embossed/engraved silver relief motifs
    // Draws dark oxidized shadow, mid-tone body, and bright specular crest
    function drawReliefStroke(drawPathFn, width = 2.2) {
      // 1. Deep antique oxidation (crevice shadow)
      sctx.save();
      sctx.translate(0.9, 1.1);
      sctx.beginPath();
      drawPathFn(sctx);
      sctx.strokeStyle = 'rgba(20, 22, 29, 0.85)';
      sctx.lineWidth = width + 1.4;
      sctx.lineCap = 'round';
      sctx.lineJoin = 'round';
      sctx.stroke();
      sctx.restore();

      // 2. Crisp silver highlight (top-left bevel)
      sctx.save();
      sctx.translate(-0.6, -0.6);
      sctx.beginPath();
      drawPathFn(sctx);
      sctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
      sctx.lineWidth = width;
      sctx.lineCap = 'round';
      sctx.lineJoin = 'round';
      sctx.stroke();
      sctx.restore();

      // 3. Mid-silver core
      sctx.save();
      sctx.beginPath();
      drawPathFn(sctx);
      sctx.strokeStyle = '#d4dbe6';
      sctx.lineWidth = width * 0.65;
      sctx.lineCap = 'round';
      sctx.lineJoin = 'round';
      sctx.stroke();
      sctx.restore();
    }

    function drawReliefBead(x, y, r) {
      // Oxidized shadow base
      sctx.beginPath();
      sctx.arc(x + 0.8, y + 0.9, r + 0.7, 0, Math.PI * 2);
      sctx.fillStyle = 'rgba(18, 20, 28, 0.88)';
      sctx.fill();

      // Silver sphere
      const bg = sctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
      bg.addColorStop(0, '#ffffff');
      bg.addColorStop(0.55, '#dce2ec');
      bg.addColorStop(1, '#585e6b');
      sctx.beginPath();
      sctx.arc(x, y, r, 0, Math.PI * 2);
      sctx.fillStyle = bg;
      sctx.fill();
    }

    //Draw symmetrical ornament on both sides of the spoon handle centerline
    function drawSymmetricalRelief(pathBuilder, width = 2.0) {
      for (const side of [-1, 1]) {
        drawReliefStroke((c) => pathBuilder(c, side), width);
      }
    }

    // --- ORNAMENT 1: Neck / Bowl-Shoulder Acanthus & Shell Motif (y = 260..325) ---
    drawSymmetricalRelief((c, s) => {
      c.moveTo(cx, 266);
      c.bezierCurveTo(cx + s * 6, 274, cx + s * 9, 286, cx + s * 5, 300);
      c.bezierCurveTo(cx + s * 2, 310, cx + s * 5, 322, cx, 328);
    }, 1.8);
    drawReliefBead(cx, 273, 2.6);
    drawReliefBead(cx, 282, 2.0);
    drawReliefBead(cx, 290, 1.6);

    // --- ORNAMENT 2: Mid-Stem Delicate Floral Husk / Bellflower Drop (y = 520..650) ---
    // Classic Ambassador feature: trailing bellflower husks descending from the upper scroll
    drawSymmetricalRelief((c, s) => {
      // Outer marginal scroll transition at y=580..680
      c.moveTo(cx + s * 11, 560);
      c.bezierCurveTo(cx + s * 15, 600, cx + s * 19, 650, cx + s * 22.5, 705);
      // Leaflets along the border
      c.moveTo(cx + s * 14.5, 605);
      c.quadraticCurveTo(cx + s * 11, 615, cx + s * 13.5, 628);
      c.moveTo(cx + s * 17.5, 648);
      c.quadraticCurveTo(cx + s * 13.5, 658, cx + s * 16.5, 672);
      c.moveTo(cx + s * 20.5, 690);
      c.quadraticCurveTo(cx + s * 16, 702, cx + s * 19, 718);
    }, 1.9);

    // Center pendant floral drop inside the upper-mid reserve (y = 635..715)
    drawReliefStroke((c) => {
      c.moveTo(cx, 635);
      c.lineTo(cx, 710);
    }, 1.5);
    for (let i = 0; i < 4; i++) {
      const py = 646 + i * 15;
      const sz = 2.0 + i * 0.45;
      drawSymmetricalRelief((c, s) => {
        c.moveTo(cx, py - sz * 1.5);
        c.quadraticCurveTo(cx + s * (sz * 2.2), py, cx + s * (sz * 0.8), py + sz * 1.6);
      }, 1.5);
      drawReliefBead(cx, py, sz * 0.75);
    }

    // --- ORNAMENT 3: Upper Handle "Ambassador" Cartouche, Floral Basket & Crown (y = 715..848) ---
    // Dark antique oxidized background recess in the crown to make the filigree pop
    sctx.save();
    sctx.beginPath();
    sctx.moveTo(cx, 715);
    sctx.bezierCurveTo(cx + 22, 725, cx + 29, 775, cx + 27, 810);
    sctx.bezierCurveTo(cx + 22, 835, cx + 12, 845, cx, 847);
    sctx.bezierCurveTo(cx - 12, 845, cx - 22, 835, cx - 27, 810);
    sctx.bezierCurveTo(cx - 29, 775, cx - 22, 725, cx, 715);
    sctx.fillStyle = 'rgba(24, 26, 34, 0.55)';
    sctx.fill();
    sctx.restore();

    // Transverse architectural arch / C-scrolls at y = 745..775
    drawSymmetricalRelief((c, s) => {
      // Sweeping S-scroll from edge to center
      c.moveTo(cx + s * 23, 738);
      c.bezierCurveTo(cx + s * 27, 755, cx + s * 26, 776, cx + s * 17, 780);
      c.bezierCurveTo(cx + s * 10, 783, cx + s * 6, 768, cx + s * 11, 760);

      // Inner framing volute
      c.moveTo(cx, 725);
      c.bezierCurveTo(cx + s * 10, 728, cx + s * 16, 742, cx + s * 14, 756);

      // Floral garland swag across the arch
      c.moveTo(cx, 748);
      c.quadraticCurveTo(cx + s * 8, 756, cx + s * 15, 746);
    }, 2.2);

    // Prominent side C-scroll ears at y = 780..818
    drawSymmetricalRelief((c, s) => {
      c.moveTo(cx + s * 18, 782);
      c.bezierCurveTo(cx + s * 28, 786, cx + s * 29, 804, cx + s * 23, 814);
      c.bezierCurveTo(cx + s * 17, 821, cx + s * 11, 812, cx + s * 14, 802);

      // Acanthus plumes rising toward the finial
      c.moveTo(cx + s * 15, 816);
      c.bezierCurveTo(cx + s * 20, 826, cx + s * 16, 836, cx + s * 8, 840);
      c.bezierCurveTo(cx + s * 4, 842, cx + s * 2, 845, cx, 846);

      // Inner lattice / pierced-style ribs in upper cartouche
      c.moveTo(cx + s * 5, 785);
      c.lineTo(cx + s * 11, 825);
      c.moveTo(cx + s * 11, 785);
      c.lineTo(cx + s * 5, 825);
    }, 2.1);

    // Central Rosette / Medallion & Finial Urn in the Crown (y = 768..844)
    // Central rosette at y = 776
    for (let a = 0; a < 6; a++) {
      const ang = (a * Math.PI) / 3;
      drawReliefBead(cx + Math.cos(ang) * 4.8, 776 + Math.sin(ang) * 4.8, 2.0);
    }
    drawReliefBead(cx, 776, 3.2);

    // Central classical urn / medallion at y = 806
    drawSymmetricalRelief((c, s) => {
      c.moveTo(cx, 792);
      c.bezierCurveTo(cx + s * 9, 794, cx + s * 10, 808, cx + s * 5, 818);
      c.bezierCurveTo(cx + s * 3, 823, cx + s * 2, 828, cx, 830);
    }, 2.2);
    drawReliefBead(cx, 805, 4.0);

    // Crown tip fan & beaded tiara edge (y = 832..846)
    drawReliefBead(cx, 835, 2.8);
    drawReliefBead(cx - 5.5, 833, 2.1);
    drawReliefBead(cx + 5.5, 833, 2.1);
    drawReliefBead(cx - 10.5, 829, 1.8);
    drawReliefBead(cx + 10.5, 829, 1.8);
    drawReliefBead(cx, 843, 2.4);

    // Delicate beading along the outer Ambassador handle borders (y = 700..775)
    for (let by = 700; by <= 772; by += 7.5) {
      const t = (by - 700) / 72;
      const bx = 21.5 + t * 5.2;
      drawReliefBead(cx - bx, by, 1.25);
      drawReliefBead(cx + bx, by, 1.25);
    }

    // Fine engraved script monogram/flourish in the reserve panel (y = 705)
    sctx.save();
    sctx.strokeStyle = 'rgba(40, 44, 54, 0.55)';
    sctx.lineWidth = 1.1;
    sctx.beginPath();
    sctx.moveTo(cx - 6, 702);
    sctx.bezierCurveTo(cx - 2, 694, cx + 2, 710, cx + 6, 700);
    sctx.moveTo(cx - 4, 706);
    sctx.quadraticCurveTo(cx, 697, cx + 4, 705);
    sctx.stroke();
    sctx.restore();

    sctx.restore(); // End main body clip

    // 2E. Final Specular Edge Catchlights on the entire spoon silhouette
    sctx.save();
    traceSpoonOutline(sctx, 0.8);
    const rimLight = sctx.createLinearGradient(0, 0, w, 0);
    rimLight.addColorStop(0.0, 'rgba(255, 255, 255, 0.85)');
    rimLight.addColorStop(0.3, 'rgba(255, 255, 255, 0.15)');
    rimLight.addColorStop(0.7, 'rgba(20, 22, 30, 0.5)');
    rimLight.addColorStop(1.0, 'rgba(255, 255, 255, 0.65)');
    sctx.strokeStyle = rimLight;
    sctx.lineWidth = 1.6;
    sctx.stroke();
    sctx.restore();

    return sc;
  }

  // --- 3. ARRANGE & RENDER THE SIX SPOONS ON VELVET ---
  renderVelvetBackground();
  const masterSpoon = createMasterSpoon();

  // Graceful slightly fanned alignment across the 512x512 velvet cloth
  const spoonConfigs = [
    { x: 76,  y: 258, angle: -0.055, scale: 0.525, tint: -4 },
    { x: 148, y: 255, angle: -0.033, scale: 0.528, tint:  2 },
    { x: 220, y: 253, angle: -0.011, scale: 0.530, tint:  0 },
    { x: 292, y: 253, angle:  0.011, scale: 0.530, tint:  3 },
    { x: 364, y: 255, angle:  0.033, scale: 0.528, tint: -2 },
    { x: 436, y: 258, angle:  0.055, scale: 0.525, tint:  1 }
  ];

  const sw = masterSpoon.width;
  const sh = masterSpoon.height;

  // Pass 1: Deep plush velvet depression & cast shadows under each spoon
  for (const sp of spoonConfigs) {
    ctx.save();
    ctx.translate(sp.x, sp.y);
    ctx.rotate(sp.angle);
    ctx.scale(sp.scale, sp.scale);

    // Soft wide ambient shadow (spoon pressing into the soft velvet nap)
    ctx.save();
    ctx.translate(8, 12);
    ctx.filter = 'blur(10px) brightness(0)';
    ctx.globalAlpha = 0.68;
    ctx.drawImage(masterSpoon, -sw / 2, -sh / 2);
    ctx.restore();

    // Tight dark contact shadow right beneath the metal edge
    ctx.save();
    ctx.translate(3.5, 5.0);
    ctx.filter = 'blur(3px) brightness(0)';
    ctx.globalAlpha = 0.88;
    ctx.drawImage(masterSpoon, -sw / 2, -sh / 2);
    ctx.restore();

    // Subtle velvet rim displacement highlight (pushed-up velvet pile catching light)
    ctx.save();
    ctx.translate(-3.5, -2.5);
    ctx.filter = 'blur(4px) brightness(0.4) sepia(1) hue-rotate(235deg) saturate(3)';
    ctx.globalAlpha = 0.25;
    ctx.drawImage(masterSpoon, -sw / 2, -sh / 2);
    ctx.restore();

    ctx.restore();
  }

  // Pass 2: Render the polished silver spoons & individual luster variations
  for (let i = 0; i < spoonConfigs.length; i++) {
    const sp = spoonConfigs[i];
    ctx.save();
    ctx.translate(sp.x, sp.y);
    ctx.rotate(sp.angle);
    ctx.scale(sp.scale, sp.scale);

    // Draw the master spoon
    ctx.drawImage(masterSpoon, -sw / 2, -sh / 2);

    // Subtle per-spoon lighting variation so each piece feels individually lit in 3D space
    ctx.globalCompositeOperation = 'source-atop';
    const sheenOffset = (i - 2.5) * 28;
    const sheenGrad = ctx.createLinearGradient(-sw / 2, -sh / 2 + sheenOffset, sw / 2, sh / 2 + sheenOffset);
    sheenGrad.addColorStop(0.0, 'rgba(255, 250, 242, 0.08)'); // Warm antique silver highlight
    sheenGrad.addColorStop(0.35, 'rgba(200, 220, 255, 0.0)');
    sheenGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.14)');
    sheenGrad.addColorStop(0.7, 'rgba(20, 15, 30, 0.08)');
    sheenGrad.addColorStop(1.0, 'rgba(255, 248, 235, 0.10)');
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(-sw / 2, -sh / 2, sw, sh);

    ctx.restore();
  }

  // --- 4. FINAL OPTICAL GLINTS & ATMOSPHERIC VIGNETTE ---
  // Helper for delicate optical star-glints on the highest silver relief points
  function drawGlint(x, y, radius, alpha) {
    ctx.save();
    ctx.translate(x, y);
    const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    rg.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
    rg.addColorStop(0.3, `rgba(235, 245, 255, ${alpha * 0.45})`);
    rg.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();

    // Subtle 4-point star flare
    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.6})`;
    ctx.lineWidth = 0.7;
    for (const ang of [0, Math.PI / 2]) {
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * -radius * 1.1, Math.sin(ang) * -radius * 1.1);
      ctx.lineTo(Math.cos(ang) * radius * 1.1, Math.sin(ang) * radius * 1.1);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Place subtle catchlights on bowls, necks, and ornate Ambassador crowns
  for (let i = 0; i < spoonConfigs.length; i++) {
    const sp = spoonConfigs[i];
    const cos = Math.cos(sp.angle);
    const sin = Math.sin(sp.angle);

    // Transform spoon-local coords to canvas coords
    const toWorld = (lx, ly) => ({
      x: sp.x + (lx * cos - ly * sin) * sp.scale,
      y: sp.y + (lx * sin + ly * cos) * sp.scale
    });

    // Glint on bowl left-upper shoulder
    const pBowl = toWorld(-26, -340);
    drawGlint(pBowl.x, pBowl.y, 7 + (i % 2) * 2, 0.55);

    // Glint on neck bridge
    const pNeck = toWorld(-3, -145);
    drawGlint(pNeck.x, pNeck.y, 5, 0.4);

    // Glints on the ornate Ambassador crown scroll & finial
    const pCrown1 = toWorld(-14, 355);
    drawGlint(pCrown1.x, pCrown1.y, 6.5, 0.65);

    const pCrown2 = toWorld(2, 396);
    drawGlint(pCrown2.x, pCrown2.y, 5.5, 0.5);
  }

  // Warm studio key-light wash & subtle edge vignette
  const vignette = ctx.createRadialGradient(256, 256, 175, 256, 256, 365);
  vignette.addColorStop(0, 'rgba(255, 248, 240, 0.03)');
  vignette.addColorStop(0.65, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(1, 'rgba(2, 1, 4, 0.55)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}