import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const projects = [
  { number: '01', title: 'Orbit Finance', type: 'Application SaaS', tags: ['React', 'Node.js', 'PostgreSQL'], accent: 'blue' },
  { number: '02', title: 'Noma Market', type: 'Commerce connecté', tags: ['Next.js', 'Stripe', 'Prisma'], accent: 'cyan' },
  { number: '03', title: 'Pulse Analytics', type: 'Data dashboard', tags: ['TypeScript', 'Python', 'Docker'], accent: 'indigo' },
]

const skills = [
  ['FRONTEND', 'React · Next.js · TypeScript'],
  ['BACKEND', 'Node.js · Python · REST API'],
  ['DATA', 'PostgreSQL · Redis · Prisma'],
  ['DEVOPS', 'Docker · CI/CD · Cloud'],
]

function Arrow() { return <span className="arrow">↗</span> }

function App() {
  return <main>
    <nav className="nav wrapper">
      <a className="logo" href="#top">d<span>.</span></a>
      <div className="nav-links"><a href="#about">à propos</a><a href="#work">projets</a><a href="#contact">contact</a></div>
      <a className="status" href="#contact"><i />DISPONIBLE</a>
    </nav>

    <section className="hero wrapper" id="top">
      <p className="eyebrow">[ 01 — FULLSTACK DEVELOPER ]</p>
      <h1>Je crée des<br /><em>expériences</em><br />qui comptent.</h1>
      <div className="hero-bottom">
        <p className="intro">Développeur full-stack basé à Madagascar. Je transforme les idées ambitieuses en produits web utiles, élégants et rapides.</p>
        <a className="round-link" href="#work">VOIR MES PROJETS <Arrow /></a>
      </div>
      <div className="hero-grid" aria-hidden="true"><span /><span /><span /><span /><span /></div>
      <div className="scroll">SCROLL TO EXPLORE <b>↓</b></div>
    </section>

    <section className="statement wrapper" id="about">
      <p className="eyebrow">[ 02 — À PROPOS ]</p>
      <div className="statement-copy"><p>Du premier <em>croquis</em> au dernier déploiement, je construis des interfaces claires et des systèmes robustes.</p><p className="muted">Mon approche réunit sens du détail, code maintenable et compréhension des besoins métiers.</p></div>
      <div className="skill-grid">{skills.map(([title, list]) => <div className="skill" key={title}><span>{title}</span><p>{list}</p></div>)}</div>
    </section>

    <section className="work" id="work">
      <div className="wrapper"><p className="eyebrow">[ 03 — SÉLECTION ]</p><div className="work-heading"><h2>Projets<br /><em>récents.</em></h2><a href="#contact" className="text-link">TOUS LES PROJETS <Arrow /></a></div></div>
      <div className="projects wrapper">{projects.map((project) => <article className={`project ${project.accent}`} key={project.number}><div className="project-visual"><span className="project-no">{project.number}</span><div className="shape" /><div className="window"><i /><i /><i /><b /></div></div><div className="project-info"><div><p>{project.type}</p><h3>{project.title}</h3></div><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href="#contact" aria-label={`Découvrir ${project.title}`}><Arrow /></a></div></article>)}</div>
    </section>

    <section className="contact wrapper" id="contact">
      <p className="eyebrow">[ 04 — CONTACT ]</p>
      <h2>Une idée en tête ?<br /><em>Parlons-en.</em></h2>
      <a className="email" href="mailto:hello@devportfolio.dev">hello@devportfolio.dev <Arrow /></a>
      <footer><span>© 2026 DENIS RAZAFINDRAZAKA</span><span>ANTANANARIVO, MG</span><div><a href="#top">GITHUB</a><a href="#top">LINKEDIN</a></div></footer>
    </section>
  </main>
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
