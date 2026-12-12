import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Check } from 'lucide-react'
import Img from './Img'
import { LandscapeArt } from './Art'
import { destinationSources } from '../data/destinations'

export default function DestinationModal({ destination: d, onClose }) {
  const navigate = useNavigate()
  useEffect(() => {
    if (!d) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [d, onClose])

  return (
    <AnimatePresence>
      {d && (
        <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-black/60 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div role="dialog" aria-modal="true" aria-label={d.name} onClick={(e) => e.stopPropagation()}
            initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-cream shadow-lift">
            <div className="relative aspect-[16/8]">
              <LandscapeArt hue={d.hue} className="absolute inset-0" />
              <Img sources={destinationSources(d)} alt={d.name} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/70 to-transparent" />
              <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-forest hover:bg-white"><X size={20} /></button>
              <div className="absolute bottom-5 left-6 text-white"><p className="text-sm text-gold-300">{d.region}</p><h3 className="text-4xl">{d.name}</h3></div>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-lg leading-relaxed text-charcoal/80">{d.short}</p>
              <h4 className="mt-6 text-xl text-forest">Worth seeing</h4>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {d.highlights.map((h) => <li key={h} className="flex gap-2.5 text-[15px]"><Check size={18} className="mt-0.5 shrink-0 text-gold-600" />{h}</li>)}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <button className="btn-gold" onClick={() => navigate('/contact#booking', { state: { prefill: { dropoff: d.name, notes: `I would like transportation to ${d.name}.` } } })}>Plan a trip to {d.name}</button>
                <button className="btn-outline" onClick={onClose}>Close</button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
