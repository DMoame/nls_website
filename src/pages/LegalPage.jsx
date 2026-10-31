import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { legalLinks, legalPages } from '../data/site'

export default function LegalPage({ slug }) {
  const page = legalPages[slug]

  return (
    <>
      <PageMeta title={page.title} description={page.intro} />

      <section className="page-hero page-hero--compact">
        <div className="container">
          <p className="eyebrow">Rechtliches</p>
          <h1 className="display">{page.title}</h1>
          <p className="lede page-hero__lede">{page.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container legal-layout">
          <nav className="legal-nav" aria-label="Rechtliche Informationen">
            {legalLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={link.to === `/${slug}` ? 'is-active' : ''}
                aria-current={link.to === `/${slug}` ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="legal-body">
            <div className="draft-note">
              Entwurf: Dieser Text ist ein Platzhalter und muss vor der Veröffentlichung rechtlich
              geprüft und durch die tatsächlichen Angaben ersetzt werden.
            </div>

            {page.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
