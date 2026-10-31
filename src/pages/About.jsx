import ButtonLink from '../components/ButtonLink'
import CtaBand from '../components/CtaBand'
import PageMeta from '../components/PageMeta'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { dimensions, loop, purposePoints, values } from '../data/site'

export default function About() {
  return (
    <>
      <PageMeta
        title="Über uns"
        description="Die NLS Holding schafft ein System, in dem Unternehmen, Menschen und gesellschaftliche Verantwortung zusammenwirken."
      />

      <section className="page-hero">
        <div className="container page-hero__grid">
          <div>
            <p className="eyebrow">Über uns</p>
            <h1 className="display">
              Eine Idee mit <em>langfristiger Wirkung.</em>
            </h1>
          </div>
          <div className="page-hero__aside">
            <p className="lede">
              Wir bauen nicht einfach eine Holding auf. Wir schaffen ein System, in dem Unternehmen,
              Menschen und gesellschaftliche Verantwortung zusammenwirken.
            </p>
            <ButtonLink to="/ansatz" variant="ghost">
              Unser Ansatz
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">Die Idee</p>
            <h2 className="section-title">Mehr als die Summe einzelner Unternehmen.</h2>
            <div className="about-lead">
              <p>
                Die NLS Holding ist eine Unternehmensgruppe, die Beteiligung und Entwicklung
                zusammendenkt. Im Zentrum stehen Unternehmen, die weiterentwickelt werden, Menschen,
                die ihre Fähigkeiten einbringen können, und eine langfristige Perspektive, die
                wirtschaftlichen Erfolg mit gesellschaftlicher Verantwortung verbindet.
              </p>
              <p>
                Der Name NLS steht für <strong>New Life Solution by Vaterhaus</strong>. Der Verein
                Vaterhaus wurde 2024 gegründet und ist Ausgangspunkt des Purpose: Kinder, Jugendliche
                und hilfsbedürftige Menschen langfristig zu stärken und ihnen die Grundlage für ein
                selbstbestimmtes Leben zu geben.
              </p>
              <p>
                Wirtschaftliche Entwicklung, unternehmerische Chancen, die Entwicklung von Menschen,
                gesellschaftliche Verantwortung und eine langfristige Perspektive gehören für uns
                zusammen – nicht in getrennten Schubladen, sondern in einem gemeinsamen System.
              </p>
            </div>
            <p className="home-link-row">
              <a
                className="text-link"
                href="https://www.vaterhaus.at"
                target="_blank"
                rel="noreferrer"
              >
                Verein Vaterhaus
              </a>
            </p>
          </Reveal>

          <Reveal delay={120}>
            <ol className="dimensions">
              {dimensions.map((dimension, index) => (
                <li className="dimension" key={dimension}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{dimension}</h3>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section section--sage">
        <div className="container">
          <SectionHead
            eyebrow="Unsere Vision"
            title={
              <>
                Ein wachsendes Wirkungs- und <em>Wirtschaftssystem.</em>
              </>
            }
            lede="Mit wachsender wirtschaftlicher Stärke können mehr Unternehmen, Menschen und Projekte erreicht werden. So entsteht ein positiver Kreislauf."
          />
          <Reveal>
            <ol className="loop-list loop-list--light">
              {loop.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section section--forest">
        <div className="container purpose-grid">
          <Reveal>
            <p className="eyebrow">Purpose</p>
            <h2 className="section-title">
              Befähigung statt <em>kurzfristiger Hilfe.</em>
            </h2>
            <p className="lede">
              Kinder, Jugendliche und hilfsbedürftige Menschen langfristig stärken und ihnen die
              Grundlage für ein selbstbestimmtes Leben geben.
            </p>
            <ul className="loop-list purpose-points">
              {purposePoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <div className="purpose-note">
              <p>
                Der Purpose beginnt dort, wo wirtschaftliche Stabilität langfristige Wirkung
                ermöglicht. Wirtschaftlicher Erfolg ist für uns kein Selbstzweck – er schafft den
                Handlungsspielraum, um Menschen und Projekte nachhaltig zu unterstützen.
              </p>
              <p>
                Die NLS Group ist Purpose Driven: Wir wollen erfolgreich sein, um möglichst
                nachhaltig eine positive gesellschaftliche Wirkung zu erzielen.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Werte"
            title={
              <>
                Haltung, die im Alltag <em>sichtbar wird.</em>
              </>
            }
            lede="Unsere Werte beschreiben, wie wir miteinander arbeiten und welche Verantwortung wir für Unternehmen und Menschen übernehmen."
          />
          <div className="value-grid">
            {values.map((value, index) => (
              <Reveal key={value.title} className="value-item" delay={index * 80}>
                <span className="value-item__num">{String(index + 1).padStart(2, '0')}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <Reveal>
            <blockquote className="quote-block">
              <p>
                „Ich glaube, die Fähigkeit, Geld zu verdienen, ist eine Gabe Gottes. Ich halte es für
                meine Pflicht, Geld zu verdienen – und noch mehr Geld zu verdienen – und das Geld,
                das ich verdiene, zum Wohl meiner Mitmenschen einzusetzen.“
              </p>
              <cite>John D. Rockefeller</cite>
            </blockquote>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Die Menschen hinter der Idee."
        text="Lernen Sie das Führungsteam der NLS Holding kennen."
        primary={{ label: 'Zum Team', to: '/team' }}
        secondary={{ label: 'Kontakt', to: '/kontakt' }}
      />
    </>
  )
}
