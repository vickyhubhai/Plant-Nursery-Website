import { motion } from 'framer-motion'
import { GalleryGrid } from '../components/GalleryGrid'
import { galleryImages, galleryCategories } from '../data/gallery'

export const Gallery = () => {
  return (
    <section id="gallery" className="bg-cream">
      <div className="container-premium section-padding">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tighter leading-[1.05] text-ink mb-4 text-balance">
            Botanical Gallery
          </h2>
          <p className="text-lg text-ink/70 max-w-2xl mx-auto leading-relaxed">
            A curated collection of real photography from our nursery and the
            spaces our plants call home.
          </p>
        </motion.div>

        <GalleryGrid images={galleryImages} categories={galleryCategories} />
      </div>
    </section>
  )
}
