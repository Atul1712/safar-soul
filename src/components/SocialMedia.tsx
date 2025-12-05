import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { socialMedia } from "@/data/contactData";

// Icon mapping for dynamic imports
const iconMap = {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
};

export const SocialMedia = () => {
  return (
    <Card className="border border-gray-200 shadow-lg">
      <CardContent className="p-4 sm:p-6">
        <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">
          Follow Us
        </h3>
        <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
          Stay connected and get inspired by following our travel adventures on social media.
        </p>
        <div className="flex flex-wrap gap-3 sm:gap-4">
          {socialMedia.map((platform, index) => {
            const IconComponent = iconMap[platform.icon as keyof typeof iconMap];
            
            return (
              <a
                key={index}
                href={platform.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-gray-200 hover:border-primary transition-all duration-300 ${platform.color}`}
                aria-label={platform.name}
              >
                <IconComponent className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};