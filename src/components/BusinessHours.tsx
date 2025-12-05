import { Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { businessHours } from "@/data/contactData";

export const BusinessHours = () => {
  return (
    <Card className="border border-gray-200 shadow-lg">
      <CardContent className="p-4 sm:p-6">
        <div className="flex items-center gap-3 mb-4 sm:mb-6">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-foreground">
            Business Hours
          </h3>
        </div>
        <div className="space-y-3">
          {businessHours.map((schedule, index) => (
            <div
              key={index}
              className={`flex justify-between items-center py-2 ${
                index < businessHours.length - 1 ? "border-b border-gray-200" : ""
              }`}
            >
              <span className="text-sm sm:text-base text-muted-foreground">
                {schedule.day}
              </span>
              <span className="text-sm sm:text-base font-semibold text-foreground">
                {schedule.hours}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-primary/5 rounded-lg">
          <p className="text-xs sm:text-sm text-foreground">
            <span className="font-semibold">Emergency Support:</span> Available 24/7 on WhatsApp for urgent travel assistance.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};