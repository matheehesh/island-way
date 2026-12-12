import * as L from 'lucide-react'

const map = {
  Plane: L.Plane, Car: L.CarFront, Map: L.Map, Hotel: L.Hotel, Briefcase: L.Briefcase, Sparkles: L.Sparkles,
  BadgeCheck: L.BadgeCheck, Armchair: L.Armchair, Clock: L.Clock3, CalendarCheck: L.CalendarCheck,
  Headset: L.Headset, Compass: L.Compass, MessageCircle: L.MessageCircle, FileText: L.FileText,
  Handshake: L.Handshake, Palmtree: L.Palmtree,
}
export default function Icon({ name, ...props }) {
  const C = map[name] || L.Circle
  return <C aria-hidden="true" {...props} />
}
