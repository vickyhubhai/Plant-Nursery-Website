import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export const FAQItem = ({ item }) => {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-forest-100/40 last:border-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between py-5 text-left focus:outline-none group"
        aria-expanded={open}
      >
        <motion.span
          initial={{ x: 0 }}
          animate={{ x: open ? 4 : 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="font-serif text-lg font-semibold text-ink leading-tight"
        >
          {item.question}
        </motion.span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="w-5 h-5 text-forest-500 transition-transform duration-300"
        >
          <ChevronDown />
        </motion.div>
      </button>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{
          height: open ? 'auto' : 0,
          opacity: open ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="overflow-hidden"
      >
        <div className="pb-5 pt-2 text-sm text-ink/70 leading-relaxed">
          {item.answer}
        </div>
      </motion.div>
    </div>
  )
}
