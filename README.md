# Nexus Studio — Premium Digital Agency Website

A premium, conversion-focused digital agency website built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **React 18** + **TypeScript** — Type-safe component architecture
- **Tailwind CSS** — Utility-first styling with custom design tokens
- **Framer Motion** — Smooth animations and micro-interactions
- **Vite** — Lightning-fast dev server and optimized builds
- **react-intersection-observer** — Scroll-triggered animations
- **lucide-react** — Consistent icon system

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx          — Sticky nav with mobile menu
│   ├── Hero.tsx            — Hero with animated dashboard mockup
│   ├── TrustedBy.tsx       — Infinite scrolling client logos
│   ├── Services.tsx        — 6 service cards with hover effects
│   ├── About.tsx           — Mission, vision, story, timeline
│   ├── WhyChooseUs.tsx     — 6 USP cards
│   ├── Portfolio.tsx       — Filterable project showcase
│   ├── Process.tsx         — 5-step process (Discovery → Launch)
│   ├── Testimonials.tsx    — Auto-playing testimonial carousel
│   ├── Statistics.tsx      — Animated count-up stats
│   ├── FAQ.tsx             — Accordion FAQ
│   ├── Contact.tsx         — Contact form with validation
│   └── Footer.tsx          — Sitemap, socials, legal
├── hooks/
│   └── useCountUp.ts       — Animated number counter hook
├── App.tsx                 — Root component with lazy loading
├── main.tsx                — Entry point
└── index.css               — Global styles + Tailwind layers
```

## Design System

- **Colors**: Brand blue (`#0ea5e9`), Accent purple (`#8b5cf6`), Dark backgrounds
- **Typography**: Inter variable font
- **Effects**: Glassmorphism, radial gradients, glow shadows
- **Animations**: Framer Motion with `[0.16, 1, 0.3, 1]` ease curve

## Performance Features

- Lazy-loaded below-fold sections via `React.lazy + Suspense`
- `useInView` with `triggerOnce: true` for scroll animations
- `passive: true` scroll listeners
- Optimized font loading with `preconnect`
