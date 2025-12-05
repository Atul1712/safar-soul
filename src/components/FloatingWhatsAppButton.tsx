"use client";

import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import { Button } from "./ui/button";

// Define TypeScript interface for props
interface FloatingWhatsAppButtonProps {
  phoneNumber: string;
  message?: string;
  className?: string;
  position?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
  visible?: boolean;
}

// Position classes mapping
const positionClasses: Record<Required<FloatingWhatsAppButtonProps>["position"], string> = {
  "bottom-right": "bottom-6 right-6",
  "bottom-left": "bottom-6 left-6",
  "top-right": "top-6 right-6",
  "top-left": "top-6 left-6",
};

const FloatingWhatsAppButton = ({
  phoneNumber,
  message = "Hi, I would like to inquire",
  className = "",
  position = "bottom-right",
  visible = true
}: FloatingWhatsAppButtonProps) => {
  const [isVisible, setIsVisible] = useState(visible);
  const [isClient, setIsClient] = useState(false);

  // Handle hydration for Next.js
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Handle visibility prop changes
  useEffect(() => {
    setIsVisible(visible);
  }, [visible]);

  const handleWhatsAppClick = () => {
    if (typeof window === "undefined") return;

    const encodedMessage = encodeURIComponent(message);
    const cleanPhoneNumber = phoneNumber.replace(/[^\d+\s-()]/g, "");
    const whatsappUrl = `https://wa.me/${cleanPhoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  // Don't render on server-side for better hydration
  if (!isClient || !isVisible) return null;

  const positionClass = positionClasses[position];

  return (
    <div
      className={`fixed z-50 flex flex-col items-end gap-2 animate-fade-in ${positionClass} ${className}`}
      data-testid="floating-whatsapp-button"
    >
      {/* Close button */}
      <button
        onClick={() => setIsVisible(false)}
        className="p-1 rounded-full bg-background border border-gray-200 hover:bg-muted transition-colors"
        aria-label="Close WhatsApp button"
        data-testid="whatsapp-close-button"
      >
        <X className="h-3 w-3" />
      </button>

      {/* Main WhatsApp button with improved accessibility */}
      <Button
        onClick={handleWhatsAppClick}
        size="lg"
        className="rounded-full h-16 w-16 bg-[#25D366] hover:bg-[#20BA5A] text-white shadow-2xl hover:shadow-[0_0_30px_rgba(37,211,102,0.5)] transition-all duration-300 hover:scale-110 group relative"
        aria-label={`Chat on WhatsApp with ${phoneNumber}`}
        data-testid="whatsapp-chat-button"
      >
        <MessageCircle className="h-8 w-8 group-hover:scale-110 transition-transform" />

        {/* Improved tooltip */}
        <div className="absolute right-20 bottom-5 bg-background border border-gray-200 rounded-lg px-4 py-2 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          <p className="text-sm font-medium text-foreground">Chat with us on WhatsApp</p>
          <p className="text-xs text-muted-foreground">{phoneNumber}</p>
        </div>
      </Button>
    </div>
  );
};

// Add display name for better debugging
FloatingWhatsAppButton.displayName = "FloatingWhatsAppButton";

export default FloatingWhatsAppButton;