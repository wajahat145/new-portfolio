import { useState, type CSSProperties } from 'react'
import { coreSkills, extraSkills, skillLines } from '../data'

const swatch = (color: string) => ({ '--swatch': color }) as CSSProperties

type Line = (typeof skillLines)[number]

function SkillCard({ line, number }: { line: Line; number?: number }) {
  return (
    <article className="card skill-card" style={swatch(line.color)}>
      <h4>
        {number !== undefined && <span className="skill-number">{String(number).padStart(2, '0')}</span>}
        {line.label}
      </h4>
      <ul>
        {line.skills.map((skill) => (
          <li key={skill} className={coreSkills.has(skill) ? 'is-core' : undefined}>
            {skill}
          </li>
        ))}
      </ul>
    </article>
  )
}

export function SkillLines() {
  const [filter, setFilter] = useState('all')
  const visible = filter === 'all' ? skillLines : skillLines.filter((line) => line.id === filter)

  return (
    <>
      <div className="filters" role="group" aria-label="Filter skills by category">
        <button type="button" className="filter" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
          All categories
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
          <SkillCard key={line.id} line={line} number={skillLines.indexOf(line) + 1} />
        ))}
      </div>

      {filter === 'all' && (
        <div className="skill-extra">
          {extraSkills.map((line) => (
            <SkillCard key={line.id} line={line} />
          ))}
        </div>
      )}
    </>
  )
}
