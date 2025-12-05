"use client";

import { Button } from "./ui/button";
import { Compass, Globe, Shield, Award } from "lucide-react";
import Image from "next/image";

const features = [
  {
    icon: Compass,
    title: "Expert Guidance",
    description: "Professional travel planners for your journey",
  },
  {
    icon: Globe,
    title: "Worldwide Coverage",
    description: "Access to 150+ countries and destinations",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Travel insurance and 24/7 support included",
  },
  {
    icon: Award,
    title: "Best Price Guarantee",
    description: "Competitive rates on all luxury packages",
  },
];

const BreathtakingCities = () => {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative animate-fade-in">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/breathtaking-city.jpg"
                alt="Breathtaking Cities"
                width={600}
                height={600}
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-4xl font-bold mb-2">Breathtaking Cities</h3>
                <p className="text-white/90 text-lg">Explore iconic urban destinations</p>
              </div>
            </div>
          </div>

          {/* Features Side */}
          <div className="animate-slide-up">
            <h2 className="text-5xl font-bold text-foreground mb-6">
              Why Choose Safar Soul
            </h2>
            <p className="text-muted-foreground text-lg mb-10">
              Experience the world's most captivating cities with our curated luxury travel packages.
              From ancient architecture to modern marvels, every journey is crafted to perfection.
            </p>

            <div className="space-y-6 mb-10">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-lg mb-1">{feature.title}</h4>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
              Explore All Cities
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BreathtakingCities;