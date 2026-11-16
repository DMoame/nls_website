import PageMeta from '../components/PageMeta'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { employeeBenefits } from '../data/site'

export default function Careers() {
  return (
    <>
      <PageMeta
        title="Karriere"
        description="Warum bei New Life Solution arbeiten – Entwicklung, Verantwortung und Offene Stellen."
      />

      <section className="page-hero">
        <div className="container page-hero__grid">
          <div>
            <p className="eyebrow">Karriere</p>
            <h1 className="display">
              Arbeiten, wo <em>Fähigkeiten zählen.</em>
            </h1>
          </div>
          <div className="page-hero__aside">
            <p className="lede">
              New Life Solution schafft ein Umfeld für Entwicklung, Verantwortung und Beteiligung –
              in einer purpose-driven Unternehmensgruppe.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="warum-bei-nls">
        <div className="container">
          <SectionHead
            eyebrow="Warum bei New Life Solution arbeiten?"
            title={<>Entwicklung in einer <em>starken Gruppe.</em></>}
            lede="Gruppenübergreifende Möglichkeiten, geteiltes Wissen und Raum für unternehmerisches Handeln."
          />
          <div className="split">
            <Reveal className="card">
              <h3 className="card__title">Was die Gruppe ermöglicht</h3>
              <ul className="arrow-list">
                {employeeBenefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="card" delay={100}>
              <h3 className="card__title">Haltung</h3>
              <p className="card__text">
                Gabenorientiert, flexibel, unternehmerisch, gruppenübergreifend, entwicklungs- und
                werteorientiert – mit dem Ziel, wirtschaftlichen Erfolg und gesellschaftliche Wirkung
                zu verbinden.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--paper" id="offene-stellen">
        <div className="container">
          <SectionHead
            eyebrow="Offene Stellen"
            title={<>Offene <em>Stellen.</em></>}
            lede="Offene Stellen werden zu einem späteren Zeitpunkt veröffentlicht, nachdem der operative Start erfolgt ist."
          />
          <Reveal className="card vacancy">
            <span className="card__number">In Vorbereitung</span>
            <h3 className="card__title">Aktuell keine veröffentlichten Stellen</h3>
            <p className="card__text">
              Informationen zu offenen Positionen folgen. Bei Interesse nutzen Sie bitte die
              Kontaktseite.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
