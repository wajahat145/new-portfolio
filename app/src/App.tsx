import { useEffect, useState } from 'react'
import './App.css'
import { Credentials } from './components/Credentials'
import { GreetingClock } from './components/GreetingClock'
import { Recommendations } from './components/Recommendations'
import { RouteMap } from './components/RouteMap'
import { SectionHeading } from './components/SectionHeading'
import { SiteFooter } from './components/SiteFooter'
import { SkillLines } from './components/SkillLines'
import { focusAreas, heroTags, isShown, profilePhoto, projects, sections, stats } from './data'
import { recommendations } from './recommendations'
import { usePage } from './usePage'
import { lineColors, useTheme } from './useTheme'

const NIGHT_LINE_TAPS = 5
const countRelation = (relation: string) => recommendations.filter((item) => item.relation === relation).length

function App() {
  const page = usePage()
  const { line, mode, chooseLine, toggleMode } = useTheme()
  const [taps, setTaps] = useState(0)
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

  return (
    <div className="page-shell">
      <header className="topbar">
        <GreetingClock onBadgeClick={() => setTaps((count) => (count >= NIGHT_LINE_TAPS ? 0 : count + 1))} />

        <nav id="site-nav" className={`nav ${menuOpen ? 'is-open' : ''}`} aria-label="Pages">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={page === section.id ? 'page' : undefined}
              onClick={() => {
                setMenuOpen(false)
                // Choosing the page you are already on takes you back to its top.
                if (window.location.hash === `#${section.id}`) window.scrollTo(0, 0)
              }}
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
        {nightLine && (
          <p className="night-notice" role="status">
            Night line unlocked. Tap the Berlin badge once more to return to regular service.
          </p>
        )}

        {page === 'home' && (
          <>
            <section className="hero">
              <div className="hero-copy">
                <p className="availability-pill">Berlin, Germany · Open to opportunities</p>
                <h1>
                  Wajahat <span>Haider</span>
                </h1>
                <p className="hero-role">Software Engineer</p>
                <h2 className="hero-tagline">Building reliable backend systems for complex business domains.</h2>
                <p className="hero-text">
                  6+ years across fintech, insurance, healthcare, PropTech, and industrial software. Focused on C#, .NET,
                  distributed systems, cloud engineering, and full-stack development.
                </p>

                <ul className="tech-list hero-tags" aria-label="Focus">
                  {heroTags.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <a className="social-proof" href="#recommendations">
                  <span className="avatar-stack" aria-hidden="true">
                    {recommendations.map((item) => (
                      <img key={item.id} src={`/recommendations/${item.id}.png`} alt="" width="100" height="100" />
                    ))}
                  </span>
                  <span>
                    <strong>{recommendations.length} LinkedIn recommendations</strong>
                    {countRelation('Direct manager')} managers · {countRelation('Same team')} teammates ·{' '}
                    {countRelation('Studied together')} peer
                  </span>
                </a>
              </div>

              {profilePhoto && <img className="profile-photo" src={profilePhoto} alt="Wajahat Haider" width="400" height="400" />}
            </section>

            <section className="stats" aria-label="At a glance">
              {stats.map((stat) => (
                <article key={stat.label} className="card stat-card">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </article>
              ))}
            </section>

            {isShown('about') && (
              <section id="about" className="content-section">
                <SectionHeading eyebrow="About" title="What I build." />

                <p className="section-lead">
                  I enjoy solving complex engineering problems, building reliable systems, and continuously learning the
                  technologies that best fit the problem.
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
            )}

            {isShown('projects') && (
              <section id="projects" className="content-section">
                <SectionHeading
                  eyebrow="Featured Work"
                  title="Projects across healthcare, mortgages, insurance, banking, and payroll."
                />

                <div className="projects-grid">
                  {projects.map((project) => (
                    <article key={project.name} className="ticket">
                      <div className="ticket-main">
                        <p className="kicker">{project.company}</p>
                        <h4>{project.name}</h4>
                        <p className="ticket-summary">{project.summary}</p>
                        <p className="ticket-description">
                          <strong>My contribution:</strong> {project.contribution}
                        </p>
                        {project.technologies.length > 0 && (
                          <ul className="tech-list" aria-label="Technologies">
                            {project.technologies.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        )}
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
            )}

            {isShown('skills') && (
              <section id="skills" className="content-section">
                <SectionHeading eyebrow="Skills" title="Technical expertise." />
                <p className="section-lead">
                  Technologies and engineering practices I use to design, build, and operate software systems.
                </p>
                <SkillLines />
              </section>
            )}
          </>
        )}

        {page === 'experience' && (
          <>
            <section id="experience" className="content-section page-start">
              <SectionHeading eyebrow="Experience" title="The route so far." />
              <RouteMap />
            </section>

            {isShown('credentials') && (
              <section id="credentials" className="content-section">
                <SectionHeading eyebrow="Credentials" title="Learning, contests, and languages." />
                <Credentials />
              </section>
            )}
          </>
        )}

        {page === 'recommendations' && (
          <section id="recommendations" className="content-section page-start">
            <SectionHeading eyebrow="Feedback" title="Recommendations" />
            <p className="section-lead">Feedback from managers, teammates, and people I’ve worked and studied with.</p>
            <Recommendations />
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  )
}

export default App
