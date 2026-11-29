import { useEffect, useState } from 'react'

export type Page = 'home' | 'experience' | 'recommendations'

// The contact details are the footer of every page, so that link only scrolls.
// These sections sit below the top of their page, so links scroll down to them.
const scrollTargets = ['contact', 'about', 'projects', 'skills', 'credentials']

function pageFor(hash: string): Page | null {
  if (hash === '#contact') return null
  if (hash === '#experience' || hash === '#credentials') return 'experience'
  // #reviews is the earlier address of the recommendations.
  if (hash === '#recommendations' || hash === '#reviews') return 'recommendations'
  return 'home'
}

const readLocation = (previous: Page) => {
  const hash = window.location.hash
  return { hash, page: pageFor(hash) ?? previous }
}

// Pages are chosen by the address hash, so links and the back button work
// without a router or server settings.
export function usePage() {
  const [location, setLocation] = useState(() => readLocation('home'))
  const [openedAt] = useState(location)

  useEffect(() => {
    const onChange = () => setLocation((previous) => readLocation(previous.page))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  useEffect(() => {
    const target = location.hash.slice(1)
    if (scrollTargets.includes(target)) {
      // A link opened directly jumps there; a click keeps the smooth scroll.
      const behavior = location === openedAt ? 'instant' : 'auto'
      const frame = requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({ behavior }))
      return () => cancelAnimationFrame(frame)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location, openedAt])

  return location.page
}
