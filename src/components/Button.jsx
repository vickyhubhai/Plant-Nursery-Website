import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  asChild = false,
  className = '',
  ...props
}) => {
  const Comp = asChild ? motion.span : motion.button

  const base =
    'inline-flex items-center justify-center gap-2 rounded-none font-sans text-ink transition-all duration-300 ease-out active:scale-95 disabled:opacity-50 disabled:pointer-events-none'
  const variants = {
    primary:
      'bg-forest-500 text-white hover:bg-forest-600 hover:shadow-[0_0_20px_rgba(24,61,43,0.35)]',
    secondary:
      'bg-transparent text-forest-500 border border-forest-500 hover:bg-forest-500 hover:text-white',
    gold:
      'bg-gold text-ink hover:bg-[#b88f4e]',
    ghost:
      'text-ink/70 hover:text-forest-500',
  }
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-3 text-sm font-medium',
    lg: 'px-8 py-4 text-base font-semibold',
  }

  return (
    <Comp
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </Comp>
  )
}

export const PrimaryButton = ({ children, ...props }) => (
  <Button variant="primary" size="lg" {...props}>
    {children}
    <ArrowRight className="w-4 h-4" />
  </Button>
)
