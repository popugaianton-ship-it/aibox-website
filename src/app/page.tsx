import { HeroSection } from "@/components/HeroSection"
import { ProductsSection } from "@/components/ProductsSection"
import { ConsultingSection } from "@/components/ConsultingSection"
import { BenefitsSection } from "@/components/BenefitsSection"
import { WorkStagesSection } from "@/components/WorkStagesSection"
import { ROICalculatorSection } from "@/components/ROICalculatorSection"
import { Header } from "@/components/Header"

export default function Home() {
  return (
    <div className="bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Header />
      <main className="relative z-10">
        <HeroSection />
        <ProductsSection />
        <ConsultingSection />
        <WorkStagesSection />
        <BenefitsSection />
        <ROICalculatorSection />
      </main>
      
      {/* Simple Footer matching HeroUI style */}
      <footer className="py-12 px-6 border-t border-divider bg-muted/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="text-xl font-black tracking-tighter">
              Ai<span className="text-primary">Box</span>
            </span>
            <span className="text-xs text-muted-foreground ml-4">© 2026 AiBox Inc. Все права защищены.</span>
          </div>
          <div className="flex gap-6 text-sm font-semibold text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Twitter</a>
            <a href="#" className="hover:text-primary transition-colors">GitHub</a>
            <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
