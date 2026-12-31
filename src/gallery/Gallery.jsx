import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Arrow } from '../Icons'
import { career, campaigns, drawings, komerceProjects, otherProjects, linkedin, github, instagram, email } from '../content'
import Visitor from './Visitor'
import './gallery.css'

const web = [...komerceProjects, ...otherProjects].map(item => ({
  name: [item.name, item.name], src: '/web/' + item.cover + '.webp', href: item.site, info: item.description,
}))
const design = [
  ...drawings.map(([n, en, id, post]) => ({
    name: [en, id], src: '/art/art' + n + '.jpg', href: post && instagram + post,
    info: ['Digital illustration', 'Ilustrasi digital'],
  })),
  ...campaigns.map(item => ({
    name: [item.name, item.name], src: '/art/' + item.image + '.webp',
    href: 'https://www.behance.net/gallery/' + item.page, info: ['Social campaign', 'Kampanye media sosial'],
  })),
]
const collection = { web, design }
// Each item keeps its own exhibition index when opened from the entrance.
const highlights = [
  ['design', 0], ['web', 6], ['design', 1], ['web', 0], ['design', 2],
  ['web', 7], ['design', 4], ['web', 2], ['design', 7], ['web', 1],
]
const names = ['gallery', 'works', 'about']
const number = n => String(n).padStart(2, '0')
const wrap = (n, count) => (n % count + count) % count

function useSlides(count) {
  const [index, setIndex] = useState(0)
  const touch = useRef(null)
  const lastWheel = useRef(-Infinity)
  const dragged = useRef(false)
  const step = amount => setIndex(i => wrap(i + amount, count))
  const gestures = {
    onPointerDown(event) {
      if (event.button !== 0 || !event.isPrimary) return
      touch.current = event.clientX
      dragged.current = false
    },
    onPointerMove(event) {
      if (touch.current === null || !event.isPrimary) return
      if (Math.abs(event.clientX - touch.current) > 10) {
        dragged.current = true
        event.currentTarget.setPointerCapture(event.pointerId)
      }
    },
    onPointerUp(event) {
      if (touch.current === null || !event.isPrimary) return
      const distance = event.clientX - touch.current
      touch.current = null
      if (Math.abs(distance) > 30) step(distance < 0 ? 1 : -1)
      // Mobile browsers can suppress the synthetic click after a swipe.
      // A stationary touch still opens its frame on release.
      else if (event.pointerType === 'touch' && !dragged.current) {
        event.target.closest('.frame')?.click()
      }
    },
    onPointerCancel() { touch.current = null },
    onClickCapture(event) {
      const touchFrame = event.nativeEvent.pointerType === 'touch' && event.target.closest('.frame')
      if (event.detail && (dragged.current || touchFrame)) {
        event.preventDefault()
        event.stopPropagation()
      }
      dragged.current = false
    },
    onWheel(event) {
      const dx = event.shiftKey ? event.deltaY || event.deltaX : event.deltaX
      if (!event.shiftKey && Math.abs(dx) <= Math.abs(event.deltaY)) return
      if (Math.abs(dx) > 5 && event.timeStamp - lastWheel.current > 420) {
        step(Math.sign(dx))
        lastWheel.current = event.timeStamp
      }
    },
  }
  function keys(event) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    step(event.key === 'ArrowRight' ? 1 : -1)
  }
  return { index, count, step, setIndex, gestures, keys }
}

function Controls({ slides, id }) {
  return (
    <div className="controls">
      <button onClick={() => slides.step(-1)} aria-label={id ? 'Sebelumnya' : 'Previous'}><Arrow angle={180} size={21} /></button>
      <span aria-live="polite">{number(slides.index + 1)} <i /> {number(slides.count)}</span>
      <button onClick={() => slides.step(1)} aria-label={id ? 'Berikutnya' : 'Next'}><Arrow angle={0} size={21} /></button>
    </div>
  )
}

function Frame({ item, lang, action, ...props }) {
  return (
    <button className="frame" onClick={action} {...props}>
      <img src={item.src} alt={item.name[lang]} draggable="false" />
    </button>
  )
}

