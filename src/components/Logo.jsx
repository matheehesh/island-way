import { Link } from 'react-router-dom'
import company from '../config/company'

export default function Logo({ light = true }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-3" aria-label={`${company.name} home`}>
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gold text-forest-900 shadow-lg shadow-black/20 transition group-hover:rotate-[-6deg]">
        <img src="/favicon.svg" alt="" className="h-6 w-6 object-contain" />
      </span>
      <span className="leading-none">
        <span className={`block font-display text-[22px] font-semibold ${light ? 'text-white' : 'text-forest'}`}>{company.name}</span>
        <span className={`mt-1 block text-[12px] font-medium ${light ? 'text-gold-300' : 'text-gold-600'}`}>{company.nameSuffix}</span>
      </span>
    </Link>
  )
}
