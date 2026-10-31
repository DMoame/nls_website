import ButtonLink from '../components/ButtonLink'
import PageMeta from '../components/PageMeta'

export default function ComingSoon({ data }) {
  return (
    <>
      <PageMeta title={data.eyebrow} description={data.text} />

      <section className="coming">
        <div className="container coming__inner">
          <span className="coming__badge">In Vorbereitung</span>
          <p className="eyebrow">{data.eyebrow}</p>
          <h1>{data.title}</h1>
          <p className="coming__text">{data.text}</p>

          <ul className="coming__points">
            {data.points.map((point, index) => (
              <li key={point}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {point}
              </li>
            ))}
          </ul>

          <div className="coming__actions">
            <ButtonLink to="/kontakt">Kontakt aufnehmen</ButtonLink>
            <ButtonLink to="/" variant="ghost">
              Zur Startseite
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
