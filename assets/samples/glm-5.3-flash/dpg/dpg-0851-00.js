async function render(stage) {
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';

  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  c.style.width = '512px'; c.style.height = '512px';
  stage.appendChild(c);
  const x = c.getContext('2d');

  // White wall base
  const wg = x.createLinearGradient(0, 0, 60, 512);
  wg.addColorStop(0, '#f2f1ec');
  wg.addColorStop(1, '#e3e1da');
  x.fillStyle = wg;
  x.fillRect(0, 0, 512, 512);

  // Grime smudges on wall
  function smudge(cx, cy, rx, ry, alpha, rot) {
    x.save();
    x.translate(cx, cy);
    x.rotate(rot || 0);
    const g = x.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, `rgba(90,85,75,${alpha})`);
    g.addColorStop(1, 'rgba(90,85,75,0)');
    x.fillStyle = g;
    x.scale(1, ry / rx);
    x.beginPath();
    x.arc(0, 0, rx, 0, Math.PI * 2);
    x.fill();
    x.restore();
  }
  // vertical streaks near door edges
  for (let i = 0; i < 14; i++) {
    const sx = 120 + Math.random() * 40, sy = 80 + Math.random() * 400;
    x.save();
    x.translate(sx, sy);
    x.rotate(Math.PI / 2 + (Math.random() - 0.5) * 0.3);
    const g = x.createLinearGradient(0, -60, 0, 60);
    g.addColorStop(0, 'rgba(100,95,85,0)');
    g.addColorStop(0.5, `rgba(100,95,85,${0.05 + Math.random() * 0.12})`);
    g.addColorStop(1, 'rgba(100,95,85,0)');
    x.fillStyle = g;
    x.fillRect(0, -60, 4 + Math.random() * 14, 120);
    x.restore();
  }
  // general blotches
  for (let i = 0; i < 30; i++) {
    smudge(Math.random() * 512, Math.random() * 512,
      30 + Math.random() * 80, 20 + Math.random() * 50,
      0.04 + Math.random() * 0.08, Math.random() * Math.PI);
  }
  // grime near bottom / floor line
  smudge(256, 500, 300, 40, 0.15);
  smudge(60, 470, 120, 60, 0.1);
  smudge(450, 460, 100, 50, 0.1);

  // Floor (sidewalk)
  const fg = x.createLinearGradient(0, 440, 0, 512);
  fg.addColorStop(0, '#b9b5aa');
  fg.addColorStop(1, '#9d998e');
  x.fillStyle = fg;
  x.fillRect(0, 440, 512, 72);
  x.strokeStyle = 'rgba(70,70,65,0.4)';
  x.lineWidth = 1.5;
  for (let i = 0; i < 4; i++) {
    x.beginPath();
    x.moveTo(i * 140 - 30, 440);
    x.lineTo(i * 140 - 90, 512);
    x.stroke();
  }
  x.beginPath(); x.moveTo(0, 440); x.lineTo(512, 440); x.stroke();

  // Door frame (recessed)
  x.fillStyle = '#cfccc3';
  x.fillRect(88, 40, 152, 412);
  x.fillStyle = '#b5b2a8';
  x.fillRect(88, 40, 152, 8);

  // Green door
  const dg = x.createLinearGradient(96, 0, 232, 0);
  dg.addColorStop(0, '#1f7a34');
  dg.addColorStop(0.5, '#2fa047');
  dg.addColorStop(1, '#166b2c');
  x.fillStyle = dg;
  x.fillRect(96, 48, 136, 404);

  // door shading
  const dsh = x.createLinearGradient(96, 0, 232, 0);
  dsh.addColorStop(0, 'rgba(0,0,0,0.25)');
  dsh.addColorStop(0.25, 'rgba(0,0,0,0)');
  dsh.addColorStop(1, 'rgba(0,0,0,0.3)');
  x.fillStyle = dsh;
  x.fillRect(96, 48, 136, 404);

  // door panels
  function panel(px, py, pw, ph) {
    x.strokeStyle = 'rgba(0,40,10,0.55)';
    x.lineWidth = 3;
    x.strokeRect(px, py, pw, ph);
    x.strokeStyle = 'rgba(120,220,150,0.35)';
    x.lineWidth = 1.5;
    x.strokeRect(px + 2, py + 2, pw - 4, ph - 4);
    const pg = x.createLinearGradient(px, py, px + pw, py + ph);
    pg.addColorStop(0, 'rgba(255,255,255,0.08)');
    pg.addColorStop(1, 'rgba(0,0,0,0.12)');
    x.fillStyle = pg;
    x.fillRect(px, py, pw, ph);
  }
  panel(112, 68, 104, 150);
  panel(112, 240, 104, 190);

  // door wear: scratches & chips
  for (let i = 0; i < 25; i++) {
    x.strokeStyle = `rgba(210,240,215,${0.06 + Math.random() * 0.15})`;
    x.lineWidth = 0.8 + Math.random();
    x.beginPath();
    const sx = 100 + Math.random() * 128, sy = 60 + Math.random() * 380;
    x.moveTo(sx, sy);
    x.lineTo(sx + (Math.random() - 0.5) * 30, sy + (Math.random() - 0.5) * 30);
    x.stroke();
  }
  // chipped paint spots
  for (let i = 0; i < 10; i++) {
    x.fillStyle = 'rgba(140,110,80,0.25)';
    x.beginPath();
    x.ellipse(100 + Math.random() * 128, 60 + Math.random() * 380,
      1.5 + Math.random() * 3, 1 + Math.random() * 2, Math.random() * Math.PI, 0, Math.PI * 2);
    x.fill();
  }

  // Handle plate + handle
  x.fillStyle = '#2a2a2a';
  x.fillRect(206, 250, 14, 44);
  const hg = x.createLinearGradient(206, 0, 220, 0);
  hg.addColorStop(0, '#4a4a4a');
  hg.addColorStop(0.5, '#111');
  hg.addColorStop(1, '#333');
  x.fillStyle = hg;
  x.fillRect(209, 254, 8, 36);
  x.fillStyle = 'rgba(255,255,255,0.4)';
  x.fillRect(210, 256, 2, 32);

  // Door shadow on wall
  const sh = x.createLinearGradient(232, 0, 262, 0);
  sh.addColorStop(0, 'rgba(0,0,0,0.3)');
  sh.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = sh;
  x.fillRect(232, 40, 30, 412);
  // door shadow on floor
  const fsh = x.createLinearGradient(0, 440, 0, 490);
  fsh.addColorStop(0, 'rgba(20,20,20,0.35)');
  fsh.addColorStop(1, 'rgba(20,20,20,0)');
  x.fillStyle = fsh;
  x.fillRect(88, 440, 260, 60);

  // ---------- BICYCLE ----------
  const bx = 300, by = 400; // rear wheel center-ish coordinates
  x.save();

  function wheel(cx, cy, r) {
    // tire
    x.strokeStyle = '#1a1a1a';
    x.lineWidth = 9;
    x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.stroke();
    // rim
    x.strokeStyle = '#2e2e2e';
    x.lineWidth = 2;
    x.beginPath(); x.arc(cx, cy, r - 7, 0, Math.PI * 2); x.stroke();
    // spokes
    x.strokeStyle = 'rgba(160,160,160,0.7)';
    x.lineWidth = 0.8;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      x.beginPath();
      x.moveTo(cx, cy);
      x.lineTo(cx + Math.cos(a) * (r - 7), cy + Math.sin(a) * (r - 7));
      x.stroke();
    }
    // hub
    x.fillStyle = '#333';
    x.beginPath(); x.arc(cx, cy, 5, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#555';
    x.beginPath(); x.arc(cx, cy, 2, 0, Math.PI * 2); x.fill();
  }

  const rw = { x: 320, y: 410, r: 62 };
  const fw = { x: 452, y: 410, r: 62 };

  // frame (drawn under wheels partly)
  x.strokeStyle = '#161616';
  x.lineWidth = 6;
  x.lineCap = 'round';
  x.beginPath();
  x.moveTo(rw.x, rw.y);            // rear hub
  x.lineTo(370, 340);              // seat tube top
  x.lineTo(420, 340);              // top tube
  x.moveTo(rw.x, rw.y);
  x.lineTo(400, 375);              // chainstay mid
  x.lineTo(fw.x, fw.y);            // to front hub (bottom tube-ish)
  x.moveTo(370, 340);
  x.lineTo(400, 375);
  x.moveTo(fw.x, fw.y);
  x.lineTo(430, 330);              // fork
  x.moveTo(420, 340);
  x.lineTo(430, 330);
  x.stroke();
  // seat stay
  x.beginPath();
  x.moveTo(rw.x, rw.y);
  x.lineTo(378, 322);
  x.lineTo(420, 340);
  x.stroke();

  // wheels
  wheel(rw.x, rw.y, rw.r);
  wheel(fw.x, fw.y, fw.r);

  // chain
  x.strokeStyle = '#3a3a3a';
  x.lineWidth = 3;
  x.beginPath();
  x.moveTo(rw.x, rw.y + 8);
  x.lineTo(378, 352);
  x.stroke();
  x.beginPath();
  x.moveTo(rw.x, rw.y - 8);
  x.lineTo(378, 330);
  x.stroke();
  // crank
  x.fillStyle = '#222';
  x.beginPath(); x.arc(378, 352, 10, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#444';
  x.beginPath(); x.arc(378, 352, 5, 0, Math.PI * 2); x.fill();
  x.strokeStyle = '#222'; x.lineWidth = 5;
  x.beginPath(); x.moveTo(378, 352); x.lineTo(392, 368); x.stroke();
  x.fillStyle = '#111';
  x.fillRect(388, 364, 9, 9);

  // fenders
  x.strokeStyle = '#1c1c1c';
  x.lineWidth = 5;
  x.beginPath(); x.arc(rw.x, rw.y, rw.r + 8, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
  x.beginPath(); x.arc(fw.x, fw.y, fw.r + 8, Math.PI * 1.15, Math.PI * 1.85); x.stroke();

  // leather seat (well-worn brown)
  const sg = x.createLinearGradient(0, 318, 0, 334);
  sg.addColorStop(0, '#7a5230');
  sg.addColorStop(0.5, '#5e3d22');
  sg.addColorStop(1, '#402816');
  x.fillStyle = sg;
  x.beginPath();
  x.moveTo(352, 324);
  x.quadraticCurveTo(360, 314, 388, 316);
  x.quadraticCurveTo(398, 318, 396, 326);
  x.quadraticCurveTo(390, 334, 366, 332);
  x.quadraticCurveTo(354, 330, 352, 324);
  x.fill();
  x.strokeStyle = 'rgba(30,18,8,0.6)';
  x.lineWidth = 1.5;
  x.stroke();
  // seat wear highlights
  x.fillStyle = 'rgba(200,170,130,0.25)';
  x.beginPath(); x.ellipse(372, 322, 10, 3, -0.1, 0, Math.PI * 2); x.fill();
  x.strokeStyle = 'rgba(35,20,10,0.5)';
  x.lineWidth = 0.7;
  for (let i = 0; i < 6; i++) {
    x.beginPath();
    const sx = 358 + i * 6;
    x.moveTo(sx, 318 + (i % 2) * 2);
    x.lineTo(sx + 3, 330 - (i % 2) * 2);
    x.stroke();
  }
  // seat post
  x.strokeStyle = '#222';
  x.lineWidth = 4;
  x.beginPath(); x.moveTo(370, 330); x.lineTo(370, 340); x.stroke();

  // handlebars
  x.strokeStyle = '#111';
  x.lineWidth = 5;
  x.beginPath(); x.moveTo(430, 330); x.lineTo(424, 308); x.stroke();
  x.lineWidth = 6;
  x.beginPath();
  x.moveTo(404, 306);
  x.quadraticCurveTo(424, 300, 444, 306);
  x.stroke();
  // black grips
  x.lineCap = 'round';
  x.strokeStyle = '#0d0d0d';
  x.lineWidth = 9;
  x.beginPath(); x.moveTo(404, 306); x.lineTo(396, 308); x.stroke();
  x.beginPath(); x.moveTo(444, 306); x.lineTo(452, 308); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,0.15)';
  x.lineWidth = 2;
  x.beginPath(); x.moveTo(404, 304); x.lineTo(397, 306); x.stroke();
  // brake lever
  x.strokeStyle = '#2a2a2a';
  x.lineWidth = 2.5;
  x.beginPath(); x.moveTo(408, 308); x.lineTo(404, 318); x.stroke();

  // kickstand
  x.strokeStyle = '#222';
  x.lineWidth = 3;
  x.beginPath(); x.moveTo(380, 380); x.lineTo(372, 452); x.stroke();

  // ground shadows under bike
  function ellipseShadow(cx, cy, rx, ry, a) {
    x.fillStyle = `rgba(20,20,20,${a})`;
    x.beginPath();
    x.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    x.fill();
  }
  x.save();
  x.globalCompositeOperation = 'multiply';
  ellipseShadow(rw.x, rw.y + rw.r + 3, 60, 8, 0.35);
  ellipseShadow(fw.x, fw.y + fw.r + 3, 60, 8, 0.35);
  ellipseShadow(386, 456, 90, 7, 0.2);
  x.restore();

  x.restore();

  // Wall-grime overlay on top of everything at wall edges
  for (let i = 0; i < 12; i++) {
    smudge(Math.random() * 80, Math.random() * 400, 40 + Math.random() * 60, 25 + Math.random() * 40, 0.05, Math.random());
    smudge(440 + Math.random() * 70, Math.random() * 400, 40 + Math.random() * 60, 25 + Math.random() * 40, 0.05, Math.random());
  }

  // vignette
  const vg = x.createRadialGradient(256, 256, 180, 256, 256, 380);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.22)');
  x.fillStyle = vg;
  x.fillRect(0, 0, 512, 512);

  // film grain
  const grain = x.createImageData(512, 512);
  for (let i = 0; i < grain.data.length; i += 4) {
    const v = Math.random() * 255;
    grain.data[i] = grain.data[i + 1] = grain.data[i + 2] = v;
    grain.data[i + 3] = 12;
  }
  x.putImageData(grain, 0, 0);
}