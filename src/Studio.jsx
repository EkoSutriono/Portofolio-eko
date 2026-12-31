// Interactive illustrations for the two portfolio links.
const ink = 'var(--outline, #113f41)'
const cream = 'var(--shell, #fff5ce)'
const red = '#f55432'
const yellow = '#ffbf10'

function Keyboard() {
  return (
    <g transform="translate(92 303) skewX(27) rotate(-4)">
      <rect x="3" y="9" width="232" height="64" rx="12" fill="#70afaa" />
      <rect width="232" height="61" rx="10" fill={cream} />
      {[0, 1, 2].map(row =>
        <g key={row} transform={'translate(' + (10 + row * 2) + ' ' + (8 + row * 16) + ')'}>
          {Array.from({ length: row === 2 ? 7 : 12 }, (_, i) =>
            <rect key={i} x={i * 18 + (row === 2 && i > 2 ? 86 : 0)}
              width={row === 2 && i === 2 ? 100 : 14}
              height="11" rx="2.5" strokeWidth="1.8"
              fill={i === 0 && row === 0 ? red : i === 2 && row === 2 ? yellow : i === 11 ? '#86b66a' : '#fefaf0'} />
          )}
        </g>
      )}
    </g>
  )
}

export function Computer() {
  return (
    <svg className="prop monitor" viewBox="0 0 430 425" aria-hidden="true"
      stroke={ink} strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
      <g className="device">
        <path d="M85 263C4 265 9 349 51 329C76 317 41 293 48 340S125 404 169 340"
          strokeWidth="6" fill="none" />
        <g transform="rotate(-8 202 235)">
          <g className="sprout">
            <path fill="none" d="M180 106Q178 66 154 39M176 78Q183 51 211 40" />
            <path fill="#77a641" d="M170 58Q131 69 114 21Q167 16 170 58Z" />
            <path fill="#77a641" d="M185 55Q189 5 246 11Q236 61 185 55Z" />
            <path fill="none" strokeWidth="3" d="M212 29l-27 26m-39-18 24 21" />
          </g>
          <path fill="#87c2b4" d="M74 254L81 310L127 335L293 330L293 286Z" />
          <path fill="#e6cf90" d="M120 284L122 328Q122 337 135 337L295 333Q306 333 307 319L307 285Z" />
          <path fill="#8fc6b7" d="M132 78L52 98Q40 102 41 122L48 265Q49 281 64 284L112 304L194 269Z" />
          <path fill={cream} d="M117 80L285 74Q319 71 321 104L326 268Q327 300 299 301L124 305Q99 305 98 274L92 112Q91 83 117 80Z" />
          <path d="M133 100Q202 93 282 95Q302 95 303 115L305 207Q305 231 283 233L143 236Q119 237 118 216L115 124Q115 101 133 100Z" fill="#598777" />
          <path d="M138 108Q207 103 278 105C316 106 310 216 287 221Q220 231 143 225Q124 224 125 196L123 132Q123 110 138 108" fill={ink} stroke="none" />
          <path d="M135 150Q131 118 160 121L173 121" stroke="#89bbb0" strokeWidth="5" fill="none" />
          <g className="code-sign" stroke="#a8d974" strokeWidth="12" fill="none">
            <path d="M180 147L154 169L181 189M244 145L269 166L246 186M220 134L201 198" />
          </g>
          <path className="cursor" d="M267 201L284 201" stroke={yellow} strokeWidth="6" />
          <path d="M142 269l119-3" strokeWidth="9" />
          <path d="M161 268l33-1" strokeWidth="3" stroke="#407778" />
          <circle cx="290" cy="265" r="9" fill={red} strokeWidth="3.5" />
          <path d="M56 135l2 38M68 130l2 38M80 126l2 39" strokeWidth="5" />
          <path d="M72 207l6 13 12 2-8 10 2 13-11-7-10 6 2-13-8-10 11-1Z" fill={yellow} strokeWidth="3" />
        </g>
        <Keyboard />
        <g className="spark" stroke="#fff9d6" fill="none" strokeWidth="7">
          <path d="M291 30l13-23M311 50l28-13M321 76l18 4" />
        </g>
      </g>
    </svg>
  )
}

