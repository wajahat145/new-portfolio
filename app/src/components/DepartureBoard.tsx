import { useEffect, useState } from 'react'
import { sections } from '../data'

const timeFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Berlin',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
})

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Berlin',
  weekday: 'short',
  day: 'numeric',
  month: 'short',
})

function greeting(hour: number) {
  if (hour >= 5 && hour < 12) return 'Good morning'
  if (hour >= 12 && hour < 18) return 'Good afternoon'
  if (hour >= 18 && hour < 23) return 'Good evening'
  return 'Working late'
}

export function DepartureBoard() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const time = timeFormat.format(now)

  return (
    <aside className="board" aria-label="Berlin time and quick navigation">
      <div className="board-head">
        <div>
          <p className="board-greeting">{greeting(Number(time.slice(0, 2)))} from Berlin</p>
          <p className="board-date">{dateFormat.format(now)}</p>
        </div>
        <time className="board-clock">{time}</time>
      </div>

      <div className="board-columns" aria-hidden="true">
        <span>Line</span>
        <span>Destination</span>
        <span>Status</span>
      </div>

      <ul className="board-rows">
        {sections.map((section, index) => (
          <li key={section.id}>
            <a href={`#${section.id}`}>
              <span className="line-tag">W{index + 1}</span>
              <span className="board-destination">{section.label}</span>
              <span className="board-status">{section.status}</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}
