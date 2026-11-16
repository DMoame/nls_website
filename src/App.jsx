import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import About from './pages/About'
import Approach from './pages/Approach'
import Careers from './pages/Careers'
import Contact from './pages/Contact'
import ForEntrepreneurs from './pages/ForEntrepreneurs'
import Home from './pages/Home'
import Investments from './pages/Investments'
import LegalPage from './pages/LegalPage'
import News from './pages/News'
import NotFound from './pages/NotFound'
import Portfolio from './pages/Portfolio'

const base = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

export default function App() {
  return (
    <BrowserRouter basename={base}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="ueber-uns" element={<About />} />
          <Route path="ueber-uns/ansatz" element={<About section="anders" />} />
          <Route path="ueber-uns/prinzip" element={<About section="prinzip" />} />
          <Route path="ueber-uns/flexibilitaet" element={<About section="flexibilitaet" />} />
          <Route path="ueber-uns/vision" element={<About section="vision" />} />
          <Route path="ueber-uns/team" element={<About section="team" />} />
          <Route path="ansatz" element={<Approach />} />
          <Route path="fuer-unternehmer" element={<ForEntrepreneurs />} />
          <Route path="fuer-unternehmer/infrastruktur" element={<ForEntrepreneurs />} />
          <Route path="investments" element={<Investments />} />
          <Route path="investments/warum-mit-uns" element={<Investments />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="karriere" element={<Careers />} />
          <Route path="karriere/warum-bei-nls" element={<Careers />} />
          <Route path="karriere/offene-stellen" element={<Careers />} />
          <Route path="news" element={<News />} />
          <Route path="kontakt" element={<Contact />} />
          <Route path="impressum" element={<LegalPage slug="impressum" />} />
          <Route path="datenschutz" element={<LegalPage slug="datenschutz" />} />
          <Route path="agb" element={<LegalPage slug="agb" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
