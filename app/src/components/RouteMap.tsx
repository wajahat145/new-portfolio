import { useRef, useState } from 'react'
import { experience } from '../data'

type Stop = (typeof experience)[number]

const currentStop = experience.length - 1

function StopDetails({ stop }: { stop: Stop }) {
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
      {stop.bullets.length > 0 && (
        <ul className="stop-bullets">
          {stop.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
    </article>
  )
}

export function RouteMap() {
  const [selected, setSelected] = useState(currentStop)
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
