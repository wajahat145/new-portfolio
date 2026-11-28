import { sections } from '../data'

// The line number follows the section order, so it matches the departure board.
export function SectionHeading({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  const number = sections.findIndex((section) => section.id === id) + 1

  return (
    <div className="section-heading">
      <p className="eyebrow">
        <span className="line-tag">W{number}</span> {eyebrow}
      </p>
      <h3>{title}</h3>
    </div>
  )
}
