import company from '../config/company'

export const whatsappUrl = (text = company.whatsappGreeting) =>
  `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(text)}`

export const mailtoUrl = (subject = company.emailSubject, body = company.emailBody) =>
  `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

export const emptyBooking = {
  name: '',
  email: '',
  whatsapp: '',
  pickup: '',
  dropoff: '',
  date: '',
  passengers: '',
  vehicle: '',
  notes: '',
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^\+?[\d\s\-()]{7,20}$/

export function validateBooking(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your full name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email, for example name@example.com.'
  if (!v.whatsapp.trim()) e.whatsapp = 'Please enter your WhatsApp number with country code.'
  else if (!PHONE_RE.test(v.whatsapp.trim())) e.whatsapp = 'Use digits with country code, for example +44 7700 900123.'
  if (!v.pickup.trim()) e.pickup = 'Tell us where we should pick you up.'
  if (!v.dropoff.trim()) e.dropoff = 'Tell us where you are going.'
  if (!v.date) e.date = 'Choose your travel date.'
  else {
    const today = new Date(); today.setHours(0, 0, 0, 0)
    if (new Date(v.date) < today) e.date = 'The travel date cannot be in the past.'
  }
  const p = Number(v.passengers)
  if (!v.passengers) e.passengers = 'Enter the number of passengers.'
  else if (!Number.isInteger(p) || p < 1 || p > 60) e.passengers = 'Enter a number between 1 and 60.'
  return e
}

export function bookingMessage(v) {
  return [
    `Hello ${company.name}! I would like a quote for transportation in Sri Lanka.`,
    '',
    `Name: ${v.name.trim()}`,
    `Email: ${v.email.trim()}`,
    `WhatsApp: ${v.whatsapp.trim()}`,
    `Pickup: ${v.pickup.trim()}`,
    `Drop-off: ${v.dropoff.trim()}`,
    `Travel date: ${v.date}`,
    `Passengers: ${v.passengers}`,
    `Vehicle preference: ${v.vehicle || 'No preference'}`,
    `Additional requirements: ${v.notes.trim() || 'None'}`,
    '',
    'Please send me a quotation. Thank you!',
  ].join('\n')
}

export const bookingSubject = (v) => `Quote request: ${v.pickup.trim()} to ${v.dropoff.trim()} on ${v.date}`
