import { motion } from 'framer-motion'

export const ProductCard = ({ product, onView }) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-none border border-forest-200/30 bg-white transition-colors hover:border-forest-400/50"
    >
      <div className="relative h-64 overflow-hidden">
        <motion.img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          whileHover={{ scale: 1.05 }}
        />
        <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1 px-2.5 py-1 bg-white/90 backdrop-blur text-forest-500 text-[10px] font-bold tracking-wider uppercase border border-forest-100">
          {product.category}
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-serif text-lg font-semibold text-ink leading-tight mb-1">{product.name}</h3>
        <p className="text-sm text-ink/60 leading-relaxed mb-4">
          {product.description}
        </p>
        <button
          onClick={() => onView && onView(product)}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-forest-500 border border-forest-500 hover:bg-forest-500 hover:text-white transition-colors active:scale-95"
        >
          View Details <span className="w-3 h-3 rotate-45" />
        </button>
      </div>
    </motion.div>
  )
}
