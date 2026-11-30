import ButtonLink from '../components/ButtonLink'
import PageMeta from '../components/PageMeta'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import {
  comparison,
  portfolioPreviewItems,
  portfolioPreviewLink,
  showPortfolioOnInvestments,
} from '../data/site'

export default function Investments() {
  return (
    <>
      <PageMeta
        title="Investments"
        description="Warum mit uns: Beteiligung am Aufbau einer langfristig wachsenden Unternehmensplattform."
      />

      <section className="page-hero">
        <div className="container page-hero__grid">
          <div>
            <p className="eyebrow">Investments</p>
            <h1 className="display">
              Warum <em>mit uns?</em>
            </h1>
          </div>
          <div className="page-hero__aside">
            <p className="lede">
              Ein Investment ermöglicht nicht nur die Beteiligung an einem Unternehmen, sondern am
              Aufbau einer langfristig wachsenden Unternehmensplattform. Aktiver Wertaufbau,
              Diversifikation und mehrere Wachstumspfade entstehen innerhalb einer gemeinsamen
              Plattform.
            </p>
          </div>
        </div>
      </section>

      {showPortfolioOnInvestments ? (
        <section className="section" id="portfolio">
          <div className="container">
            <SectionHead
              eyebrow="Portfolio"
              title={
                <>
                  Unternehmen, die gemeinsam <em>mehr erreichen.</em>
                </>
              }
              lede="Portfolio im Aufbau. Ein Einblick in Unternehmen und Geschäftsfelder der Gruppe. Weitere Inhalte folgen, sobald die operative Phase gestartet ist."
            />
            <div className="info-grid">
              {portfolioPreviewItems.map((item) => (
                <Reveal key={item} className="info-card">
                  <h3>{item}</h3>
                  <p>Inhalte werden in einer späteren Phase ergänzt.</p>
                </Reveal>
              ))}
            </div>
            <ButtonLink to={portfolioPreviewLink.to} variant="ghost">
              {portfolioPreviewLink.label}
            </ButtonLink>
          </div>
        </section>
      ) : null}

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            eyebrow="Vergleich"
            title={<>New Life Solution statt <em>Einzelinvestment.</em></>}
            lede="New Life Solution schafft zusätzliche Möglichkeiten gegenüber einem direkten Investment in ein Einzelunternehmen."
          />
          <Reveal className="table-panel">
            <div className="table-wrap">
              <table className="compare-table">
                <caption>Vergleich: Einzelinvestment und New Life Solution</caption>
                <thead>
                  <tr>
                    <th scope="col">Einzelinvestment</th>
                    <th scope="col">New Life Solution</th>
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
        </div>
      </section>
    </>
  )
}
