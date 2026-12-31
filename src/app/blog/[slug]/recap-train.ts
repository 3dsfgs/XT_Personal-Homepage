const passengerHead = `M 315 146
     C 310 153 302 150 298 143
     C 291 139 285 134 282 126
     C 275 117 276 110 278 103
     C 281 87 299 76 315 79
     C 330 79 342 90 345 104
     C 346 112 343 117 351 124
     Q 357 128 351 131
     L 346 132
     Q 346 137 342 138
     Q 343 146 336 150
     C 330 153 323 151 318 148
     M 285 127
     C 289 125 290 117 293 108
     C 304 117 308 101 309 96
     C 313 98 318 102 320 102
     Q 321 100 318 94 Q 333 104 344 104
     M 334 117 Q 338 115 341 117`;

const passengerHeadSettled = `M 315 146
     C 310 153 302 151 298 144
     C 291 140 286 136 283 128
     C 276 119 277 112 279 105
     C 282 89 300 78 316 81
     C 331 81 343 92 346 106
     C 347 114 344 119 352 126
     Q 358 130 352 133
     L 347 134
     Q 347 139 343 140
     Q 344 148 337 151
     C 331 154 324 152 318 148
     M 286 129
     C 290 127 291 119 294 110
     C 305 119 309 103 310 98
     C 314 100 319 104 321 104
     Q 322 102 319 96 Q 334 106 345 106
     M 335 119 Q 339 118 342 119`;

const passengerBody = `M 299 143
     C 297 153 289 156 277 159
     C 260 162 249 173 244 187
     M 241 196
     C 235 217 234 242 239 259
     C 255 265 281 263 300 254
     C 302 241 306 230 310 219
     M 318 149
     Q 314 158 318 165
     M 278 172
     C 284 182 294 193 307 202
     Q 317 208 320 198
     L 333 153
     Q 334 147 329 142
     Q 325 138 329 135
     Q 333 133 337 139
     Q 341 143 341 149
     C 343 157 339 167 338 176
     L 333 212
     C 330 227 318 230 307 224
     C 290 216 277 204 267 189
     M 328 166 Q 334 169 339 168
     M 239 259
     C 237 274 247 284 264 285
     Q 293 284 322 273
     Q 335 267 335 275
     L 319 310
     C 325 316 340 317 348 311
     L 365 273
     Q 374 249 352 244
     C 333 241 316 251 300 254
     M 324 315
     L 321 327
     Q 323 331 333 331
     L 370 331
     Q 377 331 376 326
     Q 373 321 361 321
     Q 352 320 346 313`;

const passengerPath = `${passengerHead} ${passengerBody}`;
const passengerSettledPath = `${passengerHeadSettled} ${passengerBody}`;

