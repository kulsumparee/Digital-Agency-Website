import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Play, TrendingUp, Users, Award, Sparkles } from 'lucide-react'

const stats = [
  { value: '250+', label: 'Projects Delivered', icon: Award },
  { value: '98%', label: 'Client Satisfaction', icon: TrendingUp },
  { value: '50+', label: 'Global Clients', icon: Users },
]

const floatingBadges = [
  { label: 'SEO +340%', color: 'from-emerald-500/20 to-emerald-600/10', border: 'border-emerald-500/30', text: 'text-emerald-400', top: '12%', right: '5%', delay: 0.2 },
  { label: 'Revenue +280%', color: 'from-brand-500/20 to-brand-600/10', border: 'border-brand-500/30', text: 'text-brand-400', top: '55%', right: '2%', delay: 0.5 },
  { label: 'UX Score 9.8/10', color: 'from-accent/20 to-purple-600/10', border: 'border-accent/30', text: 'text-accent-light', top: '38%', left: '0%', delay: 0.8 },
]

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  }

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      aria-label="Hero"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-mesh opacity-60" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(14,165,233,0.1),rgba(255,255,255,0))]" aria-hidden="true" />

      {/* Animated grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '64px 64px' }}
        aria-hidden="true"
      />

      {/* Glow orbs */}
      <motion.div
        className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-brand-500/5 blur-[120px]"
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[100px]"
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        aria-hidden="true"
      />

      <motion.div style={{ y, opacity }} className="container-max section-padding w-full py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left: Text content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="flex justify-center lg:justify-start mb-6">
              <span className="section-label">
                <Sparkles className="w-3 h-3" />
                Award-Winning Digital Agency
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6 text-balance"
            >
              We Build Digital{' '}
              <span className="relative inline-block">
                <span className="gradient-text">Experiences</span>
                <motion.span
                  className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-brand-400 to-accent opacity-60"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                />
              </span>
              {' '}That Convert
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-white/60 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0"
            >
              From stunning web design to full-stack development — we transform your vision into premium digital products that captivate users and drive measurable growth.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
            >
              <a href="#contact" className="btn-primary px-8 py-4 text-base">
                Start Your Project
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a href="#portfolio" className="btn-secondary px-8 py-4 text-base group">
                <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Play className="w-3 h-3 ml-0.5" fill="currentColor" aria-hidden="true" />
                </span>
                View Our Work
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="flex flex-wrap justify-center lg:justify-start gap-6">
              {stats.map(({ value, label, icon: Icon }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl glass flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-brand-400" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-white leading-none">{value}</div>
                    <div className="text-xs text-white/40 mt-0.5">{label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
            aria-hidden="true"
          >
            {/* Dashboard card */}
            <div className="relative">
              {/* Main card */}
              <div className="glass rounded-3xl p-6 shadow-glass relative overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-xs text-white/40 mb-1">Analytics Dashboard</div>
                    <div className="text-lg font-bold">Performance Overview</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                </div>

                {/* Chart area */}
                <div className="relative h-40 mb-6 flex items-end gap-2">
                  {[40, 65, 45, 80, 55, 90, 70, 95, 75, 88, 92, 100].map((h, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 rounded-t-lg bg-gradient-to-t from-brand-600/80 to-brand-400/60 relative group"
                      style={{ height: `${h}%` }}
                      initial={{ scaleY: 0, originY: 1 }}
                      animate={{ scaleY: 1 }}
                      transition={{ delay: 0.5 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {i === 11 && (
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-xs px-2 py-1 rounded-lg whitespace-nowrap font-semibold">
                          +340%
                        </div>
                      )}
                    </motion.div>
                  ))}
                  {/* Grid lines */}
                  {[25, 50, 75, 100].map((p) => (
                    <div
                      key={p}
                      className="absolute left-0 right-0 border-t border-white/5"
                      style={{ bottom: `${p}%` }}
                    />
                  ))}
                </div>

                {/* Metrics row */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Conversion', value: '8.4%', change: '+2.1%', up: true },
                    { label: 'Traffic', value: '124K', change: '+18%', up: true },
                    { label: 'Revenue', value: '$48K', change: '+34%', up: true },
                  ].map((m) => (
                    <div key={m.label} className="bg-white/5 rounded-xl p-3">
                      <div className="text-xs text-white/40 mb-1">{m.label}</div>
                      <div className="text-base font-bold mb-1">{m.value}</div>
                      <div className="text-xs text-emerald-400 font-medium">{m.change}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badges */}
              {floatingBadges.map((badge) => (
                <motion.div
                  key={badge.label}
                  className={`absolute glass rounded-xl px-3 py-2 bg-gradient-to-r ${badge.color} border ${badge.border} shadow-glass`}
                  style={{ top: badge.top, right: badge.right, left: badge.left }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                  transition={{
                    opacity: { delay: badge.delay, duration: 0.4 },
                    scale: { delay: badge.delay, duration: 0.4 },
                    y: { delay: badge.delay + 0.4, duration: 4, repeat: Infinity, ease: 'easeInOut' },
                  }}
                >
                  <div className={`text-xs font-bold ${badge.text} whitespace-nowrap`}>{badge.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        aria-hidden="true"
      >
        <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-white/20 to-transparent"
          animate={{ scaleY: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
