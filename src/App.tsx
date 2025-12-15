import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { ServicesSection } from "./components/ServicesSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { GallerySection } from "./components/GallerySection";
import { TrustSignalsSection } from "./components/TrustSignalsSection";
import { PricingPhilosophySection } from "./components/PricingPhilosophySection";
import { CTASection } from "./components/CTASection";
import { Footer } from "./components/Footer";
import { WhatsAppButton } from "./components/WhatsAppButton";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <GallerySection />
      <HowItWorksSection />
      <TrustSignalsSection />
      <PricingPhilosophySection />
      <CTASection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}