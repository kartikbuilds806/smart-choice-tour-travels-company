import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import FleetAndTours from "@/components/FleetAndTours";
import AboutUs from "@/components/AboutUs";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <Hero />
      <Services />
      <FleetAndTours />
      <AboutUs />
      <BookingForm />
      <Footer />
    </main>
  );
}
