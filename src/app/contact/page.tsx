import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";

// Import refactored components
import { ContactForm } from "@/components/ContactForm";
import { ContactInfo } from "@/components/ContactInfo";
import { BusinessHours } from "@/components/BusinessHours";
import { SocialMedia } from "@/components/SocialMedia";
import { QuickContact } from "@/components/QuickContact";
import { faqs } from "@/data/contactData";
import { FAQSection } from "@/components/FAQSection";

export const metadata: Metadata = {
  title: "Contact Us - SafarSoul Travel",
  description: "Get in touch with SafarSoul Travel experts. Contact us via phone, WhatsApp, email or visit our office in Dubai. We're here to help plan your perfect journey.",
  keywords: "contact safarsoul, travel agency contact, dubai travel agency, phone number, email, whatsapp",
  openGraph: {
    title: "Contact SafarSoul Travel - Plan Your Perfect Journey",
    description: "Reach out to our travel experts for personalized travel planning and assistance with your next adventure.",
  },
};

const Contact = () => {
  const whatsappNumber = "971504307336";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-12 sm:pt-32 sm:pb-16 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6">
              Get in Touch
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Have questions about your next adventure? Our travel experts are here to help you plan the perfect journey. Reach out to us through any of the channels below.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <ContactInfo />

      {/* Contact Form & Info */}
      <section className="py-12 sm:py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>

            {/* Business Hours & Social Media */}
            <div className="space-y-6 sm:space-y-8">
              <BusinessHours />
              <SocialMedia />
              <QuickContact />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection faqs={faqs} />

      <Footer />

      {/* Floating WhatsApp Button */}
      <FloatingWhatsAppButton
        phoneNumber={whatsappNumber}
        message="Hi! I have a question about your travel services."
      />
    </div>
  );
};

export default Contact;