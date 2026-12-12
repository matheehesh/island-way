import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, MessageCircle } from 'lucide-react'
import Logo from './Logo'
import { whatsappUrl } from '../utils/inquiry'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Our Services' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/vehicles', label: 'Our Vehicles' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const solid = scrolled || open
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? 'bg-forest-900/95 py-3 shadow-lg shadow-black/10 backdrop-blur-md' : 'bg-transparent py-5'}`}>
      <div className="container-x flex items-center justify-between">
        <Logo />
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}
              className={({ isActive }) => `relative rounded-full px-4 py-2 text-[15px] font-medium transition ${isActive ? 'text-gold-300' : 'text-white/85 hover:text-white'}`}>
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && <span className="absolute inset-x-4 -bottom-0.5 h-px bg-gold" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/#booking" className="btn-gold hidden !px-5 !py-2.5 sm:inline-flex">Book Your Ride</Link>
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white lg:hidden">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ height: 0, opacity: 0 }} animate={{ height: 'calc(100dvh - 68px)', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-y-auto lg:hidden">
            <nav aria-label="Mobile navigation" className="container-x flex flex-col gap-1 pb-10 pt-6">
              {links.map((l, i) => (
                <motion.div key={l.to} initial={{ x: -16, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.05 * i + 0.1 }}>
                  <NavLink to={l.to} end={l.to === '/'}
                    className={({ isActive }) => `block border-b border-white/10 py-4 font-display text-3xl ${isActive ? 'text-gold-300' : 'text-white'}`}>
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
              <Link to="/#booking" className="btn-gold mt-8 w-full text-base">Book Your Ride</Link>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-3 w-full text-base">
                <MessageCircle size={20} /> Chat With Us on WhatsApp
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
