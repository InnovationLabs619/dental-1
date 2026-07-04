import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8 border-t border-border/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl font-heading">
                T
              </div>
              <span className="font-heading font-bold text-2xl tracking-tight text-white">
                Tarun Dental
              </span>
            </Link>
            <p className="text-secondary-foreground/70 leading-relaxed max-w-sm">
              Experience world-class dental care in a luxury environment. We combine advanced technology with exceptional comfort to deliver the perfect smile.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-white font-bold text-sm">
                FB
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-white font-bold text-sm">
                IG
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-white font-bold text-sm">
                TW
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h3 className="font-heading font-semibold text-lg text-white">Quick Links</h3>
            <ul className="flex flex-col gap-4">
              <li>
                <Link href="/about" className="text-secondary-foreground/70 hover:text-primary transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/doctors" className="text-secondary-foreground/70 hover:text-primary transition-colors">Our Doctors</Link>
              </li>
              <li>
                <Link href="/treatments" className="text-secondary-foreground/70 hover:text-primary transition-colors">Treatments</Link>
              </li>
              <li>
                <Link href="/gallery" className="text-secondary-foreground/70 hover:text-primary transition-colors">Smile Gallery</Link>
              </li>
              <li>
                <Link href="/contact" className="text-secondary-foreground/70 hover:text-primary transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Treatments */}
          <div className="flex flex-col gap-6">
            <h3 className="font-heading font-semibold text-lg text-white">Treatments</h3>
            <ul className="flex flex-col gap-4">
              <li>
                <Link href="/treatments/dental-implants" className="text-secondary-foreground/70 hover:text-primary transition-colors">Dental Implants</Link>
              </li>
              <li>
                <Link href="/treatments/root-canal" className="text-secondary-foreground/70 hover:text-primary transition-colors">Root Canal</Link>
              </li>
              <li>
                <Link href="/treatments/smile-makeover" className="text-secondary-foreground/70 hover:text-primary transition-colors">Smile Makeover</Link>
              </li>
              <li>
                <Link href="/treatments/invisalign" className="text-secondary-foreground/70 hover:text-primary transition-colors">Invisalign</Link>
              </li>
              <li>
                <Link href="/treatments/teeth-whitening" className="text-secondary-foreground/70 hover:text-primary transition-colors">Teeth Whitening</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-6">
            <h3 className="font-heading font-semibold text-lg text-white">Contact Us</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex gap-3 text-secondary-foreground/70">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>123 Luxury Avenue, Premium District, NY 10001</span>
              </li>
              <li className="flex items-center gap-3 text-secondary-foreground/70">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+91 97042 62077</span>
              </li>
              <li className="flex items-center gap-3 text-secondary-foreground/70">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>info@tarundental.com</span>
              </li>
              <li className="flex items-start gap-3 text-secondary-foreground/70">
                <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span>Mon - Fri: 9:00 AM - 7:00 PM</span>
                  <span>Sat: 9:00 AM - 2:00 PM</span>
                  <span>Sun: Closed</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/10 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-secondary-foreground/50">
          <p>© {new Date().getFullYear()} Tarun Dental Hospital. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
