"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Home,
  Search,
  Mail,
  ArrowLeft,
  Plane,
  MapPin,
  Compass,
  Phone,
} from "lucide-react";

const NotFound = () => {
  const pathname = usePathname();
  const whatsappNumber = "971504307336";

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", pathname);
  }, [pathname]);

  const quickLinks = [
    {
      title: "Home",
      href: "/",
      description: "Return to our homepage",
      icon: Home,
    },
    {
      title: "Travel Packages",
      href: "/packages",
      description: "Browse our travel packages",
      icon: Plane,
    },
    {
      title: "Destinations",
      href: "/destinations",
      description: "Explore popular destinations",
      icon: MapPin,
    },
    {
      title: "Blog",
      href: "/blog",
      description: "Read travel guides and tips",
      icon: Compass,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="flex min-h-[80vh] items-center justify-center bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            {/* 404 Animation */}
            <div className="mb-8 relative">
              <div className="text-8xl sm:text-9xl font-bold text-primary/20 mb-4">
                404
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
                  <Compass className="h-12 w-12 sm:h-16 sm:w-16 text-primary" />
                </div>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              Oops! Page Not Found
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              The page you're looking for seems to have gone on its own adventure.
              Don't worry, even the best travelers sometimes take a wrong turn!
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Button asChild className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-8">
                <Link href="/">
                  <Home className="mr-2 h-5 w-5" />
                  Return to Home
                </Link>
              </Button>

              <Button variant="outline" className="w-full sm:w-auto h-12 px-8" onClick={() => window.history.back()}>
                <ArrowLeft className="mr-2 h-5 w-5" />
                Go Back
              </Button>

              <Button variant="ghost" className="w-full sm:w-auto h-12 px-8" asChild>
                <a href={`tel:+971504307336`}>
                  <Phone className="mr-2 h-5 w-5" />
                  Call Us
                </a>
              </Button>
            </div>

            {/* Quick Links */}
            <div className="mb-12">
              <h2 className="text-xl font-semibold text-foreground mb-6">Where would you like to go?</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickLinks.map((link, index) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={index}
                      href={link.href}
                      className="group"
                    >
                      <Card className="h-full border border-gray-200 hover:border-primary hover:shadow-lg transition-all duration-300">
                        <CardContent className="p-6 text-center">
                          <div className="w-12 h-12 rounded-full bg-primary/10 group-hover:bg-primary flex items-center justify-center mx-auto mb-4 transition-colors">
                            <Icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                          </div>
                          <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                            {link.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {link.description}
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Search and Contact */}
            <div className="bg-muted/30 rounded-lg p-6 sm:p-8 max-w-2xl mx-auto">
              <h3 className="text-lg font-semibold text-foreground mb-4">Still can't find what you're looking for?</h3>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild variant="outline">
                  <Link href="/blog">
                    <Search className="mr-2 h-4 w-4" />
                    Search Articles
                  </Link>
                </Button>

                <Button asChild variant="outline">
                  <Link href="/contact">
                    <Mail className="mr-2 h-4 w-4" />
                    Contact Us
                  </Link>
                </Button>

                <Button
                  asChild
                  className="bg-[#25D366] hover:bg-[#20BA5A] text-white"
                >
                  <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                    <Phone className="mr-2 h-4 w-4" />
                    WhatsApp Support
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Floating WhatsApp Button */}
      <FloatingWhatsAppButton
        phoneNumber={whatsappNumber}
        message="Hi! I couldn't find the page I was looking for. Can you help me?"
      />
    </div>
  );
};

export default NotFound;