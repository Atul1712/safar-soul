"use client";

import { MapPin, Star } from "lucide-react";
import { Card } from "./ui/card";

interface DestinationCardProps {
  image: string;
  title: string;
  location: string;
  price: string;
  rating: number;
  reviews: number;
}

const DestinationCard = ({ image, title, location, price, rating, reviews }: DestinationCardProps) => {
  return (
    <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
          {price}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <div className="flex items-center text-muted-foreground mb-3">
          <MapPin className="h-4 w-4 mr-1" />
          <span className="text-sm">{location}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Star className="h-4 w-4 fill-secondary text-secondary mr-1" />
            <span className="text-sm font-semibold text-foreground">{rating}</span>
            <span className="text-sm text-muted-foreground ml-1">({reviews} reviews)</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default DestinationCard;