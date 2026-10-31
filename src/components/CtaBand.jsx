import ButtonLink from './ButtonLink'
import Reveal from './Reveal'

export default function CtaBand({ eyebrow = 'Nächster Schritt', title, text, primary, secondary }) {
  return (
    <section className="section section--tight">
      <div className="container">
        <Reveal className="cta-band">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2>{title}</h2>
            {text ? <p>{text}</p> : null}
          </div>
          <div className="cta-band__actions">
            {primary ? (
              <ButtonLink to={primary.to} href={primary.href} variant="light">
                {primary.label}
              </ButtonLink>
            ) : null}
            {secondary ? (
              <ButtonLink to={secondary.to} href={secondary.href} variant="ghost" className="on-dark">
                {secondary.label}
              </ButtonLink>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
