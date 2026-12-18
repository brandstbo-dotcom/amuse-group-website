import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";
import { DivisionsShowcase } from "@/components/sections/DivisionsShowcase";
import { CraftEngineeringSection } from "@/components/sections/CraftEngineeringSection";
import { SignatureGallerySection } from "@/components/sections/SignatureGallerySection";
import { FactoriesSection } from "@/components/sections/FactoriesSection";
import { GlobalNetworkSection } from "@/components/sections/GlobalNetworkSection";
import { FaqAndContactSection } from "@/components/sections/FaqAndContactSection";

export default function HomePage() {
  return (
    <>
      {/* Fixed crisp whitewashed-oak architectural background canvas (GPU-safe on iOS) */}
      <div aria-hidden="true" className="white-oak-canvas" />

      <a
        href="#main-content"
        className="wood-btn-primary sr-only rounded-xl px-4 py-2 text-sm focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
      >
        Skip to main content
      </a>

      <Navbar />
      <main id="main-content" className="relative">
        <HeroSection />
        <AboutSection />
        <ClientsMarquee />
        <DivisionsShowcase />
        <CraftEngineeringSection />
        <SignatureGallerySection />
        <FactoriesSection />
        <GlobalNetworkSection />
        <FaqAndContactSection />
      </main>
      <div className="relative">
        <Footer />
      </div>
    </>
  );
}
