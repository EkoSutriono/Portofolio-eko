// The back hills and the foreground are separate so the two illustrations can
// move independently, with the leaves still overlapping their lower edges.
const pine = 'var(--pine, #124347)'
const grass = 'var(--grass, #578850)'
const leaf = 'var(--leaf, #86ac51)'
const butter = 'var(--butter, #f8eea6)'
const ivory = 'var(--ivory, #fffced)'
const poppy = 'var(--poppy, #ec5132)'

// Leave the centre of the sky clear for the lettering.
const stars = [
  [4, 12], [12, 15], [18, 21], [22, 13], [28, 34], [32, 20], [35, 29],
  [39, 14], [43, 18], [54, 14], [59, 18], [63, 27], [69, 22], [74, 13],
  [79, 24], [85, 16], [92, 13], [97, 18], [6, 35], [10, 41], [14, 30],
  [18, 38], [23, 43], [30, 29], [69, 32], [73, 41], [82, 37], [87, 43],
  [91, 36], [96, 42], [3, 46], [33, 54], [65, 59], [28, 67], [71, 70],
]

function NightSky() {
  return (
    <div className="night-sky">
      {stars.map(([x, y], i) =>
        <i key={i} className="starlight" style={{ left: x + '%', top: y + '%', animationDelay: -i * .63 + 's' }} />
      )}
      <span className="meteor" />
      <svg className="moon" viewBox="0 0 144 144">
        <path fill="#ffbf63" d="M88 9C46-2 10 30 10 71C10 114 46 141 87 134Q119 127 132 99C133 95 130 92 126 94C93 109 55 87 57 52Q58 24 88 14Q92 11 88 9Z" />
        <path fill="#ffe39a" d="M85 9C45 0 10 31 10 71C10 105 37 128 68 128Q107 129 129 94C95 106 48 86 52 49Q55 21 85 9Z" />
        <path fill="#fff3bf" d="M58 14Q20 24 15 65Q25 30 58 14Z" />
        <g fill="#f6c274">
          <circle cx="30" cy="82" r="6" /><circle cx="44" cy="94" r="3" />
          <circle cx="68" cy="112" r="4.5" /><circle cx="39" cy="43" r="3" />
        </g>
        <path fill="#fff2bc" d="M100 32Q103 51 118 52Q102 55 100 72Q97 55 82 52Q98 51 100 32M125 20Q126 27 132 28Q126 29 125 36Q124 29 118 28Q124 27 125 20" />
      </svg>
    </div>
  )
}

function Cloud({ x, y, scale = 1 }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ') scale(' + scale + ')'}>
      <path className="cloud" fill="var(--cloud, #b4ceee)"
        d="M-29 92Q-50 67-23 50T28 51C21 7 94-29 125 31Q178 8 189 56C214 36 245 49 247 73Q299 64 308 92Z" />
    </g>
  )
}

function Birds({ x, y, scale = 1 }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ') scale(' + scale + ')'}
      fill="none" stroke={ivory} strokeWidth="5" strokeLinecap="round">
      <path d="M0 24q19-7 27 11q6-18 24-18M65 3q14-1 18 10q6-12 19-11" />
    </g>
  )
}

function Blossom({ x, y, size, color, center = '#ffbc08', angle = 0 }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ') rotate(' + angle + ') scale(' + size + ')'}>
      <g className="blossom" fill={color}>
        {[0, 72, 144, 216, 288].map(turn =>
          <path key={turn} transform={'rotate(' + turn + ')'}
            d="M0 1C-29-19-14-37 1-36C18-35 25-16 0 1Z" />
        )}
        <circle r="10" fill={center} />
      </g>
    </g>
  )
}

function Branch({ x, y, scale = 1, angle = 0, color }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ') rotate(' + angle + ') scale(' + scale + ')'}>
      <g className="branch">
        <path stroke={color} strokeWidth="5" fill="none" d="M0 0Q12-57-12-137" />
        <path fill={color} d="M-10-114Q-52-138-29-173Q2-164-10-114M0-79Q-58-76-54-117Q-17-118 0-79M-4-95Q-1-147 41-143Q44-107-4-95M5-35Q-40-26-49-70Q-9-73 5-35M3-51Q10-100 54-99Q57-59 3-51" />
      </g>
    </g>
  )
}

function Meadow() {
  return (
    <svg className="meadow" aria-hidden="true" viewBox="0 0 1440 480" preserveAspectRatio="none">
      <path fill="var(--hills, #91b253)" d="M0 40Q98-24 149 90C230 49 313 126 324 236Q413 181 462 271Q546 245 585 322H0ZM1440 36Q1331-21 1284 120Q1192 72 1147 194Q1059 165 1034 261Q979 235 895 316H1440Z" />
      <path fill={grass} d="M0 128C43 112 96 139 92 187Q149 140 214 229L301 379H0ZM1440 110Q1367 89 1344 183Q1291 124 1241 198L1108 348H1440Z" />
      <path fill="var(--horizon, #d4dd6e)" d="M0 354Q353 242 699 320Q1055 266 1440 340V480H0Z" />
      <path fill="var(--bank, #f8eea6)" d="M0 378Q204 303 534 323Q983 363 1123 305Q1302 296 1440 346V480H0Z" />
      <path fill="var(--field, #a6c65e)" d="M0 398Q149 283 349 324T719 375Q1089 279 1440 353V480H0Z" />
      <path fill="var(--ridge, #78a557)" d="M0 322Q298 264 618 375T1440 335V480H0Z" />
      <path fill={grass} d="M0 313Q244 325 482 414C800 520 1070 272 1440 315V480H0Z" />
      <path fill="var(--trail, #fff1a7)" d="M762 325C606 349 884 351 768 382C668 408 737 398 860 480H525C486 391 684 393 732 377C808 353 586 348 762 325Z" />
      <path fill="none" stroke={butter} strokeWidth="5" strokeLinecap="round" d="M566 369l-7-10m22 10 5-8m-79 56-1-8m10 5 6-5m362-34 6-9m-17 6-2-6m91 37 1-9m11 13 8-9" />
      <path fill="none" stroke={pine} strokeWidth="5" strokeLinecap="round" d="M462 387l-7-10m21 12 5-8m462 54 2-8m12 9 6-8" />
    </svg>
  )
}

