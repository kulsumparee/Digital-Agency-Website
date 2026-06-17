import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

// Lazy-load below-fold sections for performance
const TrustedBy = lazy(() => import('./components/TrustedBy'))
const Services = lazy(() => import('./components/Services'))
const About = lazy(() => import('./components/About'))
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs'))
const Portfolio = lazy(() => import('./components/Portfolio'))
const Process = lazy(() => import('./components/Process'))
const Testimonials = lazy(() => import('./components/Testimonials'))
const Statistics = lazy(() => import('./components/Statistics'))
const FAQ = lazy(() => import('./components/FAQ'))
const Contact = lazy(() => import('./components/Contact'))
const Footer = lazy(() => import('./components/Footer'))

function SectionFallback() {
  return (
    <div className="py-24 flex items-center justify-center" aria-hidden="true">
      <div className="w-8 h-8 rounded-full border-2 border-brand-500/30 border-t-brand-500 animate-spin" />
    </div>
  )
}

export default function App() {
  return (
    <div className="relative overflow-x-hidden">
      {/* Skip to main content — accessibility */}
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:btn-primary"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        {/* Hero is eagerly loaded — it's the first paint */}
        <Hero />

        <Suspense fallback={<SectionFallback />}>
          <TrustedBy />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Services />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <About />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <WhyChooseUs />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Portfolio />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Process />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Testimonials />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Statistics />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <FAQ />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  )
}
