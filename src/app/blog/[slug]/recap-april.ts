// Each leg uses the same four poses, half a stride apart. A planted foot
// travels back by the distance the body travels forward in that half-cycle.
const stride = [
  "M49 120 Q56 151 69 161 L84 190 L99 194 Q103 199 97 201 L77 201 L58 169 Q44 152 42 130Z",
  "M49 120 Q67 143 69 160 L69 191 L84 197 Q88 201 82 202 L58 202 L54 164 Q43 148 42 130Z",
  "M49 120 Q59 143 58 164 L51 191 L65 197 Q68 201 62 202 L40 201 L44 162 Q42 144 42 130Z",
  "M49 120 Q67 134 78 151 L61 178 L74 187 Q77 191 72 193 L48 184 L61 155 Q49 148 42 130Z",
];

function walker(short: boolean) {
  const offset = short ? "translate(52 97) scale(.95)" : "translate(144 77) scale(1.05)";
  return `<g transform="${offset}">
    <g class="april-walk ${short ? "april-follow" : ""}">
      <path class="april-leg april-leg-far" fill="#d2dfd4" d="${stride[2]}"/>
      <path class="april-leg" fill="#eff0e6" d="${stride[0]}"/>
      <g class="april-shoulders">
        <path class="april-arm-far" fill="#eee8d9" d="M63 72Q78 90 81 99L102 92Q107 83 113 89Q119 96 107 100L78 114Q65 104 56 89"/>
        <path fill="#fbf8ee" d="M54 41L52 62L74 67L73 47"/>
        <use href="#${short ? "recap-profile-awake" : "recap-friend-awake"}" transform="translate(66 33) scale(.89)" color="#cad6c8"/>
        <path pathLength="1" d="M51 56Q64 65 75 60C95 86 78 106 81 128Q53 139 28 126Q31 112 31 94Q34 66 51 56Z" fill="${short ? "#faf6eb" : "#dde7dd"}"/>
        <path d="M45 61q12 12 32 6m-42 50 15 5" stroke-width="1.4"/>
        <g class="april-arm">
          <path fill="${short ? "#f4f1e6" : "#e4ece0"}" d="M45 71Q35 80 28 100L40 129Q48 141 55 133L44 99 59 80"/>
          <path d="M39 126l13-5m-17-14-2-8 5-4" stroke-width="1.35"/>
          <path d="M44 136l6 9q5 2 7-3l-4-8" fill="#fbf8ee"/>
        </g>
      </g>
    </g>
  </g>`;
}

function gamer(short: boolean) {
  return `<g transform="${short ? "translate(8 25) scale(.94)" : "translate(286 -8) scale(1.08 1.1)"}">
    <g class="april-gamer">
      <path fill="#dce5d8" d="M128 222Q149 218 153 235L166 281Q155 287 143 282L124 235"/>
      <path fill="#f9f6ec" d="M143 283L140 291Q144 295 157 295L177 294Q182 291 174 287L166 283M186 282L185 291Q192 296 207 294L223 293Q229 290 219 287L208 281"/>
      <path pathLength="1" fill="#edf0e6" d="M88 218C95 237 110 244 128 239L161 232C174 231 178 239 180 250L184 281Q195 284 207 279L202 239C200 217 181 213 161 218L153 216Z"/>
      <path d="M189 269l15-1m-35-39 8 2" stroke-width="1.35"/>
      <path class="april-mouse" d="M146 160C165 161 178 173 191 184L223 194Q237 192 243 198Q245 202 238 203L223 202C201 202 188 197 175 188L145 175" fill="#f9f6ed"/>
      <path d="M120 130L116 153L147 160L142 134" fill="#fbf8ee"/>
      <use href="#${short ? "recap-profile-awake" : "recap-friend-awake"}" transform="translate(133 118) rotate(-7) scale(.96)" color="#cad6c8"/>
      <path pathLength="1" fill="${short ? "#fbf8ee" : "#dfe8dc"}" d="M117 144Q92 150 91 172L87 218Q109 233 151 222L158 197Q167 166 144 151Q131 155 117 144Z"/>
      <path d="M111 147q16 13 36 10M94 211q20 8 35 3" stroke-width="1.5"/>
      <g class="april-keyboard">
        <path fill="#fbf9ef" d="M121 172C123 190 133 192 152 193L183 196Q196 193 200 200Q205 204 198 205L182 207L135 209C113 207 100 196 99 180"/>
        <path d="M177 197l-1 9m-4-9-1 9m22-7 5 3" stroke-width="1.4"/>
      </g>
      <path d="M105 168Q95 180 105 198L139 189Q134 165 119 164" fill="${short ? "#f4f1e6" : "#e9eee4"}"/>
      <path d="M104 192l29-7" stroke-width="1.35"/>
      <g class="april-headset">
        <path d="M105 119C93 87 115 78 132 78Q154 78 160 99" stroke-width="3.3"/>
        <path d="M109 121Q106 79 137 83" stroke-width="1.45"/>
        <path d="M116 110Q126 106 130 118L130 132Q124 139 115 136Q109 128 116 110Z" fill="#a7bcaf" stroke-width="2"/>
        <path d="M121 116l-1 13m1 8q-1 9 12 18t5 20q-2 9 10 16" stroke-width="1.45"/>
      </g>
    </g>
  </g>`;
}

const frame = 'viewBox="0 0 640 360" role="img" fill="none" stroke="#40594f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';

export const recapApril = `<svg ${frame} class="recap-april-corridor" aria-label="两个同事一前一后溜出办公楼"
  style="${stride.map((pose, i) => "--step-" + i + ":path('" + pose + "')").join(";")}">
  <g stroke="#71897a" stroke-width="1.7">
    <path d="M76 287V58H235V287" fill="#e9ebdf"/>
    <path d="M101 167h20m-20 0v14M30 289H600M77 287L57 305M235 287L260 305"/>
    <path d="M261 201L579 201M271 211H586M439 89H563V178H439ZM487 90V178" stroke-width="1.25"/>
    <path d="M534 106a16 16 0 1 0 14 23q-20 2-14-23" stroke="#b79362" fill="#eedcb1"/>
    <path d="M447 169l20-13 13 7m19 3 22-12 23 9" fill="none"/>
    <path d="M67 287l190 18 70-8-104-11" fill="#668577" stroke="none" opacity=".13"/>
  </g>
  ${walker(true)}
  ${walker(false)}
</svg>
<svg ${frame} class="recap-april-cafe" aria-label="两人一高一矮，并排戴着耳机打游戏">
  <defs>
    <g id="recap-april-station">
      <path d="M216 103L281 101V168L216 171Z" fill="#e2ebe2"/>
      <path d="M247 171V192M234 193H263M174 202L213 200L225 206L181 208M237 205Q235 199 243 198Q251 199 251 204"/>
      <path class="april-display" d="M226 153L240 141L250 146L271 122M234 117H256" stroke="#b18758"/>
    </g>
    <path id="recap-april-stool" class="recap-april-stool" d="M69 167 C62 185 66 217 74 230 M70 232 Q109 230 140 232 M103 233 V289 M83 294 Q106 288 132 294" />
  </defs>
  <g stroke="#71867a" stroke-width="1.7">
    <path d="M55 211 H596 M80 212 L74 298 M574 212 L580 298" />
    <use href="#recap-april-station" />
    <use href="#recap-april-stool" y="23" />
    <use href="#recap-april-station" x="294" />
    <use href="#recap-april-stool" x="294" y="25" />
  </g>
  ${gamer(true)}
  ${gamer(false)}
</svg>`;
