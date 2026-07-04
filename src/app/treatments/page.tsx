"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Smile, Shield, Activity } from "lucide-react";

export default function TreatmentsPage() {
  const treatments = [
    {
      title: "Cosmetic Dentistry",
      description: "Transform your smile with veneers, teeth whitening, and complete smile makeovers.",
      icon: Sparkles,
      image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2070&auto=format&fit=crop",
    },
    {
      title: "Dental Implants",
      description: "Permanent, natural-looking solutions for missing teeth with lifetime durability.",
      icon: Shield,
      image: "https://images.unsplash.com/photo-1598256989800-fea5f95fbc9a?q=80&w=2071&auto=format&fit=crop",
    },
    {
      title: "Orthodontics",
      description: "Straighten your teeth invisibly with clear aligners and modern braces.",
      icon: Smile,
      image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=2069&auto=format&fit=crop",
    },
    {
      title: "Oral Surgery",
      description: "Expert wisdom teeth removal and complex surgical procedures in a safe environment.",
      icon: Activity,
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop",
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
            Our Premium Treatments
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground"
          >
            Discover our comprehensive range of advanced dental services designed to provide you with the perfect smile in ultimate comfort.
          </motion.p>
        </div>
      </section>

      {/* Treatments List */}
      <section className="py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {treatments.map((treatment, index) => {
              const Icon = treatment.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="group cursor-pointer"
                >
                  <Card className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300">
                    <div className="relative h-64 overflow-hidden">
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300 z-10" />
                      <div
                        className="absolute inset-0 bg-cover bg-center transform group-hover:scale-105 transition-transform duration-700"
                        style={{ backgroundImage: `url('${treatment.image}')` }}
                      />
                    </div>
                    <CardContent className="p-8 relative">
                      <div className="absolute -top-8 right-8 bg-primary text-primary-foreground p-4 rounded-full shadow-lg z-20">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-2xl font-bold font-poppins mb-4">{treatment.title}</h3>
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {treatment.description}
                      </p>
                      <Button variant="outline" className="group/btn" render={<Link href="/book-appointment" />}>
                        Book Consultation
                        <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground text-center">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto space-y-8"
          >
            <h2 className="text-4xl font-bold font-poppins">Ready to transform your smile?</h2>
            <p className="text-lg opacity-90">
              Schedule your comprehensive consultation today and experience the future of dentistry.
            </p>
            <Button size="lg" variant="secondary" className="h-14 px-8 text-lg rounded-full" render={<Link href="/book-appointment" />}>
              Book Your Appointment
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
