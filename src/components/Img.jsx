import { useState } from 'react'

/**
 * Tries each source in order. If all fail, renders `fallback`
 * so the layout never shows a broken image.
 */
export default function Img({ sources = [], alt = '', className = '', fallback = null, eager = false }) {
  const [i, setI] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const src = sources[i]
  if (!src) return fallback
  return (
    <img
      key={src}
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => { setLoaded(false); setI((n) => n + 1) }}
      className={`${className} transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
    />
  )
}
