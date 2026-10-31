import ButtonLink from '../components/ButtonLink'
import CtaBand from '../components/CtaBand'
import PageMeta from '../components/PageMeta'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { leadership } from '../data/leadership'

export default function Team() {
  return (
    <>
      <PageMeta
        title="Führungsteam"
        description="Das Führungsteam der NLS Holding: Torsten Dürr, Group CEO und CFO, und Christopher Tapley, Group CMO und GM Schweiz."
      />

      <section className="page-hero">
        <div className="container page-hero__grid">
          <div>
            <p className="eyebrow">Führungsteam</p>
            <h1 className="display">
              Erfahrung, die <em>Verantwortung übernimmt.</em>
            </h1>
          </div>
          <div className="page-hero__aside">
            <p className="lede">
              Zwei Perspektiven, ein Anspruch: Unternehmen entwickeln, Menschen befähigen und
              langfristig Wirkung schaffen. Das Führungsteam der NLS Holding verbindet operative
              Erfahrung mit unternehmerischer Haltung.
            </p>
            <ButtonLink to="/karriere" variant="ghost">
              Karriere bei NLS
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Die Menschen"
            title={
              <>
                Zwei Perspektiven, <em>ein Anspruch.</em>
              </>
            }
            lede="Die NLS Holding wird von Menschen geführt, die Unternehmen aus unterschiedlichen Perspektiven kennen – operativ, finanziell und international."
          />

          {leadership.map((person, index) => (
            <Reveal key={person.name}>
              <article className="profile">
                <div className="profile__media">
                  <img
                    className="profile__img"
                    src={person.image}
                    alt={person.imageAlt}
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                </div>
                <div>
                  <h2 className="profile__name">{person.name}</h2>
                  <span className="profile__role">{person.role}</span>
                  <div className="profile__bio">
                    {person.bio.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="profile__meta">
                    <div>
                      <h4>Schwerpunkte</h4>
                      <div className="tag-row">
                        {person.focus.map((focus) => (
                          <span className="tag" key={focus}>
                            {focus}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4>Sprachen</h4>
                      <p>{person.languages}</p>
                      <h4 className="profile__meta-sub">Herkunft</h4>
                      <p>{person.nationality}</p>
                    </div>
                  </div>
                  <p className="profile__email">
                    <a className="text-link" href={`mailto:${person.email}`}>
                      {person.email}
                    </a>
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--forest">
        <div className="container purpose-grid">
          <Reveal>
            <p className="eyebrow">Zusammenarbeit</p>
            <h2 className="section-title">
              Führung, die <em>Menschen mitnimmt.</em>
            </h2>
            <p className="lede">
              Die NLS Group ist Purpose Driven. Wir wollen erfolgreich sein, um möglichst nachhaltig
              eine positive gesellschaftliche Wirkung zu erzielen. Dafür braucht es Führung, die
              Verantwortung übernimmt und andere befähigt.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="purpose-note">
              <p>
                Unsere Führung verbindet unternehmerische Entscheidungen mit der Entwicklung von
                Menschen. Wir setzen auf Stärken, klare Verantwortung und die Bereitschaft, gemeinsam
                zu lernen.
              </p>
              <p>
                Wenn Sie Teil dieser Gruppe werden wollen, freuen wir uns auf Ihre Nachricht.
              </p>
              <p className="purpose-actions">
                <ButtonLink
                  href="mailto:torsten.duerr@nlsholding.eu?subject=Initiativbewerbung"
                  variant="light"
                >
                  Initiativ bewerben
                </ButtonLink>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Lernen Sie uns kennen."
        text="Für Fragen zur NLS Holding, zu Beteiligungen oder zur Zusammenarbeit stehen wir Ihnen gerne zur Verfügung."
        primary={{ label: 'Kontakt aufnehmen', to: '/kontakt' }}
        secondary={{ label: 'Über uns', to: '/ueber-uns' }}
      />
    </>
  )
}
