"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { Mail, Award, Star } from "lucide-react";

export default function DoctorsPage() {
  const doctors = [
    {
      name: "Dr. Tarun Kumar",
      role: "Chief Dental Surgeon",
      specialty: "Implantology & Cosmetic Dentistry",
      experience: "15+ Years",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1964&auto=format&fit=crop",
      bio: "Dr. Tarun is a world-renowned specialist in implantology with a passion for creating perfect smiles.",
    },
    {
      name: "Dr. Sarah Jenkins",
      role: "Orthodontist",
      specialty: "Invisible Aligners & Braces",
      experience: "12+ Years",
      image: "https://images.unsplash.com/photo-1594824436951-7f12bc417556?q=80&w=2014&auto=format&fit=crop",
      bio: "Specializing in modern orthodontics, Dr. Jenkins ensures comfortable and fast results for all ages.",
    },
    {
      name: "Dr. Michael Chen",
      role: "Oral Surgeon",
      specialty: "Complex Extractions & Surgery",
      experience: "10+ Years",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop",
      bio: "With precision and care, Dr. Chen handles all complex oral surgeries in our state-of-the-art facility.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 bg-secondary flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 z-10" />
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold font-poppins mb-6"
          >
            Meet Our Specialists
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground"
          >
            Our team of internationally trained doctors is dedicated to providing you with the highest standard of dental care.
          </motion.p>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <Card className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col group">
                  <div className="relative h-80 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transform group-hover:scale-105 transition-transform duration-700"
                      style={{ backgroundImage: `url('${doctor.image}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                    <div className="absolute bottom-4 left-4 z-20">
                      <h3 className="text-2xl font-bold text-white font-poppins">{doctor.name}</h3>
                      <p className="text-primary/90 font-medium">{doctor.role}</p>
                    </div>
                  </div>
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-4 text-sm font-medium text-muted-foreground">
                      <Star className="w-4 h-4 text-primary" />
                      <span>{doctor.specialty}</span>
                      <span className="mx-2">•</span>
                      <span>{doctor.experience}</span>
                    </div>
                    <p className="text-muted-foreground mb-6 flex-1">
                      {doctor.bio}
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex gap-4">
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                          <Mail className="w-5 h-5" />
                        </Button>
                      </div>
                      <Button variant="outline" size="sm" render={<Link href="/book-appointment" />}>
                        Book Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