export const recapTrain = `<svg viewBox="108 44 528 297" role="img" aria-label="一位年轻人侧身坐在火车座椅上，左手托腮看着窗外">
  <defs>
    <clipPath id="recap-train-window-clip">
      <path d="M254 69 Q254 51 273 51 H567 Q587 51 587 70 V202 Q587 221 567 221 H273 Q254 221 254 202 Z" />
    </clipPath>
    <linearGradient id="recap-train-landscape-edge" gradientUnits="userSpaceOnUse" x1="336" x2="383">
      <stop stop-color="white" stop-opacity="0"/>
      <stop offset="1" stop-color="white"/>
    </linearGradient>
    <mask id="recap-train-landscape-mask" maskUnits="userSpaceOnUse" x="254" y="51" width="333" height="170">
      <path fill="url(#recap-train-landscape-edge)" d="M254 51H587V221H254Z" />
    </mask>
    <g id="recap-train-ridges" fill="none" stroke-linecap="round">
      <path stroke-width="1" opacity=".38" d="M0 111 C30 111 55 87 85 85 S131 106 160 108 S214 92 241 98 S300 111 360 111" />
      <path stroke-width="1.35" opacity=".5" d="M0 137 C47 137 66 101 101 104 S150 128 190 121 S230 104 267 115 S314 137 360 137" />
      <path stroke-width="1.8" opacity=".64" d="M0 161 C40 161 55 141 95 139 S153 158 188 151 S234 128 270 139 S329 161 360 161" />
    </g>
    <g id="recap-train-trees" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 199 C11 197 12 185 22 181 C22 169 35 164 43 172 C52 169 60 176 57 185 C66 192 61 202 50 201 M37 185 Q40 194 38 209" />
      <path d="M146 201 C138 197 139 187 147 183 C145 174 151 165 161 166 C166 154 182 154 186 166 C199 168 202 181 194 188 C197 199 187 202 178 199 M168 182 Q170 195 168 210" />
      <path d="M281 203 C274 199 274 190 282 185 C284 176 298 173 304 182 C315 184 319 195 309 201 M295 189 L294 211" />
    </g>
    <g id="recap-train-poles" fill="none" stroke-width="2.2" stroke-linecap="round">
      <path d="M88 211 L86 110 M75 124 L98 124 M267 215 L265 112 M254 125 L277 125" />
    </g>
  </defs>

  <g class="recap-train-interior" stroke="none" fill="#e0e9db">
    <path stroke="none" d="M254 69Q254 51 273 51H567Q587 51 587 70V202Q587 221 567 221H273Q254 221 254 202Z" fill="#f9f7ee"/>
    <path stroke="none" d="M172 290C174 262 167 230 166 193C164 166 175 151 195 151H213Q235 151 242 175L239 276Q200 274 172 290Z"/>
  </g>
  <g class="recap-train-scenery" clip-path="url(#recap-train-window-clip)">
    <g mask="url(#recap-train-landscape-mask)">
      <g transform="translate(247)">
        <g class="recap-train-strip recap-train-mountains">
          <use href="#recap-train-ridges"/><use href="#recap-train-ridges" x="360"/>
        </g>
        <g class="recap-train-strip recap-train-trees">
          <use href="#recap-train-trees"/><use href="#recap-train-trees" x="360"/>
        </g>
        <g class="recap-train-strip recap-train-poles">
          <use href="#recap-train-poles"/><use href="#recap-train-poles" x="360"/>
        </g>
      </g>
    </g>
  </g>

  <g class="recap-train-interior" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path class="recap-train-window" stroke-width="2.1" d="M254 152 V71 Q254 51 274 51 H566 Q587 51 587 72 V200 Q587 222 566 222 H338" />
    <path stroke-width="1.2" d="M334 228 Q444 230 553 228" />
    <path stroke-width="2" d="M172 290 C174 262 167 230 166 193 C164 166 175 151 195 151 H213 Q235 151 242 175" />
    <path stroke-width="1.25" d="M178 189 C178 170 187 161 201 160" />
    <path stroke-width="1.8" d="M170 289 Q200 274 239 276 M170 297 Q212 294 263 297" />
  </g>

  <g class="recap-train-wash" fill="#fbf8ef">
    <path d="M298 143Q263 117 290 87C311 70 342 82 345 104L347 118L353 128L346 132Q338 160 318 148V164L330 141Q337 133 341 149L333 212Q328 235 310 225L300 254Q262 266 239 259C226 194 254 166 277 159Q298 154 298 143Z"/>
    <path d="M280 116C273 86 309 64 335 90Q344 99 345 104Q328 102 318 94Q321 98 320 102L309 96Q309 107 302 111Q296 103 293 109L295 118L286 129Z" fill="#c5d7ca"/>
    <path d="M239 259Q264 265 300 254C320 248 352 235 363 251Q370 258 365 273L348 311Q333 318 319 310L335 275Q337 267 322 273Q257 303 239 266Z" fill="#dfe8dd"/>
    <path d="M277 172Q291 174 307 201L289 214Q269 200 267 188" fill="#e9eddf"/>
    <path d="M248 245q18 5 24 4m28-137q-6-7-8 0-1 7 7 8m35 1q4-2 7 0m-2 0v2M330 302l18 4M327 318l6 4m2-4 5 5" fill="none" stroke="#566e63" stroke-width="1.35" stroke-linecap="round"/>
  </g>
  <path
    class="recap-train-passenger"
    pathLength="100"
    d="${passengerPath}"
    style="--train-passenger-rest: path('${passengerPath.replace(/\s+/g, " ")}'); --train-passenger-settled: path('${passengerSettledPath.replace(/\s+/g, " ")}')"
  />
</svg>`;
