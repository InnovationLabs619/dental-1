import { Metadata } from "next";
import { BookingForm } from "./BookingForm";

export const metadata: Metadata = {
  title: "Book Appointment | Tarun Dental Hospital",
  description: "Book your dental appointment online.",
};

export default function BookAppointmentPage() {
  return (
    <div className="min-h-screen bg-background py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">
              Book an Appointment
            </h1>
            <p className="text-muted-foreground text-lg">
              Take the first step towards your perfect smile. Fill out the form below and we'll confirm your appointment shortly.
            </p>
          </div>
          
          <div className="bg-card rounded-3xl p-8 md:p-12 shadow-xl border border-border/50">
            <BookingForm />
          </div>
        </div>
      </div>
    </div>
  );
}
