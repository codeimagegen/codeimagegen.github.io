async function render(stage) {
  stage.innerHTML = "";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "A sunny Paris street scene outside Le Consulat in Montmartre");

  const cobbles = [];
  for (let row = 0; row < 9; row++) {
    const y = 350 + row * 20;
    const step = 47 + row * 2;
    for (let col = -1; col < 12; col++) {
      const x = col * step + (row % 2 ? step / 2 : 0);
      const seed = (row * 17 + col * 31 + 77) >>> 0;
      const shade = 104 + (seed % 45);
      const w = step * (0.74 + ((seed >> 3) % 22) / 100);
      const h = 10 + row * 0.48 + ((seed >> 7) % 5);
      cobbles.push(
        `<path d="M${x + 3} ${y + 4} q${w * 0.35} -3 ${w - 2} 1 l-2 ${h - 3} q-${w * 0.42} 4 -${w - 3} 0Z" fill="rgb(${shade},${shade - 6},${shade - 16})" stroke="#74695d" stroke-width=".8" opacity=".83"/>`
      );
    }
  }

  const tables = [
    { x: 206, y: 362, s: 0.9 },
    { x: 277, y: 365, s: 1 },
    { x: 344, y: 366, s: 0.93 },
    { x: 235, y: 418, s: 1.08 },
    { x: 322, y: 422, s: 1.06 }
  ].map(({ x, y, s }) => `
    <g transform="translate(${x} ${y}) scale(${s})" filter="url(#softShadow)">
      <path d="M-12 8 L-14 37 M12 8 L14 37 M0 8 L0 37" stroke="#55483a" stroke-width="2"/>
      <ellipse cx="0" cy="7" rx="21" ry="5" fill="#f4eee0" stroke="#6c5542" stroke-width="1.5"/>
      <ellipse cx="0" cy="5" rx="20" ry="4" fill="#fffaf0"/>
      <path d="M-7 2 h6 v4 h-6z" fill="#9e3d2a"/><path d="M5 1 h5 v4 h-5z" fill="#c89443"/>
      <circle cx="-1" cy="1" r="1.5" fill="#4f7180"/>
      <g stroke="#342e28" stroke-width="1.8" fill="none">
        <path d="M-29 12 v17 m-8-11 q8-9 16 0 v13 h-16z"/>
        <path d="M26 12 v17 m-8-11 q8-9 16 0 v13 h-16z"/>
        <path d="M-34 28 l-3 9 m13-9 2 9 m17-9-2 9 m14-9 3 9"/>
      </g>
      <path d="M-37 17 q8-10 16 0" fill="none" stroke="#b47d4a" stroke-width="3"/>
      <path d="M18 17 q8-10 16 0" fill="none" stroke="#b47d4a" stroke-width="3"/>
    </g>`).join("");

  const people = [
    { x: 195, y: 345, c: "#496879", skin: "#d8a47f", hair: "#49362c" },
    { x: 226, y: 345, c: "#8e4638", skin: "#d8b194", hair: "#352d28" },
    { x: 266, y: 348, c: "#d1a354", skin: "#b87c5d", hair: "#42302a" },
    { x: 306, y: 347, c: "#577264", skin: "#e0b994", hair: "#51423a" },
    { x: 337, y: 350, c: "#f0e8d9", skin: "#c88c68", hair: "#3c3028" },
    { x: 248, y: 401, c: "#4d5b72", skin: "#d5a17f", hair: "#342923" },
    { x: 296, y: 405, c: "#a24739", skin: "#d9ae90", hair: "#49342d" },
    { x: 369, y: 394, c: "#536e61", skin: "#bd8566", hair: "#352c28" }
  ].map(p => `
    <g transform="translate(${p.x} ${p.y})">
      <ellipse cx="0" cy="31" rx="9" ry="2.5" fill="#40362c" opacity=".35"/>
      <path d="M-5 12 Q-10 17 -8 28 L-7 36 L-2 36 L0 25 L3 36 L8 36 L7 20 Q6 13 3 11Z" fill="${p.c}" stroke="#54443a" stroke-width=".8"/>
      <path d="M-5 16 L-10 25 M5 16 L10 23" fill="none" stroke="${p.skin}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="0" cy="6" r="5.5" fill="${p.skin}"/>
      <path d="M-5 5 Q-4 -2 2 1 Q6 1 6 7 Q2 4 -5 7Z" fill="${p.hair}"/>
      <path d="M-3 36 l-2 6 M4 36 l2 6" stroke="#40362f" stroke-width="2.5"/>
    </g>`).join("");

  const bollards = [28, 77, 127, 423, 473].map((x, i) => {
    const y = 453 + (i % 2) * 10;
    return `<g><ellipse cx="${x}" cy="${y + 18}" rx="15" ry="4" fill="#403b35" opacity=".28"/>
      <path d="M${x - 9} ${y + 16} L${x - 6} ${y - 11} Q${x} ${y - 23} ${x + 6} ${y - 11} L${x + 9} ${y + 16}Z" fill="url(#stone)" stroke="#958a7d" stroke-width="1"/>
      <ellipse cx="${x}" cy="${y - 11}" rx="6" ry="2.5" fill="#e0d9ca"/>
      <path d="M${x - 6} ${y + 4} h12" stroke="#a59a8b" stroke-width="1"/></g>`;
  }).join("");

  svg.innerHTML = `
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#a8d5ec"/><stop offset="1" stop-color="#f4dfbd"/></linearGradient>
      <linearGradient id="plaster" x2="1" y2="1"><stop stop-color="#fffdf3"/><stop offset=".58" stop-color="#e9e2d2"/><stop offset="1" stop-color="#cfc3b2"/></linearGradient>
      <linearGradient id="stone" x2="1" y2="1"><stop stop-color="#f4efe2"/><stop offset=".5" stop-color="#c9c0b1"/><stop offset="1" stop-color="#9b9287"/></linearGradient>
      <linearGradient id="street" x2=".2" y2="1"><stop stop-color="#8c8071"/><stop offset="1" stop-color="#b0a393"/></linearGradient>
      <filter id="softShadow" x="-40%" y="-40%" width="180%" height="190%"><feGaussianBlur in="SourceAlpha" stdDeviation="2"/><feOffset dy="2"/><feComponentTransfer><feFuncA type="linear" slope=".33"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <filter id="letterShadow" x="-20%" y="-20%" width="150%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="1.3"/><feOffset dx="2" dy="2"/><feComponentTransfer><feFuncA type="linear" slope=".6"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="512" height="512" fill="url(#sky)"/>
    <path d="M0 0h149v326H0z" fill="#b9aa92"/>
    <path d="M0 39 L149 16 v15 L0 66Z" fill="#665a4c"/>
    <path d="M4 90h57v99H4z M72 83h61v106H72z" fill="#d2c4ab" stroke="#877765" stroke-width="4"/>
    <path d="M10 99h20v37H10z M36 99h18v37H36z M80 92h21v40H80z M107 91h18v40h-18z" fill="#536b70" stroke="#f4e7d4" stroke-width="4"/>
    <rect x="6" y="205" width="132" height="5" fill="#7d6d5c"/>
    <path d="M0 222l149-17v119L0 348z" fill="#b8a78e"/>
    <rect x="22" y="238" width="43" height="78" fill="#52656a" stroke="#e4d7c4" stroke-width="6"/>
    <rect x="79" y="231" width="48" height="83" fill="#6b7470" stroke="#e4d7c4" stroke-width="6"/>
    <path d="M0 324 L149 303" stroke="#554a3d" stroke-width="8"/>
    <path d="M367 0h145v332H367z" fill="#c6b59b"/>
    <path d="M367 36 L512 24 v13 L367 55Z" fill="#756754"/>
    <path d="M382 91h45v81h-45z M443 83h53v88h-53z" fill="#e0d3bc" stroke="#897764" stroke-width="4"/>
    <rect x="389" y="101" width="30" height="48" fill="#536a6d"/><rect x="450" y="95" width="39" height="51" fill="#5c7072"/>
    <path d="M372 207h140v7H372z M369 326h143v9H369z" fill="#786b58"/>
    <rect x="380" y="232" width="47" height="82" fill="#576b6d" stroke="#e3d7c3" stroke-width="6"/>
    <rect x="443" y="225" width="51" height="88" fill="#657472" stroke="#e3d7c3" stroke-width="6"/>
    <path d="M0 326 Q180 306 370 323 L512 317 V512 H0Z" fill="url(#street)"/>
    <path d="M0 360 Q145 333 250 344 L512 326" fill="none" stroke="#d4c5ad" stroke-width="3" opacity=".65"/>

    <g filter="url(#softShadow)">
      <path d="M143 17 Q252 0 373 17 L373 344 L144 344Z" fill="url(#plaster)" stroke="#a99d8d" stroke-width="2"/>
      <path d="M143 17 Q255 0 373 17 L373 32 Q254 17 143 34Z" fill="#eee8db"/>
      <path d="M146 116 L370 109 M145 198 L371 195 M145 273 L372 276" stroke="#b9ad9c" stroke-width="2"/>
      <path d="M151 31v309 M365 28v310" stroke="#d2c8b8" stroke-width="3"/>
      <path d="M166 52h68v56h-68z M266 48h72v58h-72z" fill="#526469" stroke="#f7f0e3" stroke-width="7"/>
      <path d="M198 54v51 M301 51v52" stroke="#eee6d7" stroke-width="4"/>
      <path d="M160 49h81v7h-81z M260 45h84v7h-84z" fill="#ddd1bd"/>
      <path d="M157 107h88v8h-88z M256 105h92v8h-92z" fill="#9b8c78"/>
      <rect x="165" y="108" width="76" height="8" fill="#d3c2a8"/>
      <rect x="265" y="105" width="77" height="8" fill="#d3c2a8"/>
      <path d="M166 108 Q178 104 188 109 Q201 99 211 108 Q225 100 241 108" fill="#558451"/>
      <path d="M265 105 Q279 98 289 105 Q301 97 314 104 Q329 98 342 105" fill="#4f824c"/>
      <g fill="#bb2f28">
        <circle cx="174" cy="105" r="3"/><circle cx="185" cy="103" r="3"/><circle cx="198" cy="106" r="3.5"/><circle cx="215" cy="103" r="3"/><circle cx="230" cy="105" r="3"/>
        <circle cx="275" cy="102" r="3"/><circle cx="288" cy="100" r="3.5"/><circle cx="304" cy="102" r="3"/><circle cx="320" cy="100" r="3.5"/><circle cx="336" cy="102" r="3"/>
      </g>
      <path d="M176 106 L176 130 L181 126 L185 130 L185 106Z" fill="#f3eee4" stroke="#ddd5c7" stroke-width=".7"/>
      <path d="M176 106h3v23l-3 1z" fill="#315c89"/><path d="M181 106h4v23l-4-3z" fill="#ce3432"/>

      <rect x="159" y="124" width="198" height="39" rx="2" fill="#f9f5e9" stroke="#b3a592" stroke-width="2"/>
      <text x="258" y="152" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="bold" letter-spacing="1.6" fill="#b32227" filter="url(#letterShadow)">LE CONSULAT</text>
      <path d="M156 165h204v5H156z" fill="#9a8a76"/>
      <path d="M171 175h65v48h-65z M274 174h66v49h-66z" fill="#53676a" stroke="#f6eddd" stroke-width="7"/>
      <path d="M203 177v42 M307 176v43" stroke="#e9dfcf" stroke-width="4"/>
      <path d="M165 170h78v7h-78z M268 169h79v7h-79z" fill="#cfc2ad"/>
      <path d="M168 221h73v7h-73z M271 221h74v7h-74z" fill="#9c8e7a"/>
      <path d="M169 228h74v18h-74z M271 228h75v18h-75z" fill="#b82a2b"/>
      <path d="M173 231h66v11h-66z M275 231h67v11h-67z" fill="#f5eee1"/>
      <path d="M183 230h5v13h-5z M201 230h5v13h-5z M219 230h5v13h-5z M285 230h5v13h-5z M303 230h5v13h-5z M321 230h5v13h-5z" fill="#bb302c"/>
      <rect x="247" y="175" width="18" height="44" fill="#e6ddcc"/>
      <rect x="249" y="184" width="14" height="14" fill="#b22b28"/>
      <path d="M256 184v14 M249 191h14" stroke="#f8f1e5" stroke-width="3"/>
      <rect x="151" y="253" width="215" height="91" fill="#473b32"/>
      <rect x="158" y="260" width="58" height="76" fill="#56696b"/>
      <rect x="220" y="260" width="66" height="76" fill="#675d4d"/>
      <rect x="290" y="260" width="67" height="76" fill="#526469"/>
      <path d="M179 260v76 M252 260v76 M325 260v76" stroke="#d6c8b3" stroke-width="4"/>
      <path d="M151 334h215v10H151z" fill="#76644f"/>
      <path d="M153 253 Q255 239 366 253 L368 272 Q255 259 152 275Z" fill="#c84232" stroke="#8a342c" stroke-width="2"/>
      <path d="M153 253 Q169 251 183 251 L185 270 Q168 270 152 273Z M217 247 Q234 246 250 246 L251 263 Q234 262 218 264Z M284 246 Q301 247 317 248 L317 265 Q301 264 284 263Z M351 251 Q358 252 366 253 L368 271 Q359 269 351 268Z" fill="#287c78"/>
      <path d="M151 274 Q254 259 368 271 L366 292 Q254 278 151 295Z" fill="#f1e9d8" stroke="#8d6953" stroke-width="1"/>
      <text x="205" y="281" font-family="Georgia,serif" font-size="9" font-weight="bold" fill="#386b67" transform="rotate(-5 205 281)">RESTAURANT</text>
      <text x="274" y="279" font-family="Georgia,serif" font-size="9" font-weight="bold" fill="#ad3028" transform="rotate(2 274 279)">LE CONSULAT</text>
      <path d="M151 291 Q255 276 367 289 L365 301 Q254 289 151 304Z" fill="#a33b2e"/>
    </g>

    <path d="M388 332 L493 326 L471 365 L398 373Z" fill="#4a3b30" opacity=".35"/>
    <path d="M400 313 Q434 294 468 313 L463 325 Q435 314 405 327Z" fill="#b32e2b" stroke="#7e2924" stroke-width="2"/>
    <path d="M434 311v72 M410 318v7 M459 316v8" stroke="#73513b" stroke-width="2"/>
    <ellipse cx="434" cy="383" rx="24" ry="5" fill="#e8dfce" stroke="#705843" stroke-width="2"/>
    <path d="M434 386v22 M425 397l-5 12 M443 397l5 12" stroke="#594938" stroke-width="2"/>
    <circle cx="422" cy="379" r="2" fill="#b03b2d"/><circle cx="438" cy="378" r="2" fill="#b99251"/>

    ${cobbles.join("")}
    <path d="M0 425 Q103 395 170 399 M363 394 Q443 385 512 370" fill="none" stroke="#d7c9b5" stroke-width="2" opacity=".55"/>
    ${tables}
    ${people}
    ${bollards}
    <g opacity=".9">
      <path d="M49 343v-17 M56 343v-20 M63 343v-15" stroke="#5d554a" stroke-width="2"/>
      <circle cx="50" cy="322" r="5" fill="#d0a887"/><circle cx="57" cy="319" r="5" fill="#bc8b70"/><circle cx="64" cy="323" r="5" fill="#d3a88d"/>
      <path d="M461 344v-19 M469 344v-17 M478 344v-21" stroke="#51483d" stroke-width="2"/>
      <circle cx="462" cy="322" r="5" fill="#c3967a"/><circle cx="470" cy="325" r="5" fill="#d9ae8b"/><circle cx="479" cy="320" r="5" fill="#b67d64"/>
    </g>
    <path d="M0 0h512v512H0z" fill="none" stroke="#faf4e8" stroke-width="5" opacity=".55"/>
  `;

  stage.appendChild(svg);
}