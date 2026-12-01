import { useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Loader } from './components/Loader'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { WhyChooseUs } from './pages/Choose-Us'
import { Products } from './pages/Products'
import { Services } from './pages/Services'
import { Gallery } from './pages/Gallery'
import { CTA } from './pages/CTA'
import { FAQs } from './pages/FAQs'
import { Contact } from './pages/Contact'

const pages = [
  { path: '/', el: <Home /> },
  { path: '/about', el: <About /> },
  { path: '/products', el: <Products /> },
  { path: '/services', el: <Services /> },
  { path: '/why-choose-us', el: <WhyChooseUs /> },
  { path: '/gallery', el: <Gallery /> },
  { path: '/cta', el: <CTA /> },
  { path: '/faqs', el: <FAQs /> },
  { path: '/contact', el: <Contact /> },
]

const Page = ({ path }) => {
  const Comp = pages.find((p) => p.path === path)?.el
  return <>{Comp || <Navigate to="/" replace />}</>
}

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const location = useLocation()

  return (
    <div className="min-h-screen text-ink">
      {!loaded ? (
        <Loader onComplete={() => setLoaded(true)} />
      ) : (
        <>
          <Header />
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="min-h-0"
            >
              <Routes>
                {pages.map((page) => (
                  <Route key={page.path} path={page.path} element={<Page path={page.path} />} />
                ))}
              </Routes>
            </motion.div>
          </AnimatePresence>
          <Footer />
        </>
      )}
    </div>
  )
}
