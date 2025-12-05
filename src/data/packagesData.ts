import {
  Building2,
  Palmtree,
  Ship,
  ShoppingBag,
  Home,
  Waves,
  Sparkles,
  Sun,
  Landmark,
  Mountain,
  Church,
  TreePine,
  Map as MapIcon,
} from "lucide-react";

export interface PackageHighlight {
  name: string;
  icon: any;
}

export interface PackageActivity {
  day: number;
  title: string;
  activities: string[];
}

export interface PackageMapLocation {
  name: string;
  coordinates: [number, number];
  type: "destination" | "highlight";
}

export interface Package {
  title: string;
  destination: string;
  duration: string;
  price: string;
  rating: number;
  reviews: number;
  image: string;
  images: string[];
  highlights: PackageHighlight[];
  included: string[];
  description: string;
  mapLocations: PackageMapLocation[];
  itinerary: PackageActivity[];
}

export const packagesData: Record<string, Package> = {
  "dubai-adventure": {
    title: "Dubai Adventure",
    destination: "Dubai, UAE",
    duration: "5 Days / 4 Nights",
    price: "$1,299",
    rating: 4.8,
    reviews: 256,
    image: "/Dubaiadventure.jpg",
    images: [
      "/Dubaiadventure.jpg",
      "/dubaiadventureleft.jpg",
      "/Dubaiadventuregallerybottom.jpg",
      "/Dubaiadventuregalleryright.jpg",
      "/Dubaiadventuregallerytop.jpg"
    ],
    highlights: [
      { name: "Burj Khalifa", icon: Building2 },
      { name: "Desert Safari", icon: Palmtree },
      { name: "Marina Cruise", icon: Ship },
      { name: "Gold Souk Tour", icon: ShoppingBag }
    ],
    included: ["Flights", "4-Star Hotel", "Breakfast", "Airport Transfers"],
    description: "Experience the perfect blend of modern luxury and Arabian culture in Dubai. From towering skyscrapers to golden deserts, this package offers an unforgettable journey through one of the world's most dynamic cities.",
    mapLocations: [
      { name: "Dubai Marina", coordinates: [55.1400, 25.0800] as [number, number], type: "destination" as const },
      { name: "Burj Khalifa", coordinates: [55.2744, 25.1972] as [number, number], type: "highlight" as const },
      { name: "Desert Safari Area", coordinates: [55.3800, 24.8500] as [number, number], type: "highlight" as const },
      { name: "Gold Souk", coordinates: [55.2900, 25.2700] as [number, number], type: "highlight" as const }
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Marina Exploration",
        activities: [
          "Arrival at Dubai International Airport",
          "Check-in at 4-star hotel in Dubai Marina",
          "Evening Dubai Marina cruise with dinner",
          "Welcome orientation and briefing"
        ]
      },
      {
        day: 2,
        title: "Modern Dubai Tour",
        activities: [
          "Visit Burj Khalifa - World's tallest building",
          "Dubai Mall shopping and lunch",
          "Dubai Fountain show",
          "Evening at leisure"
        ]
      },
      {
        day: 3,
        title: "Desert Safari Adventure",
        activities: [
          "Morning at leisure or optional activities",
          "Afternoon desert safari with dune bashing",
          "Sunset camel ride",
          "BBQ dinner with traditional entertainment"
        ]
      },
      {
        day: 4,
        title: "Cultural & Shopping Experience",
        activities: [
          "Visit Gold Souk and Spice Souk",
          "Dubai Museum and Al Fahidi Historical District",
          "Abra ride across Dubai Creek",
          "Afternoon shopping at traditional markets"
        ]
      },
      {
        day: 5,
        title: "Departure",
        activities: [
          "Breakfast at hotel",
          "Last-minute shopping or leisure time",
          "Check-out and airport transfer",
          "Departure from Dubai"
        ]
      }
    ]
  },
  "maldives-paradise": {
    title: "Maldives Paradise",
    destination: "Maldives",
    duration: "7 Days / 6 Nights",
    price: "$2,499",
    rating: 4.9,
    reviews: 412,
    image: "/Maldives Paradise.jpg",
    images: [
      "/Maldives Paradise.jpg",
      "/maldivegallerytop.jpg",
      "/maldiveright.jpg"
    ],
    highlights: [
      { name: "Private Villa", icon: Home },
      { name: "Snorkeling", icon: Waves },
      { name: "Spa Treatment", icon: Sparkles },
      { name: "Sunset Cruise", icon: Ship }
    ],
    included: ["Flights", "Luxury Resort", "All Meals", "Water Sports"],
    description: "Escape to paradise with this luxurious Maldives package. Enjoy pristine beaches, crystal-clear waters, and world-class hospitality in your private villa surrounded by turquoise lagoons.",
    mapLocations: [
      { name: "Malé", coordinates: [73.5093, 4.1755] as [number, number], type: "destination" as const },
      { name: "Resort Island", coordinates: [73.4500, 4.2000] as [number, number], type: "highlight" as const }
    ],
    itinerary: [
      { day: 1, title: "Arrival & Resort Transfer", activities: ["Arrival at Malé Airport", "Speedboat transfer to resort", "Check-in to overwater villa", "Welcome cocktail and orientation"] },
      { day: 2, title: "Beach & Water Activities", activities: ["Breakfast with ocean view", "Snorkeling in house reef", "Beach volleyball and water sports", "Romantic sunset cruise"] },
      { day: 3, title: "Spa & Relaxation", activities: ["Couples spa treatment", "Yoga session on the beach", "Lunch at underwater restaurant", "Leisure time at infinity pool"] },
      { day: 4, title: "Island Hopping", activities: ["Visit local fishing village", "Traditional Maldivian lunch", "Dolphin watching", "Beach BBQ dinner"] },
      { day: 5, title: "Adventure Day", activities: ["Scuba diving or jet skiing", "Beach picnic lunch", "Kayaking through mangroves", "Stargazing dinner"] },
      { day: 6, title: "Leisure & Departure Prep", activities: ["Final beach relaxation", "Souvenir shopping", "Farewell dinner", "Packing and checkout preparation"] },
      { day: 7, title: "Departure", activities: ["Breakfast at villa", "Resort transfer", "Departure from Malé"] }
    ]
  },
  "european-explorer": {
    title: "European Explorer",
    destination: "Paris, Rome, Barcelona",
    duration: "10 Days / 9 Nights",
    price: "$3,199",
    rating: 4.7,
    reviews: 328,
    image: "EuropeanExplorer.jpg",
    images: [
      "/EuropeanExplorer.jpg",
      "/europeanexplorergalleryright.jpg",
      "/europeanexplorergalleryleft.jpg",
      "/europeanexplorerbottom.jpg"
    ],
    highlights: [
      { name: "Eiffel Tower", icon: Landmark },
      { name: "Colosseum", icon: Building2 },
      { name: "Sagrada Familia", icon: Church },
      { name: "City Tours", icon: MapIcon }
    ],
    included: ["Flights", "Hotels", "Breakfast", "Inter-city Transfers"],
    description: "Discover the magic of Europe's most iconic cities. This comprehensive tour takes you through the romantic streets of Paris, ancient wonders of Rome, and vibrant culture of Barcelona.",
    mapLocations: [
      { name: "Paris - Eiffel Tower", coordinates: [2.2945, 48.8584] as [number, number], type: "destination" as const },
      { name: "Rome - Colosseum", coordinates: [12.4924, 41.8902] as [number, number], type: "destination" as const },
      { name: "Barcelona - Sagrada Familia", coordinates: [2.1744, 41.4036] as [number, number], type: "destination" as const }
    ],
    itinerary: [
      { day: 1, title: "Arrival in Paris", activities: ["Arrival at Paris CDG Airport", "Hotel check-in", "Evening Seine River cruise", "Welcome dinner"] },
      { day: 2, title: "Paris Highlights", activities: ["Eiffel Tower visit", "Champs-Élysées stroll", "Arc de Triomphe", "Lunch at Parisian café"] },
      { day: 3, title: "Art & Culture", activities: ["Louvre Museum", "Notre-Dame Cathedral area", "Latin Quarter exploration", "Optional Moulin Rouge show"] },
      { day: 4, title: "Travel to Rome", activities: ["Morning flight to Rome", "Hotel check-in", "Afternoon walking tour", "Italian dinner"] },
      { day: 5, title: "Ancient Rome", activities: ["Colosseum guided tour", "Roman Forum", "Palatine Hill", "Trevi Fountain"] },
      { day: 6, title: "Vatican & Departure", activities: ["Vatican Museums", "Sistine Chapel", "St. Peter's Basilica", "Evening train to Barcelona"] },
      { day: 7, title: "Barcelona Arrival", activities: ["Arrive in Barcelona", "Hotel check-in", "Las Ramblas walk", "Gothic Quarter dinner"] },
      { day: 8, title: "Gaudí's Masterpieces", activities: ["Sagrada Familia", "Park Güell", "Casa Batlló", "Tapas dinner"] },
      { day: 9, title: "Beach & Leisure", activities: ["Barceloneta Beach", "Shopping at Boqueria Market", "Montjuïc viewpoint", "Farewell dinner"] },
      { day: 10, title: "Departure", activities: ["Breakfast", "Last-minute shopping", "Airport transfer", "Departure"] }
    ]
  },
  "thailand-discovery": {
    title: "Thailand Discovery",
    destination: "Bangkok, Phuket, Krabi",
    duration: "8 Days / 7 Nights",
    price: "$1,799",
    rating: 4.8,
    reviews: 389,
    image: "ThailandDiscovery.jpg",
    images: [
      "/ThailandDiscovery.jpg",
      "/ThailandDiscoverygallerytop.jpg",
      "/ThailandDiscoverygalleryleft.jpg",
      "/ThailandDiscoverygallerybottom.jpg"
    ],
    highlights: [
      { name: "Grand Palace", icon: Landmark },
      { name: "Island Hopping", icon: Waves },
      { name: "Night Markets", icon: ShoppingBag },
      { name: "Thai Massage", icon: Sparkles }
    ],
    included: ["Flights", "Hotels", "Breakfast", "Guided Tours"],
    description: "Immerse yourself in Thailand's rich culture, pristine beaches, and vibrant street life. Experience the perfect balance of urban excitement and tropical paradise.",
    mapLocations: [
      { name: "Bangkok - Grand Palace", coordinates: [100.4913, 13.7500] as [number, number], type: "destination" as const },
      { name: "Phuket", coordinates: [98.3923, 7.8804] as [number, number], type: "destination" as const },
      { name: "Krabi", coordinates: [98.9063, 8.0863] as [number, number], type: "destination" as const }
    ],
    itinerary: [
      { day: 1, title: "Bangkok Arrival", activities: ["Arrive Bangkok", "Hotel check-in", "Evening Chao Phraya River cruise", "Night market visit"] },
      { day: 2, title: "Bangkok Temples", activities: ["Grand Palace", "Wat Phra Kaew", "Wat Pho (Reclining Buddha)", "Traditional Thai massage"] },
      { day: 3, title: "Bangkok to Phuket", activities: ["Morning flight to Phuket", "Beach resort check-in", "Patong Beach relaxation", "Seafood dinner"] },
      { day: 4, title: "Island Hopping", activities: ["Phi Phi Islands tour", "Maya Bay visit", "Snorkeling", "Beach BBQ"] },
      { day: 5, title: "Phuket to Krabi", activities: ["Transfer to Krabi", "Ao Nang Beach", "Rock climbing option", "Sunset viewpoint"] },
      { day: 6, title: "Four Islands Tour", activities: ["Railay Beach", "Phra Nang Cave Beach", "Chicken Island", "Snorkeling"] },
      { day: 7, title: "Leisure & Culture", activities: ["Tiger Cave Temple", "Hot springs visit", "Emerald Pool", "Thai cooking class"] },
      { day: 8, title: "Departure", activities: ["Morning beach walk", "Check-out", "Airport transfer", "Departure"] }
    ]
  },
  "egypt-heritage": {
    title: "Egypt Heritage",
    destination: "Cairo, Luxor, Aswan",
    duration: "6 Days / 5 Nights",
    price: "$1,599",
    rating: 4.9,
    reviews: 274,
    image: "EgyptHeritage.jpg",
    images: [
      "/EgyptHeritage.jpg",
      "/EgyptHeritagegallerytop.jpg",
      "/EgyptHeritageleft.jpg",
      "/EgyptHeritagebottom.jpg"
    ],
    highlights: [
      { name: "Pyramids of Giza", icon: Mountain },
      { name: "Nile Cruise", icon: Ship },
      { name: "Valley of Kings", icon: Landmark },
      { name: "Egyptian Museum", icon: Building2 }
    ],
    included: ["Flights", "4-Star Hotels", "All Meals", "Expert Guide"],
    description: "Journey through 5,000 years of history in Egypt. Explore ancient pyramids, cruise the legendary Nile, and discover treasures of pharaohs in this unforgettable heritage tour.",
    mapLocations: [
      { name: "Cairo - Pyramids of Giza", coordinates: [31.1342, 29.9792] as [number, number], type: "destination" as const },
      { name: "Luxor - Valley of Kings", coordinates: [32.6014, 25.7400] as [number, number], type: "destination" as const },
      { name: "Aswan", coordinates: [32.8998, 24.0889] as [number, number], type: "destination" as const }
    ],
    itinerary: [
      { day: 1, title: "Cairo Arrival", activities: ["Arrive Cairo Airport", "Hotel check-in", "Egyptian Museum visit", "Welcome dinner"] },
      { day: 2, title: "Pyramids & Sphinx", activities: ["Giza Pyramids tour", "Great Sphinx", "Solar Boat Museum", "Sound & Light show"] },
      { day: 3, title: "Cairo to Luxor", activities: ["Flight to Luxor", "Karnak Temple", "Luxor Temple", "Board Nile cruise ship"] },
      { day: 4, title: "Valley of the Kings", activities: ["West Bank exploration", "Valley of Kings tombs", "Hatshepsut Temple", "Sail to Aswan"] },
      { day: 5, title: "Aswan Highlights", activities: ["Philae Temple", "High Dam", "Unfinished Obelisk", "Felucca sailing"] },
      { day: 6, title: "Return & Departure", activities: ["Optional Abu Simbel tour", "Flight to Cairo", "Last-minute shopping", "Departure"] }
    ]
  },
  "bali-retreat": {
    title: "Bali Retreat",
    destination: "Bali, Indonesia",
    duration: "7 Days / 6 Nights",
    price: "$1,899",
    rating: 4.8,
    reviews: 445,
    image: "Baliretreat.jpg",
    images: [
      "/Baliretreat.jpg",
      "/baliretreatgallerytop.jpg",
      "/baliretreatgalleryleft.jpg",
      "/baliretreatgallerybottom.jpg"
    ],
    highlights: [
      { name: "Ubud Rice Terraces", icon: TreePine },
      { name: "Beach Clubs", icon: Sun },
      { name: "Temple Tours", icon: Church },
      { name: "Balinese Spa", icon: Sparkles }
    ],
    included: ["Flights", "Villa Stay", "Breakfast", "Private Driver"],
    description: "Find your inner peace in Bali's enchanting landscapes. This retreat combines spiritual wellness, cultural immersion, and tropical luxury in Indonesia's Island of the Gods.",
    mapLocations: [
      { name: "Ubud - Rice Terraces", coordinates: [115.2550, 8.5069] as [number, number], type: "destination" as const },
      { name: "Seminyak Beach", coordinates: [115.1667, 8.6908] as [number, number], type: "highlight" as const },
      { name: "Tanah Lot Temple", coordinates: [115.0868, 8.6211] as [number, number], type: "highlight" as const }
    ],
    itinerary: [
      { day: 1, title: "Arrival & Ubud", activities: ["Arrive Denpasar Airport", "Transfer to Ubud villa", "Massage welcome", "Organic dinner"] },
      { day: 2, title: "Cultural Immersion", activities: ["Tegalalang Rice Terraces", "Coffee plantation", "Tirta Empul Temple", "Traditional dance"] },
      { day: 3, title: "Spiritual Journey", activities: ["Sunrise yoga", "Meditation session", "Sacred Monkey Forest", "Balinese cooking class"] },
      { day: 4, title: "Beach Transfer", activities: ["Transfer to Seminyak", "Beach club afternoon", "Sunset at Tanah Lot", "Seafood dinner"] },
      { day: 5, title: "Island Adventure", activities: ["Nusa Penida day trip", "Kelingking Beach", "Angel's Billabong", "Snorkeling"] },
      { day: 6, title: "Wellness & Leisure", activities: ["Spa day with treatments", "Beach yoga", "Shopping at boutiques", "Farewell dinner"] },
      { day: 7, title: "Departure", activities: ["Sunrise beach walk", "Last breakfast", "Airport transfer", "Departure"] }
    ]
  }
};