import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";
import { DivisionsShowcase } from "@/components/sections/DivisionsShowcase";
import { CraftEngineeringSection } from "@/components/sections/CraftEngineeringSection";
import { SignatureGallerySection } from "@/components/sections/SignatureGallerySection";
import { FactoriesSection } from "@/components/sections/FactoriesSection";
import { GlobalNetworkSection } from "@/components/sections/GlobalNetworkSection";
import { FaqAndContactSection } from "@/components/sections/FaqAndContactSection";
import { WoodSvgDefs } from "@/components/ui/WoodenIcon";
import { LiquidAmberBackground } from "@/components/ui/LiquidAmberBackground";

export default function HomePage() {
  return (
    <>
      <LiquidAmberBackground />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-[#d4a14b] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#1a0f07]"
      >
        Skip to main content
      </a>
      <WoodSvgDefs />
      <Navbar />
      <main id="main-content" className="relative z-10">
        <HeroSection />
        <ClientsMarquee />
        <DivisionsShowcase />
        <CraftEngineeringSection />
        <SignatureGallerySection />
        <FactoriesSection />
        <GlobalNetworkSection />
        <FaqAndContactSection />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </>
  );
}
