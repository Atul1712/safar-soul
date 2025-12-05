"use client";

import { Button } from "./ui/button";
import Image from "next/image";

const mediterraneanSpots = [
  {
    image: "/Greek Islands.jfif",
    title: "Greek Islands",
    tours: "12 Tours",
  },
  {
    image: "/Italian Coast.jfif",
    title: "Italian Coast",
    tours: "8 Tours",
  },
  {
    image: "/Croatian Shores.jfif",
    title: "Croatian Shores",
    tours: "10 Tours",
  },
];

const Mediterranean = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-foreground mb-4">Mediterranean</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover the azure waters and sun-kissed shores of the Mediterranean
          </p>
        </div>

        {/* Main Featured Image */}
        <div className="mb-12 relative rounded-2xl overflow-hidden shadow-2xl animate-scale-in">
          <Image
            src="/mediterranean.jpg"
            alt="Mediterranean"
            width={1200}
            height={500}
            className="w-full h-[500px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-10 left-10 text-white">
            <h3 className="text-4xl font-bold mb-3">Experience the Mediterranean Magic</h3>
            <p className="text-white/90 text-lg mb-6">Where ancient history meets modern luxury</p>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              View All Tours
            </Button>
          </div>
        </div>

        {/* Grid of Spots */}
        <div className="grid md:grid-cols-3 gap-8">
          {mediterraneanSpots.map((spot, index) => (
            <div
              key={index}
              className="relative group cursor-pointer rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Image
                src={spot.image}
                alt={spot.title}
                width={400}
                height={320}
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h4 className="text-2xl font-bold mb-2">{spot.title}</h4>
                <p className="text-white/90">{spot.tours}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Mediterranean;