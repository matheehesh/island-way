import { Link } from 'react-router-dom'
import ServiceCard from './ServiceCard'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { services } from '../data/services'

export default function ServicesSection({ showHeading = true, showLink = true }) {
  return (
    <section id="services" aria-labelledby="services-title" className="section bg-cream-200/60">
      <div className="container-x">
        {showHeading && (
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading id="services-title" title="Our Transportation Services" text="Private, flexible transport for every stage of your Sri Lankan trip." />
            {showLink && <Link to="/services" className="btn-outline self-start sm:self-auto">View all services</Link>}
          </div>
        )}
        <div className={`${showHeading ? 'mt-14' : ''} grid gap-7 md:grid-cols-2 lg:grid-cols-3`}>
          {services.map((s, i) => <Reveal key={s.id} delay={(i % 3) * 0.08} className="flex"><div className="flex w-full"><ServiceCard service={s} /></div></Reveal>)}
        </div>
      </div>
    </section>
  )
}
