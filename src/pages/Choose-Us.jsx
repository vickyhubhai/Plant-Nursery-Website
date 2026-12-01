import { motion } from 'framer-motion'
import { Shield, Leaf, Headphones, Users, Award, Sparkles } from 'lucide-react'

const features = [
  {
    id: 'w1',
    title: 'Carefully Selected Plants',
    icon: <Leaf className="w-6 h-6" />,
    body:
      'Each plant is hand-picked for health, form and vitality before it reaches your space.',
  },
  {
    id: 'w2',
    title: 'Healthy and Quality Plants',
    icon: <Shield className="w-6 h-6" />,
    body:
      'Grown in optimal conditions and inspected rigorously so you take home thriving plants.',
  },
  {
    id: 'w3',
    title: 'Expert Gardening Guidance',
    icon: <Users className="w-6 h-6" />,
    body:
      'Personalised advice on light, watering and care tailored to your environment.',
  },
  {
    id: 'w4',
    title: 'Sustainable Practices',
    icon: <Sparkles className="w-6 h-6" />,
    body:
      'Responsible sourcing, minimal waste and packaging designed to return to the earth.',
  },
  {
    id: 'w5',
    title: 'Customer Support',
    icon: <Headphones className="w-6 h-6" />,
    body:
      'We are here after your purchase, ready to help your collection flourish.',
  },
  {
    id: 'w6',
    title: 'Beautiful Plant Collections',
    icon: <Award className="w-6 h-6" />,
    body:
      'Curated indoor, outdoor and flowering collections for every style of space.',
  },
]

export const WhyChooseUs = () => {
  return (
    <section id="why" className="bg-white">
      <div className="container-premium section-padding">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tighter leading-[1.05] text-ink mb-4 text-balance">
            Why Choose Verdant
          </h2>
          <p className="text-lg text-ink/70 max-w-2xl mx-auto leading-relaxed">
            Thoughtful plants, honest care and a greener promise — delivered to
            your door.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon.type
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * (parseInt(feature.id.slice(1)) - 1) }}
                whileHover={{ y: -6 }}
                className="p-8 sm:p-10 rounded-none border border-forest-200/40 bg-white hover:border-forest-400/60 transition-colors"
              >
                <div className="w-12 h-12 rounded-none bg-sage-100 flex items-center justify-center text-forest-500 mb-6">
                  <Icon />
                </div>
                <h3 className="font-serif text-xl font-semibold text-ink mb-3 leading-tight">
                  {feature.title}
                </h3>
                <p className="text-sm text-ink/60 leading-relaxed">
                  {feature.body}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
