"use client";

import { Button } from "./ui/button";
import { Search, MapPin, Calendar, Users } from "lucide-react";
import Image from "next/image";

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center animate-fade-in"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(/hero-luxury.jpg)`,
        }}
      />

      {/* Floating Images */}
      <div className="absolute top-32 right-20 w-48 h-48 rounded-full overflow-hidden shadow-2xl animate-fade-in hidden lg:block border-4 border-white/20" style={{ animationDelay: '0.3s' }}>
        <Image
          src="/hero-couple.jpg"
          alt="Luxury Travel"
          width={192}
          height={192}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute bottom-32 left-20 w-56 h-56 rounded-full overflow-hidden shadow-2xl animate-fade-in hidden lg:block border-4 border-white/20" style={{ animationDelay: '0.5s' }}>
        <Image
          src="/hero-island.jpg"
          alt="Paradise Island"
          width={224}
          height={224}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto animate-fade-in">
        <div className="mb-6">
          <span className="inline-block px-6 py-2 bg-primary/20 backdrop-blur-sm text-primary-foreground rounded-full text-sm font-semibold mb-4 border border-primary/30">
            ✈️ Your Journey Begins Here
          </span>
        </div>

        <h2 className="text-white text-6xl md:text-8xl font-bold mb-6 leading-tight">
          explore and travel<span className="text-primary">.</span>
        </h2>

        <p className="text-white/95 text-xl md:text-2xl mb-4 max-w-3xl mx-auto font-light">
          Embark on extraordinary adventures to the world's most breathtaking destinations
        </p>

        <p className="text-white/80 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
          Where luxury meets wanderlust. Curated experiences for the discerning traveler.
        </p>

        {/* Enhanced Search Bar */}
        <div className="bg-white rounded-2xl p-3 max-w-4xl mx-auto shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            {/* Destination */}
            <div className="flex items-center gap-3 px-4 py-3 border-r border-gray-200/20">
              <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
              <div className="text-left flex-1">
                <label className="text-xs text-muted-foreground block">Destination</label>
                <input
                  type="text"
                  placeholder="Where to?"
                  className="outline-none text-foreground w-full font-medium"
                />
              </div>
            </div>

            {/* Date */}
            <div className="flex items-center gap-3 px-4 py-3 border-r border-gray-200/20">
              <Calendar className="h-5 w-5 text-primary flex-shrink-0" />
              <div className="text-left flex-1">
                <label className="text-xs text-muted-foreground block">Date</label>
                <input
                  type="text"
                  placeholder="When?"
                  className="outline-none text-foreground w-full font-medium"
                />
              </div>
            </div>

            {/* Guests */}
            <div className="flex items-center gap-3 px-4 py-3 border-r border-gray-200/20">
              <Users className="h-5 w-5 text-primary flex-shrink-0" />
              <div className="text-left flex-1">
                <label className="text-xs text-muted-foreground block">Travelers</label>
                <input
                  type="text"
                  placeholder="How many?"
                  className="outline-none text-foreground w-full font-medium"
                />
              </div>
            </div>

            {/* Search Button */}
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground h-full rounded-xl px-8 font-semibold text-base">
              <Search className="h-5 w-5 mr-2" />
              Search
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16">
          <div className="text-white">
            <div className="text-4xl font-bold text-primary mb-2">150+</div>
            <div className="text-white/80 text-sm">Destinations</div>
          </div>
          <div className="text-white">
            <div className="text-4xl font-bold text-primary mb-2">50K+</div>
            <div className="text-white/80 text-sm">Happy Travelers</div>
          </div>
          <div className="text-white">
            <div className="text-4xl font-bold text-primary mb-2">4.9★</div>
            <div className="text-white/80 text-sm">Rating</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;