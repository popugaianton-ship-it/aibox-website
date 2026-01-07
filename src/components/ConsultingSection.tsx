"use client"

import { motion } from "framer-motion"
import { Search, Calculator, Map, Shield, CheckCircle2 } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Аудит процессов",
    description: "Находим «узкие места» и процессы, которые можно и нужно автоматизировать.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Calculator,
    title: "ROI-анализ",
    description: "Считаем окупаемость внедрения на основе ваших реальных цифр и ФОТ.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Map,
    title: "Дорожная карта",
    description: "Разрабатываем поэтапный план внедрения с четкими сроками и MVP.",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Shield,
    title: "Безопасность",
    description: "Проектируем архитектуру с учетом защиты данных и стабильности систем.",
    color: "from-emerald-500 to-teal-500",
  },
]

export function ConsultingSection() {
  return (
    <section id="consulting" className="py-24 px-6 relative overflow-hidden bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
              <span className="text-xs font-black uppercase tracking-widest text-primary">Стратегия</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight">
              Консалтинг полного <br />
              <span className="text-primary">цикла внедрения</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Мы не просто предлагаем ИИ — мы интегрируем его в вашу бизнес-модель, обеспечивая плавный переход и максимальный возврат инвестиций.
            </p>
            
            <div className="space-y-4 pt-4">
              {[
                "Фиксированные сроки и бюджет",
                "Полная прозрачность процессов",
                "Интеграция с текущим стеком (ERP, CRM)",
                "Обучение вашей команды"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-semibold text-foreground/80">{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="h-full p-8 rounded-[2rem] bg-background border border-divider hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-black mb-3 tracking-tight group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
