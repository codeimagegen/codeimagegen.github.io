async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#d8d5cf;";
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", NS);
  svg.innerHTML = `
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eeeae3"/>
      <stop offset=".72" stop-color="#d9d5ce"/>
      <stop offset="1" stop-color="#bcb8b1"/>
    </linearGradient>
    <linearGradient id="black" x1="0" y1="0" x2=".85" y2="1">
      <stop offset="0" stop-color="#3c3d3d"/>
      <stop offset=".24" stop-color="#111313"/>
      <stop offset=".72" stop-color="#050606"/>
      <stop offset="1" stop-color="#000"/>
    </linearGradient>
    <linearGradient id="blackSoft" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#313333"/>
      <stop offset=".45" stop-color="#090a0a"/>
      <stop offset="1" stop-color="#000"/>
    </linearGradient>
    <linearGradient id="box" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#f8f7f2"/>
      <stop offset=".5" stop-color="#e8e6df"/>
      <stop offset="1" stop-color="#cbc9c1"/>
    </linearGradient>
    <linearGradient id="boxSide" x1="0" y1="0" x2="1" y2="0">
      <stop stop-color="#aaa9a2"/>
      <stop offset="1" stop-color="#d4d2ca"/>
    </linearGradient>
    <filter id="shadow" x="-40%" y="-40%" width="180%" height="220%">
      <feGaussianBlur stdDeviation="8"/>
    </filter>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2"/>
    </filter>
    <filter id="tiny" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation=".65"/>
    </filter>
    <style>
      .sans{font-family:Arial,Helvetica,sans-serif}
      .serif{font-family:Georgia,'Times New Roman',serif}
    </style>
  </defs>
  <rect width="512" height="512" fill="url(#bg)"/>
  <path d="M0 390 Q130 370 255 389 T512 379 V512H0Z" fill="#c8c5be" opacity=".4"/>
  <ellipse cx="257" cy="466" rx="207" ry="22" fill="#55534f" opacity=".28" filter="url(#shadow)"/>

  <!-- package shadow and box -->
  <g>
    <path d="M285 91 L448 105 L467 424 L300 438 Z" fill="#77746e" opacity=".23" filter="url(#soft)"/>
    <path d="M311 68 L442 80 L461 406 L319 419 Z" fill="url(#boxSide)" stroke="#888780" stroke-width="1.5"/>
    <path d="M181 79 L311 68 L319 419 L188 431 Z" fill="#f1f0eb" stroke="#85837e" stroke-width="1.5"/>
    <path d="M188 91 L303 81 L310 401 L195 412 Z" fill="url(#box)" stroke="#c4c2bc"/>
    <path d="M303 81 L442 93 L454 394 L310 401 Z" fill="#d0cec7" opacity=".7"/>
    <path d="M188 91 L303 81" stroke="#fff" stroke-width="3" opacity=".75"/>
    <path d="M195 412 L310 401 L454 394" fill="none" stroke="#888680" opacity=".7"/>
    <path d="M211 118 L287 111 L288 121 L211 128Z" fill="#1a1b1a"/>
    <text x="250" y="151" text-anchor="middle" class="sans" font-size="15" font-weight="700" letter-spacing="1.15" fill="#161716">BE@RBRICK™</text>
    <text x="250" y="169" text-anchor="middle" class="serif" font-size="10.5" letter-spacing=".75" fill="#292927">15th Anniversary</text>
    <path d="M222 183 Q247 166 275 182 L281 281 Q255 299 222 281Z" fill="none" stroke="#252624" stroke-width="2.2"/>
    <circle cx="229" cy="175" r="11" fill="none" stroke="#252624" stroke-width="2"/>
    <circle cx="269" cy="173" r="11" fill="none" stroke="#252624" stroke-width="2"/>
    <path d="M237 214 Q251 207 266 214 L268 246 Q252 254 235 246Z" fill="none" stroke="#252624" stroke-width="1.8"/>
    <path d="M223 252 L211 277 M276 252 L287 276" stroke="#252624" stroke-width="2"/>
    <path d="M236 281 L231 319 M264 280 L270 319" stroke="#252624" stroke-width="2"/>
    <path d="M208 286 Q249 303 291 286" fill="none" stroke="#b2b0a9" stroke-width="1"/>
    <text x="250" y="341" text-anchor="middle" class="sans" font-size="6.8" letter-spacing=".18" fill="#252522">PUCKELE ODES BUICKING • MEALIBS</text>
    <text x="250" y="352" text-anchor="middle" class="sans" font-size="6.5" letter-spacing=".12" fill="#252522">CIMENES DE BAIMARES • CHOFF MORISSY</text>
    <text x="250" y="378" text-anchor="middle" class="serif" font-size="8" letter-spacing="1.8" fill="#5d5b56">LIMITED EDITION</text>
    <path d="M204 392 L290 384" stroke="#a6a49d" stroke-width="1"/>
  </g>

  <!-- bear -->
  <g>
    <ellipse cx="104" cy="447" rx="76" ry="14" fill="#41413e" opacity=".3" filter="url(#soft)"/>
    <!-- rear silhouette -->
    <path d="M53 196 Q38 184 42 167 Q45 151 60 148 Q67 128 91 127 Q120 126 133 146 Q149 151 150 169 Q151 185 137 195 L140 254 Q155 270 158 309 L165 404 Q161 432 132 438 L62 438 Q34 432 38 405 L44 309 Q46 273 61 254Z" fill="url(#black)" stroke="#020303" stroke-width="2"/>
    <!-- ears -->
    <circle cx="65" cy="151" r="23" fill="url(#blackSoft)" stroke="#050606" stroke-width="2"/>
    <circle cx="128" cy="151" r="23" fill="url(#blackSoft)" stroke="#050606" stroke-width="2"/>
    <circle cx="65" cy="151" r="11" fill="#262827"/>
    <circle cx="128" cy="151" r="11" fill="#262827"/>
    <path d="M57 145 Q64 138 72 143" fill="none" stroke="#666866" stroke-width="2" opacity=".45"/>
    <path d="M120 143 Q128 137 136 144" fill="none" stroke="#666866" stroke-width="2" opacity=".4"/>
    <!-- head -->
    <rect x="49" y="143" width="96" height="102" rx="39" fill="url(#black)" stroke="#020303" stroke-width="2"/>
    <path d="M58 175 Q65 153 88 149" fill="none" stroke="#777a77" stroke-width="2.5" opacity=".34"/>
    <!-- muzzle -->
    <ellipse cx="97" cy="206" rx="35" ry="27" fill="#171918"/>
    <path d="M79 203 Q97 190 116 203 Q113 222 97 226 Q80 222 79 203Z" fill="#272a28"/>
    <ellipse cx="97" cy="201" rx="8.5" ry="5.5" fill="#030404"/>
    <path d="M97 207 L97 216 M97 216 Q89 220 84 216 M97 216 Q105 220 111 216" fill="none" stroke="#080908" stroke-width="2"/>
    <circle cx="75" cy="185" r="4" fill="#050606"/>
    <circle cx="119" cy="185" r="4" fill="#050606"/>
    <circle cx="74" cy="184" r="1.2" fill="#d3d4cd" opacity=".7"/>
    <circle cx="118" cy="184" r="1.2" fill="#d3d4cd" opacity=".7"/>
    <!-- body -->
    <path d="M59 245 Q96 229 135 246 Q144 271 139 344 L134 423 Q98 438 61 423 L54 342 Q48 271 59 245Z" fill="url(#blackSoft)" stroke="#020303" stroke-width="2"/>
    <path d="M68 257 Q80 247 89 248" fill="none" stroke="#727571" stroke-width="3" opacity=".22"/>
    <!-- arms -->
    <path d="M59 255 Q39 265 37 302 L33 359 Q35 374 48 374 Q60 372 61 356 L69 300Z" fill="url(#black)" stroke="#020303" stroke-width="2"/>
    <path d="M135 255 Q154 267 157 301 L161 359 Q159 374 146 374 Q134 371 134 356 L126 300Z" fill="url(#black)" stroke="#020303" stroke-width="2"/>
    <ellipse cx="46" cy="361" rx="14" ry="13" fill="#090a09"/>
    <ellipse cx="149" cy="361" rx="14" ry="13" fill="#090a09"/>
    <!-- belly emblem -->
    <ellipse cx="97" cy="308" rx="26" ry="35" fill="#0c0e0d" opacity=".72"/>
    <path d="M79 297 Q97 286 116 297 M79 307 Q97 296 116 307 M79 317 Q97 306 116 317" fill="none" stroke="#4a4d4a" stroke-width="1" opacity=".45"/>
    <!-- legs -->
    <path d="M61 371 L91 371 L92 420 Q88 436 66 436 Q53 431 54 418Z" fill="url(#black)" stroke="#020303" stroke-width="2"/>
    <path d="M103 371 L133 371 L140 418 Q140 433 126 437 Q105 436 101 422Z" fill="url(#black)" stroke="#020303" stroke-width="2"/>
    <ellipse cx="73" cy="428" rx="24" ry="10" fill="#060707"/>
    <ellipse cx="123" cy="428" rx="24" ry="10" fill="#060707"/>
    <!-- subtle glossy highlights -->
    <path d="M57 169 Q63 150 79 147" fill="none" stroke="#d0d1cb" stroke-width="3" opacity=".2" stroke-linecap="round"/>
    <path d="M57 275 Q51 304 51 332" fill="none" stroke="#c9cbc4" stroke-width="2" opacity=".14" stroke-linecap="round"/>
    <path d="M67 386 Q66 406 68 417" fill="none" stroke="#c9cbc4" stroke-width="2" opacity=".14"/>
  </g>
  <text x="95" y="474" text-anchor="middle" class="sans" font-size="8" letter-spacing="1.2" fill="#55544f">BE@RBRICK™</text>
  `;
  stage.appendChild(svg);
}