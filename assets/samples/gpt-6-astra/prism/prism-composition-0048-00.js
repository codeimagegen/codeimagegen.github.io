async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = 'width:100%;height:100%;display:block;';
  stage.style.cssText += ';overflow:hidden;background:#29492c;';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);
  let seed = 1948;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const range = (a, b) => a + rand() * (b - a);
  const ellipse = (x, y, rx, ry, color, angle = 0) => {
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
  };
  const bg = ctx.createLinearGradient(0, 0, 480, 512);
  bg.addColorStop(0, '#526a32');
  bg.addColorStop(.38, '#294d30');
  bg.addColorStop(.75, '#174a36');
  bg.addColorStop(1, '#50733b');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 512, 512);

  ctx.save();
  ctx.filter = 'blur(23px)';
  for (let i = 0; i < 85; i++) {
    ellipse(range(-40, 552), range(-40, 552), range(15, 95), range(12, 76),
      ['#8a9a49', '#153e2d', '#46794c', '#6d8543', '#163c2d', '#abc16b'][i % 6],
      range(0, 6));
  }
  ctx.restore();
  ctx.save(); ctx.filter = 'blur(11px)';
  for (let i = 0; i < 22; i++) {
    ellipse(range(0, 512), range(0, 512), range(5, 29), range(5, 29),
      `rgba(213,227,142,${range(.035, .16)})`);
  }
  ctx.strokeStyle = '#527946'; ctx.lineWidth = 9;
  for (const x of [36, 442, 483]) {
    ctx.beginPath(); ctx.moveTo(x, 530); ctx.quadraticCurveTo(x - 32, 344, x + 7, 215); ctx.stroke();
  }
  function distantFlower(x, y, r) {
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5;
      ellipse(x + Math.cos(a) * r * .48, y + Math.sin(a) * r * .23,
        r * .58, r * .18, i % 2 ? '#d6b62a' : '#e8c540', a);
    }
    ellipse(x, y - 3, r * .22, r * .17, '#7e6827');
  }
  distantFlower(447, 195, 42);
  distantFlower(36, 341, 39);
  distantFlower(494, 413, 52);
  ctx.restore();

  // The sharply focused plant.
  ctx.save();
  ctx.shadowColor = 'rgba(9,31,15,.25)'; ctx.shadowBlur = 5;
  const stem = ctx.createLinearGradient(260, 0, 279, 0);
  stem.addColorStop(0, '#294c20'); stem.addColorStop(.48, '#73933d'); stem.addColorStop(1, '#314f24');
  ctx.strokeStyle = stem; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(258, 530); ctx.bezierCurveTo(276, 467, 280, 422, 270, 363); ctx.stroke();
  ctx.restore();
  function leaf(x, y, angle, length) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
    let g = ctx.createLinearGradient(0, -15, 0, 16);
    g.addColorStop(0, '#739847'); g.addColorStop(.5, '#406b35'); g.addColorStop(1, '#244e2b');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(length * .3, -29, length * .76, -24, length, -3);
    ctx.bezierCurveTo(length * .65, 11, length * .31, 25, 0, 0); ctx.fill();
    ctx.strokeStyle = 'rgba(177,193,99,.4)'; ctx.lineWidth = .8;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(length - 4, -3); ctx.stroke();
    for (let i = 1; i < 7; i++) {
      const xx = length * i / 8;
      ctx.beginPath(); ctx.moveTo(xx, -1); ctx.lineTo(xx + 10, -14 * Math.sin(i / 8 * Math.PI)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(xx, 0); ctx.lineTo(xx + 9, 12 * Math.sin(i / 8 * Math.PI)); ctx.stroke();
    }
    ctx.restore();
  }
  leaf(273, 447, -.6, 103);
  leaf(267, 475, -2.68, 88);

  // Individual curved, veined yellow ray florets.
  const fx = 270, fy = 364;
  function petal(a, length, width, front) {
    ctx.save(); ctx.translate(fx, fy); ctx.rotate(a);
    const g = ctx.createLinearGradient(0, 0, length, 0);
    g.addColorStop(0, '#b28109'); g.addColorStop(.22, '#e6b209');
    g.addColorStop(.55, front ? '#ffda19' : '#f5c50e');
    g.addColorStop(.86, '#ffe44d'); g.addColorStop(1, '#e6bb1e');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(5, -4);
    ctx.bezierCurveTo(length * .4, -width * .75, length * .83, -width * .6, length, -3);
    ctx.bezierCurveTo(length + 3, 1, length - 3, 4, length - 6, 4);
    ctx.bezierCurveTo(length - 2, 11, length * .7, width * .68, length * .33, width * .35);
    ctx.quadraticCurveTo(10, 5, 5, -4); ctx.fill();
    ctx.save(); ctx.clip();
    for (let i = 0; i < 9; i++) {
      let yy = (i - 4) * width / 12;
      ctx.strokeStyle = i % 3 ? 'rgba(172,116,0,.12)' : 'rgba(255,249,131,.48)';
      ctx.lineWidth = range(.35, .8);
      ctx.beginPath(); ctx.moveTo(8, yy * .1);
      ctx.bezierCurveTo(length * .4, yy, length * .75, yy * 1.4, length + 1, yy * .4); ctx.stroke();
    }
    ctx.restore(); ctx.restore();
  }
  for (let i = 0; i < 15; i++) petal(i * Math.PI * 2 / 15 + .1, range(66, 105), range(15, 23), false);
  for (let i = 0; i < 12; i++) petal(i * Math.PI * 2 / 12 + .32, range(56, 91), range(18, 27), true);
  let disk = ctx.createRadialGradient(fx - 7, fy - 11, 1, fx, fy, 28);
  disk.addColorStop(0, '#9e7820'); disk.addColorStop(.5, '#92601a'); disk.addColorStop(1, '#cf990b');
  ellipse(fx, fy - 3, 30, 22, disk);
  for (let i = 0; i < 680; i++) {
    const a = rand() * Math.PI * 2, r = Math.sqrt(rand());
    const x = fx + Math.cos(a) * r * 29, y = fy - 3 + Math.sin(a) * r * 21;
    ellipse(x, y, range(.65, 1.6), range(.6, 1.6),
      ['#f4c826', '#b58912', '#62451a', '#d8a519', '#edbe2d'][i % 5]);
    if (i % 5 === 0) ellipse(x - .3, y - .7, .5, .5, '#ffe76a');
  }

  // Swallowtail: hindwings lie under the forewings.
  ctx.save(); ctx.translate(259, 235); ctx.rotate(-.13);
  const fore = new Path2D();
  fore.moveTo(-4, 0);
  fore.bezierCurveTo(-29, -48, -92, -120, -167, -159);
  fore.bezierCurveTo(-181, -165, -187, -155, -182, -136);
  fore.bezierCurveTo(-179, -114, -170, -84, -159, -64);
  fore.quadraticCurveTo(-158, -54, -148, -49);
  fore.quadraticCurveTo(-148, -36, -136, -34);
  fore.quadraticCurveTo(-133, -21, -120, -20);
  fore.quadraticCurveTo(-115, -7, -103, -8);
  fore.quadraticCurveTo(-96, 5, -83, 2);
  fore.quadraticCurveTo(-74, 16, -61, 10);
  fore.bezierCurveTo(-36, 14, -17, 8, -4, 0);
  fore.closePath();
  const hind = new Path2D();
  hind.moveTo(-7, 3);
  hind.bezierCurveTo(-41, -9, -105, -30, -130, -11);
  hind.bezierCurveTo(-146, 9, -136, 37, -124, 50);
  hind.quadraticCurveTo(-127, 65, -112, 65);
  hind.quadraticCurveTo(-116, 80, -100, 80);
  hind.bezierCurveTo(-98, 92, -97, 119, -90, 127);
  hind.bezierCurveTo(-83, 131, -82, 111, -80, 89);
  hind.quadraticCurveTo(-70, 100, -60, 89);
  hind.quadraticCurveTo(-46, 97, -37, 82);
  hind.quadraticCurveTo(-23, 87, -18, 67);
  hind.bezierCurveTo(-9, 47, -6, 25, -7, 3); hind.closePath();

  function wing(path, side, isHind) {
    ctx.save(); ctx.scale(side, 1);
    if (side < 0) { ctx.rotate(.045); ctx.scale(.97, 1.02); }
    ctx.shadowColor = 'rgba(7,17,15,.3)'; ctx.shadowBlur = 3;
    const g = ctx.createLinearGradient(-170, -145, -15, 75);
    g.addColorStop(0, '#222824'); g.addColorStop(.4, '#111b1a');
    g.addColorStop(.75, '#0e1718'); g.addColorStop(1, '#29312b');
    ctx.fillStyle = g; ctx.fill(path); ctx.shadowBlur = 0;
    ctx.save(); ctx.clip(path);
    for (let i = 0; i < 6200; i++) {
      const x = range(-190, 0), y = range(-170, 130);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(172,176,138,.075)' : 'rgba(2,7,9,.15)';
      ctx.fillRect(x, y, range(.35, 1.15), range(.25, .8));
    }
    ctx.strokeStyle = 'rgba(109,119,93,.22)'; ctx.lineWidth = .65;
    const ends = isHind ? [[-130,23],[-115,57],[-99,77],[-88,120],[-62,84],[-40,81],[-23,64]] :
      [[-180,-150],[-170,-112],[-155,-67],[-140,-41],[-119,-23],[-96,-4],[-65,9]];
    for (const [x,y] of ends) {
      ctx.beginPath(); ctx.moveTo(-8, 0); ctx.quadraticCurveTo(x * .56, y * .3 - 17, x, y); ctx.stroke();
    }
    function mark(x,y,rx,ry,angle,color) {
      ctx.save(); ctx.translate(x,y); ctx.rotate(angle);
      ctx.beginPath(); ctx.moveTo(-rx, -ry * .45);
      ctx.bezierCurveTo(-rx * .6, -ry * 1.1, rx * .65, -ry, rx, -ry * .36);
      ctx.lineTo(rx * .76, ry * .69);
      ctx.quadraticCurveTo(0, ry * 1.04, -rx * .83, ry * .55); ctx.closePath();
      ctx.fillStyle = color; ctx.fill();
      ctx.restore();
    }
    if (!isHind) {
      const spots = [
        [-163,-132,3.2,6,-.48],[-155,-111,4.1,7,-.55],[-145,-91,4.4,7.6,-.6],
        [-133,-73,4.9,8,-.72],[-120,-56,5.3,8,-.8],[-103,-42,5.5,8,-.98],
        [-85,-31,5.1,7,-1.1],[-65,-23,4.3,6,-1.2],[-45,-17,3,4,-1.2]
      ];
      spots.forEach((p,i) => mark(...p, i % 3 ? '#e1dfb5' : '#efebce'));
      const outer = [[-176,-137],[-168,-111],[-156,-86],[-143,-63],[-128,-44],[-110,-28],[-90,-15],[-68,-6]];
      outer.forEach(([x,y],i) => mark(x,y,2.1,3.5,-.5-i*.1,'#d9dab9'));
      ctx.strokeStyle = 'rgba(161,171,137,.19)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(-14,-7); ctx.bezierCurveTo(-66,-44,-106,-107,-169,-146); ctx.stroke();
    } else {
      const blue = [[-121,23,5,10,-.2],[-110,41,6,11,-.45],[-94,55,7,12,-.65],
        [-75,64,7,11,-1],[-56,64,6,10,-1.3],[-38,55,5,9,-1.4]];
      blue.forEach((p,i) => {
        mark(...p, ['#467c93','#5b9cb9','#326b8a','#6dacc1'][i%4]);
        for(let j=0;j<25;j++) {
          ellipse(p[0]+range(-4,4),p[1]+range(-6,6),range(.25,.8),.4,
            j%2 ? 'rgba(162,214,223,.45)' : 'rgba(8,24,39,.38)');
        }
      });
      [[-130,28],[-119,50],[-105,66],[-70,81],[-49,80],[-29,65]].forEach(([x,y]) =>
        mark(x,y,3.4,4.1,-.7,'#e8dfae'));
      ellipse(-28, 56, 7.4, 8.4, '#d19845', -.4);
      ellipse(-28, 54, 4.6, 5.7, '#111c22', -.4);
      ellipse(-30, 52, 2.1, 3.1, '#5892b0', -.4);
      ctx.strokeStyle = '#c8c6a0'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(-91,106); ctx.quadraticCurveTo(-91,119,-89,123); ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(160,164,132,.38)'; ctx.lineWidth = .65; ctx.stroke(path);
    ctx.restore();
  }
  wing(hind, 1, true); wing(hind, -1, true);
  wing(fore, 1, false); wing(fore, -1, false);

  // Slender jointed legs reaching the flower.
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const y = 6 + i * 10;
      ctx.strokeStyle = '#171c17'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(side * 4, y);
      ctx.lineTo(side * (13 + i * 5), y + 25);
      ctx.lineTo(side * (15 + i * 7), 79 + i * 10);
      ctx.lineTo(side * (9 + i * 8), 107 + i * 5); ctx.stroke();
      ctx.strokeStyle = 'rgba(200,192,134,.6)'; ctx.lineWidth = .45;
      ctx.beginPath(); ctx.moveTo(side * (13 + i * 5), y + 25);
      ctx.lineTo(side * (15 + i * 7), 79 + i * 10); ctx.stroke();
    }
  }
  const body = ctx.createLinearGradient(-8,0,8,0);
  body.addColorStop(0,'#0a1213'); body.addColorStop(.4,'#465046');
  body.addColorStop(.6,'#202d2a'); body.addColorStop(1,'#080e10');
  ellipse(0,38,6,45,body);
  for(let i=0;i<10;i++) {
    ctx.strokeStyle='rgba(6,13,14,.7)'; ctx.lineWidth=1;
    ctx.beginPath(); ctx.ellipse(0,8+i*7,5.5,2.4,0,0,Math.PI); ctx.stroke();
    ellipse(-4.5,10+i*6,1,1.7,'#c5c5a0',-.1);
    ellipse(4.4,10+i*6,.8,1.5,'#9baf93',.1);
  }
  ellipse(0,-3,8.8,19,body);
  for(let i=0;i<150;i++){
    const a=range(0,Math.PI*2), r=Math.sqrt(rand());
    const x=Math.cos(a)*8*r, y=-3+Math.sin(a)*18*r;
    ctx.strokeStyle=i%3?'rgba(169,177,143,.3)':'rgba(5,12,13,.7)';
    ctx.lineWidth=.45; ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+range(-1,1),y-2.1);ctx.stroke();
  }
  ellipse(0,-25,6.8,7.1,'#151e1a');
  ellipse(-5,-25,2.4,3.3,'#060e0e'); ellipse(5,-25,2.3,3.3,'#0a1210');
  ellipse(-5.5,-26.5,.65,1,'#7b8771');
  for(const s of [-1,1]){
    ctx.strokeStyle='#16231c';ctx.lineWidth=1;
    ctx.beginPath();ctx.moveTo(s*3,-29);ctx.bezierCurveTo(s*9,-42,s*16,-53,s*23,-57);ctx.stroke();
    ellipse(s*23,-57,1.5,3,'#17211b',s*.85);
    ctx.strokeStyle='rgba(217,219,168,.4)';ctx.lineWidth=.35;
    ctx.beginPath();ctx.moveTo(s*4,-30);ctx.quadraticCurveTo(s*12,-49,s*22,-56);ctx.stroke();
  }
  ctx.restore();

  // Subtle optical falloff and fine photographic grain.
  const vignette = ctx.createRadialGradient(265,245,125,256,256,370);
  vignette.addColorStop(0,'rgba(0,0,0,0)');
  vignette.addColorStop(1,'rgba(7,23,13,.23)');
  ctx.fillStyle=vignette;ctx.fillRect(0,0,512,512);
  const image=ctx.getImageData(0,0,1024,1024), d=image.data;
  for(let i=0;i<d.length;i+=4){
    const n=(rand()-.5)*3;
    d[i]+=n;d[i+1]+=n;d[i+2]+=n;
  }
  ctx.putImageData(image,0,0);
}