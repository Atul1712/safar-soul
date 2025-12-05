"use client";

import { Star, Quote } from "lucide-react";
import { Card } from "./ui/card";
import Image from "next/image";

const reviews = [
  {
    name: "Sarah Johnson",
    location: "New York, USA",
    image: "/hero-couple.jpg",
    rating: 5,
    review: "Safar Soul made our Mediterranean cruise absolutely unforgettable. Every detail was perfect, from the luxurious accommodations to the expertly guided tours. Highly recommend!",
  },
  {
    name: "Michael Chen",
    location: "Singapore",
    image: "/hero-travel.jpg",
    rating: 5,
    review: "The attention to detail and personalized service exceeded all expectations. Our Paris trip was magical thanks to the Safar Soul team. Can't wait for our next adventure!",
  },
  {
    name: "Emma Williams",
    location: "London, UK",
    image: "/hero-luxury.jpg",
    rating: 5,
    review: "From booking to return, everything was seamless. The local guides were knowledgeable, and the hotels were stunning. Safar Soul has set the bar for luxury travel.",
  },
];

const TravelReviews = () => {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-foreground mb-4">Travel Reviews</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Hear from travelers who've experienced the Safar Soul difference
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <Card
              key={index}
              className="p-8 border-0 shadow-lg hover:shadow-2xl transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Quote className="h-10 w-10 text-primary mb-4" />

              <div className="flex mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                ))}
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                "{review.review}"
              </p>

              <div className="flex items-center gap-4">
                <Image
                  src={review.image}
                  alt={review.name}
                  width={56}
                  height={56}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-foreground">{review.name}</h4>
                  <p className="text-sm text-muted-foreground">{review.location}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TravelReviews;