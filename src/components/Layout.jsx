import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { contactEmail, legalLinks, visibleNavLinks } from '../data/site'
import ButtonLink from './ButtonLink'
import Logo from './Logo'

const currentYear = new Date().getFullYear()
const contactHref = `mailto:${contactEmail}`

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'auto', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

function CookieBanner() {
  const [visible, setVisible] = useState(
    () => !window.localStorage.getItem('nls-cookie-consent'),
  )

  if (!visible) return null

  const acceptEssential = () => {
    window.localStorage.setItem('nls-cookie-consent', 'essential')
    setVisible(false)
  }

  return (
    <div className="cookie" role="region" aria-label="Cookie-Hinweis">
      <p>
        Diese Website verwendet keine Tracking-Cookies. Es wird nur eine technisch notwendige
        Einstellung im Browser gespeichert. <Link to="/datenschutz">Datenschutzerklärung</Link>
      </p>
      <div className="cookie__actions">
        <button type="button" className="btn btn--primary btn--sm" onClick={acceptEssential}>
          Verstanden
        </button>
      </div>
    </div>
  )
}

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1081px)')
    const onChange = (event) => {
      if (event.matches) setMenuOpen(false)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const isGroupActive = (link) =>
    pathname === link.to || Boolean(link.children?.some((child) => pathname === child.to))

  return (
    <>
      <ScrollToTop />
      <a className="skip-link" href="#main">
        Zum Inhalt springen
      </a>

      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          <Logo onClick={() => setMenuOpen(false)} />

          <nav className="main-nav" aria-label="Hauptnavigation">
            {visibleNavLinks.map((link) => (
              <div className="nav-group" key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `nav-link${isActive || isGroupActive(link) ? ' is-active' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
                {link.children?.length ? (
                  <div className="nav-sublinks">
                    {link.children.map((child) => (
                      <NavLink
                        key={child.to}
                        to={child.to}
                        className={({ isActive }) => `nav-sublink${isActive ? ' is-active' : ''}`}
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            <a href={contactHref} className="nav-link">
              Kontakt
            </a>
          </nav>

          <div className="header-actions">
            <ButtonLink href={contactHref} size="sm">
              Kontakt
            </ButtonLink>
            <button
              type="button"
              className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-nav__links" aria-label="Mobile Navigation">
          {visibleNavLinks.map((link) => (
            <div className="mobile-nav__group" key={link.to}>
              <Link className="mobile-nav__primary" to={link.to} onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
              {link.children?.length ? (
                <div className="mobile-nav__sublinks">
                  {link.children.map((child) => (
                    <Link key={child.to} to={child.to} onClick={() => setMenuOpen(false)}>
                      {child.label}
                      <span>↳</span>
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
          <div className="mobile-nav__group">
            <a className="mobile-nav__primary" href={contactHref} onClick={() => setMenuOpen(false)}>
              Kontakt
            </a>
          </div>
        </nav>
        <div className="mobile-nav__meta">
          <span>New Life Solution</span>
        </div>
      </div>

      <main id="main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Logo />
              <p>
                New Life Solution verbindet Beteiligung mit aktiver Unternehmensentwicklung.
                Wirtschaftliche Stärke schafft die Grundlage für langfristige gesellschaftliche
                Wirkung.
              </p>
            </div>

            <div className="footer-col">
              <h4>Navigation</h4>
              <ul>
                {visibleNavLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                    {link.children?.length ? (
                      <ul className="footer-sublinks">
                        {link.children.map((child) => (
                          <li key={child.to}>
                            <Link to={child.to}>{child.label}</Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
                <li>
                  <Link to="/kontakt">Kontakt</Link>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Rechtliches</h4>
              <ul>
                {legalLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>Kontakt</h4>
              <ul>
                <li>
                  <span>Kronbichl 398</span>
                </li>
                <li>
                  <span>A-6232 Münster/Tirol</span>
                </li>
                <li>
                  <Link to="/kontakt">Kontaktseite</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© {currentYear} New Life Solution (in Gründung). Alle Rechte vorbehalten.</p>
            <div className="footer-bottom__links">
              {legalLinks.map((link) => (
                <Link key={link.to} to={link.to}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <CookieBanner />
    </>
  )
}
