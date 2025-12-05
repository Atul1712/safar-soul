import { Button } from "@/components/ui/button";

interface CTASectionProps {
    title?: string;
    description?: string;
    primaryActionText?: string;
    secondaryActionText?: string;
    onPrimaryAction?: () => void;
    onSecondaryAction?: () => void;
    footerText?: string;
}

export const CTASection = ({
    title = "Ready for Your Next Adventure?",
    description = "Get in touch with our travel experts and let us craft your perfect journey",
    primaryActionText = "Request Custom Package",
    secondaryActionText = "Free Consultation",
    onPrimaryAction,
    onSecondaryAction,
    footerText = "Response time: Usually within 5 minutes • Available 24/7",
}: CTASectionProps) => {
    return (
        <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        {title}
                    </h2>
                    <p className="text-lg text-muted-foreground mb-8">
                        {description}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            size="lg"
                            onClick={onPrimaryAction}
                            className="bg-[#25D366] hover:bg-[#20BA5A] text-white"
                        >
                            {primaryActionText}
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            onClick={onSecondaryAction}
                            className="border-gray-200 hover:bg-background/80"
                        >
                            {secondaryActionText}
                        </Button>
                    </div>
                    {footerText && (
                        <p className="text-sm text-muted-foreground mt-6">
                            {footerText}
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
};
