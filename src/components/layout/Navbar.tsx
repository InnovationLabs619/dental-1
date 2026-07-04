"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Menu, Phone, ChevronDown, ArrowRight, Star } from "lucide-react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import Image from "next/image";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
];

const treatmentLinks = [
  { href: "/treatments", label: "Root Canal Treatment", desc: "Pain-free root canal therapy using advanced tech.", image: "/images/treatment_root_canal.png" },
  { href: "/treatments", label: "Dental Implants", desc: "Strong, natural-looking permanent tooth replacements.", image: "/images/treatment_implants.png" },
  { href: "/treatments", label: "Braces & Aligners", desc: "Invisible aligners and modern braces for straight teeth.", image: "/images/treatment_braces.png" },
  { href: "/treatments", label: "Teeth Whitening", desc: "Professional brightening for a radiant smile instantly.", image: "/images/treatment_whitening.png" },
  { href: "/treatments", label: "General Dentistry", desc: "Comprehensive checkups and care for all ages.", image: "/images/treatment_general.png" },
];

const smileMakeoverLinks = [
  { href: "/smile-makeovers", label: "Porcelain Veneers", desc: "Custom-crafted veneers for a flawless, bright smile.", image: "/images/menu_veneers.png" },
  { href: "/smile-makeovers", label: "Gum Contouring", desc: "Reshape your gum line for perfect symmetry.", image: "/images/menu_gum.png" },
  { href: "/smile-makeovers", label: "Full Mouth Rehab", desc: "Complete restoration of dental health and aesthetics.", image: "/images/menu_rehab.png" },
];

const ourWorkLinks = [
  { href: "/gallery", label: "Before & After", desc: "See the incredible transformations of our patients.", image: "/images/menu_beforeafter.png" },
  { href: "/gallery", label: "Case Studies", desc: "In-depth looks at complex dental procedures and results.", image: "/images/menu_casestudies.png" },
  { href: "/about", label: "Our Technology", desc: "State-of-the-art equipment used in our luxury clinic.", image: "/images/clinic_reception.png" },
];

const patientStoriesLinks = [
  { href: "/patient-stories", label: "Video Testimonials", desc: "Watch our patients share their life-changing experiences.", image: "/images/hero_patient.png" },
  { href: "/patient-stories", label: "Written Reviews", desc: "Read heartwarming stories from our community.", image: "/images/patient_1.png" },
  { href: "/patient-stories", label: "Top Rated Care", desc: "See why we are a 5-star rated dental hospital.", image: "/images/hero_patient_v2.png" },
];

