async function render(stage) {
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.replaceChildren();

  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "A cheerful woman holding BUY and RENT signs in front of a cozy yellow house.");
  svg.innerHTML = `
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stop-color="#9fd6e9"/>
        <stop offset="1" stop-color="#e5f2e8"/>
      </linearGradient>
      <linearGradient id="siding" x2="0" y2="1">
        <stop stop-color="#f6d779"/>
        <stop offset="1" stop-color="#eab94f"/>
      </linearGradient>
      <linearGradient id="roof" x2="0" y2="1">
        <stop stop-color="#65433a"/>
        <stop offset="1" stop-color="#392d2b"/>
      </linearGradient>
      <linearGradient id="wood" x2="0" y2="1">
        <stop stop-color="#c9894c"/>
        <stop offset="1" stop-color="#86502f"/>
      </linearGradient>
      <linearGradient id="glass" x2="0" y2="1">
        <stop stop-color="#9bd0e0"/>
        <stop offset="1" stop-color="#4f8490"/>
      </linearGradient>
      <linearGradient id="blouse" x2="0" y2="1">
        <stop stop-color="#fff6e9"/>
        <stop offset="1" stop-color="#e8d9c6"/>
      </linearGradient>
      <linearGradient id="denim" x2="0" y2="1">
        <stop stop-color="#47729a"/>
        <stop offset="1" stop-color="#263f5f"/>
      </linearGradient>
      <radialGradient id="sunGlow">
        <stop stop-color="#fff5c6" stop-opacity=".8"/>
        <stop offset="1" stop-color="#fff5c6" stop-opacity="0"/>
      </radialGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="4"/>
        <feOffset dy="4"/>
        <feComponentTransfer><feFuncA type="linear" slope=".24"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="soft">
        <feGaussianBlur stdDeviation="14"/>
      </filter>
      <pattern id="grass" width="18" height="15" patternUnits="userSpaceOnUse">
        <path d="M2 15l3-7m2 7l1-5m5 5l3-8m1 8l1-4" stroke="#62905a" stroke-width="1" opacity=".45"/>
      </pattern>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="405" cy="82" r="105" fill="url(#sunGlow)"/>
    <g fill="#fff" opacity=".48">
      <ellipse cx="86" cy="80" rx="42" ry="12"/>
      <ellipse cx="110" cy="74" rx="25" ry="15"/>
      <ellipse cx="132" cy="81" rx="29" ry="10"/>
    </g>

    <!-- House -->
    <g filter="url(#shadow)">
      <rect x="67" y="159" width="378" height="253" fill="url(#siding)" stroke="#b9823d" stroke-width="2"/>
      <path d="M49 168L256 47l207 121H49Z" fill="url(#roof)" stroke="#352a28" stroke-width="3"/>
      <path d="M69 159L256 53l185 106" fill="none" stroke="#98705a" stroke-width="5" opacity=".6"/>
      <path d="M89 151l167-97 166 97" fill="none" stroke="#82604e" stroke-width="2" opacity=".55"/>
      <path d="M72 175h370M72 193h370M72 211h370M72 229h370M72 247h370M72 265h370M72 283h370M72 301h370M72 319h370M72 337h370M72 355h370M72 373h370M72 391h370"
        stroke="#d39e47" stroke-width="1" opacity=".4"/>
      <path d="M63 164h386" stroke="#fff0b8" stroke-width="5"/>
      <rect x="231" y="228" width="67" height="124" rx="2" fill="#75452f" stroke="#56362b" stroke-width="3"/>
      <rect x="237" y="234" width="55" height="111" fill="url(#wood)"/>
      <path d="M243 240h43v99h-43z" fill="none" stroke="#d9a06a" stroke-width="2" opacity=".55"/>
      <circle cx="283" cy="294" r="3.2" fill="#e8c87d"/>
      <rect x="245" y="354" width="47" height="7" fill="#ded2bf"/>
      <path d="M222 361h83l8 8h-99z" fill="#c8b6a0"/>
    </g>

    <!-- Windows -->
    <g filter="url(#shadow)">
      <g>
        <rect x="105" y="214" width="79" height="80" fill="#f7e3b2" stroke="#fff0c8" stroke-width="6"/>
        <rect x="112" y="221" width="65" height="66" fill="url(#glass)" stroke="#8f623e" stroke-width="2"/>
        <path d="M144.5 221v66M112 254h65" stroke="#f2ead7" stroke-width="5"/>
        <path d="M116 224l24 0-24 25zM150 224h23v21z" fill="#fff" opacity=".25"/>
        <path d="M101 212h87v6h-87z" fill="#ffefbf"/>
        <path d="M101 296h87v5h-87z" fill="#ad7740"/>
      </g>
      <g>
        <rect x="330" y="214" width="79" height="80" fill="#f7e3b2" stroke="#fff0c8" stroke-width="6"/>
        <rect x="337" y="221" width="65" height="66" fill="url(#glass)" stroke="#8f623e" stroke-width="2"/>
        <path d="M369.5 221v66M337 254h65" stroke="#f2ead7" stroke-width="5"/>
        <path d="M341 224h23v21h-23zM376 224h22v25z" fill="#fff" opacity=".24"/>
        <path d="M326 212h87v6h-87z" fill="#ffefbf"/>
        <path d="M326 296h87v5h-87z" fill="#ad7740"/>
      </g>
    </g>

    <!-- Foundation, yard and path -->
    <rect y="400" width="512" height="112" fill="#8ba96b"/>
    <rect y="400" width="512" height="112" fill="url(#grass)"/>
    <path d="M236 368h73l15 144h-99z" fill="#c6b79e"/>
    <path d="M245 384h54m-59 22h64m-69 25h75m-80 28h84m-89 27h94" stroke="#9f927e" stroke-width="2" opacity=".65"/>
    <path d="M0 411q50-19 105 0t111 0 110 0 100 0 86 0v101H0z" fill="#72955e" opacity=".4"/>

    <!-- Shrubs and flowers -->
    <g>
      <ellipse cx="83" cy="375" rx="54" ry="25" fill="#547c4c"/>
      <circle cx="47" cy="364" r="18" fill="#668c52"/><circle cx="72" cy="358" r="22" fill="#52794b"/>
      <circle cx="98" cy="365" r="22" fill="#72975a"/><circle cx="120" cy="371" r="16" fill="#52794b"/>
      <ellipse cx="424" cy="375" rx="58" ry="27" fill="#547c4c"/>
      <circle cx="389" cy="364" r="19" fill="#72975a"/><circle cx="414" cy="357" r="23" fill="#52794b"/>
      <circle cx="441" cy="364" r="22" fill="#688b51"/><circle cx="463" cy="373" r="17" fill="#52794b"/>
      <g fill="#f4d77d">
        <circle cx="40" cy="389" r="3"/><circle cx="67" cy="396" r="3"/><circle cx="118" cy="390" r="3"/>
        <circle cx="396" cy="395" r="3"/><circle cx="443" cy="390" r="3"/><circle cx="469" cy="397" r="3"/>
      </g>
      <g fill="#e88f78">
        <circle cx="55" cy="394" r="2.5"/><circle cx="105" cy="385" r="2.5"/><circle cx="430" cy="390" r="2.5"/>
      </g>
    </g>

    <!-- Sign posts and boards -->
    <g filter="url(#shadow)">
      <path d="M147 237v51M367 237v51" stroke="#74482e" stroke-width="5" stroke-linecap="round"/>
      <rect x="93" y="190" width="104" height="61" rx="3" fill="#fff9e9" stroke="#805637" stroke-width="4"/>
      <rect x="99" y="196" width="92" height="49" fill="#f5e6c6" stroke="#d4bb8f" stroke-width="1.5"/>
      <text x="145" y="228" text-anchor="middle" font-family="Georgia,serif" font-size="25" font-weight="bold" letter-spacing="2" fill="#3f5f52">BUY</text>
      <rect x="315" y="190" width="104" height="61" rx="3" fill="#fff9e9" stroke="#805637" stroke-width="4"/>
      <rect x="321" y="196" width="92" height="49" fill="#f5e6c6" stroke="#d4bb8f" stroke-width="1.5"/>
      <text x="367" y="228" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="bold" letter-spacing="1.3" fill="#3f5f52">RENT</text>
    </g>

    <!-- Woman: legs and shoes -->
    <g filter="url(#shadow)">
      <path d="M230 365l53 2-7 75-17 42h-26l8-53-11-66z" fill="url(#denim)" stroke="#263b52" stroke-width="2"/>
      <path d="M263 367l43-4 6 65 9 54h-27l-17-49-14-66z" fill="url(#denim)" stroke="#263b52" stroke-width="2"/>
      <path d="M240 387l25 3m-22 8l25 3m-25 16l22 2m-6 19l21-2m-10-50l24-3m-21 13l24-2m-18 19l19-2m-13 19l20-2" fill="none" stroke="#8aa1b2" stroke-width="1.3" opacity=".55"/>
      <path d="M237 477q15 5 27 0l-2 19q-17 8-35 1-3-4 1-10z" fill="#f2eadc" stroke="#8b7563" stroke-width="2"/>
      <path d="M294 478q14 3 27-1l9 17q-2 7-30 4l-8-7z" fill="#f2eadc" stroke="#8b7563" stroke-width="2"/>
      <path d="M228 493q20 5 37-1m58 1q-18 5-34 1" stroke="#aa8e73" stroke-width="2"/>
    </g>

    <!-- Arms, sleeves, and hands -->
    <g filter="url(#shadow)">
      <path d="M231 274q-12-3-22 7l-31-17q-8-5-14 2-4 5 2 10l36 27q13 8 26-1l17-12z" fill="url(#blouse)" stroke="#b8a58f" stroke-width="2"/>
      <path d="M281 274q12-3 22 7l31-17q8-5 14 2 4 5-2 10l-36 27q-13 8-26-1l-17-12z" fill="url(#blouse)" stroke="#b8a58f" stroke-width="2"/>
      <path d="M172 255q-5-3-9 2-3 4 1 8l8 6q5 4 10-1 4-5-1-9z" fill="#e9b58e" stroke="#bd8867" stroke-width="1.5"/>
      <path d="M340 255q5-3 9 2 3 4-1 8l-8 6q-5 4-10-1-4-5 1-9z" fill="#e9b58e" stroke="#bd8867" stroke-width="1.5"/>
      <path d="M166 263l-3-5m8 8l-2-7m-1 16q5 2 9-2m167-10l3-5m-8 8l2-7m1 16q-5 2-9-2" stroke="#c68f6e" stroke-width="1.3" fill="none"/>
    </g>

    <!-- Torso -->
    <g filter="url(#shadow)">
      <path d="M230 267q11-10 26-10t27 10l14 50-10 54q-29 13-62 0l-9-54z" fill="url(#blouse)" stroke="#b8a58f" stroke-width="2"/>
      <path d="M239 266q17 15 34 0l-5 18-12 11-12-11z" fill="#f7ead8" stroke="#c6b39c" stroke-width="1.5"/>
      <path d="M256 294v58m-20 9q20 6 40 0" stroke="#c6b39c" stroke-width="1.5" fill="none"/>
      <g fill="#bc9d7f">
        <circle cx="257" cy="316" r="1.7"/><circle cx="257" cy="330" r="1.7"/><circle cx="257" cy="344" r="1.7"/>
      </g>
      <path d="M229 356q28 9 59 0l3 14q-30 12-65 0z" fill="#d9c6ad"/>
    </g>

    <!-- Neck and hair -->
    <path d="M240 245h32v32q-15 14-32 0z" fill="#e8b18a"/>
    <path d="M224 210q-4-35 19-48 29-15 52 7 15 15 8 55l-7 42q-10 13-20 11l-7-34-39 1-3 32q-13-2-19-17z" fill="#6e3d2c"/>
    <path d="M227 211q-3-31 17-42 20-13 41 0 17 11 17 35-10-12-21-19-10 16-43 18l-5 28-8 21q-9-13-8-41z" fill="#875036"/>
    <path d="M235 224q-5-8-9 0-2 7 5 11m60-11q5-8 9 0 2 7-5 11" fill="none" stroke="#d89c76" stroke-width="3"/>

    <!-- Face -->
    <ellipse cx="256" cy="210" rx="31" ry="38" fill="#efbd97" stroke="#c98f6c" stroke-width="1.4"/>
    <path d="M226 202q1-29 21-37 26-10 43 9 8 9 8 24-10-5-18-16-18 14-48 13l-6 20z" fill="#824b33"/>
    <path d="M230 203q7-2 13 1m27 0q7-3 13 0" stroke="#5f3b30" stroke-width="2.3" stroke-linecap="round"/>
    <ellipse cx="244" cy="209" rx="2.2" ry="3" fill="#3d3029"/>
    <ellipse cx="272" cy="209" rx="2.2" ry="3" fill="#3d3029"/>
    <path d="M256 211q-2 10-5 13 4 3 8 0" fill="none" stroke="#c78566" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M245 230q11 12 23 0" fill="none" stroke="#9a514b" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M248 231q8 7 17 0" fill="none" stroke="#fff4e8" stroke-width="2"/>
    <ellipse cx="235" cy="222" rx="6" ry="3.5" fill="#dd8f7b" opacity=".38"/>
    <ellipse cx="278" cy="222" rx="6" ry="3.5" fill="#dd8f7b" opacity=".38"/>
    <path d="M233 183q9-13 24-11m7 0q14 1 20 11" fill="none" stroke="#a66a45" stroke-width="2" opacity=".65"/>
  `;
  stage.appendChild(svg);
}