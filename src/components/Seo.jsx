import { useEffect } from 'react'
import company from '../config/company'

export default function Seo({ title, description }) {
  useEffect(() => {
    document.title = `${title} | ${company.name} ${company.nameSuffix}`
    let m = document.querySelector('meta[name="description"]')
    if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m) }
    if (description) m.setAttribute('content', description)
  }, [title, description])
  return null
}
