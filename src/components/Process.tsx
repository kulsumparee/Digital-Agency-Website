import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Search, Lightbulb, PenTool, Code2, Rocket } from 'lucide-react'

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Discovery',
    description: 'We deep-dive into your business, audience, competitors, and goals. This phase defines the foundation for everything that follows.',
    duration: '1 week',
    deliverables: ['Stakeholder interviews', 'Competitor analysis', 'Goal alignment doc'],
    accent: 'from-brand-500 to-cyan-400',
  },
  {
    icon: Lightbulb,
    number: '02',
    title: 'Strategy',
    description: 'We craft a data-backed roadmap — content strategy, site architecture, conversion framework, and success metrics.',
    duration: '1 week',
    deliverables: ['Site architecture', 'Content strategy', 'KPI framework'],
    accent: 'from-violet-500 to-purple-400',
  },
  {
    icon: PenTool,
    number: '03',
    title: 'Design',
    description: 'Pixel-perfect wireframes, prototypes, and final designs. Every screen is crafted with intent and reviewed iteratively with you.',
    duration: '2 weeks',
    deliverables: ['Wireframes', 'High-fidelity mockups', 'Design system'],
    accent: 'from-rose-500 to-pink-400',
  },
  {
    icon: Code2,
    number: '04',
    title: 'Development',
    description: 'Clean, performant code that brings the designs to life. Built with modern tech, tested across all devices and browsers.',
    duration: '3 weeks',
    deliverables: ['Responsive build', 'CMS integration', 'Performance optimization'],
    accent: 'from-emerald-500 to-teal-400',
  },
  {
    icon: Rocket,
    number: '05',
    title: 'Launch',
    description: 'Smooth deployment with SEO setup, analytics integration, and a post-launch monitoring period to ensure everything runs perfectly.',
    duration: '1 week',
    deliverables: ['Live deployment', 'SEO setup', 'Analytics & handover'],
    accent: 'from-amber-500 to-orange-400',
  },
]

export default function Process() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="process" className="py-24 lg:py-32 relative overflow-hidden" aria-labelledby="process-heading">
      <div className="absolute inset-0 bg-dark-900/40" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_100%,rgba(14,165,233,0.06),transparent)]" aria-hidden="true" />

      <div className="container-max section-padding relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-5 inline-flex">Our Process</span>
          <h2 id="process-heading" className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
            How We{' '}
            <span className="gradient-text">Deliver Excellence</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            A proven 5-step process refined across 250+ projects. Predictable, transparent, and results-oriented.
          </p>
        </motion.div>

        {/* Steps */}
        <ol className="relative space-y-6 lg:space-y-0 lg:grid lg:grid-cols-5 lg:gap-6">
          {/* Connection line (desktop) */}
          <div className="absolute top-20 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent hidden lg:block" aria-hidden="true" />

          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <div className="glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:border-white/20 group h-full">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${step.accent} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                  </div>

                  {/* Step number */}
                  <div className="text-5xl font-black text-white/5 absolute top-4 right-5 leading-none" aria-hidden="true">
                    {step.number}
                  </div>

                  <div className="text-xs font-bold text-white/30 uppercase tracking-widest mb-2">{step.duration}</div>
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-brand-300 transition-colors">{step.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-4">{step.description}</p>

                  <ul className="space-y-1.5">
                    {step.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-2 text-xs text-white/40">
                        <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${step.accent} shrink-0`} aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
