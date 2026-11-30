import { useState } from 'react'
import PageMeta from '../components/PageMeta'
import Reveal from '../components/Reveal'
import { contactEmail, contactLocations } from '../data/site'

export default function Contact() {
  const [form, setForm] = useState({ email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setSent(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const subject = encodeURIComponent(form.subject)
    const body = encodeURIComponent(`Von: ${form.email}\n\n${form.message}`)
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <>
      <PageMeta
        title="Kontakt"
        description="Kontakt zu New Life Solution – Standorte und direkte Nachricht an Torsten Dürr."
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
          <div className="contact-layout">
            <div>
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
              <p className="contact-note">
                Weitere Standorte: [Standort 2] – Angaben sind Platzhalter und werden ergänzt.
              </p>
            </div>

            <Reveal className="form-panel">
              <h2>Nachricht schreiben</h2>
              <p>
                Das Formular öffnet Ihr Mailprogramm mit einer vorbereiteten E-Mail an Torsten
                Dürr.
              </p>
              <form className="form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="contact-email">Ihre E-Mail</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-subject">Betreff</label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="contact-message">Nachricht</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={6}
                    required
                  />
                </div>
                <button type="submit" className="btn btn--primary">
                  Senden
                </button>
                {sent && (
                  <p className="form-status" role="status">
                    Ihr Mailprogramm sollte geöffnet worden sein. Bitte senden Sie die vorbereitete
                    E-Mail dort ab.
                  </p>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
