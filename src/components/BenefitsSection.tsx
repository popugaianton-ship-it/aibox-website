"use client"

import { motion } from "framer-motion"
import { Clock, TrendingUp, Users, Lock, Store, Phone, Warehouse, GraduationCap, Briefcase } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const benefits = [
  {
    icon: Clock,
    title: "Экономия времени",
    description: "Сокращение ручной работы, перевод часов в деньги",
  },
  {
    icon: TrendingUp,
    title: "Рост качества",
    description: "Исключение человеческого фактора, стабильный результат",
  },
  {
    icon: Users,
    title: "Снижение текучки",
    description: "Сотрудники занимаются целевой работой, рутина — автоматом",
  },
  {
    icon: Lock,
    title: "Безопасность",
    description: "Данные остаются у вас, мы настраиваем доступ и валидацию",
  },
]

const niches = [
  { icon: Phone, text: "Массовые колл-центры и отделы продаж" },
  { icon: Warehouse, text: "Склады и логистика" },
  { icon: Store, text: "Продавцы на маркетплейсах" },
  { icon: GraduationCap, text: "EdTech" },
  { icon: Briefcase, text: "B2B-услуги с большим потоком запросов" },
]

export function BenefitsSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-4">
            Почему это <span className="text-primary">работает</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            На уровне бизнеса — измеримые результаты
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-card to-card/50 border-2 border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-20"
        >
          <div className="p-10 rounded-3xl bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 border-2 border-primary/30">
            <h3 className="text-3xl font-black mb-6 text-center">
              Шаблоны расчёта <span className="text-primary">эффекта</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-6 rounded-2xl bg-background/50 border border-primary/20">
                <h4 className="text-lg font-bold mb-3">Экономия человекочасов</h4>
                <code className="text-xs font-mono text-muted-foreground block mb-3">
                  Δч × N × ставка × рабочие_дни = годовая экономия
                </code>
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm font-mono">
                    <span className="text-primary font-bold">Пример:</span> 0.5 ч × 200 агентов × 300 ₽ × 250 ={" "}
                    <span className="text-primary font-bold">7 500 000 ₽/год</span>
                  </p>
                </div>
              </div>
              <div className="p-6 rounded-2xl bg-background/50 border border-primary/20">
                <h4 className="text-lg font-bold mb-3">Рост выручки через конверсию</h4>
                <code className="text-xs font-mono text-muted-foreground block mb-3">
                  GMV × Δconv × маржинальность = прибыль
                </code>
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm font-mono">
                    <span className="text-primary font-bold">Пример:</span> 100M × 1% × 20% ={" "}
                    <span className="text-primary font-bold">2 000 000 ₽/год</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <h3 className="text-3xl font-black mb-8 text-center">
            Ниши, где <span className="text-primary">быстро виден эффект</span>
          </h3>
          <div className="flex flex-wrap gap-4 justify-center">
            {niches.map((niche, index) => {
              const Icon = niche.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                  <Badge
                    variant="outline"
                    className="px-4 py-3 text-sm border-2 border-primary/30 hover:bg-primary/10 hover:border-primary/50 transition-all cursor-default"
                  >
                    <Icon className="w-4 h-4 mr-2 text-primary" />
                    {niche.text}
                  </Badge>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
