"use client";

import Image from "next/image";

const travelEssentials = [
  {
    image: "/Travel Guides.jfif",
    title: "Travel Guides",
  },
  {
    image: "/Luggage.jfif",
    title: "Luggage",
  },
  {
    image: "/Camera Gear.jfif",
    title: "Camera Gear",
  },
  {
    image: "/Accessories.jfif",
    title: "Accessories",
  },
  {
    image: "/Sunglasses.jfif",
    title: "Sunglasses",
  },
];

const PackUpSection = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-foreground mb-4">Pack Up and Go</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need for your perfect journey
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {travelEssentials.map((item, index) => (
            <div
              key={index}
              className="group cursor-pointer animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={400}
                  height={256}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-0 right-0 text-center">
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PackUpSection;