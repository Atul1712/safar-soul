import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  faqs: FAQ[];
  title?: string;
  description?: string;
  showContact?: boolean;
  onContactClick?: () => void;
  className?: string;
}

export const FAQSection = ({
  faqs,
  title = "Frequently Asked Questions",
  description = "Everything you need to know",
  showContact = false,
  onContactClick,
  className = "",
}: FAQSectionProps) => {
  return (
    <section className={`py-16 bg-gradient-to-br from-primary/5 to-secondary/5 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {title}
            </h2>
            <p className="text-muted-foreground">
              {description}
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-background border border-gray-200 rounded-lg px-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {showContact && (
            <div className="mt-12 text-center">
              <p className="text-muted-foreground mb-4">
                Still have questions? We're here to help!
              </p>
              <Button
                onClick={onContactClick}
                className="bg-[#25D366] hover:bg-[#20BA5A] text-white transition-all duration-300 hover:shadow-lg"
              >
                Contact Us on WhatsApp
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};