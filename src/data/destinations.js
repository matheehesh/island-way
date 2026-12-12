/**
 * Destinations. Photo order of preference:
 *   1. Your own file in /public/images/destinations/<slug>.jpg  (recommended)
 *   2. The remote URL in `remote` (replace with any licensed photo you prefer)
 *   3. A built-in illustrated fallback, so nothing ever shows as broken.
 */
const wm = (file) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=1200`

export const destinations = [
  {
    slug: 'ella', name: 'Ella', region: 'Hill Country',
    short: 'Misty tea valleys, the Nine Arches Bridge and some of the island’s best hikes.',
    highlights: ['Nine Arches Bridge', 'Little Adam’s Peak', 'Ravana Falls', 'Scenic train rides from Kandy'],
    hue: 152, remote: wm('Nine Arch Bridge, Ella.jpg'),
  },
  {
    slug: 'sigiriya', name: 'Sigiriya', region: 'Cultural Triangle',
    short: 'The ancient rock fortress rising above the jungle, a UNESCO World Heritage Site.',
    highlights: ['Sigiriya Rock Fortress', 'Pidurangala Rock sunrise', 'Dambulla Cave Temple nearby', 'Village safari experiences'],
    hue: 32, remote: wm('Sigiriya.jpg'),
  },
  {
    slug: 'kandy', name: 'Kandy', region: 'Hill Country',
    short: 'The last royal capital, home to the Temple of the Tooth beside a calm lake.',
    highlights: ['Temple of the Sacred Tooth Relic', 'Royal Botanic Gardens, Peradeniya', 'Kandy Lake', 'Cultural dance performances'],
    hue: 18, remote: wm('Temple of the Tooth, Kandy.jpg'),
  },
  {
    slug: 'galle', name: 'Galle', region: 'South Coast',
    short: 'A walled Dutch fort by the sea, full of cafés, boutiques and sunset ramparts.',
    highlights: ['Galle Fort ramparts', 'Galle Lighthouse', 'Dutch Reformed Church', 'Nearby beaches and turtle hatcheries'],
    hue: 200, remote: wm('Galle Fort, Sri Lanka.jpg'),
  },
  {
    slug: 'mirissa', name: 'Mirissa', region: 'South Coast',
    short: 'Golden beaches, surf breaks and seasonal whale watching on the southern coast.',
    highlights: ['Whale and dolphin watching (seasonal)', 'Coconut Tree Hill', 'Parrot Rock', 'Beachfront dining'],
    hue: 188, remote: wm('Mirissa Beach.jpg'),
  },
  {
    slug: 'nuwara-eliya', name: 'Nuwara Eliya', region: 'Tea Country',
    short: 'Cool mountain air, rolling tea estates and colonial-era charm.',
    highlights: ['Tea plantation and factory visits', 'Gregory Lake', 'Horton Plains and World’s End', 'Victoria Park'],
    hue: 140, remote: wm('Nuwara Eliya tea plantation.jpg'),
  },
  {
    slug: 'yala', name: 'Yala National Park', region: 'Wildlife',
    short: 'One of Sri Lanka’s best-known parks for leopards, elephants and birdlife.',
    highlights: ['Jeep safaris', 'Leopard and elephant sightings', 'Coastal scrub and lagoons', 'Nearby Tissamaharama temples'],
    hue: 62, remote: wm('Yala National Park.jpg'),
  },
  {
    slug: 'trincomalee', name: 'Trincomalee', region: 'East Coast',
    short: 'Deep natural harbour, calm blue bays and some of the east coast’s finest beaches.',
    highlights: ['Nilaveli and Uppuveli beaches', 'Pigeon Island snorkelling', 'Koneswaram Temple', 'Kanniya hot springs'],
    hue: 205, remote: wm('Trincomalee.jpg'),
  },
  {
    slug: 'bentota', name: 'Bentota', region: 'West Coast',
    short: 'A relaxed resort coast with river cruises, water sports and wide sandy beaches.',
    highlights: ['Bentota River safari', 'Water sports', 'Ayurveda wellness centres', 'Easy access from the airport'],
    hue: 172, remote: wm('Bentota Beach.jpg'),
  },
  {
    slug: 'anuradhapura', name: 'Anuradhapura', region: 'Ancient Cities',
    short: 'Sri Lanka’s first great capital, with sacred stupas and ancient Buddhist sites.',
    highlights: ['Sri Maha Bodhi', 'Ruwanwelisaya Stupa', 'Jetavanaramaya', 'Mihintale nearby'],
    hue: 40, remote: wm('Ruwanwelisaya.jpg'),
  },
]

export const destinationSources = (d) => [`/images/destinations/${d.slug}.jpg`, d.remote]
