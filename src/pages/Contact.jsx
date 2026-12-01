import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

const fields = [
  { id: 'name', label: 'Full Name', type: 'text', placeholder: 'e.g. Alex Rivera' },
  { id: 'email', label: 'Email Address', type: 'email', placeholder: 'e.g. alex@example.com' },
  { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: 'e.g. +1 555 0123' },
  { id: 'subject', label: 'Subject', type: 'text', placeholder: 'e.g. Plant care advice' },
  { id: 'message', label: 'Message', type: 'textarea', placeholder: 'Tell us how we can help…', rows: 5 },
]

export const Contact = () => {
  const [formData, setFormData] = useState({})
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState(null)

  const validate = () => {
    const newErrors = {}
    if (!formData.name?.trim()) newErrors.name = 'Please enter your name.'
    if (!formData.email?.trim()) newErrors.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Enter a valid email.'
    if (!formData.subject?.trim()) newErrors.subject = 'Please enter a subject.'
    if (!formData.message?.trim()) newErrors.message = 'Please enter a message.'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { id, value } = e.target
    setFormData((prev) => ({ ...prev, [id]: value }))
    if (errors[id]) setErrors((prev) => { const { [id]: _, ...rest } = prev; return rest })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    setStatus(null)
    setTimeout(() => {
      setSubmitting(false)
      setStatus('received')
    }, 800)
  }

  return (
    <section id="contact" className="bg-cream">
      <div className="container-premium section-padding">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tighter leading-[1.05] text-ink mb-4 text-balance">
            Get in Touch
          </h2>
          <p className="text-lg text-ink/70 max-w-2xl mx-auto leading-relaxed">
            Have a question about a plant or our services? Send us a message.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-5">
              {fields.map((field) => (
                <div key={field.id}>
                  <label
                    className="block text-sm font-medium text-ink mb-1.5"
                    htmlFor={field.id}
                  >
                    {field.label}
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea
                      id={field.id}
                      name={field.id}
                      value={formData[field.id] || ''}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      rows={field.rows}
                      className={`w-full px-4 py-3 rounded-none border text-ink bg-white focus:outline-none focus:ring-2 focus:ring-forest-500 transition-colors ${
                        errors[field.id] ? 'border-red-500 focus:ring-red-500' : 'border-forest-200/50'
                      }`}
                    />
                  ) : (
                    <input
                      type={field.type}
                      id={field.id}
                      name={field.id}
                      value={formData[field.id] || ''}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className={`w-full px-4 py-3 rounded-none border text-ink bg-white focus:outline-none focus:ring-2 focus:ring-forest-500 transition-colors ${
                        errors[field.id] ? 'border-red-500 focus:ring-red-500' : 'border-forest-200/50'
                      }`}
                    />
                  )}
                  {errors[field.id] && (
                    <p className="mt-1.5 text-xs text-red-600">{errors[field.id]}</p>
                  )}
                </div>
              ))}
              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-forest-500 text-white font-medium rounded-none hover:bg-forest-600 disabled:opacity-60 disabled:cursor-not-allowed transition-colors active:scale-95"
              >
                {submitting ? 'Sending…' : 'Send Message'}
                <Send className="w-4 h-4" />
              </button>
            </form>

            {status === 'received' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 p-6 rounded-none border border-forest-200 bg-white text-center"
              >
                <p className="text-forest-500 font-medium">
                  Thank you. Your message has been received and will be reviewed
                  by our team.
                </p>
              </motion.div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-8 sm:p-10 rounded-none border border-forest-200/40 bg-white"
            >
              <div className="flex items-start gap-3 mb-4">
                <Mail className="w-5 h-5 text-forest-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-ink">Email</p>
                  <p className="text-sm text-ink/60">hello@verdantco.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3 mb-4">
                <Phone className="w-5 h-5 text-forest-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-ink">Phone</p>
                  <p className="text-sm text-ink/60">Via Contact form</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-forest-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-ink">Visit Us</p>
                  <p className="text-sm text-ink/60">Nursery open by appointment</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-8 sm:p-10 rounded-none border border-forest-200/40 bg-forest-500 text-white"
            >
              <p className="font-serif text-lg font-semibold mb-3 text-white">Stay in Touch</p>
              <p className="text-white/80 text-sm leading-relaxed mb-4">
                Sign up for seasonal plant care tips and new collection
                announcements.
              </p>
              <div className="flex gap-3">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-3 rounded-none border border-white/30 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:border-white transition-colors"
                />
                <button className="px-5 py-3 bg-white text-forest-500 font-medium rounded-none hover:bg-sage-100 transition-colors">
                  Subscribe
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
