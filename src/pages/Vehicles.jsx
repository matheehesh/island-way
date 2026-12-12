import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import VehiclesSection from '../components/VehiclesSection'
import BookingSection from '../components/BookingSection'

export default function Vehicles() {
  return (
    <>
      <Seo title="Our Vehicles" description="Economy cars, sedans, premium SUVs, family vans, luxury vans and mini coaches for tourists in Sri Lanka." />
      <PageHeader title="Our vehicles" text="Pick the category that fits your group and luggage, then request a price." hue={160} />
      <VehiclesSection showHeading={false} />
      <BookingSection />
    </>
  )
}
