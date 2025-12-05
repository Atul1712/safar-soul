"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import { TrustSignals } from "@/components/TrustSignals";
import { FAQSection } from "@/components/FAQSection";
import { CTASection } from "@/components/CTASection";
import { PackagesHero } from "./components/PackagesHero";
import { PackagesViewToggle } from "./components/PackagesViewToggle";
import { PackagesList } from "./components/PackagesList";

interface Package {
  id: string;
  title: string;
  slug: string;
  destination: string;
  duration: string;
  price: number;
  original_price?: number;
  rating: number;
  reviews: number;
  image_url: string;
  image?: string; // Fallback for static data
  highlights: string[];
  includes: string[];
  is_featured?: boolean;
  is_popular?: boolean;
  is_active?: boolean;
  max_people?: number;
  location?: string;
}

const Packages = () => {
  const router = useRouter();
  const whatsappNumber = "971504307336";
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);

  // Fallback static data for when Supabase is not available
  const fallbackPackages: Package[] = [
    {
      id: "dubai-adventure",
      title: "Dubai Adventure",
      slug: "dubai-adventure",
      destination: "Dubai, UAE",
      duration: "5 Days / 4 Nights",
      price: 1299.99,
      rating: 4.8,
      reviews: 256,
      image_url: "/Dubaiadventure.jpg",
      highlights: ["Burj Khalifa", "Desert Safari", "Marina Cruise", "Gold Souk Tour"],
      includes: ["Flights", "4-Star Hotel", "Breakfast", "Airport Transfers"],
      is_featured: true,
      is_popular: true,
    },
    {
      id: "maldives-paradise",
      title: "Maldives Paradise",
      slug: "maldives-paradise",
      destination: "Maldives",
      duration: "7 Days / 6 Nights",
      price: 2499.99,
      original_price: 2999.99,
      rating: 4.9,
      reviews: 412,
      image_url: "/Maldives Paradise.jpg",
      highlights: ["Private Villa", "Snorkeling", "Spa Treatment", "Sunset Cruise"],
      includes: ["Flights", "Luxury Resort", "All Meals", "Water Sports"],
      is_featured: true,
      is_popular: false,
    },
    {
      id: "european-explorer",
      title: "European Explorer",
      slug: "european-explorer",
      destination: "Paris, Rome, Barcelona",
      duration: "10 Days / 9 Nights",
      price: 3199.99,
      rating: 4.7,
      reviews: 328,
      image_url: "/EuropeanExplorer.jpg",
      highlights: ["Eiffel Tower", "Colosseum", "Sagrada Familia", "City Tours"],
      includes: ["Flights", "Hotels", "Breakfast", "Inter-city Transfers"],
      is_featured: false,
      is_popular: true,
    },
    {
      id: "thailand-discovery",
      title: "Thailand Discovery",
      slug: "thailand-discovery",
      destination: "Bangkok, Phuket, Krabi",
      duration: "8 Days / 7 Nights",
      price: 1799,
      rating: 4.8,
      reviews: 389,
      image_url: "/ThailandDiscovery.jpg",
      highlights: ["Grand Palace", "Italian Coast", "Fine Dining", "Onboard Entertainment"],
      includes: ["Flights", "Hotels", "Breakfast", "Guided Tours"],
      is_featured: true,
      is_popular: true,
    },
    {
      id: "egypt-heritage",
      title: "Egypt Heritage",
      slug: "egypt-heritage",
      destination: "Cairo, Luxor, Aswan",
      duration: "6 Days / 5 Nights",
      price: 1599.00,
      original_price: 1699.00,
      rating: 4.9,
      reviews: 274,
      image_url: "/EgyptHeritage.jpg",
      highlights: ["Pyramids of Giza", "Nile Cruise", "Valley of Kings", "Egyptian Museum"],
      includes: ["Flights", "4-Star Hotels", "All Meals", "Expert Guide"],
      is_featured: false,
      is_popular: false,
    },
    {
      id: "bali-retreat",
      title: "Bali Retreat",
      slug: "bali-retreat",
      destination: "Bali, Indonesia",
      duration: "7 Days / 6 Nights",
      price: 1899.00,
      rating: 4.8,
      reviews: 445,
      image_url: "/Baliretreat.jpg",
      highlights: ["Ubud Rice Terraces", "Beach Clubs", "Temple Tours", "Balinese Spa"],
      includes: ["Flights", "Villa Stay", "Breakfast", "Car Rental"],
      is_featured: false,
      is_popular: true,
    },
  ];

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    // For now, using static data as requested
    setPackages(fallbackPackages);
    setLoading(false);
  };

  const faqs = [
    {
      question: "What is included in the package price?",
      answer: "Each package includes flights, accommodation, specified meals, transfers, and guided tours as mentioned in the package details. Additional activities and personal expenses are not included unless specified.",
    },
    {
      question: "Can I customize a package according to my preferences?",
      answer: "Absolutely! We offer flexible customization options. You can adjust the duration, upgrade hotels, add activities, or modify the itinerary. Contact us on WhatsApp to discuss your requirements.",
    },
    {
      question: "What is your cancellation policy?",
      answer: "Cancellation policies vary by package and booking time. Generally, cancellations made 30+ days before departure receive a full refund minus processing fees. Contact us for specific terms.",
    },
    {
      question: "Do you provide travel insurance?",
      answer: "We strongly recommend travel insurance and can connect you with trusted providers. Insurance typically covers medical emergencies, trip cancellations, lost baggage, and travel delays.",
    },
    {
      question: "Are visa fees included in the package price?",
      answer: "Visa fees are generally not included in the package price but we provide comprehensive visa assistance. We'll guide you through the entire process and help with documentation.",
    },
    {
      question: "Can I book for a group or family?",
      answer: "Yes! We offer special group rates and family packages. Groups of 10+ people receive additional discounts. Contact us to discuss group booking options and customized itineraries.",
    },
  ];

  const handleWhatsAppClick = (packageTitle?: string) => {
    const message = packageTitle
      ? encodeURIComponent(`Hi, I would like to inquire about the ${packageTitle} package`)
      : encodeURIComponent(`Hi, I would like to inquire about your travel packages`);
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <PackagesHero onPlanClick={() => handleWhatsAppClick()} />

      <PackagesViewToggle viewMode={viewMode} setViewMode={setViewMode} />

      <PackagesList
        packages={packages}
        loading={loading}
        viewMode={viewMode}
        onWhatsAppClick={handleWhatsAppClick}
      />

      <TrustSignals />

      <FAQSection faqs={faqs} />

      <CTASection
        onPrimaryAction={() => handleWhatsAppClick("Custom Package")}
        onSecondaryAction={() => handleWhatsAppClick("Consultation")}
      />

      <Footer />

      <FloatingWhatsAppButton
        phoneNumber={whatsappNumber}
        message="Hi! I'm interested in your travel packages and would like to know more."
      />
    </div>
  );
};

export default Packages;
