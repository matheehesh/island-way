import { LandscapeArt } from './Art'
import { motion } from 'framer-motion'

export default function PageHeader({ title, text, hue = 150 }) {
  return (
    <header className="relative isolate overflow-hidden bg-forest-900 pb-16 pt-36 text-white sm:pb-24 sm:pt-44">
      <div className="absolute inset-0 -z-10 opacity-70"><LandscapeArt hue={hue} /></div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-900 via-forest-900/50 to-forest-900/70" />
      <div className="container-x">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl text-5xl leading-[1.05] sm:text-7xl">{title}</motion.h1>
        {text && <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.12 }} className="mt-6 max-w-xl text-lg text-cream/80">{text}</motion.p>}
      </div>
    </header>
  )
}
