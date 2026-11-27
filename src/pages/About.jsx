import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { leadership } from '../data/leadership'
import {
  companyBenefits,
  differentiators,
  employeeBenefits,
  loop,
  principle,
  purposePoints,
  strengthPoints,
} from '../data/site'

const sectionsNav = [
  { id: 'anders', label: 'Was New Life Solution anders macht?' },
  { id: 'prinzip', label: 'Das Prinzip von New Life Solution' },
  { id: 'flexibilitaet', label: 'Flexibilität als Vorteil' },
  { id: 'vision', label: 'Unsere Vision: Ein wachsendes Wirkungs- und Wirtschaftssystem' },
  { id: 'team', label: 'Team' },
]

import { useEffect } from 'react'

export default function About({ section }) {
  useEffect(() => {
    if (section) {
      const el = document.getElementById(section)
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' })
    }
  }, [section])

  return (
    <>
      <PageMeta
        title="Über uns"
        description="New Life Solution schafft ein System, in dem Unternehmen, Menschen und gesellschaftliche Verantwortung zusammenwirken."
      />

      <section className="page-hero">
        <div className="container page-hero__grid">
          <div>
            <p className="eyebrow">Über uns</p>
            <h1 className="display">
              Eine Idee mit <em>langfristiger Wirkung.</em>
            </h1>
          </div>
          <div className="page-hero__aside">
            <p className="lede">
              Wir bauen nicht einfach eine Holding auf. Wir schaffen ein System, in dem
              Unternehmen, Menschen und gesellschaftliche Verantwortung zusammenwirken.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--tight section--paper">
        <div className="container">
          <p className="eyebrow">Bereiche auf dieser Seite</p>
          <ul className="subnav-list">
            {sectionsNav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
          <p className="lede" style={{ marginTop: '1rem' }}>
            Direkte Unterseiten:{' '}
            <Link to="/ueber-uns/ansatz" className="text-link">Ansatz (anders)</Link>{' '}
            · <Link to="/ueber-uns/prinzip" className="text-link">Prinzip</Link>{' '}
            · <Link to="/ueber-uns/flexibilitaet" className="text-link">Flexibilität</Link>{' '}
            · <Link to="/ueber-uns/vision" className="text-link">Vision</Link>{' '}
            · <Link to="/ueber-uns/team" className="text-link">Team</Link>
          </p>
        </div>
      </section>

      <section className="section" id="anders">
        <div className="container">
          <SectionHead
            eyebrow="Ansatz"
            title={
              <>
                Was die New Life Solution Holding <em>anders macht?</em>
              </>
            }
            lede="New Life Solution verbindet Elemente, die normalerweise getrennt betrachtet werden: Unternehmertum, Menschen, Kapital und Wirkung."
          />
          <div className="info-grid">
            {differentiators.map((item, index) => (
              <Reveal key={item.title} className="info-card" delay={index * 80}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="split" style={{ marginTop: '2.5rem' }}>
            <Reveal>
              <p className="eyebrow">Menschen</p>
              <h3 className="section-title" style={{ fontSize: '1.8rem' }}>Nicht nur nach Lebensläufen beurteilen.</h3>
              <p className="lede">
                Potenzial entsteht nicht nur durch Ausbildung, sondern durch Fähigkeiten, Talente,
                Erfahrung und Persönlichkeit.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <ul className="plain-list">
                {strengthPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--paper" id="prinzip">
        <div className="container">
          <SectionHead
            eyebrow="Prinzip"
            title={
              <>
                Das Prinzip von <em>New Life Solution.</em>
              </>
            }
            lede="Beteiligung, Entwicklung und Wachstum greifen ineinander – vom einzelnen Unternehmen bis zur wachsenden Plattform."
          />
          <div className="principle">
            {principle.map((step, index) => (
              <Reveal key={step.number} className="step" delay={index * 100}>
                <span className="step__num">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="flexibilitaet">
        <div className="container">
          <SectionHead
            eyebrow="Flexibilität"
            title={
              <>
                Flexibilität als <em>Vorteil.</em>
              </>
            }
            lede="Gruppenübergreifende Flexibilität schafft Vorteile für Unternehmen und Mitarbeitende. Eine Unternehmensgruppe kann Fähigkeiten mobilisieren."
          />
          <div className="split">
            <Reveal className="card">
              <h3 className="card__title">Für Unternehmen</h3>
              <ul className="arrow-list">
                {companyBenefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="card" delay={100}>
              <h3 className="card__title">Für Mitarbeitende</h3>
              <ul className="arrow-list">
                {employeeBenefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal>
            <p className="lede" style={{ marginTop: '1.5rem' }}>
              Wissen wird geteilt, Kompetenzen werden dort eingesetzt, wo sie gebraucht werden –
              und beide Seiten profitieren.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--forest" id="vision">
        <div className="container purpose-grid">
          <Reveal>
            <p className="eyebrow">Vision</p>
            <h2 className="section-title">
              Unsere Vision: Ein wachsendes <em>Wirkungs- und Wirtschaftssystem.</em>
            </h2>
            <p className="lede">
              Mit wachsender wirtschaftlicher Stärke können mehr Unternehmen, Menschen und Projekte
              erreicht werden. Wirtschaftliche Stärke schafft gesellschaftliche Wirkung.
            </p>
            <div className="about-lead" style={{ marginTop: '1rem' }}>
              <p>
                Der Purpose: Kinder, Jugendliche und hilfsbedürftige Menschen langfristig stärken
                und ihnen die Grundlage für ein selbstbestimmtes Leben geben (Befähigung statt
                kurzfristiger Hilfe).
              </p>
              <ul className="loop-list purpose-points">
                {purposePoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p style={{ marginTop: '1rem' }}>
                <a
                  className="text-link"
                  href="https://www.vaterhaus.at"
                  target="_blank"
                  rel="noreferrer"
                >
                  Verein Vaterhaus
                </a>
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">Der Kreislauf</p>
            <ol className="loop-list">
              {loop.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section" id="team">
        <div className="container">
          <SectionHead
            eyebrow="Team"
            title={
              <>
                Führungsteam von <em>New Life Solution.</em>
              </>
            }
            lede="Erfahrung, die Verantwortung übernimmt – operativ, finanziell und international."
          />
          {leadership.map((person, index) => (
            <Reveal key={person.name}>
              <article className="profile">
                <div className="profile__media">
                  {person.image ? (
                    <img
                      className="profile__img"
                      src={person.image}
                      alt={person.imageAlt}
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                  ) : (
                    <div className="profile__placeholder" aria-hidden="true">
                      <span>Foto Platzhalter</span>
                    </div>
                  )}
                </div>
                <div>
                  <h2 className="profile__name">{person.name}</h2>
                  <span className="profile__role">{person.role}</span>
                  <div className="profile__bio">
                    {person.bio.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="profile__meta">
                    <div>
                      <h4>Schwerpunkte</h4>
                      <div className="tag-row">
                        {person.focus.map((focus) => (
                          <span className="tag" key={focus}>
                            {focus}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4>Sprachen</h4>
                      <p>{person.languages}</p>
                      <h4 className="profile__meta-sub">Herkunft</h4>
                      <p>{person.nationality}</p>
                    </div>
                    <div>
                      <h4>{person.responsibility}</h4>
                      <p>
                        {person.name} | {person.shortRole}
                      </p>
                      <p>
                        <a className="text-link" href={`mailto:${person.email}`}>
                          {person.email}
                        </a>
                      </p>
                      {person.phone && (
                        <p>
                          <a className="text-link" href={`tel:${person.phone.replace(/\D/g, '')}`}>
                            {person.phone}
                          </a>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
