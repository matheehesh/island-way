import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import ContactSection from '../components/ContactSection'
import BookingSection from '../components/BookingSection'

export default function Contact() {
  return (
    <>
      <Seo title="Contact" description="Contact us on WhatsApp or email to plan private transportation for your trip to Sri Lanka." />
      <PageHeader title="Contact us" text="We’re a message away. Reach us on WhatsApp or email." hue={200} />
      <ContactSection showHeading={false} />
      <BookingSection />
    </>
  )
}
