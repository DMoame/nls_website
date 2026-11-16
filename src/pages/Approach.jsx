import PageMeta from '../components/PageMeta'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import {
  companyBenefits,
  differentiators,
  employeeBenefits,
  principle,
  strengthPoints,
} from '../data/site'

export default function Approach() {
  return (
    <>
      <PageMeta
        title="Ansatz"
        description="Was die New Life Solution Holding anders macht: Prinzip, stärkenorientiertes Arbeiten und Flexibilität als Vorteil."
      />

      <section className="page-hero">
        <div className="container page-hero__grid">
          <div>
            <p className="eyebrow">Ansatz</p>
            <h1 className="display">
              Was die New Life Solution Holding <em>anders macht.</em>
            </h1>
          </div>
          <div className="page-hero__aside">
            <p className="lede">
              Beteiligung mit aktiver Unternehmensentwicklung. New Life Solution verbindet
              Unternehmertum, Menschen, Kapital und Wirkung zu einem gemeinsamen System.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Unterschied"
            title={<>Elemente, die sonst <em>getrennt bleiben.</em></>}
            lede="Was New Life Solution besonders macht, ist die Verbindung von Beteiligung, aktiver Entwicklung und gemeinsamer Infrastruktur."
          />
          <div className="info-grid">
            {differentiators.map((item) => (
              <Reveal key={item.title} className="info-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            eyebrow="Das Prinzip"
            title={<>Das Prinzip von <em>New Life Solution.</em></>}
            lede="Beteiligung → Entwicklung → Wachstum."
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

      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">Stärkenorientiert</p>
            <h2 className="section-title">Menschen nicht nur nach Lebensläufen beurteilen.</h2>
            <ul className="plain-list">
              {strengthPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow">Flexibilität als Vorteil</p>
            <h2 className="section-title">Fähigkeiten gruppenübergreifend einsetzen.</h2>
            <div className="benefit-cards" style={{ marginTop: '1rem' }}>
              <div className="benefit-card">
                <h4>Für Unternehmen</h4>
                <ul>
                  {companyBenefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
              <div className="benefit-card">
                <h4>Für Mitarbeitende</h4>
                <ul>
                  {employeeBenefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
