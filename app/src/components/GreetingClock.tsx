import { useEffect, useState } from 'react'
import { BerlinLogo } from './BerlinLogo'

// No time zone is set, so the clock and greeting follow the visitor's local time.
const timeFormat = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
})

const dateFormat = new Intl.DateTimeFormat('en-GB', {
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

// Sits in the top-left corner. The badge is a button; the text links home.
export function GreetingClock({ onBadgeClick }: { onBadgeClick: () => void }) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const time = timeFormat.format(now)
  const hour = Number(time.slice(0, 2))

  return (
    <div className="brand">
      <button type="button" className="clock-badge" aria-label="Berlin badge" onClick={onBadgeClick}>
        <BerlinLogo hour={hour} />
      </button>
      <a className="clock-text" href="#home" aria-label="Wajahat Haider, home">
        <span className="clock-day">
          <span className="clock-greeting">{greeting(hour)}</span>
          <span className="clock-date">{dateFormat.format(now)}</span>
        </span>
        <time className="clock-time">{time}</time>
      </a>
    </div>
  )
}
