import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CEO, Luminary Finance',
    avatar: 'SC',
    rating: 5,
    review: 'Nexus Studio transformed our entire digital presence. The new website and brand identity helped us close a $3M Series A round. The team\'s attention to detail and strategic thinking is unmatched.',
    result: '$3M Series A closed',
    color: 'from-brand-500 to-cyan-400',
  },
  {
    name: 'Marcus Webb',
    role: 'Founder, Arbor Marketplace',
    avatar: 'MW',
    rating: 5,
    review: 'Working with Nexus felt like having a senior team embedded in our company. They didn\'t just build what we asked for — they challenged assumptions and delivered a product that outperformed every expectation.',
    result: '340% revenue increase',
    color: 'from-emerald-500 to-teal-400',
  },
  {
    name: 'Priya Nair',
    role: 'CMO, Pulse Health',
    avatar: 'PN',
    rating: 5,
    review: 'The branding work Nexus delivered was breathtaking. We went from looking like a startup to looking like an industry leader overnight. Our investor confidence and partner inquiries doubled within months.',
    result: '12 new market launches',
    color: 'from-violet-500 to-purple-400',
  },
  {
    name: 'James Okafor',
    role: 'Head of Growth, NovaSearch',
    avatar: 'JO',
    rating: 5,
    review: 'I was skeptical about SEO agencies after being burned before. Nexus proved me completely wrong. Page 1 rankings in 90 days and 520% organic traffic growth. The ROI speaks for itself.',
    result: '520% organic traffic growth',
    color: 'from-rose-500 to-pink-400',
  },
  {
    name: 'Emma Larsson',
    role: 'Product Director, Vertex',
    avatar: 'EL',
    rating: 5,
    review: 'The SaaS dashboard they built for us is genuinely beautiful and incredibly performant. Users constantly compliment the UX. Our NPS score jumped 32 points after launch.',
    result: 'NPS +32 points',
    color: 'from-amber-500 to-orange-400',
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 text-amber-400" fill="currentColor" aria-hidden="true" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  useEffect(() => {
    if (!autoplay) return
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(id)
  }, [autoplay])

  const prev = () => { setAutoplay(false); setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length) }
  const next = () => { setAutoplay(false); setCurrent((c) => (c + 1) % testimonials.length) }

  const t = testimonials[current]

  return (
    <section id="testimonials" className="py-24 lg:py-32 relative" aria-labelledby="testimonials-heading">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(14,165,233,0.05),transparent)]" aria-hidden="true" />

      <div className="container-max section-padding relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-5 inline-flex">Testimonials</span>
          <h2 id="testimonials-heading" className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
            Clients Who{' '}
            <span className="gradient-text">Trust Us</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Don't take our word for it — here's what the leaders we've partnered with have to say.
          </p>
        </motion.div>

        {/* Main testimonial */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative glass rounded-3xl p-8 md:p-12 mb-8"
          >
            {/* Quote icon */}
            <Quote className="w-10 h-10 text-brand-500/30 mb-6" aria-hidden="true" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <blockquote className="text-xl md:text-2xl text-white/80 leading-relaxed mb-8 font-light">
                  "{t.review}"
                </blockquote>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm`}>
                      {t.avatar}
                    </div>
                    <div>
                      <div className="font-bold text-white">{t.name}</div>
                      <div className="text-white/50 text-sm">{t.role}</div>
                    </div>
                  </div>

                  <div className="flex flex-col items-start sm:items-end gap-2">
                    <StarRating count={t.rating} />
                    <div className="text-sm font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1">
                      {t.result}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Controls */}
          <div className="flex items-center justify-between">
            {/* Dot indicators */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial navigation">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setAutoplay(false); setCurrent(i) }}
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === current ? 'w-8 h-2 bg-brand-500' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            {/* Arrow controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mini cards */}
        <div className="grid sm:grid-cols-3 gap-4 mt-12">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.button
              key={t.name}
              onClick={() => { setAutoplay(false); setCurrent(i) }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
              className={`text-left glass rounded-2xl p-4 transition-all duration-300 ${current === i ? 'border-brand-500/40 bg-brand-500/5' : 'hover:bg-white/5'}`}
              aria-label={`Select ${t.name}'s testimonial`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-xs shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white leading-tight">{t.name}</div>
                  <div className="text-xs text-white/40">{t.role.split(',')[1]?.trim()}</div>
                </div>
              </div>
              <p className="text-white/40 text-xs line-clamp-2">{t.review.slice(0, 80)}…</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
