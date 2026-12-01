import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu,
  X,
  Leaf,
} from 'lucide-react'

const links = [
  { name: 'Home', to: '/' },
  { name: 'About', to: '/about' },
  { name: 'Products', to: '/products' },
  { name: 'Services', to: '/services' },
  { name: 'Why Choose Us', to: '/why-choose-us' },
  { name: 'Gallery', to: '/gallery' },
  { name: 'FAQs', to: '/faqs' },
  { name: 'Contact', to: '/contact' },
]

export const Header = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const headerRef = useRef(null)

  useEffect(() => {
    const onScroll = () =>
      setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (to) => location.pathname === to || to === '/'

  const navLinks = (
    <nav className="hidden lg:flex items-center gap-8">
      {links.map((link) => (
        <Link
          key={link.name}
          to={link.to}
          className={`text-sm font-medium transition-colors ${
            isActive(link.to)
              ? 'text-forest-500'
              : 'text-ink/70 hover:text-forest-500'
          }`}
          onClick={() => setOpen(false)}
        >
          {link.name}
        </Link>
      ))}
      <Link
        to="/products"
        className="px-4 py-2 text-sm font-medium text-ink border border-ink/20 hover:bg-forest-500 hover:text-white transition-colors"
      >
        Shop Plants
      </Link>
    </nav>
  )

  const mobileLinks = (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="lg:hidden absolute inset-0 z-40 bg-forest-900 flex flex-col items-center justify-center gap-6 p-12 text-center"
        >
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              className="text-2xl font-serif font-semibold text-cream hover:text-gold transition-colors block"
              onClick={() => setOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/products"
            className="px-6 py-3 text-lg font-sans font-medium text-ink bg-gold hover:bg-[#b88f4e] transition-colors block w-full text-center rounded-none"
            onClick={() => setOpen(false)}
          >
            Shop Plants
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(245,243,234,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled
          ? '1px solid rgba(24,61,43,0.08)'
          : 'none',
      }}
    >
      <div className="container-premium relative z-10">
        <div className="flex items-center justify-between h-20 sm:h-24 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex items-center gap-2 text-forest-500 font-serif text-2xl font-black tracking-tighter hover:none"
            onClick={() => setOpen(false)}
          >
            <Leaf className="w-6 h-6" />
            <span className="italic">Verdant<span className="text-ink">&amp;</span> Co.</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks}
          </div>

          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 text-ink hover:text-forest-500 focus:outline-none"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      {mobileLinks}
    </header>
  )
}

export const ScrollIndicator = () => {
  return (
    <motion.div
      animate={{
        y: [0, 12, 0],
        opacity: [0.6, 1, 0.6],
      }}
      transition={{
        repeat: Infinity,
        duration: 2,
        ease: 'easeInOut',
      }}
      className="absolute left-1/2 bottom-8 -translate-x-1/2 flex flex-col items-center gap-1 text-ink/50 text-xs font-medium tracking-wider uppercase"
    >
      <span>Scroll</span>
      <div className="w-1 h-2 bg-forest-500 rounded-full" />
    </motion.div>
  )
}
