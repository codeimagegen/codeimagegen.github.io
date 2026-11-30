async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Travel poster showing London and Tokyo clock towers, with clocks showing a nine hour time difference");

  svg.innerHTML = `
    <defs>
      <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f6ead0"/>
        <stop offset=".65" stop-color="#efd9b4"/>
        <stop offset="1" stop-color="#dfbd8c"/>
      </linearGradient>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8bc4d0"/>
        <stop offset="1" stop-color="#d5e6dc"/>
      </linearGradient>
      <linearGradient id="stone" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f2e4c8"/>
        <stop offset=".55" stop-color="#cbb18a"/>
        <stop offset="1" stop-color="#8d7358"/>
      </linearGradient>
      <linearGradient id="stoneDark" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#d7be98"/>
        <stop offset="1" stop-color="#765d48"/>
      </linearGradient>
      <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#55483f"/>
        <stop offset=".55" stop-color="#312e31"/>
        <stop offset="1" stop-color="#171b20"/>
      </linearGradient>
      <radialGradient id="face" cx=".38" cy=".28" r=".8">
        <stop offset="0" stop-color="#fffdf2"/>
        <stop offset=".75" stop-color="#eee4cd"/>
        <stop offset="1" stop-color="#b99b78"/>
      </radialGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#493624" flood-opacity=".34"/>
      </filter>
      <filter id="soft">
        <feGaussianBlur stdDeviation="7"/>
      </filter>
      <pattern id="grain" width="17" height="17" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="4" r=".7" fill="#856642" opacity=".12"/>
        <circle cx="12" cy="12" r=".6" fill="#856642" opacity=".1"/>
        <path d="M0 15L5 14M10 2l4 1" stroke="#856642" opacity=".08"/>
      </pattern>
    </defs>

    <rect width="512" height="512" fill="url(#paper)"/>
    <rect x="13" y="13" width="486" height="486" rx="7" fill="url(#sky)" stroke="#805d40" stroke-width="3"/>
    <path d="M13 336 C103 312 161 344 239 327 S403 304 499 330 V499 H13Z" fill="#668d79" opacity=".34"/>
    <path d="M13 362 C113 343 183 369 261 350 S412 337 499 361 V499 H13Z" fill="#496f68" opacity=".35"/>
    <g opacity=".25" fill="#fff">
      <path d="M40 103h64l-9 5H40zM363 76h81l-10 5h-71zM278 119h54l-8 5h-46z"/>
    </g>
    <g opacity=".22" fill="#fff">
      <circle cx="81" cy="164" r="24"/><circle cx="102" cy="159" r="31"/><circle cx="126" cy="166" r="20"/>
      <circle cx="402" cy="151" r="25"/><circle cx="426" cy="145" r="30"/><circle cx="449" cy="154" r="20"/>
    </g>

    <g filter="url(#shadow)">
      <!-- London tower -->
      <g>
        <path d="M48 461V226h145v235z" fill="url(#stone)" stroke="#614a38" stroke-width="3"/>
        <path d="M53 458h135M66 452h108" stroke="#70553e" stroke-width="3" opacity=".55"/>
        <path d="M59 275h123M61 331h121M59 387h123" stroke="#9c7c5a" stroke-width="2" opacity=".4"/>
        <path d="M61 242h9M185 242h9M61 405h9M185 405h9" stroke="#6d513b" stroke-width="3" opacity=".5"/>
        <path d="M58 226l5-38h116l5 38z" fill="url(#stoneDark)" stroke="#614a38" stroke-width="3"/>
        <path d="M65 188h111v27H65z" fill="#a68a69" stroke="#614a38" stroke-width="3"/>
        <path d="M72 177l7-29h98l7 29z" fill="url(#roof)" stroke="#524438" stroke-width="3"/>
        <path d="M92 148v-30h54v30z" fill="#3b3940" stroke="#241f24" stroke-width="3"/>
        <path d="M101 118v-24h36v24z" fill="#6e5a4c" stroke="#3d3430" stroke-width="3"/>
        <path d="M113 94V71h12v23z" fill="#27282d"/>
        <path d="M119 71V54M104 63h30" stroke="#302c2b" stroke-width="3"/>
        <path d="M49 226h145" stroke="#4e4036" stroke-width="6"/>
        <path d="M69 302h92v159H69z" fill="#604f43" stroke="#493b34" stroke-width="4"/>
        <path d="M83 316h28v45H83zM121 316h28v45h-28zM83 378h28v37H83zM121 378h28v37h-28z" fill="#b9a17f" opacity=".8"/>
        <path d="M86 461v-19q0-15 13-15t13 15v19M121 461v-19q0-15 13-15t13 15v19" fill="#332f31"/>
        <circle cx="119.5" cy="236" r="43" fill="#664d3b"/>
        <circle cx="119.5" cy="236" r="39" fill="url(#face)" stroke="#3b3535" stroke-width="3"/>
        <circle cx="119.5" cy="236" r="34" fill="none" stroke="#c3aa87" stroke-width="1"/>
        <g fill="#342f30" font-family="Georgia, serif" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central">
          <text x="119.5" y="207">12</text><text x="144.5" y="236">3</text>
          <text x="119.5" y="265">6</text><text x="94.5" y="236">9</text>
          <text x="131" y="212" font-size="7">1</text><text x="140" y="224" font-size="7">2</text>
          <text x="140" y="248" font-size="7">4</text><text x="131" y="260" font-size="7">5</text>
          <text x="108" y="260" font-size="7">7</text><text x="99" y="248" font-size="7">8</text>
          <text x="99" y="224" font-size="7">10</text><text x="108" y="212" font-size="7">11</text>
        </g>
        <!-- 3:00 -->
        <path d="M119.5 236L144 236" stroke="#28282b" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M119.5 236L119.5 213" stroke="#28282b" stroke-width="3" stroke-linecap="round"/>
        <circle cx="119.5" cy="236" r="4" fill="#8e2730" stroke="#332528" stroke-width="2"/>
        <path d="M55 219h131M55 254h131" stroke="#6f5742" stroke-width="2" opacity=".4"/>
      </g>

      <!-- Tokyo tower -->
      <g>
        <path d="M297 461V239h148v222z" fill="url(#stoneDark)" stroke="#604737" stroke-width="3"/>
        <path d="M301 455h140M311 445h120" stroke="#5f4739" stroke-width="3" opacity=".7"/>
        <path d="M304 281h136M303 344h138M304 402h136" stroke="#735543" stroke-width="2" opacity=".45"/>
        <path d="M303 239l7-41h124l7 41z" fill="#a37c61" stroke="#574134" stroke-width="3"/>
        <path d="M309 198h124v26H309z" fill="#c09771" stroke="#574134" stroke-width="3"/>
        <path d="M321 198l10-41h92l10 41z" fill="#343943" stroke="#302b31" stroke-width="3"/>
        <path d="M334 157l10-29h50l10 29z" fill="#563f3d" stroke="#302b31" stroke-width="3"/>
        <path d="M348 128l6-25h21l6 25z" fill="#30323a" stroke="#24282f" stroke-width="3"/>
        <path d="M357 103V76h8v27z" fill="#292c32"/>
        <path d="M361 76L367 57l6 19z" fill="#292c32"/>
        <path d="M298 239h148" stroke="#44383a" stroke-width="6"/>
        <path d="M320 306h102v155H320z" fill="#3d4546" stroke="#302f32" stroke-width="4"/>
        <path d="M335 320h25v47h-25zM374 320h25v47h-25zM335 383h25v43h-25zM374 383h25v43h-25z" fill="#9d927b" opacity=".72"/>
        <path d="M331 461v-18q0-16 15-16t15 16v18M372 461v-18q0-16 15-16t15 16v18" fill="#24272b"/>
        <circle cx="371.5" cy="239" r="43" fill="#563e36"/>
        <circle cx="371.5" cy="239" r="39" fill="url(#face)" stroke="#302d31" stroke-width="3"/>
        <circle cx="371.5" cy="239" r="34" fill="none" stroke="#c3aa87" stroke-width="1"/>
        <g fill="#342f30" font-family="Georgia, serif" font-size="10" font-weight="bold" text-anchor="middle" dominant-baseline="central">
          <text x="371.5" y="210">12</text><text x="396.5" y="239">3</text>
          <text x="371.5" y="268">6</text><text x="346.5" y="239">9</text>
          <text x="383" y="215" font-size="7">1</text><text x="392" y="227" font-size="7">2</text>
          <text x="392" y="251" font-size="7">4</text><text x="383" y="263" font-size="7">5</text>
          <text x="360" y="263" font-size="7">7</text><text x="351" y="251" font-size="7">8</text>
          <text x="351" y="227" font-size="7">10</text><text x="360" y="215" font-size="7">11</text>
        </g>
        <!-- 12:00, nine hours after 3:00 -->
        <path d="M371.5 239L371.5 211" stroke="#28282b" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M371.5 239L391 226" stroke="#28282b" stroke-width="3" stroke-linecap="round"/>
        <circle cx="371.5" cy="239" r="4" fill="#8e2730" stroke="#332528" stroke-width="2"/>
        <path d="M300 222h145M300 258h145" stroke="#765743" stroke-width="2" opacity=".45"/>
      </g>
    </g>

    <rect x="13" y="13" width="486" height="486" rx="7" fill="url(#grain)" opacity=".55"/>
    <path d="M13 465H499" stroke="#352f31" stroke-width="8"/>
    <path d="M13 470H499" stroke="#e5c795" stroke-width="2"/>
    <g fill="#f8e9c9" stroke="#674d3b" stroke-width="1.5">
      <path d="M36 454h153l-7 32H44z"/>
      <path d="M323 454h153l-7 32h-138z"/>
    </g>
    <g fill="#3a3030" text-anchor="middle" font-family="Georgia, serif" font-weight="bold">
      <text x="112" y="477" font-size="22" letter-spacing="3">LONDON</text>
      <text x="398" y="477" font-size="22" letter-spacing="3">TOKYO</text>
    </g>
    <text x="256" y="31" text-anchor="middle" fill="#493936" font-family="Georgia, serif" font-size="13" letter-spacing="4">A DAY, TWO CITIES</text>
    <text x="256" y="49" text-anchor="middle" fill="#745343" font-family="Georgia, serif" font-size="8" letter-spacing="2">TRAVEL • TIME • DISCOVERY</text>
    <rect x="16" y="16" width="480" height="480" rx="5" fill="none" stroke="#f6e7c8" stroke-width="2"/>
  `;

  stage.appendChild(svg);
}