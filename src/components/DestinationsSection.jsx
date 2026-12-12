import { useEffect, useState, useCallback } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import DestinationCard from './DestinationCard'
import DestinationModal from './DestinationModal'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { destinations } from '../data/destinations'

// Magazine-style mosaic on large screens (4 columns, 4 rows of 280px)
const layout = (i) => ({
  0: 'sm:col-span-2 lg:row-span-2 lg:col-span-2',
  5: 'lg:row-span-2',
  6: 'lg:col-span-2',
  8: 'lg:col-span-2',
  9: 'sm:col-span-2 lg:col-span-1',
}[i] || '')

export default function DestinationsSection({ showHeading = true, showLink = true }) {
  const [active, setActive] = useState(null)
  const { hash } = useLocation()
  const navigate = useNavigate()

  // Deep link: /destinations#ella opens that destination
  useEffect(() => {
    const d = destinations.find((x) => `#${x.slug}` === hash)
    if (d) setTimeout(() => setActive(d), 700)
  }, [hash])

  const close = useCallback(() => { setActive(null); if (hash) navigate({ hash: '' }, { replace: true }) }, [hash, navigate])

  return (
    <section id="destinations" aria-labelledby="dest-title" className="section destinations-section bg-forest-900 text-white">
      <div className="container-x">
        {showHeading && (
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading light id="dest-title" title="Popular Sri Lankan Destinations" text="Ancient cities, misty tea country, wild safaris and golden coastlines. Tell us where, and we’ll take you there." />
            {showLink && <Link to="/destinations" className="btn-ghost-light self-start sm:self-auto">See all destinations</Link>}
          </div>
        )}
        <div className={`${showHeading ? 'mt-14' : ''} grid auto-rows-[280px] grid-flow-dense gap-4 sm:grid-cols-2 lg:grid-cols-4`}>
          {destinations.map((d, i) => (
            <Reveal key={d.slug} delay={(i % 4) * 0.05} className={`flex ${layout(i)}`}>
              <DestinationCard destination={d} large={i === 0} onExplore={setActive} className="w-full" />
            </Reveal>
          ))}
        </div>
      </div>
      <DestinationModal destination={active} onClose={close} />
    </section>
  )
}
