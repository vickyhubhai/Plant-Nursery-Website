import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { ProductCard } from '../components/ProductCard'
import { products, categories } from '../data/products'

export const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? products
      : products.filter((p) => p.category === activeCategory)

  return (
    <section id="products" className="bg-cream">
      <div className="container-premium section-padding">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tighter leading-[1.05] text-ink mb-4 text-balance">
            Our Plant Collections
          </h2>
          <p className="text-lg text-ink/70 max-w-2xl mx-auto leading-relaxed">
            Real plants, photographed as they grow. Browse by category and
            explore the details of each one.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-4 items-center justify-center mb-12">
          <div className="relative w-full lg:w-72 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-forest-400" />
            <input
              type="text"
              placeholder="Search plants…"
              className="w-full pl-10 pr-4 py-3 rounded-none border border-forest-200/50 bg-white text-ink focus:outline-none focus:border-forest-500 transition-colors"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide w-full lg:w-auto min-w-[260px]">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-5 py-2 rounded-none text-sm font-medium transition-colors border ${
                  activeCategory === cat
                    ? 'bg-forest-500 text-white border-forest-500'
                    : 'border-transparent text-ink/60 hover:border-forest-200/40 bg-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filtered.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * products.indexOf(product) }}
            >
              <ProductCard
                product={product}
                onView={(p) => console.log('View Details:', p.name, p.care)}
              />
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-12 text-center py-24">
              <p className="text-ink/60">No plants found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
