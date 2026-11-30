async function render(stage) {
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.background = 'radial-gradient(circle at 50% 40%, #fdf2f4 0%, #f6e3e6 55%, #eed3d8 100%)';
  stage.style.overflow = 'hidden';

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '512');
  svg.setAttribute('height', '512');
  svg.setAttribute('viewBox', '0 0 512 512');
  svg.style.position = 'absolute';
  stage.appendChild(svg);

  const shadow = () => {
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    defs.innerHTML = `
      <radialGradient id="bodyG" cx="45%" cy="35%" r="75%">
        <stop offset="0%" stop-color="#f9c9d3"/>
        <stop offset="60%" stop-color="#f0aebd"/>
        <stop offset="100%" stop-color="#dd93a6"/>
      </radialGradient>
      <radialGradient id="headG" cx="45%" cy="35%" r="75%">
        <stop offset="0%" stop-color="#fbcdd6"/>
        <stop offset="70%" stop-color="#f2b3c1"/>
        <stop offset="100%" stop-color="#e09aae"/>
      </radialGradient>
      <radialGradient id="earG" cx="50%" cy="60%" r="70%">
        <stop offset="0%" stop-color="#f7bccb"/>
        <stop offset="100%" stop-color="#e39aab"/>
      </radialGradient>
      <radialGradient id="innerEar" cx="50%" cy="50%" r="60%">
        <stop offset="0%" stop-color="#f5d3d9"/>
        <stop offset="100%" stop-color="#e8b7bf"/>
      </radialGradient>
      <radialGradient id="bellyG" cx="50%" cy="40%" r="70%">
        <stop offset="0%" stop-color="#fde7ec"/>
        <stop offset="100%" stop-color="#f6cdd7"/>
      </radialGradient>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.2"/>
      </filter>
      <filter id="fuzz" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="2.5"/>
        <feGaussianBlur stdDeviation="0.4"/>
      </filter>
      <filter id="dropSh" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#b58a96" flood-opacity="0.45"/>
      </filter>
    `;
    svg.appendChild(defs);
  };
  shadow();

  const el = (tag, attrs) => {
    const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  };

  // ground shadow
  svg.appendChild(el('ellipse', {cx:256, cy:462, rx:150, ry:26, fill:'#c9a2ad', opacity:'0.5', filter:'url(#soft)'}));

  const g = el('g', {filter:'url(#dropSh)'});
  svg.appendChild(g);

  // hind feet
  g.appendChild(el('ellipse', {cx:190, cy:432, rx:42, ry:26, fill:'url(#earG)'}));
  g.appendChild(el('ellipse', {cx:322, cy:432, rx:42, ry:26, fill:'url(#earG)'}));

  // body
  g.appendChild(el('ellipse', {cx:256, cy:340, rx:118, ry:130, fill:'url(#bodyG)'}));

  // belly patch
  g.appendChild(el('ellipse', {cx:256, cy:360, rx:66, ry:88, fill:'url(#bellyG)', filter:'url(#soft)'}));

  // arms
  g.appendChild(el('ellipse', {cx:152, cy:330, rx:26, ry:56, fill:'url(#earG)', transform:'rotate(14 152 330)'}));
  g.appendChild(el('ellipse', {cx:360, cy:330, rx:26, ry:56, fill:'url(#earG)', transform:'rotate(-14 360 330)'}));

  // ears
  const earL = el('g', {transform:'rotate(-22 200 130)'});
  earL.appendChild(el('ellipse', {cx:200, cy:130, rx:38, ry:105, fill:'url(#earG)'}));
  earL.appendChild(el('ellipse', {cx:200, cy:138, rx:22, ry:78, fill:'url(#innerEar)', filter:'url(#soft)'}));
  g.appendChild(earL);
  const earR = el('g', {transform:'rotate(22 312 130)'});
  earR.appendChild(el('ellipse', {cx:312, cy:130, rx:38, ry:105, fill:'url(#earG)'}));
  earR.appendChild(el('ellipse', {cx:312, cy:138, rx:22, ry:78, fill:'url(#innerEar)', filter:'url(#soft)'}));
  g.appendChild(earR);

  // head
  g.appendChild(el('ellipse', {cx:256, cy:212, rx:105, ry:95, fill:'url(#headG)'}));

  // face group
  const face = el('g', {});
  g.appendChild(face);

  // cheek blush
  face.appendChild(el('ellipse', {cx:212, cy:232, rx:16, ry:10, fill:'#f2b6c6', opacity:'0.85', filter:'url(#soft)'}));
  face.appendChild(el('ellipse', {cx:300, cy:232, rx:16, ry:10, fill:'#f2b6c6', opacity:'0.85', filter:'url(#soft)'}));

  // eyes (closed, gentle)
  face.appendChild(el('path', {d:'M222 214 q10 10 20 0', stroke:'#5c4046', 'stroke-width':'3.5', fill:'none', 'stroke-linecap':'round'}));
  face.appendChild(el('path', {d:'M270 214 q10 10 20 0', stroke:'#5c4046', 'stroke-width':'3.5', fill:'none', 'stroke-linecap':'round'}));

  // nose
  face.appendChild(el('path', {d:'M250 226 q6 6 12 0 q-6 8 -12 0', fill:'#c98a9b'}));

  // mouth
  face.appendChild(el('path', {d:'M256 232 q-6 10 -12 8', stroke:'#a87383', 'stroke-width':'2.5', fill:'none', 'stroke-linecap':'round'}));
  face.appendChild(el('path', {d:'M256 232 q6 10 12 8', stroke:'#a87383', 'stroke-width':'2.5', fill:'none', 'stroke-linecap':'round'}));

  // plush fuzz texture overlay
  const fuzz = el('ellipse', {cx:256, cy:290, rx:170, ry:210, fill:'none', stroke:'#ffffff', 'stroke-width':'0.6', opacity:'0.12', filter:'url(#fuzz)'});
  g.appendChild(fuzz);

  // highlight sheen
  g.appendChild(el('ellipse', {cx:222, cy:170, rx:52, ry:34, fill:'#ffffff', opacity:'0.18', filter:'url(#soft)'}));
  g.appendChild(el('ellipse', {cx:225, cy:300, rx:40, ry:55, fill:'#ffffff', opacity:'0.10', filter:'url(#soft)'}));

  // small tag on ear (Jellycat style)
  const tag = el('g', {transform:'rotate(8 352 78)'});
  tag.appendChild(el('rect', {x:344, y:60, width:26, height:40, rx:5, fill:'#fff8f6', stroke:'#dcb6be', 'stroke-width':'1.5'}));
  tag.appendChild(el('text', {x:357, y:78, 'text-anchor':'middle', 'font-size':'8', fill:'#b78a96', 'font-family':'Georgia, serif', 'font-style':'italic'}));
  tag.lastChild.textContent = 'Jellycat';
  g.appendChild(tag);
}