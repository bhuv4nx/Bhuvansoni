import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen text-white font-inter">
      <Navigation />
      <Hero />
      <Skills />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}
