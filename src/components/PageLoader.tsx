import { useEffect, useState } from "react";
import { Plane } from "lucide-react";

interface PageLoaderProps {
  isLoading: boolean;
  message?: string;
  className?: string;
  backdrop?: boolean;
  minDisplayTime?: number;
}

const PageLoader = ({
  isLoading,
  message = "Preparing your journey",
  className = "",
  backdrop = true,
  minDisplayTime = 500
}: PageLoaderProps) => {
  const [show, setShow] = useState(isLoading);
  const [isClient, setIsClient] = useState(false);

  // Handle client-side rendering for Next.js
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isLoading) {
      setShow(true);
    } else {
      // Keep showing for minimum display time to prevent flickering
      const timer = setTimeout(() => setShow(false), minDisplayTime);
      return () => clearTimeout(timer);
    }
  }, [isLoading, minDisplayTime]);

  // Don't render on server-side
  if (!isClient || !show) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-background transition-opacity duration-500 ${
        backdrop ? "bg-background/95 backdrop-blur-sm" : ""
      } ${isLoading ? "opacity-100" : "opacity-0"} ${className}`}
      data-testid="page-loader"
      role="status"
      aria-label={message}
    >
      <div className="relative" role="presentation">
        {/* Animated circles */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="h-32 w-32 rounded-full bg-primary/20 animate-ping"
            style={{ animationDuration: "2s" }}
            aria-hidden="true"
          />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="h-24 w-24 rounded-full bg-secondary/30 animate-pulse"
            style={{ animationDuration: "1.5s" }}
            aria-hidden="true"
          />
        </div>

        {/* Plane animation */}
        <div className="relative z-10 flex h-32 w-32 items-center justify-center" aria-hidden="true">
          <div className="animate-fly">
            <Plane className="h-12 w-12 text-primary" />
          </div>
        </div>

        {/* Loading text */}
        <div className="mt-8 text-center">
          <p className="text-lg font-semibold text-foreground animate-pulse">
            {message}
          </p>
          <div className="mt-2 flex justify-center gap-1" aria-hidden="true">
            <span
              className="h-2 w-2 rounded-full bg-primary animate-bounce"
              style={{ animationDelay: "0ms" }}
            />
            <span
              className="h-2 w-2 rounded-full bg-primary animate-bounce"
              style={{ animationDelay: "150ms" }}
            />
            <span
              className="h-2 w-2 rounded-full bg-primary animate-bounce"
              style={{ animationDelay: "300ms" }}
            />
          </div>
        </div>
      </div>

      {/* Hidden announcement for screen readers */}
      <div className="sr-only" aria-live="polite">
        Loading page: {message}
      </div>
    </div>
  );
};

// Add display name for debugging
PageLoader.displayName = "PageLoader";

export default PageLoader;