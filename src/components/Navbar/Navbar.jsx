import { useState, useEffect } from 'react'
import { NAV_LINKS } from '../../data/portfolioData'
import './Navbar.css'

function Navbar({ activeSection, onNavigate, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    onNavigate(id)
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a
          href="#home"
          className="navbar__brand"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="Aayan Inamdar Home"
        >
          <span className="navbar__brand-text">Aayan Inamdar</span>
          <span className="navbar__brand-dot" aria-hidden="true" />
        </a>

        <nav className="navbar__links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`navbar__link ${
                activeSection === link.id ? 'navbar__link--active' : ''
              }`}
              onClick={(e) => handleLinkClick(e, link.id)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__resume-btn"
            onClick={() => {
              setMenuOpen(false)
              onOpenResume()
            }}
          >
            My Resume
          </button>

          <button
            type="button"
            className={`navbar__hamburger ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`navbar__mobile ${menuOpen ? 'is-open' : ''}`}>
        <nav className="navbar__mobile-links" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`navbar__mobile-link ${
                activeSection === link.id ? 'navbar__mobile-link--active' : ''
              }`}
              onClick={(e) => handleLinkClick(e, link.id)}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className="navbar__resume-btn navbar__resume-btn--mobile"
            onClick={() => {
              setMenuOpen(false)
              onOpenResume()
            }}
          >
            My Resume
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
