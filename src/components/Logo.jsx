import { Link } from 'react-router-dom'
import company from '../config/company'

/** Temporary text logo. Change the name in src/config/company.js or swap this component for an <img>. */
export default function Logo({ light = true }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-3" aria-label={`${company.name} home`}>
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gold text-forest-900 shadow-lg shadow-black/20 transition group-hover:rotate-[-6deg]">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <path d="M3 25 L13 9 L19 18 L23 13 L29 25Z" fill="currentColor" />
          <circle cx="24" cy="8" r="2.4" fill="currentColor" />
        </svg>
      </span>
      <span className="leading-none">
        <span className={`block font-display text-[22px] font-semibold ${light ? 'text-white' : 'text-forest'}`}>{company.name}</span>
        <span className={`mt-1 block text-[12px] font-medium ${light ? 'text-gold-300' : 'text-gold-600'}`}>{company.nameSuffix}</span>
      </span>
    </Link>
  )
}
