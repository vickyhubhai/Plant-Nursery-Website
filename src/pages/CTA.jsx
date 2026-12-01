import { motion } from 'framer-motion'
import { PrimaryButton, Button } from '../components/Button'
import { Link } from 'react-router-dom'
import { Leaf } from 'lucide-react'

export const CTA = () => {
  return (
    <section id="cta" className="relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/326311/pexels-photo-326311.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Botanical background"
          className="w-full h-full object-cover opacity-40"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-forest-900/85" />
      </div>

      <div className="container-premium relative z-10 section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 text-gold text-xs font-bold tracking-wider uppercase border border-gold/30 mb-6">
            <Leaf className="w-3 h-3 fill-current" />
            New Season Collection
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tighter leading-[1.05] text-white mb-6 text-balance">
            Make Room for a Little More Green.
          </h2>
          <p className="text-lg text-sage-100/90 leading-relaxed mb-10">
            Start your journey towards a greener, fresher and more beautiful
            space.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <PrimaryButton asChild>
              <Link to="/products">Explore Plants</Link>
            </PrimaryButton>
            <Button variant="ghost" size="lg" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

