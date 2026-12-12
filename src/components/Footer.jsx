import { Link } from 'react-router-dom'
import { Facebook, Instagram, Youtube, Globe, Mail, MessageCircle, Phone } from 'lucide-react'
import Logo from './Logo'
import company from '../config/company'
import { services } from '../data/services'
import { destinations } from '../data/destinations'
import { whatsappUrl, mailtoUrl } from '../utils/inquiry'

const quick = [
  ['Home', '/'], ['About Us', '/about'], ['Our Services', '/services'],
  ['Destinations', '/destinations'], ['Our Vehicles', '/vehicles'], ['Contact', '/contact'],
]
const socialIcons = { facebook: Facebook, instagram: Instagram, youtube: Youtube, tripadvisor: Globe }

export default function Footer() {
  const socials = Object.entries(company.social).filter(([, url]) => url)
  const col = 'text-sm leading-7 text-cream/70 transition hover:text-gold-300'
  const head = 'mb-4 font-display text-lg text-white'
  return (
    <footer className="bg-charcoal text-cream">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-7 text-cream/70">{company.shortDescription}</p>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-3">
              {socials.map(([k, url]) => {
                const I = socialIcons[k] || Globe
                return (
                  <li key={k}>
                    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={k}
                      className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition hover:border-gold hover:bg-gold hover:text-forest-900"><I size={18} /></a>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
        <nav aria-label="Footer quick links">
          <h3 className={head}>Quick links</h3>
          <ul>{quick.map(([l, to]) => <li key={to}><Link to={to} className={col}>{l}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Footer services">
          <h3 className={head}>Services</h3>
          <ul>{services.map((s) => <li key={s.id}><Link to={`/services#${s.id}`} className={col}>{s.title}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Footer destinations">
          <h3 className={head}>Destinations</h3>
          <ul>{destinations.slice(0, 7).map((d) => <li key={d.slug}><Link to={`/destinations#${d.slug}`} className={col}>{d.name}</Link></li>)}</ul>
        </nav>
        <div>
          <h3 className={head}>Talk to us</h3>
          <ul className="space-y-3 text-sm">
            <li><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-cream/80 hover:text-gold-300"><MessageCircle size={18} className="mt-0.5 shrink-0 text-gold" />WhatsApp: {company.phoneDisplay}</a></li>
            <li><a href={mailtoUrl()} className="flex items-start gap-3 break-all text-cream/80 hover:text-gold-300"><Mail size={18} className="mt-0.5 shrink-0 text-gold" />{company.email}</a></li>
            <li className="flex items-start gap-3 text-cream/80"><Phone size={18} className="mt-0.5 shrink-0 text-gold" />{company.hours[0].time}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-sm text-cream/55 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {company.name} {company.nameSuffix}. All rights reserved.</p>
          <p>{company.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
