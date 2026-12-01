import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Filter, Image as ImageIcon } from 'lucide-react'

export const GalleryGrid = ({ images, categories }) => {
  const [active, setActive] = useState('All')
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    if (active === 'All') return images
    return images.filter((i) => i.category === active)
  }, [images, active])

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
        <div className="flex items-center gap-2 text-sm font-medium text-ink/70">
          <Filter className="w-4 h-4 text-forest-500" />
          Category
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-1.5 rounded-none text-sm font-medium transition-colors border ${
                active === cat
                  ? 'bg-forest-500 text-white border-forest-500'
                  : 'border-transparent text-ink/60 hover:border-forest-200/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((img) => (
          <motion.div
            key={img.id}
            whileHover={{ y: -4 }}
            className="relative overflow-hidden rounded-none cursor-pointer group"
            onClick={() => { setSelected(img); setOpen(true) }}
          >
            <img
              src={img.image}
              alt={img.alt}
              loading="lazy"
              className="w-full h-[320px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-forest-500/0 group-hover:bg-forest-500/10 transition-colors" />
            <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-between">
              <span className="text-white font-serif text-sm font-semibold">{img.title}</span>
              <ImageIcon className="w-4 h-4 text-white" />
            </div>
          </motion.div>
        ))}
      </div>

      <Lightbox open={open} onClose={() => setOpen(false)} image={selected} />
    </div>
  )
}

const Lightbox = ({ open, onClose, image }) => {
  if (!open) return null
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 bg-ink/95 flex items-center justify-center p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        className="relative z-10 max-w-[90vw] max-h-[85vh] cursor-pointer"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-0 right-0 z-20 w-10 h-10 rounded-none flex items-center justify-center text-white bg-black/40 hover:bg-black/60 transition-colors"
          aria-label="Close"
        >
          ✕
        </button>
        <img
          src={image.image}
          alt={image.alt}
          className="max-w-full max-h-full object-contain block mx-auto shadow-2xl border border-white/10"
        />
        <div className="mt-4 text-center">
          <h3 className="text-white font-serif text-xl font-semibold">{image.title}</h3>
          <p className="text-sage-200 text-sm mt-1">{image.category}</p>
        </div>
      </motion.div>
    </motion.div>
  )
}
