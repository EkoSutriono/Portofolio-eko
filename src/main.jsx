import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Arrow, Globe, Star } from './Icons'
import ThemeToggle from './ThemeToggle'
import { Disciplines, Portfolio } from './Portfolio'
import { Foreground, Garden } from './Garden'
import { career, email, github, instagram, linkedin } from './content'
import './style.css'

function Socials() {
  return (
    <div className="socials">
      <a href={github} target="_blank" rel="noreferrer">GitHub <Arrow size={16} /></a>
      <a href={instagram} target="_blank" rel="noreferrer">Instagram <Arrow size={16} /></a>
      <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow size={16} /></a>
    </div>
  )
}

const localClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', second: '2-digit',
})

function LocalTime() {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])
  return (
    <div className="location">
      <Globe /> Purbalingga, ID
      <time dateTime={time.toISOString()}>{localClock.format(time)} WIB</time>
    </div>
  )
}

function Lettering({ text, bend }) {
  return (
    <span aria-hidden="true" className="word">
      {[...text].map((letter, i) => {
        const offset = (2 * i) / (text.length - 1) - 1
        return <span key={i} style={{
          transform: 'translateY(' + offset * offset * bend + 'em) rotate(' + offset * 10 + 'deg)',
        }}>{letter}</span>
      })}
    </span>
  )
}

function Hero({ id, toggleLanguage }) {
  return (
    <section className="hero" id="home">
      <Garden />
      <header className="wrap">
        <a href="#home" className="logo" aria-label="Eko Sutriono">Eko<span> Sutriono</span></a>
        <nav aria-label={id ? 'Navigasi' : 'Navigation'}>
          <a href="#engineering"><span className="wide">{id ? 'Proyek web' : 'Engineering'}</span><span className="narrow">Web</span></a>
          <a href="#design">{id ? 'Desain' : 'Design'}</a>
          <a href="#about">{id ? 'Tentang' : 'About'}</a>
        </nav>
        <div className="actions">
          <button className="language" onClick={toggleLanguage}
            aria-label={id ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}>
            <span className={!id ? 'active' : ''}>EN</span>
            <span aria-hidden="true">/</span>
            <span className={id ? 'active' : ''}>ID</span>
          </button>
          <ThemeToggle id={id} />
          <a className="pill" href="#contact">{id ? 'Kontak' : 'Let’s talk'} <Arrow size={17} /></a>
        </div>
      </header>

      <div className="stage">
        <h1 aria-label="Eko Sutriono">
          <Lettering text="EKO" bend={.09} />
          <Lettering text="SUTRIONO" bend={.23} />
        </h1>
        <p className="intro">
          {id ? 'Saya software engineer, desainer, dan ilustrator dari Purbalingga, Jawa Tengah.' :
            'I’m a software engineer, designer and illustrator based in Purbalingga, Indonesia.'}
        </p>
        <Disciplines id={id} />
      </div>
      <Foreground />
    </section>
  )
}

function Portrait({ id }) {
  const [showPhoto, setShowPhoto] = useState(false)

  return (
    <button type="button" className="portrait"
      aria-label={id ? 'Tampilkan foto Eko Sutriono' : 'Show Eko Sutriono’s photo'}
      aria-pressed={showPhoto}
      onPointerEnter={event => {
        if (event.pointerType === 'mouse') setShowPhoto(true)
      }}
      onPointerLeave={event => {
        if (event.pointerType === 'mouse') setShowPhoto(false)
      }}
      onClick={event => {
        if (event.nativeEvent.pointerType !== 'mouse') setShowPhoto(shown => !shown)
      }}
      onBlur={() => setShowPhoto(false)}>
      <img src="/astronaut.png" alt={id ? 'Ilustrasi astronaut' : 'Astronaut illustration'} loading="lazy" />
      <img className="portrait-photo" src="/portrait.jpg" alt="Eko Sutriono" loading="lazy" />
      <Star className="portrait-star" />
    </button>
  )
}

function About({ id }) {
  return (
    <section className="about" id="about">
      <div className="about-inner wrap">
        <Portrait id={id} />
        <div className="bio">
          <h2 className="display">{id ? 'Tentang saya' : 'About me'}</h2>
          <LocalTime />
          <p>{id ? 'Saya mulai di Komerce sebagai desainer grafis. Setelah merancang antarmuka dan mengerjakan kampanye visual, saya beralih ke pengembangan frontend pada 2023. Di luar pekerjaan, saya masih sering menggambar.' :
            'I joined Komerce as a graphic designer. After designing interfaces and working on campaigns, I moved into frontend development in 2023. I still keep a sketchbook close by.'}</p>
          <h3>Komerce</h3>
          <ol>
            {career.map(([year, role], i) =>
              <li key={year}><span>{role}</span><span>{year} — {i ? career[i - 1][0] : id ? 'Kini' : 'Now'}</span></li>
            )}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Contact({ id }) {
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>{id ? 'Mari ngobrol' : 'Let’s talk'}</h2>
        <a href={'mailto:' + email} className="mail">{email} <Arrow size="1em" /></a>
        <div className="tail">
          <span>© {new Date().getFullYear()} Eko Sutriono</span>
          <Socials />
          <a href="#home">{id ? 'Kembali ke atas' : 'Back to top'} <Arrow angle={-90} size={16} /></a>
        </div>
      </div>
    </footer>
  )
}

function App() {
  const [id, setId] = useState(() => {
    try { return localStorage.getItem('language') === 'id' }
    catch { return false }
  })

  useEffect(() => {
    document.documentElement.lang = id ? 'id' : 'en'
    try { localStorage.setItem('language', document.documentElement.lang) }
    catch { /* Language switching still works when browser storage is disabled. */ }
  }, [id])

  return (
    <>
      <main>
        <Hero id={id} toggleLanguage={() => setId(!id)} />
        <Portfolio id={id} />
        <About id={id} />
      </main>
      <Contact id={id} />
    </>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
