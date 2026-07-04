import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tarun Dental Hospital | Premium Dental Care",
  description: "Experience world-class dental treatments in a luxury environment.",
  keywords: ["Dental Hospital", "Premium Dental Care", "Cosmetic Dentistry", "Implants", "Orthodontics"],
  authors: [{ name: "Tarun Dental" }],
  openGraph: {
    title: "Tarun Dental Hospital | Premium Dental Care",
    description: "Experience world-class dental treatments in a luxury environment.",
    url: "https://tarundental.com",
    siteName: "Tarun Dental Hospital",
    images: [
      {
        url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop",
        width: 1200,
        height: 630,
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tarun Dental Hospital | Premium Dental Care",
    description: "Experience world-class dental treatments in a luxury environment.",
    images: ["https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        <Navbar />
        <main className="flex-1 pt-20">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
