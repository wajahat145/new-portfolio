import { useState } from 'react'
import { awards, certifications, languages, linkedin } from '../data'

// Phones start with this many certificates and offer a button for the rest.
const PHONE_PREVIEW = 4

export function Credentials() {
  const [showAll, setShowAll] = useState(false)

  return (
    <div className="credentials">
      <article className="card">
        <h4>Licenses & certifications</h4>
        <ul className={`credential-list certificate-list ${showAll ? 'is-open' : ''}`}>
          {certifications.map((item, index) => (
            <li key={item.title} className={index >= PHONE_PREVIEW ? 'is-extra' : undefined}>
              <strong>{item.title}</strong>
              <span>{[item.issuer, item.date].filter(Boolean).join(' · ')}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="button ghost small cert-more"
          aria-expanded={showAll}
          onClick={() => setShowAll((value) => !value)}
        >
          {showAll ? 'Show fewer' : `Show all ${certifications.length} certificates`}
        </button>
        <a className="card-link" href={`${linkedin}details/certifications/`} target="_blank" rel="noreferrer">
          View certifications on LinkedIn →
        </a>
      </article>

      <div className="credential-side">
        <article className="card">
          <h4>Honors & awards</h4>
          <ul className="credential-list">
            {awards.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>
                  {item.result} · {item.date}
                </span>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
          <a className="card-link" href={`${linkedin}details/honors/`} target="_blank" rel="noreferrer">
            View honors on LinkedIn →
          </a>
        </article>

        <article className="card">
          <h4>Languages</h4>
          <ul className="credential-list">
            {languages.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong>
                <span>{item.level}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  )
}