function Entrance({ lang, open, go, slides }) {
  const id = lang === 1
  return (
    <section className="room entrance" id="gallery" aria-labelledby="artist">
      <div className="signature">
        <h1 id="artist">Eko <em>Sutriono</em></h1>
        <p>Software Engineer <em>&amp;</em> {id ? 'Ilustrator' : 'Illustrator'}</p>
      </div>
      <div className="rail" {...slides.gestures}>
        {[-2,-1,0,1,2].map(offset => {
          const pos = wrap(slides.index + offset, slides.count)
          const [tab, i] = highlights[pos]
          return <Frame key={pos} item={collection[tab][i]} lang={lang}
            style={{ '--offset': offset }} data-offset={offset}
            aria-hidden={Math.abs(offset) > 1} tabIndex={Math.abs(offset) > 1 ? -1 : 0}
            action={() => open(tab, i)} />
        })}
      </div>
      <Controls slides={slides} id={id} />
      <a className="down" href="#works" onClick={go('works')}>
        <Arrow angle={90} size={19} /> {id ? 'Jelajahi karya' : 'Explore works'}
      </a>
    </section>
  )
}

function Works({ lang, tab, setTab, slides, go }) {
  const [zoom, setZoom] = useState(false)
  const book = useRef(null)
  const item = collection[tab][slides.index]
  const id = lang === 1
  useEffect(() => {
    if (zoom) book.current.showModal()
  }, [zoom])

  return (
    <section className={'room works ' + tab} id="works">
      <div role="tablist" aria-label={id ? 'Bidang' : 'Discipline'} className="categories"
        onKeyDown={event => {
          if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return
          event.stopPropagation()
          event.preventDefault()
          const next = event.key === 'Home' ? 'web' : event.key === 'End' ? 'design' : tab === 'web' ? 'design' : 'web'
          setTab(next)
          document.getElementById('category-' + next).focus({preventScroll:true})
        }}>
        {['web','design'].map(key =>
          <button key={key} role="tab" id={'category-' + key} aria-controls="display"
            aria-selected={tab === key} tabIndex={tab === key ? 0 : -1} onClick={() => setTab(key)}>
            {key === 'web' ? (id ? 'Proyek web' : 'Web projects') : (id ? 'Desain & ilustrasi' : 'Design & illustration')}
          </button>
        )}
      </div>
      <div className="exhibit" id="display" role="tabpanel" aria-labelledby={'category-' + tab} key={tab}>
        <div className="artwork" {...slides.gestures}>
          <Frame item={item} lang={lang} action={() => setZoom(true)}
            aria-label={(id ? 'Perbesar ' : 'Enlarge ') + item.name[lang]} />
          <div className="caption" aria-live="polite">
            <h2>{item.href ? <a href={item.href} target="_blank" rel="noreferrer">{item.name[lang]} <Arrow angle={-45} size={19} /></a> : item.name[lang]}</h2>
            <p>{item.info[lang]}</p>
          </div>
        </div>
        <Controls slides={slides} id={id} />
      </div>
      <a className="down" href="#about" onClick={go('about')}><Arrow angle={90} size={19} /> {id ? 'Tentang saya' : 'About me'}</a>
      {zoom && <dialog ref={book} onClose={() => setZoom(false)} aria-label={item.name[lang]}
        onClick={event => { if (event.target === book.current) book.current.close() }}>
        <button className="dismiss" onClick={() => book.current.close()} aria-label={id ? 'Tutup' : 'Close'}>×</button>
        <img {...slides.gestures} draggable="false" src={item.src} alt={item.name[lang]} />
        <Controls slides={slides} id={id} />
      </dialog>}
    </section>
  )
}

