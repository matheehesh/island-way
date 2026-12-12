import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import ServicesSection from '../components/ServicesSection'
import HowItWorks from '../components/HowItWorks'
import BookingSection from '../components/BookingSection'

export default function Services() {
  return (
    <>
      <Seo title="Our Services" description="Airport transfers, private tourist transport, island-wide tours, hotel transfers, corporate travel and custom packages in Sri Lanka." />
      <PageHeader title="Our transportation services" text="From your first airport pickup to your last hotel transfer." hue={30} />
      <ServicesSection showHeading={false} />
      <HowItWorks />
      <BookingSection />
    </>
  )
}
