"use client";

import { useState, useEffect, createContext, useContext } from "react";
import PageLoader from "@/components/PageLoader";

interface LoadingProviderProps {
  children: React.ReactNode;
}

interface LoadingContextType {
  showLoader: () => void;
  navigateWithLoader: (url: string) => void;
  isNavigating: boolean;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export function useLoading() {
  const context = useContext(LoadingContext);
  if (!context) {
    // Fallback for when context is not available
    return {
      showLoader: () => console.log('Loader not available'),
      navigateWithLoader: (url: string) => {
        console.log('Navigating without loader:', url);
        window.location.href = url;
      },
      isNavigating: false,
    };
  }
  return context;
}

export default function LoadingProvider({ children }: LoadingProviderProps) {
  const [isLoading, setIsLoading] = useState(false); // Changed initial state to false
  const [mounted, setMounted] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  // Show loader function (can be called manually if needed)
  const showLoader = () => {
    setIsLoading(true);
  };

  // Navigate with loader
  const navigateWithLoader = (url: string) => {
    console.log('🚀 navigateWithLoader called with:', url);

    if (isNavigating) {
      console.log('⚠️ Already navigating, ignoring click');
      return;
    }

    if (window.location.pathname === url) {
      console.log('⚠️ Already on this page, ignoring');
      return;
    }

    setIsNavigating(true);
    setIsLoading(true); // Show only the PageLoader component

    // Navigate after a brief delay to allow loader to show
    setTimeout(() => {
      console.log('🔄 Navigating to:', url);
      try {
        window.location.href = url;
      } catch (error) {
        console.error('❌ Navigation failed:', error);
        setIsNavigating(false);
        setIsLoading(false); // Hide loader if navigation fails
      }
    }, 300); // Reduced delay for faster response
  };

  useEffect(() => {
    setMounted(true);

    // Check if this is the very first page load
    const isFirstLoad = !sessionStorage.getItem('hasLoadedBefore');

    if (isFirstLoad) {
      sessionStorage.setItem('hasLoadedBefore', 'true');
      setIsLoading(true);
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 1000); // Brief initial load
      return () => clearTimeout(timer);
    } else {
      // For subsequent loads, reset states without showing loader
      setIsNavigating(false);
      setIsLoading(false);
    }

    // Listen for custom navigation events
    const handleNavigation = (event: CustomEvent) => {
      const { url } = event.detail;
      navigateWithLoader(url);
    };

    window.addEventListener('navigation-start', handleNavigation as EventListener);

    return () => {
      window.removeEventListener('navigation-start', handleNavigation as EventListener);
    };
  }, []); // Empty dependency array means this runs once on mount

  // Effect to hide loader when navigation completes (after page fully loads)
  useEffect(() => {
    if (isNavigating && !isLoading) {
      setIsNavigating(false);
    }
  }, [isLoading, isNavigating]);

  // Cleanup on unmount to prevent state issues
  useEffect(() => {
    return () => {
      setIsLoading(false);
      setIsNavigating(false);
    };
  }, []);


  if (!mounted) {
    return (
      <div style={{ opacity: 0, pointerEvents: 'none' }}>
        {children}
      </div>
    );
  }

  const contextValue: LoadingContextType = {
    showLoader,
    navigateWithLoader,
    isNavigating,
  };

  return (
    <LoadingContext.Provider value={contextValue}>
      <PageLoader
        isLoading={isLoading} // Controlled by isLoading state
        message="Preparing your journey"
        minDisplayTime={300}
        backdrop={true}
      />
      <div
        style={{
          opacity: isLoading ? 0 : 1,
          transition: 'opacity 0.4s ease-in-out',
        }}
      >
        {children}
      </div>
    </LoadingContext.Provider>
  );
}
