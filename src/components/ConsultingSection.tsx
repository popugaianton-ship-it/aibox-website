"use client"

import { motion } from "framer-motion"
import { Search, Calculator, Map, Shield } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const steps = [
  {
    icon: Search,
    title: "Аудит процессов",
      description: "Выделяем неэффективные/закостенелые процессы, которые есть возможность автоматизировать",
  },
  {
    icon: Calculator,
    title: "ROI-анализ",
    description: "Считаем окупаемость по реальным ставкам и нагрузкам",
  },
  {
    icon: Map,
    title: "Дорожная карта",
    description: "Приоритизация задач, MVP и план внедрения",
  },
  {
    icon: Shield,
    title: "Техническая валидация",
    description: "Архитектура, защита данных, интеграции",
  },
]

export function ConsultingSection() {
  return (
    <section id="consulting" className="relative py-10 md:py-16 px-6 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-4">
            Консалтинг и <span className="text-primary">стратегия</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Чёткий план с реальными сроками и бюджетом — вы сразу понимаете экономику проекта
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="h-full border-2 hover:border-primary/50 transition-all duration-300 bg-card/80 backdrop-blur">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
