import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Check } from 'lucide-react'
import Img from './Img'
import Icon from './Icon'
import { LandscapeArt } from './Art'
import { serviceSources } from '../data/services'

export default function ServiceCard({ service }) {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const inquire = () => navigate('/contact#booking', { state: { prefill: { notes: `Service: ${service.title}` } } })
  return (
    <article id={service.id} className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card transition duration-500 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden">
        <LandscapeArt hue={service.hue} className="absolute inset-0" />
        <Img sources={serviceSources(service)} alt={`${service.title} in Sri Lanka`} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/60 to-transparent" />
        <span className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-2xl bg-gold text-forest-900 shadow-lg"><Icon name={service.icon} size={24} /></span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-2xl leading-tight text-forest">{service.title}</h3>
        <p className="mt-3 leading-relaxed text-charcoal/70">{service.short}</p>
        <AnimatePresence initial={false}>
          {open && (
            <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              {service.details.map((d) => (
                <li key={d} className="mt-3 flex gap-2.5 text-[15px] text-charcoal/80"><Check size={18} className="mt-0.5 shrink-0 text-gold-600" />{d}</li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="btn-outline !px-5 !py-2.5">
            Learn More <ChevronDown size={16} className={`transition ${open ? 'rotate-180' : ''}`} />
          </button>
          <button onClick={inquire} className="btn-forest !px-5 !py-2.5">Inquiry</button>
        </div>
      </div>
    </article>
  )
}
