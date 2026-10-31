import ButtonLink from '../components/ButtonLink'
import CtaBand from '../components/CtaBand'
import PageMeta from '../components/PageMeta'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { employeeBenefits, employerTraits, values } from '../data/site'

export default function Careers() {
  return (
    <>
      <PageMeta
        title="Karriere"
        description="Arbeiten in einer Purpose-Driven Unternehmensgruppe: Die NLS Holding schafft Entwicklung, Verantwortung und Beteiligung."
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
              Die NLS Holding schafft ein Arbeitsumfeld, das Menschen Entwicklung, Verantwortung und
              Beteiligung ermöglicht – in einer Unternehmensgruppe, die wirtschaftlichen Erfolg und
              gesellschaftliche Wirkung verbindet.
            </p>
            <ButtonLink href="mailto:torsten.duerr@nlsholding.eu?subject=Initiativbewerbung" variant="ghost">
              Initiativ bewerben
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Die NLS Holding als Arbeitgeber"
            title={
              <>
                Entwicklung, Verantwortung und <em>Beteiligung.</em>
              </>
            }
            lede="Wir suchen Menschen, die mitdenken, Verantwortung übernehmen und Teil einer Purpose-Driven Unternehmensgruppe sein wollen."
          />
          <Reveal>
            <div className="pill-row career-traits">
              {employerTraits.map((trait) => (
                <span className="pill" key={trait}>
                  {trait}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">Warum NLS?</p>
            <h2 className="section-title">
              Eine Gruppe, die <em>Möglichkeiten mobilisiert.</em>
            </h2>
            <p className="strength-quote">
              Eine einzelne Firma hat ihre eigenen Mitarbeitenden. Eine Unternehmensgruppe aber kann{' '}
              <em>Fähigkeiten mobilisieren.</em>
            </p>
            <p className="lede">
              Gruppenübergreifende Flexibilität schafft Vorteile für Unternehmen und Mitarbeitende.
              Wissen wird geteilt, Aufgaben werden vielfältiger und Entwicklung wird greifbar.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="benefit-card career-benefits">
              <h4>Was die Gruppe ermöglicht</h4>
              <ul className="arrow-list">
                {employeeBenefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--sage">
        <div className="container">
          <SectionHead
            eyebrow="Haltung"
            title={
              <>
                Werte, die wir <em>gemeinsam leben.</em>
              </>
            }
            lede="Wir wollen wirtschaftlich erfolgreich sein, um eine positive gesellschaftliche Wirkung zu erzielen. Dafür braucht es Menschen, die unsere Werte teilen."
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

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Offene Stellen"
            title={
              <>
                Der nächste Schritt <em>beginnt hier.</em>
              </>
            }
            lede="Offene Stellen werden in der zweiten Phase veröffentlicht. Wenn Sie Teil der NLS Group werden wollen, freuen wir uns über Ihre Initiativbewerbung."
          />
          <Reveal className="card vacancy">
            <span className="card__number">In Vorbereitung</span>
            <h3 className="card__title">Aktuell keine offenen Stellen</h3>
            <p className="card__text">
              Auch ohne ausgeschriebene Position lohnt sich der Austausch. Erzählen Sie uns, was Sie
              können und wo Sie die Gruppe voranbringen wollen.
            </p>
            <p className="home-link-row">
              <a
                className="text-link"
                href="mailto:torsten.duerr@nlsholding.eu?subject=Initiativbewerbung"
              >
                Initiativbewerbung senden
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Teil einer Gruppe werden, die etwas bewirken will."
        text="Wir freuen uns auf Menschen, die Verantwortung übernehmen und gemeinsam mit uns wachsen wollen."
        primary={{ label: 'Kontakt aufnehmen', to: '/kontakt' }}
        secondary={{ label: 'Zum Team', to: '/team' }}
      />
    </>
  )
}
