import { useState, useEffect } from 'react'
import './Footer.css'

const FOOTER_ROLES = [
  'Java Full Stack Developer',
  'TypeScript Developer',
  'Software Developer',
  'Web Developer',
]

function Footer() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = FOOTER_ROLES[roleIndex]
    let timeoutId

    if (!isDeleting && displayedText === currentRole) {
      timeoutId = setTimeout(() => setIsDeleting(true), 1600)
    } else if (isDeleting && displayedText === '') {
      timeoutId = setTimeout(() => {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % FOOTER_ROLES.length)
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
    <footer className="footer">
      <div className="container footer__inner">
        <span className="footer__brand">
          Aayan Inamdar<span className="footer__dot" aria-hidden="true" />
        </span>

        <p className="footer__typed" aria-live="polite">
          Hey, I am <span className="footer__typed-role">{displayedText}</span>
          <span className="footer__cursor" aria-hidden="true" />
        </p>
      </div>
    </footer>
  )
}

export default Footer
