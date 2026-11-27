import PageMeta from '../components/PageMeta'
import Reveal from '../components/Reveal'
import { contactLocations } from '../data/site'

export default function Contact() {
  return (
    <>
      <PageMeta
        title="Kontakt"
        description="Kontakt zu New Life Solution – Standorte und allgemeine Kontaktmöglichkeiten."
      />

      <section className="page-hero">
        <div className="container page-hero__grid">
          <div>
            <p className="eyebrow">Kontakt</p>
            <h1 className="display">
              Sprechen wir über das <em>nächste Kapitel.</em>
            </h1>
          </div>
          <div className="page-hero__aside">
            <p className="lede">
              Ob Unternehmen, Investment, Karriere oder eine gemeinsame Idee: Wir freuen uns auf
              den Austausch.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-locations">
            {contactLocations.map((loc) => (
              <Reveal key={loc.name} className="card contact-location">
                <h2 className="card__title">{loc.name}</h2>
                <address className="contact-address">
                  {loc.addressLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
                <p className="contact-mail">
                  <strong>E-Mail:</strong>{' '}
                  <a href={`mailto:${loc.email}`}>{loc.email}</a>
                </p>
                {loc.phone && (
                  <p className="contact-mail">
                    <strong>Telefon:</strong> {loc.phone}
                  </p>
                )}
              </Reveal>
            ))}
          </div>
          <p className="contact-note" style={{ marginTop: '1.5rem' }}>
            Angaben zu weiteren Standorten folgen.
          </p>
        </div>
      </section>
    </>
  )
}
