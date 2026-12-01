import { motion } from 'framer-motion'
import { services } from '../data/services'

export const Services = () => {
  return (
    <section id="services" className="bg-white">
      <div className="container-premium section-padding">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tighter leading-[1.05] text-ink mb-4 text-balance">
            Expert Plant Services
          </h2>
          <p className="text-lg text-ink/70 max-w-2xl mx-auto leading-relaxed">
            From consultation to ongoing care, we help you grow with confidence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => {
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * services.indexOf(service) }}
                whileHover={{ y: -6 }}
                className="relative group overflow-hidden rounded-none border border-forest-200/40 bg-white"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6" />
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="font-serif text-xl font-semibold text-ink mb-2 leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-sm text-ink/60 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
              );
          })}
        </div>
      </div>
    </section>
  )
}
