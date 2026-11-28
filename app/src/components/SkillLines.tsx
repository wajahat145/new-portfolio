import { useState, type CSSProperties } from 'react'
import { skillLines } from '../data'

const swatch = (color: string) => ({ '--swatch': color }) as CSSProperties

export function SkillLines() {
  const [filter, setFilter] = useState('all')
  const visible = filter === 'all' ? skillLines : skillLines.filter((line) => line.id === filter)

  return (
    <>
      <div className="filters" role="group" aria-label="Filter skills by category">
        <button type="button" className="filter" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
          All lines
        </button>
        {skillLines.map((line) => (
          <button
            key={line.id}
            type="button"
            className="filter"
            style={swatch(line.color)}
            aria-pressed={filter === line.id}
            onClick={() => setFilter(line.id)}
          >
            <span className="filter-dot" />
            {line.label}
          </button>
        ))}
      </div>

      <div className={`skill-grid ${filter === 'all' ? '' : 'is-single'}`}>
        {visible.map((line) => (
          <article key={line.id} className="card skill-card" style={swatch(line.color)}>
            <h4>{line.label}</h4>
            <ul>
              {line.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  )
}
