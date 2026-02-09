import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useClinicConfig } from "@/config/useClinicConfig";
import logoImage from "@assets/logo.png";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const config = useClinicConfig();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav 
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled 
          ? "glass border-b border-border/50 shadow-sm" 
          : "bg-transparent"
      )}
    >
      <div className="container flex h-16 lg:h-20 items-center justify-between px-5 sm:px-8">
        <Link href="/">
          <div className="flex items-center gap-2.5 cursor-pointer group" data-testid="link-logo">
            <div className="rounded-xl overflow-hidden transition-transform duration-200 group-hover:scale-105">
              <img 
                src={logoImage} 
                alt={config.clinic.name} 
                className="h-10 w-auto object-contain" 
              />
            </div>
            <span className="font-bold text-xl tracking-tight">{config.clinic.name}</span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              <div
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer",
                  location === link.href 
                    ? "text-primary bg-primary/5" 
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
                data-testid={`link-nav-${link.label.toLowerCase()}`}
              >
                {link.label}
              </div>
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <Link href="/contact">
            <Button 
              className="rounded-full px-6 shadow-lg shadow-primary/20 btn-hover font-semibold"
              data-testid="button-nav-book"
            >
              Book Appointment
            </Button>
          </Link>
        </div>

        <button
          className="lg:hidden p-2 -mr-2 text-foreground rounded-lg hover:bg-muted/50 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          data-testid="button-mobile-menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <div 
        className={cn(
          "lg:hidden absolute top-full left-0 right-0 bg-background border-b border-border shadow-lg transition-all duration-300 ease-out",
          isOpen 
            ? "opacity-100 translate-y-0" 
            : "opacity-0 -translate-y-4 pointer-events-none"
        )}
      >
        <div className="container px-5 py-4">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                <div 
                  className={cn(
                    "text-base font-medium py-3 px-4 rounded-xl transition-colors cursor-pointer",
                    location === link.href 
                      ? "text-primary bg-primary/5" 
                      : "text-foreground hover:bg-muted/50"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </div>
              </Link>
            ))}
            <div className="pt-2 mt-2 border-t border-border">
              <Link href="/contact">
                <Button 
                  className="w-full h-12 rounded-xl font-semibold" 
                  onClick={() => setIsOpen(false)}
                  data-testid="button-mobile-book"
                >
                  Book Appointment
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
