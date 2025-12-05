import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Service {
    image: string;
    title: string;
    description: string;
}

const services: Service[] = [
    {
        image: "/service-visa.jpg",
        title: "Visa Services",
        description:
            "SafarSoul simplifies your visa process. We provide guidance on documentation, submission, and tracking, ensuring a smooth and hassle-free visa experience for all destinations.",
    },
    {
        image: "/service-flight.jpg",
        title: "Flight Booking",
        description:
            "Book your flights easily with SafarSoul. We offer the best deals, personalized recommendations, and support for both domestic and international travel.",
    },
    {
        image: "/service-hotel.jpg",
        title: "Hotel Booking",
        description:
            "Find your perfect stay with SafarSoul. From luxury resorts to budget-friendly accommodations, we offer the best hotel deals worldwide with personalized recommendations tailored to your preferences.",
    },
    {
        image: "/service-activities.jpg",
        title: "Activity Services",
        description:
            "Experience adventure and fun with our curated activities. From parasailing, trekking, water sports to cultural experiences, we design activities for all ages and interests.",
    },
    {
        image: "/service-tours.jpg",
        title: "Tours & Transfers",
        description:
            "Explore your destination with ease. We provide guided tours, city transfers, and transportation services so you can focus on enjoying your trip without worrying about logistics.",
    },
    {
        image: "/service-airport.jpg",
        title: "Airport Services",
        description:
            "Make your airport experience seamless with our pickup and drop-off services, lounge access, and priority assistance. SafarSoul ensures comfort and convenience from arrival to departure.",
    },
];

interface ServicesGridProps {
    onWhatsAppClick: (serviceName: string) => void;
}

export const ServicesGrid = ({ onWhatsAppClick }: ServicesGridProps) => {
    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <Card
                            key={index}
                            className="group border-border overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                        >
                            <CardContent className="p-0">
                                <div className="relative overflow-hidden">
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        width={400}
                                        height={256}
                                        className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>
                                <div className="p-6 space-y-4">
                                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        {service.description}
                                    </p>
                                    <Button
                                        onClick={() => onWhatsAppClick(service.title)}
                                        className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white transition-all duration-300 hover:shadow-lg"
                                    >
                                        Send Inquiry on WhatsApp
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};
