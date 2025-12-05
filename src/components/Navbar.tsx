"use client";

import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import Image from "next/image";
import { useLoading } from "./LoadingProvider";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { navigateWithLoader } = useLoading();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => pathname === path;

  const handleNavigation = (e: React.MouseEvent, path: string) => {
    console.log('🖱️ Navigation clicked:', path);
    e.preventDefault();
    if (path !== pathname) {
      console.log('✅ Different path, calling navigateWithLoader');
      navigateWithLoader(path);
    } else {
      console.log('⚠️ Same path, ignoring');
    }
  };

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/services", label: "Services" },
    { path: "/packages", label: "Packages" },
    { path: "/about", label: "About" },
    { path: "/blog", label: "Blog" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white shadow-md border-b border-gray-200`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="/"
            className="flex items-center group"
            onClick={(e) => handleNavigation(e, "/")}
          >
            <Image
              src="/safar-soul-logo.png"
              alt="Safar Soul"
              width={160}
              height={40}
              className="h-12 w-auto transition-transform group-hover:scale-105"
              priority
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleNavigation(e, link.path)}
                className={`relative px-4 py-2 text-sm lg:text-base font-medium transition-colors rounded-lg cursor-pointer ${isActive(link.path)
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                  }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-primary rounded-full" />
                )}
              </a>
            ))}
          </div>

          {/* Right Side CTA */}
          <div className="hidden md:flex items-center">
            <a
              href="/contact"
              onClick={(e) => handleNavigation(e, "/contact")}
            >
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all">
                Book Now
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground p-2 hover:bg-muted rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-1 animate-fade-in border-t border-gray-200">
            {navLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => {
                  handleNavigation(e, link.path);
                  setIsMenuOpen(false); // Close mobile menu after click
                }}
                className={`block px-4 py-3 rounded-lg text-base font-medium transition-all cursor-pointer ${isActive(link.path)
                    ? "bg-primary/10 text-primary border-l-4 border-primary"
                    : "text-foreground hover:bg-muted hover:text-primary"
                  }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 px-4">
              <a
                href="/contact"
                onClick={(e) => {
                  handleNavigation(e, "/contact");
                  setIsMenuOpen(false); // Close mobile menu after click
                }}
                className="block"
              >
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg h-11">
                  Book Now
                </Button>
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
