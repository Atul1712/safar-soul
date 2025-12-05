import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

interface PackageReviewsProps {
  rating: number;
  reviews: number;
}

const reviewData = [
  {
    id: 1,
    name: "John Davidson",
    initials: "JD",
    date: "Traveled in December 2024",
    rating: 5,
    comment: "Absolutely amazing experience! The itinerary was well-planned, the accommodations were top-notch, and our guide was incredibly knowledgeable. Every detail was taken care of, allowing us to truly enjoy our vacation. Highly recommend Safar Soul!"
  },
  {
    id: 2,
    name: "Sarah Martinez",
    initials: "SM",
    date: "Traveled in November 2024",
    rating: 5,
    comment: "Perfect family vacation! The activities were suitable for all ages, and the hotels were family-friendly. The team was responsive to all our requests and made sure everyone had a great time. Worth every penny!"
  },
  {
    id: 3,
    name: "Rajesh Kumar",
    initials: "RK",
    date: "Traveled in October 2024",
    rating: 4,
    comment: "Great package overall! The destinations were beautiful and well-organized. Only minor issue was some delays in transfers, but the team handled it professionally. Would definitely book with them again for our next trip."
  },
  {
    id: 4,
    name: "Emma Chen",
    initials: "EC",
    date: "Traveled in September 2024",
    rating: 5,
    comment: "Exceeded all expectations! From booking to return, everything was seamless. The local experiences were authentic and memorable. Special thanks to the 24/7 support team who helped us with a last-minute itinerary change. Five stars!"
  }
];

export const PackageReviews = ({ rating, reviews }: PackageReviewsProps) => {
  return (
    <div className="pb-8 border-b border-gray-200">
      <h2 className="text-2xl font-semibold text-foreground mb-2">Customer reviews</h2>
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-2">
          <Star className="h-6 w-6 fill-primary text-primary" />
          <span className="text-3xl font-bold text-foreground">{rating}</span>
        </div>
        <div className="text-muted-foreground">
          <div className="font-semibold">{reviews} reviews</div>
          <div className="text-sm">from verified travelers</div>
        </div>
      </div>

      <Carousel className="w-full max-w-full overflow-hidden">
        <CarouselContent className="-ml-2 sm:-ml-4">
          {reviewData.map((review) => (
            <CarouselItem key={review.id} className="pl-2 sm:pl-4">
              <div className="border border-gray-200 rounded-xl p-4 sm:p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-lg font-bold text-primary">{review.initials}</span>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                      <div className="min-w-0">
                        <h4 className="font-semibold text-foreground">{review.name}</h4>
                        <p className="text-sm text-muted-foreground">{review.date}</p>
                      </div>
                      <div className="flex gap-1 flex-shrink-0">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star 
                            key={star} 
                            className={`h-4 w-4 ${star <= review.rating ? 'fill-primary text-primary' : 'text-primary'}`} 
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed break-words">
                      {review.comment}
                    </p>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex -left-4" />
        <CarouselNext className="hidden sm:flex -right-4" />
      </Carousel>
    </div>
  );
};