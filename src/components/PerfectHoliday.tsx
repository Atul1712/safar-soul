"use client";

import DestinationCard from "./DestinationCard";

const destinations = [
  {
    image: "/Paris Adventure.jfif",
    title: "Paris Adventure",
    location: "Paris, France",
    price: "$2,499",
    rating: 4.9,
    reviews: 124,
  },
  {
    image: "/Santorini Escape.jfif",
    title: "Santorini Escape",
    location: "Santorini, Greece",
    price: "$1,899",
    rating: 4.8,
    reviews: 98,
  },
  {
    image: "/Maldives Paradise.jfif",
    title: "Maldives Paradise",
    location: "Maldives",
    price: "$3,299",
    rating: 5.0,
    reviews: 156,
  },
  {
    image: "/Bali Serenity.jfif",
    title: "Bali Serenity",
    location: "Bali, Indonesia",
    price: "$1,599",
    rating: 4.7,
    reviews: 87,
  },
];

const PerfectHoliday = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-foreground mb-4">Perfect Holiday</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Handpicked luxury destinations for your next unforgettable adventure
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinations.map((dest, index) => (
            <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
              <DestinationCard {...dest} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PerfectHoliday;