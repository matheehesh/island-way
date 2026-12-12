import { useNavigate } from 'react-router-dom'
import { Users, Briefcase, Snowflake, Route } from 'lucide-react'
import Img from './Img'
import { VehicleArt } from './Art'
import { vehicleSources } from '../data/vehicles'

export default function VehicleCard({ vehicle: v }) {
  const navigate = useNavigate()
  const rows = [
    [Users, 'Passengers', v.passengers],
    [Briefcase, 'Luggage', v.luggage],
    [Snowflake, 'Air conditioning', v.ac ? 'Available' : 'Not included'],
    [Route, 'Suitable for', v.suitable],
  ]
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card transition duration-500 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative grid aspect-[16/10] place-items-center overflow-hidden bg-gradient-to-br from-forest-100 to-cream-200">
        <VehicleArt type={v.art} className="w-[78%] transition duration-700 group-hover:scale-105 group-hover:translate-x-1" />
        <Img sources={vehicleSources(v)} alt={`${v.name} vehicle`} className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-2xl text-forest">{v.name}</h3>
        <dl className="mt-5 space-y-3">
          {rows.map(([I, k, val]) => (
            <div key={k} className="flex gap-3 text-[15px]">
              <I size={18} className="mt-0.5 shrink-0 text-gold-600" aria-hidden="true" />
              <div><dt className="sr-only">{k}</dt><dd className="text-charcoal/80"><span className="font-semibold text-charcoal">{k}: </span>{val}</dd></div>
            </div>
          ))}
        </dl>
        <button className="btn-forest mt-7 w-full" onClick={() => navigate('/contact#booking', { state: { prefill: { vehicle: v.name } } })}>Request Price</button>
      </div>
    </article>
  )
}
