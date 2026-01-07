"use client"

import { motion } from "framer-motion"
import { Calculator, Shield, DollarSign, ArrowRight, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import Image from "next/image"

export function ROICalculatorSection() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <section id="roi-calculator" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
              <TrendingUp className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-black uppercase tracking-widest text-primary">Эффективность</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight">
              Готовы увидеть <br />
              <span className="text-primary">реальные цифры?</span>
            </h2>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              Запишитесь на ИИ-аудит. По его итогам мы предоставим детальный расчёт окупаемости внедрения на основе ваших реальных показателей.
            </p>

            <div className="space-y-6 pt-4">
              <div className="flex items-start gap-4 p-6 rounded-3xl bg-card border border-divider shadow-xl shadow-primary/5 group hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <DollarSign className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-black text-lg mb-1 tracking-tight">Прозрачная экономика</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    До старта проекта фиксируем стоимость токенов, инфраструктуры и поддержки. Никаких скрытых платежей.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 rounded-3xl bg-card border border-divider shadow-xl shadow-primary/5 group hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Shield className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-black text-lg mb-1 tracking-tight">Безопасность данных</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Все вычисления и данные остаются в вашем контуре. Мы гарантируем конфиденциальность на уровне договора.
                  </p>
                </div>
              </div>
            </div>

            <Button
              size="lg"
              className="w-full sm:w-auto text-lg px-10 py-8 bg-primary text-primary-foreground font-black rounded-3xl shadow-2xl shadow-primary/30 hover:shadow-primary/50 hover:scale-[1.02] transition-all"
              onClick={() => setIsDialogOpen(true)}
            >
              Запросить расчёт ROI
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-10 bg-primary/10 rounded-full blur-[100px] pointer-events-none group-hover:bg-primary/20 transition-colors" />
            
            <div className="relative rounded-[3rem] overflow-hidden border-2 border-divider shadow-2xl group-hover:border-primary/30 transition-all duration-700">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/photo_2025-12-20_17-31-45-1766243998905.jpg?width=1200&height=1200&resize=contain"
                alt="AI Analytics Dashboard"
                width={1000}
                height={1000}
                className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
              />
              
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-8 left-8 p-6 rounded-[2rem] bg-background/90 backdrop-blur-xl border border-divider shadow-2xl z-20 max-w-[240px]"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Статистика</span>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-bold text-muted-foreground">Срок окупаемости</div>
                  <div className="text-3xl font-black text-primary tracking-tighter leading-none">3-6 мес.</div>
                </div>
                <div className="mt-4 h-1 w-full bg-muted rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "80%" }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-primary"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md rounded-[2.5rem] border-divider bg-background/95 backdrop-blur-xl">
          <DialogHeader>
            <DialogTitle className="text-3xl font-black tracking-tight">Детальный расчёт ROI</DialogTitle>
          </DialogHeader>
          <form className="space-y-6 pt-4">
            <div className="space-y-2">
              <Label htmlFor="company-name" className="font-bold text-sm">Название компании</Label>
              <Input id="company-name" placeholder="Например: AiBox Global" className="rounded-2xl py-6 bg-muted/30 border-divider" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email-address" className="font-bold text-sm">Корпоративный Email</Label>
              <Input id="email-address" type="email" placeholder="ceo@aibox.com" className="rounded-2xl py-6 bg-muted/30 border-divider" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="kpi-details" className="font-bold text-sm">Ваши цели</Label>
              <Textarea
                id="kpi-details"
                placeholder="Опишите, какие процессы вы хотите оптимизировать..."
                rows={4}
                className="rounded-2xl bg-muted/30 border-divider resize-none"
              />
            </div>
            <Button className="w-full py-8 text-lg bg-primary text-primary-foreground font-black rounded-2xl shadow-xl shadow-primary/20">
              Отправить заявку
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}
