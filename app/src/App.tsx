import { useEffect, useState } from 'react'
import './App.css'
import { ContactIcon } from './components/ContactIcon'
import { Credentials } from './components/Credentials'
import { DepartureBoard } from './components/DepartureBoard'
import { Recommendations } from './components/Recommendations'
import { RouteMap } from './components/RouteMap'
import { SectionHeading } from './components/SectionHeading'
import { SkillLines } from './components/SkillLines'
import { contactItems, focusAreas, profilePhoto, projects, sections, stats } from './data'
import { recommendations } from './recommendations'
import { lineColors, useTheme } from './useTheme'

const NIGHT_LINE_TAPS = 5
const email = contactItems.find((item) => item.icon === 'email')!.value
const countRelation = (relation: string) => recommendations.filter((item) => item.relation === relation).length

function useActiveSection() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const passed = sections.filter((section) => {
        const element = document.getElementById(section.id)
        return element !== null && element.getBoundingClientRect().top <= window.innerHeight * 0.35
      })
      const current = atBottom ? sections[sections.length - 1] : passed[passed.length - 1]
      setActive(current?.id ?? '')
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return active
}

function App() {
  const activeSection = useActiveSection()
  const { line, mode, chooseLine, toggleMode } = useTheme()
  const [taps, setTaps] = useState(0)
  const [copied, setCopied] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const nightLine = taps >= NIGHT_LINE_TAPS

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  useEffect(() => {
    document.documentElement.toggleAttribute('data-night', nightLine)
  }, [nightLine])

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="brand">
          <button
            type="button"
            className="badge"
            aria-label="Wajahat Haider line badge"
            onClick={() => setTaps((count) => (count >= NIGHT_LINE_TAPS ? 0 : count + 1))}
          >
            WH
          </button>
          <a className="brand-name" href="#top">
            Wajahat Haider
          </a>
        </div>

        <nav id="site-nav" className={`nav ${menuOpen ? 'is-open' : ''}`} aria-label="Sections">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={activeSection === section.id ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {section.label}
            </a>
          ))}
        </nav>

        <div className="theme-controls">
          <div className="swatches" role="group" aria-label="Line colour">
            {lineColors.map((color) => (
              <button
                key={color.id}
                type="button"
                className={`swatch swatch-${color.id}`}
                aria-label={color.label}
                aria-pressed={line === color.id}
                title={color.label}
                onClick={() => chooseLine(color.id)}
              />
            ))}
          </div>
          <button
            type="button"
            className="mode-toggle"
            onClick={toggleMode}
            aria-label={mode === 'dark' ? 'Switch to day mode' : 'Switch to night mode'}
          >
            {mode === 'dark' ? '☀' : '☾'}
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={menuOpen ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="hero-intro">
              {profilePhoto && <img className="profile-photo" src={profilePhoto} alt="Wajahat Haider" width="400" height="400" />}
              <p className="availability-pill">Available for opportunities in Germany</p>
            </div>
            <h1>
              Wajahat <span>Haider</span>
            </h1>
            <p className="hero-role">Software Engineer</p>
            <p className="hero-text">
              I’ve spent 5+ years building production systems across fintech, insurance, and healthcare: C# and Node
              backends, microservices on Azure, and full-stack interfaces in React and Angular.
            </p>

            <a className="social-proof" href="#reviews">
              <span className="avatar-stack" aria-hidden="true">
                {recommendations.map((item) => (
                  <img key={item.id} src={`/recommendations/${item.id}.png`} alt="" width="100" height="100" />
                ))}
              </span>
              <span>
                <strong>{recommendations.length} LinkedIn recommendations</strong>
                from {countRelation('Direct manager')} direct managers, {countRelation('Same team')} teammates, and{' '}
                {countRelation('Studied together')} classmate
              </span>
            </a>

            <div className="hero-actions">
              <a className="button primary" href="#contact">
                Contact Me
              </a>
              <a className="button ghost" href="#projects">
                View projects
              </a>
            </div>
          </div>

          <DepartureBoard />
        </section>

        {nightLine && (
          <p className="night-notice" role="status">
            Night line unlocked. Tap the WH badge once more to return to regular service.
          </p>
        )}

        <section className="stats" aria-label="At a glance">
          {stats.map((stat) => (
            <article key={stat.label} className="card stat-card">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </section>

        <section id="reviews" className="content-section">
          <SectionHeading id="reviews" eyebrow="Recommendations" title="From people I’ve worked and studied with." />
          <Recommendations />
        </section>

        <section id="about" className="content-section">
          <SectionHeading id="about" eyebrow="About" title="What I build." />

          <p className="section-lead">
            I care about continuous learning and adapting to what the problem actually needs.
          </p>

          <div className="focus-grid">
            {focusAreas.map((item) => (
              <article key={item.title} className="card info-card">
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="content-section">
          <SectionHeading id="experience" eyebrow="Experience" title="The route so far." />
          <RouteMap />
        </section>

        <section id="projects" className="content-section">
          <SectionHeading
            id="projects"
            eyebrow="Featured Work"
            title="Projects across healthcare, mortgages, insurance, banking, and payroll."
          />

          <div className="projects-grid">
            {projects.map((project) => (
              <article key={project.name} className="ticket">
                <div className="ticket-main">
                  <p className="kicker">{project.company}</p>
                  <h4>{project.name}</h4>
                  <p className="ticket-impact">{project.impact}</p>
                  <p className="ticket-description">{project.description}</p>
                </div>
                <div className="ticket-stub">
                  <span className="tag">{project.domain}</span>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}>
                      Visit →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="content-section">
          <SectionHeading id="skills" eyebrow="Skills" title="Tools I use to build and ship." />
          <SkillLines />
        </section>

        <section id="credentials" className="content-section">
          <SectionHeading id="credentials" eyebrow="Credentials" title="Certificates, contests, and languages." />
          <Credentials />
        </section>

        <section id="contact" className="content-section contact-section">
          <SectionHeading id="contact" eyebrow="Contact" title="Next stop: your team." />

          <div className="contact-actions">
            <p className="availability-pill">Available for opportunities in Germany</p>
            <button type="button" className="button ghost small" onClick={copyEmail}>
              <span aria-live="polite">{copied ? 'Email copied ✓' : 'Copy email'}</span>
            </button>
          </div>

          <div className="contact-grid">
            {contactItems.map((item) => (
              <a
                key={item.label}
                className="card contact-card"
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
              >
                <span className="contact-icon">
                  <ContactIcon type={item.icon} />
                </span>
                <span className="contact-label">{item.label}</span>
                <strong className="contact-value">{item.value}</strong>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; 2026 Wajahat Haider. All rights reserved.</p>
        <p>Built with React · Vite · Custom CSS</p>
      </footer>
    </div>
  )
}

export default App
