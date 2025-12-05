import { Calendar, Clock, Car, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useItineraryScroll } from "@/hooks/useItineraryScroll";
import { PackageActivity } from "@/data/packagesData";

interface PackageItineraryProps {
  itinerary: PackageActivity[];
}

export const PackageItinerary = ({ itinerary }: PackageItineraryProps) => {
  const {
    activeDay,
    isAutoScrolling,
    carPosition,
    lineHeight,
    itineraryRef,
    dayRefs,
    badgeRefs,
    jumpToDay,
    startAutoScroll
  } = useItineraryScroll({ totalDays: itinerary.length });

  return (
    <div className="pb-8 border-b border-gray-200" ref={itineraryRef}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <h2 className="text-2xl font-semibold text-foreground">Detailed itinerary</h2>
        <Button
          onClick={startAutoScroll}
          variant={isAutoScrolling ? "destructive" : "outline"}
          size="sm"
          className="gap-2 w-full sm:w-auto"
        >
          {isAutoScrolling ? (
            <>
              <X className="h-4 w-4" />
              Stop Tour
            </>
          ) : (
            <>
              <Car className="h-4 w-4" />
              Auto Tour
            </>
          )}
        </Button>
      </div>
      <div className="relative">
        {/* Animated Timeline Line - Hidden on mobile */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-primary/10 to-primary/5 hidden sm:block" />

        {/* Active Progress Line - Hidden on mobile */}
        <div
          className="absolute left-6 w-0.5 bg-gradient-to-b from-primary via-primary to-primary/60 transition-all duration-700 ease-out hidden sm:block"
          style={{
            height: `${lineHeight}px`
          }}
        />

        {/* Moving Car Indicator - Hidden on mobile */}
        <div
          className="absolute left-6 w-14 h-14 transition-all duration-700 ease-out z-10 hidden sm:block"
          style={{
            top: `${carPosition}px`,
            transform: 'translate(-50%, -50%)'
          }}
        >
          {/* Outer Pulsing Ring */}
          <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />

          {/* Middle Ring */}
          <div className="absolute inset-0.5 rounded-full bg-primary/40" />

          {/* Inner Solid Ring with Car */}
          <div className="absolute inset-1 rounded-full bg-primary shadow-2xl flex items-center justify-center ring-4 ring-primary/30">
            <Car className="h-6 w-6 text-primary-foreground" />
          </div>
        </div>

        <div className="space-y-8">
          {itinerary.map((day: PackageActivity, index: number) => (
            <div
              key={index}
              ref={(el) => { dayRefs.current[index] = el; }}
              className={`relative pl-12 sm:pl-16 transition-all duration-500 ${index <= activeDay ? 'opacity-100' : 'opacity-50'
                }`}
            >
              {/* Static Day Badge - Now clickable */}
              <button
                onClick={() => jumpToDay(index)}
                ref={(el) => { badgeRefs.current[index] = el; }}
                className={`absolute left-0 top-2 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-4 flex items-center justify-center transition-all duration-500 cursor-pointer hover:scale-125 ${index === activeDay
                  ? 'border-primary bg-primary scale-110 shadow-xl'
                  : index < activeDay
                    ? 'border-primary bg-primary shadow-lg'
                    : 'border-gray-200 bg-background shadow-md hover:border-primary/50'
                  }`}
                aria-label={`Jump to Day ${day.day}`}
              >
                <span
                  className={`font-bold text-base sm:text-lg transition-colors duration-500 ${index <= activeDay ? 'text-primary-foreground' : 'text-muted-foreground'
                    }`}
                >
                  {day.day}
                </span>
              </button>

              {/* Content Card */}
              <div
                className={`rounded-xl p-4 sm:p-6 transition-all duration-500 border ${index === activeDay
                  ? 'bg-primary/5 border-primary/50 shadow-xl scale-[1.02]'
                  : index < activeDay
                    ? 'bg-muted/30 border-gray-200 hover:bg-muted/50 shadow-lg'
                    : 'bg-background border-gray-200 hover:bg-muted/20 shadow-md'
                  }`}
              >
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4">
                  <div
                    className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold transition-colors duration-500 ${index === activeDay
                      ? 'bg-primary text-primary-foreground'
                      : index < activeDay
                        ? 'bg-primary/20 text-primary'
                        : 'bg-muted text-muted-foreground'
                      }`}
                  >
                    <Calendar className="h-4 w-4" />
                    Day {day.day}
                  </div>
                  <ChevronRight className={`h-4 w-4 transition-colors hidden sm:block ${index === activeDay ? 'text-primary' : 'text-muted-foreground'}`} />
                  <h3
                    className={`text-lg sm:text-xl font-bold transition-colors duration-500 break-words ${index === activeDay ? 'text-primary' : 'text-foreground'
                      }`}
                  >
                    {day.title}
                  </h3>
                </div>

                <div className="space-y-3">
                  {day.activities.map((activity: string, actIndex: number) => (
                    <div
                      key={actIndex}
                      className="flex items-start gap-3 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                        <Clock className="h-3 w-3 text-primary" />
                      </div>
                      <span className="text-sm leading-relaxed break-words">{activity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};