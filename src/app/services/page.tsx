"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from "next/image";

const Services = () => {
  const whatsappNumber = "971504307336";

  const services = [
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

  const stats = [
    { number: "10,000+", label: "Happy Customers" },
    { number: "150+", label: "Destinations Covered" },
    { number: "15+", label: "Years of Experience" },
    { number: "25,000+", label: "Tours Completed" },
  ];

  const faqs = [
    {
      question: "How long does the visa process take?",
      answer: "Visa processing times vary by country and visa type. Typically, tourist visas take 3-7 business days, while work visas may take 2-4 weeks. We provide expedited services for urgent cases and keep you updated throughout the process."
    },
    {
      question: "Can I modify or cancel my flight booking?",
      answer: "Yes, flight modifications and cancellations are possible, subject to airline policies. Fees and restrictions vary by airline and ticket type. Contact us immediately if you need to make changes, and we'll help you with the best available options."
    },
    {
      question: "What's included in your hotel booking service?",
      answer: "Our hotel booking service includes accommodation selection based on your preferences, competitive rates, detailed property information, and 24/7 booking support. We offer options from luxury resorts to budget-friendly stays worldwide."
    },
    {
      question: "Are your activity packages suitable for families with children?",
      answer: "Absolutely! We offer family-friendly activities suitable for all ages. From gentle cultural tours to exciting water sports, we can customize experiences based on your family's preferences and children's ages. Safety is always our top priority."
    },
    {
      question: "Do you provide travel insurance?",
      answer: "While we don't directly provide insurance, we strongly recommend comprehensive travel insurance and can connect you with trusted insurance providers. This covers medical emergencies, trip cancellations, lost baggage, and more."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept various payment methods including credit/debit cards, bank transfers, and digital payment platforms. Payment terms vary by service - contact us via WhatsApp for specific details about your booking."
    },
    {
      question: "Can you arrange customized tour packages?",
      answer: "Yes! We specialize in creating personalized tour packages tailored to your interests, budget, and schedule. Whether it's a romantic getaway, adventure trip, or cultural exploration, we'll design the perfect itinerary for you."
    },
    {
      question: "What if I need assistance during my trip?",
      answer: "We provide 24/7 support throughout your journey. You can reach us via WhatsApp at any time for urgent assistance, itinerary changes, or travel advice. Your peace of mind is our commitment."
    }
  ];

  const handleWhatsAppClick = (serviceName: string) => {
    const message = encodeURIComponent(`Hi, I would like to inquire about ${serviceName}`);
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Our Services</h1>
            <p className="text-lg text-muted-foreground">
              At SafarSoul, we provide comprehensive travel solutions for every kind of traveler. From visa assistance
              and flight bookings to luxury hotel stays, thrilling adventures, seamless transfers, and airport services
              - we take care of everything so you can enjoy your journey stress-free.
            </p>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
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

      {/* Services Grid */}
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
                      onClick={() => handleWhatsAppClick(service.title)}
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

      {/* FAQ Section */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground">
                Got questions? We've got answers. Find everything you need to know about our services.
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-background border border-border rounded-lg px-6 shadow-sm hover:shadow-md transition-shadow"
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

            <div className="mt-12 text-center">
              <p className="text-muted-foreground mb-4">
                Still have questions? We're here to help!
              </p>
              <Button
                onClick={() => handleWhatsAppClick("General Inquiry")}
                className="bg-[#25D366] hover:bg-[#20BA5A] text-white transition-all duration-300 hover:shadow-lg"
              >
                Contact Us on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;