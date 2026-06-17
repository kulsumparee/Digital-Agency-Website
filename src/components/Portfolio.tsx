import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ArrowUpRight, ExternalLink } from 'lucide-react'

const filters = ['All', 'Web Design', 'Development', 'Branding', 'SEO']

const projects = [
  {
    title: 'Luminary Finance',
    category: 'Web Design',
    description: 'Complete rebrand and web platform for a fintech startup. 280% increase in sign-ups post-launch.',
    tags: ['React', 'Fintech', 'UI/UX'],
    metrics: { label: 'Sign-up Rate', value: '+280%' },
    gradient: 'from-brand-500/30 to-cyan-600/20',
    cols: 'lg:col-span-2',
  },
  {
    title: 'Arbor Marketplace',
    category: 'Development',
    description: 'Full-stack e-commerce platform with custom CMS and advanced analytics.',
    tags: ['Next.js', 'Commerce', 'TypeScript'],
    metrics: { label: 'Revenue', value: '+340%' },
    gradient: 'from-emerald-500/30 to-teal-600/20',
    cols: '',
  },
  {
    title: 'Pulse Health',
    category: 'Branding',
    description: 'Brand identity system for a health-tech company entering 12 new markets.',
    tags: ['Branding', 'Design System', 'Strategy'],
    metrics: { label: 'Market Reach', value: '12 Markets' },
    gradient: 'from-rose-500/30 to-pink-600/20',
    cols: '',
  },
  {
    title: 'Vertex SaaS Platform',
    category: 'Development',
    description: 'Enterprise SaaS dashboard with real-time data visualization and team collaboration tools.',
    tags: ['Dashboard', 'SaaS', 'React'],
    metrics: { label: 'User Retention', value: '94%' },
    gradient: 'from-violet-500/30 to-purple-600/20',
    cols: '',
  },
  {
    title: 'Summit Luxury Travel',
    category: 'Web Design',
    description: 'Ultra-premium booking experience for a luxury travel brand targeting HNWI clients.',
    tags: ['Luxury', 'Booking', 'UX'],
    metrics: { label: 'Avg. Booking Value', value: '+180%' },
    gradient: 'from-amber-500/30 to-orange-600/20',
    cols: 'lg:col-span-2',
  },
  {
    title: 'NovaSearch SEO',
    category: 'SEO',
    description: 'Comprehensive SEO overhaul taking a B2B SaaS from page 8 to #1 in 90 days.',
    tags: ['SEO', 'Content', 'Technical'],
    metrics: { label: 'Organic Traffic', value: '+520%' },
    gradient: 'from-sky-500/30 to-blue-600/20',
    cols: '',
  },
]

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All')
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  const filtered = projects.filter(
    (p) => activeFilter === 'All' || p.category === activeFilter
  )

  return (
    <section id="portfolio" className="py-24 lg:py-32 relative" aria-labelledby="portfolio-heading">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(139,92,246,0.04),transparent)]" aria-hidden="true" />

      <div className="container-max section-padding">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="section-label mb-5 inline-flex">Our Work</span>
          <h2 id="portfolio-heading" className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
            Work That Speaks{' '}
            <span className="gradient-text">For Itself</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Every project is a case study in measurable results. Here's what we've built for our partners.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Portfolio filters"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              role="tab"
              aria-selected={activeFilter === f}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeFilter === f
                  ? 'bg-gradient-to-r from-brand-500 to-accent text-white shadow-glow'
                  : 'glass text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            role="tabpanel"
          >
            {filtered.map((p, i) => (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className={`group relative glass rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-500 hover:shadow-glass cursor-pointer ${p.cols}`}
              >
                {/* Visual area */}
                <div className={`relative h-48 bg-gradient-to-br ${p.gradient} flex items-center justify-center overflow-hidden`}>
                  {/* Decorative elements */}
                  <div className="absolute inset-0 opacity-30"
                    style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '32px 32px' }}
                    aria-hidden="true"
                  />
                  <div className="relative z-10 text-center px-6">
                    <div className="w-16 h-16 rounded-2xl glass mx-auto mb-3 flex items-center justify-center text-2xl font-black text-white/60">
                      {p.title[0]}
                    </div>
                    <div className="text-white/80 text-sm font-medium">{p.title}</div>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
                  {/* Arrow icon on hover */}
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-xl glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                    <ExternalLink className="w-4 h-4 text-white" aria-hidden="true" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <span className="text-xs text-brand-400 font-semibold uppercase tracking-widest">{p.category}</span>
                      <h3 className="font-bold text-white mt-1 group-hover:text-brand-300 transition-colors">{p.title}</h3>
                    </div>
                    <div className="glass rounded-xl px-3 py-2 text-center shrink-0">
                      <div className="text-sm font-black gradient-text">{p.metrics.value}</div>
                      <div className="text-xs text-white/40">{p.metrics.label}</div>
                    </div>
                  </div>
                  <p className="text-white/50 text-sm mb-4">{p.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="text-xs text-white/40 bg-white/5 border border-white/10 rounded-full px-2.5 py-1">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-12"
        >
          <a href="#contact" className="btn-secondary px-8 py-3 inline-flex items-center gap-2">
            Start Your Project
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