function Whale() {
  return (
    <g stroke="none">
      <path fill="var(--sky)" d="M80 135Q82 114 102 115L221 113Q249 111 247 144L246 251Q247 278 222 277L104 278Q78 278 79 254Z" />
      <path className="daylight" d="M94 153q0-10 11-10q7-19 23-7q11-5 17 7q11-1 11 10ZM155 258q1-11 14-11q8-22 28-9q13-6 17 6q17 1 15 14Z" fill={cream} />
      <path className="book-moon" fill="var(--gold)" d="M135 124a18 18 0 1 0 16 25Q125 153 135 124Z" />
      <path d="M100 192C125 147 161 180 190 189Q208 195 216 178Q198 170 208 156Q221 159 223 169Q232 156 242 161Q243 176 225 181C213 222 143 244 100 192Z" fill="var(--navy)" />
      <path d="M101 193Q124 203 147 198Q169 192 177 201Q184 208 200 204Q142 242 101 193" fill={cream} />
      <path d="M144 202Q148 224 182 226Q166 201 153 197M157 179Q158 165 168 162L171 184" fill="var(--navy)" />
      <ellipse cx="136" cy="184" rx="9" ry="4" fill={cream} transform="rotate(14 136 184)" />
      <path fill={yellow} d="M177 123q1 15 13 16q-11 2-13 15q-2-13-13-15q11-1 13-16M116 226q1 10 10 11q-9 1-10 10q-1-9-10-10q9-1 10-11" />
      <circle cx="208" cy="136" r="4" fill={cream} />
      <circle cx="227" cy="222" r="3" fill={cream} />
    </g>
  )
}

export function Sketchpad() {
  return (
    <svg className="prop notebook" viewBox="0 0 430 425" aria-hidden="true"
      stroke={ink} strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
      <g className="device">
        <g transform="translate(16 2) rotate(12 198 229)">
          <rect x="58" y="81" width="242" height="289" rx="18" fill="#b63421" />
          <rect x="52" y="73" width="241" height="290" rx="13" fill="#f26437" />
          <rect x="49" y="68" width="232" height="282" rx="12" fill="#e6ce86" />
          <rect x="46" y="60" width="229" height="281" rx="13" fill="var(--shell, #fffbe7)" />
          <path fill="none" d="M60 328Q150 330 257 326" stroke="#e0c997" strokeWidth="3" />
          {Array.from({ length: 7 }, (_, i) =>
            <g key={i} transform={'translate(' + (70 + i * 30) + ' 60)'}>
              <circle cy="19" r="5" fill={ink} />
              <path d="M0 19Q-12-14 0-14Q8-15 8-1" strokeWidth="6" fill="none" />
            </g>
          )}
          <Whale />
          <path d="M180 302q30-21 9-4q-8 9 9 1q14-7 6 3q7 0 15-4m-17 11 29-9"
            fill="none" strokeWidth="2.5" />
          <path d="M84 295h9m10 0h9m10 0h9" stroke={red} strokeWidth="8" />
        </g>
        <g className="pencil">
          <g transform="rotate(26 319 175)">
            <rect x="293" y="10" width="54" height="252" rx="14" fill={red} />
            <path fill={yellow} d="M293 63H347V257L319 319L293 257Z" />
            <path d="M310 76V246M330 76V245" strokeWidth="4" stroke="#ed821c" />
            <path fill="#b5e0c7" d="M291 45H349V75H291Z" />
            <path d="M301 60H339" strokeWidth="3" fill="none" />
            <path fill="#ffdfae" d="M293 257Q302 241 311 256Q320 238 329 256Q338 241 347 257L319 319Z" />
            <path fill={ink} d="M309 296Q320 288 330 296L319 319Z" />
          </g>
        </g>
        <path className="spark" d="M272 52L273 21M293 57L306 35M251 51L238 35" stroke="#fff9d6" strokeWidth="7" fill="none" />
      </g>
    </svg>
  )
}
