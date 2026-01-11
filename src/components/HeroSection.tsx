"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function HeroSection() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-6 pt-32 pb-20 overflow-hidden">

      {/* Background Ornaments */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-secondary/20 rounded-full blur-[100px]" />
        <div className="absolute top-[20%] right-[10%] w-[25%] h-[25%] bg-accent/10 rounded-full blur-[80px]" />
      </div>

      <div className="relative max-w-7xl mx-auto w-full">
        <div className="flex flex-col items-center text-center space-y-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="group cursor-pointer">

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted/50 border border-border hover:border-primary/50 transition-colors backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-semibold text-foreground/80">Новое: AI-аудит бизнес-процессов 2026</span>
              <ChevronRight className="w-3.5 h-3.5 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </div>
          </motion.div>

          {/* Title */}
          <div className="space-y-4 max-w-5xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter leading-[0.9]">

              Будущее <br />
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent inline-block">
                вашего бизнеса
              </span>
              <br />
              уже наступило.
            </motion.h1>

              <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-lg md:text-xl text-muted-foreground mx-auto leading-relaxed font-medium max-w-3xl">
                AiBox внедряет передовые ИИ-решения для ритейла, эдтеха и финтеха. Мы не просто пишем код — мы создаем измеримую прибыль.
              </motion.p>
          </div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">

            <Button
              size="lg"
              className="w-full sm:w-auto text-lg px-8 py-7 bg-primary text-primary-foreground font-bold rounded-2xl shadow-xl shadow-primary/30 hover:shadow-primary/50 hover:scale-[1.02] transition-all !whitespace-pre-line"
              onClick={() => setIsDialogOpen(true)}>Бесплатный аудит


            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto text-lg px-8 py-7 rounded-2xl border-divider hover:bg-muted/50 font-bold transition-all"
              onClick={() => {
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
              }}>

              Смотреть кейсы
            </Button>
          </motion.div>

          {/* Features / Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-divider w-full max-w-4xl">

            {[
            { label: "ROI", value: "300%+" },
            { label: "Точность", value: "95.4%" },
            { label: "Экономия", value: "\u043E\u0442 30%" },
            { label: "Внедрение", value: "14 дн." }].
            map((stat, i) =>
            <div key={i} className="flex flex-col items-center">
                <span className="text-2xl md:text-3xl font-black text-foreground !whitespace-pre-line !whitespace-pre-line !whitespace-pre-line !whitespace-pre-line">{stat.value}</span>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</span>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md rounded-3xl border-divider bg-background/95 backdrop-blur-xl">
          <DialogHeader>
            <DialogTitle className="text-3xl font-black tracking-tight">Заявка на ИИ-аудит</DialogTitle>
          </DialogHeader>
          <form className="space-y-6 pt-4">
            <div className="space-y-2">
              <Label htmlFor="company" className="font-bold text-sm">Ваша компания</Label>
              <Input id="company" placeholder="AiBox Inc." className="rounded-xl py-6 bg-muted/30 border-divider" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="font-bold text-sm">Рабочий Email</Label>
              <Input id="email" type="email" placeholder="hello@aibox.com" className="rounded-xl py-6 bg-muted/30 border-divider" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="kpi" className="font-bold text-sm">Что хотим улучшить?</Label>
              <Textarea id="kpi" placeholder="Например: конверсия, логистика, клиентский сервис..." rows={3} className="rounded-xl bg-muted/30 border-divider resize-none" />
            </div>
            <Button className="w-full py-7 text-lg bg-primary hover:bg-primary/90 text-primary-foreground font-black rounded-2xl shadow-lg shadow-primary/20">
              Отправить заявку
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </section>);

}