import { HeroSection } from "@/components/HeroSection"
import { ProductsSection } from "@/components/ProductsSection"
import { ConsultingSection } from "@/components/ConsultingSection"
import { BenefitsSection } from "@/components/BenefitsSection"
import { ROICalculatorSection } from "@/components/ROICalculatorSection"
import { AnimatedBackground } from "@/components/AnimatedBackground"
import { FloatingElements } from "@/components/FloatingElements"

export default function Home() {
  return (
    <>
      <AnimatedBackground />
      <FloatingElements />
      <div className="relative min-h-screen">
        <HeroSection />
        <ProductsSection />
        <ConsultingSection />
        <BenefitsSection />
        <ROICalculatorSection />
      </div>
    </>
  );
}
