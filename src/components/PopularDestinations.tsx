import Image from "next/image";
import Link from "next/link";

interface Destination {
  id: string;
  image: string;
  name: string;
  description?: string;
  slug?: string;
}

interface PopularDestinationsProps {
  destinations?: Destination[];
  className?: string;
  title?: string;
  description?: string;
  showViewAll?: boolean;
  animationDelay?: number;
}

// Default destinations - move to data/config file in production
const defaultDestinations: Destination[] = [
  {
    id: "paris",
    image: "/hero-travel.jpg",
    name: "Paris",
    slug: "paris",
  },
  {
    id: "maldives",
    image: "/hero-island.jpg",
    name: "Maldives",
    slug: "maldives",
  },
  {
    id: "santorini",
    image: "/mediterranean.jpg",
    name: "Santorini",
    slug: "santorini",
  },
];

const PopularDestinations = ({
  destinations = defaultDestinations,
  className = "",
  title = "Popular Destinations",
  description = "Explore our most sought-after travel destinations",
  showViewAll = true,
  animationDelay = 100
}: PopularDestinationsProps) => {
  return (
    <section className={`py-20 px-4 bg-muted/30 ${className}`}>
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-foreground mb-4">{title}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {description}
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="flex justify-center items-center gap-12 flex-wrap">
          {destinations.map((destination, index) => (
            <div
              key={destination.id}
              className="group cursor-pointer animate-scale-in"
              style={{ animationDelay: `${index * animationDelay}ms` }}
              data-testid={`destination-${destination.id}`}
            >
              {/* Link wrapper if slug is provided */}
              {destination.slug ? (
                <Link
                  href={`/destinations/${destination.slug}`}
                  className="block"
                  aria-label={`View ${destination.name} destination`}
                >
                  <DestinationCard destination={destination} />
                </Link>
              ) : (
                <DestinationCard destination={destination} />
              )}
            </div>
          ))}
        </div>

        {/* View All Button */}
        {showViewAll && (
          <div className="text-center mt-12 animate-fade-in">
            <Link
              href="/destinations"
              className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 font-medium transition-colors"
            >
              View All Destinations
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

// Separate card component for better organization
const DestinationCard = ({ destination }: { destination: Destination }) => {
  return (
    <div className="relative w-56 h-56 rounded-full overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group">
      {/* Image with Next.js optimization */}
      <Image
        src={destination.image}
        alt={destination.name}
        fill
        className="object-cover group-hover:scale-110 transition-transform duration-500"
        sizes="(max-width: 768px) 224px, 224px"
        priority={false}
      />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

      {/* Destination name */}
      <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none">
        <h3 className="text-2xl font-bold text-white">{destination.name}</h3>
        {destination.description && (
          <p className="text-sm text-white/80 mt-1">{destination.description}</p>
        )}
      </div>

      {/* Hover effect overlay */}
      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  );
};

// Add display names for debugging
PopularDestinations.displayName = "PopularDestinations";
DestinationCard.displayName = "DestinationCard";

export default PopularDestinations;