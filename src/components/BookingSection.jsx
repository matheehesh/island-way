import { ShieldCheck, MessageCircle, FileText } from 'lucide-react'
import BookingForm from './BookingForm'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function BookingSection() {
  return (
    <section id="booking" aria-labelledby="booking-title" className="section relative bg-cream">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="booking-title" title="Request a quote for your journey" text="Tell us where you are going and when. We’ll review your request and send you a personalized quotation." />
          <ul className="mt-8 space-y-5">
            {[
              [FileText, 'Free, no-obligation quote', 'Sending a request does not commit you to anything.'],
              [MessageCircle, 'Reply on WhatsApp or email', 'Your details open pre-filled, ready to send.'],
              [ShieldCheck, 'Confirmed only by us', 'A journey is booked only after we review and confirm it with you.'],
            ].map(([I, t, d]) => (
              <li key={t} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest text-gold"><I size={20} /></span>
                <div><p className="font-semibold text-forest">{t}</p><p className="text-[15px] text-charcoal/65">{d}</p></div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}><BookingForm /></Reveal>
      </div>
    </section>
  )
}
