import PageMeta from '../components/PageMeta'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { comparison, investmentArguments } from '../data/site'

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
              Aufbau einer langfristig wachsenden Unternehmensplattform.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Gründe"
            title={<>Warum in New Life Solution <em>investieren?</em></>}
            lede="Aktiver Wertaufbau, Diversifikation und mehrere Wachstumspfade innerhalb einer gemeinsamen Plattform."
          />
          <div className="argument-grid">
            {investmentArguments.map((argument, index) => (
              <Reveal key={argument.number} className="argument" delay={index * 80}>
                <span className="argument__num">{argument.number}</span>
                <h3>{argument.title}</h3>
                <p>{argument.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            eyebrow="Vergleich"
            title={<>New Life Solution statt <em>Einzelinvestment.</em></>}
            lede="Die Holding schafft zusätzliche Möglichkeiten gegenüber einem direkten Investment in ein Einzelunternehmen."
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
