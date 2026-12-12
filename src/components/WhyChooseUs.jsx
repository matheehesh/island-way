import Icon from './Icon'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { whyUs } from '../data/highlights'

export default function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="section bg-white">
      <div className="container-x">
        <SectionHeading id="why-title" title="Why Choose Us?" text="Travelling in a new country should feel easy. Here’s how we make it so." align="center" />
        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((w, i) => (
            <Reveal key={w.title} delay={(i % 3) * 0.08}>
              <div className="flex gap-5">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-forest text-gold shadow-card"><Icon name={w.icon} size={26} /></span>
                <div>
                  <h3 className="text-xl text-forest">{w.title}</h3>
                  <p className="mt-2 leading-relaxed text-charcoal/70">{w.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
