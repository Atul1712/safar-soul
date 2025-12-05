import type { BlogAuthor } from '@/types/blog';

export interface AuthorProfile extends BlogAuthor {
  id: string;
  title: string;
  extendedBio: string;
  location: string;
  website?: string;
  email?: string;
  articlesCount: number;
  yearsExperience: number;
  specialties: string[];
  social?: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
  featuredPosts?: string[];
}

export const authorsData: Record<string, AuthorProfile> = {
  "sarah-johnson": {
    id: "sarah-johnson",
    name: "Sarah Johnson",
    avatar: "SJ",
    title: "Travel Writer & Dubai Expert",
    bio: "Travel writer and Dubai resident with a passion for discovering hidden treasures.",
    extendedBio: "Sarah is a passionate travel writer and Dubai resident with over 8 years of experience exploring the hidden gems of the UAE. She specializes in uncovering authentic experiences and sharing insider tips with fellow travelers. Her work has been featured in major travel publications and she's known for her detailed guides on Middle Eastern destinations.",
    location: "Dubai, UAE",
    website: "https://sarahjohnson.travel",
    email: "sarah@example.com",
    articlesCount: 24,
    yearsExperience: 8,
    specialties: ["Dubai", "UAE", "Middle East Travel", "Hidden Gems", "Cultural Experiences"],
    social: {
      facebook: "https://facebook.com/sarahjohnson",
      twitter: "https://twitter.com/sarahjohnson",
      linkedin: "https://linkedin.com/in/sarahjohnson",
      instagram: "https://instagram.com/sarahjohnson",
    },
    featuredPosts: ["1", "3", "12"],
  },
  "michael-chen": {
    id: "michael-chen",
    name: "Michael Chen",
    avatar: "MC",
    title: "Tropical Travel Expert",
    bio: "Tropical travel expert and marine conservation advocate.",
    extendedBio: "Michael is a marine conservation advocate and tropical travel specialist with unique insights into island destinations and underwater adventures. With a background in marine biology, he brings scientific perspective to travel writing about ocean ecosystems and sustainable tourism practices.",
    location: "Maldives",
    website: "https://michaelchen.travel",
    email: "michael@example.com",
    articlesCount: 18,
    yearsExperience: 6,
    specialties: ["Maldives", "Marine Life", "Island Travel", "Sustainable Tourism", "Diving"],
    social: {
      facebook: "https://facebook.com/michaelchen",
      twitter: "https://twitter.com/michaelchen",
      linkedin: "https://linkedin.com/in/michaelchen",
      instagram: "https://instagram.com/michaelchen",
    },
    featuredPosts: ["2"],
  },
  "david-kumar": {
    id: "david-kumar",
    name: "David Kumar",
    avatar: "DK",
    title: "Adventure Travel Specialist",
    bio: "Adventure travel specialist and thrill-seeker.",
    extendedBio: "David is an adrenaline junkie turned professional adventure travel writer. He has explored over 50 countries seeking the most thrilling experiences, from skydiving over Dubai to climbing Mount Kilimanjaro. His expertise lies in extreme sports and adventure tourism safety.",
    location: "Dubai, UAE",
    website: "https://davidkumar.adventures",
    email: "david@example.com",
    articlesCount: 31,
    yearsExperience: 10,
    specialties: ["Adventure", "Extreme Sports", "Skydiving", "Rock Climbing", "Desert Safari"],
    social: {
      facebook: "https://facebook.com/davidkumar",
      twitter: "https://twitter.com/davidkumar",
      instagram: "https://instagram.com/davidkumar",
    },
    featuredPosts: ["4"],
  },
  "lisa-anderson": {
    id: "lisa-anderson",
    name: "Lisa Anderson",
    avatar: "LA",
    title: "Professional Travel Photographer",
    bio: "Professional travel photographer and visual storyteller.",
    extendedBio: "Lisa is an award-winning travel photographer whose work has been featured in National Geographic and Conde Nast Traveler. She specializes in landscape and cultural photography, teaching travelers how to capture stunning images of their journeys.",
    location: "Paris, France",
    website: "https://lisanderson.photo",
    email: "lisa@example.com",
    articlesCount: 15,
    yearsExperience: 7,
    specialties: ["Photography", "Travel Tips", "Camera Equipment", "Post-Processing", "Visual Storytelling"],
    social: {
      facebook: "https://facebook.com/lisanderson",
      twitter: "https://twitter.com/lisanderson",
      linkedin: "https://linkedin.com/in/lisanderson",
      instagram: "https://instagram.com/lisanderson",
    },
    featuredPosts: ["5"],
  },
  "james-martinez": {
    id: "james-martinez",
    name: "James Martinez",
    avatar: "JM",
    title: "Budget Travel Expert",
    bio: "Budget travel expert and backpacker.",
    extendedBio: "James has been traveling the world on a budget for over 12 years, visiting 80+ countries while spending less than $50 per day. He specializes in finding amazing deals, free activities, and authentic local experiences that don't break the bank.",
    location: "Barcelona, Spain",
    website: "https://jamesmartinez.budget",
    email: "james@example.com",
    articlesCount: 42,
    yearsExperience: 12,
    specialties: ["Budget Travel", "Backpacking", "Europe", "Southeast Asia", "Travel Hacking"],
    social: {
      facebook: "https://facebook.com/jamesmartinez",
      twitter: "https://twitter.com/jamesmartinez",
      instagram: "https://instagram.com/jamesmartinez",
    },
    featuredPosts: ["6"],
  },
  "sophia-lee": {
    id: "sophia-lee",
    name: "Sophia Lee",
    avatar: "SL",
    title: "Mediterranean Travel Specialist",
    bio: "Mediterranean travel specialist.",
    extendedBio: "Sophia is a Mediterranean travel expert with deep knowledge of Greek, Italian, and Spanish cultures. She spent her childhood hopping between Greek islands and now helps travelers discover the authentic Mediterranean experience beyond the tourist crowds.",
    location: "Santorini, Greece",
    website: "https://sophialee.mediterranean",
    email: "sophia@example.com",
    articlesCount: 19,
    yearsExperience: 5,
    specialties: ["Greece", "Mediterranean", "Islands", "Food & Wine", "Cultural Travel"],
    social: {
      facebook: "https://facebook.com/sophialee",
      twitter: "https://twitter.com/sophialee",
      instagram: "https://instagram.com/sophialee",
    },
    featuredPosts: ["7"],
  },
  "robert-taylor": {
    id: "robert-taylor",
    name: "Robert Taylor",
    avatar: "RT",
    title: "Wildlife Photographer & Conservationist",
    bio: "Wildlife photographer and conservationist.",
    extendedBio: "Robert is a wildlife photographer and conservationist who has spent 15 years documenting African wildlife. His work supports various conservation efforts, and he leads exclusive photography safaris that combine adventure with education about ecosystem preservation.",
    location: "Nairobi, Kenya",
    website: "https://roberttaylor.wildlife",
    email: "robert@example.com",
    articlesCount: 27,
    yearsExperience: 15,
    specialties: ["Africa", "Safari", "Wildlife Photography", "Conservation", "Ethiopia"],
    social: {
      facebook: "https://facebook.com/roberttaylor",
      twitter: "https://twitter.com/roberttaylor",
      linkedin: "https://linkedin.com/in/roberttaylor",
      instagram: "https://instagram.com/roberttaylor",
    },
    featuredPosts: ["8"],
  },
  "alex-brown": {
    id: "alex-brown",
    name: "Alex Brown",
    avatar: "AB",
    title: "Digital Nomad & Remote Work Consultant",
    bio: "Digital nomad and remote work consultant.",
    extendedBio: "Alex has been a digital nomad for 8 years, working from over 40 countries while helping companies implement remote work policies. He specializes in productivity tools, co-living spaces, and building sustainable location-independent careers.",
    location: "Lisbon, Portugal",
    website: "https://alexbrown.nomad",
    email: "alex@example.com",
    articlesCount: 33,
    yearsExperience: 8,
    specialties: ["Digital Nomad", "Remote Work", "Travel Tips", "Productivity", "Co-living"],
    social: {
      facebook: "https://facebook.com/alexbrown",
      twitter: "https://twitter.com/alexbrown",
      linkedin: "https://linkedin.com/in/alexbrown",
      instagram: "https://instagram.com/alexbrown",
    },
    featuredPosts: ["9"],
  },
  "emma-wilson": {
    id: "emma-wilson",
    name: "Emma Wilson",
    avatar: "EW",
    title: "European Travel Expert",
    bio: "European travel expert.",
    extendedBio: "Emma is a European travel specialist who has explored every corner of the continent multiple times. She focuses on off-the-beaten-path destinations, hidden gems, and helping travelers avoid tourist traps while discovering authentic European experiences.",
    location: "Prague, Czech Republic",
    website: "https://emmawilson.europe",
    email: "emma@example.com",
    articlesCount: 21,
    yearsExperience: 6,
    specialties: ["Europe", "Hidden Gems", "Eastern Europe", "Rail Travel", "Budget Europe"],
    social: {
      facebook: "https://facebook.com/emmawilson",
      twitter: "https://twitter.com/emmawilson",
      instagram: "https://instagram.com/emmawilson",
    },
    featuredPosts: ["10"],
  },
  "david-chen": {
    id: "david-chen",
    name: "David Chen",
    avatar: "DC",
    title: "Luxury Travel Consultant",
    bio: "Luxury travel consultant.",
    extendedBio: "David is a luxury travel consultant who designs exclusive experiences for high-net-worth clients. With connections at top hotels and resorts worldwide, he specializes in creating personalized itineraries that combine comfort, exclusivity, and authentic cultural experiences.",
    location: "Singapore",
    website: "https://davidchen.luxury",
    email: "david@example.com",
    articlesCount: 16,
    yearsExperience: 9,
    specialties: ["Luxury", "Travel Tips", "Planning", "5-Star Hotels", "Exclusive Experiences"],
    social: {
      facebook: "https://facebook.com/davidchen",
      twitter: "https://twitter.com/davidchen",
      linkedin: "https://linkedin.com/in/davidchen",
      instagram: "https://instagram.com/davidchen",
    },
    featuredPosts: ["11"],
  },
};

/**
 * Get author profile by ID
 */
export function getAuthorProfile(authorId: string): AuthorProfile | null {
  return authorsData[authorId] || null;
}

/**
 * Get all author profiles
 */
export function getAllAuthorProfiles(): AuthorProfile[] {
  return Object.values(authorsData);
}

/**
 * Search authors by name or specialties
 */
export function searchAuthors(query: string): AuthorProfile[] {
  const lowercaseQuery = query.toLowerCase();

  return Object.values(authorsData).filter(author =>
    author.name.toLowerCase().includes(lowercaseQuery) ||
    author.title.toLowerCase().includes(lowercaseQuery) ||
    author.specialties.some(specialty =>
      specialty.toLowerCase().includes(lowercaseQuery)
    )
  );
}