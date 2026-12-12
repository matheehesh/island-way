import { Link } from 'react-router-dom'
import { UserCheck, Sparkle, CalendarClock, PlaneLanding, Heart, Headphones } from 'lucide-react'
import Img from './Img'
import Reveal from './Reveal'
import { LandscapeArt } from './Art'
import SectionHeading from './SectionHeading'

const points = [
  [UserCheck, 'Friendly and professional drivers'],
  [Sparkle, 'Comfortable and clean vehicles'],
  [CalendarClock, 'Flexible travel arrangements'],
  [PlaneLanding, 'Airport pickup and drop-off'],
  [Heart, 'Personalized travel experiences'],
  [Headphones, 'Reliable customer support'],
]

export default function AboutSection({ showLink = true }) {
  return (
    <section id="about" aria-labelledby="about-title" className="section bg-white">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] shadow-lift">
            <LandscapeArt hue={150} className="absolute inset-0" />
            <Img sources={['/images/about/about.jpg']} alt="A scenic journey through Sri Lanka" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-2 max-w-[230px] rounded-2xl bg-forest p-5 text-cream shadow-lift sm:-right-8">
            <p className="font-display text-xl leading-snug">From the airport to the last farewell, one team looks after your journey.</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <SectionHeading id="about-title" title="Your Trusted Travel Partner in Sri Lanka" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal/75">
            We provide comfortable and reliable tourist transportation across Sri Lanka. Whether you land at Bandaranaike International Airport, travel between hill-country hotels or cross the island on a multi-day tour, we handle the driving so you can enjoy the view.
          </p>
          <ul className="mt-9 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {points.map(([I, t]) => (
              <li key={t} className="flex items-center gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold/20 text-gold-600"><I size={20} /></span>
                <span className="font-medium text-forest">{t}</span>
              </li>
            ))}
          </ul>
          {showLink && <Link to="/about" className="btn-forest mt-10">More about us</Link>}
        </Reveal>
      </div>
    </section>
  )
}
