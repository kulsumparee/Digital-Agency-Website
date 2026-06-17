import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const clients = [
  { name: 'Stripe', logo: 'S' },
  { name: 'Notion', logo: 'N' },
  { name: 'Vercel', logo: 'V' },
  { name: 'Linear', logo: 'L' },
  { name: 'Figma', logo: 'F' },
  { name: 'Prisma', logo: 'P' },
  { name: 'Supabase', logo: 'SB' },
  { name: 'Resend', logo: 'R' },
]

// Duplicate for infinite scroll
const allClients = [...clients, ...clients]

export default function TrustedBy() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section className="py-16 relative overflow-hidden" aria-label="Trusted by">
      <div className="absolute inset-0 bg-gradient-to-r from-dark-950 via-dark-900/50 to-dark-950 pointer-events-none" />

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="container-max section-padding mb-10 text-center"
      >
        <p className="text-white/30 text-sm tracking-widest uppercase font-medium">
          Trusted by forward-thinking companies worldwide
        </p>
      </motion.div>

      {/* Infinite scroll ticker */}
      <div className="relative overflow-hidden" role="list" aria-label="Client logos">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-dark-950 to-transparent z-10 pointer-events-none" aria-hidden="true" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-dark-950 to-transparent z-10 pointer-events-none" aria-hidden="true" />

        <motion.div
          className="flex gap-8 w-max"
          animate={{ x: [0, -50 * clients.length * 4] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          aria-hidden="true"
        >
          {[...allClients, ...allClients].map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              className="flex items-center gap-3 glass rounded-xl px-5 py-3 shrink-0 hover:bg-white/10 transition-colors cursor-default"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500/30 to-accent/20 flex items-center justify-center text-brand-300 font-bold text-xs">
                {client.logo}
              </div>
              <span className="text-white/60 font-semibold text-sm whitespace-nowrap">{client.name}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Accessible static list */}
      <ul className="sr-only" role="list">
        {clients.map((c) => <li key={c.name}>{c.name}</li>)}
      </ul>
    </section>
  )
}
