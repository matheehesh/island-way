export const services = [
  {
    id: 'airport-transfers', icon: 'Plane', title: 'Airport Transfers', hue: 205,
    short: 'Meet-and-greet pickups and drop-offs at Bandaranaike International Airport (CMB).',
    details: [
      'Pickup and drop-off at Bandaranaike International Airport (CMB)',
      'Comfortable transfer to your hotel or first destination',
      'Share your flight details so we can plan around your arrival',
    ],
    remote: '',
  },
  {
    id: 'private-tourist-transport', icon: 'Car', title: 'Private Tourist Transportation', hue: 150,
    short: 'A private vehicle for individuals, couples and families, on your schedule.',
    details: [
      'Private vehicles for individuals, couples and families',
      'Flexible schedules with time to stop and explore',
      'Journeys shaped around your interests',
    ],
    remote: '',
  },
  {
    id: 'island-wide-tours', icon: 'Map', title: 'Island-Wide Tours', hue: 30,
    short: 'Travel the whole island, from ancient cities to hill country and the coast.',
    details: [
      'Transportation across Sri Lanka',
      'Visit popular destinations at your own pace',
      'Multi-day journeys with a consistent vehicle',
    ],
    remote: '',
  },
  {
    id: 'hotel-transfers', icon: 'Hotel', title: 'Hotel Transfers', hue: 18,
    short: 'Easy transfers between hotels, resorts and nearby attractions.',
    details: [
      'Comfortable transport between hotels',
      'Trips to attractions and restaurants',
      'Fixed or flexible pickup times',
    ],
    remote: '',
  },
  {
    id: 'business-corporate', icon: 'Briefcase', title: 'Business & Corporate Transportation', hue: 215,
    short: 'Professional transport for business visitors and corporate travellers.',
    details: [
      'Professional service for business visitors',
      'Transfers for meetings, events and delegations',
      'Options for groups and corporate accounts',
    ],
    remote: '',
  },
  {
    id: 'custom-packages', icon: 'Sparkles', title: 'Customized Travel Packages', hue: 280,
    short: 'Transportation designed around your dates, interests and budget.',
    details: [
      'Tailored routes and schedules',
      'Combine airport transfers, tours and hotel moves',
      'Tell us what you need and we will build the plan',
    ],
    remote: '',
  },
]

export const serviceSources = (s) => [`/images/services/${s.id}.jpg`, s.remote].filter(Boolean)
