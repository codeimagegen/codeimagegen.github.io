<!DOCTYPE html>
<html>
<head>
<style>
  svg { width: 512px; height: 512px; }
</style>
</head>
<body>
<div id="stage"></div>
<script>
async function render(stage) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.innerHTML = `
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffe9c9"/>
        <stop offset="1" stop-color="#f7c98b"/>
      </linearGradient>
      <radialGradient id="maneG" cx="0.5" cy="0.4" r="0.7">
        <stop offset="0" stop-color="#e8952e"/>
        <stop offset="1" stop-color="#b5581a"/>
      </radialGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#c98d4e"/>
        <stop offset="1" stop-color="#a06430"/>
      </linearGradient>
      <pattern id="stripes" width="18" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(90)">
        <rect width="18" height="10" fill="#e05a3a"/>
        <rect width="9" height="10" fill="#f5e9d0"/>
      </pattern>
      <pattern id="stripes2" width="18" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(90)">
        <rect width="18" height="10" fill="#3a7ec2"/>
        <rect width="9" height="10" fill="#f5e9d0"/>
      </pattern>
      <pattern id="stripes3" width="18" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(90)">
        <rect width="18" height="10" fill="#4d9e5a"/>
        <rect width="9" height="10" fill="#f5e9d0"/>
      </pattern>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <!-- sun -->
    <circle cx="420" cy="80" r="36" fill="#ffdd88" opacity="0.9"/>
    <!-- floor -->
    <rect x="0" y="360" width="512" height="152" fill="url(#floor)"/>
    <ellipse cx="256" cy="368" rx="260" ry="18" fill="#8a5327" opacity="0.35"/>

    <!-- chair shadows -->
    <ellipse cx="110" cy="452" rx="66" ry="14" fill="#5e3a18" opacity="0.35"/>
    <ellipse cx="256" cy="462" rx="66" ry="14" fill="#5e3a18" opacity="0.35"/>
    <ellipse cx="402" cy="452" rx="66" ry="14" fill="#5e3a18" opacity="0.35"/>

    <!-- Lion shadow -->
    <ellipse cx="256" cy="300" rx="105" ry="16" fill="#5e3a18" opacity="0.25"/>

    <!-- ===== LION (sitting behind/on chairs, center) ===== -->
    <g>
      <!-- tail -->
      <path d="M345 260 Q 395 240 390 195" stroke="#c77a2e" stroke-width="11" fill="none" stroke-linecap="round"/>
      <circle cx="390" cy="190" r="12" fill="#7a3f12"/>
      <!-- body -->
      <path d="M185 285 Q 180 200 256 195 Q 332 200 327 285 Q 330 300 256 302 Q 182 300 185 285 Z" fill="#d99a3e"/>
      <!-- chest -->
      <ellipse cx="256" cy="268" rx="42" ry="32" fill="#f3dcc0"/>
      <!-- front legs -->
      <rect x="216" y="255" width="20" height="48" rx="10" fill="#d99a3e"/>
      <rect x="276" y="255" width="20" height="48" rx="10" fill="#d99a3e"/>
      <!-- paws -->
      <ellipse cx="226" cy="304" rx="14" ry="7" fill="#eab060"/>
      <ellipse cx="286" cy="304" rx="14" ry="7" fill="#eab060"/>
      <!-- mane -->
      <circle cx="256" cy="140" r="68" fill="url(#maneG)"/>
      <circle cx="205" cy="110" r="16" fill="#b5581a"/>
      <circle cx="307" cy="110" r="16" fill="#b5581a"/>
      <circle cx="256" cy="82" r="17" fill="#b5581a"/>
      <circle cx="210" cy="168" r="15" fill="#b5581a"/>
      <circle cx="302" cy="168" r="15" fill="#b5581a"/>
      <!-- ears -->
      <circle cx="212" cy="88" r="14" fill="#c77a2e"/>
      <circle cx="300" cy="88" r="14" fill="#c77a2e"/>
      <circle cx="212" cy="88" r="7" fill="#8a4f14"/>
      <circle cx="300" cy="88" r="7" fill="#8a4f14"/>
      <!-- face -->
      <ellipse cx="256" cy="138" rx="44" ry="40" fill="#f0c176"/>
      <!-- eyes -->
      <ellipse cx="238" cy="128" rx="7" ry="9" fill="#3a2408"/>
      <ellipse cx="274" cy="128" rx="7" ry="9" fill="#3a2408"/>
      <circle cx="240" cy="125" r="2.4" fill="#fff"/>
      <circle cx="276" cy="125" r="2.4" fill="#fff"/>
      <!-- muzzle -->
      <ellipse cx="256" cy="155" rx="18" ry="13" fill="#f8e7cf"/>
      <ellipse cx="256" cy="147" rx="7" ry="5" fill="#6b3a15"/>
      <path d="M256 152 L256 162 M256 162 Q 246 170 240 164 M256 162 Q 266 170 272 164" stroke="#6b3a15" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <!-- whiskers -->
      <g stroke="#a97c46" stroke-width="1.5" stroke-linecap="round">
        <path d="M232 152 L206 148"/><path d="M232 156 L206 158"/>
        <path d="M280 152 L306 148"/><path d="M280 156 L306 158"/>
      </g>
    </g>

    <!-- ===== CHAIRS ===== -->
    <!-- left chair -->
    <g>
      <rect x="42" y="330" width="136" height="70" rx="12" fill="url(#stripes)" stroke="#7a3a20" stroke-width="3"/>
      <rect x="46" y="398" width="128" height="16" rx="6" fill="#c9743a"/>
      <rect x="52" y="410" width="12" height="42" fill="#8a4f22"/>
      <rect x="156" y="410" width="12" height="42" fill="#8a4f22"/>
      <rect x="88" y="410" width="12" height="42" fill="#7a421c"/>
      <rect x="120" y="410" width="12" height="42" fill="#7a421c"/>
      <ellipse cx="110" cy="452" rx="55" ry="9" fill="#5e3a18" opacity="0.25"/>
    </g>

    <!-- right chair -->
    <g>
      <rect x="334" y="330" width="136" height="70" rx="12" fill="url(#stripes3)" stroke="#20542a" stroke-width="3"/>
      <rect x="338" y="398" width="128" height="16" rx="6" fill="#3f8a4c"/>
      <rect x="344" y="410" width="12" height="42" fill="#2e5c30"/>
      <rect x="448" y="410" width="12" height="42" fill="#2e5c30"/>
      <rect x="380" y="410" width="12" height="42" fill="#27502a"/>
      <rect x="412" y="410" width="12" height="42" fill="#27502a"/>
      <ellipse cx="402" cy="452" rx="55" ry="9" fill="#5e3a18" opacity="0.25"/>
    </g>

    <!-- middle chair (in front, lion sits behind) -->
    <g>
      <rect x="188" y="336" width="136" height="72" rx="12" fill="url(#stripes2)" stroke="#1c4a7a" stroke-width="3"/>
      <rect x="192" y="406" width="128" height="16" rx="6" fill="#3a76b8"/>
      <rect x="198" y="420" width="12" height="44" fill="#274e78"/>
      <rect x="302" y="420" width="12" height="44" fill="#274e78"/>
      <rect x="234" y="420" width="12" height="44" fill="#21445f"/>
      <rect x="266" y="420" width="12" height="44" fill="#21445f"/>
      <ellipse cx="256" cy="464" rx="55" ry="9" fill="#5e3a18" opacity="0.25"/>
    </g>
  `;
  stage.appendChild(svg);
}
render(document.getElementById('stage'));
</script>
</body>
</html>