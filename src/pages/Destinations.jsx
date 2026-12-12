import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import DestinationsSection from '../components/DestinationsSection'
import BookingSection from '../components/BookingSection'

export default function Destinations() {
  return (
    <>
      <Seo title="Destinations" description="Travel to Ella, Sigiriya, Kandy, Galle, Mirissa, Nuwara Eliya, Yala, Trincomalee, Bentota and Anuradhapura with private transport." />
      <PageHeader title="Popular destinations" text="Choose a place to read more, then ask us to plan the drive." hue={180} />
      <DestinationsSection showHeading={false} />
      <BookingSection />
    </>
  )
}
