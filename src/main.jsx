import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import portrait from './portrait.jpg'

const profile = {
  name: 'HERILANTO LOUIS DENIS',
  surname: 'ANDRIANASOLO',
  role: '[ 01 — DÉVELOPPEUR FULL-STACK & CONSULTANT TECHNIQUE ]',
  email: 'herilantodenis@gmail.com',
  phone: '+261 34 37 007 69',
  location: 'Antananarivo, Madagascar',
  availability: 'Télétravail ou présentiel',
  summary: 'Développeur full-stack basé à Antananarivo. J\u2019interviens sur l\u2019ensemble du cycle de vie d\u2019un projet, de l\u2019analyse des besoins jusqu\u2019à la mise en production. Curieux et rigoureux, je construis des applications web utiles, robustes et rapides.',
  traits: ['Curieux', 'Rigoureux', 'Dynamique'],
  languages: ['Malgache', 'Français'],
}

const skills = [
  ['LANGAGES', 'Python · JavaScript · TypeScript · PHP · ABAP · Bash'],
  ['FRAMEWORKS', 'ReactJS · NextJS · ExpressJS · FastAPI · Symfony'],
  ['BASES DE DONNÉES', 'PostgreSQL · MySQL · MongoDB'],
  ['DEVOPS', 'Docker · Kubernetes · Jenkins · Prometheus · Grafana'],
  ['OUTILS', 'VsCode · Git · GitHub · GitLab · Postman · Swagger · SAP GUI · Eclipse'],
  ['ARCHITECTURE & APIs', 'MVC · RESTful · Client-Serveur · Microservices'],
]

const experience = [
  { period: 'Depuis août 2025', role: 'Consultant Technique SAP', company: 'Augusta Reeves — Antananarivo', details: 'Support technique et maintenance des systèmes SAP, analyse et résolution des incidents, développement et optimisation de solutions ABAP, accompagnement des utilisateurs.' },
  { period: 'Juin → nov. 2025', role: 'Stagiaire', company: 'Spray_info — Fianarantsoa', details: 'Mise en place d\u2019un pipeline CI/CD : Docker, Kubernetes, Jenkins, Trivy, Grafana, Prometheus.' },
  { period: 'Oct. → nov. 2024', role: 'Étudiant', company: 'ENI — Toliara', details: 'Développement d\u2019une application pour la gestion de soutenance (ExpressJS, ReactJS, TypeScript).' },
  { period: 'Août → nov. 2023', role: 'Stagiaire', company: 'APMF — Antananarivo', details: 'Stage d\u2019étude de licence : application web de gestion des statistiques portuaires (FastAPI, ReactJS).' },
  { period: 'Avr. → mai 2023', role: 'Étudiant', company: 'ENI — Toliara', details: 'Application web de gestion des rendez-vous médicaux (Symfony 5).' },
]

const education = [
  { period: 'Fév. → nov. 2025', title: 'Master II en informatique générale', school: 'ENI — Fianarantsoa' },
  { period: '2020 → 2023', title: 'Licence en Informatique générale', school: 'ENI — Toliara' },
  { period: 'Jan. → mars 2020', title: 'Certificat d\u2019études en Informatique bureautique', school: 'ASSIMILE — Toliara' },
  { period: '2018 → 2019', title: 'Baccalauréat Série D', school: 'Nicolas Barré — Bezaha' },
]

function Arrow() { return <span className="arrow">↗</span> }

function App() {
  return <main>
    <header className="header">
      <nav className="nav wrapper">
        <a className="logo" href="#top">d<span>.</span></a>
        <div className="nav-links"><a href="#about">à propos</a><a href="#experience">parcours</a><a href="#contact">contact</a></div>
        <a className="status" href="#contact"><i />DISPONIBLE</a>
      </nav>
    </header>

    <section className="hero wrapper" id="top">
      <p className="eyebrow">{profile.role}</p>
      <div className="hero-inner">
        <div className="hero-copy">
          <h1>{profile.name}<br /><em>{profile.surname}</em></h1>
          <p className="intro">{profile.summary}</p>
          <div className="hero-meta">
            <span><b>EMAIL</b>{profile.email}</span>
            <span><b>TÉLÉPHONE</b>{profile.phone}</span>
            <span><b>LOCALISATION</b>{profile.location}</span>
          </div>
          <div className="hero-cta"><a className="round-link" href="#experience">VOIR MON PARCOURS <Arrow /></a><a className="round-link ghost" href="#contact">ME CONTACTER</a></div>
        </div>
        <figure className="hero-photo"><img src={portrait} alt={profile.name + ' ' + profile.surname} /></figure>
      </div>
      <div className="hero-grid" aria-hidden="true"><span /><span /><span /><span /><span /></div>
      <div className="scroll">SCROLL TO EXPLORE <b>↓</b></div>
    </section>

    <section className="statement wrapper" id="about">
      <p className="eyebrow">[ 02 — À PROPOS ]</p>
      <div className="statement-copy"><p>Du premier <em>croquis</em> au dernier déploiement, j{'\u2019'}interviens à chaque étape.</p><p className="muted">Je conçois des interfaces claires et des systèmes robustes. Mon approche réunit sens du détail, code maintenable, automatisation des déploiements et compréhension des besoins métiers.</p></div>
      <div className="skill-grid">{skills.map(([title, list]) => <div className="skill" key={title}><span>{title}</span><p>{list}</p></div>)}</div>
      <div className="about-extra">
        <div><span>LANGUES</span><p>{profile.languages.join(' · ')}</p></div>
        <div><span>ATOUTS</span><p>{profile.traits.join(' · ')}</p></div>
        <div><span>DISPOSITION</span><p>{profile.availability}</p></div>
      </div>
    </section>

    <section className="work" id="experience">
      <div className="wrapper">
        <p className="eyebrow">[ 03 — EXPÉRIENCE ]</p>
        <div className="work-heading"><h2>Parcours<br /><em>professionnel.</em></h2></div>
        <div className="timeline">{experience.map((x, i) => <article className="timeline-item" key={x.role + x.period}>
          <span className="timeline-index">0{i + 1}</span>
          <span className="timeline-period">{x.period}</span>
          <div className="timeline-body"><h3>{x.role}</h3><p className="timeline-company">{x.company}</p><p>{x.details}</p></div>
        </article>)}</div>
      </div>
    </section>

    <section className="education wrapper" id="education">
      <p className="eyebrow">[ 04 — FORMATION ]</p>
      <div className="work-heading"><h2>Diplômes <em>& formations.</em></h2></div>
      <div className="edu-grid">{education.map((e) => <article className="edu-item" key={e.title}><span>{e.period}</span><h3>{e.title}</h3><p>{e.school}</p></article>)}</div>
    </section>

    <section className="contact wrapper" id="contact">
      <p className="eyebrow">[ 05 — CONTACT ]</p>
      <h2>Une idée en tête ?<br /><em>Parlons-en.</em></h2>
      <a className="email" href={`mailto:${profile.email}`}>{profile.email} <Arrow /></a>
      <p className="phone">{profile.phone} — {profile.location} · {profile.availability}</p>
      <footer><span>© 2026 {profile.name} {profile.surname}</span><span>ANTANANARIVO, MG</span><div><a href="#">GITHUB</a><a href="#">LINKEDIN</a></div></footer>
    </section>
  </main>
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)