import { useEffect, useState } from 'react'
import { contactItems } from '../data'
import { ContactIcon } from './ContactIcon'
import { SectionHeading } from './SectionHeading'

const email = contactItems.find((item) => item.icon === 'email')!.value

export function SiteFooter() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <footer id="contact" className="site-footer">
      <div className="footer-main">
        <div>
          <SectionHeading eyebrow="Contact" title="Next stop: your team." />

          <div className="contact-actions">
            <p className="availability-pill">Open to Software Engineer opportunities in Germany</p>
            <button type="button" className="button ghost small" onClick={copyEmail}>
              <span aria-live="polite">{copied ? 'Email copied ✓' : 'Copy email'}</span>
            </button>
          </div>
        </div>

        <ul className="contact-list">
          {contactItems.map((item) => (
            <li key={item.label}>
              <a
                className="contact-card"
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
              >
                <span className="contact-icon">
                  <ContactIcon type={item.icon} />
                </span>
                <span className="contact-label">{item.label}</span>
                <strong className="contact-value">{item.value}</strong>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="footer">
        <p>&copy; 2026 Wajahat Haider. All rights reserved.</p>
        <p>Built with React · Vite · Custom CSS</p>
      </div>
    </footer>
  )
}
