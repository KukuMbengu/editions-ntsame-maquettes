// Routes communes. Le routage par « # » permet l'hébergement statique sur GitHub Pages.
import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { CartProvider } from './lib/cart'
import { Layout, Home } from './theme'
import * as P from './pages/pages'

function Haut() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return }
    setTimeout(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'smooth' }), 60)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <CartProvider>
      <HashRouter>
        <Haut />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalogue" element={<P.Catalogue />} />
            <Route path="/catalogue/:slug" element={<P.RayonPage />} />
            <Route path="/livre/:slug" element={<P.LivrePage />} />
            <Route path="/nouveautes" element={<P.Nouveautes />} />
            <Route path="/education" element={<P.Education />} />
            <Route path="/verifier-un-manuel" element={<P.Verifier />} />
            <Route path="/auteurs" element={<P.Auteurs />} />
            <Route path="/etre-edite" element={<P.EtreEdite />} />
            <Route path="/maison" element={<P.Maison />} />
            <Route path="/ou-acheter" element={<P.OuAcheter />} />
            <Route path="/salon-du-livre-jeunesse" element={<P.Salon />} />
            <Route path="/actualites" element={<P.Actualites />} />
            <Route path="/actualites/:slug" element={<P.Article />} />
            <Route path="/contact" element={<P.Contact />} />
            <Route path="/panier" element={<P.Panier />} />
            <Route path="*" element={<P.Introuvable />} />
          </Routes>
        </Layout>
      </HashRouter>
    </CartProvider>
  )
}
