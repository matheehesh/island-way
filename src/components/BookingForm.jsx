import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, Mail, MessageCircle, AlertCircle } from 'lucide-react'
import company, { isWhatsAppConfigured, isEmailConfigured } from '../config/company'
import { vehicles } from '../data/vehicles'
import { emptyBooking, validateBooking, bookingMessage, bookingSubject, whatsappUrl, mailtoUrl } from '../utils/inquiry'

function Field({ id, label, error, required = true, children }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}{required && <span className="text-gold-600" aria-hidden="true"> *</span>}</label>
      {children}
      {error && <p id={`${id}-err`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-sm text-red-600"><AlertCircle size={15} className="mt-0.5 shrink-0" />{error}</p>}
    </div>
  )
}

export default function BookingForm() {
  const { state, key } = useLocation()
  const [v, setV] = useState(emptyBooking)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null) // 'whatsapp' | 'email' | null
  const today = new Date().toISOString().split('T')[0]

  // Pre-fill from "Inquiry" / "Request Price" buttons elsewhere on the site
  useEffect(() => {
    if (state?.prefill) setV((o) => ({ ...o, ...state.prefill }))
  }, [key]) // eslint-disable-line react-hooks/exhaustive-deps

  const set = (k) => (e) => {
    setV((o) => ({ ...o, [k]: e.target.value }))
    if (errors[k]) setErrors((o) => ({ ...o, [k]: undefined }))
  }
  const props = (k) => ({
    id: k, value: v[k], onChange: set(k),
    className: `field ${errors[k] ? 'field-error' : ''}`,
    'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-err` : undefined,
  })

  const submit = (channel) => {
    const e = validateBooking(v)
    setErrors(e)
    if (Object.keys(e).length) {
      const first = document.getElementById(Object.keys(e)[0])
      first?.focus({ preventScroll: false })
      return
    }
    const msg = bookingMessage(v)
    if (channel === 'whatsapp') window.open(whatsappUrl(msg), '_blank', 'noopener,noreferrer')
    else window.location.href = mailtoUrl(bookingSubject(v), msg)
    setSent(channel)
  }

  const reset = () => { setV(emptyBooking); setErrors({}); setSent(null) }

  return (
    <div className="relative rounded-[28px] bg-white p-6 shadow-lift ring-1 ring-forest/10 sm:p-10">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="py-6 text-center" role="status">
            <CheckCircle2 className="mx-auto text-forest" size={52} />
            <h3 className="mt-5 text-3xl text-forest">Your request is ready to send</h3>
            <p className="mx-auto mt-4 max-w-md text-charcoal/75">
              We opened {sent === 'whatsapp' ? 'WhatsApp' : 'your email app'} with your details filled in. Press <strong>Send</strong> there to reach us.
            </p>
            <p className="mx-auto mt-4 flex max-w-md items-start gap-2 rounded-xl bg-gold/15 p-4 text-left text-sm text-charcoal/80">
              <Info size={18} className="mt-0.5 shrink-0 text-gold-600" />
              <span>This is a quote request, not a confirmed booking. {company.name} will review your details, reply with a quotation and confirm the arrangements with you.</span>
            </p>
            {!isWhatsAppConfigured && <p className="mx-auto mt-3 max-w-md text-xs text-red-600">Setup note for the site owner: add your real WhatsApp number in src/config/company.js.</p>}
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <button onClick={() => submit('whatsapp')} className="btn-whatsapp"><MessageCircle size={18} />Open WhatsApp again</button>
              <button onClick={() => submit('email')} className="btn-outline"><Mail size={18} />Send by email instead</button>
              <button onClick={reset} className="btn text-forest underline-offset-4 hover:underline">Start a new request</button>
            </div>
          </motion.div>
        ) : (
          <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} noValidate
            onSubmit={(e) => { e.preventDefault(); submit('whatsapp') }} aria-label="Quote request form">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Full name" error={errors.name}><input {...props('name')} type="text" autoComplete="name" placeholder="Your full name" /></Field>
              <Field id="email" label="Email address" error={errors.email}><input {...props('email')} type="email" autoComplete="email" placeholder="Your email address" /></Field>
              <Field id="whatsapp" label="WhatsApp number" error={errors.whatsapp}><input {...props('whatsapp')} type="tel" autoComplete="tel" placeholder="Your WhatsApp number" /></Field>
              <Field id="date" label="Travel date" error={errors.date}><input {...props('date')} type="date" min={today} /></Field>
              <Field id="pickup" label="Pickup location" error={errors.pickup}><input {...props('pickup')} type="text" placeholder="e.g. Bandaranaike Airport (CMB)" /></Field>
              <Field id="dropoff" label="Drop-off location" error={errors.dropoff}><input {...props('dropoff')} type="text" placeholder="e.g. Ella, hotel name" /></Field>
              <Field id="passengers" label="Number of passengers" error={errors.passengers}><input {...props('passengers')} type="number" min="1" max="60" inputMode="numeric" placeholder="2" /></Field>
              <Field id="vehicle" label="Vehicle preference" required={false}>
                <select {...props('vehicle')}>
                  <option value="">No preference</option>
                  {vehicles.map((x) => <option key={x.id} value={x.name}>{x.name}</option>)}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field id="notes" label="Additional requirements" required={false}>
                  <textarea {...props('notes')} rows={4} placeholder="Flight number, child seats, luggage, stops along the way…" />
                </Field>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="submit" className="btn-gold flex-1 text-base sm:flex-none sm:px-10">Request a Quote</button>
              <button type="button" onClick={() => submit('email')} className="btn-outline flex-1 sm:flex-none"><Mail size={18} />Send by email instead</button>
            </div>
            <p className="mt-5 flex items-start gap-2 text-sm text-charcoal/65">
              <Info size={16} className="mt-0.5 shrink-0 text-gold-600" />
              Submitting opens WhatsApp with your details pre-filled. No booking is confirmed until {company.name} reviews your request and replies to you.
            </p>
            {!isEmailConfigured && <p className="mt-2 text-xs text-red-600">Setup note for the site owner: replace the placeholder email in src/config/company.js.</p>}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
