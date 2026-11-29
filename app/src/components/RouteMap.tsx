import { useRef, useState } from 'react'
import { experience, projects } from '../data'

type Stop = (typeof experience)[number]

const currentStop = experience.length - 1
// Open on the newest role that has details to read.
const firstSelected = experience.reduce((found, stop, index) => (stop.bullets.length > 0 ? index : found), currentStop)

function StopDetails({ stop }: { stop: Stop }) {
  const product = projects.find((item) => item.name === stop.project)

  return (
    <article className="card stop-card">
      <div className="stop-head">
        <div>
          <p className="kicker">{stop.company}</p>
          <h4>{stop.role}</h4>
          <p className="stop-type">{stop.type}</p>
        </div>
        <div className="stop-meta">
          <span>{stop.period}</span>
          {stop.domain && <span className="tag">{stop.domain}</span>}        </div>
      </div>
      {stop.earlierRole && <p className="stop-progression">{stop.earlierRole}</p>}
      {stop.summary && <p className="stop-summary">{stop.summary}</p>}
      {stop.highlights && (
        <ul className="stop-highlights">
          {stop.highlights.map((item) => (
            <li key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      )}
      {stop.bullets.length > 0 && (
        <ul className="stop-bullets">
          {stop.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
      {stop.technologies && (
        <ul className="tech-list" aria-label="Technologies">
          {stop.technologies.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {product && (
        <p className="stop-product">
          <span>
            Product I contributed to: <strong>{product.name}</strong>
          </span>
          <a href={product.link} target="_blank" rel="noreferrer" aria-label={`Explore ${product.name}`}>
            Explore product ↗
          </a>
        </p>
      )}
    </article>
  )
}

export function RouteMap() {
  const [selected, setSelected] = useState(firstSelected)
  const [showAll, setShowAll] = useState(false)
  const details = useRef<HTMLDivElement>(null)

  const select = (index: number) => {
    setSelected(index)
    setShowAll(false)

    // With a vertical route the role card can be off screen, so bring it into view.
    if (window.matchMedia('(max-width: 820px)').matches) {
      requestAnimationFrame(() => details.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }))
    }
  }

  return (
    <>
      <ol className="route">
        {experience.map((stop, index) => {
          const isActive = !showAll && selected === index

          return (
            <li key={stop.company}>
              <button
                type="button"
                className={`station ${index === currentStop ? 'is-current' : ''}`}
                aria-pressed={isActive}
                onClick={() => select(index)}
              >
                <span className="station-dot" />
                <span className="station-text">
                  <span className="station-date">{stop.stop}</span>
                  <span className="station-name">{stop.company}</span>
                  {stop.domain && <span className="station-domain">{stop.domain}</span>}
                </span>
              </button>
            </li>
          )
        })}
      </ol>

      <div className="route-actions">
        <p>{showAll ? 'Showing the full route, newest first.' : 'Select a stop to see the role.'}</p>
        <button type="button" className="button ghost small" onClick={() => setShowAll((value) => !value)}>
          {showAll ? 'Show one stop' : 'Show all stops'}
        </button>
      </div>

      <div ref={details} className="stop-list" aria-live="polite">
        {showAll ? (
          [...experience].reverse().map((stop) => <StopDetails key={stop.company} stop={stop} />)
        ) : (
          <StopDetails key={experience[selected].company} stop={experience[selected]} />
        )}
      </div>
    </>
  )
}
