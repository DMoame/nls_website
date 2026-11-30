import { Link } from 'react-router-dom'
import ButtonLink from '../components/ButtonLink'
import PageMeta from '../components/PageMeta'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { principle, visibleHomeSummaries } from '../data/site'

export default function Home() {
  return (
    <>
      <PageMeta
        title="New Life Solution"
        description="New Life Solution verbindet Beteiligung mit aktiver Unternehmensentwicklung. Wirtschaftliche Stärke schafft langfristige gesellschaftliche Wirkung."
      />

      <section className="hero hero--compact">
        <div className="container hero__grid hero__grid--simple">
          <div>
            <p className="eyebrow">New Life Solution · Purpose Driven</p>
            <h1 className="display hero__title">
              Unternehmen entwickeln.
              <br />
              <em>Menschen stärken.</em>
              <br />
              Wirkung schaffen.
            </h1>
            <p className="lede">
              New Life Solution verbindet Beteiligung mit aktiver Unternehmensentwicklung. So
              entsteht eine Plattform, in der Unternehmen, Menschen und gesellschaftliche
              Verantwortung zusammenwirken.
            </p>
            <div className="hero__actions">
              <ButtonLink to="/ueber-uns">Über uns</ButtonLink>
              <ButtonLink to="/kontakt" variant="ghost">
                Kontakt
              </ButtonLink>
            </div>
          </div>

          <div className="hero__panel">
            <div className="orbit-card orbit-card--simple">
              <span className="orbit-card__label">Das Prinzip</span>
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
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <SectionHead
            eyebrow="Überblick"
            title={
              <>
                Die wichtigsten Bereiche im <em>Überblick.</em>
              </>
            }
            lede="Kurze Zusammenfassungen der Hauptseiten – für einen schnellen Einstieg. Details finden Sie auf den jeweiligen Seiten."
          />
          <div className="summary-grid">
            {visibleHomeSummaries.map((item, index) => (
              <Reveal key={item.to} className="summary-card" delay={index * 60}>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
                <p className="home-link-row">
                  <Link to={item.to} className="text-link">
                    Zur Seite
                  </Link>
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
