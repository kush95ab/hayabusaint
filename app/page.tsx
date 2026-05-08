import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Courses from "@/components/Courses";
import CTA from "@/components/CTA";
import SuccessStories from "@/components/SuccessStories";
import Gallery from "@/components/Gallery";
import FAQ from "@/components/FAQ";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-white text-gray-900">
      <Navbar />
      <Hero />
      <About />
      <Courses />
      <CTA />
      <SuccessStories />
      <Gallery />
      <FAQ />
      <ContactSection />
      <Footer />
    </main>
  );
}