type MenuType = "treatments" | "smile-makeovers" | "our-work" | "patient-stories" | null;

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [activeMenu, setActiveMenu] = React.useState<MenuType>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const renderMegaMenuLinks = (links: any[], title: string, subtitle: string, href: string) => (
    <motion.div
      key={title}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="absolute top-full left-0 w-full bg-white border-b border-border/50 shadow-xl overflow-hidden z-40"
    >
      <div className="container mx-auto px-4 lg:px-8 py-10">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-3 pr-8 border-r border-border/40">
            <h3 className="text-primary font-bold tracking-widest text-xs uppercase mb-4">{subtitle}</h3>
            <h2 className="text-3xl font-bold font-heading text-secondary mb-4 leading-tight">
              {title}
            </h2>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Explore our comprehensive range of specialized dental services designed to give you the perfect smile.
            </p>
            <Button render={<Link href={href} onClick={() => setActiveMenu(null)} />} variant="outline" className="rounded-full border-primary text-primary hover:bg-primary hover:text-white">
              View All <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          
          <div className={cn("col-span-9 grid gap-x-8 gap-y-6", links.length > 3 ? "grid-cols-3" : "grid-cols-3")}>
            {links.map((link, i) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link 
                  href={link.href}
                  onClick={() => setActiveMenu(null)}
                  className="group flex flex-col gap-3 p-3 -m-3 rounded-xl hover:bg-muted/50 transition-colors h-full"
                >
                  <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-sm">
                    <Image 
                      src={link.image} 
                      alt={link.label} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-secondary group-hover:text-primary transition-colors">{link.label}</h4>
                      <ArrowRight className="w-4 h-4 text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">{link.desc}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <motion.header
      className={cn(
        "fixed top-0 w-full z-50 transition-colors duration-300",
        isScrolled || activeMenu
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border/50"
          : "bg-transparent"
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onMouseLeave={() => setActiveMenu(null)}
    >
      <div className="container mx-auto px-4 lg:px-8 h-24 flex items-center justify-between relative z-50">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group" onClick={() => setActiveMenu(null)}>
          <div className="flex flex-col items-start">
            <span className="font-heading font-bold text-2xl tracking-tight text-secondary">
              TARUN
            </span>
            <span className="font-heading font-semibold text-[10px] tracking-widest text-secondary uppercase">
              Dental Hospital
            </span>
            <span className="text-[9px] text-muted-foreground mt-0.5">
              Crafting Smiles, Changing Lives
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 h-full">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onMouseEnter={() => setActiveMenu(null)}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary relative group flex items-center h-full",
                pathname === link.href ? "text-primary" : "text-secondary/80"
              )}
            >
              {link.label}
              {pathname === link.href && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute bottom-6 left-0 right-0 h-0.5 bg-primary"
                  transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                />
              )}
            </Link>
          ))}

          {/* Mega Menu Triggers */}
          {[
            { id: "treatments", label: "Treatments", path: "/treatments" },
            { id: "smile-makeovers", label: "Smile Makeovers", path: "/smile-makeovers" },
            { id: "our-work", label: "Our Work", path: "/gallery" },
            { id: "patient-stories", label: "Patient Stories", path: "/patient-stories" }
          ].map((menu) => (
            <div 
              key={menu.id}
              className="h-full flex items-center cursor-pointer"
              onMouseEnter={() => setActiveMenu(menu.id as MenuType)}
            >
              <div className={cn(
                "text-sm font-medium flex items-center gap-1 transition-colors relative",
                activeMenu === menu.id || pathname.startsWith(menu.path) ? "text-primary" : "text-secondary/80 hover:text-primary"
              )}>
                {menu.label}
                <motion.div animate={{ rotate: activeMenu === menu.id ? 180 : 0 }} transition={{ duration: 0.3 }}>
                  <ChevronDown className="w-4 h-4" />
                </motion.div>
                {(activeMenu === menu.id || pathname.startsWith(menu.path)) && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-6 left-0 right-0 h-0.5 bg-primary"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
              </div>
            </div>
          ))}

          <Link
            href="/contact"
            onMouseEnter={() => setActiveMenu(null)}
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary relative group flex items-center h-full",
              pathname === "/contact" ? "text-primary" : "text-secondary/80"
            )}
          >
            Contact Us
            {pathname === "/contact" && (
              <motion.div
                layoutId="navbar-indicator"
                className="absolute bottom-6 left-0 right-0 h-0.5 bg-primary"
                transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
              />
            )}
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <Button
            render={<a href="tel:+919704262077" />}
            variant="default"
            className="hidden md:flex bg-secondary hover:bg-secondary/90 text-white rounded-full px-6 h-12 shadow-md gap-2"
          >
            <Phone className="w-4 h-4" />
            <span className="font-semibold">+91 97042 62077</span>
          </Button>

          {/* Mobile Menu (simplified for brevity) */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" className="lg:hidden" />}>
              <Menu className="w-6 h-6" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col gap-8 mt-12 overflow-y-auto pb-8">
                <nav className="flex flex-col gap-4">
                  {[...navLinks, { href: "/contact", label: "Contact Us"}].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-lg font-medium transition-colors hover:text-primary text-foreground/80"
                    >
                      {link.label}
                    </Link>
                  ))}
                  {/* Mobile Accordions for Mega Menus would go here. For now just links */}
                  <div className="my-2 border-t border-border pt-4 flex flex-col gap-4">
                     <Link href="/treatments" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-primary">Treatments</Link>
                     <Link href="/smile-makeovers" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-primary">Smile Makeovers</Link>
                     <Link href="/gallery" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-primary">Our Work</Link>
                     <Link href="/patient-stories" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-primary">Patient Stories</Link>
                  </div>
                </nav>
                <div className="flex flex-col gap-4 mt-auto">
                  <Button render={<Link href="/book-appointment" onClick={() => setIsMobileMenuOpen(false)} />} className="w-full rounded-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                    Book Appointment
                  </Button>
                  <Button render={<a href="tel:+919704262077" />} variant="outline" className="w-full rounded-full h-12 border-secondary text-secondary hover:bg-secondary/10 font-semibold">
                    <Phone className="w-4 h-4 mr-2" />
                    +91 97042 62077
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Mega Menus Rendering */}
      <AnimatePresence mode="wait">
        {activeMenu === "treatments" && renderMegaMenuLinks(treatmentLinks, "World-Class Treatments", "Dental Expertise", "/treatments")}
        {activeMenu === "smile-makeovers" && renderMegaMenuLinks(smileMakeoverLinks, "Transform Your Smile", "Cosmetic Dentistry", "/smile-makeovers")}
        {activeMenu === "our-work" && renderMegaMenuLinks(ourWorkLinks, "See Our Results", "Clinical Excellence", "/gallery")}
        {activeMenu === "patient-stories" && renderMegaMenuLinks(patientStoriesLinks, "Real Experiences", "Patient Satisfaction", "/patient-stories")}
      </AnimatePresence>
    </motion.header>
  );
}
