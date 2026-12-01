import { motion } from 'framer-motion'
import { FAQItem } from '../components/FAQItem'
import { faqs } from '../data/faqs'

export const FAQs = () => {
  return (
    <section id="faqs" className="bg-white">
      <div className="container-premium section-padding">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tighter leading-[1.05] text-ink mb-4 text-balance">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-ink/70 max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about choosing and caring for your
            plants.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-1">
          {faqs.map((faq) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * faqs.indexOf(faq) }}
            >
              <FAQItem item={faq} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
