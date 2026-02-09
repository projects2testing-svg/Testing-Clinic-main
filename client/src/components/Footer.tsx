import { Link } from "wouter";
import { Heart } from "lucide-react";
import { useClinicConfig } from "@/config/useClinicConfig";
import logoImage from "@assets/logo.png";

export function Footer() {
  const config = useClinicConfig();
  const { clinic, contact, services, footer } = config;

  return (
    <footer className="bg-foreground text-background">
      <div className="container px-5 sm:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="rounded-xl overflow-hidden">
                <img 
                  src={logoImage} 
                  alt={clinic.name} 
                  className="h-10 w-auto object-contain" 
                />
              </div>
              <span className="font-bold text-xl">{clinic.name}</span>
            </div>
            <p className="text-background/60 text-sm leading-relaxed max-w-xs">
              Providing premium dental care with a gentle touch. Your smile is our top priority.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-background/80">Quick Links</h3>
            <div className="flex flex-col gap-3">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link key={link.href} href={link.href}>
                  <span className="text-sm text-background/60 hover:text-background transition-colors cursor-pointer">
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-background/80">Services</h3>
            <div className="flex flex-col gap-3 text-sm text-background/60">
              {services.slice(0, 4).map((service, idx) => (
                <span key={idx}>{service.title}</span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-background/80">Contact</h3>
            <div className="flex flex-col gap-3 text-sm text-background/60">
              <p>{contact.address.street}</p>
              <p>{contact.address.city}, {contact.address.state} {contact.address.zip}</p>
              <p>{contact.phone}</p>
              <p>{contact.email}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-background/50">
          <p>&copy; {new Date().getFullYear()} {clinic.name} Clinic. All rights reserved.</p>
          <span className="inline-flex items-center gap-1">
            Built with{" "}
            <a 
              href="https://pfolios.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex"
              data-testid="link-pfolios"
            >
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            </a>
            {" "}for Floss and Gloss Clinic
          </span>
        </div>
      </div>
    </footer>
  );
}
