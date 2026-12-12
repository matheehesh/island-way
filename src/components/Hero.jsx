import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import Img from './Img'
import company from '../config/company'

/**
 * Hero photo: put your own image at /public/images/hero/hero.jpg (recommended, 2400px wide).
 * Without it, the illustrated Sri Lankan hill-country scene below is shown.
 */
const heroSources = ['/images/hero/hero.jpg']

function HillScene() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A231C" /><stop offset=".55" stopColor="#1B5445" /><stop offset="1" stopColor="#C9A45C" stopOpacity=".55" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#sky)" />
      <circle cx="1220" cy="330" r="92" fill="#E2C98F" opacity=".9" />
      <path d="M0 560 L180 400 L340 520 L520 360 L720 540 L900 420 L1120 560 L1320 440 L1600 580 V900H0Z" fill="#1B5445" opacity=".7" />
      <path d="M0 640 Q260 520 520 620 T1040 600 T1600 640 V900H0Z" fill="#14473A" />
      <path d="M0 720 Q300 640 640 710 T1280 700 T1600 730 V900H0Z" fill="#0F3A2F" />
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M0 ${760 + i * 16} Q400 ${720 + i * 16} 800 ${755 + i * 16} T1600 ${750 + i * 16}`} stroke="#2A6A57" strokeWidth="2" fill="none" opacity=".5" />
      ))}
    </svg>
  )
}

export default function Hero() {
  const item = (i) => ({ initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: 0.15 + i * 0.14, ease: [0.22, 1, 0.36, 1] } })
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-forest-900 text-white" aria-labelledby="hero-title">
      <HillScene />
      <Img sources={heroSources} alt="Scenic Sri Lankan road through green hills" eager className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/55 to-forest-900/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-900/70 via-transparent to-transparent" />

      <div className="container-x relative pb-24 pt-40 sm:pb-28">
        <motion.p {...item(0)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-black/20 px-4 py-1.5 text-sm font-medium text-gold-300 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {company.tagline}
        </motion.p>
        <motion.h1 {...item(1)} id="hero-title" className="max-w-4xl text-[44px] leading-[1.02] sm:text-7xl lg:text-[88px]">
          Discover Sri Lanka.<br />Travel in Comfort.
        </motion.h1>
        <motion.p {...item(2)} className="mt-7 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg">
          Experience the beauty of Sri Lanka with reliable, comfortable and private transportation. From airport transfers to unforgettable island-wide journeys, we’re here to make your trip special.
        </motion.p>
        <motion.div {...item(3)} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link to="/#booking" className="btn-gold text-base">Book Your Ride</Link>
          <Link to="/services" className="btn-ghost-light text-base">Explore Our Services</Link>
        </motion.div>
      </div>
      <a href="#booking" aria-label="Scroll to booking form" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-white/70 hover:text-gold-300 sm:block">
        <ChevronDown className="animate-bounce motion-reduce:animate-none" />
      </a>
    </section>
  )
}
