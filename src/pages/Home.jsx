import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar/Navbar'
import Hero from '../components/Hero/Hero'
import Projects from '../components/Projects/Projects'
import Connect from '../components/Connect/Connect'
import Footer from '../components/Footer/Footer'
import ResumeModal from '../components/ResumeModal/ResumeModal'

const SECTION_IDS = ['home', 'projects', 'connect']

function Home() {
  const [activeSection, setActiveSection] = useState('home')
  const [resumeOpen, setResumeOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -45% 0px' }
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id) => {
    setActiveSection(id)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="portfolio">
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="portfolio__main">
        <Hero onNavigate={scrollToSection} />
        <Projects />
        <Connect onOpenResume={() => setResumeOpen(true)} />
      </main>

      <Footer />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  )
}

export default Home
