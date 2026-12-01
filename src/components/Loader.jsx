import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Leaf } from 'lucide-react'

const useReducedMotion = () => {
  const [prefers, setPrefers] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefers(mq.matches)
    const handler = () => setPrefers(mq.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])
  return prefers
}

export const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)
  const [stage, setStage] = useState('logo')
  const [done, setDone] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100)
      setStage('complete')
      setTimeout(() => { setDone(true); onComplete?.() }, 300)
      return
    }

    const t0 = performance.now()
    const stages = ['logo', 'seed', 'grow', 'text', 'complete']
    let frame

    const tick = () => {
      const elapsed = performance.now() - t0
      // Total sequence ~ 2200ms
      const p = Math.min(100, (elapsed / 2200) * 100)
      setProgress(p)

      const sIdx = Math.min(stages.length - 1, Math.floor(elapsed / 400))
      setStage(stages[sIdx])

      if (elapsed >= 2200) {
        setStage('complete')
        setDone(true)
        frame = null
        setTimeout(() => onComplete?.(), 150)
        return
      }
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => { if (frame) cancelAnimationFrame(frame) }
  }, [reducedMotion, onComplete])

  if (done) return null

  const isGrow = stage === 'grow' || stage === 'text' || stage === 'complete'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[100] bg-forest-900 text-white flex flex-col items-center justify-center"
    >
      <div className="relative">
        <motion.div
          animate={{
            rotate: stage === 'complete' ? 720 : 0,
          }}
          transition={{
            duration: 1.2,
            ease: 'easeInOut',
          }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 text-forest-500 font-serif text-3xl font-black tracking-tighter italic">
            <Leaf className="w-6 h-6 fill-current" />
            <span>Verdant<span className="text-white">&amp;</span> Co.</span>
          </div>
        </motion.div>

        {/* Growing plant illustration */}
        <div className="relative w-20 h-32 mb-6">
          {/* Seed */}
          <motion.ellipse
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{
              scale: stage === 'seed' || isGrow ? 1 : 0,
              opacity: stage === 'seed' || isGrow ? 1 : 0,
            }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-6 bg-gold/90 rounded-full shadow-[0_0_20px_rgba(197,160,89,0.6)]"
          />
          {/* Stem */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{
              scaleY: isGrow ? 1 : 0,
              opacity: isGrow ? 1 : 0,
            }}
            transition={{ delay: 1.0, duration: 0.6 }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[3px] h-12 bg-forest-500 rounded-full origin-bottom"
          />
          {/* Leaves */}
          {[0, 1].map((i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, rotate: 0, opacity: 0 }}
              animate={{
                scale: isGrow ? 1 : 0,
                rotate: isGrow ? i === 0 ? -15 : 15 : 0,
                opacity: isGrow ? 1 : 0,
              }}
              transition={{ delay: 1.4 + i * 0.2, duration: 0.5 }}
              className={`absolute w-6 h-6 bg-sage-200 rounded-full ${i === 0 ? '-left-1 top-2' : 'right-1 bottom-4'}`}
            />
          ))}
        </div>

        {/* Progress text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: stage === 'text' || stage === 'complete' ? 1 : 0 }}
          transition={{ delay: 1.8, duration: 0.5 }}
          className="text-white/90 font-serif text-xl font-medium tracking-wide text-balance"
        >
          Growing Something Beautiful
        </motion.div>

        {/* Progress indicator */}
        <div className="mt-10 w-48 h-1 rounded-none bg-white/10 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
            className="h-full bg-gold rounded-none shadow-[0_0_12px_rgba(197,160,89,0.7)]"
          />
        </div>
      </div>
    </motion.div>
  )
}
