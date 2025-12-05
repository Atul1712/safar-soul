import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface PackageFAQProps {
  className?: string;
}

export const PackageFAQ = ({ className = "" }: PackageFAQProps) => {
  const faqData = [
    {
      id: "item-1",
      question: "What is included in the package price?",
      answer: "Each package includes flights, accommodation, specified meals, transfers, and guided tours as mentioned in the package details. Additional activities and personal expenses are not included unless specified."
    },
    {
      id: "item-2",
      question: "Can I customize this package?",
      answer: "Absolutely! We offer flexible customization options. You can adjust the duration, upgrade hotels, add activities, or modify the itinerary. Contact us on WhatsApp to discuss your requirements."
    },
    {
      id: "item-3",
      question: "What is your cancellation policy?",
      answer: "Free cancellation up to 30 days before departure for a full refund. Cancellations made within 30 days may incur fees depending on the booking terms. Contact us for specific details."
    },
    {
      id: "item-4",
      question: "Are visa fees included?",
      answer: "Visa fees are generally not included in the package price but we provide comprehensive visa assistance. We'll guide you through the entire process and help with documentation."
    },
    {
      id: "item-5",
      question: "Do you provide travel insurance?",
      answer: "While we don't directly provide insurance, we strongly recommend comprehensive travel insurance and can connect you with trusted providers. This covers medical emergencies, trip cancellations, and lost baggage."
    },
    {
      id: "item-6",
      question: "How do I make a booking?",
      answer: "Simply click the \"Book Now On WhatsApp\" button and our travel experts will assist you with the booking process, answer any questions, and help customize your perfect trip."
    }
  ];

  return (
    <div className={`pb-8 ${className}`}>
      <h2 className="text-2xl font-semibold text-foreground mb-6">Frequently Asked Questions</h2>
      <Accordion type="single" collapsible className="space-y-4">
        {faqData.map((item) => (
          <AccordionItem
            key={item.id}
            value={item.id}
            className="bg-background border border-gray-200 rounded-lg px-4 sm:px-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary break-words">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed break-words">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};