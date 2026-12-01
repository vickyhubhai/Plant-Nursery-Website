import { Link } from 'react-router-dom'
import {
  Instagram,
  Facebook,
  Twitter,
  Mail,
  Phone,
} from 'lucide-react'

export const Footer = () => {
  const nav = [
    { name: 'Home', to: '/' },
    { name: 'About', to: '/about' },
    { name: 'Products', to: '/products' },
    { name: 'Services', to: '/services' },
    { name: 'Gallery', to: '/gallery' },
    { name: 'FAQs', to: '/faqs' },
    { name: 'Contact', to: '/contact' },
  ]

  const services = [
    'Plant Consultation',
    'Garden Design',
    'Indoor Plant Setup',
    'Plant Maintenance',
    'Landscaping',
    'Gardening Guidance',
  ]

  return (
    <footer className="bg-forest-900 text-cream pt-16 sm:pt-20 pb-8">
      <div className="container-premium">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-6 h-6 text-gold flex-shrink-0">🌿</span>
              <span className="font-serif text-2xl font-black tracking-tighter italic text-white">
                Verdant<span className="text-gold">&amp;</span> Co.
              </span>
            </div>
            <p className="text-sage-100/80 text-sm leading-relaxed max-w-xs">
              A premium botanical nursery dedicated to thoughtful plant
              selections, sustainable growing, and greener living spaces.
            </p>
            <div className="flex gap-4 mt-8">
              {[Instagram, Facebook, Twitter].map((Icon) => (
                <button
                  key={Icon.displayName}
                  type="button"
                  className="w-8 h-8 rounded-none border border-sage-200/40 flex items-center justify-center text-sage-200 hover:text-gold hover:border-gold transition-colors"
                  aria-label={Icon.displayName}
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-white font-serif text-xl font-semibold mb-6 tracking-tight">Quick Navigation</h3>
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.to}
                    className="text-sage-200/80 text-sm hover:text-gold transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-white font-serif text-xl font-semibold mb-6 tracking-tight">Our Services</h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <span className="text-sage-200/80 text-sm">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-white font-serif text-xl font-semibold mb-6 tracking-tight">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sage-200/80 text-sm">
                <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                <span>hello@verdantco.com</span>
              </li>
              <li className="flex items-start gap-3 text-sage-200/80 text-sm">
                <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Enquire via Contact page</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-sage-200/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sage-200/60 text-xs sm:text-sm">
            Verdant &amp; Co. — Premium Plant Nursery. All rights reserved.
          </p>
          <p className="text-sage-200/60 text-xs sm:text-sm">
            Developed by Vicky &amp; Laxman · Batch 2 · Mentor: Vidhi Patel
          </p>
        </div>
      </div>
    </footer>
  )
}
