import { motion } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { PrimaryButton, Button } from '../components/Button'
import { ThreeDPlant } from '../components/ThreeDPlant'
import { ScrollIndicator } from '../components/Header'
import { Leaf } from 'lucide-react'

export const Home = () => {
  const labels = [
    { text: 'Monstera', x: '12%', y: '28%' },
    { text: 'Snake Plant', x: '78%', y: '34%' },
    { text: 'Fiddle-Leaf Fig', x: '20%', y: '62%' },
    { text: 'Succulents', x: '82%', y: '58%' },
  ]

  const heroRef = useRef(null)

  return (
    <section ref={heroRef} id="home" className="relative min-h-screen w-full bg-cream overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.pexels.com/photos/326311/pexels-photo-326311.jpeg?auto=compress&cs=tinysrgb&w=2000')] bg-cover bg-center opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-forest-500/10" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="relative z-10 container-premium h-full flex flex-col lg:flex-row items-center justify-between pt-20 sm:pt-24 pb-12 sm:pb-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="lg:w-1/2 lg:pr-12 mb-12 lg:mb-0">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 backdrop-blur text-forest-500 text-xs font-bold tracking-wider uppercase border border-white mb-6"
          >
            <Leaf className="w-3 h-3 fill-current" />
            New Collection
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-serif font-black tracking-tighter leading-[1.05] text-ink mb-6 text-balance"
          >
            Bring Nature Closer.<br className="hidden sm:block" />
            Live Greener.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg sm:text-xl text-ink/70 max-w-xl leading-relaxed mb-8"
          >
            Discover beautiful plants, thoughtfully selected to transform your
            spaces into healthier, greener and more inspiring environments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <PrimaryButton asChild>
              <Link to="/products">Shop Our Plants</Link>
            </PrimaryButton>
            <Button variant="secondary" asChild>
              <Link to="/about">Explore Our World</Link>
            </Button>
          </motion.div>
        </div>

        <div className="lg:w-1/2 flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="relative"
          >
            <ThreeDPlant />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="pointer-events-none absolute inset-0 z-10"
      >
        {labels.map((label, i) => (
          <motion.div
            key={i}
            className="absolute z-20"
            style={{ left: label.x, top: label.y }}
            animate={{
              y: [0, -6, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4 + i,
              ease: 'easeInOut',
            }}
          >
            <span className="z-10 px-3 py-1.5 rounded-none bg-white/80 backdrop-blur text-forest-500 text-xs font-bold border border-white/60 shadow-sm">
              {label.text}
            </span>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute left-1/2 bottom-6 -translate-x-1/2 z-20"
      >
        <ScrollIndicator />
      </motion.div>
    </section>
  )
}

