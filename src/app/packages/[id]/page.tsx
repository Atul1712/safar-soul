"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import PackageMap from "@/components/PackageMap";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  MapPin,
  Calendar,
  Users,
  Star,
  CheckCircle2,
  Plane,
  Hotel,
  Utensils,
  Car,
  ArrowLeft,
  Heart,
  Building2,
  Palmtree,
  Ship,
  ShoppingBag,
  Home,
  Sparkles,
  Waves,
  Sun,
  Landmark,
  Mountain,
  Church,
  TreePine,
  Map as MapIcon,
} from "lucide-react";

// Import extracted components
import { PackageGallery } from "@/components/PackageGallery";
import { ShareMenu } from "@/components/ShareMenu";
import { PackageItinerary } from "@/components/PackageItinerary";
import { PackageReviews } from "@/components/PackageReviews";
import { PackageFAQ } from "@/components/PackageFAQ";
import { BookingCard } from "@/components/BookingCard";

// Import data and types
import { packagesData, Package } from "@/data/packagesData";

const PackageDetails = () => {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const whatsappNumber = "971504307336";
  const [isClient, setIsClient] = useState(false);

  // Handle SSR hydration
  useEffect(() => {
    setIsClient(true);
  }, []);

  const packageData: Package | null = id ? packagesData[id] : null;

  if (!packageData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Package not found</h1>
          <Button onClick={() => router.push("/packages")}>Back to Packages</Button>
        </div>
      </div>
    );
  }

  if (!isClient) {
    return (
      <div className="min-h-screen bg-background">
        <div className="animate-pulse">
          <div className="h-24 bg-muted"></div>
          <div className="container mx-auto px-4 py-16">
            <div className="h-8 bg-muted rounded mb-8 w-1/2"></div>
            <div className="h-96 bg-muted rounded mb-8"></div>
            <div className="h-4 bg-muted rounded mb-2"></div>
            <div className="h-4 bg-muted rounded mb-2 w-3/4"></div>
          </div>
        </div>
      </div>
    );
  }

  

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* Header Section */}
      <section className="pt-24 pb-6">
        <div className="container mx-auto px-4">
          {/* Breadcrumbs */}
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/" className="text-muted-foreground hover:text-foreground">
                  Home
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/packages" className="text-muted-foreground hover:text-foreground">
                  Packages
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-foreground font-medium">
                  {packageData.title}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <Button
            variant="ghost"
            onClick={() => router.push("/packages")}
            className="mb-4 -ml-2 hover:bg-muted"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to all packages
          </Button>

          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2 break-words">
                {packageData.title}
              </h1>
              <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-foreground text-foreground" />
                  <span className="font-semibold">{packageData.rating}</span>
                  <span className="text-muted-foreground">({packageData.reviews} reviews)</span>
                </div>
                <span className="text-muted-foreground hidden sm:inline">•</span>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground break-words">{packageData.destination}</span>
                </div>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 flex-shrink-0">
              <ShareMenu packageTitle={packageData.title} />
              <Button variant="ghost" size="sm" className="gap-2">
                <Heart className="h-4 w-4" />
                Save
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <PackageGallery
        images={packageData.images}
        title={packageData.title}
        mainImage={packageData.image}
      />

      {/* Main Content */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Package Overview */}
              <div className="pb-8 border-b border-gray-200">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mb-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-5 w-5 flex-shrink-0" />
                    <span className="text-base sm:text-lg font-semibold text-foreground">{packageData.duration}</span>
                  </div>
                  <span className="text-muted-foreground hidden sm:inline">•</span>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="h-5 w-5 flex-shrink-0" />
                    <span className="text-sm sm:text-base">Perfect for couples & families</span>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed text-base sm:text-lg break-words">
                  {packageData.description}
                </p>
              </div>

              {/* What's Included */}
              <div className="pb-8 border-b border-gray-200">
                <h2 className="text-2xl font-semibold text-foreground mb-6">What's included</h2>
                <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                  {packageData.included.map((item: string, index: number) => {
                    const icons = {
                      Flights: Plane,
                      Hotel: Hotel,
                      "4-Star Hotel": Hotel,
                      "Luxury Resort": Hotel,
                      Hotels: Hotel,
                      "Villa Stay": Hotel,
                      Breakfast: Utensils,
                      "All Meals": Utensils,
                      "Airport Transfers": Car,
                      Transfers: Car,
                      "Inter-city Transfers": Car,
                      "Private Driver": Car,
                    };
                    const Icon = icons[item as keyof typeof icons] || CheckCircle2;

                    return (
                      <div key={index} className="flex items-center gap-3 py-2">
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-foreground flex-shrink-0" />
                        <span className="text-foreground font-medium text-sm sm:text-base break-words">{item}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Highlights */}
              <div className="pb-8 border-b border-gray-200">
                <h2 className="text-2xl font-semibold text-foreground mb-6">Experience highlights</h2>
                <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                  {packageData.highlights.map((highlight: any, index: number) => {
                    const HighlightIcon = highlight.icon;
                    return (
                      <div
                        key={index}
                        className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl border border-gray-200 hover:border-primary hover:bg-primary/5 transition-all duration-300 group"
                      >
                        <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 group-hover:bg-primary flex items-center justify-center transition-colors">
                          <HighlightIcon className="h-5 w-5 sm:h-6 sm:w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                        </div>
                        <span className="text-foreground font-medium text-sm sm:text-base group-hover:text-primary transition-colors break-words">
                          {highlight.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Detailed Itinerary */}
              <PackageItinerary itinerary={packageData.itinerary} />

              {/* Customer Reviews */}
              <PackageReviews rating={packageData.rating} reviews={packageData.reviews} />

              {/* FAQ Section */}
              <PackageFAQ />
            </div>

            {/* Right Column - Booking Card */}
            <BookingCard 
              packageData={packageData} 
              whatsappNumber={whatsappNumber} 
            />
          </div>
        </div>
      </section>

      <Footer />

      {/* Floating WhatsApp Button */}
      <FloatingWhatsAppButton
        phoneNumber={whatsappNumber}
        message={`Hi, I would like to book the ${packageData.title} package`}
      />
    </div>
  );
};

export default PackageDetails;