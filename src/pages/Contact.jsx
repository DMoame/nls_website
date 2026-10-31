import { useState } from 'react'
import PageMeta from '../components/PageMeta'
import { leadership } from '../data/leadership'

export default function Contact() {
  const [status, setStatus] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('name')
    const email = data.get('email')
    const topic = data.get('topic')
    const message = data.get('message')

    const subject = encodeURIComponent(`${topic} – Anfrage über nlsholding.eu`)
    const body = encodeURIComponent(
      `Name: ${name}\nE-Mail: ${email}\nAnliegen: ${topic}\n\n${message}`,
    )

    setStatus('Ihr E-Mail-Programm wird geöffnet. Vielen Dank für Ihre Nachricht.')
    window.location.href = `mailto:torsten.duerr@nlsholding.eu?subject=${subject}&body=${body}`
  }

  return (
    <>
      <PageMeta
        title="Kontakt"
        description="Kontakt zur NLS Holding: Sprechen Sie mit Torsten Dürr und Christopher Tapley über Beteiligungen, Zusammenarbeit oder Karriere."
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
              Ob Unternehmen, Investment, Karriere oder eine gemeinsame Idee: Wir freuen uns auf Ihre
              Nachricht und den persönlichen Austausch.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div>
            <div className="contact-cards">
              {leadership.map((person) => (
                <div className="contact-card" key={person.name}>
                  <h3>{person.name}</h3>
                  <span className="contact-card__role">{person.role}</span>
                  <a href={`mailto:${person.email}`}>{person.email}</a>
                </div>
              ))}
            </div>
            <p className="contact-note">
              Hauptsitz: Schweiz
              <br />
              Die vollständigen Anschrift- und Registerangaben werden im Impressum ergänzt.
            </p>
          </div>

          <div className="form-panel">
            <h2>Ihre Nachricht</h2>
            <p>
              Das Formular öffnet Ihr E-Mail-Programm. Es werden keine Daten an einen Server
              übertragen.
            </p>
            <form className="form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="email">E-Mail</label>
                  <input id="email" name="email" type="email" autoComplete="email" required />
                </div>
              </div>
              <div className="field">
                <label htmlFor="topic">Anliegen</label>
                <select id="topic" name="topic" defaultValue="Allgemeine Anfrage">
                  <option>Allgemeine Anfrage</option>
                  <option>Als Unternehmer</option>
                  <option>Investment</option>
                  <option>Karriere</option>
                  <option>Presse</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="message">Nachricht</label>
                <textarea id="message" name="message" required />
              </div>
              <div>
                <button type="submit" className="btn btn--primary">
                  Nachricht senden
                  <span className="btn__arrow" aria-hidden="true">
                    →
                  </span>
                </button>
                <p className="form-hint">
                  Mit dem Absenden öffnet sich Ihr E-Mail-Programm mit der vorbereiteten Nachricht.
                </p>
                <p className="form-status" role="status" aria-live="polite">
                  {status}
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
