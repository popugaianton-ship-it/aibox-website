import { HeroSection } from "@/components/HeroSection"
import { ProductsSection } from "@/components/ProductsSection"
import { ConsultingSection } from "@/components/ConsultingSection"
import { BenefitsSection } from "@/components/BenefitsSection"
import { WorkStagesSection } from "@/components/WorkStagesSection"
import { ROICalculatorSection } from "@/components/ROICalculatorSection"
import { AnimatedBackground } from "@/components/AnimatedBackground"
import { FloatingElements } from "@/components/FloatingElements"
import { Header } from "@/components/Header"

export default function Home() {
  return (
    <>
      <Header />
      <AnimatedBackground />
      <FloatingElements />
      <div className="relative z-10 min-h-screen">
        <HeroSection />
        <ProductsSection />
        <ConsultingSection />
        <WorkStagesSection />
        <BenefitsSection />
        <ROICalculatorSection />
      </div>
    </>
  );
}
