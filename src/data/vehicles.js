/**
 * EXAMPLE vehicle categories only. No specific models, prices or fleet
 * availability are claimed. Edit capacities to match your real fleet.
 * To use real photos, drop a file in /public/images/vehicles/<id>.jpg
 * and it will replace the illustration automatically.
 */
export const vehicles = [
  { id: 'economy-car', name: 'Economy Cars', art: 'car', passengers: 'Up to 3', luggage: '2 suitcases (example)', ac: true, suitable: 'Solo travellers and couples on a budget' },
  { id: 'comfortable-sedan', name: 'Comfortable Sedans', art: 'sedan', passengers: 'Up to 3', luggage: '2 to 3 suitcases (example)', ac: true, suitable: 'Airport transfers and city travel' },
  { id: 'premium-suv', name: 'Premium SUVs', art: 'suv', passengers: 'Up to 4', luggage: '3 to 4 suitcases (example)', ac: true, suitable: 'Hill country roads and longer tours' },
  { id: 'family-van', name: 'Family Vans', art: 'van', passengers: 'Up to 8', luggage: '6 to 8 suitcases (example)', ac: true, suitable: 'Families and small groups' },
  { id: 'luxury-van', name: 'Luxury Vans', art: 'van', passengers: 'Up to 7', luggage: '5 to 7 suitcases (example)', ac: true, suitable: 'Premium group travel and VIP guests' },
  { id: 'mini-coach', name: 'Mini Coaches', art: 'coach', passengers: 'Up to 25', luggage: 'Large luggage space (example)', ac: true, suitable: 'Tour groups, weddings and corporate events' },
]
export const vehicleSources = (v) => [`/images/vehicles/${v.id}.jpg`]
