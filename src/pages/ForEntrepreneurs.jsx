import PageMeta from '../components/PageMeta'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { founderChallenges, support } from '../data/site'

export default function ForEntrepreneurs() {
  return (
    <>
      <PageMeta
        title="Für Unternehmer"
        description="New Life Solution als Infrastruktur für Gründer – Zugang zu Kompetenzen, Strukturen und Netzwerk."
      />

      <section className="page-hero">
        <div className="container page-hero__grid">
          <div>
            <p className="eyebrow">Für Unternehmer</p>
            <h1 className="display">
              Infrastruktur für <em>Gründer.</em>
            </h1>
          </div>
          <div className="page-hero__aside">
            <p className="lede">
              Gründer müssen vieles gleichzeitig lösen. New Life Solution gibt Zugang zu Kompetenzen
              und Strukturen, die alleine erst mühsam aufgebaut werden müssten.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Herausforderungen"
            title={<>Was Gründer alles <em>gleichzeitig</em> lösen müssen.</>}
            lede="Kompetenzen, die mit der ursprünglichen Idee oft wenig zu tun haben – hier setzt die Gruppe an."
          />
          <Reveal>
            <ul className="chip-grid">
              {founderChallenges.map((challenge) => (
                <li className="chip" key={challenge}>
                  {challenge}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--paper" id="infrastruktur">
        <div className="container">
          <SectionHead
            eyebrow="Infrastruktur"
            title={<>New Life Solution als <em>Infrastruktur für Gründer.</em></>}
            lede="Zentrale Kompetenzen und ein Netzwerk, das Unternehmen innerhalb der Gruppe unterstützt."
          />
          <div className="support-grid">
            {support.map((item, index) => (
              <Reveal key={item.title} className="support-card" delay={index * 60}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">Netzwerk</p>
            <h2 className="section-title">Netzwerk statt <em>Einzelkämpfertum.</em></h2>
            <p className="lede">
              Ein Unternehmen innerhalb einer Gruppe hat Zugang zu Erfahrungen, Menschen und
              Ressourcen anderer Unternehmen – für schnellere Entwicklung und geteiltes Wissen.
            </p>
          </Reveal>
          <Reveal delay={100} className="card">
            <h3 className="card__title">Gemeinsam Perspektiven schaffen</h3>
            <p className="card__text">
              Unternehmerische Verantwortung bleibt bei den Menschen, die das Geschäft führen. Die
              Gruppe schafft den Rahmen, in dem Unternehmen wachsen können.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
