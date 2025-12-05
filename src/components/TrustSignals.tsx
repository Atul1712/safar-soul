import { Shield, Award, Headphones, CheckCircle2, LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface TrustSignal {
    icon: LucideIcon;
    title: string;
    description: string;
}

const defaultTrustSignals: TrustSignal[] = [
    {
        icon: Shield,
        title: "100% Secure Booking",
        description: "Your payments and personal data are protected with industry-leading security",
    },
    {
        icon: Award,
        title: "Award-Winning Service",
        description: "Recognized for excellence in travel services and customer satisfaction",
    },
    {
        icon: Headphones,
        title: "24/7 Support",
        description: "Round-the-clock assistance for all your travel needs and emergencies",
    },
    {
        icon: CheckCircle2,
        title: "Best Price Guarantee",
        description: "We ensure you get the most competitive rates for all our packages",
    },
];

export const TrustSignals = () => {
    return (
        <section className="py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Why Choose Safar Soul?
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Travel with confidence knowing you're backed by our commitment to excellence and customer satisfaction
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {defaultTrustSignals.map((signal, index) => (
                        <Card
                            key={index}
                            className="border-gray-200 text-center p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                        >
                            <CardContent className="p-0 space-y-4">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary">
                                    <signal.icon className="h-8 w-8" />
                                </div>
                                <h3 className="text-lg font-bold text-foreground">
                                    {signal.title}
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    {signal.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};
