"use client";

import React from "react";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ArrowRight, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  Play,
  Star,
  Laptop,
  Users,
  HeartPulse,
  Heart,
  Building2,
  Wallet,
  ThumbsUp,
  Activity,
  Wrench,
  Link2,
  Sparkles,
  Sun,
  Stethoscope
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] pt-32 pb-16 lg:pt-40 lg:pb-24 flex items-center overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            {/* Left Column - Text */}
            <motion.div 
              className="max-w-xl xl:max-w-2xl"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeIn} className="inline-block px-5 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm tracking-widest uppercase mb-8 border border-primary/20">
                WELCOME TO TARUN DENTAL HOSPITAL
              </motion.div>
              
              <motion.h1 variants={fadeIn} className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading text-secondary leading-[1.1] mb-6">
                Crafting Beautiful Smiles With <span className="text-primary">Expert Care</span>
              </motion.h1>
              
              <motion.div variants={fadeIn} className="mb-6">
                 {/* Decorative Tooth Icon */}
                 <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary/40">
                  <path d="M12 22C11.5 22 11.1 21.6 11.1 21.1C11.1 19.3 10.4 17.6 9.1 16.3C7.9 15 6.1 14.3 4.4 14.3C3.9 14.3 3.5 13.9 3.5 13.4C3.5 11.2 4.4 9.1 5.9 7.6C7.5 6 9.5 5.2 11.7 5.2H12.3C14.5 5.2 16.5 6 18.1 7.6C19.6 9.1 20.5 11.2 20.5 13.4C20.5 13.9 20.1 14.3 19.6 14.3C17.9 14.3 16.1 15 14.9 16.3C13.6 17.6 12.9 19.3 12.9 21.1C12.9 21.6 12.5 22 12 22Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 5.2V2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.div>

              <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed">
                Advanced dental treatments with modern technology & a personal touch – for your perfect smile.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 mb-14">
                <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-lg hover:shadow-xl transition-shadow bg-primary hover:bg-primary/90 text-white" render={<Link href="/book-appointment" />}>
                  Book Appointment
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-border text-foreground hover:bg-secondary/5 hover:text-secondary shadow-sm" render={<a href="https://wa.me/919704262077" target="_blank" rel="noreferrer" />}>
                  <svg className="w-5 h-5 mr-2 text-green-500" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51h-.57c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Chat on WhatsApp
                </Button>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div variants={fadeIn} className="flex flex-wrap items-center gap-6 sm:gap-10">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-3">
                    <img src="/images/patient_1.png" alt="Patient" className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm bg-gray-200" />
                    <img src="/images/patient_1.png" alt="Patient" className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm bg-gray-300" />
                    <img src="/images/patient_1.png" alt="Patient" className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm bg-gray-400" />
                  </div>
                  <div>
                    <div className="font-bold text-lg leading-tight text-secondary">3,500+</div>
                    <div className="text-xs text-muted-foreground font-medium">Happy Patients</div>
                  </div>
                </div>

                <div className="h-10 w-px bg-border hidden sm:block"></div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-lg leading-tight text-secondary">10+</div>
                    <div className="text-xs text-muted-foreground font-medium">Years Experience</div>
                  </div>
                </div>

                <div className="h-10 w-px bg-border hidden sm:block"></div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Star className="w-5 h-5 fill-primary" />
                  </div>
                  <div>
                    <div className="font-bold text-lg leading-tight text-secondary">4.9/5</div>
                    <div className="text-xs text-muted-foreground font-medium">Google Rating</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column - Image */}
            <motion.div 
              className="relative lg:ml-auto w-full max-w-lg mx-auto lg:max-w-none mt-10 lg:mt-0"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] sm:aspect-square lg:aspect-[4/5] shadow-2xl">
                <Image 
                  src="/images/hero_patient_v2.png" 
                  alt="Patient getting dental treatment" 
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              
              {/* Floating Card */}
              <motion.div 
                className="absolute -bottom-6 -left-6 sm:bottom-12 sm:-left-12 bg-secondary text-white p-6 rounded-2xl shadow-xl flex items-center gap-5 max-w-[280px]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 4H5C3.89543 4 3 4.89543 3 6V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V6C21 4.89543 20.1046 4 19 4Z" stroke="#B08945" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M16 2V6" stroke="#B08945" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M8 2V6" stroke="#B08945" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M3 10H21" stroke="#B08945" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <rect x="8" y="14" width="2" height="2" fill="#B08945"/>
                    <rect x="14" y="14" width="2" height="2" fill="#B08945"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-sm mb-1">Book An Appointment</div>
                  <div className="text-xs text-gray-400">Simple. Fast. Hassle-Free.</div>
                </div>
                <Link href="/book-appointment" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors shrink-0">
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 items-start mb-16">
            <div className="lg:w-1/3">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h4 className="text-primary font-bold tracking-widest text-sm uppercase mb-4">Our Services</h4>
                <h2 className="text-4xl md:text-5xl font-bold font-heading text-secondary leading-tight mb-6">
                  Complete Dental Solutions Under <br />
                  <span className="text-primary">One Roof</span>
                </h2>
                <Link href="/treatments" className="inline-flex items-center text-primary font-semibold hover:gap-3 transition-all duration-300 gap-2">
                  Explore All Treatments <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </div>
            
            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Root Canal Treatment", desc: "Pain-free root canal therapy", icon: <Activity className="w-10 h-10 text-primary" strokeWidth={1.5} /> },
                { title: "Dental Implants", desc: "Strong & natural looking implants", icon: <Wrench className="w-10 h-10 text-primary" strokeWidth={1.5} /> },
                { title: "Braces & Aligners", desc: "Straighter teeth with confidence", icon: <Link2 className="w-10 h-10 text-primary" strokeWidth={1.5} /> },
                { title: "Smile Makeovers", desc: "Transform your smile beautifully", icon: <Sparkles className="w-10 h-10 text-primary" strokeWidth={1.5} /> },
                { title: "Teeth Whitening", desc: "Brighten your smile instantly", icon: <Sun className="w-10 h-10 text-primary" strokeWidth={1.5} /> },
                { title: "General Dentistry", desc: "Complete dental care for all ages", icon: <Stethoscope className="w-10 h-10 text-primary" strokeWidth={1.5} /> }
              ].map((service, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="h-full border border-border/60 hover:border-primary/40 shadow-sm hover:shadow-md transition-all duration-300 bg-background group flex flex-col items-center text-center p-8 rounded-2xl cursor-pointer" onClick={() => window.location.href='/treatments'}>
                    <div className="w-16 h-16 mb-6 flex items-center justify-center bg-primary/5 rounded-full group-hover:bg-primary/10 transition-colors">
                      <div className="group-hover:scale-110 transition-transform duration-300">
                        {service.icon}
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-secondary font-heading mb-3">{service.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="bg-secondary text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {[
              { title: "Advanced Technology", desc: "World-class equipment for precise treatment", icon: <Laptop className="w-8 h-8 text-primary" strokeWidth={1.5} /> },
              { title: "Expert Team", desc: "Skilled & friendly dental professionals", icon: <Users className="w-8 h-8 text-primary" strokeWidth={1.5} /> },
              { title: "Painless Treatments", desc: "Comfortable & anxiety free procedures", icon: <HeartPulse className="w-8 h-8 text-primary" strokeWidth={1.5} /> },
              { title: "Patient First Approach", desc: "Personalized care for every smile", icon: <Heart className="w-8 h-8 text-primary" strokeWidth={1.5} /> }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                className="flex flex-col items-center text-center px-6 py-4 md:py-0 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-16 h-16 rounded-full border border-primary/30 flex items-center justify-center mb-6 bg-primary/10 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold font-heading mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl">
                <Image 
                  src="/images/clinic_reception.png" 
                  alt="Clinic Reception" 
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <button className="w-20 h-20 bg-white/30 backdrop-blur-md border border-white/50 rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors duration-300 group">
                    <Play className="w-8 h-8 ml-1 fill-white group-hover:fill-white" />
                  </button>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="text-primary font-bold tracking-widest text-sm uppercase mb-4">About Us</h4>
              <h2 className="text-4xl md:text-5xl font-bold font-heading text-secondary leading-tight mb-6">
                Where <span className="text-primary">Expertise</span><br />
                Meets <span className="text-primary">Compassion</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
                At Tarun Dental Hospital, we blend advanced technology with a gentle touch to deliver exceptional dental care. Because your smile deserves nothing less.
              </p>

              <div className="space-y-6 mb-10">
                {[
                  { title: "Modern Clinic", desc: "Hygienic & welcoming environment", Icon: Building2 },
                  { title: "Affordable Care", desc: "Quality treatment within your reach", Icon: Wallet },
                  { title: "Trusted by Thousands", desc: "Smiles that speak for us", Icon: ThumbsUp }
                ].map(({ title, desc, Icon }, i) => (
                  <div key={i} className="flex items-start gap-5 group">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <div className="group-hover:text-white transition-colors duration-300">
                        <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary">{title}</h4>
                      <p className="text-sm text-muted-foreground">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button variant="outline" className="h-12 px-8 rounded-full border-secondary text-secondary hover:bg-secondary hover:text-white" render={<Link href="/about" />}>
                Know More About Us <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="text-primary font-bold tracking-widest text-sm uppercase mb-4">Meet Our Doctors</h4>
              <h2 className="text-4xl md:text-5xl font-bold font-heading text-secondary leading-tight">
                Experience. Expertise.<br />
                Care You Can Trust.
              </h2>
            </motion.div>
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
            >
              <Link href="/doctors" className="inline-flex items-center text-primary font-semibold hover:gap-3 transition-all duration-300 gap-2 mb-2">
                View All Doctors <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Dr. Tarun Chowdary", role: "BDS, MDS\nFounder & Chief Dentist", image: "/images/doctor_1.png" },
              { name: "Dr. Sandeep Reddy", role: "BDS, MDS\nOrthodontist", image: "/images/doctor_2.png" },
              { name: "Dr. Shruthi Reddy", role: "BDS, MDS\nCosmetic Dental Expert", image: "/images/doctor_3.png" }
            ].map((doc, i) => (
              <motion.div 
                key={i}
                className="group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex flex-col items-center text-center p-6 bg-background rounded-3xl border border-border/50 hover:shadow-xl transition-all duration-300">
                  <div className="w-48 h-48 rounded-full overflow-hidden mb-6 bg-gray-100 relative shadow-inner">
                    <Image src={doc.image} alt={doc.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-secondary mb-1">{doc.name}</h3>
                  <p className="text-sm text-muted-foreground whitespace-pre-line mb-6 font-medium">{doc.role}</p>
                  
                  <div className="flex gap-3">
                    {['in', 'ig', 'fb'].map((social, idx) => (
                      <a key={idx} href="#" className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white hover:border-primary transition-colors">
                        <span className="text-[10px] font-bold uppercase">{social}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section & Footer CTA */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-4 lg:px-8">
          
          {/* Testimonial Block */}
          <motion.div 
            className="bg-secondary rounded-[2.5rem] p-10 md:p-16 text-white mb-20 relative overflow-hidden shadow-2xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
             <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
             
             <div className="relative z-10 grid grid-cols-1 md:grid-cols-5 gap-10">
                <div className="md:col-span-2">
                   <h4 className="text-primary font-bold tracking-widest text-sm uppercase mb-4">What Our Patients Say</h4>
                   <Carousel className="w-full max-w-sm">
                      <CarouselContent>
                         {[1, 2, 3].map((_, index) => (
                            <CarouselItem key={index}>
                               <div className="p-1">
                                  <svg className="w-10 h-10 text-primary/40 mb-6" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
                                  <p className="text-xl md:text-2xl font-medium leading-relaxed mb-10">
                                     "Amazing experience at Tarun Dental Hospital. The staff is friendly and the treatment is excellent!"
                                  </p>
                                  <div className="flex items-center gap-4">
                                     <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-600 border-2 border-white/20">
                                        <Image src="/images/patient_1.png" alt="Anitha Reddy" width={56} height={56} className="object-cover w-full h-full" />
                                     </div>
                                     <div>
                                        <div className="font-bold text-lg">Anitha Reddy</div>
                                        <div className="flex gap-1 text-primary mt-1">
                                           <Star className="w-4 h-4 fill-primary" />
                                           <Star className="w-4 h-4 fill-primary" />
                                           <Star className="w-4 h-4 fill-primary" />
                                           <Star className="w-4 h-4 fill-primary" />
                                           <Star className="w-4 h-4 fill-primary" />
                                        </div>
                                     </div>
                                  </div>
                               </div>
                            </CarouselItem>
                         ))}
                      </CarouselContent>
                      <div className="flex gap-4 mt-8 md:absolute md:bottom-0 md:right-0 md:mt-0">
                         <CarouselPrevious className="relative inset-auto translate-x-0 translate-y-0 h-12 w-12 bg-white/10 border-white/20 hover:bg-white/20 hover:text-white" />
                         <CarouselNext className="relative inset-auto translate-x-0 translate-y-0 h-12 w-12 bg-white/10 border-white/20 hover:bg-white/20 hover:text-white" />
                      </div>
                   </Carousel>
                </div>
             </div>
          </motion.div>

          {/* Pre-Footer CTA */}
          <motion.div 
            className="bg-[#F6F0E6] rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm border border-[#EBE3D5]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
             <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary/30">
                   <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                   </svg>
                </div>
                <div>
                   <h3 className="text-2xl md:text-3xl font-bold font-heading text-secondary mb-2">Ready For Your<br/>Perfect Smile?</h3>
                </div>
             </div>
             
             <div className="text-center md:text-left max-w-sm">
                <p className="text-secondary/80 font-medium leading-relaxed">
                   Book your appointment today and take the first step towards a healthier smile.
                </p>
             </div>
             
             <Button size="lg" className="h-14 px-8 rounded-full bg-[#B08945] hover:bg-[#96743A] text-white text-lg font-semibold shadow-lg whitespace-nowrap" render={<Link href="/book-appointment" />}>
                Book Appointment Now <ArrowRight className="w-5 h-5 ml-2" />
             </Button>
          </motion.div>

        </div>
      </section>
    </div>
  );
}
