import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import MessageCircleIcon from "@/components/icons/MessageCircle";

export const QuickContact = () => {
  const whatsappNumber = "971504307336";

  return (
    <Card className="border border-gray-200 shadow-lg bg-gradient-to-br from-primary/5 to-secondary/5">
      <CardContent className="p-4 sm:p-6 text-center">
        <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3 sm:mb-4">
          Need Immediate Assistance?
        </h3>
        <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
          Chat with us on WhatsApp for instant support
        </p>
        <Button
          asChild
          className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white h-10 sm:h-12 text-sm sm:text-base font-semibold"
        >
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircleIcon className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
            Chat on WhatsApp
          </a>
        </Button>
      </CardContent>
    </Card>
  );
};