import { useState } from 'react'
import { awards, certifications, languages, linkedin } from '../data'

// The grid starts with this many credentials and offers a button for the rest.
const PREVIEW = 6

function CertificateIcon() {
  return (
    <span className="cert-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M10 18H4.5A1.5 1.5 0 0 1 3 16.500V5.500A1.5 1.5 0 0 1 4.5 4h15A1.5 1.5 0 0 1 21 5.500V10M7 8.500h10M7 12h5" />
        <circle cx="17" cy="15" r="3" />
        <path d="m15.2 17.500-.7 3.5 2.5-1.4 2.5 1.4-.7-3.5" />
      </svg>
    </span>
  )
}

export function Credentials() {
  const [showAll, setShowAll] = useState(false)
  const listed = showAll ? certifications : certifications.slice(0, PREVIEW)

  return (
    <div className="credentials">
      <div>
        <h4>Certifications & professional development</h4>
        <ul className="cert-grid">
          {listed.map((item) => (
            <li key={item.title} className="card cert-card">
              <div className="cert-top">
                <span className="tag tag-solid">{item.issuer}</span>
                <CertificateIcon />
              </div>
              <strong>{item.title}</strong>
              <span className="cert-date">{item.date ? `Issued ${item.date}` : item.note}</span>
              {item.skills.length > 0 && (
                <ul className="tech-list" aria-label="Skills">
                  {item.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="cert-actions">
          <button
            type="button"
            className="button ghost small cert-more"
            aria-expanded={showAll}
            onClick={() => setShowAll((value) => !value)}
          >
            {showAll ? 'Show fewer' : `View all ${certifications.length} learning credentials`}
          </button>
          <a className="card-link" href={`${linkedin}details/certifications/`} target="_blank" rel="noreferrer">
            View certifications on LinkedIn →
          </a>
        </div>
      </div>

      <article className="card awards-card">
        <h4>Honors & awards</h4>
        <ul className="award-list">
          {awards.map((item) => (
            <li key={item.title}>
              <span className="award-result">{item.result}</span>
              <strong>{item.title}</strong>
              <p>{item.text}</p>
              <span>{item.date}</span>
            </li>
          ))}
        </ul>
        <a className="card-link" href={`${linkedin}details/honors/`} target="_blank" rel="noreferrer">
          View honors on LinkedIn →
        </a>
      </article>

      <article className="card">
        <h4>Languages</h4>
        <ul className="credential-list language-list">
          {languages.map((item) => (
            <li key={item.name}>
              <strong>{item.name}</strong>
              <span>{item.level}</span>
            </li>
          ))}
        </ul>
      </article>
    </div>
  )
}
