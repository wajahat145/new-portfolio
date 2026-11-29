import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { linkedin } from '../data'
import { recommendations } from '../recommendations'

const SWIPE_DISTANCE = 50
// Phones shorten quotes longer than this to the paragraph with the highlight.
const LONG_QUOTE = 360
const total = recommendations.length

const photo = (id: string) => `/recommendations/${id}.png`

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
  const [index, setIndex] = useState(0)
  const swipeStart = useRef<number | null>(null)
  const current = recommendations[index]
  const [openId, setOpenId] = useState('')
  const isLong = current.paragraphs.length > 1 && current.paragraphs.join(' ').length > LONG_QUOTE
  const isOpen = openId === current.id

  const go = (next: number) => setIndex((next + total) % total)

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') go(index - 1)
    if (event.key === 'ArrowRight') go(index + 1)
  }

  const onPointerDown = (event: PointerEvent) => {
    swipeStart.current = event.pointerType === 'touch' ? event.clientX : null
  }

  const onPointerUp = (event: PointerEvent) => {
    if (swipeStart.current === null) return
    const distance = event.clientX - swipeStart.current
    swipeStart.current = null
    if (Math.abs(distance) >= SWIPE_DISTANCE) go(index + (distance < 0 ? 1 : -1))
  }

  return (
    <div
      className="reviews"
      role="region"
      aria-roledescription="carousel"
      aria-label="Recommendations"
      onKeyDown={onKeyDown}
    >
      {/* Controls sit above the quote so they stay put when its length changes. */}
      <div className="reviewer-bar">
        <button type="button" className="arrow arrow-prev" aria-label="Previous recommendation" onClick={() => go(index - 1)}>
          ←
        </button>
        <ul className="reviewers" style={{ '--count': total } as CSSProperties}>
          {recommendations.map((item, position) => (
            <li key={item.id}>
              <button
                type="button"
                className="reviewer"
                aria-label={`Recommendation from ${item.name}`}
                aria-pressed={position === index}
                title={item.name}
                onClick={() => setIndex(position)}
              >
                <img src={photo(item.id)} alt="" width="100" height="100" />
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="arrow arrow-next" aria-label="Next recommendation" onClick={() => go(index + 1)}>
          →
        </button>
      </div>

      <div aria-live="polite">
        <figure
          key={current.id}
          className={`card review ${isLong && !isOpen ? 'is-collapsed' : ''}`}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          <figcaption>
            <img src={photo(current.id)} alt={current.name} width="100" height="100" />
            <div className="review-author">
              <strong>{current.name}</strong>
              <span>{current.headline}</span>
              <div className="review-tags">
                <span className={`tag ${current.relation === 'Direct manager' ? 'tag-solid' : ''}`}>
                  {current.relation}
                </span>
                <span>{current.date}</span>
              </div>
            </div>
          </figcaption>
          <blockquote>
            {current.paragraphs.map((paragraph) => (
              <Quote key={paragraph} text={paragraph} highlight={current.highlight} />
            ))}
          </blockquote>
        </figure>
      </div>

      {isLong && (
        <button
          type="button"
          className="button ghost small review-more"
          aria-expanded={isOpen}
          onClick={() => setOpenId(isOpen ? '' : current.id)}
        >
          {isOpen ? 'Show less' : 'Read full recommendation'}
        </button>
      )}

      <p className="review-foot">
        <span>
          {index + 1} of {total}
        </span>
        <a href={`${linkedin}details/recommendations/`} target="_blank" rel="noreferrer">
          Read them on LinkedIn →
        </a>
      </p>
    </div>
  )
}
