import { useState, useEffect } from 'react'
import { TYPING_ROLES, SOCIAL_LINKS, TECH_STACK } from '../../data/portfolioData'
import './Hero.css'

function HeroSocialIcon({ id }) {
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

function Hero({ onNavigate }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = TYPING_ROLES[roleIndex]
    let timeoutId

    if (!isDeleting && displayedText === currentRole) {
      timeoutId = setTimeout(() => setIsDeleting(true), 1600)
    } else if (isDeleting && displayedText === '') {
      timeoutId = setTimeout(() => {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % TYPING_ROLES.length)
      }, 300)
    } else {
      const nextText = isDeleting
        ? currentRole.slice(0, displayedText.length - 1)
        : currentRole.slice(0, displayedText.length + 1)

      timeoutId = setTimeout(
        () => setDisplayedText(nextText),
        isDeleting ? 45 : 85
      )
    }

    return () => clearTimeout(timeoutId)
  }, [displayedText, isDeleting, roleIndex])

  return (
    <section id="home" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__center">
        <h1 className="hero__name">
          Hi, I&apos;m <span>Aayan Inamdar</span>
        </h1>

        <p className="hero__typed-line" aria-live="polite">
          Hey, I am{' '}
          <span className="hero__typed-role">{displayedText}</span>
          <span className="hero__cursor" aria-hidden="true" />
        </p>

        <p className="hero__summary">
          Hii! 👋 I am <strong>Aayan Inamdar</strong>, a passionate{' '}
          <strong>Java Developer &amp; Software Developer</strong> focused on
          building reliable backend systems, clean web applications, and smooth
          user experiences.
        </p>

        <div className="hero__socials">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={
                item.href.startsWith('http') ? 'noopener noreferrer' : undefined
              }
              className={`hero__social-btn hero__social-btn--${item.id}`}
              aria-label={item.label}
              title={item.label}
            >
              <HeroSocialIcon id={item.id} />
            </a>
          ))}
        </div>

        <div className="hero__cta-group">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => onNavigate('projects')}
          >
            Explore Projects
            <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => onNavigate('connect')}
          >
            Let&apos;s Connect
          </button>
        </div>

        <div className="hero__stack">
          <div className="stack-list hero__stack-list">
            {TECH_STACK.map((tech) => (
              <span key={tech} className="stack-pill">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
