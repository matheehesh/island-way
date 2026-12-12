import { PlaneLanding, CarFront, Map, Headset } from 'lucide-react'

const items = [
  [PlaneLanding, 'Airport pickups from CMB'],
  [CarFront, 'Private vehicles'],
  [Map, 'Island-wide journeys'],
  [Headset, 'WhatsApp & email support'],
]
export default function TrustStrip() {
  return (
    <div className="border-b border-forest/10 bg-cream">
      <ul className="container-x grid grid-cols-2 gap-5 py-7 lg:grid-cols-4">
        {items.map(([I, t]) => (
          <li key={t} className="flex items-center gap-3 text-[15px] font-medium text-forest"><I size={22} className="shrink-0 text-gold-600" aria-hidden="true" />{t}</li>
        ))}
      </ul>
    </div>
  )
}
