import { ArrowUpRight } from 'lucide-react'
import Img from './Img'
import { LandscapeArt } from './Art'
import { destinationSources } from '../data/destinations'

export default function DestinationCard({ destination: d, className = '', onExplore, large = false }) {
  return (
    <article id={d.slug} className={`group relative isolate overflow-hidden rounded-3xl bg-forest shadow-card ${className}`}>
      <LandscapeArt hue={d.hue} className="absolute inset-0 -z-10" />
      <Img sources={destinationSources(d)} alt={`${d.name}, Sri Lanka`} className="absolute inset-0 -z-10 h-full w-full object-cover transition duration-[900ms] group-hover:scale-110" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-900/90 via-forest-900/25 to-transparent" />
      <div className="flex h-full min-h-[280px] flex-col justify-end p-6 text-white">
        <span className="mb-2 w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-gold-300 backdrop-blur">{d.region}</span>
        <h3 className={`${large ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl'} leading-tight`}>{d.name}</h3>
        <p className={`mt-2 text-sm leading-relaxed text-cream/85 ${large ? 'max-w-md sm:text-base' : 'line-clamp-2'}`}>{d.short}</p>
        <button onClick={() => onExplore(d)} className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-forest-900 transition hover:bg-gold-300">
          Explore Destination <ArrowUpRight size={16} />
        </button>
      </div>
    </article>
  )
}
