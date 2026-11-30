async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.replaceChildren(canvas);
  stage.style.cssText += ";overflow:hidden;background:#8b6450";
  const c = canvas.getContext("2d");
  c.scale(2, 2);

  let seed = 812736;
  const rand = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
  const R = (a, b) => a + rand() * (b - a);
  const ellipse = (x, y, rx, ry, color) => {
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = color; c.fill();
  };

  // Rough, irregularly laid masonry.
  c.fillStyle = "#948575";
  c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 30000; i++) {
    const v = rand() > .5 ? 220 : 37;
    c.fillStyle = `rgba(${v},${v-8},${v-18},${R(.02,.11)})`;
    c.fillRect(R(0,512), R(0,512), R(.3,2), R(.3,1.4));
  }
  for (let row = -1; row < 20; row++) {
    const y = row * 29;
    for (let col = -1; col < 7; col++) {
      const x = col * 93 + (row % 2 ? -45 : 0);
      const bx = x + R(1,3), by = y + R(1.5,3.6);
      const w = R(86,90), h = R(22.3,25.4);
      const shade = R(-24,22);
      const red = 143 + shade, green = 88 + shade * .78, blue = 61 + shade * .58;
      const grad = c.createLinearGradient(bx,by,bx,by+h);
      grad.addColorStop(0,`rgb(${red+16},${green+13},${blue+10})`);
      grad.addColorStop(.35,`rgb(${red},${green},${blue})`);
      grad.addColorStop(1,`rgb(${red-12},${green-10},${blue-8})`);
      c.fillStyle = grad;
      c.beginPath();
      c.moveTo(bx+2,by); c.lineTo(bx+w-3,by+R(-.5,1));
      c.lineTo(bx+w,by+3); c.lineTo(bx+w-1,by+h-2);
      c.lineTo(bx+w-4,by+h); c.lineTo(bx+2,by+h-R(0,1));
      c.lineTo(bx,by+h-3); c.lineTo(bx,by+2); c.closePath(); c.fill();
      c.strokeStyle = "rgba(51,35,24,.32)"; c.lineWidth = .7;
      c.beginPath(); c.moveTo(bx,by+h); c.lineTo(bx+w,by+h); c.lineTo(bx+w,by+2); c.stroke();
      for (let k=0;k<230;k++) {
        const light = rand() > .53;
        c.fillStyle = light ? `rgba(231,182,137,${R(.025,.19)})` : `rgba(46,32,24,${R(.03,.2)})`;
        c.fillRect(bx+R(1,w-1),by+R(1,h-1),R(.3,3.7),R(.2,1.1));
      }
      if(rand()>.65){
        c.strokeStyle="rgba(49,34,24,.23)";c.lineWidth=.45;
        c.beginPath();
        const xx=bx+R(9,w-12);
        c.moveTo(xx,by+3);c.lineTo(xx+R(-5,5),by+h*.5);c.lineTo(xx+R(-6,6),by+h-2);c.stroke();
      }
    }
  }

  // Warm directional daylight across the brick.
  let light = c.createLinearGradient(0,0,512,480);
  light.addColorStop(0,"rgba(255,222,164,.20)");
  light.addColorStop(.55,"rgba(89,63,43,.02)");
  light.addColorStop(1,"rgba(28,30,25,.25)");
  c.fillStyle=light;c.fillRect(0,0,512,512);

  const wx=365, wy=148, ww=121, wh=260, wr=ww/2;
  function arch(x,y,w,h) {
    c.beginPath();
    c.moveTo(x,y+h);c.lineTo(x,y+w/2);
    c.arc(x+w/2,y+w/2,w/2,Math.PI,Math.PI*2);
    c.lineTo(x+w,y+h);c.closePath();
  }

  // Radial brick voussoirs, rather than a flat painted arch.
  const acx=wx+wr, acy=wy+wr;
  for(let i=0;i<15;i++){
    const a=Math.PI+i*Math.PI/15+.012, b=Math.PI+(i+1)*Math.PI/15-.012;
    c.beginPath();c.arc(acx,acy,wr+23,a,b);c.arc(acx,acy,wr+3,b,a,true);c.closePath();
    const q=R(-15,18);
    c.fillStyle=`rgb(${153+q},${102+q},${72+q})`;c.fill();
    c.strokeStyle="rgba(66,46,33,.36)";c.lineWidth=.7;c.stroke();
    for(let j=0;j<17;j++){
      const aa=R(a,b),rr=R(wr+5,wr+20);
      c.fillStyle="rgba(51,36,24,.13)";c.fillRect(acx+Math.cos(aa)*rr,acy+Math.sin(aa)*rr,1.3,.8);
    }
  }
  c.save();
  c.shadowColor="rgba(20,15,10,.55)";c.shadowBlur=10;c.shadowOffsetX=4;c.shadowOffsetY=5;
  arch(wx-5,wy-5,ww+10,wh+8);c.fillStyle="#403b30";c.fill();c.restore();
  arch(wx,wy,ww,wh);c.fillStyle="#b2a083";c.fill();
  arch(wx+5,wy+6,ww-10,wh-10);c.fillStyle="#222b26";c.fill();

  c.save();
  arch(wx+10,wy+11,ww-20,wh-19);c.clip();
  let glass=c.createLinearGradient(wx,wy,wx+ww,wy+wh);
  glass.addColorStop(0,"#5d7065");glass.addColorStop(.32,"#34453d");glass.addColorStop(.66,"#202920");glass.addColorStop(1,"#51402c");
  c.fillStyle=glass;c.fillRect(wx,wy,ww,wh);
  // Interior: dim plaster, timber uprights, and a distant amber-lit doorway.
  c.fillStyle="rgba(131,104,64,.26)";c.fillRect(wx+64,wy+102,42,140);
  c.fillStyle="#201e16";c.fillRect(wx+71,wy+112,24,110);
  let door=c.createLinearGradient(wx+76,0,wx+94,0);
  door.addColorStop(0,"#79603a");door.addColorStop(.5,"#9b7843");door.addColorStop(1,"#3b3323");
  c.fillStyle=door;c.fillRect(wx+77,wy+118,17,98);
  c.fillStyle="rgba(14,20,16,.8)";c.fillRect(wx+29,wy+36,6,230);
  c.fillRect(wx,wy+186,ww,7);
  c.fillStyle="rgba(182,173,128,.16)";c.fillRect(wx+41,wy+189,51,2);
  // Individual leaded panes catch different colors of the sky.
  const step=24;
  for(let y=wy-48;y<wy+wh+48;y+=step){
    for(let x=wx-36;x<wx+ww+36;x+=step){
      c.beginPath();c.moveTo(x,y);c.lineTo(x+12,y+24);c.lineTo(x,y+48);c.lineTo(x-12,y+24);c.closePath();
      c.fillStyle=rand()>.48?`rgba(173,194,174,${R(.015,.10)})`:`rgba(4,19,15,${R(.03,.15)})`;c.fill();
    }
  }
  c.lineWidth=2.4;c.strokeStyle="rgba(13,24,21,.92)";
  for(let k=-12;k<14;k++){
    c.beginPath();c.moveTo(wx+k*24,wy-30);c.lineTo(wx+k*24+170,wy+310);c.stroke();
    c.beginPath();c.moveTo(wx+k*24,wy-30);c.lineTo(wx+k*24-170,wy+310);c.stroke();
  }
  c.lineWidth=.55;c.strokeStyle="rgba(178,180,153,.38)";
  for(let k=-12;k<14;k++){
    c.beginPath();c.moveTo(wx+k*24-.8,wy-30);c.lineTo(wx+k*24+169.2,wy+310);c.stroke();
  }
  let reflection=c.createLinearGradient(wx,wy,wx+95,wy+180);
  reflection.addColorStop(0,"rgba(205,218,190,.24)");reflection.addColorStop(.6,"rgba(137,159,142,.03)");reflection.addColorStop(1,"transparent");
  c.fillStyle=reflection;c.fillRect(wx,wy,ww,wh);
  c.restore();
  arch(wx+6,wy+7,ww-12,wh-12);c.strokeStyle="#665d46";c.lineWidth=3;c.stroke();
  c.fillStyle="#756b57";c.fillRect(wx-11,wy+wh-1,ww+23,9);
  c.fillStyle="#b4a084";c.fillRect(wx-13,wy+wh-3,ww+26,4);
  c.fillStyle="rgba(36,30,22,.4)";c.fillRect(wx-8,wy+wh+8,ww+17,3);

  // Heavy wall-mounted bronze clock case.
  const cx=183,cy=249,rad=153;
  c.save();
  c.shadowColor="rgba(22,19,12,.64)";c.shadowBlur=17;c.shadowOffsetX=9;c.shadowOffsetY=12;
  ellipse(cx,cy,rad,rad,"#272c23");c.restore();
  let rim=c.createLinearGradient(cx-rad,cy-rad,cx+rad,cy+rad);
  rim.addColorStop(0,"#a6a180");rim.addColorStop(.18,"#696e51");rim.addColorStop(.40,"#292f25");
  rim.addColorStop(.65,"#171f18");rim.addColorStop(.85,"#555d42");rim.addColorStop(1,"#222c21");
  ellipse(cx,cy,rad,rad,rim);
  c.beginPath();c.arc(cx,cy,rad-2,0,Math.PI*2);c.strokeStyle="rgba(215,199,147,.5)";c.lineWidth=1.3;c.stroke();
  ellipse(cx,cy,145,145,"#171f19");
  let lip=c.createLinearGradient(50,100,300,390);
  lip.addColorStop(0,"#c2ac6e");lip.addColorStop(.3,"#6f7450");lip.addColorStop(.7,"#414b32");lip.addColorStop(1,"#aa9560");
  ellipse(cx,cy,141.5,141.5,lip);
  ellipse(cx,cy,137.7,137.7,"#192e22");
  let face=c.createRadialGradient(cx-49,cy-70,10,cx+12,cy+30,178);
  face.addColorStop(0,"#427451");face.addColorStop(.42,"#2d6041");face.addColorStop(.8,"#234c34");face.addColorStop(1,"#173727");
  ellipse(cx,cy,135,135,face);

  c.save();c.beginPath();c.arc(cx,cy,134,0,Math.PI*2);c.clip();
  for(let i=0;i<17000;i++){
    const x=R(cx-135,cx+135),y=R(cy-135,cy+135);
    c.fillStyle=rand()>.5?`rgba(178,185,119,${R(.015,.075)})`:`rgba(3,24,14,${R(.02,.12)})`;
    c.fillRect(x,y,R(.25,1.4),R(.25,1.2));
  }
  for(let i=0;i<65;i++){
    c.strokeStyle=`rgba(187,192,137,${R(.015,.06)})`;c.lineWidth=R(.25,.6);
    const x=R(cx-130,cx+130),y=R(cy-130,cy+130);
    c.beginPath();c.moveTo(x,y);c.lineTo(x+R(-8,8),y+R(4,25));c.stroke();
  }
  c.restore();
  for(const r of [130,125,96]){
    c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);
    c.strokeStyle=r===96?"rgba(178,157,91,.35)":"rgba(198,176,112,.65)";
    c.lineWidth=r===125?.55:.85;c.stroke();
  }
  for(let i=0;i<60;i++){
    const a=i*Math.PI/30-Math.PI/2,major=i%5===0;
    c.beginPath();c.moveTo(cx+Math.cos(a)*(major?120:123),cy+Math.sin(a)*(major?120:123));
    c.lineTo(cx+Math.cos(a)*128,cy+Math.sin(a)*128);
    c.strokeStyle=major?"#d3bc7c":"#b7a56e";c.lineWidth=major?1.8:.8;c.stroke();
  }

  const nums=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6, x=cx+Math.sin(a)*109,y=cy-Math.cos(a)*109;
    c.save();c.translate(x,y);
    c.rotate(a);
    if(i>3&&i<9)c.rotate(Math.PI);
    c.font="25px Georgia, 'Times New Roman', serif";
    c.textAlign="center";c.textBaseline="middle";
    c.shadowColor="rgba(0,0,0,.75)";c.shadowBlur=1;c.shadowOffsetX=.7;c.shadowOffsetY=1;
    c.fillStyle="#d6c38a";c.fillText(nums[i],0,1);
    c.shadowColor="transparent";
    c.restore();
    // Small gilded fleur-like accents on the inner numeral ring.
    const gx=cx+Math.sin(a)*89,gy=cy-Math.cos(a)*89;
    c.save();c.translate(gx,gy);c.rotate(a);
    c.fillStyle="#a99555";
    c.beginPath();c.moveTo(0,-3.5);c.quadraticCurveTo(4,0,0,3.5);c.quadraticCurveTo(-4,0,0,-3.5);c.fill();
    ellipse(-3.7,0,.75,.75,"#beaa6a");ellipse(3.7,0,.75,.75,"#beaa6a");
    c.restore();
  }

  // Discreet old dial lettering.
  c.textAlign="center";c.fillStyle="rgba(200,184,126,.64)";
  c.font="7px Georgia,serif";c.fillText("EDWARD & SONS",cx,cy-48);
  c.font="5px Georgia,serif";c.fillText("LONDON",cx,cy-39);
  c.font="6px Georgia,serif";c.fillText("EST. 1892",cx,cy+55);

  function hand(angle,length,width){
    c.save();c.translate(cx,cy);c.rotate(angle);
    c.shadowColor="rgba(0,12,7,.8)";c.shadowBlur=3;c.shadowOffsetX=2;c.shadowOffsetY=3;
    c.beginPath();c.moveTo(0,-length);
    c.lineTo(width*.58,-length+15);c.lineTo(width*.35,-length+23);
    c.lineTo(width*.5,-25);c.quadraticCurveTo(width*1.15,-15,width*.55,-7);
    c.lineTo(width*.43,15);c.quadraticCurveTo(0,22,-width*.43,15);
    c.lineTo(-width*.55,-7);c.quadraticCurveTo(-width*1.15,-15,-width*.5,-25);
    c.lineTo(-width*.35,-length+23);c.lineTo(-width*.58,-length+15);c.closePath();
    let hg=c.createLinearGradient(-width,0,width,0);
    hg.addColorStop(0,"#756a3b");hg.addColorStop(.45,"#e1d29b");hg.addColorStop(.65,"#b6a46b");hg.addColorStop(1,"#655d36");
    c.fillStyle=hg;c.fill();c.shadowColor="transparent";
    c.strokeStyle="rgba(230,216,157,.65)";c.lineWidth=.5;c.stroke();
    c.beginPath();c.moveTo(0,-length+19);c.lineTo(0,-18);c.strokeStyle="#5e633a";c.lineWidth=1;c.stroke();
    c.restore();
  }
  hand(-(Math.PI/3)+.07,78,7);
  hand(Math.PI*2*8/60,111,4.6);
  ellipse(cx+1,cy+2,8,8,"rgba(5,19,11,.65)");
  ellipse(cx,cy,7.3,7.3,"#6e7047");
  let hub=c.createRadialGradient(cx-2,cy-3,0,cx,cy,6);
  hub.addColorStop(0,"#ece0ac");hub.addColorStop(.5,"#b7a56a");hub.addColorStop(1,"#635c35");
  ellipse(cx,cy,5.6,5.6,hub);
  ellipse(cx-1,cy-1,1.2,1.2,"#e0d29b");

  // A faint glazing sheen and accumulated dirt at the bezel.
  c.save();c.beginPath();c.arc(cx,cy,135,0,Math.PI*2);c.clip();
  let sheen=c.createLinearGradient(70,130,270,365);
  sheen.addColorStop(0,"rgba(223,236,207,.10)");sheen.addColorStop(.4,"rgba(200,220,198,.025)");
  sheen.addColorStop(.42,"rgba(255,255,255,0)");sheen.addColorStop(1,"rgba(4,18,10,.07)");
  c.fillStyle=sheen;c.fillRect(cx-140,cy-140,280,280);
  c.restore();
  c.beginPath();c.arc(cx,cy,136,0,Math.PI*2);c.strokeStyle="rgba(5,20,12,.6)";c.lineWidth=2;c.stroke();

  // Subtle photographic falloff and fine sensor grain.
  let vignette=c.createRadialGradient(232,224,130,256,256,365);
  vignette.addColorStop(0,"transparent");vignette.addColorStop(1,"rgba(27,22,16,.24)");
  c.fillStyle=vignette;c.fillRect(0,0,512,512);
  const img=c.getImageData(0,0,1024,1024), d=img.data;
  for(let i=0;i<d.length;i+=4){
    const n=(rand()-.5)*6;
    d[i]+=n;d[i+1]+=n;d[i+2]+=n;
  }
  c.putImageData(img,0,0);
}