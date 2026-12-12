import { Link } from 'react-router-dom'
import { LandscapeArt } from './Art'

export default function CtaBanner() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-forest-900">
      <div className="absolute inset-0 -z-10 opacity-60"><LandscapeArt hue={155} /></div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-900 via-forest-900/80 to-transparent" />
      <div className="container-x py-20 sm:py-24">
        <h2 id="cta-title" className="max-w-2xl text-4xl leading-[1.05] text-white sm:text-6xl">Ready to Explore Sri Lanka?</h2>
        <p className="mt-5 max-w-lg text-lg text-cream/80">Let’s make your Sri Lankan journey unforgettable.</p>
        <Link to="/#booking" className="btn-gold mt-9 text-base">Plan Your Journey</Link>
      </div>
    </section>
  )
}
