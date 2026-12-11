import { useState } from 'react'
import {
  CORE_SKILLS,
  FEATURED_PROJECTS,
  SKILL_CATEGORIES,
} from '../../data/portfolioData'
import './Projects.css'

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredSkills =
    activeCategory === 'All'
      ? CORE_SKILLS
      : CORE_SKILLS.filter((skill) => skill.category === activeCategory)

  const getCategoryCount = (category) =>
    category === 'All'
      ? CORE_SKILLS.length
      : CORE_SKILLS.filter((skill) => skill.category === category).length

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">Selected Work</span>
          <h2 className="section__title">Featured Projects</h2>
          <p className="section__desc">
            Full-stack applications built with React.js and Java, focused on
            clean architecture, responsive design, and real-world problem
            solving.
          </p>
        </div>

        <div className="projects__grid">
          {FEATURED_PROJECTS.map((project, index) => (
            <article key={project.title} className="project-card">
              <div className="project-card__top">
                <span
                  className="project-card__index"
                  style={{ '--card-accent': project.accent }}
                >
                  0{index + 1}
                </span>
                <span className="project-card__category">
                  {project.category}
                </span>
              </div>

              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__desc">{project.description}</p>

              {project.highlights && (
                <ul className="project-card__highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              <div className="project-card__tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="skills-subsection">
          <div className="skills-subsection__top">
            <div className="skills-subsection__header">
              <span className="skills-badge">Core Skills</span>
              <h3 className="skills-subsection__title">
                Skills &amp; Tech Stack
              </h3>
              <p className="skills-subsection__desc">
                Production-ready technologies powering resilient backend
                architectures, high-performance interfaces, and scalable data
                systems.
              </p>
            </div>

            <div
              className="skills-filters"
              role="tablist"
              aria-label="Filter skills by category"
            >
              {SKILL_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`skills-filter-btn ${
                    activeCategory === category ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveCategory(category)}
                >
                  <span>{category}</span>
                  <span className="skills-filter-btn__count">
                    {getCategoryCount(category)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="skills-boxes">
            {filteredSkills.map((skill) => (
              <div
                key={skill.name}
                className="skill-box"
                style={{ '--skill-accent': skill.accent }}
              >
                <div className="skill-box__top">
                  <span className="skill-box__icon">
                    <img
                      src={skill.logo}
                      alt={`${skill.name} logo`}
                      className="skill-box__logo"
                      loading="lazy"
                    />
                  </span>
                  <span className="skill-box__category">{skill.category}</span>
                </div>
                <h4 className="skill-box__name">{skill.name}</h4>
                <p className="skill-box__detail">{skill.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
