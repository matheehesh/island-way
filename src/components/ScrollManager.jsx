import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Scrolls to #hash targets (even after a page change) and to the top on new pages. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) { window.scrollTo({ top: 0, behavior: 'instant' }); return }
    let tries = 0
    const go = () => {
      const el = document.getElementById(hash.slice(1))
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else if (tries++ < 20) setTimeout(go, 80)
    }
    setTimeout(go, 60)
  }, [pathname, hash])
  return null
}
