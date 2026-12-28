import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DateVenue from "@/components/DateVenue";
import CoupleSection from "@/components/CoupleSection";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <DateVenue />
        <CoupleSection />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
