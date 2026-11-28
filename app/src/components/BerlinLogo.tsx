// The Berlin TV Tower (Fernsehturm) under a sky that follows Berlin time.
const periods = {
  earlyMorning: { label: 'early morning', sky: ['#5b4a8f', '#ff9e6d'], tower: '#1b1233' },
  day: { label: 'day', sky: ['#3b93e6', '#a9dcff'], tower: '#0b2545' },
  afternoon: { label: 'afternoon', sky: ['#4f86c6', '#ffc56b'], tower: '#1d2438' },
  night: { label: 'night', sky: ['#171c4d', '#4a357d'], tower: '#ffc933' },
  lateNight: { label: 'late night', sky: ['#03040c', '#121a3d'], tower: '#ffc933' },
}

type Period = keyof typeof periods

function periodFor(hour: number): Period {
  if (hour >= 5 && hour < 8) return 'earlyMorning'
  if (hour >= 8 && hour < 12) return 'day'
  if (hour >= 12 && hour < 18) return 'afternoon'
  if (hour >= 18 && hour < 23) return 'night'
  return 'lateNight'
}

const moon = <path d="M49 11a9 9 0 1 0 6 15.5A10.5 10.5 0 0 1 49 11Z" fill="#f4f1d6" />

const skies: Record<Period, JSX.Element> = {
  // Sun rising over the horizon.
  earlyMorning: (
    <>
      <path d="M36 52a11 11 0 0 1 22 0Z" fill="#ffe08a" />
      <path d="M47 36v-5M36 41l-3.5-3.5M58 41l3.5-3.5" stroke="#ffe08a" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  day: (
    <>
      <circle cx="45" cy="21" r="6.5" fill="#ffd93b" />
      <path
        d="M45 10.5v-3M45 31.5v3M34.5 21h-3M55.5 21h3M37.5 13.5l-1.8-1.8M52.5 28.5l1.8 1.8M52.5 13.5l1.8-1.8M37.5 28.5l-1.8 1.8"
        stroke="#ffd93b"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </>
  ),
  // Lower sun with a passing cloud.
  afternoon: (
    <>
      <circle cx="48" cy="28" r="8" fill="#ffb02e" />
      <path d="M38 40h17a5 5 0 0 0 0-10 7 7 0 0 0-12.6 2.2A4 4 0 0 0 38 40Z" fill="#fff" opacity="0.92" />
    </>
  ),
  night: moon,
  lateNight: (
    <>
      {moon}
      <g fill="#fff">
        <circle cx="38" cy="12" r="1.3" />
        <circle cx="55" cy="37" r="1.5" />
        <circle cx="40" cy="30" r="1" />
        <circle cx="10" cy="22" r="1.2" />
        <circle cx="13" cy="39" r="0.9" />
      </g>
    </>
  ),
}

export function BerlinLogo({ hour }: { hour: number }) {
  const period = periodFor(hour)
  const { label, sky, tower } = periods[period]
  const description = `Berlin TV Tower, ${label} in Berlin`

  return (
    <svg className="board-logo" viewBox="0 0 64 64" role="img" aria-label={description}>
      <title>{description}</title>
      <defs>
        <linearGradient id="berlin-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky[0]} />
          <stop offset="1" stopColor={sky[1]} />
        </linearGradient>
        <clipPath id="berlin-badge">
          <circle cx="32" cy="32" r="32" />
        </clipPath>
      </defs>
      <g clipPath="url(#berlin-badge)">
        <rect width="64" height="64" fill="url(#berlin-sky)" />
        {skies[period]}
        <rect y="52" width="64" height="12" fill="#07090d" opacity="0.55" />
        <g fill={tower} stroke={tower} strokeLinecap="round">
          <path d="M24 7v14M21.5 12h5M20.5 16h7" strokeWidth="1.6" fill="none" />
          <circle cx="24" cy="26" r="7" stroke="none" />
          <path d="M22.6 32h2.8L27.5 53h-7Z" stroke="none" />
          <path d="M15 53h18" strokeWidth="2.2" />
        </g>
        <path d="M17.5 27h13" stroke={sky[1]} strokeWidth="1.4" />
      </g>
    </svg>
  )
}
