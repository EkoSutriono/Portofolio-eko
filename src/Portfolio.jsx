import { useEffect, useRef, useState } from 'react'
import { Arrow, Star } from './Icons'
import Sketchbook from './Sketchbook'
import { Computer, Sketchpad } from './Studio'
import { behance, campaigns, drawings, github, instagram, komerceProjects, otherProjects, skills } from './content'

export function Disciplines({ id }) {
  return (
    <div className="disciplines">
      <a className="discipline" href="#engineering">
        <Computer />
        <span className="role">{id ? 'Proyek web' : 'Web projects'} <Arrow angle={90} size={17} /></span>
      </a>
      <a className="discipline" href="#design">
        <Sketchpad />
        <span className="role">
          {id ? 'Desain & ilustrasi' : 'Design & art'} <Arrow angle={90} size={17} />
        </span>
      </a>
    </div>
  )
}

const tabs = ['engineering', 'design']

function Skills({ discipline, id }) {
  return (
    <dl className="skills" aria-label={id ? 'Keahlian' : 'Skills'}>
      {skills[discipline].map(({ label, tools }) =>
        <div className="skill-row" key={label[0]}>
          <dt><Star className="skill-star" />{label[Number(id)]}</dt>
          <dd>
            <ul>{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
          </dd>
        </div>
      )}
    </dl>
  )
}

export function Portfolio({ id }) {
  const [active, setActive] = useState(() => location.hash === '#design' ? 'design' : 'engineering')
  const section = useRef(null)
  const labels = { engineering: id ? 'Proyek web' : 'Web Project', design: id ? 'Desain' : 'Design' }

  useEffect(() => {
    // The browser may look for the fragment before React mounts the two anchors.
    if (tabs.includes(location.hash.slice(1)) && window.scrollY === 0) {
      section.current.scrollIntoView({ behavior: 'instant' })
    }
    function followLink() {
      const tab = location.hash.slice(1)
      if (tabs.includes(tab)) setActive(tab)
    }
    window.addEventListener('hashchange', followLink)
    return () => window.removeEventListener('hashchange', followLink)
  }, [])

  function selectTab(tab) {
    setActive(tab)
    window.history.replaceState(window.history.state, '', '#' + tab)
    // A pinned tab can be selected from far down the project grid.
    if (section.current.getBoundingClientRect().top < 0) {
      section.current.scrollIntoView({ behavior: 'instant' })
    }
  }

  function navigateTabs(event) {
    const index = tabs.indexOf(active)
    const next = {
      ArrowRight: tabs[(index + 1) % tabs.length],
      ArrowLeft: tabs.at(index - 1),
      Home: tabs[0],
      End: tabs.at(-1),
    }[event.key]
    if (!next) return
    event.preventDefault()
    document.getElementById('tab-' + next).focus({ preventScroll: true })
    selectTab(next)
  }

  return (
    <section ref={section} className="portfolio wrap" aria-label={id ? 'Portofolio' : 'Portfolio'}>
      {/* Both links land at the same point, even when the tab bar is pinned. */}
      {tabs.map(tab => <span key={tab} id={tab} className="tab-anchor" />)}
      <div className="portfolio-tabs" role="tablist" aria-label={id ? 'Bidang' : 'Discipline'}
        onKeyDown={navigateTabs}>
        {tabs.map((tab, index) =>
          <button key={tab} role="tab" id={'tab-' + tab} aria-controls={'panel-' + tab}
            aria-selected={active === tab} tabIndex={active === tab ? 0 : -1}
            onClick={() => selectTab(tab)}>
            {labels[tab]}<sup aria-hidden="true">0{index + 1}</sup>
          </button>
        )}
      </div>
      {tabs.map(tab =>
        <div key={tab} role="tabpanel" id={'panel-' + tab} aria-labelledby={'tab-' + tab}
          hidden={active !== tab} tabIndex={0}>
          <Skills discipline={tab} id={id} />
          {tab === 'engineering' ? <Engineering id={id} /> : <Design id={id} />}
        </div>
      )}
    </section>
  )
}

function Projects({ title, projects, id }) {
  return (
    <div className="collection">
      <h3>{title}</h3>
      <div className="project-grid">
        {projects.map(project =>
          <article key={project.cover}>
            <a className="project-link" href={project.site} target="_blank" rel="noreferrer">
              <div className="cover" style={{ background: project.background }}>
                <img src={'/web/' + project.cover + '.webp'} alt="" loading="lazy" />
              </div>
              <h4>{project.name} <Arrow size="1em" /></h4>
            </a>
            <p>{project.description[Number(id)]}</p>
            {project.repo && <a className="source" href={github + '/' + project.repo}
              target="_blank" rel="noreferrer">
              {id ? 'Kode sumber' : 'Source code'} <Arrow size={16} />
            </a>}
          </article>
        )}
      </div>
    </div>
  )
}

function Engineering({ id }) {
  return (
    <>
      <Projects id={id} title="Komerce" projects={komerceProjects} />
      <Projects id={id} title={id ? 'Proyek lainnya' : 'Other projects'} projects={otherProjects} />
    </>
  )
}

function Design({ id }) {
  const [start, setStart] = useState(null)
  const [expanded, setExpanded] = useState(false)
  const visible = expanded ? drawings : drawings.slice(0, 8)
  return (
    <>
      <div className="collection">
        <div className="collection-head">
          <h3>{id ? 'Kampanye media sosial' : 'Social campaigns'}</h3>
          <a className="source" href={behance} target="_blank" rel="noreferrer">
            Behance <Arrow size="1em" />
          </a>
        </div>
        <div className="project-grid campaigns">
          {campaigns.map(campaign =>
            <a key={campaign.image} className="project-link" href={'https://www.behance.net/gallery/' + campaign.page}
              target="_blank" rel="noreferrer">
              <div className="poster"><img src={'/art/' + campaign.image + '.webp'} alt="" loading="lazy" /></div>
              <h4>{campaign.name} <Arrow size="1em" /></h4>
            </a>
          )}
        </div>
      </div>

      <div className="collection">
        <div className="collection-head">
          <h3>{id ? 'Buku sketsa' : 'Sketchbook'}</h3>
          <a className="source" href={instagram} target="_blank" rel="noreferrer">
            @ekosoetriono_ <Arrow size="1em" />
          </a>
        </div>
        <div className="gallery" id="drawings">
          {visible.map(([number, enTitle, idTitle], index) =>
            <button key={number} onClick={() => setStart(index)} aria-haspopup="dialog"
              aria-label={id ? idTitle : enTitle}>
              <img src={'/art/art' + number + '.jpg'} alt="" loading="lazy" />
            </button>
          )}
        </div>
        <button className="expand" aria-expanded={expanded} aria-controls="drawings" onClick={() => {
          if (expanded) document.querySelector('#drawings').scrollIntoView({ block: 'start' })
          setExpanded(!expanded)
        }}>
          {expanded ? (id ? 'Tampilkan lebih sedikit' : 'Show fewer') :
            (id ? 'Lihat semua ' + drawings.length + ' ilustrasi' : 'See all ' + drawings.length + ' drawings')}
          <Arrow angle={expanded ? -90 : 90} size={18} />
        </button>
      </div>
      {start !== null && <Sketchbook id={id} start={start} close={() => setStart(null)} />}
    </>
  )
}
