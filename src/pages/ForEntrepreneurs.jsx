import ButtonLink from '../components/ButtonLink'
import CtaBand from '../components/CtaBand'
import PageMeta from '../components/PageMeta'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { founderChallenges, principle, support } from '../data/site'

export default function ForEntrepreneurs() {
  return (
    <>
      <PageMeta
        title="Für Unternehmer"
        description="Die NLS Group gibt Gründern Zugang zu Kompetenzen und Strukturen, die sie alleine erst mühsam aufbauen müssten."
      />

      <section className="page-hero">
        <div className="container page-hero__grid">
          <div>
            <p className="eyebrow">Für Unternehmer</p>
            <h1 className="display">
              Sie bauen das Unternehmen. <em>Wir bauen das Drumherum.</em>
            </h1>
          </div>
          <div className="page-hero__aside">
            <p className="lede">
              Die NLS Group gibt Gründern Zugang zu Kompetenzen und Strukturen, die sie alleine erst
              mühsam aufbauen müssten – und schafft Raum für das, was wirklich zählt.
            </p>
            <ButtonLink to="/kontakt" variant="ghost">
              Gespräch anfragen
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Die Realität"
            title={
              <>
                Was Gründer alles <em>gleichzeitig</em> lösen müssen.
              </>
            }
            lede="Gründer müssen Kompetenzen aufbauen, die mit ihrer ursprünglichen Idee oft wenig zu tun haben. Genau hier setzt die NLS Group an."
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

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            eyebrow="Die Infrastruktur"
            title={
              <>
                Zugang zu dem, was Unternehmen <em>wirklich brauchen.</em>
              </>
            }
            lede="Die NLS Holding bündelt zentrale Kompetenzen und stellt sie den Unternehmen der Gruppe zur Verfügung."
          />
          <div className="support-grid">
            {support.map((item, index) => (
              <Reveal key={item.title} className="support-card" delay={index * 70}>
                <span className="support-card__num">{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sage">
        <div className="container">
          <SectionHead
            eyebrow="Zusammenarbeit"
            title={
              <>
                Gemeinsam aus einem Unternehmen eine <em>Perspektive</em> machen.
              </>
            }
            lede="Jede Zusammenarbeit beginnt mit dem Kennenlernen. Danach folgen die Schritte, die aus einer Idee eine langfristige Entwicklung machen."
          />
          <div className="process">
            {principle.map((step, index) => (
              <Reveal key={step.number} className="process-step" delay={index * 100}>
                <span className="process-step__num">{step.number}</span>
                <h3>{step.title}</h3>
                <p>
                  {index === 0
                    ? 'Wir lernen das Unternehmen, die Menschen und die Idee dahinter kennen.'
                    : null}
                  {index === 1
                    ? 'Gemeinsam entwickeln wir Strukturen, Kompetenzen und die nächsten Schritte.'
                    : null}
                  {index === 2
                    ? 'Die Gruppe wächst – durch neue Unternehmen, neue Geschäftsfelder und geteiltes Wissen.'
                    : null}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">Der Unterschied</p>
            <h2 className="section-title">
              Einzelkämpfer oder <em>Teil eines Netzwerks?</em>
            </h2>
            <div className="about-lead">
              <p>
                Ein Unternehmen innerhalb einer Gruppe hat Zugang zu Erfahrungen, Menschen und
                Ressourcen anderer Unternehmen. Das verkürzt Wege, vermeidet Doppelstrukturen und
                schafft Möglichkeiten, die ein einzelnes Unternehmen alleine nicht hätte.
              </p>
              <p>
                Gleichzeitig bleibt unternehmerische Verantwortung dort, wo sie hingehört: bei den
                Menschen, die das Geschäft führen und gestalten.
              </p>
            </div>
            <p className="home-link-row">
              <ButtonLink to="/ansatz" variant="ghost">
                Mehr zum Ansatz
              </ButtonLink>
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="card contact-callout">
              <span className="card__number">Direkter Kontakt</span>
              <h3 className="card__title">Sprechen wir über Ihr Unternehmen.</h3>
              <p className="card__text">
                Torsten Dürr, Group Chief Executive Officer und CFO, ist Ihr Ansprechpartner für
                Unternehmensbeteiligungen und die Zusammenarbeit mit der NLS Group.
              </p>
              <p className="home-link-row">
                <a className="text-link" href="mailto:torsten.duerr@nlsholding.eu">
                  torsten.duerr@nlsholding.eu
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Das nächste Kapitel beginnt mit einem Gespräch."
        text="Erzählen Sie uns von Ihrem Unternehmen, Ihren Zielen und dem, was Sie als Nächstes erreichen wollen."
        primary={{ label: 'Kontakt aufnehmen', to: '/kontakt' }}
        secondary={{ label: 'Über uns', to: '/ueber-uns' }}
      />
    </>
  )
}
