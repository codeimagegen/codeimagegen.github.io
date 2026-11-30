async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#ddd7e4;";
  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" role="img" aria-label="Five clocks behind a stone candle resting atop a purple koala">
    <defs>
      <linearGradient id="wall" x2="0" y2="1"><stop stop-color="#eee9ed"/><stop offset=".68" stop-color="#d4ced8"/><stop offset="1" stop-color="#bcb5c1"/></linearGradient>
      <radialGradient id="glow"><stop stop-color="#fff9e8" stop-opacity=".75"/><stop offset="1" stop-color="#fff9e8" stop-opacity="0"/></radialGradient>
      <linearGradient id="wood" x2="1" y2="1"><stop stop-color="#46342e"/><stop offset=".4" stop-color="#8a6047"/><stop offset=".72" stop-color="#553b31"/><stop offset="1" stop-color="#332925"/></linearGradient>
      <linearGradient id="rim" x2="0" y2="1"><stop stop-color="#e4c990"/><stop offset=".3" stop-color="#866442"/><stop offset=".56" stop-color="#d9bc81"/><stop offset="1" stop-color="#60472f"/></linearGradient>
      <radialGradient id="dial"><stop stop-color="#fffef6"/><stop offset=".8" stop-color="#ece8d9"/><stop offset="1" stop-color="#d3cbbb"/></radialGradient>
      <linearGradient id="stone" x2="1" y2=".3"><stop stop-color="#656570"/><stop offset=".22" stop-color="#c1bec0"/><stop offset=".48" stop-color="#88868a"/><stop offset=".7" stop-color="#d2ceca"/><stop offset="1" stop-color="#77747b"/></linearGradient>
      <linearGradient id="candle" x2="1" y2=".3"><stop stop-color="#b5aeb0"/><stop offset=".2" stop-color="#eee6dc"/><stop offset=".53" stop-color="#d0c7c1"/><stop offset=".84" stop-color="#f1e9dc"/><stop offset="1" stop-color="#aaa2a1"/></linearGradient>
      <linearGradient id="fur" x2=".85" y2="1"><stop stop-color="#c49bd8"/><stop offset=".35" stop-color="#956ab7"/><stop offset=".73" stop-color="#704890"/><stop offset="1" stop-color="#4e326e"/></linearGradient>
      <radialGradient id="ear"><stop stop-color="#f3c6d5"/><stop offset=".65" stop-color="#bd83b5"/><stop offset="1" stop-color="#77509a"/></radialGradient>
      <linearGradient id="muzzle" x2="0" y2="1"><stop stop-color="#f5e9ee"/><stop offset="1" stop-color="#c9b6cc"/></linearGradient>
      <radialGradient id="flame"><stop stop-color="#fffbd1"/><stop offset=".35" stop-color="#ffdc64"/><stop offset=".72" stop-color="#fa8d35"/><stop offset="1" stop-color="#e65c28"/></radialGradient>
      <filter id="shadow" x="-40%" y="-40%" width="180%" height="190%"><feGaussianBlur in="SourceAlpha" stdDeviation="5"/><feOffset dy="5"/><feComponentTransfer><feFuncA type="linear" slope=".32"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <filter id="soft"><feGaussianBlur stdDeviation="9"/></filter>
      <pattern id="grain" width="29" height="27" patternUnits="userSpaceOnUse">
        <circle cx="4" cy="7" r="1" fill="#fff" opacity=".18"/><circle cx="20" cy="18" r=".8" fill="#332e38" opacity=".13"/><path d="M2 23l5-1M17 4l4 1" stroke="#fff" stroke-opacity=".1"/>
      </pattern>
    </defs>

    <rect width="512" height="512" fill="url(#wall)"/>
    <ellipse cx="256" cy="155" rx="245" ry="194" fill="url(#glow)"/>
    <path d="M0 407 Q120 390 256 403 T512 396V512H0Z" fill="#b6aebb" opacity=".45"/>
    <ellipse cx="256" cy="484" rx="191" ry="23" fill="#51475b" opacity=".2" filter="url(#soft)"/>

    <g opacity=".98">
      ${[
        [64,107,52,"#704b35"],
        [158,91,58,"#463a35"],
        [256,104,65,"#75543b"],
        [354,91,58,"#51413a"],
        [449,107,52,"#74543c"]
      ].map(([x,y,r,c],i)=>`
        <g transform="translate(${x} ${y})" filter="url(#shadow)">
          <circle r="${r+5}" fill="#3d3334" opacity=".55"/>
          <circle r="${r}" fill="${c}"/>
          <circle r="${r-5}" fill="url(#rim)"/>
          <circle r="${r-10}" fill="#40352f"/>
          <circle r="${r-12}" fill="url(#dial)" stroke="#f3e5bd" stroke-width="1.5"/>
          <circle r="${r-17}" fill="none" stroke="#c8b88e" stroke-width=".8"/>
          ${Array.from({length:60},(_,j)=>{
            const a=j*Math.PI/30, ro=r-14, ri=ro-(j%5===0?5:2.2);
            return `<path d="M${Math.sin(a)*ri} ${-Math.cos(a)*ri}L${Math.sin(a)*ro} ${-Math.cos(a)*ro}" stroke="${j%5===0?"#52463d":"#8d8272"}" stroke-width="${j%5===0?1.5:.65}"/>`;
          }).join("")}
          ${Array.from({length:12},(_,j)=>{
            const a=j*Math.PI/6, tx=Math.sin(a)*(r-25),ty=-Math.cos(a)*(r-25);
            return `<circle cx="${tx}" cy="${ty}" r="${r>60?1.7:1.35}" fill="#51483e"/>`;
          }).join("")}
          <path d="M0 0L${Math.sin((i*1.1+1)*Math.PI/6)*(r*.45)} ${-Math.cos((i*1.1+1)*Math.PI/6)*(r*.45)}" stroke="#3b3530" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M0 0L${Math.sin((i*1.7+2)*Math.PI/6)*(r*.63)} ${-Math.cos((i*1.7+2)*Math.PI/6)*(r*.63)}" stroke="#55473b" stroke-width="1.7" stroke-linecap="round"/>
          <circle r="3.1" fill="#a37b48"/><circle r="1.2" fill="#f3dfac"/>
          <path d="M-${r*.52} -${r*.54}Q0 -${r*.94} ${r*.49} -${r*.58}" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>
        </g>`).join("")}
    </g>

    <!-- Koala ears and body -->
    <g filter="url(#shadow)">
      <ellipse cx="256" cy="429" rx="108" ry="86" fill="url(#fur)"/>
      <ellipse cx="176" cy="341" rx="54" ry="59" transform="rotate(-23 176 341)" fill="url(#fur)" stroke="#684681" stroke-width="2"/>
      <ellipse cx="176" cy="341" rx="36" ry="41" transform="rotate(-23 176 341)" fill="url(#ear)"/>
      <ellipse cx="336" cy="341" rx="54" ry="59" transform="rotate(23 336 341)" fill="url(#fur)" stroke="#684681" stroke-width="2"/>
      <ellipse cx="336" cy="341" rx="36" ry="41" transform="rotate(23 336 341)" fill="url(#ear)"/>
      <ellipse cx="256" cy="390" rx="92" ry="82" fill="url(#fur)" stroke="#694784" stroke-width="2"/>
      <path d="M192 426Q198 481 256 488Q314 481 320 426Q299 449 256 450Q213 449 192 426Z" fill="#8760a1" opacity=".62"/>
      <ellipse cx="225" cy="393" rx="10" ry="13" fill="#30263a"/>
      <ellipse cx="287" cy="393" rx="10" ry="13" fill="#30263a"/>
      <ellipse cx="228" cy="389" rx="3" ry="4" fill="#fff"/>
      <ellipse cx="290" cy="389" rx="3" ry="4" fill="#fff"/>
      <ellipse cx="204" cy="414" rx="15" ry="7" fill="#df99bb" opacity=".48"/>
      <ellipse cx="308" cy="414" rx="15" ry="7" fill="#df99bb" opacity=".48"/>
      <path d="M209 427Q229 411 247 427Q256 435 265 427Q283 411 303 427Q297 455 256 457Q215 455 209 427Z" fill="url(#muzzle)"/>
      <path d="M245 421Q256 414 267 421Q267 431 256 435Q245 431 245 421Z" fill="#42343e"/>
      <path d="M256 435Q256 444 247 446M256 435Q256 444 265 446" fill="none" stroke="#574450" stroke-width="2" stroke-linecap="round"/>
      <path d="M166 436Q180 420 196 425L211 462Q187 468 169 455Z" fill="url(#fur)"/>
      <path d="M346 436Q332 420 316 425L301 462Q325 468 343 455Z" fill="url(#fur)"/>
      <path d="M192 474Q222 486 245 478M320 474Q290 486 267 478" fill="none" stroke="#cfabd7" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="256" cy="477" rx="19" ry="8" fill="#50366b"/>
    </g>

    <!-- Heavy carved stone candlestick -->
    <g filter="url(#shadow)">
      <path d="M214 300Q212 294 219 291L229 286H283L293 291Q300 295 297 301L289 309H222Z" fill="url(#stone)" stroke="#777278" stroke-width="1.5"/>
      <ellipse cx="256" cy="298" rx="39" ry="11" fill="#d1c9c5"/>
      <ellipse cx="256" cy="298" rx="31" ry="7" fill="#716d72"/>
      <path d="M236 291Q232 274 238 261L242 251H270L274 261Q280 275 276 291Z" fill="url(#stone)" stroke="#777278" stroke-width="1.2"/>
      <path d="M240 280Q256 285 272 280M237 267Q256 272 275 267" fill="none" stroke="#e0d9d5" stroke-opacity=".55" stroke-width="2"/>
      <ellipse cx="256" cy="260" rx="18" ry="5" fill="#d6d0cc"/>
      <path d="M243 258V182Q243 172 249 169Q256 166 263 169Q269 172 269 182V258Z" fill="url(#candle)" stroke="#a59c9c" stroke-width="1.4"/>
      <ellipse cx="256" cy="181" rx="13" ry="4.5" fill="#eee6dd"/>
      <path d="M244 183Q256 190 268 182" fill="none" stroke="#c8bdb7" stroke-width="1.5"/>
      <path d="M251 170Q250 163 256 157Q262 163 261 170Z" fill="#faf0dc"/>
      <path d="M256 166C246 155 255 143 261 137C263 147 272 153 265 164Q261 168 256 166Z" fill="url(#flame)"/>
      <path d="M259 162Q254 156 260 149Q265 157 261 162Z" fill="#fff8cc"/>
      <path d="M256 170V175" stroke="#433a39" stroke-width="2" stroke-linecap="round"/>
      <path d="M247 202Q250 208 247 216M265 225Q262 232 265 240" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>
      <path d="M224 299L231 296M281 296L289 299" stroke="#f3e6d4" stroke-opacity=".65" stroke-width="1.4"/>
    </g>

    <rect width="512" height="512" fill="url(#grain)" opacity=".36" pointer-events="none"/>
    <ellipse cx="256" cy="157" rx="21" ry="29" fill="#ffc34e" opacity=".13" filter="url(#soft)"/>
  </svg>`;
}