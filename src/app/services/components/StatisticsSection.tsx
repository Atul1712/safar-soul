interface Stat {
    number: string;
    label: string;
}

const stats: Stat[] = [
    { number: "10,000+", label: "Happy Customers" },
    { number: "150+", label: "Destinations Covered" },
    { number: "15+", label: "Years of Experience" },
    { number: "25,000+", label: "Tours Completed" },
];

export const StatisticsSection = () => {
    return (
        <section className="py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                                {stat.number}
                            </div>
                            <div className="text-sm md:text-base text-muted-foreground font-medium">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
