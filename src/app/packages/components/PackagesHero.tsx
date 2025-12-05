import { Button } from "@/components/ui/button";

interface PackagesHeroProps {
    onPlanClick: () => void;
}

export const PackagesHero = ({ onPlanClick }: PackagesHeroProps) => {
    return (
        <section className="pt-32 pb-20 bg-gradient-to-br from-primary/10 via-secondary/5 to-primary/5">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 animate-fade-in">
                        Discover Your Dream Destination
                    </h1>
                    <p className="text-lg md:text-xl text-muted-foreground mb-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
                        Handcrafted travel packages designed to create unforgettable memories.
                        From exotic beaches to cultural landmarks, find the perfect getaway tailored just for you.
                    </p>
                    <Button
                        size="lg"
                        onClick={onPlanClick}
                        className="bg-[#25D366] hover:bg-[#20BA5A] text-white animate-fade-in"
                        style={{ animationDelay: "0.2s" }}
                    >
                        Plan Your Journey
                    </Button>
                </div>
            </div>
        </section>
    );
};
