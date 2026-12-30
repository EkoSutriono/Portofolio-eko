import { useLayoutEffect, useRef, useState } from 'react'
import { Arrow } from './Icons'
import { drawings, instagram } from './content'

const wrap = index => (index + drawings.length) % drawings.length
const twoDigits = number => String(number).padStart(2, '0')

export default function Sketchbook({ id, start, close }) {
  const dialog = useRef(null)
  const drag = useRef(null)
  const [index, setIndex] = useState(start)
  const [number, enTitle, idTitle, post] = drawings[index]
  const title = id ? idTitle : enTitle
  const step = delta => setIndex(value => wrap(value + delta))

  useLayoutEffect(() => {
    const book = dialog.current
    book.showModal()
    return () => book.close()
  }, [])

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = event.clientX
  }

  function moveDrag(event) {
    if (drag.current === null || !event.isPrimary) return
    const amount = Math.max(-110, Math.min(110, event.clientX - drag.current))
    event.currentTarget.style.transform = 'translateX(' + amount + 'px) rotate(' + amount / 12 + 'deg)'
  }

  function endDrag(event) {
    if (drag.current === null || !event.isPrimary) return
    const delta = event.clientX - drag.current
    event.currentTarget.style.transform = ''
    drag.current = null
    if (event.type === 'pointerup' && Math.abs(delta) > 40) step(delta < 0 ? 1 : -1)
  }

  return (
    <dialog ref={dialog} onCancel={close} aria-labelledby="book-title"
      onClick={event => { if (event.target === dialog.current) close() }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') step(-1)
        if (event.key === 'ArrowRight') step(1)
      }}>
      {[-1, 1].map(offset => (
        <button key={offset} className={offset < 0 ? 'peek left' : 'peek right'}
          aria-label={drawings[wrap(index + offset)][id ? 2 : 1]}
          tabIndex={-1} onClick={() => step(offset)}>
          <img alt="" draggable="false" src={'/art/art' + drawings[wrap(index + offset)][0] + '.jpg'} />
        </button>
      ))}
      <div className="viewer">
        <div className="book-head">
          <h2 id="book-title">{id ? 'Buku sketsa' : 'My sketchbook'}</h2>
          <button onClick={close} aria-label={id ? 'Tutup' : 'Close'}>×</button>
        </div>
        <img key={number} src={'/art/art' + number + '.jpg'} alt={title} draggable="false"
          onPointerDown={startDrag} onPointerMove={moveDrag}
          onPointerUp={endDrag} onPointerCancel={endDrag} />
        <div className="book-nav">
          <button onClick={() => step(-1)} aria-label={id ? 'Sebelumnya' : 'Previous'}><Arrow angle={180} /></button>
          <div aria-live="polite">
            {title}
            <small>{twoDigits(index + 1)} / {twoDigits(drawings.length)}</small>
          </div>
          <button onClick={() => step(1)} aria-label={id ? 'Berikutnya' : 'Next'}><Arrow angle={0} /></button>
        </div>
        {post && <a className="post-link" target="_blank" rel="noreferrer" href={instagram + post}>
          {id ? 'Lihat di Instagram' : 'View on Instagram'} <Arrow size={15} />
        </a>}
      </div>
    </dialog>
  )
}
