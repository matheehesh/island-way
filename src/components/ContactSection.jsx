import { useState } from 'react'
import { MapPin, Clock, Mail, MessageCircle, AlertCircle } from 'lucide-react'
import company from '../config/company'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { whatsappUrl, mailtoUrl } from '../utils/inquiry'

export default function ContactSection({ showHeading = true }) {
  const [f, setF] = useState({ name: '', email: '', message: '' })
  const [err, setErr] = useState({})
  const [done, setDone] = useState('')

  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErr({ ...err, [k]: undefined }) }
  const validate = () => {
    const e = {}
    if (!f.name.trim()) e.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Enter a valid email address.'
    if (f.message.trim().length < 10) e.message = 'Please write at least a short message (10 characters).'
    setErr(e)
    return !Object.keys(e).length
  }
  const text = () => `Hello ${company.name},\n\n${f.message.trim()}\n\nName: ${f.name.trim()}\nEmail: ${f.email.trim()}`
  const send = (ch) => {
    if (!validate()) return
    if (ch === 'whatsapp') window.open(whatsappUrl(text()), '_blank', 'noopener,noreferrer')
    else window.location.href = mailtoUrl('Inquiry from ' + f.name.trim(), text())
    setDone(ch === 'whatsapp' ? 'WhatsApp' : 'your email app')
  }

  const info = [
    [MapPin, 'Our location', company.address],
    [Clock, 'Opening hours', company.hours.map((h) => `${h.days}: ${h.time}`).join('\n')],
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="section bg-white">
      <div className="container-x">
        {showHeading && <SectionHeading id="contact-title" title="Contact Us" text="Planning a trip to Sri Lanka? Message us on WhatsApp or email. We’re happy to help." />}
        <div className={`${showHeading ? 'mt-14' : ''} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
          <Reveal>
            <div className="grid gap-4">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp !justify-start gap-4 !rounded-2xl !px-6 !py-5 text-lg"><MessageCircle size={28} />Chat With Us on WhatsApp</a>
              <a href={mailtoUrl()} className="btn-forest !justify-start gap-4 !rounded-2xl !px-6 !py-5 text-lg"><Mail size={28} />Send Us an Email</a>
            </div>
            <dl className="mt-8 space-y-6">
              <div className="flex gap-4"><MessageCircle className="mt-1 shrink-0 text-gold-600" size={22} /><div><dt className="font-semibold text-forest">WhatsApp</dt><dd className="text-charcoal/75">{company.phoneDisplay}</dd></div></div>
              <div className="flex gap-4"><Mail className="mt-1 shrink-0 text-gold-600" size={22} /><div><dt className="font-semibold text-forest">Email</dt><dd className="break-all text-charcoal/75">{company.email}</dd></div></div>
              {info.map(([I, k, val]) => (
                <div key={k} className="flex gap-4"><I className="mt-1 shrink-0 text-gold-600" size={22} /><div><dt className="font-semibold text-forest">{k}</dt><dd className="whitespace-pre-line text-charcoal/75">{val}</dd></div></div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-charcoal/60">{company.responseNote}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <form noValidate onSubmit={(e) => { e.preventDefault(); send('whatsapp') }} className="rounded-[28px] bg-cream p-6 ring-1 ring-forest/10 sm:p-9" aria-label="Contact form">
              <h3 className="text-2xl text-forest">Send us a message</h3>
              <div className="mt-6 space-y-5">
                {[['name', 'Your name', 'text', 'name'], ['email', 'Email address', 'email', 'email']].map(([k, l, type, ac]) => (
                  <div key={k}>
                    <label htmlFor={`c-${k}`} className="field-label">{l}</label>
                    <input id={`c-${k}`} type={type} autoComplete={ac} value={f[k]} onChange={set(k)} aria-invalid={!!err[k]} className={`field ${err[k] ? 'field-error' : ''}`} />
                    {err[k] && <p role="alert" className="mt-1.5 flex gap-1.5 text-sm text-red-600"><AlertCircle size={15} className="mt-0.5" />{err[k]}</p>}
                  </div>
                ))}
                <div>
                  <label htmlFor="c-message" className="field-label">Message</label>
                  <textarea id="c-message" rows={5} value={f.message} onChange={set('message')} aria-invalid={!!err.message} placeholder="Tell us about your trip…" className={`field ${err.message ? 'field-error' : ''}`} />
                  {err.message && <p role="alert" className="mt-1.5 flex gap-1.5 text-sm text-red-600"><AlertCircle size={15} className="mt-0.5" />{err.message}</p>}
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button type="submit" className="btn-whatsapp flex-1"><MessageCircle size={18} />Send via WhatsApp</button>
                <button type="button" onClick={() => send('email')} className="btn-outline flex-1"><Mail size={18} />Send via email</button>
              </div>
              {done && <p role="status" className="mt-5 rounded-xl bg-forest/10 p-4 text-sm text-forest">We opened {done} with your message ready. Press Send there to reach us. We’ll reply as soon as we can.</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
