import { AnimatedHero } from "@/components/best/AnimatedHero";
import { AboutBestSection } from "@/components/home/AboutBestSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { CredibilitySection } from "@/components/home/CredibilitySection";
import { ProductPanels } from "@/components/best/ProductPanels";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FinalCta } from "@/components/sections/FinalCta";

export default function HomePage() {
  return (
    <>
      <AnimatedHero />
      <AboutBestSection />
      <IndustriesSection />
      <CredibilitySection />
      <ProductPanels />
      <ProcessSteps />
      <FinalCta />
    </>
  );
}
