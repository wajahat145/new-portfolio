const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

export function ContactIcon({ type }: { type: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {type === 'email' && (
        <>
          <path
            d="M4 6.75h16a1.25 1.25 0 0 1 1.25 1.25v8A2.75 2.75 0 0 1 18.5 18.75h-13A2.75 2.75 0 0 1 2.75 16V8A1.25 1.25 0 0 1 4 6.75Z"
            {...stroke}
          />
          <path d="m4 8 8 6 8-6" {...stroke} />
        </>
      )}
      {type === 'phone' && (
        <path
          d="M7.5 4.75h2.1c.5 0 .95.3 1.14.77l1.03 2.58c.16.4.08.85-.22 1.16l-1.1 1.13a13.3 13.3 0 0 0 5.16 5.16l1.13-1.1c.31-.3.76-.38 1.16-.22l2.58 1.03c.47.19.77.64.77 1.14v2.1A1.5 1.5 0 0 1 19.75 20C11.88 20 5 13.12 5 5.25a1.5 1.5 0 0 1 1.5-1.5Z"
          {...stroke}
        />
      )}
      {type === 'linkedin' && (
        <>
          <path d="M6.9 8.5a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Z" fill="currentColor" />
          <path
            d="M5.8 10.2h2.2v7.9H5.8zM10.2 10.2h2.1v1.08h.03c.3-.56 1.03-1.25 2.12-1.25 2.26 0 2.68 1.49 2.68 3.42v4.63h-2.2V14c0-.99-.02-2.27-1.39-2.27s-1.6 1.08-1.6 2.2v4.17h-2.2z"
            fill="currentColor"
          />
          <rect x="3.75" y="3.75" width="16.5" height="16.5" rx="3" {...stroke} strokeWidth={1.5} />
        </>
      )}
      {type === 'location' && (
        <>
          <path d="M12 20s6-4.9 6-10a6 6 0 1 0-12 0c0 5.1 6 10 6 10Z" {...stroke} />
          <circle cx="12" cy="10" r="2.3" {...stroke} />
        </>
      )}
    </svg>
  )
}
