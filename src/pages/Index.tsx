import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AtelierSection from "@/components/AtelierSection";
import CinqRegardsSection from "@/components/CinqRegardsSection";
import VuesDeGeneveSection from "@/components/VuesDeGeneveSection";
import SurMesureSection from "@/components/SurMesureSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AtelierSection />
      <VuesDeGeneveSection />
      <CinqRegardsSection />
      <SurMesureSection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;
