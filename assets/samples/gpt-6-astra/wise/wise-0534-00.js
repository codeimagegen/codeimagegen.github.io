async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = 'width:100%;height:100%;display:block';
  stage.style.cssText += ';overflow:hidden;background:#b9b09a';
  stage.appendChild(canvas);
  const c = canvas.getContext('2d');
  c.scale(2, 2);

  let seed = 41891;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const range = (a, b) => a + rand() * (b - a);
  const ellipse = (x, y, rx, ry, color, rot = 0) => {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
    c.fill();
  };

  let g = c.createLinearGradient(0, 0, 0, 270);
  g.addColorStop(0, '#a8bac0');
  g.addColorStop(.55, '#d6d5bd');
  g.addColorStop(1, '#e4d0a0');
  c.fillStyle = g;
  c.fillRect(0, 0, 512, 512);
  g = c.createRadialGradient(100, 71, 2, 100, 71, 210);
  g.addColorStop(0, 'rgba(255,241,199,.67)');
  g.addColorStop(1, 'rgba(255,231,185,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, 512, 280);

  // Soft distant hills and an uneven, hazy treeline.
  c.fillStyle = '#a4a68b';
  c.beginPath();
  c.moveTo(0, 181);
  for (let x = 0; x <= 512; x += 8)
    c.lineTo(x, 166 + Math.sin(x * .014) * 15 + Math.sin(x * .043) * 5);
  c.lineTo(512, 270); c.lineTo(0, 270); c.fill();

  for (let i = 0; i < 150; i++) {
    const x = range(-20, 532), y = range(135, 200), r = range(8, 23);
    ellipse(x, y, r, r * 1.5, `rgba(${140 + rand()*28|0},${139 + rand()*24|0},${99 + rand()*25|0},.35)`);
  }

  function branch(x, y, len, angle, width, depth) {
    const ex = x + Math.cos(angle) * len;
    const ey = y + Math.sin(angle) * len;
    c.strokeStyle = depth > 2 ? '#544c38' : '#696044';
    c.lineWidth = width;
    c.beginPath(); c.moveTo(x, y);
    c.quadraticCurveTo(x + Math.cos(angle + .16) * len * .6, y + Math.sin(angle + .16) * len * .6, ex, ey);
    c.stroke();
    if (depth > 0) {
      branch(ex, ey, len * range(.57, .76), angle - range(.23, .6), width * .62, depth - 1);
      branch(ex, ey, len * range(.52, .72), angle + range(.24, .61), width * .57, depth - 1);
    }
  }

  const trees = [
    [-13,229,105,48], [40,223,100,43], [107,220,110,39],
    [165,220,85,36], [269,226,122,44], [344,225,105,47],
    [416,235,128,59], [490,242,162,65], [530,240,140,48]
  ];
  for (const [x, bottom, height, spread] of trees) {
    branch(x, bottom, height * .57, -Math.PI/2 + range(-.08,.08), height * .035, 4);
    const colors = ['#9b692e','#b37d30','#be923e','#c6a34f','#8d7538','#a75d29','#d0a951','#b58037'];
    for (let j = 0; j < 440; j++) {
      const a = rand() * Math.PI * 2, rr = Math.sqrt(rand());
      const px = x + Math.cos(a) * spread * rr;
      const py = bottom - height * .67 + Math.sin(a) * height * .44 * rr;
      const shade = colors[rand() * colors.length | 0];
      ellipse(px, py, range(1.5, 5.2), range(1.4, 4), shade, rand()*3);
    }
    for (let j = 0; j < 200; j++) {
      const a = rand()*6.28, rr = Math.sqrt(rand());
      const px = x + Math.cos(a)*spread*rr;
      const py = bottom-height*.72 + Math.sin(a)*height*.39*rr;
      ellipse(px, py, range(.7,2.2), range(.7,1.8), ['#dab761','#d3a34a','#bd8b3d','#ead08a'][rand()*4|0]);
    }
  }

  // A veil of warm distance over the lower edge of the wood.
  g = c.createLinearGradient(0, 166, 0, 256);
  g.addColorStop(0, 'rgba(226,213,172,0)');
  g.addColorStop(.7, 'rgba(221,208,163,.33)');
  g.addColorStop(1, 'rgba(218,197,143,.18)');
  c.fillStyle = g; c.fillRect(0,166,512,100);

  g = c.createLinearGradient(0,218,0,512);
  g.addColorStop(0,'#a3985d');
  g.addColorStop(.25,'#857845');
  g.addColorStop(.65,'#75623a');
  g.addColorStop(1,'#594831');
  c.fillStyle = g;
  c.beginPath(); c.moveTo(0,236);
  c.bezierCurveTo(120,219,292,223,512,236);
  c.lineTo(512,512); c.lineTo(0,512); c.fill();

  // Low, irregular furrows converge toward the back of the patch.
  for (let j = -4; j < 9; j++) {
    c.strokeStyle = 'rgba(46,42,24,.17)';
    c.lineWidth = 4 + Math.abs(j)*.4;
    c.beginPath();
    c.moveTo(250+j*23,231);
    c.bezierCurveTo(250+j*31,285,250+j*68,407,250+j*103,530);
    c.stroke();
  }

  for (let i = 0; i < 23000; i++) {
    const y = range(232,512), x = range(0,512), d = (y-220)/292;
    const bright = rand();
    c.strokeStyle = bright < .23 ? 'rgba(39,40,23,.34)' :
      bright < .57 ? 'rgba(174,150,85,.43)' : 'rgba(112,111,56,.57)';
    c.lineWidth = range(.25,.8) * (.4+d);
    c.beginPath(); c.moveTo(x,y);
    c.lineTo(x+range(-3,3)*d,y-range(1,8)*d);
    c.stroke();
  }

  function leaf(x,y,s,angle,color) {
    c.save(); c.translate(x,y); c.rotate(angle);
    c.fillStyle = color;
    c.beginPath(); c.moveTo(-s,0);
    c.lineTo(-s*.37,-s*.43); c.lineTo(-s*.19,-s*.8);
    c.lineTo(s*.2,-s*.43); c.lineTo(s*.73,-s*.28);
    c.lineTo(s,0); c.lineTo(s*.28,s*.38);
    c.lineTo(-s*.18,s*.58); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(63,46,22,.38)'; c.lineWidth=.45;
    c.beginPath(); c.moveTo(-s,0); c.lineTo(s*.78,0); c.stroke();
    c.restore();
  }

  const leafColors = ['#a2813d','#b59a51','#947137','#695d32','#c3a566','#766a3a','#a65e2d'];
  for(let i=0;i<1350;i++) {
    const y=range(235,516), d=(y-220)/292;
    leaf(range(-5,517),y,range(1,5)*d+.3,range(0,6.28),leafColors[rand()*leafColors.length|0]);
  }

  function vine(x,y,length) {
    c.strokeStyle='#42432a'; c.lineWidth=2;
    c.beginPath(); c.moveTo(x,y);
    c.bezierCurveTo(x-length*.2,y-13,x+length*.65,y+22,x+length,y-10); c.stroke();
    c.strokeStyle='#96915a'; c.lineWidth=.7; c.stroke();
    for(let j=0;j<5;j++) {
      const t=j/5, px=x+length*t, py=y+Math.sin(t*5)*7;
      c.strokeStyle='#66653b'; c.lineWidth=1;
      c.beginPath(); c.moveTo(px,py); c.quadraticCurveTo(px+7,py-14,px+16,py-12); c.stroke();
      leaf(px+17,py-12,range(4,10),range(-2,2),['#65653b','#777849','#8a8048'][rand()*3|0]);
    }
  }
  for(let i=0;i<29;i++) vine(range(-40,470),range(265,515),range(30,95));

  function pumpkin(cx, cy, r, squash = .79, phase = 0, tint = 1) {
    c.save();
    c.translate(cx,cy);
    c.rotate(-.04);
    const shadow = c.createRadialGradient(r*.15,r*.65,0,r*.15,r*.65,r*1.15);
    shadow.addColorStop(0,'rgba(22,22,12,.65)');
    shadow.addColorStop(.55,'rgba(27,25,13,.33)');
    shadow.addColorStop(1,'rgba(27,25,13,0)');
    c.save(); c.translate(0,r*.18); c.scale(1,.35);
    c.fillStyle=shadow; c.fillRect(-r*1.4,-r*1.4,r*2.9,r*3.4); c.restore();

    const w = Math.ceil(r*4.55), h = Math.ceil(r*4.0);
    const tex=document.createElement('canvas'); tex.width=w; tex.height=h;
    const tc=tex.getContext('2d'), img=tc.createImageData(w,h);
    const pitch=.22, cp=Math.cos(pitch), sp=Math.sin(pitch);
    const lobes=10, amp=.062;
    function field(x,y,z) {
      const Y=y*cp+z*sp, Z=z*cp-y*sp;
      const ang=Math.atan2(x,Z);
      const radius=(1+amp*Math.cos(lobes*ang+phase))*(1-.07*Y);
      return (x*x+Z*Z)/(radius*radius)+(Y*Y)/(squash*squash)-1;
    }
    for(let j=0;j<h;j++) {
      const yy=(j/h-.5)*2;
      for(let i=0;i<w;i++) {
        const xx=(i/w-.5)*2.275;
        if(xx*xx+yy*yy>1.75) continue;
        let prev=1.35, z=prev, found=false;
        for(let k=1;k<=35;k++) {
          z=1.35-k*.075;
          if(field(xx,yy,z)<=0) {found=true;break;}
          prev=z;
        }
        if(!found) continue;
        let lo=z, hi=prev;
        for(let k=0;k<9;k++) {
          const mid=(lo+hi)*.5;
          if(field(xx,yy,mid)>0) hi=mid; else lo=mid;
        }
        z=(hi+lo)*.5;
        const e=.003;
        let nx=field(xx+e,yy,z)-field(xx-e,yy,z);
        let ny=field(xx,yy+e,z)-field(xx,yy-e,z);
        let nz=field(xx,yy,z+e)-field(xx,yy,z-e);
        const nn=Math.hypot(nx,ny,nz); nx/=nn; ny/=nn; nz/=nn;
        const Y=yy*cp+z*sp, Z=z*cp-yy*sp;
        const a=Math.atan2(xx,Z);
        const groove=Math.pow((1-Math.cos(lobes*a+phase))*.5,5);
        const light=Math.max(0,-nx*.49-ny*.64+nz*.59);
        const fine=(Math.sin(a*115+Y*15)+Math.sin(a*229-Y*21))*.5;
        const noise=(rand()-.5)*8;
        const tone=.29+.73*light;
        const mottling=1+.035*Math.sin(xx*37+Math.sin(yy*19))*Math.sin(yy*43+z*20);
        const spec=Math.pow(Math.max(0,-nx*.29-ny*.43+nz*.855),22)*18;
        const crevice=1-.19*groove;
        const bottom=1-.13*Math.max(0,Y);
        let red=(218*tone*crevice*mottling*bottom+spec+fine*2+noise)*tint;
        let green=(98*tone*crevice*mottling*bottom+spec*.83+fine*1.6+noise*.58)*tint;
        let blue=19*tone+spec*.42+noise*.27;
        // The flattened crown is stained and weathered around the stem.
        const crown=Math.max(0,(-Y/squash-.85)/.15);
        red*=1-crown*.22; green*=1-crown*.13;
        const p=(j*w+i)*4;
        img.data[p]=red; img.data[p+1]=green; img.data[p+2]=blue; img.data[p+3]=255;
      }
    }
    tc.putImageData(img,0,0);
    c.drawImage(tex,-r*1.1375,-r,r*2.275,r*2);

    const sy=-r*squash*.92;
    ellipse(0,sy+4*r/70,r*.145,r*.053,'#594b25',-.1);
    c.save(); c.translate(0,sy);
    const stem=r*.38;
    c.fillStyle='#555135';
    c.beginPath(); c.moveTo(-r*.073,3);
    c.bezierCurveTo(-r*.065,-stem*.3,-r*.01,-stem*.65,-r*.07,-stem);
    c.lineTo(r*.015,-stem*1.06);
    c.bezierCurveTo(r*.11,-stem*.65,r*.07,-stem*.2,r*.09,2);
    c.closePath(); c.fill();
    c.strokeStyle='#a3985d'; c.lineWidth=Math.max(.6,r*.018);
    for(let j=0;j<3;j++) {
      const sx=-r*.042+j*r*.035;
      c.beginPath(); c.moveTo(sx,0);
      c.bezierCurveTo(sx-r*.01,-stem*.3,sx+r*.025,-stem*.7,sx-r*.025,-stem*.96);
      c.stroke();
    }
    ellipse(-r*.027,-stem*1.015,r*.045,r*.018,'#aaa074',-.2);
    c.restore();
    c.restore();
  }

  // The smaller fruit disappears into the grass in the distance.
  const back = [];
  for(let i=0;i<27;i++) {
    const y=range(242,286);
    back.push([range(-10,525),y,6+(y-240)*.21,range(.7,.86),range(0,6.28),range(.85,1.08)]);
  }
  back.sort((a,b)=>a[1]-b[1]).forEach(p=>pumpkin(...p));
  [
    [31,294,24,.80,.6,.95],
    [123,283,20,.79,1,1.05],
    [307,283,25,.78,2,.93],
    [377,296,27,.82,0,1],
    [491,293,25,.75,.2,.96],
    [165,310,30,.78,1,.96],
    [65,330,38,.76,2,1],
    [443,337,48,.77,1,.97],
    [251,339,49,.82,.2,1.06],
    [-16,387,43,.77,2,.94],
    [156,380,43,.83,1,.9],
    [93,426,77,.81,.5,1.04],
    [346,433,88,.79,1,1.03],
    [505,449,48,.89,.4,.91]
  ].forEach(p=>pumpkin(...p));

  // Overlapping dry grass, curled leaves, and trailing tendrils anchor the fruit.
  for(let i=0;i<150;i++) {
    const x=range(0,512), y=range(463,525);
    if(rand()<.45) leaf(x,y,range(2,7),range(0,6.28),leafColors[rand()*leafColors.length|0]);
    c.strokeStyle=['#a29355','#6d703d','#bdad72','#4b4f2a'][rand()*4|0];
    c.lineWidth=range(.45,1.1);
    c.beginPath(); c.moveTo(x,y);
    c.quadraticCurveTo(x+range(-7,7),y-range(5,15),x+range(-13,13),y-range(10,27));
    c.stroke();
  }
  vine(184,482,58);
  vine(-14,483,43);
  c.strokeStyle='#8c8753'; c.lineWidth=1.1;
  c.beginPath();
  for(let t=0;t<15;t+=.08) {
    const rr=8*(1-t/18);
    const x=231+Math.cos(t)*rr, y=486+Math.sin(t)*rr*.6;
    t===0?c.moveTo(x,y):c.lineTo(x,y);
  }
  c.stroke();

  // Restrained photographic grain and soft lens falloff.
  const grain=document.createElement('canvas');
  grain.width=grain.height=1024;
  const gc=grain.getContext('2d'), gi=gc.createImageData(1024,1024);
  for(let p=0;p<gi.data.length;p+=4) {
    const v=rand()>.5?255:0;
    gi.data[p]=gi.data[p+1]=gi.data[p+2]=v;
    gi.data[p+3]=rand()*8;
  }
  gc.putImageData(gi,0,0);
  c.drawImage(grain,0,0,512,512);
  g=c.createRadialGradient(253,255,155,255,260,370);
  g.addColorStop(0,'rgba(36,29,14,0)');
  g.addColorStop(1,'rgba(36,29,14,.23)');
  c.fillStyle=g; c.fillRect(0,0,512,512);
}