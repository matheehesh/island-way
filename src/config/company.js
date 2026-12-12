/**
 * ─────────────────────────────────────────────────────────────
 *  CENTRAL COMPANY CONFIGURATION
 *  Edit this one file to change the brand name, contact details,
 *  opening hours and social links across the whole website.
 *  Keep contact details here so all website links and displays stay in sync.
 * ─────────────────────────────────────────────────────────────
 */
const company = {
  // PLACEHOLDER: temporary brand name. Used by the logo, footer, page titles and messages.
  name: 'ISLAND WAY',
  nameSuffix: 'Private Transport',
  tagline: 'Your Journey. Our Priority.',
  shortDescription:
    'Private, comfortable and reliable tourist transportation across Sri Lanka, from airport arrival to your final farewell.',

  // International format, digits only (no +, spaces or dashes).
  whatsappNumber: '94740577922',
  phoneDisplay: '+94740577922',
  email: 'matheehesh2002@gmail.com',

  // PLACEHOLDER
  address: 'Your business address, City, Sri Lanka',
  hours: [
    { days: 'Monday to Sunday', time: 'PLACEHOLDER: e.g. 6:00 AM to 10:00 PM' },
  ],
  responseNote: 'We usually reply as soon as we can during opening hours.',

  // Set a link to '' to hide that icon. These point to the platform home pages until you add your own.
  social: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    tripadvisor: 'https://www.tripadvisor.com/',
    youtube: '',
  },

  // Pre-filled messages
  whatsappGreeting:
    "Hello! I'm planning a trip to Sri Lanka and would like to inquire about your transportation services.",
  emailSubject: 'Transportation inquiry for my Sri Lanka trip',
  emailBody:
    "Hello,\n\nI'm planning a trip to Sri Lanka and would like to inquire about your transportation services.\n\nTravel dates:\nNumber of passengers:\nPickup location:\nDrop-off location:\n\nThank you.",
}

export const isWhatsAppConfigured = /^\d{8,15}$/.test(company.whatsappNumber)
export const isEmailConfigured = !company.email.endsWith('.example')

export default company
