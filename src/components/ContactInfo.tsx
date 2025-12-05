import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { contactMethods, socialMedia } from "@/data/contactData";
import MessageCircleIcon from "@/components/icons/MessageCircle";

// Icon mapping for dynamic imports
const iconMap = {
  Phone,
  MessageCircle: MessageCircleIcon,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
};

export const ContactInfo = () => {
  return (
    <section className="py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {contactMethods.map((method, index) => {
            const IconComponent = iconMap[method.icon as keyof typeof iconMap];
            
            return (
              <a
                key={index}
                href={method.link}
                target={method.link.startsWith("http") ? "_blank" : undefined}
                rel={method.link.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group"
              >
                <Card className="h-full border border-gray-200 hover:border-primary hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-4 sm:p-6 text-center">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary/10 group-hover:bg-primary flex items-center justify-center mx-auto mb-4 transition-colors">
                      <IconComponent className="h-6 w-6 sm:h-7 sm:w-7 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">
                      {method.title}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-primary mb-1 break-words">
                      {method.details}
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {method.description}
                    </p>
                  </CardContent>
                </Card>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};