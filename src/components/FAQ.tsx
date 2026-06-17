import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'How long does a typical project take?',
    a: 'Most projects take 4–8 weeks from kickoff to launch. Simple landing pages can be done in 2 weeks, while complex SaaS platforms or full rebrands may take 10–12 weeks. We\'ll give you a detailed timeline after our discovery call.',
  },
  {
    q: 'What does a project with Nexus Studio cost?',
    a: 'Projects start at $5,000 for landing pages and go up to $50,000+ for full-stack platforms and brand identity systems. We provide transparent, fixed-price proposals after scoping — no hourly billing surprises.',
  },
  {
    q: 'Do you work with early-stage startups?',
    a: 'Absolutely. Some of our favorite projects have been with startups. We offer startup-friendly packages and can work with limited budgets on phased delivery models. Your stage doesn\'t limit what we can build for you.',
  },
  {
    q: 'What information do you need to get started?',
    a: 'We start with a free 30-minute discovery call to understand your goals, audience, and constraints. From there we\'ll send a detailed proposal and project brief. No need to prepare anything elaborate — just come ready to share your vision.',
  },
  {
    q: 'Will my website be mobile-friendly and accessible?',
    a: 'Every project we deliver is fully responsive across all devices and follows WCAG 2.1 AA accessibility guidelines. We test across 20+ device and browser combinations before launch.',
  },
  {
    q: 'Do you offer ongoing support after launch?',
    a: 'Yes. We offer monthly retainer packages covering maintenance, updates, performance monitoring, and continuous optimization. Most clients stay with us for ongoing growth support after their initial project.',
  },
  {
    q: 'Who owns the final deliverables?',
    a: 'You do — 100%. Upon final payment, all design files, source code, and assets are transferred to you. We also provide thorough documentation so your team can manage and extend the project.',
  },
  {
    q: 'Do you specialize in specific industries?',
    a: 'We\'ve worked across fintech, health-tech, SaaS, e-commerce, luxury, and professional services. While we\'re industry-agnostic, our experience in these verticals means we hit the ground running and avoid rookie mistakes.',
  },
]

function FAQItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className={`glass rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'border-white/20 bg-white/8' : 'hover:bg-white/5'}`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-6 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-white text-base">{q}</span>
        <span className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen ? 'bg-brand-500 text-white' : 'glass text-white/60'}`}>
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="px-6 pb-6">
              <div className="h-px bg-white/5 mb-4" />
              <p className="text-white/60 leading-relaxed">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="faq" className="py-24 lg:py-32 relative" aria-labelledby="faq-heading">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(14,165,233,0.04),transparent)]" aria-hidden="true" />

      <div className="container-max section-padding">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-5 inline-flex">FAQ</span>
          <h2 id="faq-heading" className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
            Questions We{' '}
            <span className="gradient-text">Get Asked</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Everything you need to know before we start building together.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.06, duration: 0.5 }}
            >
              <FAQItem
                q={faq.q}
                a={faq.a}
                isOpen={open === i}
                onToggle={() => setOpen(open === i ? null : i)}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA below FAQ */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-white/40 text-sm mb-4">Still have questions?</p>
          <a href="#contact" className="btn-primary px-8 py-3 inline-flex items-center gap-2">
            Talk to Us Directly
          </a>
        </motion.div>
      </div>
    </section>
  )
}
