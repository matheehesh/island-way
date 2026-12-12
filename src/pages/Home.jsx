import Seo from '../components/Seo'
import Hero from '../components/Hero'
import TrustStrip from '../components/TrustStrip'
import BookingSection from '../components/BookingSection'
import AboutSection from '../components/AboutSection'
import ServicesSection from '../components/ServicesSection'
import DestinationsSection from '../components/DestinationsSection'
import VehiclesSection from '../components/VehiclesSection'
import WhyChooseUs from '../components/WhyChooseUs'
import HowItWorks from '../components/HowItWorks'
import Testimonials from '../components/Testimonials'
import ContactSection from '../components/ContactSection'

export default function Home() {
  return (
    <>
      <Seo title="Private Tourist Transport in Sri Lanka" description="Private airport transfers, island-wide tours and custom journeys across Sri Lanka. Request a quote on WhatsApp or email." />
      <Hero />
      <TrustStrip />
      <BookingSection />
      <AboutSection />
      <ServicesSection />
      <DestinationsSection />
      <VehiclesSection />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <ContactSection />
    </>
  )
}
