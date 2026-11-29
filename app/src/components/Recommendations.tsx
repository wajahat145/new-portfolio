import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { linkedin } from '../data'
import { recommendations } from '../recommendations'

const SWIPE_DISTANCE = 50
// Matches the width where the CSS switches from three cards to one.
const WIDE_SCREEN = '(min-width: 961px)'
const total = recommendations.length

const photo = (id: string) => `/recommendations/${id}.png`

function useWideScreen() {
  const [wide, setWide] = useState(() => window.matchMedia(WIDE_SCREEN).matches)

  useEffect(() => {
    const query = window.matchMedia(WIDE_SCREEN)
    const update = () => setWide(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return wide
}

function Quote({ text, highlight }: { text: string; highlight: string }) {
  const start = text.indexOf(highlight)
  if (start === -1) return <p>{text}</p>

  return (
    <p className="has-highlight">
      {text.slice(0, start)}
      <mark>{highlight}</mark>
      {text.slice(start + highlight.length)}
    </p>
  )
}

export function Recommendations() {
  const perPage = useWideScreen() ? 3 : 1
  const [index, setIndex] = useState(0)
  const [backwards, setBackwards] = useState(false)
  const [openId, setOpenId] = useState('')
  const swipeStart = useRef<number | null>(null)

  const pages = Math.ceil(total / perPage)
  const page = Math.floor(index / perPage)
  const first = page * perPage
  const visible = recommendations.slice(first, first + perPage)
  const last = first + visible.length

  const show = (position: number, isBackwards: boolean) => {
    setIndex(position)
    setBackwards(isBackwards)
    setOpenId('')
  }

  // Moves a whole page at a time and wraps at both ends.
  const turn = (step: 1 | -1) => show(((page + step + pages) % pages) * perPage, step === -1)

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') turn(-1)
    if (event.key === 'ArrowRight') turn(1)
  }

  const onPointerDown = (event: PointerEvent) => {
    swipeStart.current = event.pointerType === 'touch' ? event.clientX : null
  }

  const onPointerUp = (event: PointerEvent) => {
    if (swipeStart.current === null) return
    const distance = event.clientX - swipeStart.current
    swipeStart.current = null
    if (Math.abs(distance) >= SWIPE_DISTANCE) turn(distance < 0 ? 1 : -1)
  }

  return (
    <div
      className="reviews"
      role="region"
      aria-roledescription="carousel"
      aria-label="Recommendations"
      onKeyDown={onKeyDown}
    >
      {/* Controls sit above the quotes so they stay put when the height changes. */}
      <div className="reviewer-bar">
        <button type="button" className="arrow arrow-prev" aria-label="Previous recommendations" onClick={() => turn(-1)}>
          ←
        </button>
        <ul className="reviewers" style={{ '--count': total } as CSSProperties}>
          {recommendations.map((item, position) => (
            <li key={item.id}>
              <button
                type="button"
                className={`reviewer ${visible.includes(item) ? 'is-shown' : ''}`}
                aria-label={`Recommendation from ${item.name}`}
                aria-pressed={visible.includes(item)}
                title={item.name}
                onClick={() => show(position, position < index)}
              >
                <img src={photo(item.id)} alt="" width="100" height="100" />
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="arrow arrow-next" aria-label="Next recommendations" onClick={() => turn(1)}>
          →
        </button>
      </div>

      <div aria-live="polite">
        {/* A new key per page replays the slide animation. */}
        <div
          key={page}
          className={`review-grid ${backwards ? 'from-left' : 'from-right'}`}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          {visible.map((item) => {
            const isOpen = openId === item.id
            const canExpand = item.paragraphs.length > 1

            return (
              <figure key={item.id} className={`card review ${canExpand && !isOpen ? 'is-collapsed' : ''}`}>
                <figcaption>
                  <img src={photo(item.id)} alt={item.name} width="100" height="100" />
                  <div className="review-author">
                    <strong>{item.name}</strong>
                    <span>{item.headline}</span>
                  </div>
                </figcaption>
                <div className="review-tags">
                  <span className={`tag ${item.relation === 'Direct manager' ? 'tag-solid' : ''}`}>{item.relation}</span>
                  <span>{item.date}</span>
                </div>
                <blockquote>
                  {item.paragraphs.map((paragraph) => (
                    <Quote key={paragraph} text={paragraph} highlight={item.highlight} />
                  ))}
                </blockquote>
                {canExpand && (
                  <button
                    type="button"
                    className="review-more"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                  >
                    {isOpen ? 'Show less' : 'Read full recommendation'}
                  </button>
                )}
              </figure>
            )
          })}
        </div>
      </div>

      <p className="review-foot">
        <span>
          {visible.length > 1 ? `${first + 1}–${last}` : last} of {total}
        </span>
        <a href={`${linkedin}details/recommendations/`} target="_blank" rel="noreferrer">
          Read all {total} on LinkedIn →
        </a>
      </p>
    </div>
  )
}
