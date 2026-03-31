// Extra (non-schema) data to support the UI requirements
// (amenities + multiple images) without changing the required tables.
const hotelMedia = {
  1: {
    amenities: ['Free Wi-Fi', 'Breakfast included', 'Swimming pool', 'Gym', 'City views'],
    images: [
      'https://images.unsplash.com/photo-1501117716987-c8e1ecb210ff?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1560067174-8943bd0c1d82?auto=format&fit=crop&w=1400&q=80',
    ],
  },
  2: {
    amenities: ['Free parking', 'Spa services', 'Ocean view', 'Room service', 'Concierge'],
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1501117712214-8d2f2fd9e9f1?auto=format&fit=crop&w=1400&q=80',
    ],
  },
  3: {
    amenities: ['Pet-friendly', 'Modern rooms', 'Breakfast available', 'Free Wi-Fi', 'Laundry'],
    images: [
      'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1400&q=80',
    ],
  },
  4: {
    amenities: ['Airport shuttle', 'Family rooms', 'Restaurant', 'Wi-Fi', 'Garden terrace'],
    images: [
      'https://images.unsplash.com/photo-1496412705862-e0088f16f791?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1472220625704-91e1462799b2?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1501117716987-c8e1ecb210ff?auto=format&fit=crop&w=1400&q=80',
    ],
  },
  5: {
    amenities: ['Business center', 'Premium bedding', 'City transport', 'Fitness studio', '24/7 reception'],
    images: [
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1505693319424-bf8c8b06f8f9?auto=format&fit=crop&w=1400&q=80',
    ],
  },
}

module.exports = { hotelMedia }

