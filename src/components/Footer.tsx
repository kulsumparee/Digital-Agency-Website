import { motion } from 'framer-motion'
import { Zap, Twitter, Linkedin, Instagram, Github, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react'

const footerLinks = {
  Services: [
    { label: 'Web Design', href: '#services' },
    { label: 'Web Development', href: '#services' },
    { label: 'UI/UX Design', href: '#services' },
    { label: 'Branding', href: '#services' },
    { label: 'SEO Optimization', href: '#services' },
    { label: 'Digital Marketing', href: '#services' },
  ],
  Company: [
    { label: 'About Us', href: '#about' },
    { label: 'Our Work', href: '#portfolio' },
    { label: 'Process', href: '#process' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],
}

const socials = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Github, href: '#', label: 'GitHub' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8" role="contentinfo">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent pointer-events-none" />

      <div className="container-max section-padding relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-5 group w-fit">
              <div className="w-8 h-8 flex items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent shadow-glow">
                <Zap className="w-4 h-4 text-white" fill="currentColor" />
              </div>
              <span className="text-lg font-bold tracking-tight">
                Nexus<span className="gradient-text">Studio</span>
              </span>
            </a>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              We craft digital experiences that captivate audiences and drive measurable business results.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-xl glass text-white/50 hover:text-white hover:border-white/20 transition-all duration-200 hover:scale-110"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-white tracking-widest uppercase mb-5">{title}</h3>
              <ul className="space-y-3" role="list">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/50 hover:text-white transition-colors duration-200 inline-flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-widest uppercase mb-5">Contact</h3>
            <ul className="space-y-4" role="list">
              <li>
                <a href="mailto:hello@nexusstudio.io" className="flex items-start gap-3 text-sm text-white/50 hover:text-white transition-colors group">
                  <Mail className="w-4 h-4 mt-0.5 text-brand-400 shrink-0" />
                  <span>hello@nexusstudio.io</span>
                </a>
              </li>
              <li>
                <a href="tel:+15551234567" className="flex items-start gap-3 text-sm text-white/50 hover:text-white transition-colors group">
                  <Phone className="w-4 h-4 mt-0.5 text-brand-400 shrink-0" />
                  <span>+1 (555) 123-4567</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-white/50">
                  <MapPin className="w-4 h-4 mt-0.5 text-brand-400 shrink-0" />
                  <span>123 Innovation Drive<br />San Francisco, CA 94105</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm text-center sm:text-left">
            &copy; {new Date().getFullYear()} Nexus Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a key={item} href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
