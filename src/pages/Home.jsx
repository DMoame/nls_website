import { Link } from 'react-router-dom'
import ButtonLink from '../components/ButtonLink'
import CtaBand from '../components/CtaBand'
import PageMeta from '../components/PageMeta'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { leadership } from '../data/leadership'
import {
  companyBenefits,
  differentiators,
  employeeBenefits,
  investmentArguments,
  loop,
  pillars,
  principle,
  purposePoints,
  strengthPoints,
} from '../data/site'

export default function Home() {
  return (
    <>
      <PageMeta
        title="Unternehmen. Menschen. Wirkung."
        description="Die NLS Holding verbindet Beteiligung mit aktiver Unternehmensentwicklung. Wirtschaftliche Stärke schafft langfristige gesellschaftliche Wirkung."
      />

      <section className="hero">
        <div className="container hero__grid">
          <div>
            <p className="eyebrow">NLS Holding · Purpose Driven</p>
            <h1 className="display hero__title">
              Unternehmen entwickeln.
              <br />
              <em>Menschen stärken.</em>
              <br />
              Wirkung schaffen.
            </h1>
            <p className="lede">
              Die NLS Holding verbindet Beteiligung mit aktiver Unternehmensentwicklung. So entsteht
              wirtschaftliche Stärke, die langfristige gesellschaftliche Wirkung ermöglicht.
            </p>
            <div className="hero__actions">
              <ButtonLink to="/ansatz">Ansatz entdecken</ButtonLink>
              <ButtonLink to="/fuer-unternehmer" variant="ghost">
                Für Unternehmer
              </ButtonLink>
            </div>
            <div className="hero__meta">
              <span>Beteiligung</span>
              <span>Entwicklung</span>
              <span>Wachstum</span>
            </div>
          </div>

          <div className="hero__panel">
            <div className="orbit-card">
              <div className="orbit-card__top">
                <span className="orbit-card__label">Das Prinzip der NLS Holding</span>
                <span className="orbit-card__badge">
                  Purpose
                  <br />
                  Driven
                </span>
              </div>
              <ol className="orbit-steps">
                {principle.map((step) => (
                  <li key={step.number}>
                    <span className="num">{step.number}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="orbit-card__foot">
                Eine Unternehmensgruppe ist mehr als die Summe ihrer Unternehmen.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Was uns trägt"
            title={
              <>
                Vier Dimensionen, <em>ein System.</em>
              </>
            }
            lede="Die NLS Holding verbindet Elemente, die sonst getrennt betrachtet werden: Unternehmen, Menschen, Kapital und gesellschaftliche Wirkung."
          />
          <div className="pillars">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.number} className="pillar" delay={index * 90}>
                <span className="pillar__number">{pillar.number}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            eyebrow="Das Prinzip"
            title={
              <>
                Beteiligung. Entwicklung. <em>Wachstum.</em>
              </>
            }
            lede="Die NLS Holding verbindet Beteiligung mit aktiver Unternehmensentwicklung – vom ersten Unternehmen bis zur wachsenden Plattform."
          />
          <div className="principle">
            {principle.map((step, index) => (
              <Reveal key={step.number} className="step" delay={index * 110}>
                <span className="step__num">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <SectionHead
            eyebrow="Was uns anders macht"
            title={
              <>
                Elemente, die sonst <em>getrennt bleiben.</em>
              </>
            }
            lede="Die NLS Holding verbindet Unternehmertum, Menschen, Kapital und Wirkung zu einem gemeinsamen System."
          />
          <div className="diff-grid">
            {differentiators.map((item, index) => (
              <Reveal key={item.title} className="diff-item" delay={index * 90}>
                <span className="diff-item__num">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">Menschen</p>
            <h2 className="section-title">Nicht nur nach Lebensläufen beurteilen.</h2>
            <p className="strength-quote">
              Potenzial entsteht nicht nur durch Ausbildung, sondern durch{' '}
              <em>Fähigkeiten, Talente, Erfahrung und Persönlichkeit.</em>
            </p>
            <ul className="check-list">
              {strengthPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <div className="benefit-cards">
              <div className="benefit-card">
                <h4>Für Unternehmen</h4>
                <ul>
                  {companyBenefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </div>
              <div className="benefit-card">
                <h4>Für Mitarbeitende</h4>
                <ul>
                  {employeeBenefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="home-link-row">
              <Link to="/ansatz" className="text-link">
                Das stärkenorientierte Modell
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            eyebrow="Für Investoren"
            title={
              <>
                Warum in die NLS Holding <em>investieren?</em>
              </>
            }
            lede="Ein Investment ermöglicht nicht nur die Beteiligung an einem Unternehmen, sondern am Aufbau einer langfristig wachsenden Unternehmensplattform."
          />
          <div className="argument-grid">
            {investmentArguments.map((argument, index) => (
              <Reveal key={argument.number} className="argument" delay={index * 90}>
                <span className="argument__num">{argument.number}</span>
                <h3>{argument.title}</h3>
                <p>{argument.text}</p>
              </Reveal>
            ))}
          </div>
          <p className="home-link-row">
            <Link to="/investments" className="text-link">
              Mehr zu Investments
            </Link>
          </p>
        </div>
      </section>

      <section className="section section--forest">
        <div className="container purpose-grid">
          <Reveal>
            <p className="eyebrow">Purpose</p>
            <h2 className="section-title">
              Wirtschaftliche Stärke schafft <em>gesellschaftliche Wirkung.</em>
            </h2>
            <p className="lede">
              Kinder, Jugendliche und hilfsbedürftige Menschen langfristig stärken und ihnen die
              Grundlage für ein selbstbestimmtes Leben geben. Der Purpose beginnt dort, wo
              wirtschaftliche Stabilität langfristige Wirkung ermöglicht.
            </p>
            <ul className="loop-list purpose-points">
              {purposePoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="purpose-actions">
              <ButtonLink to="/ueber-uns" variant="light">
                Über uns
              </ButtonLink>
            </p>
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

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Führung"
            title={
              <>
                Erfahrung, die <em>Verantwortung übernimmt.</em>
              </>
            }
            lede="Zwei Perspektiven, ein Anspruch: Unternehmen entwickeln, Menschen befähigen und langfristig Wirkung schaffen."
          />
          <div className="team-preview">
            {leadership.map((person, index) => (
              <Reveal key={person.name} delay={index * 100}>
                <article className="leader-preview">
                  <img
                    className="leader-preview__img"
                    src={person.image}
                    alt={person.imageAlt}
                    loading="lazy"
                  />
                  <div>
                    <h3>{person.name}</h3>
                    <p>{person.role}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="home-link-row">
            <Link to="/team" className="text-link">
              Das Führungsteam kennenlernen
            </Link>
          </p>
        </div>
      </section>

      <CtaBand
        title="Lassen Sie uns über das nächste Kapitel sprechen."
        text="Ob als Unternehmer, Investor oder Teil des Teams: Wir freuen uns auf den Austausch."
        primary={{ label: 'Kontakt aufnehmen', to: '/kontakt' }}
        secondary={{ label: 'Für Unternehmer', to: '/fuer-unternehmer' }}
      />
    </>
  )
}
