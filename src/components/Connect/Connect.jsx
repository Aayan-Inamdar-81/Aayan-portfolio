import { useState, useEffect } from 'react'
import { SOCIAL_LINKS } from '../../data/portfolioData'
import './Connect.css'

function SocialLogo({ id }) {
  switch (id) {
    case 'gmail':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4.24-8 5-8-5V6l8 5 8-5v2.24Z"
          />
        </svg>
      )
    case 'github':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.25 10.25 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"
          />
        </svg>
      )
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"
          />
        </svg>
      )
    default:
      return null
  }
}

function Connect({ onOpenResume }) {
  const [copied, setCopied] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  useEffect(() => {
    if (!showForm) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setShowForm(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [showForm])

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('aayaninamdar8181@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setShowForm(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 2000)
  }

  return (
    <section id="connect" className="section connect">
      <div className="container">
        <div className="connect__banner">
          <div className="connect__glow" aria-hidden="true" />
          <div className="connect__grid-pattern" aria-hidden="true" />

          <div className="connect__layout">
            {/* Left Side */}
            <div className="connect__left">
              <div className="connect__status">
                <span className="connect__status-dot" aria-hidden="true" />
                Hii, I am Java Full Stack Developer
              </div>

              <h2 className="connect__heading">
                Let&apos;s Connect Me
                <span className="connect__heading-sub">After Office Time</span>
              </h2>

              <p className="connect__desc">
                Hii! 👋 I&apos;m <strong>Aayan</strong>, a passionate Java
                Developer. Always happy to connect, discuss Java &amp; web
                projects, or collaborate on exciting ideas after office hours.
              </p>

              <div className="connect__actions">
                <a
                  href="https://cal.com/aayan-inamdar-csmitn/https-cal.com-aayan-inamdar-csmitn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="connect__btn-white"
                >
                  Connect Me
                  <span className="connect__btn-arrow" aria-hidden="true">
                    →
                  </span>
                </a>

                <button
                  type="button"
                  className="connect__btn-outline"
                  onClick={onOpenResume}
                >
                  My Resume
                </button>
              </div>
            </div>

            {/* Right Side */}
            <div className="connect__right">
              <div className="connect__info-card">
                <div className="connect__schedule">
                  <span className="connect__info-label">Best Time to Reach</span>
                  <div className="connect__time-row">
                    <span>Mon – Fri</span>
                    <strong>After 5:00 PM</strong>
                  </div>
                </div>

                <div className="connect__divider" />

                <div className="connect__direct">
                  <span className="connect__info-label">Direct Contact</span>
                  <button
                    type="button"
                    className="connect__email-copy"
                    onClick={handleCopyEmail}
                  >
                    <span>aayaninamdar8181@gmail.com</span>
                    <span className="copy-badge">
                      {copied ? 'Copied!' : 'Copy'}
                    </span>
                  </button>
                </div>

                <div className="connect__socials">
                  {SOCIAL_LINKS.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      target={
                        item.href.startsWith('http') ? '_blank' : undefined
                      }
                      rel={
                        item.href.startsWith('http')
                          ? 'noopener noreferrer'
                          : undefined
                      }
                      className={`social-icon social-icon--${item.id}`}
                      aria-label={item.label}
                      title={item.label}
                    >
                      <SocialLogo id={item.id} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Connect Form Modal */}
      {showForm && (
        <div
          className="connect-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="connect-modal-title"
          onClick={() => setShowForm(false)}
        >
          <div
            className="connect-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="connect-modal__accent" aria-hidden="true" />

            <div className="connect-modal__header">
              <div>
                <h3 id="connect-modal-title">Connect With Me</h3>
                <p>Send a message — I&apos;ll reply after 5:00 PM.</p>
              </div>
              <button
                type="button"
                className="connect__form-close"
                onClick={() => setShowForm(false)}
                aria-label="Close contact form"
              >
                ✕
              </button>
            </div>

            {submitted ? (
              <div className="connect__form-success">
                <span className="success-icon">✓</span>
                <h4>Message Sent!</h4>
                <p>
                  Thanks for reaching out, {formData.name || 'friend'}. I&apos;ll
                  get back to you soon!
                </p>
              </div>
            ) : (
              <form className="connect-modal__form" onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Enter your name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Your Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Project discussion / Opportunity"
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    rows="4"
                    placeholder="Write your message here..."
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                </div>

                <div className="connect-modal__footer">
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn--primary">
                    Send Message →
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

export default Connect
