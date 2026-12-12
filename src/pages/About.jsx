import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import AboutSection from '../components/AboutSection'
import WhyChooseUs from '../components/WhyChooseUs'
import HowItWorks from '../components/HowItWorks'
import Testimonials from '../components/Testimonials'

export default function About() {
  return (
    <>
      <Seo title="About Us" description="Meet your trusted private transport partner in Sri Lanka: friendly drivers, comfortable vehicles and flexible journeys." />
      <PageHeader title="About us" text="Reliable, comfortable and personal tourist transportation across Sri Lanka." hue={150} />
      <AboutSection showLink={false} />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
    </>
  )
}
