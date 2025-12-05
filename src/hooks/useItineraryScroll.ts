import { useState, useEffect, useRef } from 'react';

interface UseItineraryScrollProps {
  totalDays: number;
}

export const useItineraryScroll = ({ totalDays }: UseItineraryScrollProps) => {
  const [activeDay, setActiveDay] = useState(0);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const [carPosition, setCarPosition] = useState(0);
  const [lineHeight, setLineHeight] = useState(0);
  
  const itineraryRef = useRef<HTMLDivElement>(null);
  const dayRefs = useRef<(HTMLDivElement | null)[]>([]);
  const badgeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const autoScrollTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Jump to specific day
  const jumpToDay = (dayIndex: number) => {
    const dayElement = dayRefs.current[dayIndex];
    if (dayElement) {
      const offset = 120; // Account for navbar height
      const elementPosition = dayElement.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveDay(dayIndex);
    }
  };

  // Auto-scroll through itinerary
  const startAutoScroll = () => {
    if (isAutoScrolling) {
      stopAutoScroll();
      return;
    }

    setIsAutoScrolling(true);
    let currentDay = 0;

    const scrollToNextDay = () => {
      if (currentDay < totalDays) {
        jumpToDay(currentDay);
        currentDay++;
        autoScrollTimerRef.current = setTimeout(scrollToNextDay, 3000); // 3 seconds per day
      } else {
        setIsAutoScrolling(false);
      }
    };

    scrollToNextDay();
  };

  const stopAutoScroll = () => {
    if (autoScrollTimerRef.current) {
      clearTimeout(autoScrollTimerRef.current);
      autoScrollTimerRef.current = null;
    }
    setIsAutoScrolling(false);
  };

  // Scroll animation for timeline
  useEffect(() => {
    const handleScroll = () => {
      if (!itineraryRef.current || dayRefs.current.length === 0 || badgeRefs.current.length === 0) return;

      const viewportHeight = window.innerHeight;
      const triggerPoint = viewportHeight * 0.5;

      // Find which day is currently in view
      let newActiveDay = 0;
      for (let i = dayRefs.current.length - 1; i >= 0; i--) {
        const dayElement = dayRefs.current[i];
        if (dayElement) {
          const dayTop = dayElement.getBoundingClientRect().top;
          if (dayTop <= triggerPoint) {
            newActiveDay = i;
            break;
          }
        }
      }
      setActiveDay(newActiveDay);

      // Calculate actual position of the active day badge center
      const activeBadge = badgeRefs.current[newActiveDay];
      const activeDay = dayRefs.current[newActiveDay];

      if (activeBadge && activeDay && itineraryRef.current) {
        // Badge has top-2 (8px) and is h-12 (48px), so center is at 8 + 24 = 32px from day element
        const badgeTopOffset = 8; // top-2 = 0.5rem = 8px
        const badgeHeight = 48; // h-12 = 3rem = 48px
        const badgeCenterOffset = badgeTopOffset + (badgeHeight / 2); // 8 + 24 = 32px

        // Get the day element's position relative to itinerary container
        const dayOffsetTop = activeDay.offsetTop;
        const position = dayOffsetTop + badgeCenterOffset;

        setCarPosition(position);
        setLineHeight(position);
      }
    };

    // Initial calculation - set to 32px (center of first badge)
    const initializePosition = () => {
      // Badge has top-2 (8px) + half of h-12 (24px) = 32px
      const initialPosition = 32;
      setCarPosition(initialPosition);
      setLineHeight(initialPosition);
    };

    // Use setTimeout to ensure refs are ready after initial render
    const timer = setTimeout(() => {
      initializePosition();
      handleScroll();
    }, 100);

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
      stopAutoScroll();
    };
  }, [totalDays]);

  return {
    activeDay,
    isAutoScrolling,
    carPosition,
    lineHeight,
    itineraryRef,
    dayRefs,
    badgeRefs,
    jumpToDay,
    startAutoScroll,
    stopAutoScroll
  };
};