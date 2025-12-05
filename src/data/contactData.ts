export interface ContactMethod {
  icon: any;
  title: string;
  details: string;
  link: string;
  description: string;
}

export interface SocialMediaPlatform {
  icon: any;
  name: string;
  link: string;
  color: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface BusinessHours {
  day: string;
  hours: string;
}

export const contactMethods: ContactMethod[] = [
  {
    icon: "Phone", // Will be imported dynamically
    title: "Phone",
    details: "+971 50 430 7336",
    link: "tel:+971504307336",
    description: "Mon-Sat, 9AM-8PM (GST)",
  },
  {
    icon: "MessageCircle",
    title: "WhatsApp",
    details: "+971 50 430 7336",
    link: "https://wa.me/971504307336",
    description: "24/7 instant support",
  },
  {
    icon: "Mail",
    title: "Email",
    details: "info@safarsoul.com",
    link: "mailto:info@safarsoul.com",
    description: "We'll respond within 24 hours",
  },
  {
    icon: "MapPin",
    title: "Office",
    details: "Dubai, United Arab Emirates",
    link: "#",
    description: "Visit by appointment",
  },
];

export const socialMedia: SocialMediaPlatform[] = [
  {
    icon: "Facebook",
    name: "Facebook",
    link: "https://facebook.com/safarsoul",
    color: "hover:text-[#1877F2]",
  },
  {
    icon: "Instagram",
    name: "Instagram",
    link: "https://instagram.com/safarsoul",
    color: "hover:text-[#E4405F]",
  },
  {
    icon: "Twitter",
    name: "Twitter",
    link: "https://twitter.com/safarsoul",
    color: "hover:text-[#1DA1F2]",
  },
  {
    icon: "Linkedin",
    name: "LinkedIn",
    link: "https://linkedin.com/company/safarsoul",
    color: "hover:text-[#0A66C2]",
  },
  {
    icon: "Youtube",
    name: "YouTube",
    link: "https://youtube.com/@safarsoul",
    color: "hover:text-[#FF0000]",
  },
];

export const faqs: FAQ[] = [
  {
    question: "What are your business hours?",
    answer:
      "We are available Monday to Saturday from 9:00 AM to 8:00 PM GST. For urgent matters outside business hours, you can reach us on WhatsApp 24/7.",
  },
  {
    question: "How quickly will I receive a response?",
    answer:
      "We typically respond to inquiries within 2-4 hours during business hours. For WhatsApp messages, you can expect an immediate response. Email inquiries are usually answered within 24 hours.",
  },
  {
    question: "Can I customize a travel package?",
    answer:
      "Absolutely! We specialize in creating personalized travel experiences. Contact us with your preferences, budget, and travel dates, and our team will craft a custom itinerary just for you.",
  },
  {
    question: "Do you provide emergency support during trips?",
    answer:
      "Yes, we offer 24/7 emergency support for all our travelers. You'll receive emergency contact numbers once your booking is confirmed. Our team is always available to assist with any urgent matters.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept various payment methods including credit/debit cards, bank transfers, and online payment platforms. Detailed payment information will be provided during the booking process.",
  },
  {
    question: "How can I book a consultation?",
    answer:
      "You can book a free consultation by contacting us via phone, WhatsApp, or email. We also offer video consultations for clients who prefer virtual meetings. Simply reach out and let us know your preferred time.",
  },
  {
    question: "Do you assist with visa applications?",
    answer:
      "Yes, we provide comprehensive visa assistance services. Our team will guide you through the entire visa application process, help with documentation, and keep you updated on your application status.",
  },
  {
    question: "Can I visit your office in person?",
    answer:
      "Yes, we welcome office visits! Please schedule an appointment in advance to ensure our team is available to give you their full attention and discuss your travel plans in detail.",
  },
];

export const businessHours: BusinessHours[] = [
  {
    day: "Monday - Friday",
    hours: "9:00 AM - 8:00 PM",
  },
  {
    day: "Saturday",
    hours: "10:00 AM - 6:00 PM",
  },
  {
    day: "Sunday",
    hours: "Closed",
  },
];