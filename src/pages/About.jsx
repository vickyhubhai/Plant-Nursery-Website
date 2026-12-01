import { motion } from 'framer-motion'

export const About = () => {
  return (
    <section id="about" className="bg-cream">
      <div className="container-premium section-padding">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative h-[600px] lg:h-[700px]">
              <motion.img
                src="https://images.pexels.com/photos/326311/pexels-photo-326311.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Hands tending to young plants in a nursery"
                loading="lazy"
                className="w-full h-full object-cover shadow-xl border-[3px] border-white"
                initial={{ scale: 1.02, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
              />
              <div className="absolute -inset-2 bg-gold/10 rounded-none border border-gold/40" />
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            <div className="lg:pl-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sage-100 text-forest-500 text-xs font-bold tracking-wider uppercase mb-6">
                Our Story
              </div>
              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl lg:text-6xl font-serif font-black tracking-tighter leading-[1.05] text-ink mb-6 text-balance"
              >
                Growing More Than Plants.<br />
                Growing Happiness.
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-ink/70 leading-relaxed mb-8 max-w-lg"
              >
                We began with a simple belief: that every space, no matter how
                small, deserves a living thing. From a modest collection of
                potted herbs to a thriving nursery, we have spent years
                selecting, propagating, and caring for plants that bring calm,
                colour and cleaner air into everyday life.
              </motion.p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12 lg:mt-0 lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="p-6 rounded-none border border-forest-200/40 bg-white"
              >
                <h4 className="font-serif text-xl font-semibold text-ink mb-2">Our Mission</h4>
                <p className="text-sm text-ink/70 leading-relaxed">
                  To make thoughtful, healthy plant ownership accessible to
                  everyone, rooted in sustainability and care.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="p-6 rounded-none border border-forest-200/40 bg-white"
              >
                <h4 className="font-serif text-xl font-semibold text-ink mb-2">Our Vision</h4>
                <p className="text-sm text-ink/70 leading-relaxed">
                  A greener future where every home and workplace is enriched
                  by living plants.
                </p>
              </motion.div>
            </div>

            <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="p-6 rounded-none border border-forest-200/40 bg-white"
              >
                <h4 className="font-serif text-xl font-semibold text-ink mb-2">Passion for Plants</h4>
                <p className="text-sm text-ink/70 leading-relaxed">
                  Every leaf we grow is tended by hand. We know our plants by
                  name and by need.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="p-6 rounded-none border border-forest-200/40 bg-white"
              >
                <h4 className="font-serif text-xl font-semibold text-ink mb-2">Sustainability</h4>
                <p className="text-sm text-ink/70 leading-relaxed">
                  Responsible sourcing, minimal waste, and packaging that
                  returns to the earth.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

