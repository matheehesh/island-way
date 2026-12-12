import { Link } from 'react-router-dom'
import { Info } from 'lucide-react'
import VehicleCard from './VehicleCard'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { vehicles } from '../data/vehicles'

export default function VehiclesSection({ showHeading = true, showLink = true }) {
  return (
    <section id="vehicles" aria-labelledby="veh-title" className="section bg-cream">
      <div className="container-x">
        {showHeading && (
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading id="veh-title" title="Our Vehicles" text="Choose the vehicle category that suits your group, luggage and style of travel." />
            {showLink && <Link to="/vehicles" className="btn-outline self-start sm:self-auto">View all vehicles</Link>}
          </div>
        )}
        <p className={`${showHeading ? 'mt-8' : ''} flex items-start gap-2 rounded-xl bg-gold/15 p-4 text-sm text-charcoal/80`}>
          <Info size={18} className="mt-0.5 shrink-0 text-gold-600" />
          Explore our range of comfortable vehicles for every journey. Passenger capacities are approximate, and availability and prices are provided on request.
        </p>
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((v, i) => <Reveal key={v.id} delay={(i % 3) * 0.08} className="flex"><div className="flex w-full"><VehicleCard vehicle={v} /></div></Reveal>)}
        </div>
      </div>
    </section>
  )
}
