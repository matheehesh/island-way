import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Info } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { testimonials } from '../data/testimonials'

export default function Testimonials() {
  const [i, setI] = useState(0)
  const n = testimonials.length
  const t = testimonials[i]
  return (
    <section aria-labelledby="test-title" className="section bg-forest text-white">
      <div className="container-x">
        <SectionHeading light id="test-title" title="What Travellers Say" align="center" />
        <p className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full bg-gold/20 px-4 py-2 text-sm text-gold-300">
          <Info size={16} /> Demonstration content: these are sample placeholders, not real customer reviews.
        </p>
        <div className="relative mx-auto mt-12 max-w-3xl text-center">
          <Quote className="mx-auto text-gold" size={44} aria-hidden="true" />
          <div className="min-h-[190px] sm:min-h-[160px]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.figure key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
                <blockquote className="mt-6 font-display text-2xl leading-snug sm:text-3xl">{t.text}</blockquote>
                <figcaption className="mt-6 text-cream/75"><span className="font-semibold text-white">{t.name}</span>, {t.origin}</figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="mt-10 flex items-center justify-center gap-4">
            <button onClick={() => setI((i - 1 + n) % n)} aria-label="Previous review" className="grid h-12 w-12 place-items-center rounded-full border border-white/30 hover:bg-white hover:text-forest"><ChevronLeft /></button>
            <div className="flex gap-2">{testimonials.map((_, k) => <button key={k} onClick={() => setI(k)} aria-label={`Show review ${k + 1}`} className={`h-2 rounded-full transition-all ${k === i ? 'w-8 bg-gold' : 'w-2 bg-white/30'}`} />)}</div>
            <button onClick={() => setI((i + 1) % n)} aria-label="Next review" className="grid h-12 w-12 place-items-center rounded-full border border-white/30 hover:bg-white hover:text-forest"><ChevronRight /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