export function Garden() {
  return (
    <div className="garden" aria-hidden="true">
      <NightSky />
      <svg className="sky" viewBox="0 0 1440 800" preserveAspectRatio="none">
        <Cloud x={-58} y={132} scale={1.02} />
        <Cloud x={1223} y={153} scale={1.16} />
        <Cloud x={904} y={86} scale={.47} />
        <g className="daylight">
          <Cloud x={249} y={256} scale={.39} />
          <Birds x={325} y={130} scale={.95} />
          <Birds x={1060} y={175} scale={.74} />
        </g>
        <g fill="var(--gold)" className="glints">
          <path d="M294 177q1 19 16 20q-15 1-17 19q-1-18-16-19q16-2 17-20M1124 280q2 15 15 16q-13 1-15 17q-1-16-14-17q12-1 14-16M981 148q0 12 11 13q-11 0-11 13q-2-13-11-13q10-2 11-13" />
        </g>
      </svg>
      <Meadow />
      <svg className="greenery back" viewBox="0 0 1440 490" preserveAspectRatio="none">
        <Branch x={85} y={316} color={pine} scale={1.25} angle={-21} />
        <Branch x={94} y={330} color="var(--fern, #367554)" scale={.95} angle={28} />
        <Branch x={1368} y={292} color={pine} scale={1.23} angle={23} />
        <Branch x={1344} y={303} color="var(--fern, #337651)" scale={1.34} angle={-21} />
        <Branch x={1018} y={385} color={grass} scale={.86} angle={-20} />
        <Branch x={422} y={383} color={grass} scale={.74} angle={35} />
      </svg>
      <div className="fireflies">
        {[8, 21, 28, 32, 37, 42, 57, 62, 68, 74, 86, 96].map((x, i) =>
          <i key={x} style={{ left: x + '%', bottom: (i * 7) % 17 + 10 + '%', animationDelay: -i * .74 + 's' }} />
        )}
      </div>
    </div>
  )
}

export function Foreground() {
  return (
    <svg className="greenery front" aria-hidden="true" viewBox="0 0 1440 205" preserveAspectRatio="none">
      <path fill="var(--bush, #26674f)" d="M-10 7Q65-10 96 62Q143 40 197 109Q270 81 323 135Q417 94 443 162Q502 146 550 205H-10ZM1450 41Q1372 0 1334 69Q1233 11 1199 110Q1130 76 1087 143Q1002 108 966 170Q887 128 851 205H1450Z" />
      <path fill={pine} d="M0 45Q49 49 58 97Q106 84 132 133C186 80 258 117 271 146Q349 114 373 166Q431 134 458 181Q534 198 608 205H0ZM1440 79Q1390 54 1346 111Q1286 75 1250 138Q1185 96 1150 153Q1076 108 1045 174Q990 152 965 192L833 205H1440Z" />
      <Branch x={238} y={214} color={leaf} angle={-40} scale={.66} />
      <Branch x={93} y={199} color={grass} angle={22} scale={.82} />
      <Branch x={1231} y={203} color={leaf} angle={33} scale={.72} />
      <Branch x={1383} y={215} color={grass} angle={-20} scale={.81} />
      <Branch x={1038} y={188} color={pine} angle={-36} scale={.54} />
      <Branch x={359} y={181} color={pine} angle={28} scale={.67} />
      <Blossom x={80} y={88} size={1.07} color={poppy} center={butter} angle={15} />
      <Blossom x={180} y={148} size={.58} color={ivory} />
      <Blossom x={340} y={142} size={.81} color={butter} center={poppy} angle={-12} />
      <Blossom x={482} y={168} size={.41} color={ivory} />
      <Blossom x={1109} y={132} size={.87} color={poppy} center={butter} />
      <Blossom x={1262} y={135} size={.54} color={butter} center={poppy} />
      <Blossom x={1374} y={87} size={1.06} color={ivory} angle={-17} />
      <g fill="none" stroke={leaf} strokeLinecap="round" strokeWidth="5">
        <path d="M25 143l-3-10m14 8 6-10m240 43-3-12m15 11 5-9m111 23-1-7m11 5 4-7m745-3 8-12m-18 9-3-9m251-27 6-13m-17 12-3-9" />
      </g>
      <path fill="var(--paper)" d="M0 189C218 174 323 212 522 188S915 173 1082 190S1299 166 1440 188V208H0Z" />
    </svg>
  )
}
