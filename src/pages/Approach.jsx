import { Link } from 'react-router-dom'
import ButtonLink from '../components/ButtonLink'
import CtaBand from '../components/CtaBand'
import PageMeta from '../components/PageMeta'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import {
  companyBenefits,
  comparison,
  employeeBenefits,
  principle,
  strengthPoints,
} from '../data/site'

export default function Approach() {
  return (
    <>
      <PageMeta
        title="Ansatz"
        description="Die NLS Holding verbindet Beteiligung mit aktiver Unternehmensentwicklung – und schafft Flexibilität, Wissenstransfer und langfristiges Wachstum."
      />

      <section className="page-hero">
        <div className="container page-hero__grid">
          <div>
            <p className="eyebrow">Ansatz</p>
            <h1 className="display">
              Beteiligung mit <em>aktiver Entwicklung.</em>
            </h1>
          </div>
          <div className="page-hero__aside">
            <p className="lede">
              Die NLS Holding verbindet Beteiligung mit aktiver Unternehmensentwicklung. Aus
              einzelnen Unternehmen entsteht eine Plattform, die mehr ermöglicht als die Summe ihrer
              Teile.
            </p>
            <ButtonLink to="/fuer-unternehmer" variant="ghost">
              Für Unternehmer
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Das Prinzip"
            title={
              <>
                Vom Unternehmen zur <em>Unternehmensgruppe.</em>
              </>
            }
            lede="Der Wert entsteht nicht nur innerhalb einzelner Unternehmen, sondern zunehmend durch ihre Verbindung: gemeinsame Kompetenzen, gemeinsame Infrastruktur und gemeinsame Perspektiven."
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

      <section className="section section--paper">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">Stärkenorientiert</p>
            <h2 className="section-title">
              Menschen dort einsetzen, wo sie den <em>größten Beitrag</em> leisten.
            </h2>
            <p className="strength-quote">
              Die Gruppe schafft Möglichkeiten, Fähigkeiten <em>unternehmensübergreifend</em>{' '}
              einzusetzen.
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
              Eine einzelne Firma hat ihre eigenen Mitarbeitenden. Eine Unternehmensgruppe aber kann
              Fähigkeiten mobilisieren.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <SectionHead
            eyebrow="Flexibilität"
            title={
              <>
                Gruppenübergreifende Flexibilität wird zum <em>Vorteil.</em>
              </>
            }
            lede="Wissen wird geteilt, Kompetenzen werden dort eingesetzt, wo sie gebraucht werden – und beide Seiten profitieren."
          />
          <div className="split">
            <Reveal className="card card--dark">
              <span className="card__number">Unternehmen</span>
              <h3 className="card__title">Schneller Zugang zu Kompetenzen</h3>
              <ul className="arrow-list">
                <li>Weniger Doppelstrukturen</li>
                <li>Bessere Auslastung</li>
                <li>Wissenstransfer innerhalb der Gruppe</li>
                <li>Zugang zu Erfahrungen und Ressourcen</li>
              </ul>
            </Reveal>
            <Reveal className="card card--dark" delay={120}>
              <span className="card__number">Mitarbeitende</span>
              <h3 className="card__title">Mehr Möglichkeiten zur Entwicklung</h3>
              <ul className="arrow-list">
                <li>Neue Erfahrungen und Aufgaben</li>
                <li>Einblick in verschiedene Geschäftsmodelle</li>
                <li>Entwicklungsmöglichkeiten innerhalb der Gruppe</li>
                <li>Größere Gestaltungsspielräume</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Netzwerk"
            title={
              <>
                Netzwerk statt <em>Einzelkämpfertum.</em>
              </>
            }
            lede="Ein Unternehmen innerhalb einer Gruppe hat Zugang zu Erfahrungen, Menschen und Ressourcen anderer Unternehmen. Die NLS Group wird damit zum Netzwerk, das im Alltag konkrete Vorteile schafft."
          />
          <Reveal className="table-panel">
            <div className="table-wrap">
              <table className="compare-table">
                <caption>Vergleich: Einzelinvestment und NLS Holding</caption>
                <thead>
                  <tr>
                    <th scope="col">Einzelinvestment</th>
                    <th scope="col">NLS Holding</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map(([single, group]) => (
                    <tr key={group}>
                      <td>{single}</td>
                      <td>{group}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <p className="home-link-row">
            <Link to="/investments" className="text-link">
              Mehr zu Investments
            </Link>
          </p>
        </div>
      </section>

      <CtaBand
        title="Teil einer Gruppe werden, die Entwicklung ernst meint."
        text="Ob Unternehmen, Investment oder Mitarbeit: Der Ansatz der NLS Holding beginnt mit einem Gespräch."
        primary={{ label: 'Kontakt aufnehmen', to: '/kontakt' }}
        secondary={{ label: 'Karriere', to: '/karriere' }}
      />
    </>
  )
}
