import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useCountUp } from '../hooks/useCountUp'

const stats = [
  { end: 250, suffix: '+', label: 'Projects Delivered', description: 'Across 20+ industries' },
  { end: 98, suffix: '%', label: 'Client Satisfaction', description: 'Average rating of 4.9/5' },
  { end: 50, suffix: '+', label: 'Global Clients', description: 'In 20+ countries' },
  { end: 7, suffix: '', label: 'Years of Excellence', description: 'Since 2019' },
]

function StatItem({ end, suffix, label, description, inView }: { end: number; suffix: string; label: string; description: string; inView: boolean }) {
  const { count, startCounting } = useCountUp({ end, duration: 2000 })

  useEffect(() => {
    if (inView) startCounting()
  }, [inView]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="text-center group">
      <div className="text-5xl sm:text-6xl font-black mb-2 gradient-text tabular-nums" aria-live="polite">
        {count}{suffix}
      </div>
      <div className="text-lg font-semibold text-white mb-1">{label}</div>
      <div className="text-sm text-white/40">{description}</div>
    </div>
  )
}

export default function Statistics() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section className="py-20 relative overflow-hidden" aria-label="Agency statistics">
      {/* Gradient band */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-500/10 via-accent/8 to-brand-500/10" aria-hidden="true" />
      <div className="absolute inset-0 bg-dark-950/60 backdrop-blur-sm" aria-hidden="true" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" aria-hidden="true" />

      {/* Floating orbs */}
      <motion.div
        className="absolute -left-20 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-brand-500/5 blur-3xl"
        animate={{ x: [0, 30, 0], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute -right-20 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-accent/5 blur-3xl"
        animate={{ x: [0, -30, 0], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        aria-hidden="true"
      />

      <div className="container-max section-padding relative" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <StatItem {...s} inView={inView} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
