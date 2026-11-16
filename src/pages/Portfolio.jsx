import PageMeta from '../components/PageMeta'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'

export default function Portfolio() {
  return (
    <>
      <PageMeta
        title="Portfolio"
        description="Portfolio von New Life Solution – Unternehmen und Geschäftsfelder im Aufbau."
      />

      <section className="page-hero">
        <div className="container page-hero__grid">
          <div>
            <p className="eyebrow">Portfolio</p>
            <h1 className="display">
              Unternehmen, die gemeinsam <em>mehr erreichen.</em>
            </h1>
          </div>
          <div className="page-hero__aside">
            <p className="lede">
              Ein Einblick in Unternehmen und Geschäftsfelder der Gruppe. Weitere Inhalte folgen, sobald die operative Phase gestartet ist.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Im Aufbau"
            title={<>Portfolio im <em>Aufbau.</em></>}
            lede="Sobald Beteiligungen und Projekte vorgestellt werden, finden Sie diese hier."
          />
          <div className="info-grid">
            {['Unternehmen und Geschäftsfelder', 'Kompetenzen und Synergien im Verbund', 'Entwicklung der Plattform'].map((item) => (
              <Reveal key={item} className="info-card">
                <h3>{item}</h3>
                <p>Inhalte werden in einer späteren Phase ergänzt.</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
