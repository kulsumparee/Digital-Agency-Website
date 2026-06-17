import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Globe, Code2, Palette, Fingerprint, Search, Megaphone, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Globe,
    title: 'Web Design',
    description: 'Pixel-perfect, conversion-focused designs that make your brand unforgettable. Every pixel has a purpose.',
    benefits: ['Custom UI design systems', 'Mobile-first approach', 'Brand-aligned aesthetics'],
    accent: 'from-brand-500 to-cyan-400',
    glow: 'group-hover:shadow-glow',
  },
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Blazing-fast, scalable web applications built with modern tech stacks. Clean code, exceptional performance.',
    benefits: ['React & Next.js expertise', 'API integrations', '99.9% uptime guarantee'],
    accent: 'from-emerald-500 to-teal-400',
    glow: 'group-hover:shadow-[0_0_40px_rgba(16,185,129,0.15)]',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Research-driven user experiences that delight and convert. We turn complexity into elegant simplicity.',
    benefits: ['User research & testing', 'Wireframes & prototypes', 'Design systems'],
    accent: 'from-violet-500 to-purple-400',
    glow: 'group-hover:shadow-[0_0_40px_rgba(139,92,246,0.15)]',
  },
  {
    icon: Fingerprint,
    title: 'Branding',
    description: 'Strategic brand identities that resonate with your audience and stand the test of time.',
    benefits: ['Logo & visual identity', 'Brand guidelines', 'Tone of voice strategy'],
    accent: 'from-amber-500 to-orange-400',
    glow: 'group-hover:shadow-[0_0_40px_rgba(245,158,11,0.15)]',
  },
  {
    icon: Search,
    title: 'SEO Optimization',
    description: 'Data-driven SEO strategies that push you to page 1 and keep you there. Real rankings, real revenue.',
    benefits: ['Technical SEO audits', 'Content strategy', 'Link building'],
    accent: 'from-rose-500 to-pink-400',
    glow: 'group-hover:shadow-[0_0_40px_rgba(244,63,94,0.15)]',
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    description: 'ROI-focused campaigns across every channel. We turn ad spend into predictable, scalable growth.',
    benefits: ['Paid media management', 'Email marketing', 'Analytics & reporting'],
    accent: 'from-sky-500 to-blue-400',
    glow: 'group-hover:shadow-[0_0_40px_rgba(14,165,233,0.15)]',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function Services() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="services" className="py-24 lg:py-32 relative" aria-labelledby="services-heading">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(14,165,233,0.04),transparent)]" aria-hidden="true" />

      <div className="container-max section-padding">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-5 inline-flex">Our Services</span>
          <h2 id="services-heading" className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
            Everything You Need to{' '}
            <span className="gradient-text">Dominate Online</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
            A full suite of digital services designed to take your business from invisible to irresistible.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Services"
        >
          {services.map((service) => {
            const Icon = service.icon
            return (
              <motion.article
                key={service.title}
                variants={cardVariants}
                role="listitem"
                className={`card-glass group relative cursor-default transition-all duration-500 ${service.glow}`}
              >
                {/* Top accent line */}
                <div className={`absolute top-0 left-6 right-6 h-px bg-gradient-to-r ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full`} aria-hidden="true" />

                {/* Icon */}
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${service.accent} flex items-center justify-center mb-5 shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                  <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                </div>

                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-brand-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Benefits */}
                <ul className="space-y-2 mb-6" role="list">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm text-white/40">
                      <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.accent} shrink-0`} aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-400 hover:text-brand-300 transition-colors group/link"
                  aria-label={`Learn more about ${service.title}`}
                >
                  Learn more
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
                </a>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
