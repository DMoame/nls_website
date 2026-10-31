import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import About from './pages/About'
import Approach from './pages/Approach'
import Careers from './pages/Careers'
import ComingSoon from './pages/ComingSoon'
import Contact from './pages/Contact'
import ForEntrepreneurs from './pages/ForEntrepreneurs'
import Home from './pages/Home'
import LegalPage from './pages/LegalPage'
import NotFound from './pages/NotFound'
import Team from './pages/Team'
import { comingSoon } from './data/site'

const base = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

export default function App() {
  return (
    <BrowserRouter basename={base}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="ueber-uns" element={<About />} />
          <Route path="ansatz" element={<Approach />} />
          <Route path="fuer-unternehmer" element={<ForEntrepreneurs />} />
          <Route path="karriere" element={<Careers />} />
          <Route path="team" element={<Team />} />
          <Route path="kontakt" element={<Contact />} />
          <Route path="investments" element={<ComingSoon data={comingSoon.investments} />} />
          <Route path="portfolio" element={<ComingSoon data={comingSoon.portfolio} />} />
          <Route path="news" element={<ComingSoon data={comingSoon.news} />} />
          <Route path="impressum" element={<LegalPage slug="impressum" />} />
          <Route path="datenschutz" element={<LegalPage slug="datenschutz" />} />
          <Route path="agb" element={<LegalPage slug="agb" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
