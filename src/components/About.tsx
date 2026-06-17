import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Target, Eye, Heart, CheckCircle2 } from 'lucide-react'

const pillars = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To empower businesses with digital experiences that drive measurable growth — blending art, strategy, and technology.',
    accent: 'text-brand-400',
    bg: 'from-brand-500/20 to-brand-600/5',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description: 'A world where every brand has access to world-class digital craftsmanship — regardless of size or stage.',
    accent: 'text-accent-light',
    bg: 'from-accent/20 to-purple-600/5',
  },
  {
    icon: Heart,
    title: 'Our Values',
    description: 'Transparency, relentless quality, and genuine partnership. We succeed only when our clients succeed.',
    accent: 'text-rose-400',
    bg: 'from-rose-500/20 to-rose-600/5',
  },
]

const milestones = [
  { year: '2019', event: 'Founded with 3 passionate creatives in San Francisco' },
  { year: '2021', event: 'Crossed 100 projects milestone, expanded to 12 team members' },
  { year: '2023', event: 'Recognized as Top Digital Agency by Design Awards' },
  { year: '2025', event: 'Serving 50+ global clients across 20 countries' },
]

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="about" className="py-24 lg:py-32 relative" aria-labelledby="about-heading">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,rgba(139,92,246,0.04),transparent)]" aria-hidden="true" />

      <div className="container-max section-padding">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-5 inline-flex">About Nexus Studio</span>
          <h2 id="about-heading" className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
            We're More Than an{' '}
            <span className="gradient-text">Agency</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
            We're your long-term digital partner — a team of strategists, designers, and engineers obsessed with your success.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left: Story + timeline */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-5">Our Story</h3>
            <p className="text-white/60 leading-relaxed mb-5">
              Nexus Studio was born from a simple frustration: too many agencies promised the world and delivered mediocrity. We set out to prove that premium digital work could be accessible, transparent, and genuinely transformative.
            </p>
            <p className="text-white/60 leading-relaxed mb-10">
              Today, we're a cross-functional team of 20+ specialists who live and breathe digital — from brand strategists and UX researchers to full-stack engineers and growth marketers. Every project gets our full attention, every client gets a dedicated partner.
            </p>

            {/* Timeline */}
            <div className="relative">
              <div className="absolute left-3.5 top-0 bottom-0 w-px bg-gradient-to-b from-brand-500/60 via-accent/30 to-transparent" aria-hidden="true" />
              <ol className="space-y-6">
                {milestones.map((m, i) => (
                  <motion.li
                    key={m.year}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                    className="flex gap-5 pl-10 relative"
                  >
                    <div className="absolute left-0 top-1 w-7 h-7 rounded-full glass border border-brand-500/40 flex items-center justify-center">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-400" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-brand-400 text-xs font-bold mb-1">{m.year}</div>
                      <div className="text-white/70 text-sm">{m.event}</div>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </motion.div>

          {/* Right: Team visual + pillars */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-5"
          >
            {/* Team image placeholder */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] glass mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 via-accent/5 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="flex -space-x-4 justify-center mb-4">
                    {['A', 'B', 'C', 'D', 'E'].map((l, i) => (
                      <div
                        key={l}
                        className="w-14 h-14 rounded-full border-2 border-dark-900 flex items-center justify-center font-bold text-sm text-white"
                        style={{
                          background: `linear-gradient(135deg, hsl(${210 + i * 30}, 80%, 50%), hsl(${240 + i * 30}, 80%, 40%))`,
                        }}
                        aria-label={`Team member ${l}`}
                      >
                        {l}
                      </div>
                    ))}
                    <div className="w-14 h-14 rounded-full border-2 border-dark-900 glass flex items-center justify-center text-xs text-white/60 font-medium">
                      +15
                    </div>
                  </div>
                  <p className="text-white/60 text-sm">Meet our 20+ person team</p>
                </div>
              </div>
            </div>

            {/* Pillars */}
            {pillars.map((p, i) => {
              const Icon = p.icon
              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                  className={`glass rounded-2xl p-5 bg-gradient-to-r ${p.bg} flex gap-4 hover:bg-white/10 transition-colors`}
                >
                  <div className="shrink-0">
                    <Icon className={`w-5 h-5 mt-0.5 ${p.accent}`} aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className={`font-semibold mb-1 ${p.accent}`}>{p.title}</h4>
                    <p className="text-white/50 text-sm leading-relaxed">{p.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
