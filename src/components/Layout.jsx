import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { legalLinks, navLinks, teaserLinks } from '../data/site'
import ButtonLink from './ButtonLink'
import Logo from './Logo'

const currentYear = new Date().getFullYear()

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

function CookieBanner() {
  const [visible, setVisible] = useState(
    () => !window.localStorage.getItem('nls-cookie-consent'),
  )

  if (!visible) return null

  const accept = () => {
    window.localStorage.setItem('nls-cookie-consent', 'essential')
    setVisible(false)
  }

  return (
    <div className="cookie" role="region" aria-label="Cookie-Hinweis">
      <p>
        Wir verwenden ausschließlich technisch notwendige Cookies. Mehr dazu in der{' '}
        <Link to="/datenschutz">Datenschutzerklärung</Link>.
      </p>
      <button type="button" className="btn btn--primary btn--sm" onClick={accept}>
        Verstanden
      </button>
    </div>
  )
}

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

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
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <ButtonLink to="/kontakt" size="sm">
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
          {[...navLinks, { label: 'Kontakt', to: '/kontakt' }].map((link, index) => (
            <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)}>
              {link.label}
              <span>{String(index + 1).padStart(2, '0')}</span>
            </Link>
          ))}
        </nav>
        <div className="mobile-nav__meta">
          <span>NLS Holding · New Life Solution by Vaterhaus</span>
          <a href="mailto:torsten.duerr@nlsholding.eu">torsten.duerr@nlsholding.eu</a>
          <a href="mailto:christopher.tapley@nlsholding.eu">christopher.tapley@nlsholding.eu</a>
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
                Die NLS Holding verbindet Beteiligung mit aktiver Unternehmensentwicklung.
                Wirtschaftliche Stärke schafft die Grundlage für langfristige gesellschaftliche
                Wirkung.
              </p>
            </div>

            <div className="footer-col">
              <h4>Navigation</h4>
              <ul>
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
                <li>
                  <Link to="/kontakt">Kontakt</Link>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>NLS Group</h4>
              <ul>
                {teaserLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
                <li>
                  <Link to="/ueber-uns">Über uns</Link>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Kontakt</h4>
              <ul>
                <li>
                  <a href="mailto:torsten.duerr@nlsholding.eu">Torsten Dürr</a>
                </li>
                <li>
                  <a href="mailto:christopher.tapley@nlsholding.eu">Christopher Tapley</a>
                </li>
                <li>
                  <span>Hauptsitz: Schweiz</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© {currentYear} NLS Holding. Alle Rechte vorbehalten.</p>
            <div className="footer-bottom__links">
              {legalLinks.map((link) => (
                <Link key={link.to} to={link.to}>
                  {link.label}
                </Link>
              ))}
              <Link to="/investments">Investments</Link>
              <Link to="/news">News</Link>
            </div>
          </div>
        </div>
      </footer>

      <CookieBanner />
    </>
  )
}
