import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Phone, MapPin, Twitter, Linkedin, Instagram, Github, Send, CheckCircle } from 'lucide-react'

const socials = [
  { icon: Twitter, href: '#', label: 'Twitter / X' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Github, href: '#', label: 'GitHub' },
]

const services = ['Web Design', 'Web Development', 'UI/UX Design', 'Branding', 'SEO Optimization', 'Digital Marketing']

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', budget: '', message: '' })
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate async submit
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    setSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const inputCls = 'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50 transition-all duration-200'

  return (
    <section id="contact" className="py-24 lg:py-32 relative" aria-labelledby="contact-heading">
      <div className="absolute inset-0 bg-dark-900/50" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(139,92,246,0.06),transparent)]" aria-hidden="true" />

      <div className="container-max section-padding relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-5 inline-flex">Let's Talk</span>
          <h2 id="contact-heading" className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
            Start Your Project{' '}
            <span className="gradient-text">Today</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Ready to elevate your digital presence? Tell us about your project and we'll get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start max-w-6xl mx-auto">
          {/* Left info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-5">Get in Touch</h3>
              <div className="space-y-4">
                <a href="mailto:hello@nexusstudio.io" className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center shrink-0 group-hover:bg-brand-500/20 transition-colors">
                    <Mail className="w-4 h-4 text-brand-400" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs text-white/40 mb-0.5">Email</div>
                    <div className="text-sm text-white/80 group-hover:text-white transition-colors">hello@nexusstudio.io</div>
                  </div>
                </a>
                <a href="tel:+15551234567" className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center shrink-0 group-hover:bg-brand-500/20 transition-colors">
                    <Phone className="w-4 h-4 text-brand-400" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs text-white/40 mb-0.5">Phone</div>
                    <div className="text-sm text-white/80 group-hover:text-white transition-colors">+1 (555) 123-4567</div>
                  </div>
                </a>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-brand-400" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs text-white/40 mb-0.5">Office</div>
                    <div className="text-sm text-white/80">San Francisco, CA</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-white mb-4">Follow Us</h3>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 rounded-xl glass flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all hover:scale-110"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className="glass rounded-2xl p-6 bg-gradient-to-br from-brand-500/10 to-accent/5 border-brand-500/20">
              <div className="text-brand-400 font-semibold mb-2">🚀 Quick Turnaround</div>
              <p className="text-white/60 text-sm leading-relaxed">
                We respond to all inquiries within 24 hours. Most projects kick off within 2 weeks of proposal approval.
              </p>
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-3xl p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Message Sent!</h3>
                  <p className="text-white/60 max-w-sm mx-auto">
                    Thanks for reaching out. We'll review your project details and respond within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
                  <h3 className="text-xl font-bold mb-6">Tell Us About Your Project</h3>

                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="name" className="block text-xs text-white/50 mb-1.5 font-medium">Full Name *</label>
                      <input id="name" name="name" type="text" required placeholder="Sarah Johnson" value={form.name} onChange={handleChange} className={inputCls} autoComplete="name" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs text-white/50 mb-1.5 font-medium">Email Address *</label>
                      <input id="email" name="email" type="email" required placeholder="sarah@company.com" value={form.email} onChange={handleChange} className={inputCls} autoComplete="email" />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="company" className="block text-xs text-white/50 mb-1.5 font-medium">Company</label>
                      <input id="company" name="company" type="text" placeholder="Acme Corp" value={form.company} onChange={handleChange} className={inputCls} autoComplete="organization" />
                    </div>
                    <div>
                      <label htmlFor="service" className="block text-xs text-white/50 mb-1.5 font-medium">Service Needed *</label>
                      <select id="service" name="service" required value={form.service} onChange={handleChange} className={`${inputCls} cursor-pointer`}>
                        <option value="" disabled>Select a service…</option>
                        {services.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="budget" className="block text-xs text-white/50 mb-1.5 font-medium">Project Budget</label>
                    <select id="budget" name="budget" value={form.budget} onChange={handleChange} className={`${inputCls} cursor-pointer`}>
                      <option value="" disabled>Select budget range…</option>
                      {['Under $5K', '$5K–$15K', '$15K–$30K', '$30K–$60K', '$60K+'].map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>

                  <div className="mb-6">
                    <label htmlFor="message" className="block text-xs text-white/50 mb-1.5 font-medium">Project Details *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell us about your project, goals, and timeline…"
                      value={form.message}
                      onChange={handleChange}
                      className={`${inputCls} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full justify-center py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                    aria-busy={loading}
                  >
                    {loading ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4" aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <p className="text-xs text-white/30 text-center mt-4">
                    By submitting, you agree to our Privacy Policy. We respond within 24 hours.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
