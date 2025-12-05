import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Calendar, Star, CheckCircle2, Loader2 } from "lucide-react";

interface Package {
    id: string;
    title: string;
    slug: string;
    destination: string;
    duration: string;
    price: number;
    original_price?: number;
    rating: number;
    reviews: number;
    image_url: string;
    image?: string;
    highlights: string[];
    includes: string[];
    is_featured?: boolean;
    is_popular?: boolean;
    is_active?: boolean;
    max_people?: number;
    location?: string;
}

interface PackagesListProps {
    packages: Package[];
    loading: boolean;
    viewMode: "grid" | "list";
    onWhatsAppClick: (title?: string) => void;
}

export const PackagesList = ({ packages, loading, viewMode, onWhatsAppClick }: PackagesListProps) => {
    const router = useRouter();

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-lg text-muted-foreground">Loading amazing packages...</p>
            </div>
        );
    }

    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <div className={viewMode === "grid" ? "grid md:grid-cols-2 lg:grid-cols-3 gap-8" : "space-y-6"}>
                    {packages.map((pkg, index) => (
                        <Card
                            key={index}
                            className={`group border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300 ${viewMode === "grid" ? "hover:-translate-y-2" : ""
                                }`}
                        >
                            <CardContent className={viewMode === "list" ? "p-0 flex flex-col md:flex-row" : "p-0"}>
                                <div className={`relative overflow-hidden ${viewMode === "list" ? "md:w-1/3" : ""}`}>
                                    <img
                                        src={pkg.image_url || pkg.image || "/placeholder-package.jpg"}
                                        alt={pkg.title}
                                        className={`w-full object-cover transition-transform duration-500 group-hover:scale-110 ${viewMode === "list" ? "h-full min-h-[250px]" : "h-64"
                                            }`}
                                    />
                                    <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-primary">
                                        $ {pkg.price}
                                    </div>
                                </div>

                                <div className={`p-6 space-y-4 ${viewMode === "list" ? "md:w-2/3 flex flex-col justify-between" : ""}`}>
                                    <div>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                                            <MapPin className="h-4 w-4" />
                                            <span>{pkg.destination}</span>
                                        </div>

                                        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                                            {pkg.title}
                                        </h3>

                                        <div className="flex items-center gap-4 text-sm mb-4">
                                            <div className="flex items-center gap-1">
                                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                                <span className="text-muted-foreground">{pkg.duration}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Star className="h-4 w-4 fill-primary text-primary" />
                                                <span className="font-semibold">{pkg.rating}</span>
                                                <span className="text-muted-foreground">({pkg.reviews})</span>
                                            </div>
                                        </div>

                                        <div className="space-y-2 mb-4">
                                            <p className="text-sm font-semibold text-foreground">Highlights:</p>
                                            <div className="flex flex-wrap gap-2">
                                                {pkg.highlights.map((highlight, i) => (
                                                    <span key={i} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                                                        {highlight}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <p className="text-sm font-semibold text-foreground">Includes:</p>
                                            <div className="flex flex-wrap gap-2">
                                                {pkg.includes.map((item, i) => (
                                                    <span key={i} className="text-xs text-muted-foreground flex items-center gap-1">
                                                        <CheckCircle2 className="h-3 w-3 text-primary" />
                                                        {item}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-2">
                                        <Button
                                            onClick={() => router.push(`/packages/${pkg.id}`)}
                                            variant="outline"
                                            className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                                        >
                                            View Details
                                        </Button>
                                        <Button
                                            onClick={() => onWhatsAppClick(pkg.title)}
                                            className="flex-1 bg-[#25D366] hover:bg-[#20BA5A] text-white transition-all duration-300 hover:shadow-lg"
                                        >
                                            Inquire
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};