function Biography({ id }) {
  return (
    <section className="room biography" id="about">
      <div className="statement">
        <h2>{id ? 'Tentang saya' : 'About me'}</h2>
        <p>{id ? 'Saya mulai di Komerce sebagai desainer grafis. Setelah merancang antarmuka dan mengerjakan kampanye visual, saya beralih ke pengembangan frontend pada 2023. Di luar pekerjaan, saya masih sering menggambar.' :
          'I joined Komerce as a graphic designer. After designing interfaces and working on campaigns, I moved into frontend development in 2023. I still keep a sketchbook close by.'}</p>
        <div className="timeline">
          <h3>Komerce</h3>
          {career.map(([year,role], i) => <div key={year}><span>{role}</span><span>{year} — {i ? career[i-1][0] : id ? 'Kini' : 'Now'}</span></div>)}
        </div>
        <div className="links">
          <a href={github}>GitHub <Arrow angle={-45} size={14}/></a>
          <a href={instagram}>Instagram <Arrow angle={-45} size={14}/></a>
          <a href={linkedin}>LinkedIn <Arrow angle={-45} size={14}/></a>
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  const [id, setId] = useState(() => {
    try { return localStorage.getItem('language') === 'id' } catch { return false }
  })
  const [room, setRoom] = useState('gallery')
  const [tab, setTab] = useState('web')
  const highlightsReel = useSlides(highlights.length)
  const work = useSlides(web.length)
  const art = useSlides(design.length)
  const slides = { web: work, design: art }
  const hall = useRef(null)
  const lang = Number(id)
  const labels = id ? ['Galeri','Karya','Tentang'] : ['Gallery','Works','About']
  useEffect(() => {
    function key(event) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
      if (room === 'gallery') highlightsReel.keys(event)
      if (room === 'works') slides[tab].keys(event)
    }
    window.addEventListener('keydown',key)
    return () => window.removeEventListener('keydown',key)
  }, [room, tab, highlightsReel, slides])

  useLayoutEffect(() => {
    document.title = 'Eko Sutriono — Gallery'
    const scroll = hall.current
    const follow = () => {
      const name = location.hash.slice(1)
      const target = names.includes(name) ? name : 'gallery'
      scroll.scrollTo({top: document.getElementById(target).offsetTop, behavior:'instant'})
      setRoom(target)
    }
    follow()
    window.addEventListener('popstate', follow)
    return () => window.removeEventListener('popstate', follow)
  }, [])
  useEffect(() => {
    document.documentElement.lang = id ? 'id' : 'en'
    try { localStorage.setItem('language', document.documentElement.lang) } catch {}
  }, [id])

  function go(name) {
    return event => {
      event?.preventDefault()
      if (location.hash !== '#' + name) history.pushState(null, '', '#' + name)
      document.getElementById(name).scrollIntoView({block:'start'})
    }
  }
  function open(key, index) {
    slides[key].setIndex(index)
    setTab(key)
    go('works')()
  }
  function onScroll() {
    const scroll = hall.current
    const position = scroll.scrollTop + scroll.clientHeight * .5
    const active = names.filter(name => document.getElementById(name).offsetTop <= position).at(-1)
    if (active && active !== room) setRoom(active)
  }
  return (
    <>
      <header>
        <a className="monogram" href="#gallery" onClick={go('gallery')} aria-label="Eko Sutriono"><i>E</i>S</a>
        <nav>{names.map((name, i) =>
          <a key={name} href={'#' + name} onClick={go(name)} aria-current={room === name ? 'location' : undefined}>{labels[i]}</a>
        )}</nav>
        <div className="utility">
          <button className="lang" onClick={() => setId(!id)} aria-label={id ? 'English' : 'Bahasa Indonesia'}>{id ? 'EN' : 'ID'}</button>
          <a href={'mailto:' + email}>{id ? 'Kontak' : 'Contact'} <Arrow angle={-45} size={16} /></a>
        </div>
      </header>
      <main ref={hall} onScroll={onScroll}>
        <Entrance lang={lang} open={open} go={go} slides={highlightsReel} />
        <Works lang={lang} tab={tab} setTab={setTab} slides={slides[tab]} go={go} />
        <Biography id={id} />
      </main>
      <Visitor scene={room === 'works' ? tab : room} />
    </>
  )
}

createRoot(document.getElementById('root')).render(<Gallery />)
