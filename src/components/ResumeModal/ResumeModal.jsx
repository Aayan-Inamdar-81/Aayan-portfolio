import { useEffect } from 'react'
import { RESUME_SKILLS } from '../../data/portfolioData'
import './ResumeModal.css'

function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__accent-bar" aria-hidden="true" />

        <div className="modal__header">
          <div className="modal__identity">
            <div className="modal__avatar" aria-hidden="true">
              AI
            </div>
            <div>
              <h3 id="resume-modal-title" className="modal__title">
                Aayan Inamdar
              </h3>
              <p className="modal__subtitle">
                Full Stack Java Developer &amp; Web Developer
              </p>
            </div>
          </div>

          <button
            type="button"
            className="modal__close"
            onClick={onClose}
            aria-label="Close resume modal"
          >
            ✕
          </button>
        </div>

        <div className="modal__body">
          {/* Greeting Summary */}
          <div className="resume-greeting">
            <span className="resume-section-label">Summary</span>
            <p className="resume-greeting__headline">
              Hii! 👋 I am a <span>Java Developer</span>
            </p>
            <p className="resume-greeting__text">
              Passionate Full Stack Java &amp; Web Developer focused on building
              scalable backend services with Spring Boot and modern, responsive
              user interfaces with React &amp; TypeScript.
            </p>
          </div>

          {/* Key Skills */}
          <div className="resume-skills">
            <span className="resume-section-label">Key Skills</span>

            <div className="skill-group skill-group--frontend">
              <div className="skill-group__header">
                <span className="skill-group__dot" aria-hidden="true" />
                <h4>Frontend</h4>
              </div>
              <div className="skill-chips">
                {RESUME_SKILLS.frontend.map((skill) => (
                  <span key={skill} className="skill-chip skill-chip--frontend">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="skill-group skill-group--backend">
              <div className="skill-group__header">
                <span className="skill-group__dot" aria-hidden="true" />
                <h4>Backend</h4>
              </div>
              <div className="skill-chips">
                {RESUME_SKILLS.backend.map((skill) => (
                  <span key={skill} className="skill-chip skill-chip--backend">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="skill-group skill-group--database">
              <div className="skill-group__header">
                <span className="skill-group__dot" aria-hidden="true" />
                <h4>Database</h4>
              </div>
              <div className="skill-chips">
                {RESUME_SKILLS.database.map((skill) => (
                  <span key={skill} className="skill-chip skill-chip--database">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="modal__footer">
          <button type="button" className="btn btn--secondary" onClick={onClose}>
            Close
          </button>
          <a
            href="/resume.pdf"
            download="Aayan_Inamdar_Resume.pdf"
            className="btn btn--primary"
          >
            Download PDF ↓
          </a>
        </div>
      </div>
    </div>
  )
}

export default ResumeModal
