"use client"

import { motion } from "framer-motion"
import { Calculator, Shield, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function ROICalculatorSection() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <section className="relative py-10 md:py-16 px-6 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Calculator className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Начните прямо сейчас</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6">
            Готовы <span className="text-primary">увидеть цифры?</span>
          </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Запишитесь на консультацию, по итогам мы опишем свои предложения по внедрению ИИ и автоматизации c понятными расчётами по окупаемости
            </p>

          <Button
            size="lg"
            className="group text-lg px-10 py-7 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-full shadow-2xl shadow-primary/50 hover:shadow-primary/70 transition-all duration-300"
            onClick={() => setIsDialogOpen(true)}
          >
            <Calculator className="mr-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
            Получить расчёт
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-20"
        >
          <Card className="border-2 border-primary/30 bg-gradient-to-br from-card to-card/50 backdrop-blur">
            <CardContent className="p-8">
              <h3 className="text-2xl font-black mb-6 text-center">
                Доверие и <span className="text-primary">прозрачность</span>
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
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
                      Поддерживаем on-prem и гибридные развертывания без передачи данных третьим лицам
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 text-center text-sm text-muted-foreground"
        >
          <p className="font-mono">© 2024 AI для бизнеса. Измеримый ROI.</p>
        </motion.div>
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
