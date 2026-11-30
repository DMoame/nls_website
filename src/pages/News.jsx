import PageMeta from '../components/PageMeta'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'

export default function News() {
  return (
    <>
      <PageMeta
        title="News"
        description="Neuigkeiten und Einblicke von New Life Solution – folgen in einer späteren Phase."
      />

      <section className="page-hero">
        <div className="container page-hero__grid">
          <div>
            <p className="eyebrow">News</p>
            <h1 className="display">
              Einblicke in den Aufbau der <em>Gruppe.</em>
            </h1>
          </div>
          <div className="page-hero__aside">
            <p className="lede">
              Neuigkeiten, Hintergründe und Perspektiven folgen in einer späteren Phase.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="In Vorbereitung"
            title={<>News folgen <em>bald.</em></>}
            lede="Der Newsbereich wird nach dem operativen Start ausgebaut."
          />
          <div className="info-grid">
            {['Entwicklung von New Life Solution und der Unternehmen', 'Menschen und Verantwortung', 'Gesellschaftliche Wirkung'].map((item) => (
              <Reveal key={item} className="info-card">
                <h3>{item}</h3>
                <p>Beiträge werden hier veröffentlicht, sobald verfügbar.</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
