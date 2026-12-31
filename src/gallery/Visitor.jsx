import { useLayoutEffect, useRef } from 'react'

// Foot anchors and crop bounds in the 1254 × 1254 transparent contact sheet.
// The first six exposures are the gait, followed by the gallery and portrait poses.
const poses = [
  [165, 26, 595, 20, 352], [463, 26, 593, 363, 585],
  [767, 28, 594, 685, 850], [1060, 29, 599, 910, 1242],
  [155, 646, 1237, 29, 282], [459, 646, 1238, 376, 546],
  [760, 642, 1237, 660, 856], [1090, 645, 1239, 978, 1207],
]
// Helmet centre and collar height for each exposure, relative to the body.
const collars = [[165, 91], [466, 91], [769, 91], [1064, 91], [162, 94], [464, 94], [758, 90], [1089, 96]]

function destination(scene, w, h) {
  const small = w <= 740
  if (scene === 'about') {
    const height = small ? Math.min(w * .86, h * .46) : Math.min(h * .73, w * .68)
    return { x: w * (small ? .19 : .275), feet: h * .958, height, pose: 7, direction: 1 }
  }
  const web = scene === 'web'
  const entrance = scene === 'gallery'
  const height = small ? Math.min(w * 1.22, h * .79)
    : entrance ? Math.min(h * .97, w * .82) : Math.min(h * 1.28, w * 1.16)
  const top = small ? (entrance ? .48 : .705) : (entrance ? .392 : .285)
  const side = small ? .15 : w < h ? .19 : .225
  const x = entrance ? (small ? .837 : .804) : (web ? side : 1 - side)
  return { x: x * w, feet: h * top + height, height, pose: 6, direction: web ? 1 : -1 }
}

const rooms = { gallery: 0, web: 1, design: 1, about: 2 }

export default function Visitor({ scene }) {
  const layer = useRef(null)
  const current = useRef(null)
  const previous = useRef(null)

  useLayoutEffect(() => {
    const stage = layer.current
    const figure = stage.querySelector('.visitor')
    const helmet = stage.querySelector('.helmet')
    const shadow = stage.querySelector('.visitor-shadow')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let request
    function render(point) {
      current.current = point
      const { x, feet, height, pose, direction } = point
      const [pivot, top, bottom, left, right] = poses[pose]
      const [neck, collar] = collars[pose]
      helmet.style.left = neck - left - 70 + 'px'
      helmet.style.top = collar - 131 + 'px'
      helmet.style.backgroundPositionX = pose === 7 ? '100%' : pose === 6 ? '50%' : '0%'
      helmet.style.rotate = pose === 6 ? '-7deg' : '0deg'
      const scale = height / (bottom - top)
      const bob = pose < 6 ? [0, .012, -.008][pose % 3] * height : 0
      figure.style.width = right - left + 'px'
      figure.style.height = bottom - top + 'px'
      figure.style.backgroundPosition = '-' + left + 'px -' + top + 'px'
      figure.style.transform = 'translate3d(' + x + 'px,' + (feet - height + bob) + 'px,0) scale(' +
        scale * direction + ',' + scale + ') translateX(' + (left - pivot) + 'px)'
      shadow.style.width = height * (pose < 6 ? .51 : .36) + 'px'
      shadow.style.transform = 'translate(' + x + 'px,' + feet + 'px) translate(-50%, -52%)'
    }
    const measure = () => destination(scene, stage.clientWidth, stage.clientHeight)
    const settle = () => {
      cancelAnimationFrame(request)
      render(measure())
    }
    const start = current.current
    const end = measure()
    const prev = previous.current
    previous.current = scene

    if (!start || prev === scene || reduced.matches) {
      render(end)
    } else {
      const w = stage.clientWidth
      const crossing = rooms[prev] === rooms[scene]
      const direction = Math.sign(crossing ? end.x - start.x : rooms[scene] - rooms[prev])
      // Crossing a room keeps the visitor in view. Changing rooms uses two
      // separate walks so height and perspective can change off camera.
      const outside = (point, dir) => ({ ...point, x: (dir > 0 ? w : 0) + dir * point.height * .36 })
      const legs = crossing ? [[start, end]] :
        [[start, outside(start, direction)], [outside(end, -direction), end]]
      function walk(index) {
        const [from, to] = legs[index]
        const distance = Math.abs(to.x - from.x)
        // Walk along the wall, then step into the foreground to look at the art.
        const floor = stage.clientHeight * .958
        const strideHeight = Math.max(from.height * .53, floor - (from.feet - from.height))
        const duration = Math.min(1650, Math.max(620, distance / strideHeight * 940))
        const started = performance.now()
        function tick(now) {
          const t = Math.min(1, Math.max(0, (now - started) / duration))
          const progress = t * (.94 + t * (.32 - .26 * t))
          const pose = Math.floor(distance * progress / strideHeight * 7.2) % 6
          const approach = crossing ? Math.min(t, 1 - t) : index === 0 ? t : 1 - t
          const depth = (1 - Math.cos(Math.min(1, approach * 2.7) * Math.PI)) / 2
          const height = from.height + (strideHeight - from.height) * depth
          const feet = from.feet + height - from.height
          render({ x: from.x + (to.x - from.x) * progress, feet, height, direction, pose })
          if (t < 1) request = requestAnimationFrame(tick)
          else if (index + 1 < legs.length) walk(index + 1)
          else render(end)
        }
        request = requestAnimationFrame(tick)
      }
      walk(0)
    }
    window.addEventListener('resize', settle)
    reduced.addEventListener('change', settle)
    return () => {
      cancelAnimationFrame(request)
      window.removeEventListener('resize', settle)
      reduced.removeEventListener('change', settle)
    }
  }, [scene])

  return (
    <div ref={layer} className="visitor-layer" data-scene={scene} aria-hidden="true">
      <div className="visitor-shadow" />
      <div className="visitor"><div className="helmet" /></div>
    </div>
  )
}
