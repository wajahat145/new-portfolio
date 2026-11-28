import { useEffect, useState } from 'react'

export const lineColors = [
  { id: 'green', label: 'Green line' },
  { id: 'blue', label: 'Blue line' },
  { id: 'amber', label: 'Amber line' },
]

export type Mode = 'light' | 'dark'

// The inline script in index.html applies the saved theme before first paint,
// so the initial state is read back from the <html> element.
const root = document.documentElement

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Storage can be blocked; the theme then lasts for this visit only.
  }
}

export function useTheme() {
  const [line, setLine] = useState(() => root.dataset.line ?? 'green')
  const [mode, setMode] = useState<Mode>(() => (root.dataset.mode === 'light' ? 'light' : 'dark'))

  useEffect(() => {
    root.dataset.line = line
    root.dataset.mode = mode
  }, [line, mode])

  return {
    line,
    mode,
    chooseLine: (next: string) => {
      setLine(next)
      save('line', next)
    },
    toggleMode: () => {
      const next: Mode = mode === 'dark' ? 'light' : 'dark'
      setMode(next)
      save('mode', next)
    },
  }
}
