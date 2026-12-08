import { useState } from 'react'

import { TrailPage } from './TrailPage'
import { categories, type CategoryId, type Experience as ExperienceEntry } from '../data/experience'
import './experience.css'

/** Initials for an entry with no logo, e.g. "CSIA Level 2" -> "CL". */
function initials(name: string) {
  return name
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')
}

/**
 * Work experience, laid out like a resume: every job shows its logo, role,
 * location, dates and bullet points straight away. A toggle at the top
 * switches between technical work and ski instructing.
 */
export function Experience() {
  const [categoryId, setCategoryId] = useState<CategoryId>('technical')
  const category = categories.find((c) => c.id === categoryId)!

  return (
    <TrailPage title="work experience" bare compact>
      <div className="xp">
        <div className="xp-toggle" role="group" aria-label="Kind of experience">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className="xp-toggle__tab"
              aria-pressed={c.id === categoryId}
              onClick={() => setCategoryId(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* key restarts the fade-in when the category changes */}
        <section key={categoryId} className="xp-resume" aria-label={category.label}>
          {category.experiences.map((xp) => (
            <Entry key={xp.org} xp={xp} />
          ))}
        </section>
      </div>
    </TrailPage>
  )
}

function Entry({ xp }: { xp: ExperienceEntry }) {
  return (
    <article className="xp-entry">
      <div className="xp-entry__logo" style={{ background: xp.tint }} aria-hidden="true">
        {xp.logo ? <img src={xp.logo} alt="" /> : <span>{initials(xp.org)}</span>}
      </div>

      <div className="xp-entry__body">
        <header className="xp-entry__head">
          <h2 className="xp-entry__org">{xp.org}</h2>
          <span className="xp-entry__location">{xp.location}</span>
          <p className="xp-entry__role">{xp.role}</p>
          <span className="xp-entry__dates">{xp.dates}</span>
        </header>

        <ul className="xp-entry__points">
          {xp.points.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}
