import ButtonLink from '../components/ButtonLink'
import PageMeta from '../components/PageMeta'

export default function NotFound() {
  return (
    <>
      <PageMeta title="Seite nicht gefunden" description="Diese Seite existiert nicht." />

      <section className="notfound">
        <div className="container">
          <p className="notfound__code">404</p>
          <h1 className="section-title">Diese Seite haben wir nicht gefunden.</h1>
          <p>
            Vielleicht hat sich der Link verändert oder die Seite ist noch nicht veröffentlicht.
            Kehren Sie zur Startseite zurück oder nehmen Sie Kontakt mit uns auf.
          </p>
          <div className="coming__actions">
            <ButtonLink to="/">Zur Startseite</ButtonLink>
            <ButtonLink to="/kontakt" variant="ghost">
              Kontakt
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
