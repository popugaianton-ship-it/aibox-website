"use client"

import { motion } from "framer-motion"
import { Calculator, Shield, DollarSign, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import Image from "next/image"

export function ROICalculatorSection() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <section id="roi-calculator" className="relative py-24 px-6 bg-gradient-to-b from-transparent via-primary/5 to-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Calculator className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Начните прямо сейчас</span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight">
              Готовы <span className="text-primary">увидеть цифры?</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Запишитесь на консультацию, по итогам мы опишем свои предложения по внедрению ИИ и автоматизации c понятными расчётами по окупаемости
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="group text-lg px-10 py-7 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-full shadow-2xl shadow-primary/50 hover:shadow-primary/70 transition-all duration-300"
                onClick={() => setIsDialogOpen(true)}
              >
                Получить расчёт
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 pt-8 border-t border-primary/10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Прозрачная экономика</h4>
                  <p className="text-sm text-muted-foreground">
                    До старта считаем стоимость токенов, хостинга и поддержки
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Безопасность</h4>
                  <p className="text-sm text-muted-foreground">
                    Данные остаются внутри вашего периметра
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative group"
            >
              <div className="absolute -inset-10 bg-primary/20 rounded-full blur-[100px] animate-pulse group-hover:bg-primary/30 transition-colors duration-500" />
              <div className="relative rounded-[2.5rem] overflow-hidden border-2 border-primary/20 shadow-2xl group-hover:border-primary/40 transition-colors duration-500">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/photo_2025-12-20_17-31-45-1766243998905.jpg?width=1200&height=1200&resize=contain"
                  alt="AI Financial Analytics"
                  width={1000}
                  height={1000}
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              
                  <motion.div
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    whileHover="hovered"
                    className="absolute -bottom-6 -left-6 p-6 rounded-2xl bg-white/95 backdrop-blur-md border-2 border-primary/20 shadow-2xl max-w-[200px] cursor-default z-20 overflow-hidden group/badge"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                      <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Окупаемость</div>
                    </div>
                    <div className="text-3xl font-black text-primary drop-shadow-sm">3-6 мес.</div>
                    
                    <div className="absolute bottom-0 left-0 w-full h-1.5 bg-primary/10">
                      <motion.div 
                        variants={{
                          hovered: { width: "100%" }
                        }}
                        initial={{ width: "0%" }}
                        transition={{ duration: 1, ease: "easeInOut" }}
                        className="h-full bg-primary shadow-[0_0_12px_rgba(99,102,241,0.6)]"
                      />
                    </div>
                  </motion.div>
            </motion.div>

        </div>


      </div>


      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Расчёт ROI для вашего бизнеса</DialogTitle>
          </DialogHeader>
          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="company-name">Компания</Label>
              <Input id="company-name" placeholder="Название компании" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email-address">Email</Label>
              <Input id="email-address" type="email" placeholder="your@email.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Телефон (опционально)</Label>
              <Input id="phone" type="tel" placeholder="+7 (___) ___-__-__" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="kpi-details">Ключевые KPI и показатели</Label>
              <Textarea
                id="kpi-details"
                placeholder="Опишите 2-3 ключевых показателя вашего бизнеса, которые хотите улучшить..."
                rows={5}
              />
            </div>
            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6">
              Отправить запрос
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}
