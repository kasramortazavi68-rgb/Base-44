import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import FloatingBuy from './components/FloatingBuy'
import AskRail from './components/AskRail'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import Incoming from './pages/Incoming'
import ProductDetail from './pages/ProductDetail'
import Brands from './pages/Brands'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import { useCopy } from './i18n/ui'

export default function App() {
  const t = useCopy()

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <ScrollProgress />
      <Cursor />
      <ScrollToTop />
      <Header />
      <FloatingBuy />
      <AskRail />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/incoming" element={<Incoming />} />
          <Route path="/catalog/:slug" element={<ProductDetail />} />
          <Route path="/brands" element={<Brands />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
