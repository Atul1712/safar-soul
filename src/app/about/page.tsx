"use client";

import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in">
            About SafarSoul
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6 animate-fade-in">
              At SafarSoul, we believe travel is for everyone. Every journey is an opportunity to explore, connect, and create unforgettable memories. Whether you crave adventure, cultural experiences, or a relaxing getaway with family and friends, we make every trip exciting and meaningful. From the snow-capped mountains of Europe to the vibrant streets of Asia, or serene beaches in the Maldives, every moment becomes a story you'll cherish forever.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-6 animate-fade-in">
              Founded from a passion for discovery, SafarSoul is committed to making travel effortless, enjoyable, and inspiring for all. Our core values of integrity, creativity, and personalized care guide every experience we craft. No matter your age, style, or destination, we design journeys that ignite curiosity, joy, and meaningful connections.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed animate-fade-in">
              We are more than a travel company—we are your complete travel companion. From flights, visas, and tailored packages to thrilling activities and authentic local experiences, SafarSoul handles all the details. Whether exploring the historical streets of Europe, trekking through Asia, or relaxing on tropical beaches, we ensure your journey is safe, seamless, and unforgettable.
            </p>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-secondary/5 to-primary/5">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Vision
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To be the trusted travel partner for everyone—helping people explore boldly, connect meaningfully, and create memories across the globe that last a lifetime.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Mission
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
          </div>

          <div className="grid gap-6 md:gap-8">
            <div className="flex items-start gap-4 p-6 rounded-lg bg-card border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Check className="w-5 h-5 text-primary" />
              </div>
              <p className="text-lg text-foreground">
                Offer personalized travel experiences for adventurers, families, and solo travelers alike.
              </p>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-lg bg-card border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Check className="w-5 h-5 text-primary" />
              </div>
              <p className="text-lg text-foreground">
                Make every trip seamless, safe, and unforgettable.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;