import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Zap, Shield, Clock, Users, TrendingUp, HeartHandshake } from 'lucide-react'

const reasons = [
  {
    icon: TrendingUp,
    title: 'Results-Driven Approach',
    description: 'We obsess over metrics that matter — conversions, revenue, and ROI. Every decision is backed by data and optimized for growth.',
    highlight: '340% avg. traffic increase',
  },
  {
    icon: Zap,
    title: 'Lightning Fast Delivery',
    description: 'Our agile process means you see results fast. Most projects launch in 4–8 weeks without sacrificing quality.',
    highlight: '4–8 week turnaround',
  },
  {
    icon: Users,
    title: 'Expert Cross-Functional Team',
    description: 'Strategists, designers, and engineers who\'ve worked with Fortune 500 companies and hyper-growth startups.',
    highlight: '20+ senior specialists',
  },
  {
    icon: Shield,
    title: 'Transparent Partnership',
    description: 'No hidden fees. No surprises. Weekly progress updates, clear milestones, and a dedicated project manager.',
    highlight: '100% project visibility',
  },
  {
    icon: Clock,
    title: 'Always Available Support',
    description: 'Your success doesn\'t stop after launch. We provide ongoing support and continuous optimization post-delivery.',
    highlight: '24/7 support access',
  },
  {
    icon: HeartHandshake,
    title: 'Long-Term Partnership',
    description: 'We\'re invested in your long-term success. 90% of our clients return for additional projects and ongoing retainers.',
    highlight: '90% client retention',
  },
]

export default function WhyChooseUs() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="py-24 lg:py-32 relative" aria-labelledby="why-heading">
      {/* Slanted background */}
      <div className="absolute inset-0 bg-dark-900/50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(14,165,233,0.05),transparent)]" aria-hidden="true" />

      <div className="container-max section-padding relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-5 inline-flex">Why Choose Us</span>
          <h2 id="why-heading" className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
            The Nexus Studio{' '}
            <span className="gradient-text">Difference</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
            We're not just another agency. Here's why world-class brands choose us to build their digital future.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => {
            const Icon = r.icon
            return (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group relative glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:border-white/20 overflow-hidden"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" aria-hidden="true" />

                <div className="flex items-start gap-4 relative">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-500/20 to-accent/10 border border-brand-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-5 h-5 text-brand-400" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-2 group-hover:text-brand-300 transition-colors">
                      {r.title}
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed mb-4">{r.description}</p>
                    <div className="inline-flex items-center gap-2 text-xs font-bold text-brand-400 bg-brand-500/10 border border-brand-500/20 rounded-full px-3 py-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-400" aria-hidden="true" />
                      {r.highlight}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
