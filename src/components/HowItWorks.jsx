import Icon from './Icon'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { steps } from '../data/highlights'

export default function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="section bg-cream-200/60">
      <div className="container-x">
        <SectionHeading id="how-title" title="How It Works" text="Four simple steps from first message to your journey." align="center" />
        <ol className="relative mt-16 grid gap-10 md:grid-cols-4">
          <div className="absolute left-[12.5%] right-[12.5%] top-7 hidden border-t-2 border-dashed border-gold/60 md:block" aria-hidden="true" />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.1} className="relative text-center">
              <span className="relative mx-auto grid h-14 w-14 place-items-center rounded-full bg-forest text-gold ring-8 ring-cream-200"><Icon name={s.icon} size={24} /></span>
              <p className="mt-2 text-sm font-semibold text-gold-600">Step {i + 1}</p>
              <h3 className="mt-1 text-2xl text-forest">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-[230px] text-charcoal/70">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
